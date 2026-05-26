import { Bookmark, Flame, Sparkles } from '@lucide/vue'
import type { LucideIcon } from '@lucide/vue'

export type CommunitySection = 'featured' | 'trending'

export interface CommunityNavItem {
  section: CommunitySection
  routeName: string
  icon: LucideIcon
  label: string
  description: string
}

export const COMMUNITY_NAV_ITEMS: CommunityNavItem[] = [
  {
    section: 'featured',
    routeName: 'community',
    icon: Sparkles,
    label: 'Featured',
    description: 'The latest prompts from the community.',
  },
  {
    section: 'trending',
    routeName: 'community-trending',
    icon: Flame,
    label: 'Most used',
    description: 'Ranked by copies and saves.',
  },
]

export const COMMUNITY_MY_PROMPTS = {
  icon: Bookmark,
  label: 'My prompts',
  descriptionGuest: 'Sign in to manage your private library.',
  descriptionAuth: 'Go to your personal library.',
} as const
