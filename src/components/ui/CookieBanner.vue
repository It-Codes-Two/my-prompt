<template>
  <Transition name="cookie-fade">
    <div
      v-if="!accepted"
      class="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 pointer-events-none"
      role="region"
      aria-label="Cookie notice"
    >
      <div
        class="pointer-events-auto mx-auto max-w-3xl flex flex-col sm:flex-row sm:items-center gap-4 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-5 py-4 shadow-lg"
      >
        <p class="flex-1 text-[13px] leading-relaxed text-[var(--muted)]">
          Usiamo solo cookie strettamente necessari al funzionamento del servizio.
          Nessun tracciamento.
          <RouterLink
            to="/privacy#cookie"
            class="text-[var(--accent)] hover:underline whitespace-nowrap"
          >
            Scopri di più
          </RouterLink>
        </p>
        <div class="shrink-0 sm:w-auto w-full">
          <BaseButton variant="primary" @click="accept">Ho capito</BaseButton>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useCookieConsent } from '@/composables/ui/useCookieConsent'

const { accepted, accept } = useCookieConsent()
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
