import { computed, type ComputedRef } from 'vue'
import { useDocument, useCollection, useCurrentUser } from 'vuefire'
import { setDoc, updateDoc, serverTimestamp, getAggregateFromServer, average, count } from 'firebase/firestore'
import { promptRatingRef, promptRatingsRef, publicPromptRef } from '@/config/firebase'
import type { PromptRating } from '@/types'

export function usePromptRating(slug: ComputedRef<string>) {
  const user = useCurrentUser()

  const myRatingRef = computed(() => {
    if (!slug.value || !user.value) return null
    return promptRatingRef(slug.value, user.value.uid)
  })

  const myRatingDoc = useDocument<PromptRating>(myRatingRef)
  const myScore = computed(() => myRatingDoc.value?.score ?? 0)

  const allRatings = useCollection<PromptRating>(
    computed(() => slug.value ? promptRatingsRef(slug.value) : null),
  )

  const avgRating = computed(() => {
    const scores = (allRatings.value ?? []).map(r => r.score).filter(s => s > 0)
    if (!scores.length) return 0
    return scores.reduce((a, b) => a + b, 0) / scores.length
  })

  const ratingCount = computed(() => (allRatings.value ?? []).length)

  async function rate(score: number) {
    if (!user.value || !slug.value) return
    await setDoc(promptRatingRef(slug.value, user.value.uid), {
      score,
      userId: user.value.uid,
      updatedAt: serverTimestamp(),
    })
    // Aggiorna avg sul documento padre (regola consente affectedKeys = [avgRating, ratingCount])
    const snap = await getAggregateFromServer(promptRatingsRef(slug.value), {
      avg: average('score'),
      total: count(),
    })
    await updateDoc(publicPromptRef(slug.value), {
      avgRating: snap.data().avg ?? 0,
      ratingCount: snap.data().total,
    })
  }

  return { myScore, avgRating, ratingCount, rate }
}
