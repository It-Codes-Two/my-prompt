import type { Ref, ComputedRef } from 'vue'
import type { CommunityCategory } from '@/constants/communityCategories'
import type { CommunitySection } from '@/constants/communityNav'
import type { PublicPromptWithId } from './usePublicPrompts'

export interface CommunityLayoutContext {
  navWidth: Ref<number>
  onNavResizeStart: (event: PointerEvent) => void
  isDesktop: Ref<boolean>
  sidebarOpen: Ref<boolean>
  openSidebar: () => void
  closeSidebar: () => void
  toggleSidebar: () => void
}

export interface CommunityNavigationContext {
  section: ComputedRef<CommunitySection>
  categorySlug: ComputedRef<string | undefined>
  category: ComputedRef<CommunityCategory | undefined>
  isSearchActive: ComputedRef<boolean>
  sectionTitle: ComputedRef<string>
  sectionDescription: ComputedRef<string>
}

export type CommunitySortMode = 'trending' | 'top-rated'

export interface CommunityDataContext {
  publicPrompts: ComputedRef<PublicPromptWithId[]>
  pending: Ref<boolean>
  searchQuery: Ref<string>
  sortMode: Ref<CommunitySortMode>
  displayPrompts: ComputedRef<PublicPromptWithId[]>
  categoriesWithCounts: ComputedRef<Array<CommunityCategory & { count: number }>>
}

export interface CommunityContext {
  layout: CommunityLayoutContext
  navigation: CommunityNavigationContext
  data: CommunityDataContext
}
