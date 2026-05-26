import { Timestamp } from 'firebase/firestore'
import seedData from '@/data/community-seed-prompts.json'
import type { PublicPrompt } from '@/types'
import type { PublicPromptWithId } from '@/composables/community/usePublicPrompts'

export interface CommunitySeedPrompt {
  slug: string
  title: string
  description: string
  tags: string[]
  content: string
  variableValues: Record<string, string>
}

export const COMMUNITY_SEED_PROMPTS = seedData as unknown as CommunitySeedPrompt[]

const SEED_TIMESTAMP = Timestamp.fromDate(new Date('2025-01-15T10:00:00Z'))

function seedToPublicPrompt(seed: CommunitySeedPrompt): PublicPromptWithId {
  return {
    id: seed.slug,
    slug: seed.slug,
    authorId: 'myprompt-seed',
    authorName: 'MyPrompt',
    title: seed.title,
    description: seed.description,
    content: seed.content,
    tags: [...seed.tags],
    variableValues: { ...seed.variableValues },
    sourcePromptId: null,
    status: 'published',
    forkCount: 0,
    copyCount: 0,
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
    publishedAt: SEED_TIMESTAMP,
  }
}

export function getSeedPublicPrompts(): PublicPromptWithId[] {
  return COMMUNITY_SEED_PROMPTS.map(seedToPublicPrompt)
}

export function findSeedPublicPrompt(slug: string): PublicPromptWithId | undefined {
  const seed = COMMUNITY_SEED_PROMPTS.find(p => p.slug === slug)
  return seed ? seedToPublicPrompt(seed) : undefined
}

export function isSeedOnlySlug(slug: string): boolean {
  return Boolean(findSeedPublicPrompt(slug))
}

export function seedToForkSource(slug: string): Pick<
  PublicPrompt,
  'title' | 'content' | 'tags' | 'variableValues'
> | undefined {
  const seed = findSeedPublicPrompt(slug)
  if (!seed) return undefined
  return {
    title: seed.title,
    content: seed.content,
    tags: [...seed.tags],
    variableValues: { ...seed.variableValues },
  }
}

export function sortPublicPrompts<T extends Pick<PublicPrompt, 'publishedAt'>>(
  prompts: T[],
): T[] {
  return [...prompts].sort((a, b) => {
    const aMs = a.publishedAt?.toMillis?.() ?? 0
    const bMs = b.publishedAt?.toMillis?.() ?? 0
    return bMs - aMs
  })
}
