<template>
  <div class="px-4 py-2.5 shrink-0">
    <div class="relative">
      <Search :size="16" class="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none shrink-0" />
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search prompts..."
        class="w-full pl-8 pr-3 py-2 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] transition-colors"
      />
    </div>
    <p v-if="isLibraryEmpty" class="text-[11px] text-[var(--muted)] mt-2 px-0.5 leading-relaxed">
      Search or create your first prompt
    </p>
  </div>
</template>

<script setup lang="ts">
import { Search } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { filters } = useDashboardContext()

const searchQuery = filters.searchQuery
const isLibraryEmpty = filters.isLibraryEmpty
</script>
