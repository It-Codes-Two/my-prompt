<template>
  <header class="h-[52px] flex items-center px-3 sm:px-5 gap-2 sm:gap-3 border-b border-[var(--border)] shrink-0 bg-[var(--bg)]">
    <button
      v-if="!isDesktop && isPromptDetail"
      type="button"
      class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
      aria-label="Torna indietro"
      @click="goBack"
    >
      <ArrowLeft :size="18" />
    </button>
    <button
      v-else-if="!isDesktop"
      type="button"
      class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
      aria-label="Apri menu"
      @click="layout.toggleSidebar()"
    >
      <Menu :size="18" />
    </button>

    <div class="flex-1 min-w-0">
      <div class="text-[13px] text-[var(--muted)] flex items-center gap-1.5">
        <span>Community</span>
        <ChevronRight :size="14" class="shrink-0 hidden sm:block" />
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
    <RouterLink
      v-if="isLoggedIn"
      to="/dashboard"
      class="sm:hidden w-8 h-8 grid place-items-center rounded-full bg-[var(--accent)] text-white text-[11px] font-semibold no-underline shrink-0"
      aria-label="La mia libreria"
    >
      {{ initials }}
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
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, ChevronRight, Menu, Moon, Sun } from '@lucide/vue'
import { useCurrentUser } from 'vuefire'
import { useTheme } from '@/composables/ui/useTheme'
import { useCommunityContext } from '@/composables/community/useCommunityContext'
import { useMobileSidebarToggle } from '@/composables/ui/useMobileSidebarToggle'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'

const route = useRoute()
const router = useRouter()
const { navigation } = useCommunityContext()
const layout = useMobileSidebarToggle()
const { featuredRoute } = useCommunityRoutes()
const { isDark, toggleTheme } = useTheme()
const user = useCurrentUser()

const sectionTitle = navigation.sectionTitle
const isLoggedIn = computed(() => Boolean(user.value))
const isDesktop = layout.isDesktop

const isPromptDetail = computed(() =>
  route.name === 'community-prompt' || route.name === 'dashboard-community-prompt',
)

const initials = computed(() => {
  const source = user.value?.displayName ?? user.value?.email ?? '?'
  const parts = source.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  const first = parts[0]![0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1]![0] ?? '' : ''
  return `${first}${last}`.toUpperCase()
})

function goBack() {
  if (route.name === 'dashboard-community-prompt') {
    router.push(featuredRoute.value)
    return
  }
  router.back()
}
</script>
