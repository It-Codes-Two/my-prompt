export interface CommunityCategory {
  slug: string
  label: string
  description: string
}

export const COMMUNITY_CATEGORIES: CommunityCategory[] = [
  {
    slug: 'scrittura',
    label: 'Scrittura',
    description: 'Email, blog, copy e contenuti testuali',
  },
  {
    slug: 'codice',
    label: 'Codice',
    description: 'Debug, review e spiegazioni tecniche',
  },
  {
    slug: 'marketing',
    label: 'Marketing',
    description: 'Ads, social e landing page',
  },
  {
    slug: 'produttivita',
    label: 'Produttività',
    description: 'Planning, riunioni e organizzazione',
  },
  {
    slug: 'studio',
    label: 'Studio',
    description: 'Spiegazioni, quiz e ripasso',
  },
]

export function findCategoryBySlug(slug: string): CommunityCategory | undefined {
  return COMMUNITY_CATEGORIES.find(c => c.slug === slug)
}

export function promptMatchesCategory(
  tags: string[] | undefined,
  categorySlug: string,
): boolean {
  const category = findCategoryBySlug(categorySlug)
  if (!category) return false
  const label = category.label.toLowerCase()
  return (tags ?? []).some(tag => tag.toLowerCase() === label)
}
