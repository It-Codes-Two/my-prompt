<template>
  <div class="flex h-screen overflow-hidden bg-[var(--bg)]">
    <CommunitySidebar />
    <div class="flex flex-col flex-1 min-w-0">
      <CommunityTopbar />
      <main class="flex-1 min-h-0 overflow-hidden flex flex-col">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import CommunitySidebar from '@/components/pages/community/sidebar/CommunitySidebar.vue'
import CommunityTopbar from '@/components/pages/community/layout/CommunityTopbar.vue'
import { provideCommunity } from '@/composables/community/useCommunityContext'

provideCommunity()
</script>
