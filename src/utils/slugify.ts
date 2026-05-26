const SLUG_FALLBACK = 'prompt'
const SLUG_MAX_LENGTH = 60

export function slugify(value: string): string {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, SLUG_MAX_LENGTH)

  return normalized || SLUG_FALLBACK
}

export function buildCandidateSlug(value: string, attempt: number): string {
  const base = slugify(value)
  if (attempt <= 0) return base
  const suffix = `-${attempt + 1}`
  const maxBase = SLUG_MAX_LENGTH - suffix.length
  return `${base.slice(0, maxBase)}${suffix}`
}
