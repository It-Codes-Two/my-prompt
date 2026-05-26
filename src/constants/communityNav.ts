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
    label: 'In evidenza',
    description: 'I prompt più recenti dalla community.',
  },
  {
    section: 'trending',
    routeName: 'community-trending',
    icon: Flame,
    label: 'Più usati',
    description: 'Classifica per copie e salvataggi.',
  },
]

export const COMMUNITY_MY_PROMPTS = {
  icon: Bookmark,
  label: 'I miei prompt',
  descriptionGuest: 'Accedi per gestire la tua libreria privata.',
  descriptionAuth: 'Vai alla tua libreria personale.',
} as const
