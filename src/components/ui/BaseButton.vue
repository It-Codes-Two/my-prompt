<template>
  <button
    :type="type ?? 'button'"
    :disabled="disabled || loading"
    :class="[
      'w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-[var(--radius-sm)] border text-sm font-medium cursor-pointer transition-all disabled:opacity-50 disabled:cursor-default',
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
  </button>
</template>

<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'default'
  type?: 'button' | 'submit' | 'reset'
  loading?: boolean
  disabled?: boolean
}>()
</script>
