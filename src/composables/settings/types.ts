import type { Ref, ComputedRef } from 'vue'
import type { SettingsSection } from '@/constants/settingsNav'

export interface SettingsContext {
  activeSection: Ref<SettingsSection>
  setSection: (section: SettingsSection) => void
  name: Ref<string>
  email: Ref<string>
  notifPush: Ref<boolean>
  notifEmail: Ref<boolean>
  notifSounds: Ref<boolean>
  saving: Ref<boolean>
  saveSuccess: Ref<boolean>
  isDirty: Ref<boolean>
  initials: ComputedRef<string>
  isDark: Ref<boolean>
  toggleTheme: () => void
  setAccent: (color: string) => void
  currentAccent: () => string
  ACCENT_COLORS: string[]
  save: () => Promise<void>
  deleteAccount: () => Promise<void>
  logout: () => Promise<void>
}
