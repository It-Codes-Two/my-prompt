<template>
  <div class="flex flex-col items-center justify-center h-full px-8 text-center max-w-md mx-auto">
    <SquarePen :size="44" class="mb-5 text-[var(--muted)] opacity-40 shrink-0" />
    <h3 class="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)] mb-2">
      Seleziona un prompt
    </h3>
    <p class="text-[14px] text-[var(--muted)] leading-relaxed mb-8">
      Scegli un prompt dalla lista a sinistra per visualizzarlo e modificarlo.
    </p>

    <div class="w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 text-left">
      <div class="text-[11px] font-medium text-[var(--muted)] uppercase tracking-wider mb-3">Esempio</div>
      <p class="text-[14px] leading-[1.7] text-[var(--fg-secondary)]">
        Analizza
        <span class="font-mono text-[13px] text-[var(--accent)]">{{ varDocumento }}</span>
        e riassumi i punti chiave in massimo
        <span class="font-mono text-[13px] text-[var(--accent)]">{{ varNumParole }}</span>
        parole.
      </p>
    </div>

    <p class="text-[13px] text-[var(--muted)] mt-8">
      Oppure creane uno nuovo con
      <span class="text-[var(--fg-secondary)] font-medium">Nuovo Prompt</span>
    </p>
  </div>
</template>

<script setup lang="ts">
import { SquarePen } from '@lucide/vue'

const varDocumento = '{{documento}}'
const varNumParole = '{{num_parole}}'
</script>
