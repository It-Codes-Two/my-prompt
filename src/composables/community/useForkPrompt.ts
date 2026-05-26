import {
  addDoc,
  getDoc,
  increment,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { useCurrentUser } from 'vuefire'
import { promptsRef, publicPromptRef } from '@/config/firebase'
import { findSeedPublicPrompt, seedToForkSource } from '@/utils/communitySeedAdapter'
import type { PublicPrompt } from '@/types'

const FORK_QUERY_KEY = 'fork'

async function createPrivatePromptFromSource(
  userId: string,
  source: Pick<PublicPrompt, 'title' | 'content' | 'tags' | 'variableValues'>,
): Promise<string> {
  const created = await addDoc(promptsRef(), {
    userId,
    folderId: null,
    title: source.title,
    content: source.content,
    tags: [...(source.tags ?? [])],
    variableValues: { ...(source.variableValues ?? {}) },
    isFavorite: false,
    isPinned: false,
    isArchived: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastOpenedAt: null,
    usageCount: 0,
    publishedSlug: null,
  })
  return created.id
}

export function useForkPrompt() {
  const user = useCurrentUser()

  async function forkPublicPrompt(slug: string): Promise<string> {
    if (!user.value) throw new Error('Not authenticated')

    const snapshot = await getDoc(publicPromptRef(slug))

    if (snapshot.exists()) {
      const source = snapshot.data() as PublicPrompt
      if (source.status !== 'published') throw new Error('Prompt non disponibile')

      const newId = await createPrivatePromptFromSource(user.value.uid, source)

      await updateDoc(publicPromptRef(slug), {
        forkCount: increment(1),
      }).catch(() => {})

      return newId
    }

    const seedSource = seedToForkSource(slug)
    if (!seedSource) throw new Error('Prompt non trovato')

    return createPrivatePromptFromSource(user.value.uid, seedSource)
  }

  return { forkPublicPrompt }
}

export const forkQueryKey = FORK_QUERY_KEY
