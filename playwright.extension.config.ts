import { defineConfig } from '@playwright/test'

try { process.loadEnvFile('.env.test.local') } catch { /* file opzionale */ }

export default defineConfig({
  testDir: './e2e/extension',
  fullyParallel: false,       // i test condividono il context con l'estensione caricata
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  // Semina l'utente di test nell'emulatore Auth prima dei test (come il web).
  globalSetup: './e2e/global-setup.ts',
  use: {
    headless: false,           // Chrome extensions non funzionano in headless
    trace: 'on-first-retry',
  },
  // Il popup è una chrome-extension://, non un server HTTP — ma l'estensione,
  // buildata in mode=test, autentica contro il Firebase Local Emulator Suite
  // (vedi extension/.env.test). Avviamo quindi gli emulatori, come per il web.
  webServer: [
    {
      command: 'npm run emulators',
      // Readiness sulla porta Auth (9099): è quella che serve al global-setup.
      port: 9099,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
})
