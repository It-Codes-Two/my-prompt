import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { useCommunityExplore } from '../useCommunityExplore'
import type { PublicPrompt } from '@/types'
import type { Timestamp } from 'firebase/firestore'

function ts(ms = 0): Timestamp {
  return { toMillis: () => ms } as unknown as Timestamp
}

function makePublicPrompt(
  overrides: Partial<PublicPrompt & { id: string }> = {},
): PublicPrompt & { id: string } {
  return {
    id: 'p1',
    slug: 'p1',
    authorId: 'u1',
    authorName: 'Test',
    title: 'Test',
    description: '',
    content: '',
    tags: [],
    variableValues: {},
    sourcePromptId: null,
    status: 'published',
    forkCount: 0,
    copyCount: 0,
    createdAt: ts(),
    updatedAt: ts(),
    publishedAt: ts(),
    ...overrides,
  }
}

describe('useCommunityExplore', () => {
  describe('promptsForCategory', () => {
    it('restituisce i prompt con tag corrispondente alla categoria', () => {
      const prompts = ref([
        makePublicPrompt({ id: 'p1', tags: ['Writing'] }),
        makePublicPrompt({ id: 'p2', tags: ['Code'] }),
        makePublicPrompt({ id: 'p3', tags: ['Writing', 'Marketing'] }),
      ])
      const { promptsForCategory } = useCommunityExplore({ prompts })
      const result = promptsForCategory('writing')
      expect(result).toHaveLength(2)
      expect(result.map(p => p.id)).toEqual(['p1', 'p3'])
    })

    it('restituisce array vuoto se nessun prompt matcha', () => {
      const prompts = ref([makePublicPrompt({ tags: ['Code'] })])
      const { promptsForCategory } = useCommunityExplore({ prompts })
      expect(promptsForCategory('writing')).toHaveLength(0)
    })

    it('restituisce array vuoto per slug inesistente', () => {
      const prompts = ref([makePublicPrompt({ tags: ['Writing'] })])
      const { promptsForCategory } = useCommunityExplore({ prompts })
      expect(promptsForCategory('inesistente')).toHaveLength(0)
    })

    it('funziona con lista di prompt vuota', () => {
      const { promptsForCategory } = useCommunityExplore({ prompts: ref([]) })
      expect(promptsForCategory('writing')).toHaveLength(0)
    })
  })

  describe('categoriesWithCounts', () => {
    it('conta correttamente i prompt per categoria', () => {
      const prompts = ref([
        makePublicPrompt({ tags: ['Writing'] }),
        makePublicPrompt({ tags: ['Writing'] }),
        makePublicPrompt({ tags: ['Code'] }),
      ])
      const { categoriesWithCounts } = useCommunityExplore({ prompts })
      const writing = categoriesWithCounts.value.find(c => c.slug === 'writing')
      const code = categoriesWithCounts.value.find(c => c.slug === 'code')
      expect(writing?.count).toBe(2)
      expect(code?.count).toBe(1)
    })

    it('restituisce count 0 per categorie senza prompt', () => {
      const prompts = ref([makePublicPrompt({ tags: ['Writing'] })])
      const { categoriesWithCounts } = useCommunityExplore({ prompts })
      const study = categoriesWithCounts.value.find(c => c.slug === 'study')
      expect(study?.count).toBe(0)
    })

    it('include tutte le 5 categorie', () => {
      const { categoriesWithCounts } = useCommunityExplore({ prompts: ref([]) })
      expect(categoriesWithCounts.value).toHaveLength(5)
    })

    it('è reattivo: aggiorna i count quando cambiano i prompt', () => {
      const prompts = ref([makePublicPrompt({ tags: ['Writing'] })])
      const { categoriesWithCounts } = useCommunityExplore({ prompts })
      expect(categoriesWithCounts.value.find(c => c.slug === 'writing')?.count).toBe(1)
      prompts.value = [
        ...prompts.value,
        makePublicPrompt({ id: 'p2', tags: ['Writing'] }),
      ]
      expect(categoriesWithCounts.value.find(c => c.slug === 'writing')?.count).toBe(2)
    })
  })

  describe('categoryMeta', () => {
    it('restituisce i metadati della categoria', () => {
      const { categoryMeta } = useCommunityExplore({ prompts: ref([]) })
      const meta = categoryMeta('writing')
      expect(meta?.label).toBe('Writing')
      expect(meta?.description).toBeTruthy()
    })

    it('restituisce undefined per slug inesistente', () => {
      const { categoryMeta } = useCommunityExplore({ prompts: ref([]) })
      expect(categoryMeta('inesistente')).toBeUndefined()
    })
  })
})
