<template>
  <div id="tour-community" class="px-3 pt-3 pb-1">
    <RouterLink
      :to="{ name: 'dashboard-community' }"
      :class="navLinkClass"
    >
      <Globe :size="18" class="shrink-0 text-[var(--accent)]" />
      <span class="flex-1">Community</span>
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { Globe } from '@lucide/vue'

const navLinkClass =
  'w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--hover)] transition-colors text-left no-underline'
</script>
