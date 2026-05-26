import { ref, watch, onMounted } from 'vue'
import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'
import { useCurrentUser } from 'vuefire'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '@/config/firebase'
import { useUserProfile } from '@/composables/data/useUserProfile'

const FORCE_KEY = 'startTourOnMount'

export function scheduleTourRestart() {
  localStorage.setItem(FORCE_KEY, '1')
}

export function useTour() {
  const user = useCurrentUser()
  const { profile } = useUserProfile()
  const tourScheduled = ref(false)

  function markTourSeen() {
    if (!user.value) return
    updateDoc(doc(db, 'users', user.value.uid), { 'preferences.hasSeenTour': true })
  }

  function startTour() {
    const driverObj = driver({
      showProgress: true,
      progressText: '{{current}} of {{total}}',
      nextBtnText: 'Next →',
      prevBtnText: '← Back',
      doneBtnText: 'Done',
      steps: [
        {
          element: '#tour-sidebar',
          popover: {
            title: 'Your folders & library',
            description: 'Organize prompts into folders, browse your library, and filter by tags.',
            side: 'right',
            align: 'start',
          },
        },
        {
          element: '#tour-community',
          popover: {
            title: 'Community',
            description: 'Explore prompts shared by the community and fork them into your library.',
            side: 'right',
            align: 'start',
          },
        },
        {
          element: '#tour-new-prompt',
          popover: {
            title: 'Create a prompt',
            description: 'Click here to start writing your first prompt.',
            side: 'bottom',
            align: 'end',
          },
        },
        {
          element: '#tour-editor',
          popover: {
            title: 'The editor',
            description: 'Write, test with dynamic variables, and save your prompts here.',
            side: 'left',
            align: 'start',
          },
        },
      ],
      onDestroyed: markTourSeen,
    })
    driverObj.drive()
  }

  // Restart forzato da Settings: il flag è controllato dopo il mount,
  // quando tutti gli elementi del DOM sono disponibili
  onMounted(() => {
    if (localStorage.getItem(FORCE_KEY) === '1') {
      localStorage.removeItem(FORCE_KEY)
      tourScheduled.value = true
      setTimeout(startTour, 300)
    }
  })

  // Auto-start al primo accesso: aspetta che il profilo Firestore sia caricato
  watch(
    profile,
    (p) => {
      if (!p || tourScheduled.value) return
      if (!p.preferences?.hasSeenTour) {
        tourScheduled.value = true
        setTimeout(startTour, 300)
      }
    },
    { immediate: true },
  )

  return { startTour }
}
