<template>
  <div class="flex flex-col flex-1 min-h-120">
    <div class="flex items-center gap-2 px-3.5 py-3 border-b border-ext bg-(--sidebar-bg) shrink-0">
      <button
        @click="pop"
        class="flex items-center justify-center bg-transparent border-none text-ext-muted hover:text-ext-fg p-0.5 shrink-0"
      >
        <ArrowLeft :size="16" />
      </button>
      <span class="text-[14px] font-semibold text-ext-fg truncate">{{ prompt.title }}</span>
    </div>

    <div class="flex flex-row flex-1 overflow-hidden">
      <!-- Left: editable prompt content -->
      <div class="flex-1 flex flex-col overflow-y-auto border-r border-ext p-3.5">
        <p class="text-[11px] text-ext-muted uppercase tracking-wide mb-2 shrink-0">Prompt</p>
        <textarea
          v-model="editableContent"
          class="w-full flex-1 bg-transparent border-none outline-none resize-none text-[13px] text-ext-2 leading-relaxed min-h-50"
          spellcheck="false"
        />
      </div>

      <!-- Right: variables + action -->
      <div class="w-52.5 shrink-0 flex flex-col gap-3 p-3.5 overflow-y-auto">
        <div v-for="variable in variables" :key="variable">
          <label class="block text-[11px] text-ext-muted uppercase tracking-wide mb-1">
            {{ variable }}
          </label>
          <input
            :value="values[variable] ?? ''"
            @input="values[variable] = ($event.target as HTMLInputElement).value"
            type="text"
            :placeholder="`Value for {{${variable}}}`"
            class="w-full bg-ext-surface border border-ext rounded-ext-sm px-2.5 py-2 text-[13px] text-ext-fg outline-none box-border"
          />
        </div>

        <div class="mt-auto flex flex-col gap-2">
          <p v-if="error" class="text-[12px] text-ext-danger">{{ error }}</p>
          <button
            @click="handleInject"
            :disabled="injecting"
            class="w-full bg-ext-accent text-white border-none rounded-ext-sm py-2.5 text-[13px] font-medium transition-opacity disabled:opacity-60"
          >
            {{ injecting ? 'Inserting...' : 'Use this prompt' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { ArrowLeft } from '@lucide/vue'
import { usePopupNavigation } from '../composables/usePopupNavigation'
import { injectTextToActiveTab } from '../composables/useContentScript'
import { updatePrompt } from '../composables/useExtensionFirestore'
import { extractVariables, fillPromptTemplate } from '@shared/utils/promptVariables'
import type { PromptWithId } from '../composables/useExtensionFirestore'

const props = defineProps<{
  prompt: PromptWithId
}>()

const { pop } = usePopupNavigation()

const editableContent = ref(props.prompt.content)

const variables = computed(() => extractVariables(editableContent.value))

const values = ref<Record<string, string>>(
  Object.fromEntries(
    variables.value.map((v) => [v, props.prompt.variableValues[v] ?? ''])
  )
)

// Keep values in sync when variables change due to content edits
watch(variables, (newVars) => {
  for (const v of newVars) {
    if (!(v in values.value)) values.value[v] = ''
  }
})

const preview = computed(() => fillPromptTemplate(editableContent.value, values.value))

const injecting = ref(false)
const error = ref('')

async function handleInject() {
  injecting.value = true
  error.value = ''
  try {
    await updatePrompt(props.prompt.id, editableContent.value, values.value)
  } catch {
    // non-critical: proceed with injection even if save fails
  }
  const result = await injectTextToActiveTab(preview.value)
  if (result.success) {
    window.close()
  } else {
    error.value = result.error ?? 'Failed to inject prompt'
    injecting.value = false
  }
}
</script>
