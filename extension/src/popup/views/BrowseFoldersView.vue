<template>
  <div>
    <div class="flex items-center gap-2 px-3.5 py-3 border-b border-ext bg-(--sidebar-bg)">
      <button
        @click="pop"
        class="flex items-center justify-center bg-transparent border-none text-ext-muted hover:text-ext-fg p-0.5 shrink-0"
      >
        <ArrowLeft :size="16" />
      </button>
      <span class="text-[14px] font-semibold text-ext-fg">Browse prompts</span>
    </div>

    <div v-if="loading" class="flex items-center justify-center gap-2 p-5 text-ext-muted text-[13px]">
      <Loader2 :size="14" class="animate-spin" />
      Loading...
    </div>

    <p v-else-if="error" class="px-3.5 py-3 text-[12px] text-ext-danger">{{ error }}</p>

    <div v-else>
      <button
        @click="selectAll"
        class="flex items-center gap-2.5 w-full bg-transparent border-none border-b border-ext px-3.5 py-3 text-[13px] text-ext-2 text-left hover:bg-ext-hover transition-colors"
      >
        <Library :size="15" class="shrink-0 text-ext-muted" />
        All prompts
      </button>

      <button
        v-for="folder in folders"
        :key="folder.id"
        @click="selectFolder(folder)"
        class="flex items-center gap-2.5 w-full bg-transparent border-none border-b border-ext px-3.5 py-3 text-[13px] text-ext-fg text-left hover:bg-ext-hover transition-colors"
      >
        <Folder :size="15" class="shrink-0 text-ext-muted" />
        {{ folder.name }}
      </button>

      <p v-if="folders.length === 0" class="px-3.5 py-4 text-[12px] text-ext-muted text-center leading-relaxed">
        No folders yet.<br />Use "All prompts" to see your library.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ArrowLeft, Folder, Library, Loader2 } from '@lucide/vue'
import { usePopupNavigation } from '../composables/usePopupNavigation'
import { currentUser } from '../composables/useExtensionAuth'
import { getFolders } from '../composables/useExtensionFirestore'
import type { FolderWithId } from '../composables/useExtensionFirestore'

const { pop, push } = usePopupNavigation()
const folders = ref<FolderWithId[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  const uid = currentUser.value?.uid
  if (!uid) return
  try {
    folders.value = await getFolders(uid)
  } catch {
    error.value = 'Failed to load folders'
  } finally {
    loading.value = false
  }
})

function selectAll() {
  push('BrowsePromptsView', { folderId: '__all__', folderName: 'All prompts' })
}

function selectFolder(folder: FolderWithId) {
  push('BrowsePromptsView', { folderId: folder.id, folderName: folder.name })
}
</script>
