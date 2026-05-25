<template>
  <div
    :class="[
      'p-3 rounded-[var(--radius-sm)] cursor-pointer transition-colors border mb-1',
      active
        ? 'bg-[var(--accent-bg)] border-[var(--accent)]'
        : 'border-transparent hover:bg-[var(--hover)]',
    ]"
    @click="$emit('click')"
  >
    <div class="flex items-center gap-1.5 text-[13px] font-medium mb-0.5 truncate">
      <Star
        v-if="prompt.isFavorite"
        :size="14"
        fill="currentColor"
        class="text-[var(--accent)] shrink-0"
      />
      <span class="truncate">{{ prompt.title || 'Senza titolo' }}</span>
    </div>
    <div class="text-xs text-[var(--muted)] truncate">
      {{ prompt.content ? prompt.content.slice(0, 60) + (prompt.content.length > 60 ? '…' : '') : 'Nessun contenuto' }}
    </div>
    <div class="flex items-center gap-1.5 mt-1.5 text-[11px] text-[var(--muted)]">
      <span
        v-for="tag in prompt.tags.slice(0, 2)"
        :key="tag"
        class="px-1.5 py-px rounded bg-[var(--accent-bg)] text-[var(--accent)] font-medium"
      >{{ tag }}</span>
      <span class="ml-auto shrink-0">{{ timeAgo }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Star } from '@lucide/vue'
import type { Prompt } from '@/types'

defineProps<{
  prompt: Prompt & { id: string }
  active: boolean
  timeAgo: string
}>()

defineEmits<{ click: [] }>()
</script>
