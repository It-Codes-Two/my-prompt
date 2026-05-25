import { computed } from 'vue'
import { useCollection, useCurrentUser } from 'vuefire'
import {
  collection,
  query,
  where,
  orderBy,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '@/config/firebase'
import type { Folder } from '@/types'

export function useFolders() {
  const user = useCurrentUser()

  const foldersQuery = computed(() => {
    if (!user.value) return null
    return query(
      collection(db, 'folders'),
      where('userId', '==', user.value.uid),
      orderBy('name', 'asc'),
    )
  })

  const folders = useCollection<Folder>(foldersQuery)

  async function createFolder(name: string): Promise<string> {
    if (!user.value) throw new Error('Not authenticated')
    const ref = await addDoc(collection(db, 'folders'), {
      userId: user.value.uid,
      name: name.trim(),
      color: null,
      icon: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return ref.id
  }

  return { folders, createFolder }
}
