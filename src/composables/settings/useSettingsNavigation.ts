import { ref } from 'vue'
import type { SettingsSection } from '@/constants/settingsNav'

export function useSettingsNavigation(initial: SettingsSection = 'profile') {
  const activeSection = ref<SettingsSection>(initial)

  function setSection(section: SettingsSection) {
    activeSection.value = section
  }

  return { activeSection, setSection }
}
