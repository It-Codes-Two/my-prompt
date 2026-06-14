import { defineConfig, devices } from '@playwright/test'

// Carica le credenziali di test da .env.test.local (ignorato da git)
try {
  process.loadEnvFile('.env.test.local')
} catch {
  // file non presente, le variabili vanno passate manualmente
}

export default defineConfig({
  testDir: './e2e',
  // I test dell'estensione girano SOLO via `npm run test:e2e:extension`
  // (playwright.extension.config.ts): richiedono Chrome headful con l'estensione
  // caricata e una build in mode=test che punta agli emulatori. Eseguirli con
  // questo config (web app) userebbe la dist di produzione → login fallito.
  testIgnore: '**/extension/**',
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
      // Readiness sulla porta Auth (9099): è quella che serve al global-setup
      // per seminare l'utente. Agganciarla a 8080 (Firestore) rendeva possibile
      // che un emulatore Firestore "zombie" residuo facesse credere a Playwright
      // (reuseExistingServer) che la suite fosse già su, lasciando Auth spento.
      port: 9099,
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
