import { ref, computed, watch, type Ref, type ComputedRef } from 'vue'
import {
  extractVariables,
  fillPromptTemplate,
  syncVariableValues,
} from '@/composables/usePromptVariables'
import type { Prompt } from '@/types'
import type { DashboardEditorContext } from './types'

interface PromptEditorDeps {
  selectedId: Ref<string | null>
  selectedPrompt: ComputedRef<(Prompt & { id: string }) | null>
  activeFolderId: Ref<string | null>
  createPrompt: (folderId?: string | null) => Promise<string>
  updatePrompt: (id: string, data: Partial<Omit<Prompt, 'userId' | 'createdAt'>>) => Promise<void>
  deletePrompt: (id: string) => Promise<void>
  clearSelection: () => void
}

export function usePromptEditorState(deps: PromptEditorDeps): DashboardEditorContext {
  const editorTitle = ref('')
  const editorContent = ref('')
  const editorTags = ref<string[]>([])
  const editorFolderId = ref<string | null>(null)
  const editorVariableValues = ref<Record<string, string>>({})
  const showInsertVar = ref(false)
  const newVarName = ref('')

  const editorVariables = computed(() => extractVariables(editorContent.value))

  const filledPreview = computed(() =>
    fillPromptTemplate(editorContent.value, editorVariableValues.value),
  )

  watch(editorVariables, vars => {
    editorVariableValues.value = syncVariableValues(vars, editorVariableValues.value)
  })

  watch(deps.selectedPrompt, p => {
    if (p) {
      editorTitle.value = p.title
      editorContent.value = p.content
      editorTags.value = [...p.tags]
      editorFolderId.value = p.folderId
      editorVariableValues.value = syncVariableValues(
        extractVariables(p.content),
        p.variableValues ?? {},
      )
    }
  })

  async function handleCreatePrompt() {
    const id = await deps.createPrompt(deps.activeFolderId.value)
    editorTitle.value = 'Nuovo prompt'
    editorContent.value = ''
    editorTags.value = []
    editorFolderId.value = deps.activeFolderId.value
    editorVariableValues.value = {}
    deps.selectedId.value = id
  }

  async function saveCurrentPrompt() {
    if (!deps.selectedId.value) return
    await deps.updatePrompt(deps.selectedId.value, {
      title: editorTitle.value,
      content: editorContent.value,
      tags: editorTags.value,
      folderId: editorFolderId.value,
      variableValues: editorVariableValues.value,
    })
  }

  async function copyCurrentPrompt() {
    if (!deps.selectedPrompt.value) return
    const body = fillPromptTemplate(editorContent.value, editorVariableValues.value)
    await navigator.clipboard.writeText(`${editorTitle.value}\n\n${body}`)
  }

  async function duplicateCurrentPrompt() {
    if (!deps.selectedPrompt.value) return
    const id = await deps.createPrompt(editorFolderId.value)
    await deps.updatePrompt(id, {
      title: `${editorTitle.value} (copia)`,
      content: editorContent.value,
      tags: [...editorTags.value],
      variableValues: { ...editorVariableValues.value },
    })
    deps.selectedId.value = id
  }

  async function deleteCurrentPrompt() {
    if (!deps.selectedId.value) return
    await deps.deletePrompt(deps.selectedId.value)
    deps.clearSelection()
  }

  async function toggleFavorite() {
    if (!deps.selectedPrompt.value || !deps.selectedId.value) return
    await deps.updatePrompt(deps.selectedId.value, {
      isFavorite: !deps.selectedPrompt.value.isFavorite,
    })
  }

  function addTag(tag: string) {
    const t = tag.trim().toLowerCase()
    if (t && !editorTags.value.includes(t)) editorTags.value.push(t)
  }

  function removeTag(tag: string) {
    editorTags.value = editorTags.value.filter(t => t !== tag)
  }

  function handleTagKeydown(e: KeyboardEvent) {
    if (e.key !== 'Enter' && e.key !== ',') return
    e.preventDefault()
    const input = e.target as HTMLInputElement
    addTag(input.value)
    input.value = ''
  }

  function setVariableValue(name: string, value: string) {
    editorVariableValues.value = { ...editorVariableValues.value, [name]: value }
  }

  function insertVariable(name: string) {
    const trimmed = name.trim().replace(/\s+/g, '_').toLowerCase()
    if (!trimmed) return
    const snippet = `{{${trimmed}}}`
    editorContent.value = editorContent.value
      ? `${editorContent.value}${editorContent.value.endsWith(' ') ? '' : ' '}${snippet}`
      : snippet
  }

  function submitInsertVar() {
    if (!newVarName.value.trim()) return
    insertVariable(newVarName.value)
    newVarName.value = ''
    showInsertVar.value = false
  }

  return {
    editorTitle,
    editorContent,
    editorTags,
    editorFolderId,
    editorVariableValues,
    editorVariables,
    filledPreview,
    handleCreatePrompt,
    saveCurrentPrompt,
    copyCurrentPrompt,
    duplicateCurrentPrompt,
    deleteCurrentPrompt,
    toggleFavorite,
    addTag,
    removeTag,
    handleTagKeydown,
    setVariableValue,
    insertVariable,
    showInsertVar,
    newVarName,
    submitInsertVar,
  }
}
