import { ref } from 'vue'
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth/web-extension'
import { auth } from '../../firebase'

export type StoredUser = {
  uid: string
  email: string
  displayName: string
}

export const currentUser = ref<StoredUser | null>(null)
export const authReady = ref(false)

// Fast path: read cached state from storage before Firebase resolves async
chrome.storage.local.get('mp_auth_user').then((result: Record<string, unknown>) => {
  currentUser.value = (result['mp_auth_user'] as StoredUser | null) ?? null
  if (!authReady.value) authReady.value = true
})

// Subscribe to Firebase auth for live updates and token refresh
onAuthStateChanged(auth, (user) => {
  currentUser.value = user
    ? { uid: user.uid, email: user.email ?? '', displayName: user.displayName ?? '' }
    : null
  authReady.value = true
})

export async function login(email: string, password: string): Promise<void> {
  await signInWithEmailAndPassword(auth, email, password)
}

export async function logout(): Promise<void> {
  await signOut(auth)
  await chrome.storage.local.remove('mp_auth_user')
  currentUser.value = null
}
