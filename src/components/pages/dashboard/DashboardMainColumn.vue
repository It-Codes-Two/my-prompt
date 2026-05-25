<template>
  <div class="flex flex-col flex-1 min-w-0">
    <DashboardTopbar :is-dark="isDark" @toggle-theme="toggleTheme" />

    <div class="flex flex-1 overflow-hidden">
      <DashboardPromptList v-if="!isLibraryEmpty" />

      <div class="flex-1 flex flex-col overflow-hidden p-6 lg:p-8 overflow-y-auto">
        <DashboardWelcome
          v-if="isLibraryEmpty"
          :first-name="firstName"
          @create="editor.handleCreatePrompt()"
        />

        <DashboardEmptyEditor v-else-if="!hasSelection" />

        <PromptEditor v-else />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import DashboardTopbar from '@/components/pages/DashboardTopbar.vue'
import DashboardPromptList from '@/components/pages/DashboardPromptList.vue'
import DashboardWelcome from '@/components/pages/DashboardWelcome.vue'
import DashboardEmptyEditor from '@/components/pages/DashboardEmptyEditor.vue'
import PromptEditor from '@/components/pages/dashboard/PromptEditor.vue'
import { useDashboardContext } from '@/composables/useDashboardContext'

defineProps<{
  isDark: boolean
}>()

const emit = defineEmits<{
  'toggle-theme': []
}>()

const { user, filters, selection, editor } = useDashboardContext()

const firstName = user.firstName
const isLibraryEmpty = filters.isLibraryEmpty
const hasSelection = selection.hasSelection

function toggleTheme() {
  emit('toggle-theme')
}
</script>
