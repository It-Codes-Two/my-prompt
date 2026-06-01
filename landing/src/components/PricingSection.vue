<template>
  <section id="pricing" class="py-32 px-6" style="background: oklch(9% 0.010 250)">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4" style="color: var(--fg)">
          Simple and transparent
        </h2>
        <p class="text-lg max-w-xl mx-auto" style="color: var(--fg-secondary)">
          Start for free. Upgrade to Pro when you're ready.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        <!-- Free card -->
        <div
          class="p-8 rounded-2xl border flex flex-col"
          style="background: oklch(11% 0.012 250); border-color: var(--border)"
        >
          <div class="mb-6">
            <div class="text-xs font-semibold uppercase tracking-widest mb-2" style="color: var(--fg-secondary)">Free</div>
            <div class="text-4xl font-bold" style="color: var(--fg)">
              €0
              <span class="text-base font-normal" style="color: var(--fg-secondary)">/month</span>
            </div>
          </div>

          <ul class="space-y-3 mb-8 flex-1">
            <li v-for="f in freeFeatures" :key="f" class="flex items-center gap-2.5 text-sm" style="color: var(--fg-secondary)">
              <Check :size="15" style="color: var(--fg-secondary); flex-shrink: 0" />
              {{ f }}
            </li>
          </ul>

          <a
            href="https://app.myprompt.app/register"
            class="w-full py-3 rounded-xl text-sm font-semibold text-center transition-colors border"
            style="color: var(--fg); border-color: var(--border)"
            onmouseover="this.style.background='oklch(14% 0.012 250)'"
            onmouseout="this.style.background='transparent'"
          >
            Get started for free
          </a>
        </div>

        <!-- Pro card -->
        <div
          class="p-8 rounded-2xl flex flex-col relative border-2"
          style="background: oklch(11% 0.012 250); border-color: var(--accent)"
        >
          <div
            class="absolute -top-3.5 left-6 text-xs font-semibold px-3 py-1 rounded-full text-white"
            style="background: var(--accent)"
          >
            Recommended
          </div>

          <div class="mb-6">
            <div class="flex items-center gap-2 mb-2">
              <Sparkles :size="14" style="color: var(--accent)" />
              <span class="text-xs font-semibold uppercase tracking-widest" style="color: var(--accent)">Pro</span>
            </div>
            <div class="text-4xl font-bold" style="color: var(--fg)">
              €4.99
              <span class="text-base font-normal" style="color: var(--fg-secondary)">/month</span>
            </div>
          </div>

          <ul class="space-y-3 mb-8 flex-1">
            <li v-for="f in proFeatures" :key="f" class="flex items-center gap-2.5 text-sm" style="color: var(--fg-secondary)">
              <Check :size="15" style="color: var(--accent); flex-shrink: 0" />
              {{ f }}
            </li>
          </ul>

          <a
            href="https://app.myprompt.app/settings?section=subscription"
            class="w-full py-3 rounded-xl text-sm font-semibold text-center text-white transition-opacity hover:opacity-90"
            style="background: var(--accent)"
          >
            Get Pro
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Check, Sparkles } from 'lucide-vue-next'

const freeFeatures = [
  'Up to 5 prompts',
  '1 folder',
  'Variable templates',
  'Browser extension',
  'Community hub',
]

const proFeatures = [
  'Unlimited prompts',
  'Unlimited folders',
  'Everything in Free',
  'Exclusive features coming soon',
  'Priority support',
]
</script>
