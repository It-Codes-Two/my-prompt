import { useCurrentUser } from 'vuefire'
import { usePrompts } from '@/composables/usePrompts'
import { useFolders } from '@/composables/useFolders'
import { useDashboardUser } from './dashboard/useDashboardUser'
import { useDashboardFilters } from './dashboard/useDashboardFilters'
import { useDashboardSelection } from './dashboard/useDashboardSelection'
import { usePromptEditorState } from './dashboard/usePromptEditorState'
import { useFolderManager } from './dashboard/useFolderManager'
import { useDashboardLayout } from './dashboard/useDashboardLayout'
import type { DashboardContext } from './dashboard/types'

export type { DashboardContext, DashboardFilter } from './dashboard/types'

export function useDashboard(): DashboardContext {
  const userRef = useCurrentUser()
  const { prompts, createPrompt, updatePrompt, deletePrompt, touchPrompt } = usePrompts()
  const { folders, createFolder } = useFolders()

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
    updatePrompt,
    selectedId: selection.selectedId,
    editorFolderId: editor.editorFolderId,
    setFolderFilter: filters.setFolderFilter,
  })

  const layout = useDashboardLayout()

  return { user, filters, selection, editor, folders: foldersCtx, layout }
}
