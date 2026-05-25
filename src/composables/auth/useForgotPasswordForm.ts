import { ref, watch } from 'vue'
import { useAuth } from '@/composables/auth/useAuth'

export function useForgotPasswordForm() {
  const { sendPasswordReset, loading, error } = useAuth()

  const step = ref(1)
  const email = ref('')
  const emailError = ref('')

  watch(email, () => { emailError.value = '' })

  async function submit() {
    emailError.value = ''
    if (!email.value || !email.value.includes('@')) {
      emailError.value = 'Inserisci un indirizzo email valido'
      return
    }
    await sendPasswordReset(email.value)
    if (!error.value) step.value = 2
  }

  return {
    step,
    email,
    emailError,
    loading,
    error,
    submit,
  }
}
