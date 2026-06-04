<template>
  <section id="extension" class="py-32 px-6">
    <div class="max-w-6xl mx-auto">

      <div class="text-center mb-16">
        <span
          class="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full mb-6"
          style="background: var(--accent-bg); color: var(--accent)"
        >
          <PuzzleIcon :size="12" />
          Browser Extension
        </span>
        <h2 class="text-3xl md:text-4xl font-bold mb-5 tracking-tight" style="color: var(--fg)">
          Your library, inside every AI chat
        </h2>
        <p class="text-lg max-w-xl mx-auto" style="color: var(--fg-secondary)">
          Other tools make you copy and paste. MyPrompt inserts any prompt directly into ChatGPT, Claude, Gemini, and Perplexity — without leaving the chat.
        </p>
      </div>

      <!-- Browser mockup — hidden on mobile -->
      <div
        class="max-w-4xl mx-auto rounded-2xl overflow-hidden border hidden md:block"
        style="border-color: var(--border); box-shadow: 0 32px 64px rgba(0,0,0,0.4)"
      >
        <!-- Browser chrome -->
        <div class="px-4 py-3 flex items-center gap-3 border-b" style="background: var(--surface); border-color: var(--border)">
          <div class="flex gap-1.5">
            <div class="w-2.5 h-2.5 rounded-full" style="background: #ff5f5780" />
            <div class="w-2.5 h-2.5 rounded-full" style="background: #febc2e80" />
            <div class="w-2.5 h-2.5 rounded-full" style="background: #28c84080" />
          </div>
          <div class="flex-1 flex justify-center">
            <div
              class="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs"
              style="background: var(--bg); color: var(--muted); min-width: 200px; justify-content: center"
            >
              <Lock :size="10" />
              chat.openai.com
            </div>
          </div>
        </div>

        <!-- Content -->
        <div class="flex" style="min-height: 320px; background: var(--bg)">

          <!-- Chat area -->
          <div class="flex-1 flex flex-col p-6 gap-4 min-w-0">
            <div class="flex gap-3">
              <div
                class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style="background: var(--surface)"
              >
                <span class="text-[9px] font-bold" style="color: var(--muted)">AI</span>
              </div>
              <p class="text-sm leading-relaxed" style="color: var(--fg-secondary)">How can I help you today?</p>
            </div>

            <div class="flex gap-3 flex-row-reverse">
              <div
                class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style="background: var(--accent-bg)"
              >
                <span class="text-[9px] font-bold" style="color: var(--accent)">U</span>
              </div>
              <div
                class="text-sm leading-relaxed px-3 py-2 rounded-xl max-w-xs"
                style="background: var(--accent-bg); color: var(--fg)"
              >
                Review this Python code for bugs and best practices:
                <span style="color: var(--accent)">{{code}}</span>
              </div>
            </div>

            <!-- Input bar -->
            <div
              class="mt-auto flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm"
              style="border-color: var(--border); color: var(--muted)"
            >
              <span class="flex-1">Message ChatGPT…</span>
              <ArrowRight :size="14" />
            </div>
          </div>

          <!-- MyPrompt extension panel -->
          <div class="w-52 border-l flex flex-col shrink-0" style="border-color: var(--border); background: var(--surface)">
            <!-- Header -->
            <div class="px-3 py-2.5 border-b flex items-center gap-2 shrink-0" style="border-color: var(--border)">
              <div class="w-4 h-4 rounded" style="background: var(--accent)" />
              <span class="text-xs font-semibold" style="color: var(--fg)">MyPrompt</span>
            </div>

            <!-- Search bar -->
            <div class="px-2 py-2 border-b" style="border-color: var(--border)">
              <div
                class="flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px]"
                style="background: var(--bg); color: var(--muted)"
              >
                <Search :size="10" />
                Search prompts…
              </div>
            </div>

            <!-- Prompt list -->
            <div class="flex-1 p-1.5">
              <div
                v-for="item in mockPrompts"
                :key="item.label"
                class="px-2 py-1.5 rounded-lg text-[11px] mb-0.5 flex items-center gap-1.5 cursor-pointer"
                :style="{
                  background: item.active ? 'var(--accent-bg)' : 'transparent',
                  color: item.active ? 'var(--accent)' : 'var(--fg-secondary)',
                  fontWeight: item.active ? '600' : '400',
                }"
              >
                <component :is="item.icon" :size="11" class="shrink-0" />
                {{ item.label }}
              </div>
            </div>

            <!-- Insert button -->
            <div class="p-2 border-t shrink-0" style="border-color: var(--border)">
              <div
                class="w-full py-1.5 rounded-lg text-xs font-semibold text-white text-center"
                style="background: var(--accent)"
              >
                Insert prompt ↵
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- How it works -->
      <div class="text-center mt-20 mb-10">
        <p class="text-xs font-semibold uppercase tracking-widest" style="color: var(--muted)">How it works</p>
      </div>

      <div class="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-0">
        <template v-for="(step, i) in steps" :key="step.number">
          <div class="text-center md:flex-1 px-2">
            <div
              class="inline-flex items-center justify-center w-10 h-10 rounded-2xl mb-4"
              style="background: var(--accent-bg)"
            >
              <component :is="step.icon" :size="18" style="color: var(--accent)" />
            </div>
            <p class="text-xs font-semibold uppercase tracking-wider mb-2" style="color: var(--accent)">Step {{ step.number }}</p>
            <h3 class="text-base font-semibold mb-2" style="color: var(--fg)">{{ step.title }}</h3>
            <p class="text-sm leading-relaxed" style="color: var(--fg-secondary)">{{ step.description }}</p>
          </div>
          <div v-if="i < steps.length - 1" class="hidden md:flex items-center justify-center shrink-0 px-1" style="color: var(--muted)">
            <ChevronRight :size="20" />
          </div>
        </template>
      </div>

      <!-- CTA -->
      <div class="text-center mt-14">
        <a
          :href="extensionUrl"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-base transition-opacity hover:opacity-90"
          style="background: var(--accent)"
        >
          <component :is="isFirefox ? Globe : Chrome" :size="18" />
          Install for {{ browserName }} — it's free
        </a>
        <p class="mt-4 text-sm" style="color: var(--muted)">
          Works on ChatGPT · Claude · Gemini · Perplexity
        </p>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { Lock, Search, ArrowRight, ChevronRight, Download, BookOpen, Zap, Chrome, Globe, Mail, Code2, PenLine, FileText, PuzzleIcon } from 'lucide-vue-next'
import { useBrowserExtension } from '../composables/useBrowserExtension'

const { extensionUrl, browserName, isFirefox } = useBrowserExtension()

const mockPrompts = [
  { label: 'Email rewriter', icon: Mail, active: false },
  { label: 'Code reviewer', icon: Code2, active: true },
  { label: 'Blog post draft', icon: PenLine, active: false },
  { label: 'SQL query builder', icon: FileText, active: false },
]

const steps = [
  {
    number: 1,
    icon: Download,
    title: 'Install once',
    description: 'Add MyPrompt to Chrome in one click — no restart needed. It activates automatically as a side panel on ChatGPT, Claude, Gemini, and Perplexity.',
  },
  {
    number: 2,
    icon: BookOpen,
    title: 'Open your library',
    description: 'Click the MyPrompt icon in any AI chat. Search your prompts by name — your entire library appears instantly in the side panel.',
  },
  {
    number: 3,
    icon: Zap,
    title: 'Insert with one click',
    description: 'Select a prompt and it fills the chat input instantly. Variables like {{topic}} become editable fields — no copy-pasting, no tab switching.',
  },
]
</script>
