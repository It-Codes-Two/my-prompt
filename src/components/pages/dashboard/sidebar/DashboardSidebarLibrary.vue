<template>
  <div ref="rootRef" class="relative">
    <div class="px-3 pt-4 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
      My Library
    </div>

    <button
      v-for="item in DASHBOARD_NAV_ITEMS"
      :key="item.filter"
      type="button"
      :class="[
        'w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] cursor-pointer transition-colors text-left',
        !isLoggedIn
          ? 'text-[var(--muted)] opacity-60'
          : !isCommunityRoute && !activeFolderId && activeFilter === item.filter
            ? 'bg-[var(--accent-bg)] text-[var(--accent)] font-medium'
            : 'text-[var(--fg)] hover:bg-[var(--hover)]',
      ]"
      @click="isLoggedIn ? selectFilter(item.filter) : showPopup()"
    >
      <component :is="item.icon" :size="18" class="shrink-0" />
      {{ item.label }}
      <Lock v-if="!isLoggedIn" :size="13" class="ml-auto shrink-0" />
    </button>

    <!-- Auth popup -->
    <div
      v-if="open && !isLoggedIn"
      class="mx-2 mt-1 mb-2 p-3 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] shadow-md"
    >
      <p class="text-[12px] font-medium text-[var(--fg)] mb-0.5">Sign in required</p>
      <p class="text-[11px] text-[var(--muted)] leading-relaxed mb-2.5">
        Access your personal library by signing in.
      </p>
      <RouterLink
        to="/login"
        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[12px] font-medium hover:opacity-90 transition-opacity no-underline"
      >
        Sign in
        <ArrowRight :size="13" />
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useCurrentUser } from 'vuefire'
import { Lock, ArrowRight } from '@lucide/vue'
import { DASHBOARD_NAV_ITEMS } from '@/constants/dashboardNav'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'
import { isDashboardCommunityPath } from '@/composables/community/useCommunityRoutes'
import { useDropdown } from '@/composables/ui/useDropdown'

const { filters } = useDashboardContext()
const router = useRouter()
const route = useRoute()
const currentUser = useCurrentUser()

const { open, rootRef, toggle, close } = useDropdown()

const isLoggedIn = computed(() => Boolean(currentUser.value))
const activeFolderId = filters.activeFolderId
const activeFilter = filters.activeFilter
const isCommunityRoute = computed(() => isDashboardCommunityPath(route.path))

function showPopup() {
  toggle()
}

function selectFilter(filter: typeof DASHBOARD_NAV_ITEMS[number]['filter']) {
  close()
  filters.setFilter(filter)
  if (route.name !== 'dashboard') router.push({ name: 'dashboard' })
}
</script>
