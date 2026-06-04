<template>
  <section id="products" class="py-32 px-6" style="background: var(--surface)">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4" style="color: var(--fg)">
          One ecosystem, every device
        </h2>
        <p class="text-lg max-w-xl mx-auto" style="color: var(--fg-secondary)">
          Your prompts are always with you — in the browser, on the web, and soon on mobile.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <div
          v-for="product in products"
          :key="product.name"
          class="relative p-6 rounded-2xl border flex flex-col"
          :style="{
            background: product.comingSoon ? 'transparent' : 'var(--bg)',
            borderColor: product.comingSoon ? 'var(--border)' : 'var(--accent)',
            opacity: product.comingSoon ? '0.5' : '1',
          }"
        >
          <div v-if="!product.comingSoon && product.badge"
            class="absolute -top-3 left-6 text-xs font-semibold px-3 py-1 rounded-full text-white"
            style="background: var(--accent)"
          >
            {{ product.badge }}
          </div>

          <div
            class="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
            :style="{ background: product.comingSoon ? 'var(--surface-2)' : 'var(--accent-bg)' }"
          >
            <component :is="product.icon" :size="24" :style="{ color: product.comingSoon ? 'var(--muted)' : 'var(--accent)' }" />
          </div>

          <h3 class="text-lg font-semibold mb-2" style="color: var(--fg)">{{ product.name }}</h3>
          <p class="text-sm leading-relaxed mb-6 flex-1" style="color: var(--fg-secondary)">{{ product.description }}</p>

          <a
            v-if="!product.comingSoon"
            :href="product.href"
            :target="product.external ? '_blank' : undefined"
            :rel="product.external ? 'noopener' : undefined"
            class="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80"
            style="color: var(--accent)"
          >
            {{ product.cta }}
            <ArrowRight :size="15" />
          </a>
          <span v-else class="text-sm font-medium" style="color: var(--muted)">Coming soon</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Monitor, PuzzleIcon, Smartphone, ArrowRight } from 'lucide-vue-next'
import { useBrowserExtension } from '../composables/useBrowserExtension'

const { extensionUrl, browserName } = useBrowserExtension()

const products = computed(() => [
  {
    icon: PuzzleIcon,
    name: 'Browser Extension',
    description: 'Access your entire library inside ChatGPT, Claude, Gemini, and Perplexity. Select a prompt and it fills the chat input instantly — no copy-pasting.',
    badge: 'Our differentiator',
    cta: `Install for ${browserName}`,
    href: extensionUrl,
    external: true,
    comingSoon: false,
  },
  {
    icon: Monitor,
    name: 'Web App',
    description: 'Full prompt management from your browser. Create folders, write templates, browse the community, and publish your own prompts.',
    badge: 'Available now',
    cta: 'Open web app',
    href: 'https://app.myprompt.dev',
    external: false,
    comingSoon: false,
  },
  {
    icon: Smartphone,
    name: 'Mobile App',
    description: 'Your prompts on the go. Capture ideas, manage your library, and use templates from iOS and Android.',
    badge: null,
    cta: null,
    href: null,
    external: false,
    comingSoon: true,
  },
])
</script>
