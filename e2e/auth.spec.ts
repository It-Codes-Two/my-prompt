import { test, expect } from '@playwright/test'
import { TEST_EMAIL, TEST_PASSWORD, loginAndSkipTour } from './helpers'

test.describe('Autenticazione', () => {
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

  test('login con credenziali errate mostra errore', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[name="email"]', 'wrong@example.com')
    await page.fill('[name="password"]', 'wrongpassword')
    await page.click('button[type="submit"]')
    await expect(page.locator('p.text-\\[var\\(--danger\\)\\]')).toBeVisible()
  })

  test('utente autenticato viene reindirizzato alla dashboard', async ({ page }) => {
    await loginAndSkipTour(page)
    await expect(page).toHaveURL(/\/dashboard/)
  })

  test('utente autenticato non può accedere a /login', async ({ page }) => {
    await loginAndSkipTour(page)
    await page.goto('/login')
    await expect(page).toHaveURL(/\/dashboard/)
  })

  test('utente non autenticato viene reindirizzato al login', async ({ page }) => {
    await page.goto('/dashboard')
    await expect(page).toHaveURL(/\/login/)
  })

  test('logout reindirizza al login', async ({ page }) => {
    await loginAndSkipTour(page)
    await page.goto('/settings')
    // Apre il modale
    await page.getByRole('button', { name: 'Log out' }).click()
    // Aspetta il modale poi clicca il confirm dentro il dialog (inequivocabile)
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('dialog').getByRole('button', { name: 'Log out' }).click()
    // Aspetta che il modale si chiuda (signOut è stato avviato)
    await expect(page.getByRole('dialog')).toBeHidden()
    // Attende che Firebase completi signOut prima di ricaricare la pagina
    await page.waitForTimeout(2000)
    await page.goto('/dashboard')
    await expect(page).toHaveURL(/\/login/)
  })
})

test.describe('Password dimenticata', () => {
  test('invia il link di recupero e mostra conferma', async ({ page }) => {
    await page.goto('/forgot-password')
    await page.fill('[name="email"]', 'recovery@example.com')
    await page.getByRole('button', { name: 'Send recovery link' }).click()
    await expect(page.getByRole('heading', { name: 'Email sent' })).toBeVisible()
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
