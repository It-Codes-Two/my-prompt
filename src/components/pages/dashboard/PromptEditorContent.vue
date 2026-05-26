<template>
  <textarea
    v-model="editorContent"
    placeholder="Scrivi le istruzioni per l'AI. Usa {{nome_variabile}} dove il testo deve cambiare ogni volta."
    class="w-full flex-1 min-h-0 p-4 text-[14px] leading-[1.7] border-0 bg-transparent text-[var(--fg)] resize-none outline-none placeholder:text-[var(--muted)]"
  />

  <div class="shrink-0 border-t border-[var(--border)] px-4 py-2.5 bg-[var(--bg)]">
    <div v-if="showInsertVar" class="flex items-center gap-2 mb-2">
      <input
        v-model="newVarName"
        type="text"
        placeholder="nome_variabile"
        class="flex-1 px-2.5 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] outline-none focus:border-[var(--accent)] font-mono"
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
    <button
      type="button"
      class="inline-flex items-center gap-1 text-[12px] text-[var(--accent)] hover:opacity-80 cursor-pointer"
      @click="showInsertVar = !showInsertVar"
    >
      <Plus :size="13" />
      Aggiungi variabile
    </button>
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
