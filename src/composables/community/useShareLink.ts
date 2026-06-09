import { computed, ref, type Ref } from 'vue'
import { useCurrentUser } from 'vuefire'
import {
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'
import { db, shareLinkRef, promptRef } from '@/config/firebase'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

function generateToken(): string {
  const arr = new Uint8Array(16)
  crypto.getRandomValues(arr)
  return Array.from(arr, b => CHARS[b % CHARS.length]).join('')
}

export function useShareLink({ selectedPrompt }: { selectedPrompt: Ref<{ id: string; shareToken?: string | null } | null> }) {
  const user = useCurrentUser()
  const generating = ref(false)
  const revoking = ref(false)

  const shareToken = computed(() => selectedPrompt.value?.shareToken ?? null)
  const shareUrl = computed(() =>
    shareToken.value ? `${window.location.origin}/share/${shareToken.value}` : null,
  )

  async function generate() {
    if (!user.value || !selectedPrompt.value) return
    generating.value = true
    try {
      const token = generateToken()
      const promptSnap = await getDoc(doc(db, 'prompts', selectedPrompt.value.id))
      const data = promptSnap.data() ?? {}
      await setDoc(shareLinkRef(token), {
        token,
        promptId: selectedPrompt.value.id,
        ownerId: user.value.uid,
        title: data.title ?? '',
        content: data.content ?? '',
        tags: data.tags ?? [],
        variableValues: data.variableValues ?? {},
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
      await updateDoc(promptRef(selectedPrompt.value.id), { shareToken: token })
    } finally {
      generating.value = false
    }
  }

  async function revoke() {
    if (!user.value || !selectedPrompt.value || !shareToken.value) return
    revoking.value = true
    try {
      await deleteDoc(shareLinkRef(shareToken.value))
      await updateDoc(promptRef(selectedPrompt.value.id), { shareToken: null })
    } finally {
      revoking.value = false
    }
  }

  async function syncIfNeeded(
    title: string,
    content: string,
    variableValues: Record<string, string>,
    tags: string[],
  ) {
    if (!shareToken.value) return
    const snap = await getDoc(shareLinkRef(shareToken.value))
    if (!snap.exists()) return
    await updateDoc(shareLinkRef(shareToken.value), {
      title,
      content,
      tags,
      variableValues,
      updatedAt: serverTimestamp(),
    })
  }

  return { shareToken, shareUrl, generating, revoking, generate, revoke, syncIfNeeded }
}

export type EditorShareLink = ReturnType<typeof useShareLink>
