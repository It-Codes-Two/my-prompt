import { User, Palette, Plug, Shield } from '@lucide/vue'
import type { LucideIcon } from '@lucide/vue'

export type SettingsSection = 'profile' | 'appearance' | 'integrations' | 'account'

export interface SettingsNavItem {
  id: SettingsSection
  label: string
  icon: LucideIcon
}

export interface SettingsNavGroup {
  label: string
  items: SettingsNavItem[]
}

export const SETTINGS_NAV_GROUPS: SettingsNavGroup[] = [
  {
    label: 'General',
    items: [
      { id: 'profile', label: 'Profile', icon: User },
    ],
  },
  {
    label: 'Customization',
    items: [
      { id: 'appearance', label: 'Appearance', icon: Palette },
    ],
  },
  {
    label: 'Preferences',
    items: [
      { id: 'integrations', label: 'Integrations', icon: Plug },
    ],
  },
  {
    label: 'Security',
    items: [
      { id: 'account', label: 'Account', icon: Shield },
    ],
  },
]

export const SETTINGS_SECTION_LABELS: Record<SettingsSection, { title: string; description: string }> = {
  profile: {
    title: 'Profile',
    description: 'Name, email, and avatar.',
  },
  appearance: {
    title: 'Appearance',
    description: 'Theme and accent color.',
  },
  integrations: {
    title: 'Integrations',
    description: 'Browser extension and AI providers.',
  },
  account: {
    title: 'Account',
    description: 'Data export and account deletion.',
  },
}
