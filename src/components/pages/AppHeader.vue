<template>
  <header class="sticky top-0 z-30 h-[56px] flex items-center px-4 sm:px-6 gap-3 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur">
    <RouterLink to="/community" class="flex items-center gap-2.5 shrink-0 no-underline">
      <div class="w-7 h-7 rounded-lg bg-[var(--accent)] grid place-items-center text-white text-sm font-bold shrink-0">P</div>
      <span class="text-[15px] font-semibold tracking-tight text-[var(--fg)]">MyPrompt</span>
    </RouterLink>

    <nav class="flex items-center gap-1 ml-2">
      <RouterLink
        to="/community"
        class="px-3 py-1.5 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
        active-class="text-[var(--fg)] bg-[var(--hover)]"
      >
        Community
      </RouterLink>
    </nav>

    <div class="ml-auto flex items-center gap-2 shrink-0">
      <button
        type="button"
        class="w-9 h-9 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors"
        aria-label="Cambia tema"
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
          La mia libreria
        </RouterLink>
        <RouterLink
          to="/dashboard"
          class="w-9 h-9 grid place-items-center rounded-full bg-[var(--accent)] text-white text-[13px] font-semibold no-underline"
          :aria-label="`Vai alla libreria di ${displayName}`"
        >
          {{ initials }}
        </RouterLink>
      </template>

      <template v-else>
        <RouterLink
          to="/login"
          class="px-3 py-1.5 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
        >
          Accedi
        </RouterLink>
        <RouterLink
          to="/register"
          class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity no-underline"
        >
          Registrati
        </RouterLink>
      </template>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Moon, Sun } from '@lucide/vue'
import { useCurrentUser } from 'vuefire'
import { useTheme } from '@/composables/ui/useTheme'

const { isDark, toggleTheme } = useTheme()
const user = useCurrentUser()

const isLoggedIn = computed(() => Boolean(user.value))

const displayName = computed(() => user.value?.displayName ?? user.value?.email ?? 'Utente')

const initials = computed(() => {
  const source = user.value?.displayName ?? user.value?.email ?? '?'
  const parts = source.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  const first = parts[0]![0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1]![0] ?? '' : ''
  return `${first}${last}`.toUpperCase()
})
</script>
