<template>
  <div class="shrink-0 space-y-3">
    <div class="flex flex-wrap gap-2">
      <button
        type="button"
        class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
        @click="editor.copyCurrentPrompt()"
      >
        <Copy :size="15" />
        Copia prompt compilato
      </button>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--surface)] text-[var(--fg)] text-[13px] font-medium border border-[var(--border)] hover:bg-[var(--hover)] transition-colors cursor-pointer"
        @click="editor.saveCurrentPrompt()"
      >
        <Save :size="15" />
        Salva
      </button>
    </div>
    <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
      <button type="button" class="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--fg)] transition-colors cursor-pointer" @click="editor.duplicateCurrentPrompt()">
        <Files :size="14" />
        Duplica
      </button>
      <button
        type="button"
        :class="[
          'inline-flex items-center gap-1 transition-colors cursor-pointer',
          isFavorite ? 'text-[var(--accent)]' : 'text-[var(--muted)] hover:text-[var(--fg)]',
        ]"
        @click="editor.toggleFavorite()"
      >
        <Star :size="14" :fill="isFavorite ? 'currentColor' : 'none'" />
        {{ isFavorite ? 'Preferito' : 'Aggiungi ai preferiti' }}
      </button>
      <button type="button" class="inline-flex items-center gap-1 text-[var(--danger)] hover:opacity-80 transition-opacity cursor-pointer" @click="editor.deleteCurrentPrompt()">
        <Trash2 :size="14" />
        Elimina
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Copy, Files, Save, Star, Trash2 } from '@lucide/vue'
import { useDashboardContext } from '@/composables/useDashboardContext'

const { editor, selection } = useDashboardContext()

const isFavorite = computed(() => selection.selectedPrompt.value?.isFavorite ?? false)
</script>
