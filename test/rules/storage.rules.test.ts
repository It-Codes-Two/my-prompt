import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import {
  ref,
  uploadBytes,
  getBytes,
  type FirebaseStorage,
} from 'firebase/storage'
import { afterAll, beforeAll, describe, it } from 'vitest'

const PROJECT_ID = 'myprompt-storage-test'
const ALICE = 'alice'
const BOB = 'bob'

let testEnv: RulesTestEnvironment

function storage(uid?: string): FirebaseStorage {
  const ctx = uid ? testEnv.authenticatedContext(uid) : testEnv.unauthenticatedContext()
  return ctx.storage() as unknown as FirebaseStorage
}

const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47])
const meta = { contentType: 'image/png' }

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    storage: {
      rules: readFileSync(resolve(__dirname, '../../storage.rules'), 'utf8'),
      host: '127.0.0.1',
      port: 9199,
    },
  })
})

afterAll(async () => {
  await testEnv?.cleanup()
})

describe('avatars/{uid}', () => {
  it('owner can upload an image to own avatar path', async () => {
    await assertSucceeds(uploadBytes(ref(storage(ALICE), 'avatars/alice'), png, meta))
  })

  it('cannot upload to another user avatar path', async () => {
    await assertFails(uploadBytes(ref(storage(BOB), 'avatars/alice'), png, meta))
  })

  it('rejects non-image content type', async () => {
    await assertFails(
      uploadBytes(ref(storage(ALICE), 'avatars/alice'), png, { contentType: 'application/pdf' }),
    )
  })

  it('avatars are publicly readable', async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await uploadBytes(ref(ctx.storage() as unknown as FirebaseStorage, 'avatars/alice'), png, meta)
    })
    await assertSucceeds(getBytes(ref(storage(), 'avatars/alice')))
  })
})

describe('default deny', () => {
  it('blocks writes outside avatars/', async () => {
    await assertFails(uploadBytes(ref(storage(ALICE), 'random/file'), png, meta))
  })
})
