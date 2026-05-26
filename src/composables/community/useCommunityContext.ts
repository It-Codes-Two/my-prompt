import { inject, provide, type InjectionKey } from 'vue'
import { useCommunity } from './useCommunity'
import type { CommunityContext } from './types'

export const CommunityKey: InjectionKey<CommunityContext> = Symbol('community')

export function provideCommunity(): CommunityContext {
  const ctx = useCommunity()
  provide(CommunityKey, ctx)
  return ctx
}

export function useCommunityContext(): CommunityContext {
  const ctx = inject(CommunityKey)
  if (!ctx) {
    throw new Error('useCommunityContext must be used within a community provider')
  }
  return ctx
}
