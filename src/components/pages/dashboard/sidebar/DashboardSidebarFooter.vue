<template>
  <div class="flex items-center gap-2.5 px-4 py-3 border-t border-[var(--border)] shrink-0">
    <div class="w-7 h-7 rounded-full bg-[var(--accent)] grid place-items-center text-white text-xs font-semibold shrink-0">
      {{ userInitials }}
    </div>
    <div class="flex-1 min-w-0">
      <div class="text-[13px] font-medium truncate">{{ displayName }}</div>
      <span
        class="inline-block mt-0.5 text-[10px] font-semibold px-1.5 py-px rounded-full"
        :class="isPro ? 'text-white' : 'text-(--muted) bg-(--hover)'"
        :style="isPro ? 'background: var(--accent)' : ''"
      >{{ isPro ? 'Pro' : 'Free' }}</span>
    </div>
    <button
      type="button"
      class="w-7 h-7 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
      :aria-label="isDark ? 'Passa al tema chiaro' : 'Passa al tema scuro'"
      @click="toggleTheme"
    >
      <Sun v-if="isDark" :size="16" />
      <Moon v-else :size="16" />
    </button>
    <RouterLink
      to="/settings"
      class="w-7 h-7 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
    >
      <Settings :size="16" />
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Moon, Settings, Sun } from '@lucide/vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'
import { useTheme } from '@/composables/ui/useTheme'
import { usePlan } from '@/composables/usePlan'

const { user } = useDashboardContext()
const { isDark, toggleTheme } = useTheme()
const { isPro } = usePlan()

const userInitials = user.userInitials
const displayName = computed(() => user.user.value?.displayName ?? '')
const email = computed(() => user.user.value?.email ?? '')
</script>
