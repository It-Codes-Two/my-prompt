<template>
  <div class="flex-1 min-h-0 mb-4 flex flex-col">
    <span class="text-[12px] font-medium text-[var(--fg-secondary)] mb-2 shrink-0">Contenuto del prompt</span>

    <textarea
      v-model="editorContent"
      placeholder="Scrivi le istruzioni per l'AI. Usa {{nome_variabile}} dove il testo deve cambiare ogni volta."
      class="w-full flex-1 min-h-[120px] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] text-[15px] leading-[1.75] p-5 resize-none outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15 transition-all placeholder:text-[var(--muted)]"
    />

    <div v-if="showInsertVar" class="flex items-center gap-2 mt-2 shrink-0">
      <input
        v-model="newVarName"
        type="text"
        placeholder="nome_variabile"
        class="flex-1 px-2.5 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] outline-none focus:border-[var(--accent)] font-mono"
        @keydown.enter.prevent="editor.submitInsertVar()"
      />
      <button
        type="button"
        class="px-2.5 py-1.5 text-[12px] rounded-[var(--radius-sm)] bg-[var(--accent)] text-white font-medium cursor-pointer"
        @click="editor.submitInsertVar()"
      >
        Inserisci
      </button>
    </div>

    <div class="flex justify-end mt-2 shrink-0">
      <button
        type="button"
        class="inline-flex items-center gap-1 text-[12px] text-[var(--accent)] hover:opacity-80 cursor-pointer"
        @click="showInsertVar = !showInsertVar"
      >
        <Plus :size="13" />
        Aggiungi variabile
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor } = useDashboardContext()

const editorContent = editor.editorContent
const showInsertVar = editor.showInsertVar
const newVarName = editor.newVarName
</script>
