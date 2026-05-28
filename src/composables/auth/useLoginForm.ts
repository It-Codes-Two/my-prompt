import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/auth/useAuth'
import { resolvePostAuthRoute } from '@/composables/auth/useAuthRedirect'

export function useLoginForm() {
  const router = useRouter()
  const route = useRoute()
  const { login, loading, error } = useAuth()

  const email = ref('')
  const password = ref('')
  const emailError = ref('')
  const passwordError = ref('')

  watch(email, () => { emailError.value = '' })
  watch(password, () => { passwordError.value = '' })

  function validate(): boolean {
    emailError.value = ''
    passwordError.value = ''
    let valid = true
    if (!email.value || !email.value.includes('@')) {
      emailError.value = 'Enter a valid email address'
      valid = false
    }
    if (!password.value) {
      passwordError.value = 'Enter your password'
      valid = false
    }
    return valid
  }

  async function submit() {
    if (!validate()) return
    await login(email.value, password.value)
    if (!error.value) router.push(resolvePostAuthRoute(route.query))
  }

  return {
    email,
    password,
    emailError,
    passwordError,
    loading,
    error,
    validate,
    submit,
  }
}
