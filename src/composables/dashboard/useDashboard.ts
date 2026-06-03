import { useCurrentUser } from 'vuefire'
import { usePrompts } from '@/composables/data/usePrompts'
import { useFolders } from '@/composables/data/useFolders'
import { useDashboardUser } from './useDashboardUser'
import { useDashboardFilters } from './useDashboardFilters'
import { useDashboardSelection } from './useDashboardSelection'
import { usePromptEditorState } from './usePromptEditorState'
import { useFolderManager } from './useFolderManager'
import { useDashboardLayout } from './useDashboardLayout'
import { usePlan } from '@/composables/usePlan'
import type { DashboardContext } from './types'

export type { DashboardContext, DashboardFilter } from './types'

export function useDashboard(): DashboardContext {
  const userRef = useCurrentUser()
  const { prompts, promptsPending, createPrompt, updatePrompt, deletePrompt, touchPrompt } = usePrompts()
  const { folders, createFolder, deleteFolder } = useFolders()

  const { canCreateFolder } = usePlan()
  const user = useDashboardUser(userRef)

  const selection = useDashboardSelection(prompts, touchPrompt)

  const filters = useDashboardFilters(prompts, folders, selection.clearSelection)

  const editor = usePromptEditorState({
    selectedId: selection.selectedId,
    selectedPrompt: selection.selectedPrompt,
    activeFolderId: filters.activeFolderId,
    createPrompt,
    updatePrompt,
    deletePrompt,
    clearSelection: selection.clearSelection,
  })

  const foldersCtx = useFolderManager({
    folders,
    prompts,
    createFolder,
    deleteFolder,
    updatePrompt,
    selectedId: selection.selectedId,
    editorFolderId: editor.editorFolderId,
    setFolderFilter: filters.setFolderFilter,
    clearSelection: selection.clearSelection,
    activeFolderId: filters.activeFolderId,
    canCreateFolder,
  })

  const layout = useDashboardLayout()

  return { user, filters, selection, editor, folders: foldersCtx, layout, promptsPending }
}
