import { ref, watch, type ComputedRef } from 'vue'
import type { Prompt } from '@/types'
import type { EditorFormFields, EditorForm } from './types'

export function useEditorForm(
  selectedPrompt: ComputedRef<(Prompt & { id: string }) | null>,
): EditorForm {
  const editorTitle = ref('')
  const editorContent = ref('')
  const editorTags = ref<string[]>([])
  const editorFolderId = ref<string | null>(null)

  watch(selectedPrompt, p => {
    if (!p) return
    editorTitle.value = p.title
    editorContent.value = p.content
    editorTags.value = [...p.tags]
    editorFolderId.value = p.folderId
  })

  function resetForNewPrompt(folderId: string | null) {
    editorTitle.value = 'Nuovo prompt'
    editorContent.value = ''
    editorTags.value = []
    editorFolderId.value = folderId
  }

  return { editorTitle, editorContent, editorTags, editorFolderId, resetForNewPrompt }
}
