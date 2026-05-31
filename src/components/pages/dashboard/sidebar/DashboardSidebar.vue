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
      <div class="flex items-center justify-center px-4 py-4 border-b border-[var(--border)] shrink-0">
        <AppLogo img-class="h-10 w-auto" />
      </div>

      <DashboardSidebarSearch />

      <nav class="flex-1 overflow-y-auto px-2 py-1">
        <DashboardSidebarLibrary />
        <DashboardSidebarFolders />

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
import AppLogo from '@/components/ui/AppLogo.vue'
import AppSidebarShell from '@/components/ui/AppSidebarShell.vue'
import DashboardSidebarSearch from './DashboardSidebarSearch.vue'
import DashboardSidebarFolders from './DashboardSidebarFolders.vue'
import DashboardSidebarLibrary from './DashboardSidebarLibrary.vue'
import DashboardSidebarFooter from './DashboardSidebarFooter.vue'
import DashboardSidebarAuthBanner from './DashboardSidebarAuthBanner.vue'
import CommunitySidebarExplore from '@/components/pages/community/sidebar/CommunitySidebarExplore.vue'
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
