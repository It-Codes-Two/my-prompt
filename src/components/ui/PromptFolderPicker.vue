<template>
  <div class="py-1">
    <button
      type="button"
      :class="[
        'w-full flex items-center gap-2 px-3 py-2 text-[13px] text-left cursor-pointer transition-colors',
        currentFolderId === null
          ? 'text-[var(--accent)] bg-[var(--accent-bg)]'
          : 'text-[var(--fg)] hover:bg-[var(--hover)]',
      ]"
      @click="$emit('select', null)"
    >
      <FolderOutput :size="16" class="shrink-0 text-[var(--muted)]" />
      Senza cartella
    </button>
    <button
      v-for="folder in folders"
      :key="folder.id"
      type="button"
      :class="[
        'w-full flex items-center gap-2 px-3 py-2 text-[13px] text-left cursor-pointer transition-colors',
        currentFolderId === folder.id
          ? 'text-[var(--accent)] bg-[var(--accent-bg)]'
          : 'text-[var(--fg)] hover:bg-[var(--hover)]',
      ]"
      @click="$emit('select', folder.id)"
    >
      <Folder :size="16" class="shrink-0 text-[var(--muted)]" />
      <span class="truncate">{{ folder.name }}</span>
    </button>
    <p v-if="!folders.length" class="px-3 py-2 text-[12px] text-[var(--muted)]">
      Nessuna cartella — creane una dalla sidebar
    </p>
  </div>
</template>

<script setup lang="ts">
import { Folder, FolderOutput } from '@lucide/vue'
import type { Folder as FolderType } from '@/types'

defineProps<{
  folders: (FolderType & { id: string })[]
  currentFolderId: string | null
}>()

defineEmits<{ select: [folderId: string | null] }>()
</script>
