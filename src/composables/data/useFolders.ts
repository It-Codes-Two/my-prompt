import { computed } from 'vue'
import { useCollection, useCurrentUser } from 'vuefire'
import {
  collection,
  query,
  where,
  orderBy,
  addDoc,
  deleteDoc,
  getDocs,
  doc,
  writeBatch,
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

  async function deleteFolder(folderId: string): Promise<void> {
    if (!user.value) throw new Error('Not authenticated')
    const promptsSnap = await getDocs(
      query(collection(db, 'prompts'), where('userId', '==', user.value.uid), where('folderId', '==', folderId)),
    )
    const batch = writeBatch(db)
    promptsSnap.docs.forEach(d => batch.delete(d.ref))
    batch.delete(doc(db, 'folders', folderId))
    await batch.commit()
  }

  return { folders, createFolder, deleteFolder }
}
