<template>
  <div v-if="score > 0" class="flex items-center gap-3 mt-2">
    <div class="flex gap-1">
      <div
        v-for="n in 4"
        :key="n"
        :class="[
          'w-8 h-1 rounded-full transition-colors duration-300',
          n <= score ? segmentColor : 'bg-[var(--border)]',
        ]"
      />
    </div>
    <span class="text-[11px] text-[var(--muted)]">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
import { toRef } from 'vue'
import { usePasswordStrength } from '@/composables/auth/usePasswordStrength'

const props = defineProps<{ password: string }>()

const { score, label, segmentColor } = usePasswordStrength(toRef(props, 'password'))
</script>
