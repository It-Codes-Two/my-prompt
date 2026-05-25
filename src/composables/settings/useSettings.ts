import { ref, computed, watch, nextTick } from 'vue'
import { useCurrentUser } from 'vuefire'
import { useUserProfile } from '@/composables/data/useUserProfile'
import { useTheme, ACCENT_COLORS } from '@/composables/ui/useTheme'

export function useSettings() {
  const user = useCurrentUser()
  const { profile, saveProfile, savePreferences, deleteAccount } = useUserProfile()
  const { isDark, toggleTheme, setAccent, currentAccent } = useTheme()

  const name = ref('')
  const email = ref('')
  const notifPush = ref(true)
  const notifEmail = ref(false)
  const notifSounds = ref(true)
  const fontSize = ref('15')
  const saving = ref(false)
  const saveSuccess = ref(false)
  const initialized = ref(false)
  const isDirty = ref(false)

  watch(
    profile,
    p => {
      if (p && !initialized.value) {
        name.value = p.displayName
        email.value = p.email
        const prefs = (p.preferences ?? {}) as Record<string, unknown>
        notifPush.value = (prefs.notifPush as boolean) ?? true
        notifEmail.value = (prefs.notifEmail as boolean) ?? false
        notifSounds.value = (prefs.notifSounds as boolean) ?? true
        fontSize.value = String(prefs.fontSize ?? '15')
        nextTick(() => {
          initialized.value = true
        })
      }
    },
    { immediate: true },
  )

  watch([name, email, notifPush, notifEmail, notifSounds, fontSize], () => {
    if (initialized.value) isDirty.value = true
  })

  const initials = computed(() => {
    return (name.value || user.value?.displayName || '?')
      .split(' ')
      .map((w: string) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  })

  async function save() {
    saving.value = true
    try {
      await saveProfile({ displayName: name.value, email: email.value })
      await savePreferences({
        notifPush: notifPush.value,
        notifEmail: notifEmail.value,
        notifSounds: notifSounds.value,
        fontSize: fontSize.value,
      })
      isDirty.value = false
      saveSuccess.value = true
      setTimeout(() => {
        saveSuccess.value = false
      }, 2000)
    } finally {
      saving.value = false
    }
  }

  return {
    profile,
    name,
    email,
    notifPush,
    notifEmail,
    notifSounds,
    fontSize,
    saving,
    saveSuccess,
    isDirty,
    initials,
    isDark,
    toggleTheme,
    setAccent,
    currentAccent,
    ACCENT_COLORS,
    save,
    deleteAccount,
  }
}
