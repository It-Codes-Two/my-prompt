<template>
  <div class="flex items-center gap-2.5 px-4 py-3 border-t border-[var(--border)] shrink-0">
    <div class="w-7 h-7 rounded-full bg-[var(--accent)] grid place-items-center text-white text-xs font-semibold shrink-0">
      {{ userInitials }}
    </div>
    <div class="flex-1 min-w-0">
      <div class="text-[13px] font-medium truncate">{{ displayName }}</div>
      <div class="text-[11px] text-[var(--muted)] truncate">{{ email }}</div>
    </div>
    <RouterLink
      to="/settings"
      class="w-7 h-7 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
    >
      <Settings :size="18" />
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Settings } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { user } = useDashboardContext()

const userInitials = user.userInitials
const displayName = computed(() => user.user.value?.displayName ?? '')
const email = computed(() => user.user.value?.email ?? '')
</script>
