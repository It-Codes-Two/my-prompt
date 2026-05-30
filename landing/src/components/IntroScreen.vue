<template>
  <!-- Top curtain -->
  <div class="bar bar-top" :class="{ splitting }" />

  <!-- Bottom curtain -->
  <div class="bar bar-bottom" :class="{ splitting }" />

  <!-- "/" centrata sopra i due pannelli -->
  <span class="slash" :class="{ visible: slashVisible, fading: slashFading }">/</span>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const emit = defineEmits<{ heroReady: []; done: [] }>()

const slashVisible = ref(false)
const slashFading  = ref(false)
const splitting    = ref(false)

const timers: ReturnType<typeof setTimeout>[] = []

function wait(ms: number) {
  return new Promise<void>(resolve => timers.push(setTimeout(resolve, ms)))
}

onMounted(async () => {
  document.body.style.overflow = 'hidden'

  await wait(80)
  slashVisible.value = true       // "/" appare (250ms)

  await wait(820)
  splitting.value = true          // pannelli si aprono (680ms)
  emit('heroReady')               // testo esce dal centro in sincronia

  await wait(120)
  slashFading.value = true        // "/" sparisce mentre i pannelli si allontanano

  await wait(620)
  emit('done')
})

onUnmounted(() => {
  timers.forEach(clearTimeout)
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* Pannello superiore — copre la metà alta dello schermo */
.bar-top {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 50vh;
  background: var(--bg);
  z-index: 99;
  transition: transform 680ms cubic-bezier(0.76, 0, 0.24, 1);
}

.bar-top.splitting {
  transform: translateY(-100%);
}

/* Pannello inferiore — copre la metà bassa */
.bar-bottom {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50vh;
  background: var(--bg);
  z-index: 99;
  transition: transform 680ms cubic-bezier(0.76, 0, 0.24, 1);
}

.bar-bottom.splitting {
  transform: translateY(100%);
}

/* "/" sopra i pannelli */
.slash {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 100;
  font-size: clamp(100px, 18vw, 220px);
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
  pointer-events: none;
  user-select: none;
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.85);
  transition: opacity 250ms ease, transform 250ms ease;
}

.slash.visible {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.slash.fading {
  opacity: 0;
  transition: opacity 350ms ease;
}
</style>
