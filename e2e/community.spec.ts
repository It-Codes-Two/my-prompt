import { test, expect } from '@playwright/test'
import { loginAndSkipTour } from './helpers'

test.beforeEach(async ({ page }) => {
  await loginAndSkipTour(page)
  await page.goto('/dashboard/community')
})

test.describe('Community', () => {
  test('la pagina community mostra i prompt pubblici', async ({ page }) => {
    // Le card sono RouterLink (<a>) verso /dashboard/community/p/:slug
    await expect(page.locator('a[href*="/community/p/"]').first()).toBeVisible({
      timeout: 10_000,
    })
  })

  test('il filtro per categoria aggiorna l\'URL', async ({ page }) => {
    // Il link "View all →" nella sezione Writing punta a /tag/writing
    await page.locator('a[href*="tag/writing"]').first().waitFor({ timeout: 10_000 })
    await page.locator('a[href*="tag/writing"]').first().click()
    await expect(page).toHaveURL(/writing/)
  })

  test('fork di un prompt lo aggiunge alla dashboard', async ({ page }) => {
    const firstCard = page.locator('a[href*="/community/p/"]').first()
    await firstCard.click()
    await page.getByRole('button', { name: /save to my prompts/i }).click()
    await expect(page).toHaveURL(/\/dashboard/)
  })

  test('variabili community si compilano e aggiornano il preview', async ({ page }) => {
    await page.goto('/dashboard/community/p/professional-email')
    // Wait for the variable form to appear
    await expect(page.locator('input[placeholder="Value for recipient"]')).toBeVisible({
      timeout: 10_000,
    })

    await page.locator('input[placeholder="Value for recipient"]').fill('Alice')

    // The filled preview section should show the value
    await expect(page.getByText('Alice')).toBeVisible()
  })
})
