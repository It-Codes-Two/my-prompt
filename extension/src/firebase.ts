import { initializeApp } from 'firebase/app'
import { getAuth, connectAuthEmulator } from 'firebase/auth/web-extension'
import { getFirestore, collection, doc, connectFirestoreEmulator } from 'firebase/firestore'

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_API_KEY,
  authDomain:        import.meta.env.VITE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_APP_ID,
}

// Named 'myprompt-extension' to avoid conflicts if Firebase is also loaded on the page
export const firebaseApp = initializeApp(firebaseConfig, 'myprompt-extension')

// web-extension build: MV3-compliant, no remote script loading, uses indexedDB by default
export const auth = getAuth(firebaseApp)

export const db = getFirestore(firebaseApp)

// In build di test (mode=test → .env.test) ci si connette al Firebase Local
// Emulator Suite invece che a produzione, così gli e2e dell'estensione girano
// contro l'emulatore seminato da Playwright (vedi playwright.extension.config.ts).
// I build normali NON hanno il flag → usano sempre il Firebase reale.
if (import.meta.env.VITE_USE_EMULATORS === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8081)
}

export const promptsRef  = () => collection(db, 'prompts')
export const promptRef   = (id: string) => doc(db, 'prompts', id)
export const foldersRef  = () => collection(db, 'folders')
export const folderRef   = (id: string) => doc(db, 'folders', id)
