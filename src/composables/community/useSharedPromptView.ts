import { ref, computed, type Ref } from 'vue'
import { getDoc, addDoc, serverTimestamp } from 'firebase/firestore'
import { useCurrentUser } from 'vuefire'
import { shareLinkRef, promptsRef } from '@/config/firebase'
import { extractVariables, fillPromptTemplate } from '@/composables/data/usePromptVariables'
import type { ShareLink } from '@/types'

export function useSharedPromptView(token: Ref<string>) {
  const user = useCurrentUser()

  const shareLink = ref<ShareLink | null>(null)
  const pending = ref(true)
  const notFound = ref(false)
  const variableValues = ref<Record<string, string>>({})
  const showSaveAuthModal = ref(false)
  const saving = ref(false)
  const saved = ref(false)

  async function load() {
    const t = token.value.trim()
    if (!t) { notFound.value = true; pending.value = false; return }
    try {
      const snap = await getDoc(shareLinkRef(t))
      if (!snap.exists()) { notFound.value = true; pending.value = false; return }
      shareLink.value = snap.data() as ShareLink
      const vars = extractVariables(shareLink.value.content)
      const defaults = shareLink.value.variableValues ?? {}
      variableValues.value = Object.fromEntries(vars.map(v => [v, defaults[v] ?? '']))
    } catch {
      notFound.value = true
    } finally {
      pending.value = false
    }
  }

  load()

  const variables = computed(() => extractVariables(shareLink.value?.content ?? ''))

  const isOwner = computed(() =>
    user.value != null && shareLink.value != null && user.value.uid === shareLink.value.ownerId,
  )

  async function onCopy() {
    if (!shareLink.value) return
    const text = fillPromptTemplate(shareLink.value.content, variableValues.value)
    await navigator.clipboard.writeText(text)
  }

  async function onSave() {
    if (!user.value) {
      showSaveAuthModal.value = true
      return
    }
    saving.value = true
    try {
      await addDoc(promptsRef(), {
        userId: user.value.uid,
        folderId: null,
        title: shareLink.value?.title ?? '',
        content: shareLink.value?.content ?? '',
        tags: [...(shareLink.value?.tags ?? [])],
        variableValues: { ...(shareLink.value?.variableValues ?? {}) },
        isFavorite: false,
        isPinned: false,
        isArchived: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        lastOpenedAt: null,
        usageCount: 0,
        publishedSlug: null,
        shareToken: null,
      })
      saved.value = true
    } finally {
      saving.value = false
    }
  }

  return {
    shareLink,
    pending,
    notFound,
    variables,
    variableValues,
    isOwner,
    showSaveAuthModal,
    saving,
    saved,
    onCopy,
    onSave,
  }
}
