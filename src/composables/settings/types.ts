import type { Ref, ComputedRef } from 'vue'
import type { SettingsSection } from '@/constants/settingsNav'

export interface SettingsContext {
  activeSection: Ref<SettingsSection>
  setSection: (section: SettingsSection) => void
  isDesktop: Ref<boolean>
  mobilePanelOpen: Ref<boolean>
  backToNav: () => void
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
  uploadPhoto: (file: File) => Promise<void>
  photoUploading: Ref<boolean>
  deleteAccount: () => Promise<void>
  logout: () => Promise<void>
}
