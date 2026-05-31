<template>
  <AppSidebarShell
    :is-desktop="isDesktop"
    :open="sidebarOpen"
    :width="navWidth"
    drawer-label="Community navigation"
    @close="closeSidebar"
    @resize-start="onNavResizeStart"
  >
    <aside class="flex flex-col h-full w-full bg-[var(--sidebar-bg)] border-r border-[var(--border)] lg:border-r">
      <div class="flex items-center justify-center px-4 py-4 border-b border-[var(--border)] shrink-0">
        <RouterLink to="/community" class="no-underline" @click="closeSidebar">
          <AppLogo img-class="h-10 w-auto" />
        </RouterLink>
      </div>

      <CommunitySidebarSearch />

      <nav class="flex-1 overflow-y-auto px-2 py-1">
        <CommunitySidebarExplore />
      </nav>

      <CommunitySidebarFooter />
    </aside>
  </AppSidebarShell>
</template>

<script setup lang="ts">
import AppLogo from '@/components/ui/AppLogo.vue'
import AppSidebarShell from '@/components/ui/AppSidebarShell.vue'
import CommunitySidebarSearch from './CommunitySidebarSearch.vue'
import CommunitySidebarExplore from './CommunitySidebarExplore.vue'
import CommunitySidebarFooter from './CommunitySidebarFooter.vue'
import { useCommunityContext } from '@/composables/community/useCommunityContext'

const { layout } = useCommunityContext()

const isDesktop = layout.isDesktop
const sidebarOpen = layout.sidebarOpen
const closeSidebar = layout.closeSidebar
const navWidth = layout.navWidth
const onNavResizeStart = layout.onNavResizeStart
</script>
