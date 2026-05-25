import { ref, computed, watch } from 'vue'
import { usePrompts } from './usePrompts'
import { useFolders } from './useFolders'
import type { Prompt } from '@/types'

export type DashboardFilter = 'all' | 'favorites' | 'recent'

export function useDashboard() {
  const { prompts, createPrompt, updatePrompt, deletePrompt, touchPrompt } = usePrompts()
  const { folders } = useFolders()

  const searchQuery = ref('')
  const activeFilter = ref<DashboardFilter>('all')
  const selectedId = ref<string | null>(null)

  const editorTitle = ref('')
  const editorContent = ref('')
  const editorTags = ref<string[]>([])

  const filteredPrompts = computed(() => {
    let list = [...(prompts.value ?? [])] as (Prompt & { id: string })[]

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

  const selectedPrompt = computed(() =>
    selectedId.value
      ? ((prompts.value ?? []) as (Prompt & { id: string })[]).find(
          p => p.id === selectedId.value,
        ) ?? null
      : null,
  )

  const allTags = computed(() => {
    const set = new Set<string>()
    ;(prompts.value ?? []).forEach(p => p.tags.forEach(t => set.add(t)))
    return [...set].sort()
  })

  const editorVariables = computed(() => {
    const matches = editorContent.value.match(/\{\{([^}]+)\}\}/g) ?? []
    return [...new Set(matches.map(m => m.slice(2, -2).trim()))]
  })

  watch(selectedPrompt, p => {
    if (p) {
      editorTitle.value = p.title
      editorContent.value = p.content
      editorTags.value = [...p.tags]
    }
  })

  function selectPrompt(id: string) {
    selectedId.value = id
    touchPrompt(id).catch(() => {})
  }

  function setFilter(f: DashboardFilter) {
    activeFilter.value = f
    selectedId.value = null
  }

  async function handleCreatePrompt() {
    const id = await createPrompt()
    editorTitle.value = 'Nuovo prompt'
    editorContent.value = ''
    editorTags.value = []
    selectedId.value = id
  }

  async function saveCurrentPrompt() {
    if (!selectedId.value) return
    await updatePrompt(selectedId.value, {
      title: editorTitle.value,
      content: editorContent.value,
      tags: editorTags.value,
    })
  }

  async function copyCurrentPrompt() {
    if (!selectedPrompt.value) return
    await navigator.clipboard.writeText(`# ${editorTitle.value}\n\n${editorContent.value}`)
  }

  async function duplicateCurrentPrompt() {
    if (!selectedPrompt.value) return
    const id = await createPrompt()
    await updatePrompt(id, {
      title: `${editorTitle.value} (copia)`,
      content: editorContent.value,
      tags: [...editorTags.value],
    })
    selectedId.value = id
  }

  async function deleteCurrentPrompt() {
    if (!selectedId.value) return
    await deletePrompt(selectedId.value)
    selectedId.value = null
  }

  async function toggleFavorite() {
    if (!selectedPrompt.value || !selectedId.value) return
    await updatePrompt(selectedId.value, { isFavorite: !selectedPrompt.value.isFavorite })
  }

  function addTag(tag: string) {
    const t = tag.trim().toLowerCase()
    if (t && !editorTags.value.includes(t)) editorTags.value.push(t)
  }

  function removeTag(tag: string) {
    editorTags.value = editorTags.value.filter(t => t !== tag)
  }

  function timeAgo(ts: { toMillis?: () => number } | null): string {
    if (!ts?.toMillis) return ''
    const diff = Date.now() - ts.toMillis()
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return 'adesso'
    if (mins < 60) return `${mins}min fa`
    const hours = Math.floor(mins / 60)
    if (hours < 24) return `${hours}h fa`
    const days = Math.floor(hours / 24)
    return days < 7 ? `${days}g fa` : `${Math.floor(days / 7)}sett fa`
  }

  return {
    prompts,
    folders,
    filteredPrompts,
    selectedPrompt,
    allTags,
    searchQuery,
    activeFilter,
    selectedId,
    editorTitle,
    editorContent,
    editorTags,
    editorVariables,
    selectPrompt,
    setFilter,
    handleCreatePrompt,
    saveCurrentPrompt,
    copyCurrentPrompt,
    duplicateCurrentPrompt,
    deleteCurrentPrompt,
    addTag,
    removeTag,
    timeAgo,
    toggleFavorite,
  }
}
