import {
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithCredential,
} from 'firebase/auth/web-extension'
import { auth } from '../firebase'

export type StoredAuthUser = {
  uid: string
  email: string
  displayName: string
} | null

const OAUTH_CLIENT_ID = import.meta.env.VITE_GOOGLE_OAUTH_CLIENT_ID as string | undefined
const GOOGLE_AUTH_ENDPOINT = 'https://accounts.google.com/o/oauth2/v2/auth'
const OAUTH_SCOPE = 'openid email profile'

// Keep auth state in chrome.storage.local so the popup reads it instantly
// (avoids waiting for Firebase's async IndexedDB resolution on each open)
onAuthStateChanged(auth, (user) => {
  const stored: StoredAuthUser = user
    ? { uid: user.uid, email: user.email ?? '', displayName: user.displayName ?? '' }
    : null
  chrome.storage.local.set({ mp_auth_user: stored })
})

// Il login Google gira QUI (service worker), non nel popup: launchWebAuthFlow apre
// la finestra di consenso, il popup perde il focus e Chrome lo distrugge prima che
// signInWithCredential persista la sessione. Il service worker sopravvive, quindi
// onAuthStateChanged sopra scrive mp_auth_user e alla riapertura sei loggato.
function launchWebAuthFlow(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    chrome.identity.launchWebAuthFlow({ url, interactive: true }, (redirectUrl) => {
      if (chrome.runtime.lastError || !redirectUrl) {
        reject(new Error(chrome.runtime.lastError?.message ?? 'auth flow cancelled'))
        return
      }
      resolve(redirectUrl)
    })
  })
}

function extractIdToken(redirectUrl: string): string {
  const fragment = new URL(redirectUrl).hash.slice(1)
  const idToken = new URLSearchParams(fragment).get('id_token')
  if (!idToken) throw new Error('Google did not return an id_token')
  return idToken
}

async function signInWithGoogle(): Promise<void> {
  if (!OAUTH_CLIENT_ID) throw new Error('Missing VITE_GOOGLE_OAUTH_CLIENT_ID')

  // nonce: richiesto da Google per il flusso id_token, lega la risposta a questa richiesta.
  const params = new URLSearchParams({
    client_id: OAUTH_CLIENT_ID,
    response_type: 'id_token',
    redirect_uri: chrome.identity.getRedirectURL(),
    scope: OAUTH_SCOPE,
    nonce: crypto.randomUUID(),
    prompt: 'select_account',
  })

  const redirectUrl = await launchWebAuthFlow(`${GOOGLE_AUTH_ENDPOINT}?${params}`)
  await signInWithCredential(auth, GoogleAuthProvider.credential(extractIdToken(redirectUrl)))
}

// Login Google richiesto dal popup. Rispondiamo async → return true per tenere
// aperto il canale del messaggio.
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type !== 'GOOGLE_LOGIN') return
  if (sender.id !== chrome.runtime.id) return
  signInWithGoogle()
    .then(() => sendResponse({ type: 'GOOGLE_LOGIN_RESPONSE', success: true }))
    .catch((err: unknown) =>
      sendResponse({ type: 'GOOGLE_LOGIN_RESPONSE', success: false, error: String(err) }),
    )
  return true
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
