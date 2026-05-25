<template>
  <div
    class="relative flex shrink-0 h-full"
    :style="{ width: `${navWidth}px`, minWidth: `${navWidth}px` }"
  >
    <aside class="flex flex-col h-full w-full bg-[var(--sidebar-bg)] border-r border-[var(--border)]">
      <div class="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border)] shrink-0">
        <div class="w-7 h-7 rounded-lg bg-[var(--accent)] grid place-items-center text-white text-sm font-bold shrink-0">P</div>
        <span class="text-[15px] font-semibold tracking-tight flex-1">MyPrompt</span>
      </div>

      <DashboardSidebarSearch />

      <nav class="flex-1 overflow-y-auto px-2 py-1">
        <DashboardSidebarFolders />
        <DashboardSidebarLibrary />
        <DashboardSidebarTags />
      </nav>

      <DashboardSidebarFooter />
    </aside>

    <ResizeHandle @resize-start="onNavResizeStart" />
  </div>
</template>

<script setup lang="ts">
import ResizeHandle from '@/components/ui/ResizeHandle.vue'
import DashboardSidebarSearch from './DashboardSidebarSearch.vue'
import DashboardSidebarFolders from './DashboardSidebarFolders.vue'
import DashboardSidebarLibrary from './DashboardSidebarLibrary.vue'
import DashboardSidebarTags from './DashboardSidebarTags.vue'
import DashboardSidebarFooter from './DashboardSidebarFooter.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { layout } = useDashboardContext()

const navWidth = layout.navWidth
const onNavResizeStart = layout.onNavResizeStart
</script>
