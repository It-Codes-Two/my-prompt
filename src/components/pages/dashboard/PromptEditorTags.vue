<template>
  <div class="flex items-center flex-wrap gap-1.5 mb-4 shrink-0">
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
</template>

<script setup lang="ts">
import { X } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor } = useDashboardContext()
const editorTags = editor.editorTags
</script>
