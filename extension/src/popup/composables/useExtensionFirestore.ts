import { getDocs, getDoc, query, where, addDoc, updateDoc, Timestamp, doc } from 'firebase/firestore'
import { db, promptsRef, foldersRef, promptRef } from '../../firebase'
import type { Folder, Prompt } from '@shared/types'

export type FolderWithId = Folder & { id: string }
export type PromptWithId = Prompt & { id: string }

export async function getUserPlan(uid: string): Promise<'free' | 'pro'> {
  const snap = await getDoc(doc(db, 'users', uid))
  return (snap.data()?.plan as 'free' | 'pro') ?? 'free'
}

export async function getPromptsCount(uid: string): Promise<number> {
  const q = query(promptsRef(), where('userId', '==', uid))
  const snap = await getDocs(q)
  return snap.size
}

export async function getFolders(uid: string): Promise<FolderWithId[]> {
  const q = query(foldersRef(), where('userId', '==', uid))
  const snap = await getDocs(q)
  return snap.docs
    .map((d) => ({ id: d.id, ...(d.data() as Folder) }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

// folderId: null = prompts with no folder, '__all__' = all user prompts
export async function getPrompts(uid: string, folderId: string | null): Promise<PromptWithId[]> {
  const q =
    folderId === '__all__'
      ? query(promptsRef(), where('userId', '==', uid))
      : query(promptsRef(), where('userId', '==', uid), where('folderId', '==', folderId))
  const snap = await getDocs(q)
  return snap.docs
    .map((d) => ({ id: d.id, ...(d.data() as Prompt) }))
    .sort((a, b) => (b.updatedAt?.seconds ?? 0) - (a.updatedAt?.seconds ?? 0))
}

export async function updatePrompt(
  id: string,
  content: string,
  variableValues: Record<string, string>,
): Promise<void> {
  await updateDoc(promptRef(id), { content, variableValues, updatedAt: Timestamp.now() })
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
