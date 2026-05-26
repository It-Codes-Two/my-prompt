<template>
  <PromptEditorPublishMenu
    :is-published="publish.isPublished.value"
    :publish-success="publish.publishSuccess.value"
    :published-slug="publish.publishedSlug.value"
    @publish="publish.openPublishModal()"
    @unpublish="publish.unpublishCurrent()"
  />
  <button
    type="button"
    :class="[
      'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-sm)] text-[13px] font-medium border transition-all duration-200 cursor-pointer',
      saveSuccess
        ? 'bg-[var(--success-bg)] text-[var(--success)] border-[var(--success)]/30'
        : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--border)] hover:bg-[var(--hover)]',
    ]"
    @click="editor.saveCurrentPrompt()"
  >
    <Check v-if="saveSuccess" :size="15" class="shrink-0" />
    <Save v-else :size="15" class="shrink-0" />
    {{ saveSuccess ? 'Salvato' : 'Salva' }}
  </button>
  <button
    type="button"
    :class="[
      'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-sm)] text-[13px] font-medium transition-all duration-200 cursor-pointer',
      copySuccess
        ? 'bg-[var(--success-bg)] text-[var(--success)] border border-[var(--success)]/30'
        : 'bg-[var(--accent)] text-white hover:opacity-90',
    ]"
    @click="editor.copyCurrentPrompt()"
  >
    <Check v-if="copySuccess" :size="15" class="shrink-0" />
    <Copy v-else :size="15" class="shrink-0" />
    {{ copySuccess ? 'Copiato' : 'Copia' }}
  </button>

  <PublishPromptModal
    :open="publish.showPublishModal.value"
    :model-value="publish.publishDescription.value"
    :slug-preview="publish.slugPreview.value"
    :publishing="publish.publishing.value"
    :error="publish.publishError.value"
    @update:model-value="publish.publishDescription.value = $event"
    @close="publish.closePublishModal()"
    @confirm="publish.confirmPublish()"
  />
</template>

<script setup lang="ts">
import { Check, Copy, Save } from '@lucide/vue'
import PromptEditorPublishMenu from './PromptEditorPublishMenu.vue'
import PublishPromptModal from './PublishPromptModal.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor } = useDashboardContext()

const saveSuccess = editor.saveSuccess
const copySuccess = editor.copySuccess
const publish = editor.publish
</script>
