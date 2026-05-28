import { describe, it, expect } from 'vitest'
import {
  COMMUNITY_CATEGORIES,
  findCategoryBySlug,
  promptMatchesCategory,
} from '../communityCategories'

describe('findCategoryBySlug', () => {
  it('trova una categoria esistente', () => {
    const cat = findCategoryBySlug('writing')
    expect(cat).toBeDefined()
    expect(cat?.label).toBe('Writing')
  })

  it('restituisce undefined per slug inesistente', () => {
    expect(findCategoryBySlug('inesistente')).toBeUndefined()
  })

  it('trova tutte le categorie previste', () => {
    const slugs = COMMUNITY_CATEGORIES.map(c => c.slug)
    for (const slug of slugs) {
      expect(findCategoryBySlug(slug)).toBeDefined()
    }
  })
})

describe('promptMatchesCategory', () => {
  it('matcha quando il tag corrisponde alla label (case-insensitive)', () => {
    expect(promptMatchesCategory(['Writing', 'seo'], 'writing')).toBe(true)
  })

  it('matcha anche con tag in minuscolo', () => {
    expect(promptMatchesCategory(['writing'], 'writing')).toBe(true)
  })

  it('matcha anche con tag in maiuscolo', () => {
    expect(promptMatchesCategory(['WRITING'], 'writing')).toBe(true)
  })

  it('non matcha se il tag non è presente', () => {
    expect(promptMatchesCategory(['code', 'marketing'], 'writing')).toBe(false)
  })

  it('non matcha per slug inesistente', () => {
    expect(promptMatchesCategory(['writing'], 'inesistente')).toBe(false)
  })

  it('non matcha per match parziale (solo match esatto)', () => {
    expect(promptMatchesCategory(['copywriting'], 'writing')).toBe(false)
  })

  it('gestisce array di tag undefined/vuoto', () => {
    expect(promptMatchesCategory(undefined, 'writing')).toBe(false)
    expect(promptMatchesCategory([], 'writing')).toBe(false)
  })

  it('funziona per tutte le categorie', () => {
    const cases: [string, string][] = [
      ['Code', 'code'],
      ['Marketing', 'marketing'],
      ['Productivity', 'productivity'],
      ['Study', 'study'],
    ]
    for (const [tag, slug] of cases) {
      expect(promptMatchesCategory([tag], slug)).toBe(true)
    }
  })
})
