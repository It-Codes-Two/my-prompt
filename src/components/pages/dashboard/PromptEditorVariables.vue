<template>
  <div v-if="variables.length" class="shrink-0 mb-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
    <div class="flex items-center gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg)]">
      <Braces :size="15" class="text-[var(--accent)] shrink-0" />
      <div>
        <div class="text-[13px] font-medium">Compila le variabili</div>
        <div class="text-[11px] text-[var(--muted)]">Inserisci i valori — verranno sostituiti quando copi il prompt</div>
      </div>
    </div>
    <div class="p-4 space-y-3">
      <div v-for="v in variables" :key="v" class="flex flex-col gap-1">
        <label class="text-[11px] font-mono text-[var(--accent)]">&#123;&#123;{{ v }}&#125;&#125;</label>
        <input
          :value="variableValues[v] ?? ''"
          type="text"
          :placeholder="`Valore per ${v}...`"
          class="w-full px-3 py-2 text-[14px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15"
          @input="editor.setVariableValue(v, ($event.target as HTMLInputElement).value)"
        />
      </div>
    </div>
    <div class="px-4 pb-4">
      <div class="text-[11px] font-medium text-[var(--muted)] uppercase tracking-wider mb-2">Anteprima compilata</div>
      <p class="text-[14px] leading-[1.7] text-[var(--fg-secondary)] whitespace-pre-wrap">{{ filledPreview || '—' }}</p>
    </div>
  </div>

  <div v-else class="shrink-0 mb-4 flex items-start gap-2 px-3 py-2.5 rounded-[var(--radius-sm)] bg-[var(--surface)] border border-[var(--border)]">
    <Braces :size="15" class="text-[var(--muted)] shrink-0 mt-0.5" />
    <p class="text-[12px] text-[var(--muted)] leading-relaxed">
      Aggiungi variabili come
      <span class="font-mono text-[11px] text-[var(--accent)]">&#123;&#123;cliente&#125;&#125;</span>
      nel testo per creare prompt riutilizzabili. Compila i valori prima di copiare.
    </p>
  </div>
</template>

<script setup lang="ts">
import { Braces } from '@lucide/vue'
import { useDashboardContext } from '@/composables/useDashboardContext'

const { editor } = useDashboardContext()

const variables = editor.editorVariables
const variableValues = editor.editorVariableValues
const filledPreview = editor.filledPreview
</script>
