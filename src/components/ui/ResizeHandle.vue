<template>
  <div
    role="separator"
    aria-orientation="vertical"
    aria-label="Ridimensiona pannello"
    class="absolute top-0 -right-1 z-10 w-2 h-full cursor-col-resize group/handle"
    @pointerdown="$emit('resize-start', $event)"
  >
    <div
      class="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-transparent group-hover/handle:bg-[var(--accent)] group-active/handle:bg-[var(--accent)] transition-colors"
    />
  </div>
</template>

<script setup lang="ts">
defineEmits<{
  'resize-start': [event: PointerEvent]
}>()
</script>
