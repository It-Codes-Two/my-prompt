<template>
  <section
    class="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    @mousemove="onMouseMove"
    @mouseleave="resetMouse"
  >
    <!-- SVG grid — leggermente oversized, si trasla col mouse senza scoprire i bordi -->
    <svg
      class="absolute pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      :style="{
        width: '110%',
        height: '110%',
        left: '-5%',
        top: '-5%',
        transform: `translate(${tx}px, ${ty}px)`,
        transition: moving ? 'none' : 'transform 1.2s cubic-bezier(0.23, 1, 0.32, 1)',
      }"
    >
      <defs>
        <pattern id="grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <!-- solo due lati del quadrato → griglia pulita senza doppi tratti -->
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" stroke-width="0.7" />
        </pattern>
        <linearGradient id="gridFadeH" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stop-color="white" stop-opacity="0" />
          <stop offset="20%"  stop-color="white" stop-opacity="1" />
          <stop offset="80%"  stop-color="white" stop-opacity="1" />
          <stop offset="100%" stop-color="white" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="gridFadeV" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stop-color="white" stop-opacity="0" />
          <stop offset="25%"  stop-color="white" stop-opacity="1" />
          <stop offset="75%"  stop-color="white" stop-opacity="1" />
          <stop offset="100%" stop-color="white" stop-opacity="0" />
        </linearGradient>
        <filter id="compose">
          <feBlend in="SourceGraphic" />
        </filter>
        <radialGradient id="gridFade" cx="50%" cy="45%" r="60%" fx="50%" fy="45%">
          <stop offset="0%"   stop-color="white" stop-opacity="1" />
          <stop offset="70%"  stop-color="white" stop-opacity="0.9" />
          <stop offset="100%" stop-color="white" stop-opacity="0" />
        </radialGradient>
        <mask id="gridMask">
          <rect width="100%" height="100%" fill="url(#gridFade)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" mask="url(#gridMask)" opacity="0.28" />
    </svg>

    <!-- Glow statico centrale -->
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 rounded-full blur-[130px] opacity-[0.10] pointer-events-none"
      style="background: var(--accent)"
    />

    <!-- Content -->
    <div class="relative max-w-4xl mx-auto px-6 text-center">
      <div
        class="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border mb-8"
        style="border-color: var(--accent-bg); background: var(--accent-bg); color: var(--accent)"
      >
        <span class="w-1.5 h-1.5 rounded-full" style="background: var(--accent)" />
        Web app · Browser extension · Mobile coming soon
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
          href="https://app.myprompt.app/register"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-base transition-opacity hover:opacity-90"
          style="background: var(--accent)"
        >
          Get started free
          <ArrowRight :size="18" />
        </a>
        <a
          href="https://chromewebstore.google.com"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-base border transition-colors hover:border-white/30"
          style="border-color: var(--border); color: var(--fg-secondary)"
        >
          <Chrome :size="18" />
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
import { ref } from 'vue'
import { ArrowRight, Chrome, Check } from 'lucide-vue-next'
import { useTypewriter } from '../composables/useTypewriter'

const platforms = ['ChatGPT', 'Claude', 'Gemini', 'Perplexity']
const { displayed } = useTypewriter(
  ['organized.', 'always ready.', 'never lost.', 'at your fingertips.'],
  { typeMs: 55, deleteMs: 28, pauseMs: 2800 },
)

const tx = ref(0)
const ty = ref(0)
const moving = ref(false)
let moveTimer: ReturnType<typeof setTimeout> | undefined

function onMouseMove(e: MouseEvent) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const nx = (e.clientX - rect.left) / rect.width - 0.5   // -0.5 → 0.5
  const ny = (e.clientY - rect.top)  / rect.height - 0.5
  tx.value = nx * 24   // max ±12px effettivi (il 10% di margin assorbe il resto)
  ty.value = ny * 24
  moving.value = true
  clearTimeout(moveTimer)
  moveTimer = setTimeout(() => { moving.value = false }, 50)
}

function resetMouse() {
  moving.value = false
  tx.value = 0
  ty.value = 0
}
</script>
