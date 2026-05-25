import type { Ref, ComputedRef } from 'vue'
import type { Prompt } from '@/types'

export interface PromptEditorDeps {
  selectedId: Ref<string | null>
  selectedPrompt: ComputedRef<(Prompt & { id: string }) | null>
  activeFolderId: Ref<string | null>
  createPrompt: (folderId?: string | null) => Promise<string>
  updatePrompt: (id: string, data: Partial<Omit<Prompt, 'userId' | 'createdAt'>>) => Promise<void>
  deletePrompt: (id: string) => Promise<void>
  clearSelection: () => void
}

export interface EditorFormFields {
  editorTitle: Ref<string>
  editorContent: Ref<string>
  editorTags: Ref<string[]>
  editorFolderId: Ref<string | null>
}

export interface EditorForm extends EditorFormFields {
  resetForNewPrompt: (folderId: string | null) => void
}
