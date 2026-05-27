<template>
  <div>
    <RouterLink
      :to="featuredRoute"
      :class="navLinkClass(isExploreActive)"
    >
      <Sparkles :size="18" class="shrink-0" />
      Explore
    </RouterLink>

    <div class="px-3 pt-4 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
      Categories
    </div>

    <RouterLink
      v-for="category in categoriesWithCounts"
      :key="category.slug"
      :to="tagRoute(category.slug)"
      :class="navLinkClass(isCategoryActive(category.slug))"
    >
      <Folder :size="18" class="shrink-0 text-[var(--muted)]" />
      <span class="flex-1 truncate">{{ category.label }}</span>
      <span class="text-[11px] text-[var(--muted)] tabular-nums">{{ category.count }}</span>
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Folder, Sparkles } from '@lucide/vue'
import { useCommunityContext } from '@/composables/community/useCommunityContext'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'

const route = useRoute()
const { data } = useCommunityContext()
const { featuredRoute, tagRoute } = useCommunityRoutes()

const categoriesWithCounts = data.categoriesWithCounts

const activeTag = computed(() =>
  typeof route.params.tag === 'string' ? route.params.tag : undefined,
)

const isPromptDetail = computed(() => route.name === 'dashboard-community-prompt')

const isExploreActive = computed(() =>
  !isPromptDetail.value &&
  !activeTag.value &&
  (route.name === 'dashboard-community' || route.name === 'dashboard-community-trending'),
)

function isCategoryActive(slug: string): boolean {
  return activeTag.value === slug
}

function navLinkClass(active: boolean): string {
  const base =
    'w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] transition-colors text-left no-underline'
  return active
    ? `${base} bg-[var(--accent-bg)] text-[var(--accent)] font-medium`
    : `${base} text-[var(--fg)] hover:bg-[var(--hover)]`
}
</script>
