<template>
  <div class="min-h-[600px]">
    <div class="flex items-center gap-2 px-3.5 py-3 border-b border-ext bg-(--sidebar-bg)">
      <button
        @click="pop"
        class="flex items-center justify-center bg-transparent border-none text-ext-muted hover:text-ext-fg p-0.5 shrink-0"
      >
        <ArrowLeft :size="16" />
      </button>
      <span class="text-[14px] font-semibold text-ext-fg truncate">{{ prompt.title }}</span>
    </div>

    <div class="px-3.5 py-3 flex flex-col gap-3 border-b border-ext">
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
    </div>

    <div class="px-3.5 py-2.5 border-b border-ext bg-ext-surface2 max-h-[90px] overflow-y-auto">
      <p class="text-[11px] text-ext-muted uppercase tracking-wide mb-1">Preview</p>
      <p class="text-[12px] text-ext-2 leading-relaxed whitespace-pre-wrap">{{ preview }}</p>
    </div>

    <p v-if="error" class="px-3.5 py-2 text-[12px] text-ext-danger">{{ error }}</p>

    <div class="px-3.5 py-3">
      <button
        @click="handleInject"
        :disabled="injecting"
        class="w-full bg-ext-accent text-white border-none rounded-ext-sm py-2.5 text-[13px] font-medium transition-opacity disabled:opacity-60"
      >
        {{ injecting ? 'Inserting...' : 'Use this prompt' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowLeft } from '@lucide/vue'
import { usePopupNavigation } from '../composables/usePopupNavigation'
import { injectTextToActiveTab } from '../composables/useContentScript'
import { extractVariables, fillPromptTemplate } from '@shared/utils/promptVariables'
import type { PromptWithId } from '../composables/useExtensionFirestore'

const props = defineProps<{
  prompt: PromptWithId
}>()

const { pop } = usePopupNavigation()

const variables = computed(() => extractVariables(props.prompt.content))

const values = ref<Record<string, string>>(
  Object.fromEntries(
    variables.value.map((v) => [v, props.prompt.variableValues[v] ?? ''])
  )
)

const preview = computed(() => fillPromptTemplate(props.prompt.content, values.value))

const injecting = ref(false)
const error = ref('')

async function handleInject() {
  injecting.value = true
  error.value = ''
  const result = await injectTextToActiveTab(preview.value)
  if (result.success) {
    window.close()
  } else {
    error.value = result.error ?? 'Failed to inject prompt'
    injecting.value = false
  }
}
</script>
