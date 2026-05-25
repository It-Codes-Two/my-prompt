import { ref } from 'vue'
import { signInWithEmailAndPassword, signOut, type AuthError } from 'firebase/auth'
import { auth } from '@/config/firebase'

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

  async function logout() {
    await signOut(auth)
  }

  return { login, logout, loading, error }
}

function mapAuthError(code: string): string {
  switch (code) {
    case 'auth/invalid-email':      return 'Email non valida'
    case 'auth/user-not-found':     return 'Account non trovato'
    case 'auth/wrong-password':     return 'Password errata'
    case 'auth/invalid-credential': return 'Credenziali non valide'
    case 'auth/too-many-requests':  return 'Troppi tentativi. Riprova tra qualche minuto.'
    default:                        return 'Errore durante l\'accesso'
  }
}
