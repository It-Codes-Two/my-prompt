<template>
  <div class="flex flex-col flex-1 min-w-0">
    <DashboardTopbar v-if="!isDesktop" :is-dark="isDark" @toggle-theme="toggleTheme" />

    <div class="flex flex-1 overflow-hidden min-h-0">
      <DashboardPromptList v-if="showList" />

      <div v-if="showEditor" id="tour-editor" class="flex-1 flex flex-col overflow-hidden min-h-0">
        <DashboardWelcome v-if="isLibraryEmpty" :first-name="firstName" />
        <DashboardEmptyEditor v-else-if="!hasSelection" />
        <PromptEditor v-else />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import DashboardPromptList from '@/components/pages/DashboardPromptList.vue'
import DashboardWelcome from '@/components/pages/DashboardWelcome.vue'
import DashboardEmptyEditor from '@/components/pages/DashboardEmptyEditor.vue'
import PromptEditor from '@/components/pages/dashboard/editor/PromptEditor.vue'
import DashboardTopbar from '@/components/pages/DashboardTopbar.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'
import { useTheme } from '@/composables/ui/useTheme'

const { user, filters, selection, layout } = useDashboardContext()
const { isDark, toggleTheme } = useTheme()

const firstName = user.firstName
const isLibraryEmpty = filters.isLibraryEmpty
const hasSelection = selection.hasSelection
const isDesktop = layout.isDesktop

const showList = computed(() => !isLibraryEmpty.value && (isDesktop.value || !hasSelection.value))
const showEditor = computed(() => isDesktop.value || isLibraryEmpty.value || hasSelection.value)
</script>
