import { onRequest } from 'firebase-functions/v2/https'
import { getFirestore } from 'firebase-admin/firestore'
import { SITE_ORIGIN, canonicalUrl, promptUrl, tagUrl } from './seo'

// --- Template ---------------------------------------------------------------
// Il guscio SPA buildato (`dist/index.html`) è servito da Hosting come file
// statico (catch-all `**`). Lo fetchiamo a runtime così resta sempre in sync
// con l'app deployata, senza step di copia nel build.
const TEMPLATE_URL = `${SITE_ORIGIN}/index.html`
const TEMPLATE_TTL_MS = 5 * 60 * 1000
let templateCache: { html: string; at: number } | null = null

const FALLBACK_TEMPLATE =
  '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">' +
  '<meta name="viewport" content="width=device-width, initial-scale=1.0"></head>' +
  '<body><div id="app"></div></body></html>'

async function getTemplate(): Promise<string> {
  if (templateCache && Date.now() - templateCache.at < TEMPLATE_TTL_MS) {
    return templateCache.html
  }
  try {
    const res = await fetch(TEMPLATE_URL)
    if (!res.ok) throw new Error(`template ${res.status}`)
    const html = await res.text()
    templateCache = { html, at: Date.now() }
    return html
  } catch {
    return templateCache?.html ?? FALLBACK_TEMPLATE
  }
}

// --- Helpers ----------------------------------------------------------------
function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function truncate(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`
}

// Gli slug dei prompt sono generati da MyPrompt e sempre [a-z0-9-]. Qualunque
// altro input dall'URL è garbage (o un tentativo di injection): lo scartiamo al
// confine prima di toccare Firestore o costruire HTML.
function isValidSlug(slug: string): boolean {
  return /^[a-z0-9-]{1,200}$/i.test(slug)
}

interface Meta {
  title: string
  description: string
  canonical: string
  /** HTML già sicuro da iniettare dentro #app (può essere vuoto). */
  bodyHtml?: string
  /** Oggetto JSON-LD opzionale. */
  jsonLd?: Record<string, unknown>
}

function renderHtml(template: string, meta: Meta): string {
  const head = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}">`,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="MyPrompt">`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}">`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}">`,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}">`,
  ]
  if (meta.jsonLd) {
    head.push(
      `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(
        /</g,
        '\\u003c',
      )}</script>`,
    )
  }

  let html = template
  // Rimuovi il <title> di default per non averne due.
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '')
  // Inietta gli head tag prima di </head>.
  html = html.replace(/<\/head>/i, `${head.join('\n    ')}\n  </head>`)
  // Inietta il contenuto crawlable dentro #app (Vue lo idrata sopra).
  if (meta.bodyHtml) {
    html = html.replace(
      /<div id="app">\s*<\/div>/i,
      `<div id="app">${meta.bodyHtml}</div>`,
    )
  }
  return html
}

interface PublicPromptDoc {
  slug: string
  title: string
  description?: string
  content: string
  tags?: string[]
  authorName?: string
  status: string
}

// --- Route handlers ---------------------------------------------------------
async function renderPrompt(slug: string): Promise<{ html: string; status: number }> {
  const snap = await getFirestore().collection('publicPrompts').doc(slug).get()
  const data = snap.data() as PublicPromptDoc | undefined

  if (!data || data.status !== 'published') {
    const meta: Meta = {
      title: 'Prompt not found — MyPrompt',
      description: 'This prompt is not available.',
      canonical: promptUrl(slug),
    }
    return { html: renderHtml(await getTemplate(), meta), status: 404 }
  }

  const description = truncate(data.description || data.content)
  const meta: Meta = {
    title: `${data.title} — MyPrompt`,
    description,
    canonical: promptUrl(data.slug),
    bodyHtml:
      `<main><h1>${escapeHtml(data.title)}</h1>` +
      `<p>${escapeHtml(description)}</p>` +
      `<pre>${escapeHtml(data.content)}</pre>` +
      (data.tags?.length
        ? `<nav>${data.tags
            .map(t => `<a href="${escapeHtml(tagUrl(t))}">${escapeHtml(t)}</a>`)
            .join(' ')}</nav>`
        : '') +
      `</main>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: data.title,
      description,
      url: promptUrl(data.slug),
      ...(data.authorName
        ? { author: { '@type': 'Person', name: data.authorName } }
        : {}),
      ...(data.tags?.length ? { keywords: data.tags.join(', ') } : {}),
    },
  }
  return { html: renderHtml(await getTemplate(), meta), status: 200 }
}

async function renderCommunity(tag?: string): Promise<{ html: string; status: number }> {
  let q = getFirestore()
    .collection('publicPrompts')
    .where('status', '==', 'published') as FirebaseFirestore.Query
  if (tag) q = q.where('tags', 'array-contains', tag)
  const snap = await q.limit(100).get()
  const prompts = snap.docs.map(d => d.data() as PublicPromptDoc)

  const title = tag
    ? `${tag} prompts — MyPrompt Community`
    : 'Community — MyPrompt'
  const description = tag
    ? `Discover the best ${tag} AI prompts shared by the MyPrompt community.`
    : 'Discover, copy and reuse the best AI prompts shared by the MyPrompt community.'

  const list = prompts
    .map(
      p =>
        `<li><a href="${escapeHtml(promptUrl(p.slug))}">${escapeHtml(p.title)}</a>` +
        (p.description ? ` — ${escapeHtml(truncate(p.description, 120))}` : '') +
        `</li>`,
    )
    .join('')

  const meta: Meta = {
    title,
    description,
    canonical: tag ? tagUrl(tag) : canonicalUrl('/community'),
    bodyHtml: `<main><h1>${escapeHtml(title)}</h1><ul>${list}</ul></main>`,
  }
  return { html: renderHtml(await getTemplate(), meta), status: 200 }
}

async function renderSitemap(): Promise<string> {
  const snap = await getFirestore()
    .collection('publicPrompts')
    .where('status', '==', 'published')
    .get()
  const prompts = snap.docs.map(d => d.data() as PublicPromptDoc)
  const tags = new Set<string>()
  prompts.forEach(p => p.tags?.forEach(t => tags.add(t)))

  const urls = [
    canonicalUrl('/community'),
    ...[...tags].map(t => tagUrl(t)),
    ...prompts.map(p => promptUrl(p.slug)),
  ]
  const body = urls.map(u => `  <url><loc>${escapeHtml(u)}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`
}

// --- Entry point ------------------------------------------------------------
const CACHE_HEADER = 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'

export const ssr = onRequest(async (req, res) => {
  const path = req.path

  try {
    if (path === '/sitemap.xml') {
      res.set('Cache-Control', CACHE_HEADER)
      res.set('Content-Type', 'application/xml')
      res.status(200).send(await renderSitemap())
      return
    }

    const promptMatch = path.match(/^\/p\/([^/]+)\/?$/)
    if (promptMatch) {
      const slug = decodeURIComponent(promptMatch[1])
      if (!isValidSlug(slug)) {
        const meta: Meta = {
          title: 'Prompt not found — MyPrompt',
          description: 'This prompt is not available.',
          canonical: canonicalUrl('/community'),
        }
        res.set('Cache-Control', CACHE_HEADER)
        res.set('Content-Type', 'text/html; charset=utf-8')
        res.status(404).send(renderHtml(await getTemplate(), meta))
        return
      }
      const { html, status } = await renderPrompt(slug)
      res.set('Cache-Control', CACHE_HEADER)
      res.set('Content-Type', 'text/html; charset=utf-8')
      res.status(status).send(html)
      return
    }

    const tagMatch = path.match(/^\/community\/tag\/([^/]+)\/?$/)
    const { html, status } = await renderCommunity(
      tagMatch ? decodeURIComponent(tagMatch[1]) : undefined,
    )
    res.set('Cache-Control', CACHE_HEADER)
    res.set('Content-Type', 'text/html; charset=utf-8')
    res.status(status).send(html)
  } catch (err) {
    // In caso di errore non bloccare l'utente: servi il guscio SPA.
    console.error('[ssr] error', err)
    res.set('Cache-Control', 'no-store')
    res.set('Content-Type', 'text/html; charset=utf-8')
    res.status(200).send(await getTemplate())
  }
})
