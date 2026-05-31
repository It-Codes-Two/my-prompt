import { computed } from 'vue'
import { useDocument, useCurrentUser } from 'vuefire'
import { doc, updateDoc, setDoc, deleteField } from 'firebase/firestore'
import { updateProfile, deleteUser } from 'firebase/auth'
import { db, auth } from '@/config/firebase'
import type { User } from '@/types'

export function useUserProfile() {
  const user = useCurrentUser()

  const userDocRef = computed(() =>
    user.value ? doc(db, 'users', user.value.uid) : null,
  )

  const profile = useDocument<User>(userDocRef)

  async function saveProfile(data: { displayName: string; email: string }) {
    if (!user.value) return
    await updateDoc(doc(db, 'users', user.value.uid), data)
    await updateProfile(user.value, { displayName: data.displayName })
    await user.value.reload()
  }

  async function savePreferences(prefs: Record<string, unknown>) {
    if (!user.value) return
    const dotted = Object.fromEntries(
      Object.entries(prefs).map(([k, v]) => [`preferences.${k}`, v]),
    )
    await updateDoc(doc(db, 'users', user.value.uid), dotted)
  }

  async function saveAiProvider(id: string, apiKey: string) {
    if (!user.value) return
    await setDoc(doc(db, 'users', user.value.uid), { aiProvider: { id, apiKey: apiKey.trim() } }, { merge: true })
  }

  async function clearAiProvider() {
    if (!user.value) return
    await updateDoc(doc(db, 'users', user.value.uid), { aiProvider: deleteField() })
  }

  async function deleteAccount() {
    if (!auth.currentUser) return
    await deleteUser(auth.currentUser)
  }

  return { profile, saveProfile, savePreferences, deleteAccount, saveAiProvider, clearAiProvider }
}
