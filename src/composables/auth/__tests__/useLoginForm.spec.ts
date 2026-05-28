import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'

vi.mock('vue-router', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useRoute: () => ({ query: {} }),
}))

vi.mock('@/composables/auth/useAuth', () => ({
  useAuth: () => ({
    login: vi.fn(),
    loading: ref(false),
    error: ref(null),
  }),
}))

vi.mock('@/composables/auth/useAuthRedirect', () => ({
  resolvePostAuthRoute: () => '/dashboard',
}))

describe('useLoginForm — validate()', () => {
  let form: ReturnType<typeof import('../useLoginForm').useLoginForm>

  beforeEach(async () => {
    vi.resetModules()
    const { useLoginForm } = await import('../useLoginForm')
    form = useLoginForm()
  })

  it('fallisce con email vuota', () => {
    form.email.value = ''
    form.password.value = 'secret'
    expect(form.validate()).toBe(false)
    expect(form.emailError.value).toBeTruthy()
  })

  it('fallisce con email senza @', () => {
    form.email.value = 'nonvalida'
    form.password.value = 'secret'
    expect(form.validate()).toBe(false)
    expect(form.emailError.value).toBeTruthy()
  })

  it('fallisce con password vuota', () => {
    form.email.value = 'user@example.com'
    form.password.value = ''
    expect(form.validate()).toBe(false)
    expect(form.passwordError.value).toBeTruthy()
  })

  it('passa con dati validi', () => {
    form.email.value = 'user@example.com'
    form.password.value = 'password123'
    expect(form.validate()).toBe(true)
    expect(form.emailError.value).toBe('')
    expect(form.passwordError.value).toBe('')
  })

  it('resetta gli errori al cambiamento dei campi', async () => {
    const { nextTick } = await import('vue')
    form.email.value = 'invalid'
    form.validate()
    expect(form.emailError.value).toBeTruthy()
    form.email.value = 'user@example.com'
    await nextTick()
    expect(form.emailError.value).toBe('')
  })
})
