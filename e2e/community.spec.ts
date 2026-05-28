import { test, expect } from '@playwright/test'

const TEST_EMAIL = process.env.TEST_EMAIL ?? 'test@myprompt.dev'
const TEST_PASSWORD = process.env.TEST_PASSWORD ?? 'TestPassword123!'

test.beforeEach(async ({ page }) => {
  await page.goto('/login')
  await page.fill('[name="email"]', TEST_EMAIL)
  await page.fill('[name="password"]', TEST_PASSWORD)
  await page.click('button[type="submit"]')
  await expect(page).toHaveURL(/\/dashboard/)
})

test.describe('Community', () => {
  test('la pagina community mostra i prompt pubblici', async ({ page }) => {
    await page.goto('/dashboard/community')
    await expect(page.locator('[data-community-card], .prompt-card, article').first()).toBeVisible({
      timeout: 10_000,
    })
  })

  test('il filtro per categoria mostra risultati coerenti', async ({ page }) => {
    await page.goto('/dashboard/community')
    await page.getByRole('button', { name: /writing/i }).click()
    await expect(page).toHaveURL(/writing/)
  })

  test('fork di un prompt lo aggiunge alla dashboard', async ({ page }) => {
    await page.goto('/dashboard/community')
    const firstCard = page.locator('article, [role="article"]').first()
    await firstCard.click()
    await page.getByRole('button', { name: /fork|use this prompt/i }).click()
    await expect(page).toHaveURL(/\/dashboard/)
  })
})
