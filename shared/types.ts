import type { Timestamp } from 'firebase/firestore'

export interface User {
  email: string
  displayName: string
  photoURL: string | null
  createdAt: Timestamp
  lastLogin: Timestamp
  preferences: Record<string, unknown>
  aiProvider?: { id: string; apiKey: string }
  plan?: 'free' | 'pro'
  stripeCustomerId?: string
  bio?: string
  website?: string
  publicProfile?: boolean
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
  shareToken: string | null
}
