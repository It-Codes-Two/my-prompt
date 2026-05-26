<template>
  <div class="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]">
    <AppHeader />
    <main class="flex-1 min-h-0">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/pages/AppHeader.vue'
</script>
