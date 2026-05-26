<template>
  <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
    <button
      type="button"
      :class="[
        'inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[var(--radius-sm)] text-[13px] font-medium border transition-all duration-200 cursor-pointer',
        copySuccess
          ? 'bg-[var(--success-bg)] text-[var(--success)] border-[var(--success)]/30'
          : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--border)] hover:bg-[var(--hover)]',
      ]"
      @click="$emit('copy')"
    >
      <Check v-if="copySuccess" :size="15" />
      <Copy v-else :size="15" />
      {{ copySuccess ? 'Copiato' : 'Copia prompt' }}
    </button>

    <button
      type="button"
      :class="[
        'inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[var(--radius-sm)] text-[13px] font-semibold transition-all duration-200 cursor-pointer',
        saveSuccess
          ? 'bg-[var(--success-bg)] text-[var(--success)] border border-[var(--success)]/30'
          : 'bg-[var(--accent)] text-white hover:opacity-90',
      ]"
      :disabled="saving"
      @click="$emit('save')"
    >
      <Check v-if="saveSuccess" :size="15" />
      <Loader2 v-else-if="saving" :size="15" class="animate-spin" />
      <Bookmark v-else :size="15" />
      {{ saveLabel }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Bookmark, Check, Copy, Loader2 } from '@lucide/vue'

const props = defineProps<{
  copySuccess: boolean
  saveSuccess: boolean
  saving: boolean
  isLoggedIn: boolean
}>()

defineEmits<{
  copy: []
  save: []
}>()

const saveLabel = computed(() => {
  if (props.saveSuccess) return 'Salvato'
  if (props.saving) return 'Salvataggio...'
  return props.isLoggedIn ? 'Salva nella libreria' : 'Salva nella libreria'
})
</script>
