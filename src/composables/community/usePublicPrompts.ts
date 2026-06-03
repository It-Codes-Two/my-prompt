import { computed, ref, watch, type ComputedRef } from 'vue'
import { useCollection, useDocument } from 'vuefire'
import { query, where } from 'firebase/firestore'
import { publicPromptsRef, publicPromptRef } from '@/config/firebase'
import type { PublicPrompt } from '@/types'
import {
  findSeedPublicPrompt,
  getSeedPublicPrompts,
  sortPublicPrompts,
} from '@/utils/communitySeedAdapter'

export type PublicPromptWithId = PublicPrompt & { id: string }

function mergeWithSeedFallback(
  remote: PublicPromptWithId[] | undefined,
): PublicPromptWithId[] {
  const published = (remote ?? []).filter(p => p.status === 'published')
  const remoteSlugs = new Set(published.map(p => p.slug))
  const seeds = getSeedPublicPrompts().filter(s => !remoteSlugs.has(s.slug))
  return sortPublicPrompts([...published, ...seeds])
}

export function usePublicPrompts() {
  const publicPromptsQuery = computed(() =>
    query(publicPromptsRef(), where('status', '==', 'published')),
  )

  const remotePrompts = useCollection<PublicPrompt>(publicPromptsQuery)

  // Once Firestore errors (e.g. database not found), the SDK retries with
  // backoff causing VueFire to alternate between pending=true and error.
  // A sticky flag ensures we fall back to seed data permanently after the
  // first failure, without the UI toggling back to the loading skeleton.
  const hasErrored = ref(false)
  watch(() => remotePrompts.error.value, err => { if (err) hasErrored.value = true })

  const publicPrompts = computed(() => {
    if (hasErrored.value || remotePrompts.error.value) return getSeedPublicPrompts()
    return mergeWithSeedFallback(remotePrompts.value as PublicPromptWithId[] | undefined)
  })

  const pending = computed(() => !hasErrored.value && remotePrompts.pending.value)

  return { publicPrompts, pending }
}

export function usePublicPromptBySlug(slug: ComputedRef<string>) {
  const docRef = computed(() => {
    const value = slug.value.trim()
    if (!value) return undefined
    return publicPromptRef(value)
  })

  const remoteDoc = useDocument<PublicPrompt>(docRef)

  const prompt = computed((): PublicPromptWithId | null | undefined => {
    const value = slug.value.trim()
    if (!value) return undefined

    const seed = findSeedPublicPrompt(value)

    if (remoteDoc.value?.status === 'published') {
      return { ...remoteDoc.value, id: remoteDoc.value.slug }
    }

    if (remoteDoc.pending.value) {
      return seed ?? undefined
    }

    return seed ?? null
  })

  const pending = computed(() => {
    const value = slug.value.trim()
    if (!value) return true
    if (findSeedPublicPrompt(value)) return false
    return remoteDoc.pending.value
  })

  return { prompt, pending }
}
