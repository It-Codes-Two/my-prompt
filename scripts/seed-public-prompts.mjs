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
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

function loadEnvFile() {
  const envPath = resolve(root, '.env')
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

loadEnvFile()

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

const { user } = await signInWithEmailAndPassword(auth, email, password)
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
