import { inject, provide, type InjectionKey } from 'vue'
import { useSettings } from '@/composables/settings/useSettings'
import { useSettingsNavigation } from '@/composables/settings/useSettingsNavigation'
import type { SettingsContext } from '@/composables/settings/types'

export type { SettingsContext } from '@/composables/settings/types'

export const SettingsKey: InjectionKey<SettingsContext> = Symbol('settings')

export function provideSettings(): SettingsContext {
  const navigation = useSettingsNavigation()
  const settings = useSettings()
  const ctx: SettingsContext = { ...navigation, ...settings }
  provide(SettingsKey, ctx)
  return ctx
}

export function useSettingsContext(): SettingsContext {
  const ctx = inject(SettingsKey)
  if (!ctx) {
    throw new Error('useSettingsContext must be used within SettingsView')
  }
  return ctx
}
