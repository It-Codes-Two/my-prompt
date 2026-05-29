import { getDocs, query, where, orderBy, addDoc, Timestamp } from 'firebase/firestore'
import { promptsRef, foldersRef } from '../../firebase'
import type { Folder, Prompt } from '@shared/types'

export type FolderWithId = Folder & { id: string }
export type PromptWithId = Prompt & { id: string }

export async function getFolders(uid: string): Promise<FolderWithId[]> {
  const q = query(foldersRef(), where('userId', '==', uid), orderBy('name', 'asc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Folder) }))
}

// folderId: null = prompts with no folder, '__all__' = all user prompts
export async function getPrompts(uid: string, folderId: string | null): Promise<PromptWithId[]> {
  const q =
    folderId === '__all__'
      ? query(promptsRef(), where('userId', '==', uid), orderBy('updatedAt', 'desc'))
      : query(promptsRef(), where('userId', '==', uid), where('folderId', '==', folderId), orderBy('updatedAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Prompt) }))
}

export async function saveNewPrompt(
  uid: string,
  folderId: string | null,
  title: string,
  content: string,
): Promise<void> {
  const now = Timestamp.now()
  await addDoc(promptsRef(), {
    userId: uid,
    folderId,
    title,
    content,
    tags: [],
    variableValues: {},
    isFavorite: false,
    isPinned: false,
    isArchived: false,
    createdAt: now,
    updatedAt: now,
    lastOpenedAt: null,
    usageCount: 0,
    publishedSlug: null,
  })
}
