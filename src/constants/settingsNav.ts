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
    label: 'Generale',
    items: [
      { id: 'profile', label: 'Profilo', icon: User },
    ],
  },
  {
    label: 'Personalizzazione',
    items: [
      { id: 'appearance', label: 'Aspetto', icon: Palette },
    ],
  },
  {
    label: 'Preferenze',
    items: [
      { id: 'notifications', label: 'Notifiche', icon: Bell },
      { id: 'integrations', label: 'Integrazioni', icon: Plug },
    ],
  },
  {
    label: 'Sicurezza',
    items: [
      { id: 'account', label: 'Account', icon: Shield },
    ],
  },
]

export const SETTINGS_SECTION_LABELS: Record<SettingsSection, { title: string; description: string }> = {
  profile: {
    title: 'Profilo',
    description: 'Nome, email e avatar.',
  },
  appearance: {
    title: 'Aspetto',
    description: 'Tema e colore accento.',
  },
  notifications: {
    title: 'Notifiche',
    description: 'Come e quando ricevere aggiornamenti.',
  },
  integrations: {
    title: 'Integrazioni',
    description: 'Estensione browser e connessioni esterne.',
  },
  account: {
    title: 'Account',
    description: 'Esportazione dati e eliminazione account.',
  },
}
