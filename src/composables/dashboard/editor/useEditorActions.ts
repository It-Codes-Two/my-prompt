import { ref, type ComputedRef } from 'vue'
import { fillPromptTemplate } from '@/composables/data/usePromptVariables'
import type { Prompt } from '@/types'
import type { PromptEditorDeps, EditorForm } from './types'
import type { EditorVariables } from './useEditorVariables'

const SUCCESS_FLASH_MS = 2000

interface EditorActionsInput {
  deps: PromptEditorDeps
  form: EditorForm
  variables: Pick<EditorVariables, 'editorVariableValues' | 'clearVariableValues'>
  canCreatePrompt: ComputedRef<boolean>
}

export function useEditorActions({ deps, form, variables, canCreatePrompt }: EditorActionsInput) {
  const saveSuccess = ref(false)
  const copySuccess = ref(false)
  const showUpgradeModal = ref(false)

  let saveTimer: ReturnType<typeof setTimeout> | undefined
  let copyTimer: ReturnType<typeof setTimeout> | undefined

  function flashSaveSuccess() {
    saveSuccess.value = true
    if (saveTimer) clearTimeout(saveTimer)
    saveTimer = setTimeout(() => { saveSuccess.value = false }, SUCCESS_FLASH_MS)
  }

  function flashCopySuccess() {
    copySuccess.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { copySuccess.value = false }, SUCCESS_FLASH_MS)
  }

  async function handleCreatePrompt() {
    if (!canCreatePrompt.value) {
      showUpgradeModal.value = true
      return
    }
    const id = await deps.createPrompt(deps.activeFolderId.value)
    form.resetForNewPrompt(deps.activeFolderId.value)
    variables.clearVariableValues()
    deps.selectedId.value = id
  }

  async function saveCurrentPrompt() {
    if (!deps.selectedId.value) return
    await deps.updatePrompt(deps.selectedId.value, {
      title: form.editorTitle.value,
      content: form.editorContent.value,
      tags: form.editorTags.value,
      folderId: form.editorFolderId.value,
      variableValues: variables.editorVariableValues.value,
    })
    flashSaveSuccess()
  }

  async function copyCurrentPrompt() {
    if (!deps.selectedPrompt.value) return
    const body = fillPromptTemplate(
      form.editorContent.value,
      variables.editorVariableValues.value,
    )
    await navigator.clipboard.writeText(`${form.editorTitle.value}\n\n${body}`)
    flashCopySuccess()
  }

  async function duplicatePrompt(prompt: Prompt & { id: string }) {
    const id = await deps.createPrompt(prompt.folderId)
    await deps.updatePrompt(id, {
      title: `${prompt.title || 'Untitled'} (copy)`,
      content: prompt.content,
      tags: [...prompt.tags],
      folderId: prompt.folderId,
      variableValues: { ...(prompt.variableValues ?? {}) },
    })
    deps.selectedId.value = id
  }

  async function duplicateCurrentPrompt() {
    if (!deps.selectedPrompt.value) return
    await duplicatePrompt(deps.selectedPrompt.value)
  }

  async function toggleFavorite() {
    if (!deps.selectedPrompt.value || !deps.selectedId.value) return
    await deps.updatePrompt(deps.selectedId.value, {
      isFavorite: !deps.selectedPrompt.value.isFavorite,
    })
  }

  async function toggleFavoritePrompt(prompt: Prompt & { id: string }) {
    await deps.updatePrompt(prompt.id, { isFavorite: !prompt.isFavorite })
  }

  return {
    saveSuccess,
    copySuccess,
    showUpgradeModal,
    handleCreatePrompt,
    saveCurrentPrompt,
    copyCurrentPrompt,
    duplicatePrompt,
    duplicateCurrentPrompt,
    toggleFavorite,
    toggleFavoritePrompt,
  }
}
