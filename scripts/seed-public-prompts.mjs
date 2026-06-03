/**
 * Seed script for publicPrompts in Firestore.
 *
 * Usage:
 *   SEED_EMAIL=... SEED_PASSWORD=... npm run seed:community
 */
import { readFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { initializeApp } from 'firebase/app'
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  connectAuthEmulator,
} from 'firebase/auth'
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

// loadEnvFile tiene il PRIMO valore visto per ogni chiave: chi viene caricato
// prima vince. In emulator mode carichiamo .env.development per primo, così la
// config demo-myprompt sovrascrive quella reale di .env (vedi sotto).
function loadEnvFile(name) {
  const envPath = resolve(root, name)
  if (!existsSync(envPath)) return
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    const value = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '')
    if (!process.env[key]) process.env[key] = value
  }
}

const useEmulators = process.env.VITE_USE_EMULATORS === 'true'
// In emulator mode la config demo deve vincere su quella reale → .env.development prima.
if (useEmulators) loadEnvFile('.env.development')
loadEnvFile('.env')

const SEED_PROMPTS = JSON.parse(
  readFileSync(resolve(root, 'src/data/community-seed-prompts.json'), 'utf8'),
)

const firebaseConfig = {
  apiKey: process.env.VITE_API_KEY,
  authDomain: process.env.VITE_AUTH_DOMAIN,
  projectId: process.env.VITE_PROJECT_ID,
  storageBucket: process.env.VITE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_APP_ID,
}

const email = process.env.SEED_EMAIL
const password = process.env.SEED_PASSWORD

if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.error('Missing VITE_API_KEY / VITE_PROJECT_ID in .env')
  process.exit(1)
}

if (!email || !password) {
  console.error('Set SEED_EMAIL and SEED_PASSWORD to authenticate with Firebase.')
  process.exit(1)
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)

if (useEmulators) {
  // Stesse porte di firebase.json e src/config/firebase.ts.
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8081)
}
// Guardrail: stampa sempre dove stai per scrivere.
console.log(`Target: ${useEmulators ? 'EMULATORE' : 'PRODUZIONE'} — project ${firebaseConfig.projectId}`)

// L'emulatore parte vuoto: se l'utente non esiste lo creiamo (solo in emulator
// mode — in produzione gli utenti non vanno mai auto-creati da uno script).
let user
try {
  ;({ user } = await signInWithEmailAndPassword(auth, email, password))
} catch (e) {
  const recoverable = ['auth/user-not-found', 'auth/invalid-credential', 'auth/invalid-login-credentials']
  if (useEmulators && recoverable.includes(e.code)) {
    ;({ user } = await createUserWithEmailAndPassword(auth, email, password))
    console.log(`Utente creato nell'emulatore: ${user.email}`)
  } else {
    throw e
  }
}
console.log(`Authenticated as ${user.email}`)

let created = 0
let skipped = 0

for (const seed of SEED_PROMPTS) {
  const ref = doc(db, 'publicPrompts', seed.slug)
  const existing = await getDoc(ref)
  if (existing.exists()) {
    console.log(`  skip  ${seed.slug} (already exists)`)
    skipped += 1
    continue
  }

  await setDoc(ref, {
    slug: seed.slug,
    authorId: user.uid,
    authorName: user.displayName ?? 'MyPrompt',
    title: seed.title,
    description: seed.description,
    content: seed.content,
    tags: seed.tags,
    variableValues: seed.variableValues,
    sourcePromptId: null,
    status: 'published',
    forkCount: 0,
    copyCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    publishedAt: serverTimestamp(),
  })
  console.log(`  +     ${seed.slug}`)
  created += 1
}

console.log(`\nDone: ${created} created, ${skipped} skipped.`)
