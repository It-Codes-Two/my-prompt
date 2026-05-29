<template>
  <div>
    <div class="flex items-center gap-2 px-3.5 py-3 border-b border-ext bg-(--sidebar-bg)">
      <button
        @click="pop"
        class="flex items-center justify-center bg-transparent border-none text-ext-muted hover:text-ext-fg p-0.5 shrink-0"
      >
        <ArrowLeft :size="16" />
      </button>
      <span class="text-[14px] font-semibold text-ext-fg truncate">{{ folderName ?? 'Prompts' }}</span>
    </div>

    <div v-if="loading" class="flex items-center justify-center gap-2 p-5 text-ext-muted text-[13px]">
      <Loader2 :size="14" class="animate-spin" />
      Loading...
    </div>

    <p v-else-if="error" class="px-3.5 py-3 text-[12px] text-ext-danger">{{ error }}</p>

    <div v-else>
      <button
        v-for="prompt in prompts"
        :key="prompt.id"
        @click="handleSelect(prompt)"
        class="flex flex-col items-start w-full bg-transparent border-none border-b border-ext px-3.5 py-3 text-left hover:bg-ext-hover transition-colors"
        :class="extractVariables(prompt.content).length > 0 ? 'border-l-[3px] border-l-[var(--accent)]' : ''"
      >
        <span class="text-[13px] font-medium text-ext-fg leading-snug">{{ prompt.title }}</span>
        <span
          v-if="extractVariables(prompt.content).length > 0"
          class="flex items-center gap-1 text-[11px] text-ext-accent mt-1"
        >
          <Braces :size="11" />
          {{ extractVariables(prompt.content).length }}
          {{ extractVariables(prompt.content).length === 1 ? 'variable' : 'variables' }}
        </span>
      </button>

      <p v-if="prompts.length === 0" class="px-3.5 py-5 text-[13px] text-ext-muted text-center">
        No prompts in this section.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ArrowLeft, Braces, Loader2 } from '@lucide/vue'
import { usePopupNavigation } from '../composables/usePopupNavigation'
import { currentUser } from '../composables/useExtensionAuth'
import { getPrompts } from '../composables/useExtensionFirestore'
import { injectTextToActiveTab } from '../composables/useContentScript'
import { extractVariables } from '@shared/utils/promptVariables'
import type { PromptWithId } from '../composables/useExtensionFirestore'

const props = defineProps<{
  folderId: string | null
  folderName?: string
}>()

const { pop, push } = usePopupNavigation()
const prompts = ref<PromptWithId[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  const uid = currentUser.value?.uid
  if (!uid) return
  try {
    prompts.value = await getPrompts(uid, props.folderId)
  } catch {
    error.value = 'Failed to load prompts'
  } finally {
    loading.value = false
  }
})

async function handleSelect(prompt: PromptWithId) {
  const vars = extractVariables(prompt.content)
  if (vars.length > 0) {
    push('VariablesView', { prompt: prompt as unknown as Record<string, unknown> })
    return
  }
  const result = await injectTextToActiveTab(prompt.content)
  if (result.success) {
    window.close()
  } else {
    error.value = result.error ?? 'Failed to inject prompt'
  }
}
</script>
