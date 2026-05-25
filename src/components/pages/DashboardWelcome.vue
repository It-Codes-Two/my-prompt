<template>
  <div class="flex flex-col items-center justify-center h-full px-8 text-center max-w-md mx-auto">
    <h2 class="text-[26px] font-semibold tracking-[-0.03em] leading-tight mb-2 text-[var(--fg)]">
      Ciao, {{ firstName }}
    </h2>
    <p class="text-[15px] text-[var(--muted)] mb-10">
      Crea il tuo primo prompt e inizia a costruire la libreria.
    </p>

    <button
      type="button"
      class="inline-flex items-center gap-2 px-6 py-3.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[15px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
      @click="editor.handleCreatePrompt()"
    >
      <Plus :size="20" />
      Crea il tuo primo prompt
    </button>
  </div>
</template>

<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

defineProps<{ firstName: string }>()

const { editor } = useDashboardContext()
</script>
