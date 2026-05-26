import { useResizablePanel } from '@/composables/ui/useResizablePanel'
import { useSidebarDrawer } from '@/composables/ui/useSidebarDrawer'
import type { CommunityLayoutContext } from './types'

export function useCommunityLayout(): CommunityLayoutContext {
  const drawer = useSidebarDrawer()

  const nav = useResizablePanel({
    storageKey: 'community-nav-width',
    defaultWidth: 280,
    minWidth: 220,
    maxWidth: 400,
  })

  return {
    navWidth: nav.width,
    onNavResizeStart: nav.onResizeStart,
    isDesktop: drawer.isDesktop,
    sidebarOpen: drawer.sidebarOpen,
    openSidebar: drawer.openSidebar,
    closeSidebar: drawer.closeSidebar,
    toggleSidebar: drawer.toggleSidebar,
  }
}
