import { test, expect } from '@playwright/test'
import { loginAndSkipTour } from './helpers'

test.beforeEach(async ({ page }) => {
  await loginAndSkipTour(page)
})

test.describe('Editor — salva e copia', () => {
  test('salva il prompt e mostra "Saved"', async ({ page }) => {
    await page.click('#tour-new-prompt')
    await expect(page.locator('[placeholder="Prompt title"]')).toBeVisible()
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByRole('button', { name: 'Saved' })).toBeVisible()
  })

  test('copia il prompt e mostra "Copied"', async ({ page }) => {
    await page.click('#tour-new-prompt')
    await expect(page.locator('[placeholder="Prompt title"]')).toBeVisible()
    // Save first so selectedPrompt is guaranteed non-null before copying
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByRole('button', { name: 'Saved' })).toBeVisible()
    await page.getByRole('button', { name: 'Copy' }).click()
    await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible()
  })
})

test.describe('Editor — opzioni prompt', () => {
  test('aggiunge ai preferiti tramite menu opzioni', async ({ page }) => {
    await page.click('#tour-new-prompt')
    const titleInput = page.locator('[placeholder="Prompt title"]')
    await expect(titleInput).toBeVisible()

    const unique = `FavTest-${Date.now()}`
    await titleInput.fill(unique)
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByRole('button', { name: 'Saved' })).toBeVisible()

    const card = page.locator('[draggable="true"]').filter({ hasText: unique })
    await card.getByRole('button', { name: 'Prompt options' }).click({ force: true })
    await page.getByRole('button', { name: 'Add to favorites' }).click()

    // Switch to Favorites filter and verify the prompt appears there
    await page.getByRole('button', { name: 'Favorites' }).click()
    await expect(page.getByText(unique)).toBeVisible({ timeout: 10_000 })
  })

  test('elimina il prompt tramite menu opzioni', async ({ page }) => {
    await page.click('#tour-new-prompt')
    const titleInput = page.locator('[placeholder="Prompt title"]')
    await expect(titleInput).toBeVisible()

    const unique = `DelTest-${Date.now()}`
    await titleInput.fill(unique)
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByRole('button', { name: 'Saved' })).toBeVisible()

    // Scope to the specific card — parallel tests may create prompts and push ours off first position
    const card = page.locator('[draggable="true"]').filter({ hasText: unique })
    await card.getByRole('button', { name: 'Prompt options' }).click({ force: true })
    await page.getByRole('button', { name: 'Delete' }).click()

    await expect(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('dialog').getByRole('button', { name: 'Delete' }).click()
    await expect(page.getByRole('dialog')).toBeHidden()

    // After deletion the card should disappear from the list
    await expect(page.getByText(unique)).toBeHidden({ timeout: 15_000 })
  })
})
