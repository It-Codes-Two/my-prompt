import { initializeApp } from "firebase/app"
import { collection, doc, getFirestore, connectFirestoreEmulator } from "firebase/firestore"
import { getAuth, connectAuthEmulator } from "firebase/auth"
import { getStorage } from "firebase/storage"
import { getFunctions } from "firebase/functions"
import { getAnalytics, isSupported } from "firebase/analytics"

const firebaseConfig = {
    apiKey: import.meta.env.VITE_API_KEY,
    authDomain: import.meta.env.VITE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_APP_ID,
    measurementId: import.meta.env.VITE_MEASUREMENT_ID,
}

export const firebaseApp = initializeApp(firebaseConfig)
export const db = getFirestore(firebaseApp)
export const auth = getAuth(firebaseApp)

// In locale ci si connette al Firebase Local Emulator Suite invece che a
// produzione (vedi firebase.json → emulators, e `npm run emulators`).
// Attivato dal flag VITE_USE_EMULATORS, impostato a true in .env.development.
// I build di produzione NON hanno il flag → usano sempre il Firebase reale.
if (import.meta.env.VITE_USE_EMULATORS === 'true') {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8081)
    // eslint-disable-next-line no-console
    console.info('[firebase] Connesso agli emulatori locali (auth:9099, firestore:8090)')
}
export const storage = getStorage(firebaseApp)
export const functions = getFunctions(firebaseApp, 'europe-west1')

if (import.meta.env.VITE_USE_EMULATORS !== 'true') {
    isSupported().then(supported => { if (supported) getAnalytics(firebaseApp) })
}

export const usersRef = () => collection(db, 'users')
export const userRef = (uid: string) => doc(db, 'users', uid)

export const promptsRef = () => collection(db, 'prompts')
export const promptRef = (id: string) => doc(db, 'prompts', id)

export const foldersRef = () => collection(db, 'folders')
export const folderRef = (id: string) => doc(db, 'folders', id)

export const publicPromptsRef = () => collection(db, 'publicPrompts')
export const publicPromptRef = (slug: string) => doc(db, 'publicPrompts', slug)

export const publicUsersRef = () => collection(db, 'publicUsers')
export const publicUserRef = (uid: string) => doc(db, 'publicUsers', uid)

export const shareLinksRef = () => collection(db, 'shareLinks')
export const shareLinkRef = (token: string) => doc(db, 'shareLinks', token)

export const promptRatingsRef = (slug: string) => collection(db, 'publicPrompts', slug, 'ratings')
export const promptRatingRef = (slug: string, userId: string) => doc(db, 'publicPrompts', slug, 'ratings', userId)
export const promptCommentsRef = (slug: string) => collection(db, 'publicPrompts', slug, 'comments')
export const promptCommentRef = (slug: string, commentId: string) => doc(db, 'publicPrompts', slug, 'comments', commentId)