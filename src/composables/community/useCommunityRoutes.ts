import type { RouteLocationRaw } from 'vue-router'

export type CommunityRouteScope = 'dashboard'

export function isDashboardCommunityPath(path: string): boolean {
  return (
    path === '/community' ||
    path.startsWith('/community/') ||
    path.startsWith('/p/') ||
    // back-compat: vecchi URL prima del redirect ai path puliti
    path.startsWith('/dashboard/community')
  )
}

export function useCommunityRoutes() {
  const featuredRoute: RouteLocationRaw = { name: 'dashboard-community' }

  function tagRoute(slug: string): RouteLocationRaw {
    return { name: 'dashboard-community-tag', params: { tag: slug } }
  }

  function promptRoute(slug: string): RouteLocationRaw {
    return { name: 'dashboard-community-prompt', params: { slug } }
  }

  const libraryRoute: RouteLocationRaw = { path: '/dashboard' }

  const communityEntryRoute: RouteLocationRaw = { name: 'dashboard-community' }

  return {
    featuredRoute,
    tagRoute,
    promptRoute,
    libraryRoute,
    communityEntryRoute,
  }
}
