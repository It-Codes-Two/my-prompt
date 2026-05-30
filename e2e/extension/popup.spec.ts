import { test, expect, loginInPopup } from './helpers'

test.describe('Popup — autenticazione', () => {
  test('mostra LoginView se non autenticato', async ({ popup }) => {
    await expect(popup.locator('input[type="email"]')).toBeVisible({ timeout: 15000 })
    await expect(popup.locator('input[type="password"]')).toBeVisible()
  })

  test('login con credenziali corrette porta a HomeView', async ({ popup }) => {
    await loginInPopup(popup)
    await expect(popup.getByText('Browse prompts')).toBeVisible()
  })
})

test.describe('Popup — navigazione browse', () => {
  test.beforeEach(async ({ popup }) => {
    await loginInPopup(popup)
  })

  test('click "Browse prompts" mostra BrowseFoldersView', async ({ popup }) => {
    await popup.getByText('Browse prompts').click()
    // BrowseFoldersView mostra un header con back button
    await expect(popup.locator('button').filter({ hasText: '' }).first()).toBeVisible()
  })

  test('back button torna a HomeView', async ({ popup }) => {
    await popup.getByText('Browse prompts').click()
    await popup.locator('button').first().click()
    await expect(popup.getByText('Browse prompts')).toBeVisible()
  })
})
