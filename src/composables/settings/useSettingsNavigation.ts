import { ref, watch } from 'vue'
import type { SettingsSection } from '@/constants/settingsNav'
import { useIsDesktop } from '@/composables/ui/useMediaQuery'

export function useSettingsNavigation(initial: SettingsSection = 'profile') {
  const activeSection = ref<SettingsSection>(initial)
  const isDesktop = useIsDesktop()
  const mobilePanelOpen = ref(false)

  function setSection(section: SettingsSection) {
    activeSection.value = section
    if (!isDesktop.value) mobilePanelOpen.value = true
  }

  function backToNav() {
    mobilePanelOpen.value = false
  }

  watch(isDesktop, desktop => {
    if (desktop) mobilePanelOpen.value = false
  })

  return {
    activeSection,
    setSection,
    isDesktop,
    mobilePanelOpen,
    backToNav,
  }
}
