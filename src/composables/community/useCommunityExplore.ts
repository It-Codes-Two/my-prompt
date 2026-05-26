import { computed, type ComputedRef, type Ref } from 'vue'
import {
  COMMUNITY_CATEGORIES,
  findCategoryBySlug,
  promptMatchesCategory,
} from '@/constants/communityCategories'
import type { PublicPromptWithId } from './usePublicPrompts'

interface UseCommunityExploreOptions {
  prompts: Ref<PublicPromptWithId[] | null | undefined> | ComputedRef<PublicPromptWithId[]>
}

export function useCommunityExplore({ prompts }: UseCommunityExploreOptions) {
  const categoriesWithCounts = computed(() =>
    COMMUNITY_CATEGORIES.map(category => ({
      ...category,
      count: (prompts.value ?? []).filter(p =>
        promptMatchesCategory(p.tags, category.slug),
      ).length,
    })),
  )

  function promptsForCategory(categorySlug: string): PublicPromptWithId[] {
    return (prompts.value ?? []).filter(p =>
      promptMatchesCategory(p.tags, categorySlug),
    )
  }

  function categoryMeta(categorySlug: string) {
    return findCategoryBySlug(categorySlug)
  }

  return {
    categoriesWithCounts,
    promptsForCategory,
    categoryMeta,
  }
}
