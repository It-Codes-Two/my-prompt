import { initializeApp } from 'firebase-admin/app'
import { setGlobalOptions } from 'firebase-functions/v2'

initializeApp()
setGlobalOptions({ region: 'europe-west1' })

export { createCheckoutSession, createPortalSession } from './checkout'
export { stripeWebhook } from './webhook'
export { ssr } from './ssr'
