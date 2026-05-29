import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'

export type StoredAuthUser = {
  uid: string
  email: string
  displayName: string
} | null

// Sync Firebase auth state to chrome.storage.local so the popup can read it instantly
// without waiting for Firebase's async IndexedDB resolution on each open
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === 'OPEN_POPUP') {
    // openPopup() opens the real toolbar popup (Chrome 127+ / Firefox)
    chrome.action.openPopup().catch(() => {
      // Fallback: open as standalone window for older Chrome
      const popupUrl = chrome.runtime.getURL('src/popup/popup.html')
      chrome.windows.create({ url: popupUrl, type: 'popup', width: 420, height: 560, focused: true })
    })
  }
})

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
