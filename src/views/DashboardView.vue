<template>
  <div class="flex h-screen overflow-hidden bg-[var(--bg)]">
    <DashboardSidebar />
    <DashboardMainColumn :is-dark="isDark" @toggle-theme="toggleTheme" />
    <DashboardFeedbackModal />
  </div>
</template>

<script setup lang="ts">
import DashboardSidebar from '@/components/pages/dashboard/DashboardSidebar.vue'
import DashboardMainColumn from '@/components/pages/dashboard/DashboardMainColumn.vue'
import DashboardFeedbackModal from '@/components/pages/dashboard/DashboardFeedbackModal.vue'
import { provideDashboard } from '@/composables/dashboard/useDashboardContext'
import { useTheme } from '@/composables/ui/useTheme'

provideDashboard()

const { isDark, toggleTheme } = useTheme()
</script>
