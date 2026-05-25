<template>
  <div class="flex flex-col items-center justify-center h-full px-8 text-center max-w-sm mx-auto">
    <SquarePen :size="40" class="mb-4 text-[var(--muted)] opacity-40 shrink-0" />
    <h3 class="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)] mb-2">
      Seleziona un prompt
    </h3>
    <p class="text-[14px] text-[var(--muted)] mb-8">
      Scegli un prompt dalla lista, oppure creane uno nuovo.
    </p>
    <button
      type="button"
      class="inline-flex items-center gap-2 px-5 py-3 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[14px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
      @click="editor.handleCreatePrompt()"
    >
      <Plus :size="18" />
      Crea prompt
    </button>
  </div>
</template>

<script setup lang="ts">
import { Plus, SquarePen } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor } = useDashboardContext()
</script>
