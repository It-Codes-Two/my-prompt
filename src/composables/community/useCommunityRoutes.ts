import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { RouteLocationRaw } from 'vue-router'

export type CommunityRouteScope = 'public' | 'dashboard'

export function useCommunityRouteScope() {
  const route = useRoute()
  return computed<CommunityRouteScope>(() =>
    route.path.startsWith('/dashboard/community') ? 'dashboard' : 'public',
  )
}

export function isCommunityAreaPath(path: string): boolean {
  return path === '/community'
    || path.startsWith('/community/')
    || path.startsWith('/dashboard/community')
    || path.startsWith('/p/')
}

export function isDashboardCommunityPath(path: string): boolean {
  return path.startsWith('/dashboard/community')
}

export function useCommunityRoutes() {
  const scope = useCommunityRouteScope()

  const featuredRoute = computed<RouteLocationRaw>(() =>
    scope.value === 'dashboard'
      ? { name: 'dashboard-community' }
      : { name: 'community' },
  )

  const trendingRoute = computed<RouteLocationRaw>(() =>
    scope.value === 'dashboard'
      ? { name: 'dashboard-community-trending' }
      : { name: 'community-trending' },
  )

  function tagRoute(slug: string): RouteLocationRaw {
    return scope.value === 'dashboard'
      ? { name: 'dashboard-community-tag', params: { tag: slug } }
      : { name: 'community-tag', params: { tag: slug } }
  }

  function promptRoute(slug: string): RouteLocationRaw {
    return scope.value === 'dashboard'
      ? { name: 'dashboard-community-prompt', params: { slug } }
      : { name: 'community-prompt', params: { slug } }
  }

  const libraryRoute = computed<RouteLocationRaw>(() =>
    scope.value === 'dashboard' ? { path: '/dashboard' } : { path: '/dashboard' },
  )

  const communityEntryRoute = computed<RouteLocationRaw>(() =>
    scope.value === 'dashboard' ? { name: 'dashboard-community' } : { name: 'community' },
  )

  return {
    scope,
    featuredRoute,
    trendingRoute,
    tagRoute,
    promptRoute,
    libraryRoute,
    communityEntryRoute,
  }
}
