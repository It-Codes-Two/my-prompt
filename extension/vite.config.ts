import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import webExtension from 'vite-plugin-web-extension'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(({ mode }) => ({
  plugins: [
    vue(),
    tailwindcss(),
    webExtension({
      browser: process.env.BROWSER ?? 'chrome',
      disableAutoLaunch: true,
      skipManifestValidation: true,
      transformManifest(manifest) {
        // Il campo `key` fissa l'ID solo per il dev locale (unpacked). Gli store lo
        // rifiutano: STORE=1 (build per il pacchetto) lo rimuove.
        if (process.env.STORE === '1') {
          delete manifest.key
        }
        if (manifest.permissions) {
          manifest.permissions = manifest.permissions.filter(p => p !== 'scripting')
        }
        if (process.env.BROWSER === 'firefox' && manifest.background?.service_worker) {
          manifest.background = { scripts: [manifest.background.service_worker] }
        }
        manifest.content_security_policy = {
          extension_pages:
            mode === 'development'
              ? "script-src 'self' http://localhost:5173; object-src 'self'"
              : "script-src 'self'; object-src 'self'",
        }
        return manifest
      },
    }),
  ],
  server: {
    port: 5173,
    strictPort: true,
  },
  resolve: {
    alias: {
      '@shared': fileURLToPath(new URL('../shared', import.meta.url)),
      '@ext': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    minify: false,
  },
}))
