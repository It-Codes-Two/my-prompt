import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'

vi.mock('vue-router', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useRoute: () => ({ query: {} }),
}))

vi.mock('@/composables/auth/useAuth', () => ({
  useAuth: () => ({
    register: vi.fn(),
    loading: ref(false),
    error: ref(null),
  }),
}))

vi.mock('@/composables/auth/useAuthRedirect', () => ({
  resolvePostAuthRoute: () => '/dashboard',
}))

describe('useRegisterForm — validate()', () => {
  let form: ReturnType<typeof import('../useRegisterForm').useRegisterForm>

  beforeEach(async () => {
    vi.resetModules()
    const { useRegisterForm } = await import('../useRegisterForm')
    form = useRegisterForm()
  })

  it('fallisce con nome vuoto', () => {
    form.name.value = ''
    form.email.value = 'user@example.com'
    form.password.value = 'password123'
    form.confirm.value = 'password123'
    expect(form.validate()).toBe(false)
    expect(form.nameError.value).toBeTruthy()
  })

  it('fallisce con nome fatto solo di spazi', () => {
    form.name.value = '   '
    form.email.value = 'user@example.com'
    form.password.value = 'password123'
    form.confirm.value = 'password123'
    expect(form.validate()).toBe(false)
    expect(form.nameError.value).toBeTruthy()
  })

  it('fallisce con email senza @', () => {
    form.name.value = 'Alice'
    form.email.value = 'nonvalida'
    form.password.value = 'password123'
    form.confirm.value = 'password123'
    expect(form.validate()).toBe(false)
    expect(form.emailError.value).toBeTruthy()
  })

  it('fallisce con password < 8 caratteri', () => {
    form.name.value = 'Alice'
    form.email.value = 'user@example.com'
    form.password.value = 'short'
    form.confirm.value = 'short'
    expect(form.validate()).toBe(false)
    expect(form.passwordError.value).toBeTruthy()
  })

  it('fallisce con password non coincidente', () => {
    form.name.value = 'Alice'
    form.email.value = 'user@example.com'
    form.password.value = 'password123'
    form.confirm.value = 'diversa456'
    expect(form.validate()).toBe(false)
    expect(form.confirmError.value).toBeTruthy()
  })

  it('passa con tutti i dati validi', () => {
    form.name.value = 'Alice'
    form.email.value = 'user@example.com'
    form.password.value = 'password123'
    form.confirm.value = 'password123'
    expect(form.validate()).toBe(true)
    expect(form.nameError.value).toBe('')
    expect(form.emailError.value).toBe('')
    expect(form.passwordError.value).toBe('')
    expect(form.confirmError.value).toBe('')
  })

  it('raccoglie più errori in una sola chiamata', () => {
    form.name.value = ''
    form.email.value = 'invalid'
    form.password.value = 'short'
    form.confirm.value = 'nope'
    expect(form.validate()).toBe(false)
    expect(form.nameError.value).toBeTruthy()
    expect(form.emailError.value).toBeTruthy()
    expect(form.passwordError.value).toBeTruthy()
  })
})
