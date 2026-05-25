<template>
  <div class="flex flex-col h-full overflow-hidden">
    <PromptEditorHeader />
    <PromptEditorTags />
    <PromptEditorContent />
    <PromptEditorVariables />
    <PromptEditorActions />
  </div>
</template>

<script setup lang="ts">
import PromptEditorHeader from './PromptEditorHeader.vue'
import PromptEditorTags from './PromptEditorTags.vue'
import PromptEditorContent from './PromptEditorContent.vue'
import PromptEditorVariables from './PromptEditorVariables.vue'
import PromptEditorActions from './PromptEditorActions.vue'
</script>
