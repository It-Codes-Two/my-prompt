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

      <CommunitySidebarSearch v-if="isCommunityMode" />
      <DashboardSidebarSearch v-else />

      <nav class="flex-1 overflow-y-auto px-2 py-1">
        <template v-if="isCommunityMode">
          <CommunitySidebarExplore />
        </template>
        <template v-else>
          <DashboardSidebarFolders />
          <DashboardSidebarLibrary />
          <DashboardSidebarTags />
          <DashboardSidebarCommunityLink />
        </template>
      </nav>

      <CommunitySidebarFooter v-if="isCommunityMode" />
      <DashboardSidebarFooter />
    </aside>
  </AppSidebarShell>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppSidebarShell from '@/components/ui/AppSidebarShell.vue'
import DashboardSidebarSearch from './DashboardSidebarSearch.vue'
import DashboardSidebarFolders from './DashboardSidebarFolders.vue'
import DashboardSidebarLibrary from './DashboardSidebarLibrary.vue'
import DashboardSidebarTags from './DashboardSidebarTags.vue'
import DashboardSidebarCommunityLink from './DashboardSidebarCommunityLink.vue'
import DashboardSidebarFooter from './DashboardSidebarFooter.vue'
import CommunitySidebarSearch from '@/components/pages/community/CommunitySidebarSearch.vue'
import CommunitySidebarExplore from '@/components/pages/community/CommunitySidebarExplore.vue'
import CommunitySidebarFooter from '@/components/pages/community/CommunitySidebarFooter.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'
import { isDashboardCommunityPath } from '@/composables/community/useCommunityRoutes'

const route = useRoute()
const { layout } = useDashboardContext()

const isCommunityMode = computed(() => isDashboardCommunityPath(route.path))

const isDesktop = layout.isDesktop
const sidebarOpen = layout.sidebarOpen
const closeSidebar = layout.closeSidebar
const navWidth = layout.navWidth
const onNavResizeStart = layout.onNavResizeStart
</script>
