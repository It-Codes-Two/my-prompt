import { computed, type Ref } from 'vue'
import type { User as FirebaseUser } from 'firebase/auth'
import type { DashboardUserContext } from './types'

export function useDashboardUser(user: Ref<FirebaseUser | null | undefined>): DashboardUserContext {
  const userInitials = computed(() => {
    const n = user.value?.displayName ?? user.value?.email ?? '?'
    return n.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
  })

  const firstName = computed(() => {
    const name = user.value?.displayName?.trim()
    if (name) return name.split(' ')[0]!
    return user.value?.email?.split('@')[0] ?? 'utente'
  })

  return { user, userInitials, firstName }
}
