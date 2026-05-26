<template>
  <div class="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 border-b border-[var(--border)] last:border-0">
    <div class="min-w-0 flex-1">
      <div class="text-[14px] text-[var(--fg)]">{{ label }}</div>
      <p v-if="description" class="text-[12px] text-[var(--muted)] mt-0.5 leading-relaxed">{{ description }}</p>
    </div>
    <div class="shrink-0 self-start sm:self-center">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  description?: string
}>()
</script>
