import { ref, computed, type ComputedRef } from 'vue'
import { useCollection, useCurrentUser } from 'vuefire'
import { addDoc, deleteDoc, serverTimestamp, query, orderBy } from 'firebase/firestore'
import { promptCommentRef, promptCommentsRef } from '@/config/firebase'
import type { PromptComment } from '@/types'

export type CommentWithId = PromptComment & { id: string }

export function usePromptComments(slug: ComputedRef<string>) {
  const user = useCurrentUser()
  const newText = ref('')
  const submitting = ref(false)

  const commentsQuery = computed(() => {
    if (!slug.value) return null
    return query(promptCommentsRef(slug.value), orderBy('createdAt', 'asc'))
  })

  const commentsCollection = useCollection<PromptComment>(commentsQuery)
  const comments = computed(() => (commentsCollection.value ?? []) as CommentWithId[])
  const pending = commentsCollection.pending

  async function submit() {
    const text = newText.value.trim()
    if (!text || !user.value || !slug.value) return
    submitting.value = true
    try {
      await addDoc(promptCommentsRef(slug.value), {
        text,
        authorId: user.value.uid,
        authorName: user.value.displayName ?? 'Anonymous',
        authorPhotoURL: user.value.photoURL ?? null,
        createdAt: serverTimestamp(),
      })
      newText.value = ''
    } finally {
      submitting.value = false
    }
  }

  async function remove(commentId: string) {
    if (!slug.value) return
    await deleteDoc(promptCommentRef(slug.value, commentId))
  }

  return { comments, pending, newText, submitting, submit, remove }
}
