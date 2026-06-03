<template>
  <section id="pricing" class="py-32 px-6" style="background: oklch(9% 0.010 250)">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4" style="color: var(--fg)">
          Simple and transparent
        </h2>
        <p class="text-lg max-w-xl mx-auto" style="color: var(--fg-secondary)">
          Start for free. Support the project if you find it useful.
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
            href="https://app.myprompt.dev/register"
            class="w-full py-3 rounded-xl text-sm font-semibold text-center transition-colors border"
            style="color: var(--fg); border-color: var(--border)"
            onmouseover="this.style.background='oklch(14% 0.012 250)'"
            onmouseout="this.style.background='transparent'"
          >
            Get started for free
          </a>
        </div>

        <!-- Donation card -->
        <div
          class="p-8 rounded-2xl flex flex-col relative border-2"
          style="background: oklch(11% 0.012 250); border-color: var(--accent)"
        >
          <div
            class="absolute -top-3.5 left-6 text-xs font-semibold px-3 py-1 rounded-full text-white"
            style="background: var(--accent)"
          >
            Support us
          </div>

          <div class="mb-6">
            <div class="flex items-center gap-2 mb-2">
              <Heart :size="14" style="color: var(--accent)" />
              <span class="text-xs font-semibold uppercase tracking-widest" style="color: var(--accent)">Donate</span>
            </div>
            <div class="text-4xl font-bold" style="color: var(--fg)">
              ☕
              <span class="text-base font-normal" style="color: var(--fg-secondary)">your choice</span>
            </div>
          </div>

          <ul class="space-y-3 mb-8 flex-1">
            <li v-for="f in donateFeatures" :key="f" class="flex items-center gap-2.5 text-sm" style="color: var(--fg-secondary)">
              <Check :size="15" style="color: var(--accent); flex-shrink: 0" />
              {{ f }}
            </li>
          </ul>

          <a
            href="https://paypal.me/PLACEHOLDER"
            target="_blank"
            rel="noopener"
            class="w-full py-3 rounded-xl text-sm font-semibold text-center transition-opacity"
            style="background: var(--accent); color: white"
          >
            Donate with PayPal
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Check, Heart } from 'lucide-vue-next'

const freeFeatures = [
  'Up to 5 prompts',
  '1 folder',
  'Variable templates',
  'Browser extension',
  'Community hub',
]

const donateFeatures = [
  'Keep the project alive',
  'Help us build new features',
  'Early access to Pro when available',
  'Our eternal gratitude',
]
</script>
