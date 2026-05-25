import { computed } from 'vue'
import { useCollection, useCurrentUser } from 'vuefire'
import { collection, query, where, orderBy } from 'firebase/firestore'
import { db } from '@/config/firebase'
import type { Folder } from '@/types'

export function useFolders() {
  const user = useCurrentUser()

  const foldersQuery = computed(() => {
    if (!user.value) return null
    return query(
      collection(db, 'folders'),
      where('userId', '==', user.value.uid),
      orderBy('name', 'asc'),
    )
  })

  const folders = useCollection<Folder>(foldersQuery)

  return { folders }
}
