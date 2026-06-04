<template>
  <header class="h-16 flex items-center px-5 sm:px-8 gap-4 border-b border-[var(--border)] shrink-0 bg-[var(--bg)]">
    <!-- Back arrow (prompt detail) -->
    <button
      v-if="isPromptDetail"
      type="button"
      class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer mr-1"
      aria-label="Go back"
      @click="goBack"
    >
      <ArrowLeft :size="18" />
    </button>

    <!-- Hamburger (mobile, non-detail) -->
    <button
      v-else-if="!isDesktop"
      type="button"
      class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
      aria-label="Open menu"
      @click="layout.toggleSidebar()"
    >
      <Menu :size="18" />
    </button>

    <!-- Logo -->
    <RouterLink to="/community" class="shrink-0 no-underline">
      <AppLogo img-class="h-7 w-auto" />
    </RouterLink>

    <div class="flex-1" />

    <!-- Auth: logged in -->
    <template v-if="isLoggedIn">
      <RouterLink
        to="/dashboard"
        class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
      >
        My library
      </RouterLink>
      <button
        type="button"
        class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors cursor-pointer"
        @click="handleSignOut"
      >
        Sign out
      </button>
    </template>

    <!-- Auth: guest -->
    <template v-else>
      <RouterLink
        to="/login"
        class="hidden sm:inline-flex items-center px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
      >
        Sign in
      </RouterLink>
      <RouterLink
        to="/register"
        class="inline-flex items-center px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-[13px] font-medium text-white hover:opacity-90 transition-opacity no-underline"
      >
        Sign up
      </RouterLink>
    </template>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Menu } from '@lucide/vue'
import { useCurrentUser } from 'vuefire'
import AppLogo from '@/components/ui/AppLogo.vue'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'
import { useAuth } from '@/composables/auth/useAuth'
import { useMobileSidebarToggle } from '@/composables/ui/useMobileSidebarToggle'

const route = useRoute()
const router = useRouter()
// Quando la topbar è embeddata nella DashboardView (tab Community) il drawer
// effettivamente renderizzato è quello della dashboard: usa il toggle condiviso
// che preferisce il layout dashboard e ricade su quello community in standalone.
const layout = useMobileSidebarToggle()
const { featuredRoute } = useCommunityRoutes()
const user = useCurrentUser()
const { logout } = useAuth()

const isDesktop = layout.isDesktop
const isLoggedIn = computed(() => Boolean(user.value))
const isPromptDetail = computed(() => route.name === 'dashboard-community-prompt')

async function handleSignOut() {
  await logout()
}

function goBack() {
  if (route.name === 'dashboard-community-prompt') {
    router.push(featuredRoute)
    return
  }
  router.back()
}
</script>
