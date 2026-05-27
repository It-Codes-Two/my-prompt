import { ref, computed, type Ref } from 'vue'
import type { Folder, Prompt } from '@/types'
import type { DashboardFilter, DashboardFiltersContext } from './types'

export function useDashboardFilters(
  prompts: Ref<(Prompt & { id: string })[] | null | undefined>,
  folders: Ref<(Folder & { id: string })[] | null | undefined>,
  clearSelection: () => void,
): DashboardFiltersContext {
  const searchQuery = ref('')
  const activeFilter = ref<DashboardFilter>('all')
  const activeFolderId = ref<string | null>(null)
  const activeTag = ref<string | null>(null)

  const filteredPrompts = computed(() => {
    let list = [...(prompts.value ?? [])] as (Prompt & { id: string })[]

    if (activeFolderId.value) {
      list = list.filter(p => p.folderId === activeFolderId.value)
    }

    if (activeTag.value) {
      const t = activeTag.value.toLowerCase()
      list = list.filter(p => p.tags.some(tag => tag.toLowerCase() === t))
    } else if (activeFilter.value === 'favorites') {
      list = list.filter(p => p.isFavorite)
    } else if (activeFilter.value === 'recent') {
      list = list
        .filter(p => p.lastOpenedAt !== null)
        .sort((a, b) => (b.lastOpenedAt?.toMillis() ?? 0) - (a.lastOpenedAt?.toMillis() ?? 0))
        .slice(0, 10)
    }

    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase()
      list = list.filter(
        p =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.tags.some(t => t.toLowerCase().includes(q)),
      )
    }

    return list
  })

  const folderPromptCounts = computed(() => {
    const counts: Record<string, number> = {}
    for (const p of prompts.value ?? []) {
      if (p.folderId) counts[p.folderId] = (counts[p.folderId] ?? 0) + 1
    }
    return counts
  })

  const allTags = computed(() => {
    const set = new Set<string>()
    ;(prompts.value ?? []).forEach(p => p.tags.forEach(t => set.add(t)))
    return [...set].sort()
  })

  const activeFolderName = computed(() => {
    if (!activeFolderId.value) return null
    return (folders.value ?? []).find(f => f.id === activeFolderId.value)?.name ?? 'Folder'
  })

  const filterLabel = computed(() => {
    if (activeFolderId.value) return activeFolderName.value ?? 'Folder'
    if (activeFilter.value === 'favorites') return 'Favorites'
    if (activeFilter.value === 'recent') return 'Recent'
    return 'All prompts'
  })

  const filterDescription = computed(() => {
    if (activeFolderId.value) return 'Prompts in this folder'
    if (activeFilter.value === 'favorites') return 'Prompts you have starred'
    if (activeFilter.value === 'recent') return 'Recently opened'
    return 'Prompts you have saved'
  })

  const isLibraryEmpty = computed(() => (prompts.value ?? []).length === 0)

  function setFilter(f: DashboardFilter | string) {
    activeFolderId.value = null
    activeTag.value = null
    activeFilter.value = f as DashboardFilter
    clearSelection()
  }

  function setFolderFilter(folderId: string) {
    activeTag.value = null
    activeFolderId.value = folderId
    clearSelection()
  }

  function setTagFilter(tag: string) {
    activeFolderId.value = null
    activeFilter.value = 'all'
    activeTag.value = tag
    clearSelection()
  }

  return {
    searchQuery,
    activeFilter,
    activeFolderId,
    activeTag,
    filteredPrompts,
    folderPromptCounts,
    allTags,
    filterLabel,
    filterDescription,
    isLibraryEmpty,
    setFilter,
    setFolderFilter,
    setTagFilter,
  }
}
