<template>
  <div class="flex flex-wrap items-center gap-3">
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
    <div class="flex items-center flex-wrap gap-1.5">
      <span
        v-for="tag in editorTags"
        :key="tag"
        class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] text-[11px] font-medium"
      >
        {{ tag }}
        <button type="button" class="opacity-50 hover:opacity-100 leading-none cursor-pointer" @click="editor.removeTag(tag)">
          <X :size="12" />
        </button>
      </span>
      <input
        type="text"
        placeholder="Aggiungi tag"
        class="text-[12px] bg-transparent text-[var(--muted)] outline-none min-w-[80px] placeholder:text-[var(--muted)]"
        @keydown="editor.handleTagKeydown($event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Folder, X } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor, folders } = useDashboardContext()

const editorFolderId = editor.editorFolderId
const editorTags = editor.editorTags
const foldersList = computed(() => folders.folders.value ?? [])
</script>
