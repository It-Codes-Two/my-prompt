import { describe, it, expect, vi } from 'vitest'
import { ref } from 'vue'
import { useDashboardFilters } from '../useDashboardFilters'
import type { Prompt, Folder } from '@/types'
import type { Timestamp } from 'firebase/firestore'

function ts(ms: number): Timestamp {
  return { toMillis: () => ms } as unknown as Timestamp
}

function makePrompt(overrides: Partial<Prompt & { id: string }> = {}): Prompt & { id: string } {
  return {
    id: 'p1',
    userId: 'u1',
    folderId: null,
    title: 'Test prompt',
    content: 'Some content',
    tags: [],
    variableValues: {},
    isFavorite: false,
    isPinned: false,
    isArchived: false,
    createdAt: ts(1000),
    updatedAt: ts(1000),
    lastOpenedAt: null,
    usageCount: 0,
    publishedSlug: null,
    ...overrides,
  }
}

function makeFolder(overrides: Partial<Folder & { id: string }> = {}): Folder & { id: string } {
  return {
    id: 'f1',
    userId: 'u1',
    name: 'My Folder',
    color: null,
    icon: null,
    createdAt: ts(1000),
    updatedAt: ts(1000),
    ...overrides,
  }
}

describe('useDashboardFilters', () => {
  it('restituisce tutti i prompt con filtro "all"', () => {
    const prompts = ref([makePrompt({ id: 'p1' }), makePrompt({ id: 'p2' })])
    const { filteredPrompts } = useDashboardFilters(prompts, ref([]), vi.fn())
    expect(filteredPrompts.value).toHaveLength(2)
  })

  it('filtra per folderId', () => {
    const prompts = ref([
      makePrompt({ id: 'p1', folderId: 'f1' }),
      makePrompt({ id: 'p2', folderId: 'f2' }),
      makePrompt({ id: 'p3', folderId: null }),
    ])
    const { filteredPrompts, setFolderFilter } = useDashboardFilters(prompts, ref([]), vi.fn())
    setFolderFilter('f1')
    expect(filteredPrompts.value).toHaveLength(1)
    expect(filteredPrompts.value[0].id).toBe('p1')
  })

  it('filtra i preferiti', () => {
    const prompts = ref([
      makePrompt({ id: 'p1', isFavorite: true }),
      makePrompt({ id: 'p2', isFavorite: false }),
    ])
    const { filteredPrompts, setFilter } = useDashboardFilters(prompts, ref([]), vi.fn())
    setFilter('favorites')
    expect(filteredPrompts.value).toHaveLength(1)
    expect(filteredPrompts.value[0].id).toBe('p1')
  })

  it('filtro recent: ordina per lastOpenedAt e limita a 10', () => {
    const many = Array.from({ length: 15 }, (_, i) =>
      makePrompt({ id: `p${i}`, lastOpenedAt: ts(i * 1000) }),
    )
    const withNull = makePrompt({ id: 'pNull', lastOpenedAt: null })
    const prompts = ref([...many, withNull])
    const { filteredPrompts, setFilter } = useDashboardFilters(prompts, ref([]), vi.fn())
    setFilter('recent')
    expect(filteredPrompts.value).toHaveLength(10)
    expect(filteredPrompts.value[0].id).toBe('p14')
  })

  it('filtra per tag (case-insensitive)', () => {
    const prompts = ref([
      makePrompt({ id: 'p1', tags: ['Vue', 'TypeScript'] }),
      makePrompt({ id: 'p2', tags: ['React'] }),
    ])
    const { filteredPrompts, setTagFilter } = useDashboardFilters(prompts, ref([]), vi.fn())
    setTagFilter('vue')
    expect(filteredPrompts.value).toHaveLength(1)
    expect(filteredPrompts.value[0].id).toBe('p1')
  })

  it('cerca per titolo (case-insensitive)', () => {
    const prompts = ref([
      makePrompt({ id: 'p1', title: 'Email Template' }),
      makePrompt({ id: 'p2', title: 'Blog Post' }),
    ])
    const { filteredPrompts, searchQuery } = useDashboardFilters(prompts, ref([]), vi.fn())
    searchQuery.value = 'email'
    expect(filteredPrompts.value).toHaveLength(1)
    expect(filteredPrompts.value[0].id).toBe('p1')
  })

  it('cerca nel contenuto', () => {
    const prompts = ref([
      makePrompt({ id: 'p1', content: 'Write a blog post about AI' }),
      makePrompt({ id: 'p2', content: 'Translate this text' }),
    ])
    const { filteredPrompts, searchQuery } = useDashboardFilters(prompts, ref([]), vi.fn())
    searchQuery.value = 'blog'
    expect(filteredPrompts.value).toHaveLength(1)
  })

  it('cerca nei tag', () => {
    const prompts = ref([
      makePrompt({ id: 'p1', tags: ['marketing', 'seo'] }),
      makePrompt({ id: 'p2', tags: ['coding'] }),
    ])
    const { filteredPrompts, searchQuery } = useDashboardFilters(prompts, ref([]), vi.fn())
    searchQuery.value = 'seo'
    expect(filteredPrompts.value).toHaveLength(1)
  })

  it('folderPromptCounts aggrega correttamente', () => {
    const prompts = ref([
      makePrompt({ folderId: 'f1' }),
      makePrompt({ folderId: 'f1' }),
      makePrompt({ folderId: 'f2' }),
    ])
    const { folderPromptCounts } = useDashboardFilters(prompts, ref([]), vi.fn())
    expect(folderPromptCounts.value).toEqual({ f1: 2, f2: 1 })
  })

  it('folderPromptCounts ignora prompt senza folder', () => {
    const prompts = ref([makePrompt({ folderId: null })])
    const { folderPromptCounts } = useDashboardFilters(prompts, ref([]), vi.fn())
    expect(folderPromptCounts.value).toEqual({})
  })

  it('allTags restituisce set univoco e ordinato', () => {
    const prompts = ref([
      makePrompt({ tags: ['vue', 'typescript'] }),
      makePrompt({ tags: ['vue', 'react'] }),
    ])
    const { allTags } = useDashboardFilters(prompts, ref([]), vi.fn())
    expect(allTags.value).toEqual(['react', 'typescript', 'vue'])
  })

  it('isLibraryEmpty è true con lista vuota', () => {
    const { isLibraryEmpty } = useDashboardFilters(ref([]), ref([]), vi.fn())
    expect(isLibraryEmpty.value).toBe(true)
  })

  it('chiama clearSelection quando si cambia filtro', () => {
    const clear = vi.fn()
    const { setFilter } = useDashboardFilters(ref([]), ref([]), clear)
    setFilter('favorites')
    expect(clear).toHaveBeenCalled()
  })

  it('setFilter resetta folder e tag attivi', () => {
    const prompts = ref([makePrompt({ folderId: 'f1', tags: ['vue'] })])
    const { activeFilter, activeFolderId, activeTag, setFolderFilter, setTagFilter, setFilter } =
      useDashboardFilters(prompts, ref([]), vi.fn())
    setFolderFilter('f1')
    setTagFilter('vue')
    setFilter('favorites')
    expect(activeFolderId.value).toBeNull()
    expect(activeTag.value).toBeNull()
    expect(activeFilter.value).toBe('favorites')
  })

  it('filterLabel corrisponde al filtro attivo', () => {
    const folders = ref([makeFolder({ id: 'f1', name: 'Lavoro' })])
    const { filterLabel, setFilter, setFolderFilter } = useDashboardFilters(
      ref([]),
      folders,
      vi.fn(),
    )
    expect(filterLabel.value).toBe('All prompts')
    setFilter('favorites')
    expect(filterLabel.value).toBe('Favorites')
    setFolderFilter('f1')
    expect(filterLabel.value).toBe('Lavoro')
  })
})
