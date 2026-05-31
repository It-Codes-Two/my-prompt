import { defineConfig, devices } from '@playwright/test'

// Carica le credenziali di test da .env.test.local (ignorato da git)
try {
  process.loadEnvFile('.env.test.local')
} catch {
  // file non presente, le variabili vanno passate manualmente
}

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  // Semina l'utente di test nell'emulatore Auth prima dei test.
  globalSetup: './e2e/global-setup.ts',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    permissions: ['clipboard-read', 'clipboard-write'],
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // Gli e2e girano contro gli emulatori (come `npm run dev`), NON contro produzione.
  webServer: [
    {
      command: 'npm run emulators',
      port: 8080, // Firestore emulator: pronto = porta in ascolto
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      command: 'npm run dev',
      url: 'http://localhost:5173',
      reuseExistingServer: !process.env.CI,
    },
  ],
})
