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

test.describe('Gestione prompt', () => {
  test('crea un nuovo prompt e appare nell\'editor', async ({ page }) => {
    await page.click('#tour-new-prompt')
    await expect(page.locator('[placeholder="Prompt title"]')).toBeVisible()
  })

  test('il titolo scritto nell\'editor si aggiorna in tempo reale', async ({ page }) => {
    await page.click('#tour-new-prompt')
    const titleInput = page.locator('[placeholder="Prompt title"]')
    await titleInput.fill('Il mio prompt di test')
    await expect(titleInput).toHaveValue('Il mio prompt di test')
  })

  test('aggiungere una variabile mostra il pannello variabili', async ({ page }) => {
    await page.click('#tour-new-prompt')
    const content = page.locator('textarea').first()
    await content.fill('Ciao {{nome}}, benvenuto in {{luogo}}')
    await expect(page.getByText('nome')).toBeVisible()
    await expect(page.getByText('luogo')).toBeVisible()
  })

  test('la ricerca filtra i prompt per titolo', async ({ page }) => {
    await page.locator('[placeholder="Search prompts..."]').fill('inesistente-xyz-123')
    await expect(page.getByText('No results')).toBeVisible()
  })
})
