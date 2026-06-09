<template>
  <div class="ai-btn-ring shrink-0">
    <button
      type="button"
      class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-sm)] text-[13px] font-medium bg-[var(--surface)] text-[var(--accent)] transition-all duration-200 cursor-pointer hover:bg-[var(--hover)] w-full"
      @click="showAIModal = true"
    >
      <Sparkles :size="15" class="shrink-0" />
      Edit with AI
    </button>
  </div>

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
      shareLink.shareToken.value
        ? 'bg-[var(--accent-bg)] text-[var(--accent)] border-[var(--accent)]/30'
        : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--border)] hover:bg-[var(--hover)]',
    ]"
    @click="showShareModal = true"
  >
    <Link2 :size="15" class="shrink-0" />
    Share
  </button>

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
    {{ saveSuccess ? 'Saved' : 'Save' }}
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
    {{ copySuccess ? 'Copied' : 'Copy' }}
  </button>

  <PublishPromptModal
    :open="publish.showPublishModal.value"
    v-model="publish.publishDescription.value"
    v-model:category="publish.publishCategory.value"
    :slug-preview="publish.slugPreview.value"
    :publishing="publish.publishing.value"
    :error="publish.publishError.value"
    @close="publish.closePublishModal()"
    @confirm="publish.confirmPublish()"
  />

  <EditWithAIModal
    :open="showAIModal"
    :prompt-content="editor.editorContent.value"
    @close="showAIModal = false"
    @apply="editor.editorContent.value = $event"
  />

  <ShareLinkModal
    :open="showShareModal"
    :share-url="shareLink.shareUrl.value"
    :generating="shareLink.generating.value"
    :revoking="shareLink.revoking.value"
    @close="showShareModal = false"
    @generate="shareLink.generate()"
    @revoke="shareLink.revoke()"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Check, Copy, Save, Sparkles, Link2 } from '@lucide/vue'
import PromptEditorPublishMenu from './PromptEditorPublishMenu.vue'
import PublishPromptModal from './PublishPromptModal.vue'
import EditWithAIModal from './EditWithAIModal.vue'
import ShareLinkModal from '@/components/ui/ShareLinkModal.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor } = useDashboardContext()

const saveSuccess = editor.saveSuccess
const copySuccess = editor.copySuccess
const publish = editor.publish
const shareLink = editor.shareLink
const showAIModal = ref(false)
const showShareModal = ref(false)
</script>
