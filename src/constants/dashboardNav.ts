import { ClipboardList, Clock, Star } from '@lucide/vue'
import type { LucideIcon } from '@lucide/vue'
import type { DashboardFilter } from '@/composables/dashboard/types'

export const DASHBOARD_NAV_ITEMS: { filter: DashboardFilter; icon: LucideIcon; label: string }[] = [
  { filter: 'all',       icon: ClipboardList, label: 'Tutti i prompt' },
  { filter: 'favorites', icon: Star,          label: 'Preferiti' },
  { filter: 'recent',    icon: Clock,         label: 'Recenti' },
]
