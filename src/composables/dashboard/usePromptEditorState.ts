import type { DashboardEditorContext } from './types'
import type { PromptEditorDeps } from './editor/types'
import { useEditorForm } from './editor/useEditorForm'
import { useEditorVariables } from './editor/useEditorVariables'
import { useEditorTags } from './editor/useEditorTags'
import { useEditorDeleteModal } from './editor/useEditorDeleteModal'
import { useEditorActions } from './editor/useEditorActions'

export type { PromptEditorDeps } from './editor/types'

export function usePromptEditorState(deps: PromptEditorDeps): DashboardEditorContext {
  const { resetForNewPrompt, ...formFields } = useEditorForm(deps.selectedPrompt)
  const form = { ...formFields, resetForNewPrompt }
  const variables = useEditorVariables(form.editorContent, deps.selectedPrompt)
  const tags = useEditorTags(form.editorTags)
  const deleteModal = useEditorDeleteModal(deps)
  const actions = useEditorActions({ deps, form, variables })

  return {
    ...formFields,
    ...variables,
    ...tags,
    ...actions,
    ...deleteModal,
    deleteCurrentPrompt: deleteModal.confirmDelete,
  }
}
