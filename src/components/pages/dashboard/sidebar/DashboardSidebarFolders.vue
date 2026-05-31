<template>
  <div v-if="isLoggedIn">
    <div class="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
      Folders
    </div>

    <button
      type="button"
      class="w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] text-[var(--accent)] hover:bg-[var(--hover)] cursor-pointer transition-colors text-left"
      @click="folders.startCreateFolder()"
    >
      <FolderPlus :size="18" class="shrink-0" />
      New folder
    </button>

    <div v-if="isCreatingFolder" class="px-2 py-1.5">
      <input
        ref="folderInputRef"
        v-model="newFolderName"
        type="text"
        placeholder="Folder name..."
        class="w-full px-2.5 py-1.5 text-[13px] rounded-[var(--radius-sm)] border border-[var(--accent)] bg-[var(--bg)] text-[var(--fg)] outline-none"
        @keydown="folders.handleCreateFolderKeydown($event)"
        @keydown.escape.prevent="folders.cancelCreateFolder()"
      />
      <div class="flex gap-1.5 mt-1.5">
        <button
          type="button"
          class="flex-1 px-2 py-1 text-[11px] rounded-[var(--radius-sm)] bg-[var(--accent)] text-white font-medium cursor-pointer"
          @click="folders.submitCreateFolder()"
        >
          Create
        </button>
        <button
          type="button"
          class="flex-1 px-2 py-1 text-[11px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--muted)] cursor-pointer hover:bg-[var(--hover)]"
          @click="folders.cancelCreateFolder()"
        >
          Cancel
        </button>
      </div>
    </div>

    <div
      v-if="draggingPromptId"
      :class="[
        'mx-1 mb-1 px-3 py-2 rounded-[var(--radius-sm)] border border-dashed text-[12px] transition-colors',
        isDropTargetUncategorized
          ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)]'
          : 'border-[var(--border)] text-[var(--muted)]',
      ]"
      @dragover.prevent="folders.onFolderDragOver(null)"
      @dragleave="folders.onFolderDragLeave()"
      @drop.prevent="folders.onPromptDrop(null, $event)"
    >
      Drag here to remove from folder
    </div>

    <div
      v-for="folder in foldersList"
      :key="folder.id"
      class="group relative"
    >
      <button
        type="button"
        :class="[
          'w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] cursor-pointer transition-colors text-left',
          !isCommunityRoute && activeFolderId === folder.id && !draggingPromptId
            ? 'bg-[var(--accent-bg)] text-[var(--accent)] font-medium'
            : 'text-[var(--fg)] hover:bg-[var(--hover)]',
          draggingPromptId && dropTargetFolderId === folder.id
            ? 'ring-2 ring-[var(--accent)] bg-[var(--accent-bg)]'
            : '',
        ]"
        @click="selectFolder(folder.id)"
        @dragover.prevent="folders.onFolderDragOver(folder.id)"
        @dragleave="folders.onFolderDragLeave()"
        @drop.prevent="folders.onPromptDrop(folder.id, $event)"
      >
        <FolderIcon :size="18" class="shrink-0" />
        <span class="truncate flex-1">{{ folder.name }}</span>
        <span class="text-[11px] text-[var(--muted)] shrink-0 group-hover:hidden">{{ folderPromptCounts[folder.id] ?? 0 }}</span>
      </button>
      <button
        type="button"
        class="absolute right-2 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center justify-center w-6 h-6 rounded-[var(--radius-sm)] text-[var(--muted)] hover:text-[var(--danger)] hover:bg-[var(--danger-bg)] transition-colors cursor-pointer"
        :aria-label="`Delete folder ${folder.name}`"
        @click.stop="folders.requestDeleteFolder(folder.id)"
      >
        <Trash2 :size="13" />
      </button>
    </div>

    <p v-if="draggingPromptId && foldersList.length" class="px-3 py-2 text-[11px] text-[var(--muted)]">
      Drop on a folder to move the prompt
    </p>

    <FolderDeleteModal />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useCurrentUser } from 'vuefire'
import { Folder as FolderIcon, FolderPlus, Trash2 } from '@lucide/vue'
import FolderDeleteModal from './FolderDeleteModal.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'
import { isDashboardCommunityPath } from '@/composables/community/useCommunityRoutes'

const { filters, folders } = useDashboardContext()
const router = useRouter()
const route = useRoute()
const currentUser = useCurrentUser()

const isLoggedIn = computed(() => Boolean(currentUser.value))
const isCommunityRoute = computed(() => isDashboardCommunityPath(route.path))

function selectFolder(id: string) {
  filters.setFolderFilter(id)
  if (route.name !== 'dashboard') router.push({ name: 'dashboard' })
}

const isCreatingFolder = folders.isCreatingFolder
const newFolderName = folders.newFolderName
const draggingPromptId = folders.draggingPromptId
const dropTargetFolderId = folders.dropTargetFolderId
const isDropTargetUncategorized = folders.isDropTargetUncategorized
const activeFolderId = filters.activeFolderId
const folderPromptCounts = filters.folderPromptCounts
const foldersList = computed(() => folders.folders.value ?? [])

const folderInputRef = ref<HTMLInputElement | null>(null)

watch(isCreatingFolder, async open => {
  if (open) {
    await nextTick()
    folderInputRef.value?.focus()
  }
})
</script>
