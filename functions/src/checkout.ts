import { onCall, HttpsError } from 'firebase-functions/v2/https'
import { getFirestore } from 'firebase-admin/firestore'
import Stripe from 'stripe'

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) throw new HttpsError('internal', 'Stripe not configured')
  return new Stripe(key)
}

export const createCheckoutSession = onCall({ cors: true }, async (request) => {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Login required')

  const uid = request.auth.uid
  const email = request.auth.token.email
  const priceId = process.env.STRIPE_PRICE_ID
  if (!priceId) throw new HttpsError('internal', 'Price ID not configured')

  const stripe = getStripe()
  const db = getFirestore()
  const userRef = db.collection('users').doc(uid)
  const userSnap = await userRef.get()
  const userData = userSnap.data()

  let customerId = userData?.stripeCustomerId as string | undefined

  if (!customerId) {
    const customer = await stripe.customers.create({ email: email ?? undefined, metadata: { uid } })
    customerId = customer.id
    await userRef.update({ stripeCustomerId: customerId })
  }

  const appUrl = process.env.APP_URL ?? 'https://app.myprompt.dev'

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/settings?section=subscription&checkout=success`,
    cancel_url: `${appUrl}/settings?section=subscription`,
    metadata: { uid },
  })

  return { sessionUrl: session.url }
})

export const createPortalSession = onCall({ cors: true }, async (request) => {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Login required')

  const uid = request.auth.uid
  const db = getFirestore()
  const userSnap = await db.collection('users').doc(uid).get()
  const customerId = userSnap.data()?.stripeCustomerId as string | undefined

  if (!customerId) throw new HttpsError('not-found', 'No Stripe customer found')

  const stripe = getStripe()
  const appUrl = process.env.APP_URL ?? 'https://app.myprompt.dev'

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${appUrl}/settings?section=subscription`,
  })

  return { portalUrl: session.url }
})
