import { defineConfig } from 'vitest/config'

// Config dedicata ai test delle Security Rules: girano in ambiente Node
// contro gli emulatori Firestore/Storage (lanciati da `firebase emulators:exec`).
// Separata da vitest.config.ts (jsdom) per non richiedere l'emulatore nel run unit.
export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    include: ['test/rules/**/*.test.ts'],
    // i test condividono un singolo TestEnvironment: niente parallelismo tra file
    fileParallelism: false,
    testTimeout: 20000,
  },
})
