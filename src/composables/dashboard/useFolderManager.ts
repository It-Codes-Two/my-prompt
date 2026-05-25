import { ref, type Ref } from 'vue'
import { getPromptIdFromDragEvent } from '@/composables/ui/usePromptDrag'
import type { Folder, Prompt } from '@/types'
import type { DashboardFoldersContext } from './types'

interface FolderManagerDeps {
  folders: Ref<(Folder & { id: string })[] | null | undefined>
  prompts: Ref<(Prompt & { id: string })[] | null | undefined>
  createFolder: (name: string) => Promise<string>
  updatePrompt: (id: string, data: Partial<Omit<Prompt, 'userId' | 'createdAt'>>) => Promise<void>
  selectedId: Ref<string | null>
  editorFolderId: Ref<string | null>
  setFolderFilter: (folderId: string) => void
}

export function useFolderManager(deps: FolderManagerDeps): DashboardFoldersContext {
  const isCreatingFolder = ref(false)
  const newFolderName = ref('')
  const draggingPromptId = ref<string | null>(null)
  const dropTargetFolderId = ref<string | null>(null)
  const isDropTargetUncategorized = ref(false)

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
    draggingPromptId,
    dropTargetFolderId,
    isDropTargetUncategorized,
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
  }
}
