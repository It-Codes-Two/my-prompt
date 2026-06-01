<template>
  <div class="relative">
    <div class="flex items-center gap-2 px-3.5 py-3 border-b border-ext bg-(--sidebar-bg)">
      <button
        @click="pop"
        class="flex items-center justify-center bg-transparent border-none text-ext-muted hover:text-ext-fg p-0.5 shrink-0"
      >
        <ArrowLeft :size="16" />
      </button>
      <span class="text-[14px] font-semibold text-ext-fg">Save to...</span>
    </div>

    <div v-if="loading" class="flex items-center justify-center gap-2 p-5 text-ext-muted text-[13px]">
      <Loader2 :size="14" class="animate-spin" />
      Loading...
    </div>

    <p v-else-if="error" class="px-3.5 py-3 text-[12px] text-ext-danger">{{ error }}</p>

    <div v-else>
      <button
        @click="save(null)"
        :disabled="saving"
        class="flex items-center gap-2.5 w-full bg-transparent border-none border-b border-ext px-3.5 py-3 text-[13px] text-ext-2 text-left hover:bg-ext-hover disabled:opacity-50 transition-colors"
      >
        <FileText :size="15" class="shrink-0 text-ext-muted" />
        No folder
      </button>

      <button
        v-for="folder in folders"
        :key="folder.id"
        @click="save(folder.id)"
        :disabled="saving"
        class="flex items-center gap-2.5 w-full bg-transparent border-none border-b border-ext px-3.5 py-3 text-[13px] text-ext-fg text-left hover:bg-ext-hover disabled:opacity-50 transition-colors"
      >
        <Folder :size="15" class="shrink-0 text-ext-muted" />
        {{ folder.name }}
      </button>

      <p v-if="folders.length === 0" class="px-3.5 py-4 text-[12px] text-ext-muted text-center leading-relaxed">
        No folders yet. The prompt will be saved without a folder.
      </p>
    </div>

    <p v-if="saving" class="px-3.5 py-2.5 text-[12px] text-ext-muted text-center">
      Saving...
    </p>

    <!-- Upgrade overlay -->
    <div
      v-if="showUpgrade"
      class="absolute inset-0 bg-(--bg)/90 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div class="bg-ext-surface border border-ext rounded-ext-sm p-4 flex flex-col gap-3">
        <div>
          <p class="text-[13px] font-semibold text-ext-fg">Limit reached</p>
          <p class="text-[11px] text-ext-muted mt-1 leading-relaxed">
            The Free plan allows up to 5 prompts. Upgrade to Pro for unlimited.
          </p>
        </div>
        <div class="flex gap-2">
          <button
            @click="showUpgrade = false"
            class="flex-1 bg-transparent border border-ext rounded-ext-sm py-2 text-[12px] text-ext-fg hover:bg-ext-hover transition-colors"
          >
            Cancel
          </button>
          <button
            @click="openWebApp"
            class="flex-1 border-none rounded-ext-sm py-2 text-[12px] font-medium text-white hover:opacity-90 transition-opacity"
            style="background: var(--ext-accent)"
          >
            Go Pro →
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ArrowLeft, Folder, FileText, Loader2 } from '@lucide/vue'
import { usePopupNavigation } from '../composables/usePopupNavigation'
import { currentUser } from '../composables/useExtensionAuth'
import { getFolders, saveNewPrompt, getUserPlan, getPromptsCount } from '../composables/useExtensionFirestore'
import type { FolderWithId } from '../composables/useExtensionFirestore'

const FREE_PLAN_MAX_PROMPTS = 5

const props = defineProps<{
  currentText: string
}>()

const { pop } = usePopupNavigation()
const folders = ref<FolderWithId[]>([])
const loading = ref(true)
const saving = ref(false)
const error = ref('')
const showUpgrade = ref(false)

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

async function save(folderId: string | null) {
  const uid = currentUser.value?.uid
  if (!uid || saving.value) return

  const userPlan = await getUserPlan(uid)
  if (userPlan === 'free') {
    const count = await getPromptsCount(uid)
    if (count >= FREE_PLAN_MAX_PROMPTS) {
      showUpgrade.value = true
      return
    }
  }

  saving.value = true
  error.value = ''
  try {
    const title = props.currentText.slice(0, 60).trim() || 'Untitled prompt'
    await saveNewPrompt(uid, folderId, title, props.currentText)
    window.close()
  } catch {
    error.value = 'Failed to save. Please try again.'
    saving.value = false
  }
}

function openWebApp() {
  window.open('https://app.myprompt.app/settings?section=subscription', '_blank')
  window.close()
}
</script>
