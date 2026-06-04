import type { Page } from '@playwright/test'

export const TEST_EMAIL = process.env.TEST_EMAIL ?? 'myprompt@demo.it'
export const TEST_PASSWORD = process.env.TEST_PASSWORD ?? 'Alessio.2002'

/**
 * Clicks through all driver.js tour steps if the overlay is present.
 * Step 4 (editor) has an async custom handler — waits for the progress text to change.
 */
export async function dismissTour(page: Page): Promise<void> {
  try {
    await page.locator('.driver-overlay').waitFor({ state: 'visible', timeout: 3000 })
  } catch {
    return
  }

  for (let i = 0; i < 8; i++) {
    const btn = page.locator('.driver-popover-next-btn')
    if (!(await btn.isVisible({ timeout: 2000 }).catch(() => false))) break

    const prevProgress = await page
      .locator('.driver-popover-progress-text')
      .textContent()
      .catch(() => '')

    await btn.click()

    // Wait for tour to advance (progress text changes) or overlay to disappear
    await page
      .waitForFunction(
        (prev) => {
          const overlay = document.querySelector('.driver-overlay')
          if (!overlay || (overlay as HTMLElement).style.display === 'none') return true
          const progress = document.querySelector('.driver-popover-progress-text')
          return progress?.textContent !== prev
        },
        prevProgress,
        { timeout: 8000 },
      )
      .catch(() => { })

    const overlayGone = await page
      .locator('.driver-overlay')
      .isHidden()
      .catch(() => true)
    if (overlayGone) break
  }
}

export async function loginAndSkipTour(page: Page): Promise<void> {
  await page.goto('/login')
  await page.fill('[name="email"]', TEST_EMAIL)
  await page.fill('[name="password"]', TEST_PASSWORD)
  await page.click('button[type="submit"]')
  await page.waitForURL(/\/dashboard/)
  await dismissTour(page)
}
