export interface CommunityCategory {
  slug: string
  label: string
  description: string
}

export const COMMUNITY_CATEGORIES: CommunityCategory[] = [
  {
    slug: 'writing',
    label: 'Writing',
    description: 'Email, blog, copy, and written content',
  },
  {
    slug: 'code',
    label: 'Code',
    description: 'Debug, review, and technical explanations',
  },
  {
    slug: 'marketing',
    label: 'Marketing',
    description: 'Ads, social, and landing pages',
  },
  {
    slug: 'productivity',
    label: 'Productivity',
    description: 'Planning, meetings, and organization',
  },
  {
    slug: 'study',
    label: 'Study',
    description: 'Explanations, quizzes, and review',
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
