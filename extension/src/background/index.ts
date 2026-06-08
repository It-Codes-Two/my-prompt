import { onAuthStateChanged } from 'firebase/auth/web-extension'
import { auth } from '../firebase'

export type StoredAuthUser = {
  uid: string
  email: string
  displayName: string
} | null

// Keep auth state in chrome.storage.local so the popup reads it instantly
// (avoids waiting for Firebase's async IndexedDB resolution on each open)
onAuthStateChanged(auth, (user) => {
  const stored: StoredAuthUser = user
    ? { uid: user.uid, email: user.email ?? '', displayName: user.displayName ?? '' }
    : null
  chrome.storage.local.set({ mp_auth_user: stored })
})

// Open the extension popup when the in-page trigger button is clicked
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type !== 'OPEN_POPUP') return
  // chrome.action.openPopup() works on Chrome 127+ and Firefox without a user gesture
  chrome.action.openPopup().catch(() => {
    // Fallback for older Chrome: open as a standalone popup window
    chrome.windows.create({
      url: chrome.runtime.getURL('src/popup/popup.html'),
      type: 'popup', width: 420, height: 560, focused: true,
    })
  })
})
