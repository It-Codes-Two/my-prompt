<template>
  <header class="relative sticky top-0 z-30 h-[56px] flex items-center px-4 sm:px-6 gap-3 bg-[var(--bg)]/90 backdrop-blur-xl">
    <!-- accent gradient bottom border -->
    <div class="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-50" />

    <RouterLink to="/community" class="flex items-center shrink-0 no-underline">
      <AppLogo />
    </RouterLink>

    <nav class="flex items-center gap-1 ml-2">
      <RouterLink
        to="/community"
        class="relative px-3 py-1.5 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline group"
        active-class="!text-[var(--fg)]"
      >
        Community
        <!-- active underline indicator -->
        <span class="absolute bottom-0 left-3 right-3 h-px bg-[var(--accent)] scale-x-0 router-link-active:scale-x-100 transition-transform origin-left duration-200" />
      </RouterLink>
    </nav>

    <div class="ml-auto flex items-center gap-2 shrink-0">
      <button
        type="button"
        class="w-9 h-9 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors"
        aria-label="Toggle theme"
        @click="toggleTheme"
      >
        <Sun v-if="isDark" :size="17" />
        <Moon v-else :size="17" />
      </button>

      <template v-if="isLoggedIn">
        <RouterLink
          to="/dashboard"
          class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity no-underline"
        >
          My library
        </RouterLink>
        <RouterLink
          to="/dashboard"
          class="w-9 h-9 grid place-items-center rounded-full bg-[var(--accent)] text-white text-[13px] font-semibold no-underline"
          :aria-label="`Go to ${displayName}'s library`"
        >
          {{ initials }}
        </RouterLink>
      </template>

      <template v-else>
        <RouterLink
          to="/login"
          class="px-3 py-1.5 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
        >
          Sign in
        </RouterLink>
        <RouterLink
          to="/register"
          class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity no-underline"
        >
          Sign up <ArrowRight :size="13" />
        </RouterLink>
      </template>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight, Moon, Sun } from '@lucide/vue'
import { useCurrentUser } from 'vuefire'
import AppLogo from '@/components/ui/AppLogo.vue'
import { useTheme } from '@/composables/ui/useTheme'

const { isDark, toggleTheme } = useTheme()
const user = useCurrentUser()

const isLoggedIn = computed(() => Boolean(user.value))

const displayName = computed(() => user.value?.displayName ?? user.value?.email ?? 'User')

const initials = computed(() => {
  const source = user.value?.displayName ?? user.value?.email ?? '?'
  const parts = source.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  const first = parts[0]![0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1]![0] ?? '' : ''
  return `${first}${last}`.toUpperCase()
})
</script>
