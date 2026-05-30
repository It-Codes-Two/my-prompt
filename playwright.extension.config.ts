import { defineConfig } from '@playwright/test'

try { process.loadEnvFile('.env.test.local') } catch { /* file opzionale */ }

export default defineConfig({
  testDir: './e2e/extension',
  fullyParallel: false,       // i test condividono il context con l'estensione caricata
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    headless: false,           // Chrome extensions non funzionano in headless
    trace: 'on-first-retry',
  },
  // Nessun webServer: il popup è una chrome-extension://, non un server HTTP
})
