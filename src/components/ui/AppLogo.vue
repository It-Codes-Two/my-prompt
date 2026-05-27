<template>
  <span class="inline-flex shrink-0 items-center">
    <img
      :src="LOGO_SRC[variant].dark"
      alt="MyPrompt"
      :class="[resolvedClass, 'block [html[data-theme=light]_&]:hidden']"
    />
    <img
      :src="LOGO_SRC[variant].light"
      alt=""
      aria-hidden="true"
      :class="[resolvedClass, 'hidden [html[data-theme=light]_&]:block']"
    />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { LOGO_SRC, type LogoVariant } from '@/constants/branding'

const props = withDefaults(
  defineProps<{
    variant?: LogoVariant
    imgClass?: string
  }>(),
  { variant: 'full' },
)

const resolvedClass = computed(
  () => props.imgClass ?? (props.variant === 'mark' ? 'h-7 w-7 object-contain' : 'h-7 w-auto'),
)
</script>
