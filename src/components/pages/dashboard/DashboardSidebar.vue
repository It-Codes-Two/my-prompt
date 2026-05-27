<template>
  <AppSidebarShell
    :is-desktop="isDesktop"
    :open="sidebarOpen"
    :width="navWidth"
    drawer-label="Dashboard navigation"
    @close="closeSidebar"
    @resize-start="onNavResizeStart"
  >
    <aside id="tour-sidebar" class="flex flex-col h-full w-full bg-[var(--sidebar-bg)] border-r border-[var(--border)] lg:border-r">
      <div class="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border)] shrink-0">
        <div class="w-7 h-7 rounded-lg bg-[var(--accent)] grid place-items-center text-white text-sm font-bold shrink-0">P</div>
        <span class="text-[15px] font-semibold tracking-tight flex-1">MyPrompt</span>
      </div>

      <DashboardSidebarSearch />

      <nav class="flex-1 overflow-y-auto px-2 py-1">
        <DashboardSidebarLibrary />
        <DashboardSidebarFolders />
        <DashboardSidebarTags />

        <div class="px-3 pt-4 pb-1 flex items-center gap-2">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)] flex-1">
            Community
          </span>
          <span class="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[var(--hover)] text-[var(--muted)] tracking-wide uppercase">
            Public
          </span>
        </div>
        <CommunitySidebarExplore />
      </nav>

      <DashboardSidebarFooter v-if="isLoggedIn" />
      <DashboardSidebarAuthBanner v-else />
    </aside>
  </AppSidebarShell>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCurrentUser } from 'vuefire'
import AppSidebarShell from '@/components/ui/AppSidebarShell.vue'
import DashboardSidebarSearch from './DashboardSidebarSearch.vue'
import DashboardSidebarFolders from './DashboardSidebarFolders.vue'
import DashboardSidebarLibrary from './DashboardSidebarLibrary.vue'
import DashboardSidebarTags from './DashboardSidebarTags.vue'
import DashboardSidebarFooter from './DashboardSidebarFooter.vue'
import DashboardSidebarAuthBanner from './DashboardSidebarAuthBanner.vue'
import CommunitySidebarExplore from '@/components/pages/community/CommunitySidebarExplore.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { layout } = useDashboardContext()
const currentUser = useCurrentUser()

const isLoggedIn = computed(() => Boolean(currentUser.value))

const isDesktop = layout.isDesktop
const sidebarOpen = layout.sidebarOpen
const closeSidebar = layout.closeSidebar
const navWidth = layout.navWidth
const onNavResizeStart = layout.onNavResizeStart
</script>
