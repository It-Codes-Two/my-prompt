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

let popupWindowId: number | null = null

chrome.windows.onRemoved.addListener((id) => {
  if (id === popupWindowId) popupWindowId = null
})

// Open the extension popup when the in-page trigger button is clicked
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type !== 'OPEN_POPUP') return
  chrome.action.openPopup().catch(() => {
    // If a fallback window is already open, just focus it
    if (popupWindowId !== null) {
      chrome.windows.update(popupWindowId, { focused: true }).catch(() => {
        popupWindowId = null
        openFallbackWindow()
      })
    } else {
      openFallbackWindow()
    }
  })
})

function openFallbackWindow() {
  chrome.windows.create(
    { url: chrome.runtime.getURL('src/popup/popup.html'), type: 'popup', width: 420, height: 560, focused: true },
    (win) => { if (win?.id) popupWindowId = win.id }
  )
}
