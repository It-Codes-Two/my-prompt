import { inject, provide, type InjectionKey } from 'vue'
import { useDashboard } from '@/composables/useDashboard'
import type { DashboardContext } from '@/composables/dashboard/types'

export const DashboardKey: InjectionKey<DashboardContext> = Symbol('dashboard')

export function provideDashboard(): DashboardContext {
  const ctx = useDashboard()
  provide(DashboardKey, ctx)
  return ctx
}

export function useDashboardContext(): DashboardContext {
  const ctx = inject(DashboardKey)
  if (!ctx) {
    throw new Error('useDashboardContext must be used within DashboardView')
  }
  return ctx
}
