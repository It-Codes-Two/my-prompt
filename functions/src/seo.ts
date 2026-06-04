// Copia sincronizzata di `shared/seo.ts`.
// `functions/` ha `rootDir: src` e non può importare fuori da qui, quindi
// la costante è duplicata. Se cambi il dominio, aggiorna ENTRAMBI i file.
export const SITE_ORIGIN = 'https://app.myprompt.dev'

export function canonicalUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${SITE_ORIGIN}${clean === '/' ? '' : clean}`
}

export function promptUrl(slug: string): string {
  return canonicalUrl(`/p/${encodeURIComponent(slug)}`)
}

export function tagUrl(tag: string): string {
  return canonicalUrl(`/community/tag/${encodeURIComponent(tag)}`)
}
