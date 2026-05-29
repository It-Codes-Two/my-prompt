import { ref, computed } from 'vue'

export type ViewName =
  | 'LoginView'
  | 'HomeView'
  | 'FolderPickerView'
  | 'BrowseFoldersView'
  | 'BrowsePromptsView'
  | 'VariablesView'

export type ViewEntry = {
  name: ViewName
  props?: Record<string, unknown>
}

// Module-level state: safe here because popup JS context is destroyed on close
const stack = ref<ViewEntry[]>([{ name: 'HomeView' }])

export function usePopupNavigation() {
  const current = computed((): ViewEntry => stack.value.at(-1) ?? { name: 'HomeView' })

  function push(name: ViewName, props?: Record<string, unknown>) {
    stack.value = [...stack.value, { name, props }]
  }

  function pop() {
    if (stack.value.length > 1) {
      stack.value = stack.value.slice(0, -1)
    }
  }

  function reset(name: ViewName, props?: Record<string, unknown>) {
    stack.value = [{ name, props }]
  }

  return { current, push, pop, reset }
}
