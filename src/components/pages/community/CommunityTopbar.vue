<template>
  <header class="h-[52px] flex items-center px-3 sm:px-5 gap-2 sm:gap-3 border-b border-[var(--border)] shrink-0 bg-[var(--bg)]">
    <button
      v-if="!isDesktop && isPromptDetail"
      type="button"
      class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
      aria-label="Go back"
      @click="goBack"
    >
      <ArrowLeft :size="18" />
    </button>
    <button
      v-else-if="!isDesktop"
      type="button"
      class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
      aria-label="Open menu"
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

    <button
      type="button"
      class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
      aria-label="Notifications"
    >
      <Bell :size="18" />
    </button>

    <button
      v-if="isLoggedIn"
      type="button"
      class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors cursor-pointer"
      @click="handleSignOut"
    >
      Sign out
    </button>
    <RouterLink
      v-else
      to="/login"
      class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
    >
      Sign in
    </RouterLink>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Bell, ChevronRight, Menu } from '@lucide/vue'
import { useCurrentUser } from 'vuefire'
import { useCommunityContext } from '@/composables/community/useCommunityContext'
import { useMobileSidebarToggle } from '@/composables/ui/useMobileSidebarToggle'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'
import { useAuth } from '@/composables/auth/useAuth'

const route = useRoute()
const router = useRouter()
const { navigation } = useCommunityContext()
const layout = useMobileSidebarToggle()
const { featuredRoute } = useCommunityRoutes()
const user = useCurrentUser()
const { logout } = useAuth()

const sectionTitle = navigation.sectionTitle
const isLoggedIn = computed(() => Boolean(user.value))
const isDesktop = layout.isDesktop

const isPromptDetail = computed(() => route.name === 'dashboard-community-prompt')

async function handleSignOut() {
  await logout()
}

function goBack() {
  if (route.name === 'dashboard-community-prompt') {
    router.push(featuredRoute.value)
    return
  }
  router.back()
}
</script>
