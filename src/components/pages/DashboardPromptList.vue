<template>
  <div class="w-[320px] min-w-[320px] flex flex-col border-r border-[var(--border)] bg-[var(--surface)] overflow-hidden">
    <div class="px-4 py-3.5 border-b border-[var(--border)] shrink-0">
      <div class="flex items-center justify-between mb-0.5">
        <h2 class="text-sm font-semibold">{{ filterLabel }}</h2>
        <span class="text-[11px] text-[var(--muted)]">{{ count }} prompt</span>
      </div>
      <p class="text-[11px] text-[var(--muted)]">{{ filterDescription }}</p>
      <p v-if="count > 0" class="text-[10px] text-[var(--muted)] mt-1.5 opacity-80">
        Trascina un prompt sulle cartelle per spostarlo
      </p>
    </div>

    <div class="flex-1 overflow-y-auto p-2">
      <div
        v-if="count === 0 && isLibraryEmpty"
        class="flex flex-col items-center justify-center h-full text-center px-4 py-10 text-[var(--muted)]"
      >
        <ClipboardList :size="36" class="mb-3 opacity-40 shrink-0" />
        <p class="text-[13px] font-medium text-[var(--fg-secondary)] mb-1">Nessun prompt ancora</p>
        <p class="text-[12px] leading-relaxed">Crea il primo prompt per iniziare</p>
      </div>

      <div
        v-else-if="count === 0"
        class="flex flex-col items-center justify-center h-full text-center px-4 py-10 text-[var(--muted)]"
      >
        <ClipboardList :size="36" class="mb-3 opacity-40 shrink-0" />
        <p class="text-[13px]">Nessun prompt trovato</p>
      </div>

      <PromptCard
        v-for="p in prompts"
        :key="p.id"
        :prompt="p"
        :active="selectedId === p.id"
        :time-ago="timeAgo(p.updatedAt)"
        :folders="folders"
        :is-dragging="draggingPromptId === p.id"
        @click="$emit('select', p.id)"
        @move="folderId => $emit('move', p.id, folderId)"
        @drag-start="$emit('drag-start', $event)"
        @drag-end="$emit('drag-end')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ClipboardList } from '@lucide/vue'
import PromptCard from '@/components/pages/PromptCard.vue'
import type { Folder, Prompt } from '@/types'

defineProps<{
  prompts: (Prompt & { id: string })[]
  selectedId: string | null
  filterLabel: string
  filterDescription: string
  count: number
  isLibraryEmpty: boolean
  folders: (Folder & { id: string })[]
  draggingPromptId: string | null
  timeAgo: (ts: { toMillis?: () => number } | null) => string
}>()

defineEmits<{
  select: [id: string]
  move: [promptId: string, folderId: string | null]
  'drag-start': [promptId: string]
  'drag-end': []
}>()
</script>
