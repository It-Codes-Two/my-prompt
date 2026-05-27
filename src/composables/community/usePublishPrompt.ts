import {
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore'
import { useCurrentUser } from 'vuefire'
import { promptRef, publicPromptRef } from '@/config/firebase'
import { buildCandidateSlug } from '@/utils/slugify'
import { findCategoryBySlug } from '@/constants/communityCategories'
import type { Prompt } from '@/types'

const MAX_SLUG_ATTEMPTS = 25

export interface PublishPromptInput {
  prompt: Prompt & { id: string }
  description: string
  category: string
}

export interface UpdatePublishedInput {
  slug: string
  prompt: Prompt & { id: string }
  description?: string
}

export function usePublishPrompt() {
  const user = useCurrentUser()

  async function findFreeSlug(title: string): Promise<string> {
    for (let attempt = 0; attempt < MAX_SLUG_ATTEMPTS; attempt += 1) {
      const candidate = buildCandidateSlug(title, attempt)
      const snapshot = await getDoc(publicPromptRef(candidate))
      if (!snapshot.exists()) return candidate
    }
    throw new Error('Unable to generate a unique slug')
  }

  async function publishPrompt({ prompt, description, category }: PublishPromptInput): Promise<string> {
    if (!user.value) throw new Error('Not authenticated')

    const slug = await findFreeSlug(prompt.title || 'prompt')

    const categoryMeta = findCategoryBySlug(category)
    const categoryLabel = categoryMeta?.label.toLowerCase() ?? category.toLowerCase()
    const baseTags = (prompt.tags ?? []).filter(t => t.toLowerCase() !== categoryLabel)
    const tags = [categoryLabel, ...baseTags]

    await setDoc(publicPromptRef(slug), {
      slug,
      authorId: user.value.uid,
      authorName: user.value.displayName?.trim() || user.value.email?.split('@')[0] || 'Anonymous',
      authorPhotoURL: user.value.photoURL ?? null,
      title: prompt.title || 'Untitled',
      description: description.trim(),
      content: prompt.content,
      tags,
      variableValues: { ...(prompt.variableValues ?? {}) },
      sourcePromptId: prompt.id,
      status: 'published',
      forkCount: 0,
      copyCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      publishedAt: serverTimestamp(),
    })

    await updateDoc(promptRef(prompt.id), {
      publishedSlug: slug,
      updatedAt: serverTimestamp(),
    })

    return slug
  }

  async function updatePublishedPrompt({ slug, prompt, description }: UpdatePublishedInput) {
    if (!user.value) throw new Error('Not authenticated')

    const payload: Record<string, unknown> = {
      title: prompt.title || 'Untitled',
      content: prompt.content,
      tags: [...(prompt.tags ?? [])],
      variableValues: { ...(prompt.variableValues ?? {}) },
      updatedAt: serverTimestamp(),
    }
    if (description !== undefined) payload.description = description.trim()

    await updateDoc(publicPromptRef(slug), payload)
  }

  async function unpublishPrompt(slug: string, privateId: string) {
    if (!user.value) throw new Error('Not authenticated')

    await updateDoc(publicPromptRef(slug), {
      status: 'draft',
      updatedAt: serverTimestamp(),
    })

    await updateDoc(promptRef(privateId), {
      publishedSlug: null,
      updatedAt: serverTimestamp(),
    })
  }

  function isPublished(prompt: Pick<Prompt, 'publishedSlug'> | null): boolean {
    return Boolean(prompt?.publishedSlug)
  }

  return {
    publishPrompt,
    updatePublishedPrompt,
    unpublishPrompt,
    isPublished,
  }
}
