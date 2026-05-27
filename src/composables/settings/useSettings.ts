import { ref, computed, watch, nextTick } from 'vue'
import { useCurrentUser } from 'vuefire'
import { useUserProfile } from '@/composables/data/useUserProfile'
import { useTheme, ACCENT_COLORS } from '@/composables/ui/useTheme'
import { useAuth } from '@/composables/auth/useAuth'

export function useSettings() {
  const user = useCurrentUser()
  const { profile, saveProfile, savePreferences, uploadProfilePhoto, deleteAccount } = useUserProfile()
  const { isDark, toggleTheme, setAccent, currentAccent } = useTheme()
  const { logout } = useAuth()

  const name = ref('')
  const email = ref('')
  const notifPush = ref(true)
  const notifEmail = ref(false)
  const notifSounds = ref(true)
  const saving = ref(false)
  const saveSuccess = ref(false)
  const photoUploading = ref(false)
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
        nextTick(() => {
          initialized.value = true
        })
      }
    },
    { immediate: true },
  )

  watch([name, email, notifPush, notifEmail, notifSounds], () => {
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

  async function uploadPhoto(file: File) {
    photoUploading.value = true
    try {
      await uploadProfilePhoto(file)
    } finally {
      photoUploading.value = false
    }
  }

  return {
    profile,
    name,
    email,
    notifPush,
    notifEmail,
    notifSounds,
    saving,
    saveSuccess,
    photoUploading,
    isDirty,
    initials,
    isDark,
    toggleTheme,
    setAccent,
    currentAccent,
    ACCENT_COLORS,
    save,
    uploadPhoto,
    deleteAccount,
    logout,
  }
}
