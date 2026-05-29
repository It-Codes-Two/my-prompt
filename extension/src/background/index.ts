import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'

export type StoredAuthUser = {
  uid: string
  email: string
  displayName: string
} | null

// Sync Firebase auth state to chrome.storage.local so the popup can read it instantly
// without waiting for Firebase's async IndexedDB resolution on each open
onAuthStateChanged(auth, (user) => {
  const stored: StoredAuthUser = user
    ? {
        uid:         user.uid,
        email:       user.email ?? '',
        displayName: user.displayName ?? '',
      }
    : null

  chrome.storage.local.set({ mp_auth_user: stored })
})
