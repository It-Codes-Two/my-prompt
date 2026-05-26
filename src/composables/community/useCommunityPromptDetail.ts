import { ref, computed, watch, type ComputedRef, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCurrentUser } from 'vuefire'
import { usePublicPromptBySlug } from './usePublicPrompts'
import { useCommunityPromptActions } from './useCommunityPromptActions'
import { useForkPrompt } from './useForkPrompt'
import { extractVariables, fillPromptTemplate, syncVariableValues } from '@/composables/data/usePromptVariables'

export function useCommunityPromptDetail(slug: Ref<string> | ComputedRef<string>) {
  const router = useRouter()
  const user = useCurrentUser()

  const slugRef = computed(() => slug.value)
  const promptRef = usePublicPromptBySlug(slugRef)
  const prompt = promptRef.prompt
  const promptPending = promptRef.pending

  const variables = computed(() => extractVariables(prompt.value?.content ?? ''))
  const variableValues = ref<Record<string, string>>({})

  const filledPreview = computed(() =>
    prompt.value ? fillPromptTemplate(prompt.value.content, variableValues.value) : '',
  )

  const { copySuccess, copyPromptToClipboard } = useCommunityPromptActions()
  const { forkPublicPrompt } = useForkPrompt()

  const saveSuccess = ref(false)
  const saving = ref(false)
  const showSaveAuthModal = ref(false)
  const isLoggedIn = computed(() => Boolean(user.value))

  watch(prompt, p => {
    if (!p || p.slug !== slugRef.value) return
    variableValues.value = syncVariableValues(
      extractVariables(p.content),
      p.variableValues ?? {},
    )
  }, { immediate: true })

  const loadingState = computed(() => promptPending.value)
  const notFound = computed(
    () => !promptPending.value && (!prompt.value || prompt.value.status !== 'published'),
  )

  async function onCopy() {
    if (!prompt.value) return
    await copyPromptToClipboard(
      {
        slug: prompt.value.slug,
        title: prompt.value.title,
        content: prompt.value.content,
      },
      variableValues.value,
    )
  }

  async function onSave() {
    if (!prompt.value) return

    if (!isLoggedIn.value) {
      showSaveAuthModal.value = true
      return
    }

    if (saving.value) return
    saving.value = true
    try {
      await forkPublicPrompt(prompt.value.slug)
      saveSuccess.value = true
      setTimeout(() => router.push('/dashboard'), 600)
    } catch {
      // fork fallito
    } finally {
      saving.value = false
    }
  }

  return {
    prompt,
    variables,
    variableValues,
    filledPreview,
    copySuccess,
    saveSuccess,
    saving,
    showSaveAuthModal,
    isLoggedIn,
    loadingState,
    notFound,
    onCopy,
    onSave,
  }
}
