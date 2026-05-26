<template>
  <AppSidebarShell
    :is-desktop="isDesktop"
    :open="sidebarOpen"
    :width="navWidth"
    drawer-label="Navigazione community"
    @close="closeSidebar"
    @resize-start="onNavResizeStart"
  >
    <aside class="flex flex-col h-full w-full bg-[var(--sidebar-bg)] border-r border-[var(--border)] lg:border-r">
      <div class="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border)] shrink-0">
        <RouterLink to="/community" class="flex items-center gap-2.5 flex-1 min-w-0 no-underline" @click="closeSidebar">
          <div class="w-7 h-7 rounded-lg bg-[var(--accent)] grid place-items-center text-white text-sm font-bold shrink-0">P</div>
          <span class="text-[15px] font-semibold tracking-tight text-[var(--fg)] truncate">MyPrompt</span>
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
