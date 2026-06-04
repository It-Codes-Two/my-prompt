import { describe, it, expect } from 'vitest'
import { promptUrl, tagUrl, canonicalUrl, SITE_ORIGIN } from './seo'

describe('seo url builders', () => {
  it('builds canonical prompt and tag urls', () => {
    expect(promptUrl('my-slug')).toBe(`${SITE_ORIGIN}/p/my-slug`)
    expect(tagUrl('writing')).toBe(`${SITE_ORIGIN}/community/tag/writing`)
  })

  it('encodes dynamic segments so HTML-breaking chars cannot escape the URL', () => {
    const payload = '"><script>alert(1)</script>'
    const tag = tagUrl(payload)
    const prompt = promptUrl(payload)
    expect(tag).not.toContain('<script>')
    expect(tag).not.toContain('"')
    expect(prompt).not.toContain('<script>')
    expect(tag).toContain(encodeURIComponent(payload))
  })

  it('preserves free-form tags with spaces as valid url-encoded segments', () => {
    expect(tagUrl('deep work')).toBe(`${SITE_ORIGIN}/community/tag/deep%20work`)
  })

  it('canonicalUrl leaves an explicit path untouched', () => {
    expect(canonicalUrl('/community')).toBe(`${SITE_ORIGIN}/community`)
  })
})
