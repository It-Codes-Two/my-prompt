<template>
  <div class="shrink-0 mb-5">
    <div class="flex items-start justify-between gap-4">
      <input
        v-model="editorTitle"
        type="text"
        placeholder="Titolo del prompt"
        class="flex-1 min-w-0 text-[26px] font-semibold tracking-[-0.02em] border-0 bg-transparent text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
      />
      <div class="flex items-center gap-2 shrink-0 pt-1">
        <button
          type="button"
          :class="[
            'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-sm)] text-[13px] font-medium border transition-all duration-200 cursor-pointer',
            saveSuccess
              ? 'bg-[var(--success-bg)] text-[var(--success)] border-[var(--success)]/30'
              : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--border)] hover:bg-[var(--hover)]',
          ]"
          @click="editor.saveCurrentPrompt()"
        >
          <Check v-if="saveSuccess" :size="15" class="shrink-0" />
          <Save v-else :size="15" class="shrink-0" />
          {{ saveSuccess ? 'Salvato' : 'Salva' }}
        </button>
        <button
          type="button"
          :class="[
            'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-sm)] text-[13px] font-medium transition-all duration-200 cursor-pointer',
            copySuccess
              ? 'bg-[var(--success-bg)] text-[var(--success)] border border-[var(--success)]/30'
              : 'bg-[var(--accent)] text-white hover:opacity-90',
          ]"
          @click="editor.copyCurrentPrompt()"
        >
          <Check v-if="copySuccess" :size="15" class="shrink-0" />
          <Copy v-else :size="15" class="shrink-0" />
          {{ copySuccess ? 'Copiato' : 'Copia' }}
        </button>
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-3 mt-2">
      <label class="flex items-center gap-2 text-[13px] text-[var(--muted)]">
        <Folder :size="14" class="shrink-0" />
        <select
          :value="editorFolderId ?? ''"
          class="px-2 py-1 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] text-[13px] outline-none focus:border-[var(--accent)] cursor-pointer"
          @change="editorFolderId = ($event.target as HTMLSelectElement).value || null"
        >
          <option value="">Senza cartella</option>
          <option v-for="f in foldersList" :key="f.id" :value="f.id">{{ f.name }}</option>
        </select>
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Check, Copy, Folder, Save } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor, folders } = useDashboardContext()

const editorTitle = editor.editorTitle
const editorFolderId = editor.editorFolderId
const saveSuccess = editor.saveSuccess
const copySuccess = editor.copySuccess
const foldersList = computed(() => folders.folders.value ?? [])
</script>
