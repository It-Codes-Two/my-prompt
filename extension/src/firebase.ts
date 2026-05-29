import { initializeApp } from 'firebase/app'
import { initializeAuth, indexedDBLocalPersistence } from 'firebase/auth'
import { getFirestore, collection, doc } from 'firebase/firestore'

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

// indexedDBLocalPersistence is required in MV3 service workers — localStorage is not available
export const auth = initializeAuth(firebaseApp, {
  persistence: indexedDBLocalPersistence,
})

export const db = getFirestore(firebaseApp)

export const promptsRef  = () => collection(db, 'prompts')
export const promptRef   = (id: string) => doc(db, 'prompts', id)
export const foldersRef  = () => collection(db, 'folders')
export const folderRef   = (id: string) => doc(db, 'folders', id)
