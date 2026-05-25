<template>
  <div v-if="allTags.length">
    <div class="px-3 pt-4 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
      Tag
    </div>
    <button
      v-for="tag in allTags"
      :key="tag"
      type="button"
      class="w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] text-[var(--fg)] hover:bg-[var(--hover)] cursor-pointer transition-colors text-left"
    >
      <Hash :size="18" class="shrink-0 text-[var(--muted)]" />
      <span class="truncate">{{ tag }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { Hash } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { filters } = useDashboardContext()

const allTags = filters.allTags
</script>
