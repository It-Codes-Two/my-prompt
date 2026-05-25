<template>
  <header class="h-[52px] flex items-center px-5 gap-3 border-b border-[var(--border)] shrink-0 bg-[var(--bg)]">
    <div class="flex-1 min-w-0">
      <div class="text-[13px] text-[var(--muted)] flex items-center gap-1.5">
        <span v-if="greeting" class="hidden sm:inline">{{ greeting }}</span>
        <template v-if="greeting">
          <span class="hidden sm:inline text-[var(--border)]">·</span>
        </template>
        <span>MyPrompt</span>
        <ChevronRight :size="14" class="shrink-0" />
        <span class="text-[var(--fg)] font-medium truncate">{{ filterLabel }}</span>
      </div>
    </div>
    <button
      type="button"
      class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
      @click="$emit('create')"
    >
      <Plus :size="16" />
      <span class="hidden sm:inline">Nuovo Prompt</span>
      <span class="sm:hidden">Nuovo</span>
    </button>
    <button
      type="button"
      class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
      aria-label="Cambia tema"
      @click="$emit('toggle-theme')"
    >
      <Sun v-if="isDark" :size="18" />
      <Moon v-else :size="18" />
    </button>
  </header>
</template>

<script setup lang="ts">
import { ChevronRight, Moon, Plus, Sun } from '@lucide/vue'

defineProps<{
  filterLabel: string
  greeting?: string
  isDark: boolean
}>()

defineEmits<{
  create: []
  'toggle-theme': []
}>()
</script>
