import { ref } from 'vue'
import {
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  type AuthError,
} from 'firebase/auth'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from '@/config/firebase'

export function useAuth() {
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function login(email: string, password: string) {
    loading.value = true
    error.value = null
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err) {
      error.value = mapAuthError((err as AuthError).code)
    } finally {
      loading.value = false
    }
  }

  async function register(name: string, email: string, password: string) {
    loading.value = true
    error.value = null
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(user, { displayName: name })
      await user.reload()
      await setDoc(doc(db, 'users', user.uid), {
        displayName: name,
        email,
        photoURL: null,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        preferences: {},
        plan: 'free',
      })
    } catch (err) {
      error.value = mapAuthError((err as AuthError).code)
    } finally {
      loading.value = false
    }
  }

  async function sendPasswordReset(email: string) {
    loading.value = true
    error.value = null
    try {
      await sendPasswordResetEmail(auth, email)
    } catch (err) {
      error.value = mapAuthError((err as AuthError).code)
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    await signOut(auth)
    localStorage.removeItem('mp-theme')
    localStorage.removeItem('mp-accent')
  }

  return { login, register, sendPasswordReset, logout, loading, error }
}

function mapAuthError(code: string): string {
  switch (code) {
    case 'auth/invalid-email':        return 'Invalid email'
    case 'auth/user-not-found':       return 'Account not found'
    case 'auth/wrong-password':       return 'Incorrect password'
    case 'auth/invalid-credential':   return 'Invalid credentials'
    case 'auth/email-already-in-use': return 'Email already registered'
    case 'auth/weak-password':        return 'Password is too weak'
    case 'auth/too-many-requests':    return 'Too many attempts. Try again in a few minutes.'
    default:                          return 'An error occurred'
  }
}
