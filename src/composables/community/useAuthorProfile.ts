import { computed, type ComputedRef } from 'vue'
import { useDocument, useCollection } from 'vuefire'
import { query, where } from 'firebase/firestore'
import { publicUserRef, publicPromptsRef } from '@/config/firebase'
import type { PublicPromptWithId } from '@/composables/community/usePublicPrompts'
import type { PublicPrompt } from '@/types'

export interface PublicUserProfile {
  uid: string
  displayName: string
  photoURL: string | null
  bio?: string
  website?: string
  publicProfile: boolean
}

export function useAuthorProfile(uid: ComputedRef<string>) {
  const userDocRef = computed(() => {
    const id = uid.value.trim()
    return id ? publicUserRef(id) : null
  })

  const authorDoc = useDocument<PublicUserProfile>(userDocRef)

  const promptsQuery = computed(() => {
    const id = uid.value.trim()
    if (!id) return null
    return query(publicPromptsRef(), where('authorId', '==', id), where('status', '==', 'published'))
  })

  const promptsCollection = useCollection<PublicPrompt>(promptsQuery)

  const author = computed(() => authorDoc.value ?? null)
  const pending = computed(() => authorDoc.pending.value || promptsCollection.pending.value)
  const notFound = computed(() =>
    !authorDoc.pending.value && (author.value === null || author.value.publicProfile === false),
  )

  const prompts = computed((): PublicPromptWithId[] =>
    (promptsCollection.value as (PublicPrompt & { id: string })[] ?? []).map(p => ({
      ...p,
      id: p.slug,
    })),
  )

  return { author, prompts, pending, notFound }
}
