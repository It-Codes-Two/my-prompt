import { ref } from 'vue'
import { httpsCallable } from 'firebase/functions'
import { functions } from '@/config/firebase'

export function useStripe() {
  const isLoading = ref(false)

  async function redirectToCheckout() {
    isLoading.value = true
    try {
      const fn = httpsCallable<{ priceId: string }, { sessionUrl: string }>(
        functions,
        'createCheckoutSession',
      )
      const { data } = await fn({ priceId: import.meta.env.VITE_STRIPE_PRICE_ID as string })
      window.location.href = data.sessionUrl
    } finally {
      isLoading.value = false
    }
  }

  async function redirectToPortal() {
    isLoading.value = true
    try {
      const fn = httpsCallable<Record<string, never>, { portalUrl: string }>(
        functions,
        'createPortalSession',
      )
      const { data } = await fn({})
      window.location.href = data.portalUrl
    } finally {
      isLoading.value = false
    }
  }

  return { redirectToCheckout, redirectToPortal, isLoading }
}
