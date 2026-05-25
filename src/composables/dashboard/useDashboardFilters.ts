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

  const filteredPrompts = computed(() => {
    let list = [...(prompts.value ?? [])] as (Prompt & { id: string })[]

    if (activeFolderId.value) {
      list = list.filter(p => p.folderId === activeFolderId.value)
    }

    if (activeFilter.value === 'favorites') {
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
    return (folders.value ?? []).find(f => f.id === activeFolderId.value)?.name ?? 'Cartella'
  })

  const filterLabel = computed(() => {
    if (activeFolderId.value) return activeFolderName.value ?? 'Cartella'
    if (activeFilter.value === 'favorites') return 'Preferiti'
    if (activeFilter.value === 'recent') return 'Recenti'
    return 'Tutti i prompt'
  })

  const filterDescription = computed(() => {
    if (activeFolderId.value) return 'Prompt in questa cartella'
    if (activeFilter.value === 'favorites') return 'I prompt che hai contrassegnato'
    if (activeFilter.value === 'recent') return 'Aperti di recente'
    return 'I prompt che hai salvato'
  })

  const isLibraryEmpty = computed(() => (prompts.value ?? []).length === 0)

  function setFilter(f: DashboardFilter | string) {
    activeFolderId.value = null
    activeFilter.value = f as DashboardFilter
    clearSelection()
  }

  function setFolderFilter(folderId: string) {
    activeFolderId.value = folderId
    clearSelection()
  }

  return {
    searchQuery,
    activeFilter,
    activeFolderId,
    filteredPrompts,
    folderPromptCounts,
    allTags,
    filterLabel,
    filterDescription,
    isLibraryEmpty,
    setFilter,
    setFolderFilter,
  }
}
