import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/auth/useAuth'
import { resolvePostAuthRoute } from '@/composables/auth/useAuthRedirect'

export function useRegisterForm() {
  const router = useRouter()
  const route = useRoute()
  const { register, loading, error } = useAuth()

  const name = ref('')
  const email = ref('')
  const password = ref('')
  const confirm = ref('')
  const nameError = ref('')
  const emailError = ref('')
  const passwordError = ref('')
  const confirmError = ref('')

  watch(name,     () => { nameError.value     = '' })
  watch(email,    () => { emailError.value    = '' })
  watch(password, () => { passwordError.value = '' })
  watch(confirm,  () => { confirmError.value  = '' })

  function validate(): boolean {
    let valid = true
    if (!name.value.trim()) {
      nameError.value = 'Inserisci il tuo nome'
      valid = false
    }
    if (!email.value || !email.value.includes('@')) {
      emailError.value = 'Inserisci un indirizzo email valido'
      valid = false
    }
    if (password.value.length < 8) {
      passwordError.value = 'La password deve avere almeno 8 caratteri'
      valid = false
    }
    if (confirm.value !== password.value) {
      confirmError.value = 'Le password non coincidono'
      valid = false
    }
    return valid
  }

  async function submit() {
    if (!validate()) return
    await register(name.value.trim(), email.value, password.value)
    if (!error.value) router.push(resolvePostAuthRoute(route.query))
  }

  return {
    name,
    email,
    password,
    confirm,
    nameError,
    emailError,
    passwordError,
    confirmError,
    loading,
    error,
    submit,
  }
}
