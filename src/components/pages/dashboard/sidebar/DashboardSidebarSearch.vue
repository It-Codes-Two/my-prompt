<template>
  <div class="px-4 py-2.5 shrink-0 flex flex-col gap-6">
    <div class="relative">
      <Search :size="16" class="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none shrink-0" />
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search prompts..."
        class="w-full pl-8 pr-3 py-2 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] transition-colors"
      />
    </div>
    <button
      id="tour-new-prompt"
      type="button"
      class="w-full flex items-center justify-center gap-1.5 py-2 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
      @click="editor.handleCreatePrompt()"
    >
      <Plus :size="15" />
      New Prompt
    </button>
  </div>
</template>

<script setup lang="ts">
import { Plus, Search } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { filters, editor } = useDashboardContext()

const searchQuery = filters.searchQuery
</script>
