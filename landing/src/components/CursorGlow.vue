<template>
  <div
    class="fixed pointer-events-none z-50 rounded-full blur-[80px] opacity-15 transition-transform duration-150 ease-out"
    :style="{
      width: '320px',
      height: '320px',
      background: 'var(--accent)',
      top: 0,
      left: 0,
      transform: `translate(${x - 160}px, ${y - 160}px)`,
    }"
  />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const x = ref(-400)
const y = ref(-400)

function onMouseMove(e: MouseEvent) {
  x.value = e.clientX
  y.value = e.clientY
}

onMounted(() => window.addEventListener('mousemove', onMouseMove))
onUnmounted(() => window.removeEventListener('mousemove', onMouseMove))
</script>
