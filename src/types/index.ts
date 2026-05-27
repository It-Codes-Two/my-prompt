import type { Timestamp } from 'firebase/firestore'

export interface User {
  email: string
  displayName: string
  photoURL: string | null
  createdAt: Timestamp
  lastLogin: Timestamp
  preferences: Record<string, unknown>
}

export interface Folder {
  userId: string
  name: string
  color: string | null
  icon: string | null
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface Prompt {
  userId: string
  folderId: string | null
  title: string
  content: string
  tags: string[]
  variableValues: Record<string, string>
  isFavorite: boolean
  isPinned: boolean
  isArchived: boolean
  createdAt: Timestamp
  updatedAt: Timestamp
  lastOpenedAt: Timestamp | null
  usageCount: number
  publishedSlug: string | null
}

export type PublicPromptStatus = 'published' | 'draft'

export interface PublicPrompt {
  slug: string
  authorId: string
  authorName: string
  authorPhotoURL?: string | null
  title: string
  description: string
  content: string
  tags: string[]
  variableValues: Record<string, string>
  sourcePromptId: string | null
  status: PublicPromptStatus
  forkCount: number
  copyCount: number
  createdAt: Timestamp
  updatedAt: Timestamp
  publishedAt: Timestamp | null
}

export interface AuthPreviewPrompt {
  label: string
  text: string
}
