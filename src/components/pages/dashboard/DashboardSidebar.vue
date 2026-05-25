<template>
  <aside class="flex flex-col h-full w-[280px] min-w-[280px] bg-[var(--sidebar-bg)] border-r border-[var(--border)]">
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
</template>

<script setup lang="ts">
import DashboardSidebarSearch from './DashboardSidebarSearch.vue'
import DashboardSidebarFolders from './DashboardSidebarFolders.vue'
import DashboardSidebarLibrary from './DashboardSidebarLibrary.vue'
import DashboardSidebarTags from './DashboardSidebarTags.vue'
import DashboardSidebarFooter from './DashboardSidebarFooter.vue'
</script>
