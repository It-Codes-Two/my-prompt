import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'

const confirmPasswordResetWith = vi.fn()

vi.mock('vue-router', () => ({
  useRoute: () => ({ query: { mode: 'resetPassword', oobCode: 'test-code' } }),
}))

vi.mock('@/composables/auth/useAuth', () => ({
  useAuth: () => ({
    verifyResetCode: vi.fn().mockResolvedValue('user@example.com'),
    confirmPasswordResetWith,
    loading: ref(false),
    error: ref(null),
  }),
}))

describe('useResetPasswordForm — validate()', () => {
  let form: ReturnType<typeof import('../useResetPasswordForm').useResetPasswordForm>

  beforeEach(async () => {
    vi.resetModules()
    confirmPasswordResetWith.mockReset()
    const { useResetPasswordForm } = await import('../useResetPasswordForm')
    form = useResetPasswordForm()
  })

  it('fallisce con password troppo corta', () => {
    form.password.value = 'corta'
    form.confirm.value = 'corta'
    expect(form.validate()).toBe(false)
    expect(form.passwordError.value).toBeTruthy()
  })

  it('fallisce se le password non coincidono', () => {
    form.password.value = 'Password123!'
    form.confirm.value = 'Diversa123!'
    expect(form.validate()).toBe(false)
    expect(form.confirmError.value).toBeTruthy()
  })

  it('passa con password valida e conferma uguale', () => {
    form.password.value = 'Password123!'
    form.confirm.value = 'Password123!'
    expect(form.validate()).toBe(true)
    expect(form.passwordError.value).toBe('')
    expect(form.confirmError.value).toBe('')
  })

  it('submit non chiama Firebase se la validazione fallisce', async () => {
    form.password.value = 'corta'
    form.confirm.value = 'corta'
    await form.submit()
    expect(confirmPasswordResetWith).not.toHaveBeenCalled()
  })

  it('submit passa a success quando Firebase conferma', async () => {
    confirmPasswordResetWith.mockResolvedValue(true)
    form.password.value = 'Password123!'
    form.confirm.value = 'Password123!'
    await form.submit()
    expect(confirmPasswordResetWith).toHaveBeenCalledWith('test-code', 'Password123!')
    expect(form.step.value).toBe('success')
  })

  it('submit resta sul form quando Firebase rifiuta il codice', async () => {
    confirmPasswordResetWith.mockResolvedValue(false)
    form.password.value = 'Password123!'
    form.confirm.value = 'Password123!'
    await form.submit()
    expect(form.step.value).not.toBe('success')
  })
})
