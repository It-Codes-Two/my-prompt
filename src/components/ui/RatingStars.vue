<template>
  <div class="flex items-center gap-0.5">
    <button
      v-for="n in 5"
      :key="n"
      type="button"
      :disabled="!interactive"
      :class="[
        'transition-colors',
        interactive ? 'cursor-pointer' : 'cursor-default',
      ]"
      @click="interactive && $emit('rate', n)"
      @mouseenter="interactive && (hovered = n)"
      @mouseleave="interactive && (hovered = 0)"
    >
      <Star
        :size="size"
        :class="[
          (hovered || modelValue) >= n ? 'text-[var(--accent)] fill-[var(--accent)]' : 'text-[var(--border)]',
          'transition-colors',
        ]"
      />
    </button>
    <span v-if="showCount && count > 0" class="ml-1.5 text-[12px] text-[var(--muted)]">
      ({{ count }})
    </span>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Star } from '@lucide/vue'

withDefaults(defineProps<{
  modelValue: number
  interactive?: boolean
  size?: number
  count?: number
  showCount?: boolean
}>(), {
  interactive: false,
  size: 16,
  count: 0,
  showCount: false,
})

defineEmits<{ rate: [score: number] }>()

const hovered = ref(0)
</script>
