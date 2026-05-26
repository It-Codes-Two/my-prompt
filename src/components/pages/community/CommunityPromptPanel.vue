<template>
  <PromptPanelShell :has-variables="hasVariables">
    <template #title>
      <h1 class="text-[24px] lg:text-[26px] font-semibold tracking-[-0.02em] leading-tight text-[var(--fg)] truncate">
        {{ prompt.title || 'Senza titolo' }}
      </h1>
      <p v-if="prompt.description" class="text-[13px] text-[var(--muted)] mt-1 line-clamp-2">
        {{ prompt.description }}
      </p>
    </template>

    <template #meta>
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-[11px] text-[var(--muted)] inline-flex items-center gap-1">
          <User :size="12" />
          {{ prompt.authorName }}
        </span>
        <span
          v-for="tag in prompt.tags"
          :key="tag"
          class="px-2 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] text-[10px] font-medium"
        >
          {{ tag }}
        </span>
      </div>
    </template>

    <template #actions>
      <button type="button" :class="copyBtnClass" @click="$emit('copy')">
        <Check v-if="copySuccess" :size="15" class="shrink-0" />
        <Copy v-else :size="15" class="shrink-0" />
        {{ copySuccess ? 'Copiato' : 'Copia' }}
      </button>
      <button
        type="button"
        :class="saveBtnClass"
        :disabled="saving"
        @click="$emit('save')"
      >
        <Check v-if="saveSuccess" :size="15" class="shrink-0" />
        <Loader2 v-else-if="saving" :size="15" class="animate-spin shrink-0" />
        <Library v-else :size="15" class="shrink-0" />
        <span>{{ saveBtnLabel }}</span>
      </button>
    </template>

    <template v-if="!isLoggedIn" #hint>
      <p class="text-[12px] text-[var(--muted)]">
        Accedi per salvare questo prompt in
        <span class="text-[var(--accent)] font-medium">I miei prompt</span>
        e riutilizzarlo quando vuoi.
      </p>
    </template>

    <template #variables>
      <div class="space-y-2.5">
        <div v-for="v in variables" :key="v" class="flex flex-col gap-1">
          <label class="text-[10px] font-mono text-[var(--accent)]">&#123;&#123;{{ v }}&#125;&#125;</label>
          <input
            :value="variableValues[v] ?? ''"
            type="text"
            :placeholder="`Valore per ${v}`"
            class="w-full px-2.5 py-1.5 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] outline-none focus:border-[var(--accent)]"
            @input="onVariableInput(v, $event)"
          />
        </div>
      </div>
    </template>

    <template v-if="preview" #preview>
      <p class="text-[12px] leading-relaxed text-[var(--fg-secondary)] whitespace-pre-wrap">{{ preview }}</p>
    </template>

    <template #content>
      <div class="flex-1 min-h-0 overflow-y-auto p-4">
        <p class="text-[14px] leading-[1.7] text-[var(--fg)] whitespace-pre-wrap">{{ prompt.content }}</p>
      </div>
    </template>
  </PromptPanelShell>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Check, Copy, Library, Loader2, User } from '@lucide/vue'
import PromptPanelShell from '@/components/pages/prompt/PromptPanelShell.vue'
import type { PublicPrompt } from '@/types'

const props = defineProps<{
  prompt: PublicPrompt
  variables: string[]
  variableValues: Record<string, string>
  preview: string
  copySuccess: boolean
  saveSuccess: boolean
  saving: boolean
  isLoggedIn: boolean
}>()

const emit = defineEmits<{
  copy: []
  save: []
  'update:variableValues': [value: Record<string, string>]
}>()

const hasVariables = computed(() => props.variables.length > 0)

const saveBtnLabel = computed(() => {
  if (props.saveSuccess) return 'Salvato'
  if (props.saving) return 'Salvataggio...'
  return 'Salva nei miei prompt'
})

const copyBtnClass = computed(() => [
  'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-sm)] text-[13px] font-medium border transition-all duration-200 cursor-pointer',
  props.copySuccess
    ? 'bg-[var(--success-bg)] text-[var(--success)] border-[var(--success)]/30'
    : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--border)] hover:bg-[var(--hover)]',
])

const saveBtnClass = computed(() => [
  'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-sm)] text-[13px] font-semibold transition-all duration-200 cursor-pointer',
  props.saveSuccess
    ? 'bg-[var(--success-bg)] text-[var(--success)] border border-[var(--success)]/30'
    : 'bg-[var(--accent)] text-white hover:opacity-90',
])

function onVariableInput(name: string, event: Event) {
  const value = (event.target as HTMLInputElement).value
  emit('update:variableValues', { ...props.variableValues, [name]: value })
}
</script>
