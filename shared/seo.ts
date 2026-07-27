// Canonical origin della web app, usato per canonical URL, sitemap, OpenGraph.
// `functions/` non può importare fuori dal suo `rootDir: src`, quindi tiene
// una copia sincronizzata in `functions/src/seo.ts` che legge SITE_ORIGIN
// dal proprio env.
export const SITE_ORIGIN = import.meta.env.VITE_SITE_ORIGIN || 'http://localhost:5173'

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
