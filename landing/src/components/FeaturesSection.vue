<template>
  <section id="features" class="py-32 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4" style="color: var(--fg)">
          Everything you need to master AI prompts
        </h2>
        <p class="text-lg max-w-xl mx-auto" style="color: var(--fg-secondary)">
          From personal library to community discovery — one place for all your prompts.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="p-6 rounded-2xl border"
          style="background: var(--surface); border-color: var(--border)"
        >
          <div
            class="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
            style="background: var(--accent-bg)"
          >
            <component :is="feature.icon" :size="20" style="color: var(--accent)" />
          </div>
          <h3 class="text-base font-semibold mb-2" style="color: var(--fg)">{{ feature.title }}</h3>
          <p class="text-sm leading-relaxed" style="color: var(--fg-secondary)">{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { FolderOpen, Braces, Users, Zap } from 'lucide-vue-next'

const features = [
  {
    icon: FolderOpen,
    title: 'Personal library',
    description: 'Save every prompt in organized folders. Pin your favorites, mark them, and find them instantly with search and tags.',
  },
  {
    icon: Braces,
    title: 'Smart templates',
    description: 'Add variables like {{topic}} or {{tone}} to your prompts. Fill them in with one click — no more copy-paste editing.',
  },
  {
    icon: Users,
    title: 'Community hub',
    description: 'Browse thousands of prompts shared by the community. Filter by category, sort by trending, and save what you love.',
  },
  {
    icon: Zap,
    title: 'Works everywhere',
    description: 'The browser extension puts your library inside ChatGPT, Claude, Gemini, and Perplexity. One click to insert any prompt.',
  },
]
</script>
