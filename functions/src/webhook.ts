import { onRequest } from 'firebase-functions/v2/https'
import { getFirestore } from 'firebase-admin/firestore'
import Stripe from 'stripe'

export const stripeWebhook = onRequest({ cors: false }, async (req, res) => {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  const stripeKey = process.env.STRIPE_SECRET_KEY

  if (!webhookSecret || !stripeKey) {
    res.status(500).send('Stripe not configured')
    return
  }

  const stripe = new Stripe(stripeKey)
  const sig = req.headers['stripe-signature'] as string

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(req.rawBody, sig, webhookSecret)
  } catch {
    res.status(400).send('Webhook signature verification failed')
    return
  }

  const db = getFirestore()

  async function updatePlanByCustomerId(customerId: string, plan: 'free' | 'pro') {
    const snap = await db.collection('users')
      .where('stripeCustomerId', '==', customerId)
      .limit(1)
      .get()
    if (snap.empty) return
    await snap.docs[0].ref.update({ plan })
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      if (session.mode === 'subscription' && session.payment_status === 'paid') {
        const uid = session.metadata?.uid
        if (uid) {
          await db.collection('users').doc(uid).update({ plan: 'pro' })
        } else if (session.customer) {
          await updatePlanByCustomerId(session.customer as string, 'pro')
        }
      }
      break
    }

    case 'customer.subscription.updated': {
      const sub = event.data.object as Stripe.Subscription
      const plan = sub.status === 'active' ? 'pro' : 'free'
      await updatePlanByCustomerId(sub.customer as string, plan)
      break
    }

    case 'customer.subscription.deleted': {
      const sub = event.data.object as Stripe.Subscription
      await updatePlanByCustomerId(sub.customer as string, 'free')
      break
    }
  }

  res.status(200).send('ok')
})
