import type { Timestamp } from 'firebase/firestore'

export type { User, Folder, Prompt } from '../../shared/types'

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
