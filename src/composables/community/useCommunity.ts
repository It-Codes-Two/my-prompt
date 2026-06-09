import { ref, computed, watch, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { findCategoryBySlug } from '@/constants/communityCategories'
import { COMMUNITY_NAV_ITEMS, type CommunitySection } from '@/constants/communityNav'
import { usePublicPrompts } from './usePublicPrompts'
import { useCommunityExplore } from './useCommunityExplore'
import { useCommunityLayout } from './useCommunityLayout'
import type { CommunityContext, CommunitySortMode } from './types'
import type { PublicPromptWithId } from './usePublicPrompts'

function usageScore(prompt: PublicPromptWithId): number {
  return (prompt.copyCount ?? 0) + (prompt.forkCount ?? 0) * 2
}

function filterBySearch(prompts: PublicPromptWithId[], query: string): PublicPromptWithId[] {
  const search = query.trim().toLowerCase()
  if (!search) return prompts
  return prompts.filter(p => {
    const haystack = `${p.title} ${p.description} ${(p.tags ?? []).join(' ')}`.toLowerCase()
    return haystack.includes(search)
  })
}

export function useCommunity(): CommunityContext {
  const route = useRoute()
  const router = useRouter()
  const layout = useCommunityLayout()
  const { publicPrompts, pending } = usePublicPrompts()
  const { categoriesWithCounts } = useCommunityExplore({ prompts: publicPrompts })

  const searchQuery = ref('')
  const sortMode = ref<CommunitySortMode>('trending')

  watch(
    () => route.query.q,
    q => {
      searchQuery.value = typeof q === 'string' ? q : ''
    },
    { immediate: true },
  )

  let searchTimer: ReturnType<typeof setTimeout> | undefined
  onUnmounted(() => { if (searchTimer) clearTimeout(searchTimer) })
  watch(searchQuery, value => {
    if (searchTimer) clearTimeout(searchTimer)
    searchTimer = setTimeout(() => {
      const nextQuery = { ...route.query }
      const trimmed = value.trim()
      if (trimmed) nextQuery.q = trimmed
      else delete nextQuery.q
      router.replace({ query: nextQuery })
    }, 250)
  })

  const section = computed<CommunitySection>(() => 'featured')

  const categorySlug = computed(() => {
    if (route.name !== 'community-tag' && route.name !== 'dashboard-community-tag') return undefined
    const tag = route.params.tag
    return typeof tag === 'string' ? tag : undefined
  })

  const category = computed(() =>
    categorySlug.value ? findCategoryBySlug(categorySlug.value) : undefined,
  )

  const isSearchActive = computed(() => searchQuery.value.trim().length > 0)

  const sectionMeta = computed(() =>
    COMMUNITY_NAV_ITEMS.find(item => item.section === section.value) ?? COMMUNITY_NAV_ITEMS[0]!,
  )

  const sectionTitle = computed(() => {
    if (route.name === 'community-prompt' || route.name === 'dashboard-community-prompt') {
      return 'Prompt detail'
    }
    if (isSearchActive.value) return 'Search results'
    if (category.value) return category.value.label
    return sectionMeta.value.label
  })

  const sectionDescription = computed(() => {
    if (route.name === 'community-prompt' || route.name === 'dashboard-community-prompt') {
      return 'Read, customize, and save this prompt.'
    }
    if (isSearchActive.value) {
      return searchQuery.value.trim()
        ? `Prompts matching "${searchQuery.value.trim()}".`
        : 'Search by title, description, or tag.'
    }
    if (category.value) return category.value.description
    return sectionMeta.value.description
  })

  const displayPrompts = computed(() => {
    let list = publicPrompts.value ?? []

    if (categorySlug.value && category.value) {
      list = list.filter(p =>
        (p.tags ?? []).some(tag => tag.toLowerCase() === category.value!.label.toLowerCase()),
      )
    }

    if (sortMode.value === 'top-rated') {
      list = [...list].sort((a, b) => (b.avgRating ?? 0) - (a.avgRating ?? 0))
    } else {
      list = [...list].sort((a, b) => usageScore(b) - usageScore(a))
    }

    return filterBySearch(list, searchQuery.value)
  })

  return {
    layout,
    navigation: {
      section,
      categorySlug,
      category,
      isSearchActive,
      sectionTitle,
      sectionDescription,
    },
    data: {
      publicPrompts,
      pending,
      searchQuery,
      sortMode,
      displayPrompts,
      categoriesWithCounts,
    },
  }
}
