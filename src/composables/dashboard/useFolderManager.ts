import { ref, type Ref, type ComputedRef } from 'vue'
import { getPromptIdFromDragEvent } from '@/composables/ui/usePromptDrag'
import type { Folder, Prompt } from '@/types'
import type { DashboardFoldersContext } from './types'

interface FolderManagerDeps {
  folders: Ref<(Folder & { id: string })[] | null | undefined>
  prompts: Ref<(Prompt & { id: string })[] | null | undefined>
  createFolder: (name: string) => Promise<string>
  deleteFolder: (folderId: string) => Promise<void>
  updatePrompt: (id: string, data: Partial<Omit<Prompt, 'userId' | 'createdAt'>>) => Promise<void>
  selectedId: Ref<string | null>
  editorFolderId: Ref<string | null>
  setFolderFilter: (folderId: string) => void
  clearSelection: () => void
  activeFolderId: Ref<string | null>
  canCreateFolder: ComputedRef<boolean>
}

export function useFolderManager(deps: FolderManagerDeps): DashboardFoldersContext {
  const isCreatingFolder = ref(false)
  const newFolderName = ref('')
  const draggingPromptId = ref<string | null>(null)
  const dropTargetFolderId = ref<string | null>(null)
  const isDropTargetUncategorized = ref(false)
  const deletingFolderId = ref<string | null>(null)
  const deleteFolderSuccess = ref(false)
  const showUpgradeModal = ref(false)

  function startCreateFolder() {
    isCreatingFolder.value = true
    newFolderName.value = ''
  }

  function cancelCreateFolder() {
    isCreatingFolder.value = false
    newFolderName.value = ''
  }

  async function submitCreateFolder() {
    const name = newFolderName.value.trim()
    if (!name) return
    if (!deps.canCreateFolder.value) {
      showUpgradeModal.value = true
      cancelCreateFolder()
      return
    }
    const id = await deps.createFolder(name)
    cancelCreateFolder()
    deps.setFolderFilter(id)
  }

  function handleCreateFolderKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault()
      submitCreateFolder()
    }
    if (e.key === 'Escape') cancelCreateFolder()
  }

  function onPromptDragStart(promptId: string) {
    draggingPromptId.value = promptId
  }

  function onPromptDragEnd() {
    draggingPromptId.value = null
    dropTargetFolderId.value = null
    isDropTargetUncategorized.value = false
  }

  function onFolderDragOver(folderId: string | null) {
    if (folderId === null) {
      isDropTargetUncategorized.value = true
      dropTargetFolderId.value = null
      return
    }
    isDropTargetUncategorized.value = false
    dropTargetFolderId.value = folderId
  }

  function onFolderDragLeave() {
    dropTargetFolderId.value = null
    isDropTargetUncategorized.value = false
  }

  async function movePromptToFolder(promptId: string, folderId: string | null) {
    const prompt = (deps.prompts.value ?? []).find(p => p.id === promptId)
    if (!prompt || prompt.folderId === folderId) return
    await deps.updatePrompt(promptId, { folderId })
    if (deps.selectedId.value === promptId) deps.editorFolderId.value = folderId
  }

  function requestDeleteFolder(folderId: string) {
    deletingFolderId.value = folderId
  }

  function cancelDeleteFolder() {
    deletingFolderId.value = null
  }

  async function confirmDeleteFolder() {
    const id = deletingFolderId.value
    if (!id) return
    await deps.deleteFolder(id)
    if (deps.activeFolderId.value === id) deps.clearSelection()
    deletingFolderId.value = null
    deleteFolderSuccess.value = true
    setTimeout(() => { deleteFolderSuccess.value = false }, 3000)
  }

  async function onPromptDrop(folderId: string | null, event: DragEvent) {
    const promptId = getPromptIdFromDragEvent(event)
    if (!promptId) return
    await movePromptToFolder(promptId, folderId)
    onPromptDragEnd()
  }

  return {
    folders: deps.folders,
    isCreatingFolder,
    newFolderName,
    showUpgradeModal,
    draggingPromptId,
    dropTargetFolderId,
    isDropTargetUncategorized,
    deletingFolderId,
    deleteFolderSuccess,
    startCreateFolder,
    cancelCreateFolder,
    submitCreateFolder,
    handleCreateFolderKeydown,
    onPromptDragStart,
    onPromptDragEnd,
    onFolderDragOver,
    onFolderDragLeave,
    onPromptDrop,
    movePromptToFolder,
    requestDeleteFolder,
    cancelDeleteFolder,
    confirmDeleteFolder,
  }
}
