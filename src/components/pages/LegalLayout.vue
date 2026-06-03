<template>
  <PublicLayout>
    <article class="mx-auto w-full max-w-[760px] px-6 py-12 sm:py-16">
      <header class="mb-10 pb-8 border-b border-[var(--border)]">
        <h1 class="text-[32px] font-semibold tracking-[-0.03em] leading-tight mb-3">
          {{ title }}
        </h1>
        <p class="text-[13px] text-[var(--muted)]">
          Ultimo aggiornamento: {{ lastUpdated }}
        </p>
      </header>

      <div
        class="legal-prose flex flex-col gap-6 text-[15px] leading-relaxed text-[var(--fg)]"
      >
        <slot />
      </div>
    </article>
  </PublicLayout>
</template>

<script setup lang="ts">
import PublicLayout from '@/components/pages/PublicLayout.vue'

defineProps<{
  title: string
  lastUpdated: string
}>()
</script>

<style scoped>
.legal-prose :deep(h2) {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-top: 1rem;
}

.legal-prose :deep(h3) {
  font-size: 16px;
  font-weight: 600;
  margin-top: 0.5rem;
}

.legal-prose :deep(p),
.legal-prose :deep(li) {
  color: var(--muted);
}

.legal-prose :deep(ul) {
  list-style: disc;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.legal-prose :deep(a) {
  color: var(--accent);
  text-decoration: underline;
}
</style>
