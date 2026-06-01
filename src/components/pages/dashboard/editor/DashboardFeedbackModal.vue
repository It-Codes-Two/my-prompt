<template>
  <BaseModal
    :key="deleteModalKey"
    :open="isOpen"
    title="Delete prompt?"
    :message="deleteMessage"
    :icon="Trash2"
    icon-bg-class="bg-[var(--danger-bg)]"
    icon-class="text-[var(--danger)]"
    :dismissible="false"
    @close="editor.closeFeedback()"
  >
    <template #actions>
      <button
        type="button"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] text-[13px] font-medium hover:bg-[var(--hover)] transition-colors cursor-pointer"
        @click="editor.closeFeedback()"
      >
        Cancel
      </button>
      <button
        type="button"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--danger)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
        @click="editor.confirmDelete()"
      >
        Delete
      </button>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Trash2 } from '@lucide/vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor } = useDashboardContext()

const feedback = editor.feedback
const deleteModalKey = editor.deleteModalKey

const isOpen = computed(() => feedback.value !== null)

const deleteMessage = computed(() => {
  const title = feedback.value?.title ?? 'this prompt'
  return `"${title}" will be permanently deleted. This action cannot be undone.`
})
</script>
