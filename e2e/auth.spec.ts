import { test, expect } from '@playwright/test'

const TEST_EMAIL = process.env.TEST_EMAIL ?? 'test@myprompt.dev'
const TEST_PASSWORD = process.env.TEST_PASSWORD ?? 'TestPassword123!'

test.describe('Autenticazione', () => {
  test('login con credenziali errate mostra errore', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[name="email"]', 'wrong@example.com')
    await page.fill('[name="password"]', 'wrongpassword')
    await page.click('button[type="submit"]')
    await expect(page.locator('p.text-\\[var\\(--danger\\)\\]')).toBeVisible()
  })

  test('login con email invalida mostra errore campo', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[name="email"]', 'notanemail')
    await page.fill('[name="password"]', 'somepassword')
    await page.click('button[type="submit"]')
    await expect(page.getByText('Enter a valid email address')).toBeVisible()
  })

  test('login con password vuota mostra errore campo', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[name="email"]', 'user@example.com')
    await page.click('button[type="submit"]')
    await expect(page.getByText('Enter your password')).toBeVisible()
  })

  test('utente autenticato viene reindirizzato alla dashboard', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[name="email"]', TEST_EMAIL)
    await page.fill('[name="password"]', TEST_PASSWORD)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/\/dashboard/)
  })

  test('utente autenticato non può accedere a /login', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[name="email"]', TEST_EMAIL)
    await page.fill('[name="password"]', TEST_PASSWORD)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/\/dashboard/)
    await page.goto('/login')
    await expect(page).toHaveURL(/\/dashboard/)
  })

  test('utente non autenticato viene reindirizzato al login', async ({ page }) => {
    await page.goto('/dashboard')
    await expect(page).toHaveURL(/\/login/)
  })

  test('logout reindirizza al login', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[name="email"]', TEST_EMAIL)
    await page.fill('[name="password"]', TEST_PASSWORD)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/\/dashboard/)
    await page.getByRole('button', { name: /logout|sign out/i }).click()
    await expect(page).toHaveURL(/\/login/)
  })
})

test.describe('Registrazione', () => {
  test('errore se le password non coincidono', async ({ page }) => {
    await page.goto('/register')
    await page.fill('[name="name"]', 'Test User')
    await page.fill('[name="email"]', 'newuser@example.com')
    await page.fill('[name="password"]', 'password123')
    await page.fill('[name="confirm"]', 'diversa456')
    await page.click('button[type="submit"]')
    await expect(page.getByText('Passwords do not match')).toBeVisible()
  })

  test('errore se la password è troppo corta', async ({ page }) => {
    await page.goto('/register')
    await page.fill('[name="name"]', 'Test User')
    await page.fill('[name="email"]', 'newuser@example.com')
    await page.fill('[name="password"]', 'short')
    await page.fill('[name="confirm"]', 'short')
    await page.click('button[type="submit"]')
    await expect(page.getByText('Password must be at least 8 characters')).toBeVisible()
  })
})
