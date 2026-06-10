// Playwright global setup: semina l'utente di test nell'emulatore Auth.
// Gli e2e girano contro il Firebase Local Emulator Suite (vedi playwright.config.ts
// → webServer), che parte vuoto: senza questo utente i test di login fallirebbero.
import { TEST_EMAIL, TEST_PASSWORD } from './helpers'

const AUTH_EMULATOR = 'http://127.0.0.1:9099'
const SIGNUP_URL =
  `${AUTH_EMULATOR}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=fake-api-key`

async function waitForAuthEmulator(timeoutMs = 60_000): Promise<void> {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${AUTH_EMULATOR}/`)
      if (res.ok || res.status === 404) return // l'emulatore risponde
    } catch {
      // non ancora pronto
    }
    await new Promise(r => setTimeout(r, 500))
  }
  throw new Error('Auth emulator non raggiungibile su ' + AUTH_EMULATOR)
}

async function seedUser(email: string, password: string): Promise<void> {
  const res = await fetch(SIGNUP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  })
  if (res.ok) {
    console.log(`[e2e setup] utente creato nell'emulatore: ${email}`)
    return
  }
  const err = await res.json().catch(() => ({})) as { error?: { message?: string } }
  if (err.error?.message === 'EMAIL_EXISTS') {
    console.log(`[e2e setup] utente già presente: ${email}`)
    return
  }
  throw new Error(`[e2e setup] impossibile creare l'utente ${email}: ${err.error?.message ?? res.status}`)
}

export default async function globalSetup() {
  await waitForAuthEmulator()
  // utente principale per i test di login
  await seedUser(TEST_EMAIL, TEST_PASSWORD)
  // destinatario del test "password dimenticata" (l'emulatore Auth richiede che
  // l'email esista, a differenza della produzione che risponde sempre OK)
  await seedUser('recovery@example.com', 'Password123!')
  // utente dedicato al flusso completo di reset password: gli cambiamo davvero
  // la password, quindi non può essere TEST_EMAIL (i test girano in parallelo)
  await seedUser('reset-flow@example.com', 'OldPassword123!')
}
