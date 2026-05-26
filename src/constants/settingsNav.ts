import { User, Palette, Bell, Plug, Shield } from '@lucide/vue'
import type { LucideIcon } from '@lucide/vue'

export type SettingsSection = 'profile' | 'appearance' | 'notifications' | 'integrations' | 'account'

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
      { id: 'notifications', label: 'Notifications', icon: Bell },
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
  notifications: {
    title: 'Notifications',
    description: 'How and when to receive updates.',
  },
  integrations: {
    title: 'Integrations',
    description: 'Browser extension and external connections.',
  },
  account: {
    title: 'Account',
    description: 'Data export and account deletion.',
  },
}
