<template>
  <section id="community" class="py-32 px-6">
    <div class="max-w-6xl mx-auto">

      <div class="text-center mb-16">
        <span
          class="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full mb-6"
          style="background: var(--accent-bg); color: var(--accent)"
        >
          <Users :size="12" />
          Community
        </span>
        <h2 class="text-3xl md:text-4xl font-bold mb-5 tracking-tight" style="color: var(--fg)">
          Discover prompts that already work.<br class="hidden md:block" /> Share yours with the world.
        </h2>
        <p class="text-lg max-w-xl mx-auto mb-6" style="color: var(--fg-secondary)">
          Not a separate forum — the community lives inside your library. Browse, fork, and save prompts directly into your private collection, then use them instantly via the extension.
        </p>
        <span
          class="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
          style="background: var(--surface); border: 1px solid var(--border); color: var(--fg-secondary)"
        >
          <TrendingUp :size="11" />
          1,000+ prompts shared by the community
        </span>
      </div>

      <!-- Differentiators -->
      <div class="grid md:grid-cols-3 gap-4 mb-16">
        <div
          v-for="point in points"
          :key="point.title"
          class="flex items-start gap-4 p-5 rounded-xl border"
          style="background: var(--surface); border-color: var(--border)"
        >
          <div
            class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style="background: var(--accent-bg)"
          >
            <component :is="point.icon" :size="16" style="color: var(--accent)" />
          </div>
          <div>
            <h3 class="text-sm font-semibold mb-1" style="color: var(--fg)">{{ point.title }}</h3>
            <p class="text-xs leading-relaxed" style="color: var(--fg-secondary)">{{ point.description }}</p>
          </div>
        </div>
      </div>

      <!-- Sample cards -->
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
          href="https://app.myprompt.dev/community"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-base text-white transition-opacity hover:opacity-90"
          style="background: var(--accent)"
        >
          Explore the community
          <ArrowRight :size="18" />
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { TrendingUp, ArrowRight, Users, GitFork, Lock, Share2 } from 'lucide-vue-next'

const points = [
  {
    icon: GitFork,
    title: 'Fork & make it yours',
    description: 'Found a prompt you like? Fork it, adjust the variables, and save your version to your private library — then use it directly from the extension.',
  },
  {
    icon: Share2,
    title: 'Publish and get credit',
    description: 'Share your best prompts with the community. See how many people use and save them — your work compounds over time.',
  },
  {
    icon: Lock,
    title: 'Private by default',
    description: 'Your library is only visible to you. Nothing goes public without your explicit decision — you stay in control.',
  },
]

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
    title: "Explain like I'm 5",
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
