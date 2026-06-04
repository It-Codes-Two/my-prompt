<template>
  <section class="relative min-h-screen flex items-center justify-center pt-16">
    <!-- clip-path rivela il contenuto da sinistra verso destra in sincronia con l'assottigliamento del "/" -->
    <div class="hero-content relative max-w-4xl mx-auto px-6 text-center" :class="{ visible: introDone }">
      <div
        class="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border mb-8"
        style="border-color: var(--accent-bg); background: var(--accent-bg); color: var(--accent)"
      >
        <span class="w-1.5 h-1.5 rounded-full" style="background: var(--accent)" />
        The only prompt manager that lives inside your AI chats
      </div>

      <h1 class="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6" style="color: var(--fg)">
        Your AI prompts,<br />
        <span style="color: var(--accent)">
          {{ displayed
          }}<span
            class="inline-block w-0.75 rounded-sm align-middle ml-1 animate-pulse"
            style="background: var(--accent); height: 0.85em"
          />
        </span>
      </h1>

      <p class="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style="color: var(--fg-secondary)">
        Stop rewriting the same prompts. Save, organize, and reuse your best AI prompts
        across ChatGPT, Claude, Gemini, and Perplexity — with one click.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="https://app.myprompt.dev/register"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-base transition-opacity hover:opacity-90"
          style="background: var(--accent)"
        >
          Get started free
          <ArrowRight :size="18" />
        </a>
        <a
          :href="extensionUrl"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-base border transition-colors hover:border-white/30"
          style="border-color: var(--border); color: var(--fg-secondary)"
        >
          <component :is="isFirefox ? Globe : Chrome" :size="18" />
          Install extension
        </a>
      </div>

      <div class="mt-16 flex items-center justify-center gap-8 flex-wrap">
        <div
          v-for="platform in platforms"
          :key="platform"
          class="flex items-center gap-2 text-sm"
          style="color: var(--muted)"
        >
          <Check :size="14" style="color: var(--accent)" />
          {{ platform }}
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight, Chrome, Globe, Check } from 'lucide-vue-next'
import { useTypewriter } from '../composables/useTypewriter'
import { useBrowserExtension } from '../composables/useBrowserExtension'

defineProps<{ introDone: boolean }>()

const { extensionUrl, isFirefox } = useBrowserExtension()
const platforms = ['ChatGPT', 'Claude', 'Gemini', 'Perplexity']
const { displayed } = useTypewriter(
  ['organized.', 'always ready.', 'never lost.', 'at your fingertips.'],
  { typeMs: 55, deleteMs: 28, pauseMs: 2800 },
)
</script>

<style scoped>
/* Nascosto — si rivela dal centro verso l'alto e il basso, specchiando i pannelli */
.hero-content {
  clip-path: inset(50% 0 50% 0);
  transition: clip-path 680ms cubic-bezier(0.76, 0, 0.24, 1);
}

.hero-content.visible {
  clip-path: inset(0% 0 0% 0);
}
</style>
