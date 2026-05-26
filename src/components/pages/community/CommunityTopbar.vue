<template>
  <header class="h-[52px] flex items-center px-5 gap-3 border-b border-[var(--border)] shrink-0 bg-[var(--bg)]">
    <div class="flex-1 min-w-0">
      <div class="text-[13px] text-[var(--muted)] flex items-center gap-1.5">
        <span>Community</span>
        <ChevronRight :size="14" class="shrink-0" />
        <span class="text-[var(--fg)] font-medium truncate">{{ sectionTitle }}</span>
      </div>
    </div>
    <RouterLink
      v-if="isLoggedIn"
      to="/dashboard"
      class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline shrink-0"
    >
      La mia libreria
    </RouterLink>
    <button
      type="button"
      class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
      aria-label="Cambia tema"
      @click="toggleTheme"
    >
      <Sun v-if="isDark" :size="18" />
      <Moon v-else :size="18" />
    </button>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ChevronRight, Moon, Sun } from '@lucide/vue'
import { useCurrentUser } from 'vuefire'
import { useTheme } from '@/composables/ui/useTheme'
import { useCommunityContext } from '@/composables/community/useCommunityContext'

const { navigation } = useCommunityContext()
const { isDark, toggleTheme } = useTheme()
const user = useCurrentUser()

const sectionTitle = navigation.sectionTitle
const isLoggedIn = computed(() => Boolean(user.value))
</script>
