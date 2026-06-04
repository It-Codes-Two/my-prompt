import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  type Firestore,
} from 'firebase/firestore'
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest'

const PROJECT_ID = 'myprompt-rules-test'
const ALICE = 'alice'
const BOB = 'bob'

// `firebase emulators:exec` esporta FIRESTORE_EMULATOR_HOST con la porta reale
// (da firebase.json). Leggerla qui evita di hardcodare una porta che diverge
// dalla config dell'emulatore.
const [EMU_HOST, EMU_PORT] = (
  process.env.FIRESTORE_EMULATOR_HOST ?? '127.0.0.1:8080'
).split(':')

let testEnv: RulesTestEnvironment

function db(uid?: string): Firestore {
  const ctx = uid ? testEnv.authenticatedContext(uid) : testEnv.unauthenticatedContext()
  return ctx.firestore() as unknown as Firestore
}

// Seed bypassando le regole
async function seed(path: string, data: Record<string, unknown>) {
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    await setDoc(doc(ctx.firestore() as unknown as Firestore, path), data)
  })
}

const publicPromptDoc = (overrides: Record<string, unknown> = {}) => ({
  slug: 'my-slug',
  authorId: ALICE,
  authorName: 'Alice',
  authorPhotoURL: null,
  title: 'Title',
  description: 'desc',
  content: 'hello',
  tags: ['x'],
  variableValues: {},
  sourcePromptId: 'p1',
  status: 'published',
  forkCount: 0,
  copyCount: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
  publishedAt: new Date(),
  ...overrides,
})

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules: readFileSync(resolve(__dirname, '../../firestore.rules'), 'utf8'),
      host: EMU_HOST,
      port: Number(EMU_PORT),
    },
  })
})

afterAll(async () => {
  await testEnv?.cleanup()
})

beforeEach(async () => {
  await testEnv.clearFirestore()
})

describe('users/{uid}', () => {
  it('owner can read/write own doc', async () => {
    await assertSucceeds(setDoc(doc(db(ALICE), 'users/alice'), { email: 'a@x.io' }))
    await assertSucceeds(getDoc(doc(db(ALICE), 'users/alice')))
  })

  it('other user cannot read or write', async () => {
    await seed('users/alice', { email: 'a@x.io' })
    await assertFails(getDoc(doc(db(BOB), 'users/alice')))
    await assertFails(setDoc(doc(db(BOB), 'users/alice'), { email: 'hacked' }))
  })

  it('anonymous cannot read', async () => {
    await seed('users/alice', { email: 'a@x.io' })
    await assertFails(getDoc(doc(db(), 'users/alice')))
  })
})

describe('prompts/{id}', () => {
  it('owner can create with own userId', async () => {
    await assertSucceeds(
      setDoc(doc(db(ALICE), 'prompts/p1'), { userId: ALICE, title: 't', content: 'c' }),
    )
  })

  it('cannot create a prompt owned by someone else', async () => {
    await assertFails(
      setDoc(doc(db(ALICE), 'prompts/p1'), { userId: BOB, title: 't', content: 'c' }),
    )
  })

  it('other user cannot read/update/delete', async () => {
    await seed('prompts/p1', { userId: ALICE, title: 't', content: 'c' })
    await assertFails(getDoc(doc(db(BOB), 'prompts/p1')))
    await assertFails(updateDoc(doc(db(BOB), 'prompts/p1'), { title: 'x' }))
    await assertFails(deleteDoc(doc(db(BOB), 'prompts/p1')))
  })

  it('owner cannot transfer ownership via update', async () => {
    await seed('prompts/p1', { userId: ALICE, title: 't', content: 'c' })
    await assertFails(updateDoc(doc(db(ALICE), 'prompts/p1'), { userId: BOB }))
  })

  it('rejects oversized content', async () => {
    await assertFails(
      setDoc(doc(db(ALICE), 'prompts/p1'), { userId: ALICE, title: 't', content: 'x'.repeat(20001) }),
    )
  })
})

describe('folders/{id}', () => {
  it('owner create/read works, other user blocked', async () => {
    await assertSucceeds(setDoc(doc(db(ALICE), 'folders/f1'), { userId: ALICE, name: 'n' }))
    await assertFails(getDoc(doc(db(BOB), 'folders/f1')))
  })
})

describe('publicPrompts/{slug}', () => {
  it('anyone can read a published prompt', async () => {
    await seed('publicPrompts/my-slug', publicPromptDoc())
    await assertSucceeds(getDoc(doc(db(), 'publicPrompts/my-slug')))
  })

  it('get of a non-existent slug is allowed (needed by findFreeSlug)', async () => {
    await assertSucceeds(getDoc(doc(db(ALICE), 'publicPrompts/does-not-exist')))
  })

  it('non-author cannot read a draft', async () => {
    await seed('publicPrompts/my-slug', publicPromptDoc({ status: 'draft' }))
    await assertFails(getDoc(doc(db(BOB), 'publicPrompts/my-slug')))
    await assertSucceeds(getDoc(doc(db(ALICE), 'publicPrompts/my-slug')))
  })

  it('author can create with own authorId', async () => {
    await assertSucceeds(
      setDoc(doc(db(ALICE), 'publicPrompts/my-slug'), publicPromptDoc()),
    )
  })

  it('cannot create with spoofed authorId', async () => {
    await assertFails(
      setDoc(doc(db(BOB), 'publicPrompts/my-slug'), publicPromptDoc({ authorId: ALICE })),
    )
  })

  it('non-author cannot edit content', async () => {
    await seed('publicPrompts/my-slug', publicPromptDoc())
    await assertFails(updateDoc(doc(db(BOB), 'publicPrompts/my-slug'), { content: 'pwned' }))
  })

  it('author cannot change authorId on update', async () => {
    await seed('publicPrompts/my-slug', publicPromptDoc())
    await assertFails(updateDoc(doc(db(ALICE), 'publicPrompts/my-slug'), { authorId: BOB }))
  })

  it('non-author cannot write counters (server-only via Cloud Function)', async () => {
    await seed('publicPrompts/my-slug', publicPromptDoc())
    await assertFails(updateDoc(doc(db(BOB), 'publicPrompts/my-slug'), { forkCount: 1 }))
    await assertFails(updateDoc(doc(db(BOB), 'publicPrompts/my-slug'), { copyCount: 1 }))
  })

  it('author cannot change counters from the client', async () => {
    await seed('publicPrompts/my-slug', publicPromptDoc())
    await assertFails(updateDoc(doc(db(ALICE), 'publicPrompts/my-slug'), { forkCount: 99 }))
    await assertFails(updateDoc(doc(db(ALICE), 'publicPrompts/my-slug'), { copyCount: 99 }))
  })

  it('author can edit content without touching counters', async () => {
    await seed('publicPrompts/my-slug', publicPromptDoc({ forkCount: 5, copyCount: 3 }))
    await assertSucceeds(
      updateDoc(doc(db(ALICE), 'publicPrompts/my-slug'), { content: 'updated body' }),
    )
  })

  it('only the author can delete', async () => {
    await seed('publicPrompts/my-slug', publicPromptDoc())
    await assertFails(deleteDoc(doc(db(BOB), 'publicPrompts/my-slug')))
    await assertSucceeds(deleteDoc(doc(db(ALICE), 'publicPrompts/my-slug')))
  })

  it('rejects create when tags is not a list', async () => {
    await assertFails(
      setDoc(doc(db(ALICE), 'publicPrompts/my-slug'), publicPromptDoc({ tags: 'x' })),
    )
  })

  it('rejects create with an oversized tags list', async () => {
    await assertFails(
      setDoc(
        doc(db(ALICE), 'publicPrompts/my-slug'),
        publicPromptDoc({ tags: Array.from({ length: 21 }, (_, i) => `t${i}`) }),
      ),
    )
  })
})

describe('default deny', () => {
  it('blocks reads/writes on undeclared collections', async () => {
    await assertFails(getDoc(doc(db(ALICE), 'secrets/x')))
    await assertFails(setDoc(doc(db(ALICE), 'secrets/x'), { a: 1 }))
  })
})
