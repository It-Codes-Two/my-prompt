import { computed } from 'vue'
import { useCollection, useCurrentUser } from 'vuefire'
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
  increment,
} from 'firebase/firestore'
import { db } from '@/config/firebase'
import type { Prompt } from '@/types'

export function usePrompts() {
  const user = useCurrentUser()

  const promptsQuery = computed(() => {
    if (!user.value) return null
    return query(
      collection(db, 'prompts'),
      where('userId', '==', user.value.uid),
      orderBy('updatedAt', 'desc'),
    )
  })

  const prompts = useCollection<Prompt>(promptsQuery)

  async function createPrompt(folderId: string | null = null): Promise<string> {
    if (!user.value) throw new Error('Not authenticated')
    const ref = await addDoc(collection(db, 'prompts'), {
      userId: user.value.uid,
      folderId,
      title: 'Nuovo prompt',
      content: '',
      tags: [],
      variableValues: {},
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
    return ref.id
  }

  async function updatePrompt(
    id: string,
    data: Partial<Omit<Prompt, 'userId' | 'createdAt'>>,
  ) {
    await updateDoc(doc(db, 'prompts', id), { ...data, updatedAt: serverTimestamp() })
  }

  async function deletePrompt(id: string) {
    await deleteDoc(doc(db, 'prompts', id))
  }

  async function touchPrompt(id: string) {
    await updateDoc(doc(db, 'prompts', id), {
      lastOpenedAt: serverTimestamp(),
      usageCount: increment(1),
    })
  }

  return { prompts, promptsPending: prompts.pending, createPrompt, updatePrompt, deletePrompt, touchPrompt }
}
