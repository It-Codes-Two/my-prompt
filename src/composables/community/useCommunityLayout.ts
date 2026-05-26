import { useResizablePanel } from '@/composables/ui/useResizablePanel'
import type { CommunityLayoutContext } from './types'

export function useCommunityLayout(): CommunityLayoutContext {
  const nav = useResizablePanel({
    storageKey: 'community-nav-width',
    defaultWidth: 280,
    minWidth: 220,
    maxWidth: 400,
  })

  return {
    navWidth: nav.width,
    onNavResizeStart: nav.onResizeStart,
  }
}
