import { test, expect } from '@playwright/test'
import { loginAndSkipTour } from './helpers'

test.describe('Pubblica e rimuovi dalla community', () => {
  test('pubblica un prompt e poi lo rimuove dalla community', async ({ page }) => {
    await loginAndSkipTour(page)

    await page.click('#tour-new-prompt')
    await page.fill('[placeholder="Prompt title"]', 'E2E Publish Test')
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByRole('button', { name: 'Saved' })).toBeVisible()

    // Open publish modal
    await page.getByRole('button', { name: 'Publish' }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Publish to Community' })).toBeVisible()

    // Select a category
    await page.getByRole('dialog').getByRole('button', { name: 'Writing' }).click()

    // Add description
    await page.locator('textarea[placeholder*="What is this prompt for"]').fill('Test prompt for E2E.')

    // Confirm publish
    await page.getByRole('dialog').getByRole('button', { name: 'Publish' }).click()

    // Wait for "In Community" state (may take a moment for Firestore write)
    await expect(page.getByRole('button', { name: 'In Community' })).toBeVisible({ timeout: 15_000 })

    // Unpublish via dropdown
    await page.getByRole('button', { name: 'In Community' }).click()
    await expect(page.getByRole('button', { name: 'Remove from community' })).toBeVisible()
    await page.getByRole('button', { name: 'Remove from community' }).click()

    // Should return to Publish state
    await expect(page.getByRole('button', { name: 'Publish' })).toBeVisible({ timeout: 10_000 })
  })
})
