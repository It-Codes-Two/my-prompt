import { inject } from 'vue'
import { DashboardKey } from '@/composables/dashboard/useDashboardContext'
import { CommunityKey } from '@/composables/community/useCommunityContext'
import type { DashboardLayoutContext } from '@/composables/dashboard/types'
import type { CommunityLayoutContext } from '@/composables/community/types'

type ShellLayout = Pick<
  DashboardLayoutContext,
  'isDesktop' | 'sidebarOpen' | 'openSidebar' | 'closeSidebar' | 'toggleSidebar'
>

export function useMobileSidebarToggle(): ShellLayout {
  const dashboard = inject(DashboardKey, null)
  const community = inject(CommunityKey, null)
  const layout = dashboard?.layout ?? community?.layout

  if (!layout) {
    throw new Error('useMobileSidebarToggle must be used within a layout provider')
  }

  return layout
}

export function useOptionalMobileSidebarToggle(): ShellLayout | null {
  const dashboard = inject(DashboardKey, null)
  const community = inject(CommunityKey, null)
  return dashboard?.layout ?? community?.layout ?? null
}
