<template>
  <div class="space-y-2.5">
    <div v-for="v in variables" :key="v" class="flex flex-col gap-1">
      <div class="flex items-center justify-between gap-2">
        <label class="text-[10px] font-mono text-[var(--accent)]">&#123;&#123;{{ v }}&#125;&#125;</label>
        <button
          type="button"
          class="inline-flex items-center gap-1 text-[10px] text-[var(--muted)] hover:text-[var(--danger)] transition-colors cursor-pointer shrink-0"
          @click="editor.removeVariable(v)"
        >
          <X :size="11" />
          Rimuovi
        </button>
      </div>
      <input
        :value="variableValues[v] ?? ''"
        type="text"
        :placeholder="`Valore per ${v}`"
        class="w-full px-2.5 py-1.5 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] outline-none focus:border-[var(--accent)]"
        @input="editor.setVariableValue(v, ($event.target as HTMLInputElement).value)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { X } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor } = useDashboardContext()

const variables = editor.editorVariables
const variableValues = editor.editorVariableValues
</script>
