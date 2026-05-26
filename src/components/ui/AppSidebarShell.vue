<template>
  <div
    v-if="isDesktop"
    class="relative hidden lg:flex shrink-0 h-full"
    :style="{ width: `${width}px`, minWidth: `${width}px` }"
  >
    <slot />
    <ResizeHandle
      v-if="resizable"
      class="hidden lg:block"
      @resize-start="$emit('resize-start', $event)"
    />
  </div>

  <BaseDrawer :open="!isDesktop && open" :aria-label="drawerLabel" @close="$emit('close')">
    <slot />
  </BaseDrawer>
</template>

<script setup lang="ts">
import BaseDrawer from './BaseDrawer.vue'
import ResizeHandle from './ResizeHandle.vue'

defineProps<{
  isDesktop: boolean
  open: boolean
  width: number
  resizable?: boolean
  drawerLabel?: string
}>()

defineEmits<{
  close: []
  'resize-start': [event: PointerEvent]
}>()
</script>
