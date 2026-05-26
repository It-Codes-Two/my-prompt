<template>
  <div>
    <div class="px-3 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
      Community
    </div>

    <RouterLink
      v-for="item in navItems"
      :key="item.section"
      :to="item.route"
      :class="navLinkClass(isNavActive(item.section))"
    >
      <component :is="item.icon" :size="18" class="shrink-0" />
      {{ item.label }}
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
import { Folder } from '@lucide/vue'
import { COMMUNITY_NAV_ITEMS, type CommunitySection } from '@/constants/communityNav'
import { useCommunityContext } from '@/composables/community/useCommunityContext'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'

const route = useRoute()
const { data } = useCommunityContext()
const { featuredRoute, trendingRoute, tagRoute } = useCommunityRoutes()

const categoriesWithCounts = data.categoriesWithCounts

const navItems = computed(() =>
  COMMUNITY_NAV_ITEMS.map(item => ({
    ...item,
    route: item.section === 'trending' ? trendingRoute.value : featuredRoute.value,
  })),
)

const activeTag = computed(() =>
  typeof route.params.tag === 'string' ? route.params.tag : undefined,
)

const isPromptDetail = computed(() =>
  route.name === 'community-prompt' || route.name === 'dashboard-community-prompt',
)

function isNavActive(section: CommunitySection): boolean {
  if (isPromptDetail.value || activeTag.value) return false
  if (section === 'trending') {
    return route.name === 'community-trending' || route.name === 'dashboard-community-trending'
  }
  return route.name === 'community' || route.name === 'dashboard-community'
}

function isCategoryActive(slug: string): boolean {
  return activeTag.value === slug
}

function navLinkClass(active: boolean): string {
  const base = 'w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] transition-colors text-left no-underline'
  return active
    ? `${base} bg-[var(--accent-bg)] text-[var(--accent)] font-medium`
    : `${base} text-[var(--fg)] hover:bg-[var(--hover)]`
}
</script>
