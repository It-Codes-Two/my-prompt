<template>
  <div class="flex-1 overflow-y-auto">
    <div class="max-w-5xl mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <header class="mb-6">
        <h1 class="text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-tight text-[var(--fg)] mb-1.5">
          Explore
        </h1>
        <p class="text-[14px] text-[var(--muted)] leading-relaxed">{{ description }}</p>
      </header>

      <!-- Category tabs -->
      <div class="flex items-center gap-1 mb-7 overflow-x-auto pb-1">
        <RouterLink
          :to="allTabRoute"
          :class="tabClass(!categorySlug)"
        >
          All
        </RouterLink>
        <RouterLink
          v-for="cat in categoriesWithCounts"
          :key="cat.slug"
          :to="tagRoute(cat.slug)"
          :class="tabClass(categorySlug === cat.slug)"
        >
          {{ cat.label }}
          <span class="ml-1 tabular-nums opacity-60">{{ cat.count }}</span>
        </RouterLink>
      </div>

      <!-- Loading -->
      <div v-if="pending" class="text-center py-16">
        <p class="text-[14px] text-[var(--muted)]">Loading...</p>
      </div>

      <template v-else-if="heroPrompt">
        <!-- Hero card -->
        <CommunityHeroCard :prompt="heroPrompt" :section="section" class="mb-8" />

        <!-- All tab: top 9 below hero = top 10 total -->
        <template v-if="!categorySlug && belowHeroPrompts.length">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-[15px] font-semibold text-[var(--fg)]">Trending now</h2>
            <span class="text-[12px] text-[var(--muted)] tabular-nums">{{ displayPrompts.length }} prompts</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            <CommunityPromptCard v-for="p in belowHeroPrompts" :key="p.id" :prompt="p" />
          </div>
        </template>

        <!-- Category tab: top 4 after hero (= top 5 total) -->
        <template v-else-if="categorySlug">
          <div v-if="categoryTopPrompts.length" class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            <CommunityPromptCard v-for="p in categoryTopPrompts" :key="p.id" :prompt="p" />
          </div>

          <!-- The rest after top 5 -->
          <template v-if="categoryRestPrompts.length">
            <div class="flex items-center gap-3 mb-5">
              <div class="h-px flex-1 bg-[var(--border)]" />
              <span class="text-[11px] text-[var(--muted)] font-semibold uppercase tracking-wider shrink-0">More</span>
              <div class="h-px flex-1 bg-[var(--border)]" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
              <CommunityPromptCard v-for="p in categoryRestPrompts" :key="p.id" :prompt="p" />
            </div>
          </template>
        </template>
      </template>

      <!-- Empty state -->
      <CommunityEmptyState
        v-else-if="!pending"
        :icon="SearchX"
        :title="emptyTitle"
        :message="emptyMessage"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { SearchX } from '@lucide/vue'
import CommunityHeroCard from '@/components/pages/community/CommunityHeroCard.vue'
import CommunityPromptCard from '@/components/pages/community/CommunityPromptCard.vue'
import CommunityEmptyState from '@/components/pages/community/CommunityEmptyState.vue'
import { useCommunityContext } from '@/composables/community/useCommunityContext'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'

const ALL_LIMIT = 10
const CATEGORY_TOP = 5

const { navigation, data } = useCommunityContext()
const { featuredRoute, trendingRoute, tagRoute } = useCommunityRoutes()

const section = navigation.section
const categorySlug = navigation.categorySlug
const displayPrompts = data.displayPrompts
const pending = data.pending
const categoriesWithCounts = data.categoriesWithCounts

const heroPrompt = computed(() => displayPrompts.value[0])

// All tab: hero + up to 9 more = top 10 total
const belowHeroPrompts = computed(() => displayPrompts.value.slice(1, ALL_LIMIT))

// Category tab: positions 1–4 (= top 5 with hero)
const categoryTopPrompts = computed(() => displayPrompts.value.slice(1, CATEGORY_TOP))

// Category tab: everything after top 5
const categoryRestPrompts = computed(() => displayPrompts.value.slice(CATEGORY_TOP))

// "All" tab navigates to the base section route (no category)
const allTabRoute = computed(() =>
  navigation.section.value === 'trending' ? trendingRoute.value : featuredRoute.value,
)

const description = computed(() => {
  if (navigation.isSearchActive.value) {
    return `Prompts matching "${data.searchQuery.value}".`
  }
  if (navigation.category.value) {
    return navigation.category.value.description
  }
  return 'One featured pick on top, the ten hottest prompts below. Filter above for a category cut.'
})

const emptyTitle = computed(() => {
  if (navigation.isSearchActive.value) return 'No results'
  if (navigation.category.value) return 'No prompts in this category'
  return 'No prompts available'
})

const emptyMessage = computed(() => {
  if (navigation.isSearchActive.value) return 'Try different keywords.'
  if (navigation.category.value) return 'There are no prompts in this category yet.'
  return 'Check back soon.'
})

function tabClass(active: boolean): string {
  const base =
    'flex items-center shrink-0 px-3 py-1.5 rounded-[var(--radius-sm)] text-[13px] font-medium transition-colors no-underline'
  return active
    ? `${base} bg-[var(--accent-bg)] text-[var(--accent)]`
    : `${base} text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)]`
}
</script>
