<template>
  <Transition name="cookie-fade">
    <div
      v-if="!accepted"
      class="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 pointer-events-none"
      role="region"
      aria-label="Cookie notice"
    >
      <div
        class="pointer-events-auto mx-auto max-w-3xl flex flex-col sm:flex-row sm:items-center gap-4 rounded-md border px-5 py-4 shadow-lg"
        style="background-color: var(--surface); border-color: var(--border)"
      >
        <p class="flex-1 text-[13px] leading-relaxed" style="color: var(--muted)">
          Usiamo solo cookie strettamente necessari al funzionamento del servizio.
          Nessun tracciamento.
          <a
            href="https://app.myprompt.dev/privacy#cookie"
            class="hover:underline whitespace-nowrap"
            style="color: var(--accent)"
          >
            Scopri di più
          </a>
        </p>
        <button
          type="button"
          class="shrink-0 rounded-md border px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          style="background-color: var(--accent); border-color: var(--accent)"
          @click="accept"
        >
          Ho capito
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const STORAGE_KEY = 'mp-cookie-consent'

function readConsent(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'accepted'
  } catch {
    return false
  }
}

const accepted = ref(readConsent())

function accept() {
  accepted.value = true
  try {
    localStorage.setItem(STORAGE_KEY, 'accepted')
  } catch {
    /* localStorage non disponibile: no-op */
  }
}
</script>

<style scoped>
.cookie-fade-enter-active,
.cookie-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.cookie-fade-enter-from,
.cookie-fade-leave-to {
  opacity: 0;
  transform: translateY(0.5rem);
}
</style>
