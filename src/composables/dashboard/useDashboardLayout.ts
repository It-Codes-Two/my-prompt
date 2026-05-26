import { useResizablePanel } from '@/composables/ui/useResizablePanel'
import { useSidebarDrawer } from '@/composables/ui/useSidebarDrawer'
import type { DashboardLayoutContext } from './types'

export function useDashboardLayout(): DashboardLayoutContext {
  const drawer = useSidebarDrawer()

  const nav = useResizablePanel({
    storageKey: 'dashboard-nav-width',
    defaultWidth: 280,
    minWidth: 220,
    maxWidth: 400,
  })

  const list = useResizablePanel({
    storageKey: 'dashboard-list-width',
    defaultWidth: 320,
    minWidth: 260,
    maxWidth: 480,
  })

  return {
    navWidth: nav.width,
    onNavResizeStart: nav.onResizeStart,
    listWidth: list.width,
    onListResizeStart: list.onResizeStart,
    isDesktop: drawer.isDesktop,
    sidebarOpen: drawer.sidebarOpen,
    openSidebar: drawer.openSidebar,
    closeSidebar: drawer.closeSidebar,
    toggleSidebar: drawer.toggleSidebar,
  }
}
