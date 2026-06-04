// Canonical production origin della web app (sottodominio `app`).
// Single source of truth SEO: canonical URL, sitemap, OpenGraph.
//
// NOTE: `functions/` non può importare fuori dal suo `rootDir: src`, quindi
// tiene una copia sincronizzata in `functions/src/seo.ts`. Se cambi qui,
// aggiorna anche lì.
export const SITE_ORIGIN = 'https://app.myprompt.dev'

/** Costruisce un URL assoluto canonico da un path applicativo. */
export function canonicalUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${SITE_ORIGIN}${clean === '/' ? '' : clean}`
}

/** URL canonico di un prompt pubblico. */
export function promptUrl(slug: string): string {
  return canonicalUrl(`/p/${encodeURIComponent(slug)}`)
}

/** URL canonico di una tag-page community. */
export function tagUrl(tag: string): string {
  return canonicalUrl(`/community/tag/${encodeURIComponent(tag)}`)
}

/** URL canonico della home community. */
export const COMMUNITY_URL = canonicalUrl('/community')
