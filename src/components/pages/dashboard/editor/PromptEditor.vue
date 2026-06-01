<template>
  <PromptPanelShell :has-variables="hasVariables">
    <template #title>
      <PromptEditorTitle />
    </template>

    <template #meta>
      <PromptEditorMeta />
    </template>

    <template #actions>
      <PromptEditorActions />
    </template>

    <template #variables>
      <PromptEditorVariables />
    </template>

    <template v-if="filledPreview" #preview>
      <PromptEditorPreview />
    </template>

    <template #content>
      <PromptEditorContent />
    </template>
  </PromptPanelShell>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import PromptPanelShell from '@/components/pages/prompt/PromptPanelShell.vue'
import PromptEditorTitle from './PromptEditorTitle.vue'
import PromptEditorMeta from './PromptEditorMeta.vue'
import PromptEditorActions from './PromptEditorActions.vue'
import PromptEditorVariables from './PromptEditorVariables.vue'
import PromptEditorPreview from './PromptEditorPreview.vue'
import PromptEditorContent from './PromptEditorContent.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor } = useDashboardContext()

const filledPreview = editor.filledPreview
const hasVariables = computed(() => editor.editorVariables.value.length > 0)
</script>
