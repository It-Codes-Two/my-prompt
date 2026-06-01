<template>
  <div class="flex flex-col flex-1 min-w-0">
    <CommunityTopbar />

    <div class="flex-1 min-h-0 overflow-hidden flex flex-col">
      <CommunityPromptDetailContent v-if="isPromptDetail" />
      <CommunityMainContent v-else />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import CommunityTopbar from '@/components/pages/community/layout/CommunityTopbar.vue'
import CommunityMainContent from '@/components/pages/community/layout/CommunityMainContent.vue'
import CommunityPromptDetailContent from '@/components/pages/community/prompt/CommunityPromptDetailContent.vue'

const route = useRoute()

const isPromptDetail = computed(() => route.name === 'dashboard-community-prompt')
</script>
