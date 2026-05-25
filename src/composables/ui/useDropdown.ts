import { ref, onMounted, onUnmounted } from 'vue'

export function useDropdown() {
  const open = ref(false)
  const rootRef = ref<HTMLElement | null>(null)

  function toggle() {
    open.value = !open.value
  }

  function close() {
    open.value = false
  }

  function onDocumentClick(event: MouseEvent) {
    if (!open.value) return
    if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
      close()
    }
  }

  onMounted(() => document.addEventListener('click', onDocumentClick))
  onUnmounted(() => document.removeEventListener('click', onDocumentClick))

  return { open, rootRef, toggle, close }
}
