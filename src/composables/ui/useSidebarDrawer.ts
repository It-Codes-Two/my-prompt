import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useIsDesktop } from './useMediaQuery'

export function useSidebarDrawer() {
  const route = useRoute()
  const isDesktop = useIsDesktop()
  const sidebarOpen = ref(false)

  function openSidebar() {
    sidebarOpen.value = true
  }

  function closeSidebar() {
    sidebarOpen.value = false
  }

  function toggleSidebar() {
    sidebarOpen.value = !sidebarOpen.value
  }

  watch(isDesktop, desktop => {
    if (desktop) sidebarOpen.value = false
  })

  watch(() => route.fullPath, () => {
    sidebarOpen.value = false
  })

  return {
    isDesktop,
    sidebarOpen,
    openSidebar,
    closeSidebar,
    toggleSidebar,
  }
}
