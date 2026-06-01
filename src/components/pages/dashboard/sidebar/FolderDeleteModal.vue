<template>
  <BaseModal
    :open="deletingFolderId !== null"
    title="Delete folder?"
    :message="message"
    :icon="Trash2"
    icon-bg-class="bg-[var(--danger-bg)]"
    icon-class="text-[var(--danger)]"
    :dismissible="false"
    @close="folders.cancelDeleteFolder()"
  >
    <template #actions>
      <button
        type="button"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] text-[13px] font-medium hover:bg-[var(--hover)] transition-colors cursor-pointer"
        @click="folders.cancelDeleteFolder()"
      >
        Cancel
      </button>
      <button
        type="button"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--danger)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
        @click="folders.confirmDeleteFolder()"
      >
        Delete
      </button>
    </template>
  </BaseModal>

  <Teleport to="body">
    <Transition
      enter-active-class="transition-all duration-200"
      enter-from-class="opacity-0 translate-y-2"
      leave-active-class="transition-all duration-150"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div
        v-if="deleteFolderSuccess"
        class="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-[var(--radius)] bg-[var(--surface)] border border-[var(--border)] shadow-lg text-[13px] text-[var(--fg)]"
      >
        <Check :size="15" class="text-[var(--success)] shrink-0" />
        Folder deleted
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Trash2, Check } from '@lucide/vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { filters, folders } = useDashboardContext()

const deletingFolderId = folders.deletingFolderId
const deleteFolderSuccess = folders.deleteFolderSuccess
const foldersList = computed(() => folders.folders.value ?? [])

const message = computed(() => {
  const folder = foldersList.value.find(f => f.id === deletingFolderId.value)
  const count = folder ? (filters.folderPromptCounts.value[folder.id] ?? 0) : 0
  const name = folder?.name ?? 'this folder'
  const promptsNote = count > 0 ? ` and its ${count} prompt${count === 1 ? '' : 's'}` : ''
  return `"${name}"${promptsNote} will be permanently deleted. This action cannot be undone.`
})
</script>
