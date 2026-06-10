import { ref } from 'vue'
import {
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  verifyPasswordResetCode,
  confirmPasswordReset,
  signInWithPopup,
  GoogleAuthProvider,
  type AuthError,
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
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

  /** Valida l'oobCode del link email e restituisce l'email dell'account, o null se invalido/scaduto. */
  async function verifyResetCode(oobCode: string): Promise<string | null> {
    loading.value = true
    error.value = null
    try {
      return await verifyPasswordResetCode(auth, oobCode)
    } catch (err) {
      error.value = mapAuthError((err as AuthError).code)
      return null
    } finally {
      loading.value = false
    }
  }

  async function confirmPasswordResetWith(oobCode: string, newPassword: string): Promise<boolean> {
    loading.value = true
    error.value = null
    try {
      await confirmPasswordReset(auth, oobCode, newPassword)
      return true
    } catch (err) {
      error.value = mapAuthError((err as AuthError).code)
      return false
    } finally {
      loading.value = false
    }
  }

  async function loginWithGoogle() {
    loading.value = true
    error.value = null
    try {
      const { user } = await signInWithPopup(auth, new GoogleAuthProvider())
      const userDocRef = doc(db, 'users', user.uid)
      const userDoc = await getDoc(userDocRef)
      if (!userDoc.exists()) {
        await setDoc(userDocRef, {
          displayName: user.displayName ?? '',
          email: user.email ?? '',
          photoURL: user.photoURL ?? null,
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
          preferences: {},
          plan: 'free',
        })
      } else {
        await setDoc(userDocRef, { lastLogin: serverTimestamp() }, { merge: true })
      }
    } catch (err) {
      const code = (err as AuthError).code
      if (code !== 'auth/popup-closed-by-user') error.value = mapAuthError(code)
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    await signOut(auth)
    localStorage.removeItem('mp-theme')
    localStorage.removeItem('mp-accent')
  }

  return { login, register, loginWithGoogle, sendPasswordReset, verifyResetCode, confirmPasswordResetWith, logout, loading, error }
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
    case 'auth/expired-action-code':  return 'This link has expired'
    case 'auth/invalid-action-code':  return 'This link is invalid or has already been used'
    default:                          return 'An error occurred'
  }
}
