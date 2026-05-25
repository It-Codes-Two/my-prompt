<template>
  <div class="shrink-0 mb-5">
    <input
      v-model="editorTitle"
      type="text"
      placeholder="Titolo del prompt"
      class="w-full text-[26px] font-semibold tracking-[-0.02em] border-0 bg-transparent text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
    />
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
import { Folder } from '@lucide/vue'
import { useDashboardContext } from '@/composables/useDashboardContext'

const { editor, folders } = useDashboardContext()

const editorTitle = editor.editorTitle
const editorFolderId = editor.editorFolderId
const foldersList = computed(() => folders.folders.value ?? [])
</script>
