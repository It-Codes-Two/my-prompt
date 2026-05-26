<template>
  <div class="flex flex-col items-center justify-center text-center px-6 py-16 max-w-md mx-auto">
    <component :is="icon" :size="40" class="mb-4 text-[var(--muted)] opacity-50 shrink-0" />
    <h3 class="text-[18px] font-semibold tracking-[-0.02em] text-[var(--fg)] mb-2">
      {{ title }}
    </h3>
    <p class="text-[14px] text-[var(--muted)]">
      {{ message }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { Sparkles } from '@lucide/vue'
import type { LucideIcon } from '@lucide/vue'

withDefaults(
  defineProps<{
    title: string
    message: string
    icon?: LucideIcon
  }>(),
  { icon: () => Sparkles },
)
</script>
