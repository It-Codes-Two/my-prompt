<template>
  <div class="flex h-screen overflow-hidden bg-[var(--bg)]">
    <DashboardSidebar />
    <DashboardMainColumn :is-dark="isDark" @toggle-theme="toggleTheme" />
  </div>
</template>

<script setup lang="ts">
import DashboardSidebar from '@/components/pages/dashboard/DashboardSidebar.vue'
import DashboardMainColumn from '@/components/pages/dashboard/DashboardMainColumn.vue'
import { provideDashboard } from '@/composables/useDashboardContext'
import { useTheme } from '@/composables/useTheme'

provideDashboard()

const { isDark, toggleTheme } = useTheme()
</script>
