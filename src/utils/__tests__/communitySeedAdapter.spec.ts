import { describe, it, expect, vi } from 'vitest'

vi.mock('firebase/firestore', () => ({
  Timestamp: {
    fromDate: (d: Date) => ({ toMillis: () => d.getTime() }),
  },
}))

vi.mock('@/data/community-seed-prompts.json', () => ({
  default: [],
}))

describe('sortPublicPrompts', () => {
  it('ordina dal più recente al più vecchio', async () => {
    const { sortPublicPrompts } = await import('../communitySeedAdapter')

    const prompts = [
      { slug: 'old', publishedAt: { toMillis: () => 1000 } },
      { slug: 'new', publishedAt: { toMillis: () => 3000 } },
      { slug: 'mid', publishedAt: { toMillis: () => 2000 } },
    ] as never[]

    const sorted = sortPublicPrompts(prompts)
    expect(sorted.map((p: { slug: string }) => p.slug)).toEqual(['new', 'mid', 'old'])
  })

  it('gestisce publishedAt null (messo in fondo)', async () => {
    const { sortPublicPrompts } = await import('../communitySeedAdapter')

    const prompts = [
      { slug: 'real', publishedAt: { toMillis: () => 1000 } },
      { slug: 'null', publishedAt: null },
    ] as never[]

    const sorted = sortPublicPrompts(prompts)
    expect(sorted[0]).toMatchObject({ slug: 'real' })
    expect(sorted[1]).toMatchObject({ slug: 'null' })
  })

  it('non muta l\'array originale', async () => {
    const { sortPublicPrompts } = await import('../communitySeedAdapter')

    const prompts = [
      { slug: 'a', publishedAt: { toMillis: () => 1000 } },
      { slug: 'b', publishedAt: { toMillis: () => 2000 } },
    ] as never[]

    const original = [...prompts]
    sortPublicPrompts(prompts)
    expect(prompts).toEqual(original)
  })

  it('restituisce array vuoto per input vuoto', async () => {
    const { sortPublicPrompts } = await import('../communitySeedAdapter')
    expect(sortPublicPrompts([])).toEqual([])
  })
})
