import { test as base, chromium, expect } from '@playwright/test'
import type { BrowserContext, Page } from '@playwright/test'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const EXTENSION_DIST = path.join(__dirname, '../../extension/dist')

export const TEST_EMAIL = process.env.TEST_EMAIL ?? 'myprompt@demo.it'
export const TEST_PASSWORD = process.env.TEST_PASSWORD ?? 'Alessio.2002'

// Base test fixture that launches Chrome with the extension loaded
export const test = base.extend<{ context: BrowserContext; extensionId: string; popup: Page }>({
  // Persistent context with extension — extensions require headful mode
  context: async ({ }, use) => {
    const context = await chromium.launchPersistentContext('', {
      headless: false,
      args: [
        `--disable-extensions-except=${EXTENSION_DIST}`,
        `--load-extension=${EXTENSION_DIST}`,
      ],
    })
    await use(context)
    await context.close()
  },

  // Resolve extension ID from the background service worker URL
  extensionId: async ({ context }, use) => {
    let [sw] = context.serviceWorkers()
    if (!sw) sw = await context.waitForEvent('serviceworker')
    const id = sw.url().split('/')[2]
    await use(id)
  },

  // Opens the popup page directly (equivalent to clicking the toolbar icon)
  popup: async ({ context, extensionId }, use) => {
    const page = await context.newPage()
    await page.goto(`chrome-extension://${extensionId}/src/popup/popup.html`)
    await use(page)
  },
})

export { expect }

// Log in through the popup UI and wait for HomeView
export async function loginInPopup(popup: Page): Promise<void> {
  // Wait for Firebase auth init (App.vue shows "Loading..." during IndexedDB resolution)
  await popup.waitForSelector('input[type="email"]', { timeout: 15000 })
  await popup.fill('input[type="email"]', TEST_EMAIL)
  await popup.fill('input[type="password"]', TEST_PASSWORD)
  await popup.click('button[type="submit"]')
  await expect(popup.getByText('Browse prompts')).toBeVisible({ timeout: 10000 })
}
