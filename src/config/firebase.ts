import { initializeApp } from "firebase/app"
import { collection, doc, getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"
import { getStorage } from "firebase/storage"
import { getFunctions } from "firebase/functions"

const firebaseConfig = {
    apiKey: import.meta.env.VITE_API_KEY,
    authDomain: import.meta.env.VITE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_APP_ID,
}

export const firebaseApp = initializeApp(firebaseConfig)
export const db = getFirestore(firebaseApp)
export const auth = getAuth(firebaseApp)
export const storage = getStorage(firebaseApp)
export const functions = getFunctions(firebaseApp, 'europe-west1')

export const usersRef = () => collection(db, 'users')
export const userRef = (uid: string) => doc(db, 'users', uid)

export const promptsRef = () => collection(db, 'prompts')
export const promptRef = (id: string) => doc(db, 'prompts', id)

export const foldersRef = () => collection(db, 'folders')
export const folderRef = (id: string) => doc(db, 'folders', id)

export const publicPromptsRef = () => collection(db, 'publicPrompts')
export const publicPromptRef = (slug: string) => doc(db, 'publicPrompts', slug)