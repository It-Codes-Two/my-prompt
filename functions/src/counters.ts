import { onCall, HttpsError } from 'firebase-functions/v2/https'
import { getFirestore, FieldValue } from 'firebase-admin/firestore'

const COUNTER_FIELD = { fork: 'forkCount', copy: 'copyCount' } as const
type CounterKind = keyof typeof COUNTER_FIELD

function isValidSlug(slug: unknown): slug is string {
  return typeof slug === 'string' && /^[a-z0-9-]{1,200}$/i.test(slug)
}

// Incremento atomico dei contatori fork/copy lato server: i client non possono
// più scrivere forkCount/copyCount direttamente (vedi firestore.rules), così un
// utente non può impostare valori arbitrari. Ogni chiamata vale esattamente +1.
export const incrementPromptCounter = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Sign in required')
  }

  const { slug, counter } = (request.data ?? {}) as { slug?: unknown; counter?: unknown }
  if (!isValidSlug(slug)) {
    throw new HttpsError('invalid-argument', 'Invalid slug')
  }
  if (counter !== 'fork' && counter !== 'copy') {
    throw new HttpsError('invalid-argument', 'Invalid counter')
  }

  const ref = getFirestore().collection('publicPrompts').doc(slug)
  const snap = await ref.get()
  if (!snap.exists || snap.get('status') !== 'published') {
    throw new HttpsError('not-found', 'Prompt not available')
  }

  await ref.update({
    [COUNTER_FIELD[counter as CounterKind]]: FieldValue.increment(1),
  })
  return { ok: true }
})
