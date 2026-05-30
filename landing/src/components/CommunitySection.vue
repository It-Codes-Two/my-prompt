<template>
  <section id="community" class="py-32 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4" style="color: var(--fg)">
          Discover what others have built
        </h2>
        <p class="text-lg max-w-xl mx-auto" style="color: var(--fg-secondary)">
          Thousands of prompts shared by the community — ready to use and customize.
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        <div
          v-for="prompt in samplePrompts"
          :key="prompt.title"
          class="p-5 rounded-xl border cursor-pointer transition-colors group"
          style="background: var(--surface); border-color: var(--border)"
          @mouseenter="e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'"
          @mouseleave="e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'"
        >
          <div class="flex items-start justify-between gap-2 mb-3">
            <span
              class="text-xs font-medium px-2 py-0.5 rounded-full"
              style="background: var(--accent-bg); color: var(--accent)"
            >{{ prompt.category }}</span>
            <span class="text-xs flex items-center gap-1" style="color: var(--muted)">
              <TrendingUp :size="12" />
              {{ prompt.uses }} uses
            </span>
          </div>
          <h3 class="text-sm font-semibold mb-2 leading-snug" style="color: var(--fg)">{{ prompt.title }}</h3>
          <p class="text-xs leading-relaxed line-clamp-2" style="color: var(--fg-secondary)">{{ prompt.preview }}</p>
        </div>
      </div>

      <div class="text-center">
        <a
          href="https://app.myprompt.app/community"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-base border transition-colors hover:border-white/30"
          style="border-color: var(--border); color: var(--fg-secondary)"
        >
          Browse all prompts
          <ArrowRight :size="18" />
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { TrendingUp, ArrowRight } from 'lucide-vue-next'

const samplePrompts = [
  {
    category: 'Writing',
    title: 'Professional email rewriter',
    preview: 'Rewrite the following email to sound more professional and concise while keeping the same message: {{email}}',
    uses: '2.4k',
  },
  {
    category: 'Code',
    title: 'Code review assistant',
    preview: 'Review this {{language}} code for bugs, performance issues, and best practices. Provide actionable suggestions: {{code}}',
    uses: '1.8k',
  },
  {
    category: 'Marketing',
    title: 'Product description generator',
    preview: 'Write 3 compelling product descriptions for {{product_name}} targeting {{target_audience}}. Tone: {{tone}}.',
    uses: '1.2k',
  },
  {
    category: 'Learning',
    title: 'Explain like I\'m 5',
    preview: 'Explain {{concept}} in the simplest possible way, using analogies and examples a 5-year-old would understand.',
    uses: '980',
  },
  {
    category: 'Code',
    title: 'SQL query builder',
    preview: 'Write an optimized SQL query to {{task}}. Database: {{db_type}}. Tables available: {{tables}}.',
    uses: '750',
  },
  {
    category: 'Writing',
    title: 'Meeting summary writer',
    preview: 'Turn these meeting notes into a structured summary with key decisions, action items, and owners: {{notes}}',
    uses: '620',
  },
]
</script>
