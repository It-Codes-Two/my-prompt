<template>
  <BaseModal
    :open="open"
    title="Pubblica in Community"
    :icon="Globe"
    icon-bg-class="bg-[var(--accent-bg)]"
    icon-class="text-[var(--accent)]"
    :dismissible="!publishing"
    @close="$emit('close')"
  >
    <div class="flex flex-col gap-3 text-left -mt-1">
      <p class="text-[13px] text-[var(--muted)] leading-relaxed">
        Il prompt sarà visibile a tutti su <span class="font-mono text-[12px] text-[var(--fg)]">/p/{{ slugPreview }}</span>. Puoi rimuoverlo in qualsiasi momento.
      </p>

      <div class="flex flex-col gap-1.5">
        <label class="text-[12px] font-medium text-[var(--fg-secondary)]">
          Descrizione breve
        </label>
        <textarea
          :value="modelValue"
          rows="3"
          maxlength="180"
          placeholder="A cosa serve questo prompt? Una frase basta."
          class="w-full px-3 py-2.5 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none resize-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15 transition-all"
          @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
        />
        <div class="flex items-center justify-between text-[11px] text-[var(--muted)]">
          <span>{{ modelValue.length }}/180</span>
        </div>
      </div>

      <p v-if="error" class="text-[12px] text-[var(--danger)]">{{ error }}</p>
    </div>

    <template #actions>
      <button
        type="button"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] text-[13px] font-medium hover:bg-[var(--hover)] transition-colors cursor-pointer disabled:opacity-50"
        :disabled="publishing"
        @click="$emit('close')"
      >
        Annulla
      </button>
      <button
        type="button"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
        :disabled="publishing"
        @click="$emit('confirm')"
      >
        {{ publishing ? 'Pubblicazione...' : 'Pubblica' }}
      </button>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { Globe } from '@lucide/vue'
import BaseModal from '@/components/ui/BaseModal.vue'

defineProps<{
  open: boolean
  modelValue: string
  slugPreview: string
  publishing: boolean
  error: string | null
}>()

defineEmits<{
  'update:modelValue': [value: string]
  close: []
  confirm: []
}>()
</script>
