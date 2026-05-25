<template>
  <button
    :type="type ?? 'button'"
    :disabled="disabled || loading"
    :class="[
      'w-full flex items-center justify-center gap-2 rounded-[var(--radius-sm)] border text-sm font-medium cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed',
      size === 'auth' ? 'py-3 px-4' : 'py-2.5 px-4',
      variant === 'primary'
        ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-semibold hover:brightness-110'
        : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--border)] hover:bg-[var(--hover)]',
    ]"
  >
    <span
      v-if="loading"
      class="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin shrink-0"
    />
    <slot />
    <ArrowRight v-if="showArrow && !loading" :size="16" class="shrink-0 opacity-80" />
  </button>
</template>

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

defineProps<{
  variant?: 'primary' | 'default'
  type?: 'button' | 'submit' | 'reset'
  loading?: boolean
  disabled?: boolean
  showArrow?: boolean
  size?: 'default' | 'auth'
}>()
</script>
