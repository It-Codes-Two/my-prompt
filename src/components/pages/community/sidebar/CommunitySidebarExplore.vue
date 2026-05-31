<template>
  <div>
    <RouterLink
      id="tour-community"
      :to="featuredRoute"
      :class="navLinkClass(isExploreActive)"
    >
      <Sparkles :size="18" class="shrink-0" />
      Explore
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Sparkles } from '@lucide/vue'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'

const route = useRoute()
const { featuredRoute } = useCommunityRoutes()

const isPromptDetail = computed(() => route.name === 'dashboard-community-prompt')

const isExploreActive = computed(() =>
  !isPromptDetail.value &&
  (route.name === 'dashboard-community' || route.name === 'dashboard-community-trending'),
)

function navLinkClass(active: boolean): string {
  const base =
    'w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] transition-colors text-left no-underline'
  return active
    ? `${base} bg-[var(--accent-bg)] text-[var(--accent)] font-medium`
    : `${base} text-[var(--fg)] hover:bg-[var(--hover)]`
}
</script>
