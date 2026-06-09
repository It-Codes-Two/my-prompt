import type { DashboardEditorContext } from './types'
import type { PromptEditorDeps } from './editor/types'
import { useEditorForm } from './editor/useEditorForm'
import { useEditorVariables } from './editor/useEditorVariables'
import { useEditorTags } from './editor/useEditorTags'
import { useEditorDeleteModal } from './editor/useEditorDeleteModal'
import { useEditorActions } from './editor/useEditorActions'
import { useEditorPublish } from './editor/useEditorPublish'
import { useShareLink } from '@/composables/community/useShareLink'
import { usePlan } from '@/composables/usePlan'

export type { PromptEditorDeps } from './editor/types'

export function usePromptEditorState(deps: PromptEditorDeps): DashboardEditorContext {
  const { canCreatePrompt } = usePlan()
  const { resetForNewPrompt, ...formFields } = useEditorForm(deps.selectedPrompt)
  const form = { ...formFields, resetForNewPrompt }
  const variables = useEditorVariables(form.editorContent, deps.selectedPrompt)
  const tags = useEditorTags(form.editorTags)
  const deleteModal = useEditorDeleteModal(deps)
  const actions = useEditorActions({ deps, form, variables, canCreatePrompt })
  const publish = useEditorPublish({
    selectedPrompt: deps.selectedPrompt,
    form,
    variables,
  })
  const shareLink = useShareLink({ selectedPrompt: deps.selectedPrompt })

  const baseSave = actions.saveCurrentPrompt
  async function saveCurrentPrompt() {
    await baseSave()
    await publish.syncPublishedIfNeeded()
    await shareLink.syncIfNeeded(
      form.editorTitle.value,
      form.editorContent.value,
      variables.editorVariableValues.value,
      form.editorTags.value,
    )
  }

  return {
    ...formFields,
    ...variables,
    ...tags,
    ...actions,
    ...deleteModal,
    saveCurrentPrompt,
    deleteCurrentPrompt: deleteModal.confirmDelete,
    publish,
    shareLink,
  }
}
