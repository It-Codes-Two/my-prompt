<template>
  <div class="flex flex-col flex-1 min-h-0">
    <div v-if="loadingState" class="flex flex-1 items-center justify-center">
      <p class="text-[14px] text-[var(--muted)]">Loading...</p>
    </div>

    <div v-else-if="notFound" class="flex flex-1 items-center justify-center">
      <CommunityEmptyState
        :icon="FileQuestion"
        title="Prompt not found"
        message="The link may be wrong or the prompt is no longer public."
      />
    </div>

    <CommunityPromptPanel
      v-else-if="prompt"
      :prompt="prompt"
      :variables="variables"
      :variable-values="variableValues"
      :preview="filledPreview"
      :copy-success="copySuccess"
      :save-success="saveSuccess"
      :saving="saving"
      :is-logged-in="isLoggedIn"
      @copy="onCopy"
      @save="onSave"
      @update:variable-values="variableValues = $event"
    />

    <CommunitySaveAuthModal
      v-if="prompt"
      :open="showSaveAuthModal"
      :fork-slug="prompt.slug"
      @close="showSaveAuthModal = false"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { FileQuestion } from '@lucide/vue'
import CommunityPromptPanel from '@/components/pages/community/prompt/CommunityPromptPanel.vue'
import CommunityEmptyState from '@/components/pages/community/layout/CommunityEmptyState.vue'
import CommunitySaveAuthModal from '@/components/pages/community/prompt/CommunitySaveAuthModal.vue'
import { useCommunityPromptDetail } from '@/composables/community/useCommunityPromptDetail'
import { useSeoHead } from '@/composables/seo/useSeoHead'

const route = useRoute()

const slug = computed(() => String(route.params.slug ?? ''))

const {
  prompt,
  variables,
  variableValues,
  filledPreview,
  copySuccess,
  saveSuccess,
  saving,
  showSaveAuthModal,
  isLoggedIn,
  loadingState,
  notFound,
  onCopy,
  onSave,
} = useCommunityPromptDetail(slug)

useSeoHead({
  title: computed(() => prompt.value?.title || 'Prompt'),
  description: computed(
    () => prompt.value?.description || (prompt.value?.content ?? '').slice(0, 160),
  ),
  canonicalPath: computed(() => `/p/${slug.value}`),
})
</script>
