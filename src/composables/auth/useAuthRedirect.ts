import type { LocationQuery, LocationQueryValue, RouteLocationRaw } from 'vue-router'

const DEFAULT_AUTH_ROUTE = '/dashboard'
const LOGIN_ROUTE = '/login'
export const LANDING_ROUTE = '/dashboard/community'
export const POST_LOGOUT_ROUTE = LANDING_ROUTE

function pickStringQuery(
  value: LocationQueryValue | LocationQueryValue[] | undefined,
): string | null {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed ? trimmed : null
}

function isSafeRedirect(path: string): boolean {
  return path.startsWith('/') && !path.startsWith('//')
}

export function resolvePostAuthRoute(query: LocationQuery): RouteLocationRaw {
  const fork = pickStringQuery(query.fork)
  if (fork) {
    return { path: DEFAULT_AUTH_ROUTE, query: { fork } }
  }

  const redirect = pickStringQuery(query.redirect)
  if (redirect && isSafeRedirect(redirect)) {
    return redirect
  }

  return DEFAULT_AUTH_ROUTE
}

export function buildLoginRedirect(fullPath: string): RouteLocationRaw {
  return {
    path: LOGIN_ROUTE,
    query: { redirect: fullPath },
  }
}

export function buildForkAuthRoute(
  forkSlug: string,
  mode: 'login' | 'register',
): RouteLocationRaw {
  return {
    path: mode === 'login' ? LOGIN_ROUTE : '/register',
    query: { fork: forkSlug },
  }
}
