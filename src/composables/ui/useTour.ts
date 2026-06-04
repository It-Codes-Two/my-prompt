import { ref, watch, nextTick, onMounted, type Ref } from 'vue'
import { useCurrentUser } from 'vuefire'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '@/config/firebase'
import { useUserProfile } from '@/composables/data/useUserProfile'

const FORCE_KEY = 'startTourOnMount'
const TOUR_DEMO_CONTENT = 'Write a {{format}} about {{topic}} for a {{audience}}.'

export function scheduleTourRestart() {
  localStorage.setItem(FORCE_KEY, '1')
}

interface TourDeps {
  hasSelection: Ref<boolean>
  selectedPrompt: Ref<{ id: string } | null | undefined>
  handleCreatePrompt: () => Promise<void>
  editorContent: Ref<string>
  editorVariables: Ref<string[]>
  isDesktop: Ref<boolean>
  openSidebar: () => void
  closeSidebar: () => void
}

export function useTour(deps: TourDeps) {
  const user = useCurrentUser()
  const { profile } = useUserProfile()
  const tourScheduled = ref(false)

  function markTourSeen() {
    if (deps.closeSidebar) deps.closeSidebar()
    if (!user.value) return
    updateDoc(doc(db, 'users', user.value.uid), { 'preferences.hasSeenTour': true })
  }

  const delay = (ms: number) => new Promise<void>(r => setTimeout(r, ms))

  function waitForSelectedPrompt(): Promise<void> {
    return new Promise(resolve => {
      if (deps.selectedPrompt.value) { resolve(); return }
      const stop = watch(deps.selectedPrompt, p => { if (p) { stop(); resolve() } })
    })
  }

  function waitForElement(selector: string, timeout = 3000): Promise<void> {
    return new Promise(resolve => {
      const start = Date.now()
      const check = () => {
        if (document.querySelector(selector)) { resolve(); return }
        if (Date.now() - start > timeout) { resolve(); return } // fallback: proceed anyway
        setTimeout(check, 50)
      }
      check()
    })
  }

  // Ensures a prompt with variables is open before the variables tour step.
  // If no prompt is selected, creates one. Then sets demo content with {{variables}}.
  // Uses a retry loop because useEditorForm's watch (triggered by Firestore delivery)
  // can fire asynchronously and reset editorContent — we keep setting until it sticks.
  async function ensureVariablesVisible(): Promise<void> {
    if (deps.hasSelection.value && deps.editorVariables.value.length > 0) return

    if (!deps.hasSelection.value) {
      await deps.handleCreatePrompt()
      await waitForSelectedPrompt()
      await nextTick() // flush the useEditorForm watch that resets editorContent from Firestore
    }

    for (let i = 0; i < 10; i++) {
      deps.editorContent.value = TOUR_DEMO_CONTENT
      await nextTick()
      if (deps.editorVariables.value.length > 0) break
      await new Promise<void>(r => setTimeout(r, 100))
    }
  }

  async function startTour() {
    const { driver } = await import('driver.js')
    const driverObj = driver({
      allowClose: false,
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
            // Create the demo prompt now so the editor — and its tour targets
            // (#tour-editor, #tour-content, #tour-actions) — is mounted BEFORE
            // step 4 highlights it. On mobile, with a non-empty library and no
            // selection, the editor column isn't rendered until a prompt is
            // selected, so #tour-editor would otherwise be absent at step 4.
            // On mobile also close the sidebar drawer first to reveal the editor.
            onNextClick: () => {
              if (!deps.isDesktop.value) deps.closeSidebar()
              ensureVariablesVisible()
                .then(() => waitForElement('#tour-editor'))
                .then(() => driverObj.moveNext())
            },
          },
        },
        {
          element: '#tour-editor',
          popover: {
            title: 'The editor',
            description: 'Write your prompt here. Give it a title, add tags, and organize it into a folder.',
            side: 'left',
            align: 'start',
            // The demo prompt is created on the previous step, so #tour-content
            // is already mounted here — driver.js can advance normally.
          },
        },
        {
          element: '#tour-content',
          popover: {
            title: 'Dynamic variables',
            description:
              'Wrap any word in double braces — like <code style="font-family:monospace;font-size:12px;background:var(--hover);padding:1px 4px;border-radius:3px">{{topic}}</code> — to make it a variable. Fill in the values and MyPrompt builds the final prompt for you.',
            side: 'left',
            align: 'start',
          },
        },
        {
          element: '#tour-actions',
          popover: {
            title: 'Save, copy & publish',
            description:
              'Use <b>Save</b> to store your changes, <b>Copy</b> to send the filled prompt to your clipboard, and <b>Publish</b> to share it with the community.',
            side: 'bottom',
            align: 'end',
          },
        },
      ],
      onDestroyed: markTourSeen,
    })

    // On mobile the sidebar (first three steps) is a closed drawer — open it and
    // wait for the transition to settle so driver.js can highlight its targets.
    if (!deps.isDesktop.value) {
      deps.openSidebar()
      await waitForElement('#tour-sidebar')
      await delay(250)
    }

    driverObj.drive()
  }

  onMounted(() => {
    if (localStorage.getItem(FORCE_KEY) === '1') {
      localStorage.removeItem(FORCE_KEY)
      tourScheduled.value = true
      setTimeout(startTour, 300)
    }
  })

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
