import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuth } from '@/composables/auth/useAuth'

export type ResetPasswordStep = 'verifying' | 'form' | 'success' | 'invalid'

export function useResetPasswordForm() {
  const { verifyResetCode, confirmPasswordResetWith, loading, error } = useAuth()
  const route = useRoute()
  const oobCode = typeof route.query.oobCode === 'string' ? route.query.oobCode : ''

  const step = ref<ResetPasswordStep>('verifying')
  const email = ref('')
  const password = ref('')
  const confirm = ref('')
  const passwordError = ref('')
  const confirmError = ref('')

  watch(password, () => { passwordError.value = '' })
  watch(confirm, () => { confirmError.value = '' })

  onMounted(async () => {
    if (!oobCode) {
      step.value = 'invalid'
      return
    }
    const verifiedEmail = await verifyResetCode(oobCode)
    if (verifiedEmail) {
      email.value = verifiedEmail
      step.value = 'form'
    } else {
      step.value = 'invalid'
    }
  })

  function validate(): boolean {
    passwordError.value = ''
    confirmError.value = ''
    if (password.value.length < 8) {
      passwordError.value = 'Password must be at least 8 characters'
      return false
    }
    if (confirm.value !== password.value) {
      confirmError.value = 'Passwords do not match'
      return false
    }
    return true
  }

  async function submit() {
    if (!validate()) return
    const ok = await confirmPasswordResetWith(oobCode, password.value)
    if (ok) step.value = 'success'
  }

  return {
    step,
    email,
    password,
    confirm,
    passwordError,
    confirmError,
    loading,
    error,
    validate,
    submit,
  }
}
