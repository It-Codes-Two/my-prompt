import { ref, nextTick } from 'vue'
import type { DashboardFeedback } from '../types'
import type { PromptEditorDeps } from './types'

export function useEditorDeleteModal(deps: PromptEditorDeps) {
  const feedback = ref<DashboardFeedback | null>(null)
  const deleteModalKey = ref(0)
  const pendingDeleteId = ref<string | null>(null)

  function openDeleteModal(id: string, title: string) {
    pendingDeleteId.value = id
    feedback.value = null
    deleteModalKey.value += 1
    nextTick(() => {
      feedback.value = { kind: 'confirm-delete', title }
    })
  }

  function requestDelete() {
    if (!deps.selectedId.value) return
    openDeleteModal(deps.selectedId.value, deps.selectedPrompt.value?.title || 'Senza titolo')
  }

  function requestDeletePrompt(id: string, title: string) {
    openDeleteModal(id, title)
  }

  function closeFeedback() {
    feedback.value = null
    pendingDeleteId.value = null
  }

  async function confirmDelete() {
    if (!pendingDeleteId.value) return
    const id = pendingDeleteId.value
    pendingDeleteId.value = null
    feedback.value = null
    await deps.deletePrompt(id)
    if (deps.selectedId.value === id) deps.clearSelection()
  }

  return {
    feedback,
    deleteModalKey,
    requestDelete,
    requestDeletePrompt,
    closeFeedback,
    confirmDelete,
  }
}
