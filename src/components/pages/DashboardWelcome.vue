<template>
  <div class="flex flex-col items-center justify-center h-full px-8 xl:px-12 text-center max-w-lg mx-auto">
    <h2 class="text-[28px] xl:text-[32px] font-semibold tracking-[-0.03em] leading-tight mb-3 text-[var(--fg)]">
      Bentornato, {{ firstName }}
    </h2>
    <p class="text-[15px] text-[var(--muted)] leading-relaxed mb-10">
      MyPrompt è la tua libreria di prompt per l'AI.
      Salva, organizza e riusa le istruzioni che usi ogni giorno.
    </p>

    <div class="w-full flex flex-col gap-3 mb-10 text-left">
      <div
        v-for="step in steps"
        :key="step.title"
        class="flex items-start gap-4 p-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]"
      >
        <div class="w-9 h-9 rounded-[var(--radius-sm)] bg-[var(--accent-bg)] grid place-items-center shrink-0">
          <component :is="step.icon" :size="18" class="text-[var(--accent)]" />
        </div>
        <div>
          <div class="text-[14px] font-medium mb-0.5">{{ step.title }}</div>
          <div class="text-[13px] text-[var(--muted)] leading-relaxed">{{ step.description }}</div>
        </div>
      </div>
    </div>

    <button
      type="button"
      class="inline-flex items-center gap-2 px-5 py-3 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[14px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
      @click="$emit('create')"
    >
      <Plus :size="18" />
      Crea il tuo primo prompt
    </button>
  </div>
</template>

<script setup lang="ts">
import { Braces, Copy, Plus } from '@lucide/vue'
import type { LucideIcon } from '@lucide/vue'

defineProps<{ firstName: string }>()

defineEmits<{ create: [] }>()

const steps: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Plus,
    title: 'Crea un prompt',
    description: 'Scrivi istruzioni riutilizzabili per ChatGPT, Claude, Gemini e altri.',
  },
  {
    icon: Braces,
    title: 'Aggiungi variabili',
    description: 'Usa {{nome}} per adattare lo stesso prompt a situazioni diverse.',
  },
  {
    icon: Copy,
    title: 'Copia e usa',
    description: 'Un click per incollare il prompt nel tuo strumento AI preferito.',
  },
]
</script>
