import { test, expect } from '@playwright/test'
import { loginAndSkipTour } from './helpers'

test.beforeEach(async ({ page }) => {
  await loginAndSkipTour(page)
})

test.describe('Gestione prompt', () => {
  test('crea un nuovo prompt e apre l\'editor', async ({ page }) => {
    await page.click('#tour-new-prompt')
    await expect(page.locator('[placeholder="Prompt title"]')).toBeVisible()
  })

  test('il titolo scritto nell\'editor si aggiorna', async ({ page }) => {
    await page.click('#tour-new-prompt')
    const titleInput = page.locator('[placeholder="Prompt title"]')
    await titleInput.fill('Il mio prompt di test')
    await expect(titleInput).toHaveValue('Il mio prompt di test')
  })

  test('aggiungere una variabile mostra il pannello variabili', async ({ page }) => {
    await page.click('#tour-new-prompt')
    const content = page.locator('[placeholder*="Write instructions"]')
    await content.fill('Ciao {{nome}}, benvenuto in {{luogo}}')
    await expect(page.getByText('{{nome}}', { exact: true })).toBeVisible()
    await expect(page.getByText('{{luogo}}', { exact: true })).toBeVisible()
  })

  test('la ricerca filtra i prompt per titolo', async ({ page }) => {
    await page.locator('[placeholder="Search prompts..."]').fill('inesistente-xyz-123')
    await expect(page.getByText('No results')).toBeVisible()
  })
})
