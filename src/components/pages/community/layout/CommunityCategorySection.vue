<template>
  <section v-if="topPrompts.length">
    <div class="flex items-end justify-between gap-4 mb-4">
      <div>
        <h2 class="text-[18px] font-bold tracking-[-0.02em] text-[var(--fg)]">
          {{ category.label }}
        </h2>
        <p class="text-[13px] text-[var(--muted)] mt-0.5">{{ category.description }}</p>
      </div>
      <RouterLink
        :to="tagRoute(category.slug)"
        class="shrink-0 text-[13px] font-medium text-[var(--accent)] hover:opacity-80 transition-opacity no-underline whitespace-nowrap"
      >
        View all {{ category.count }} →
      </RouterLink>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      <CommunityPromptCard v-for="p in topPrompts" :key="p.id" :prompt="p" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PublicPromptWithId } from '@/composables/community/usePublicPrompts'
import type { CommunityCategory } from '@/constants/communityCategories'
import { promptMatchesCategory } from '@/constants/communityCategories'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'
import CommunityPromptCard from '@/components/pages/community/prompt/CommunityPromptCard.vue'

const props = defineProps<{
  category: CommunityCategory & { count: number }
  prompts: PublicPromptWithId[]
}>()

const { tagRoute } = useCommunityRoutes()

const topPrompts = computed(() => {
  return props.prompts
    .filter(p => promptMatchesCategory(p.tags, props.category.slug))
    .sort((a, b) => {
      const scoreA = (a.copyCount ?? 0) + (a.forkCount ?? 0) * 2
      const scoreB = (b.copyCount ?? 0) + (b.forkCount ?? 0) * 2
      return scoreB - scoreA
    })
    .slice(0, 3)
})
</script>
