import { computed } from 'vue'
import { useUserProfile } from '@/composables/data/useUserProfile'
import { usePrompts } from '@/composables/data/usePrompts'
import { useFolders } from '@/composables/data/useFolders'

export const PLAN_LIMITS = {
  free: { maxPrompts: 5, maxFolders: 1 },
  pro: { maxPrompts: Infinity, maxFolders: Infinity },
} as const

export type PlanTier = 'free' | 'pro'

export function usePlan() {
  const { profile } = useUserProfile()
  const { prompts } = usePrompts()
  const { folders } = useFolders()

  const plan = computed<PlanTier>(() => profile.value?.plan ?? 'free')
  const isPro = computed(() => plan.value === 'pro')
  const limits = computed(() => PLAN_LIMITS[plan.value])

  const canCreatePrompt = computed(
    () => (prompts.value?.length ?? 0) < limits.value.maxPrompts,
  )
  const canCreateFolder = computed(
    () => (folders.value?.length ?? 0) < limits.value.maxFolders,
  )

  const promptUsage = computed(() => ({
    current: prompts.value?.length ?? 0,
    max: limits.value.maxPrompts,
  }))
  const folderUsage = computed(() => ({
    current: folders.value?.length ?? 0,
    max: limits.value.maxFolders,
  }))

  return { plan, isPro, limits, canCreatePrompt, canCreateFolder, promptUsage, folderUsage }
}
