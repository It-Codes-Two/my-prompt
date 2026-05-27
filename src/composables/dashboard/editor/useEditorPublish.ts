import { computed, ref, onUnmounted, type ComputedRef, type Ref } from 'vue'
import { usePublishPrompt } from '@/composables/community/usePublishPrompt'
import { slugify } from '@/utils/slugify'
import type { Prompt } from '@/types'
import type { EditorForm } from './types'
import type { EditorVariables } from './useEditorVariables'

const FEEDBACK_FLASH_MS = 2000

interface UseEditorPublishOptions {
  selectedPrompt: ComputedRef<(Prompt & { id: string }) | null>
  form: EditorForm
  variables: Pick<EditorVariables, 'editorVariableValues'>
}

export function useEditorPublish({ selectedPrompt, form, variables }: UseEditorPublishOptions) {
  const { publishPrompt, updatePublishedPrompt, unpublishPrompt } = usePublishPrompt()

  const showPublishModal = ref(false)
  const publishDescription = ref('')
  const publishCategory = ref('')
  const publishing = ref(false)
  const publishError = ref<string | null>(null)
  const publishSuccess = ref(false)

  let successTimer: ReturnType<typeof setTimeout> | undefined
  onUnmounted(() => { if (successTimer) clearTimeout(successTimer) })

  const isPublished = computed(() => Boolean(selectedPrompt.value?.publishedSlug))
  const publishedSlug = computed<string | null>(() => selectedPrompt.value?.publishedSlug ?? null)
  const slugPreview = computed(() => slugify(form.editorTitle.value || 'prompt'))

  function flashSuccess() {
    publishSuccess.value = true
    if (successTimer) clearTimeout(successTimer)
    successTimer = setTimeout(() => { publishSuccess.value = false }, FEEDBACK_FLASH_MS)
  }

  function openPublishModal() {
    if (!selectedPrompt.value) return
    publishDescription.value = ''
    publishCategory.value = ''
    publishError.value = null
    showPublishModal.value = true
  }

  function closePublishModal() {
    showPublishModal.value = false
  }

  async function confirmPublish() {
    if (!selectedPrompt.value) return

    const description = publishDescription.value.trim()
    if (!description) {
      publishError.value = 'Add a short description for the community.'
      return
    }

    const category = publishCategory.value
    if (!category) {
      publishError.value = 'Select a category.'
      return
    }

    publishing.value = true
    publishError.value = null
    try {
      const promptWithLatest: Prompt & { id: string } = {
        ...selectedPrompt.value,
        id: selectedPrompt.value.id,
        title: form.editorTitle.value,
        content: form.editorContent.value,
        tags: [...form.editorTags.value],
        variableValues: { ...variables.editorVariableValues.value },
      }
      await publishPrompt({ prompt: promptWithLatest, description, category })
      showPublishModal.value = false
      flashSuccess()
    } catch (err) {
      publishError.value = err instanceof Error ? err.message : 'Publishing failed'
    } finally {
      publishing.value = false
    }
  }

  async function syncPublishedIfNeeded() {
    if (!selectedPrompt.value) return
    const slug = selectedPrompt.value.publishedSlug
    if (!slug) return

    const promptWithLatest: Prompt & { id: string } = {
      ...selectedPrompt.value,
      id: selectedPrompt.value.id,
      title: form.editorTitle.value,
      content: form.editorContent.value,
      tags: [...form.editorTags.value],
      variableValues: { ...variables.editorVariableValues.value },
    }
    await updatePublishedPrompt({ slug, prompt: promptWithLatest }).catch(() => {
      // best effort: user only sees the error if they explicitly retry
    })
  }

  async function unpublishCurrent() {
    if (!selectedPrompt.value) return
    const slug = selectedPrompt.value.publishedSlug
    if (!slug) return

    publishing.value = true
    try {
      await unpublishPrompt(slug, selectedPrompt.value.id)
      flashSuccess()
    } catch (err) {
      publishError.value = err instanceof Error ? err.message : 'Operation failed'
    } finally {
      publishing.value = false
    }
  }

  return {
    showPublishModal,
    publishDescription,
    publishCategory,
    publishing,
    publishError,
    publishSuccess,
    isPublished,
    publishedSlug,
    slugPreview,
    openPublishModal,
    closePublishModal,
    confirmPublish,
    syncPublishedIfNeeded,
    unpublishCurrent,
  }
}

export type EditorPublish = ReturnType<typeof useEditorPublish>
