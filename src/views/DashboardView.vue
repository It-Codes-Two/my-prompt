<template>
  <div class="flex h-screen overflow-hidden bg-[var(--bg)]">
    <DashboardSidebar />
    <DashboardCommunityColumn v-if="isCommunityMode" />
    <DashboardMainColumn v-else />
    <DashboardFeedbackModal />
    <DashboardUpgradeModal />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DashboardSidebar from '@/components/pages/dashboard/sidebar/DashboardSidebar.vue'
import DashboardMainColumn from '@/components/pages/dashboard/layout/DashboardMainColumn.vue'
import DashboardCommunityColumn from '@/components/pages/dashboard/layout/DashboardCommunityColumn.vue'
import DashboardFeedbackModal from '@/components/pages/dashboard/editor/DashboardFeedbackModal.vue'
import DashboardUpgradeModal from '@/components/pages/dashboard/editor/DashboardUpgradeModal.vue'
import { provideDashboard } from '@/composables/dashboard/useDashboardContext'
import { provideCommunity } from '@/composables/community/useCommunityContext'
import { useDashboardForkHandler } from '@/composables/dashboard/useDashboardForkHandler'
import { useTour } from '@/composables/ui/useTour'
import { isDashboardCommunityPath } from '@/composables/community/useCommunityRoutes'

const route = useRoute()

const dashboard = provideDashboard()
provideCommunity()

useDashboardForkHandler({ selectedId: dashboard.selection.selectedId })

useTour({
  hasSelection: dashboard.selection.hasSelection,
  selectedPrompt: dashboard.selection.selectedPrompt,
  handleCreatePrompt: dashboard.editor.handleCreatePrompt,
  editorContent: dashboard.editor.editorContent,
  editorVariables: dashboard.editor.editorVariables,
  isDesktop: dashboard.layout.isDesktop,
  openSidebar: dashboard.layout.openSidebar,
  closeSidebar: dashboard.layout.closeSidebar,
})

const isCommunityMode = computed(() => isDashboardCommunityPath(route.path))
</script>
