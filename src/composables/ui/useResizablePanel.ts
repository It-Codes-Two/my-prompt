import { ref, watch, onMounted } from 'vue'

interface ResizablePanelOptions {
  storageKey: string
  defaultWidth: number
  minWidth: number
  maxWidth: number
}

function loadWidth(key: string, fallback: number): number {
  if (typeof localStorage === 'undefined') return fallback
  const stored = localStorage.getItem(key)
  if (!stored) return fallback
  const n = Number.parseInt(stored, 10)
  return Number.isFinite(n) ? n : fallback
}

export function useResizablePanel(options: ResizablePanelOptions) {
  const width = ref(
    Math.min(options.maxWidth, Math.max(options.minWidth, loadWidth(options.storageKey, options.defaultWidth))),
  )

  onMounted(() => {
    width.value = Math.min(options.maxWidth, Math.max(options.minWidth, loadWidth(options.storageKey, options.defaultWidth)))
  })

  watch(width, w => {
    localStorage.setItem(options.storageKey, String(Math.round(w)))
  })

  function onResizeStart(event: PointerEvent) {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = width.value
    const target = event.currentTarget as HTMLElement
    target.setPointerCapture(event.pointerId)

    function onMove(ev: PointerEvent) {
      const delta = ev.clientX - startX
      width.value = Math.min(options.maxWidth, Math.max(options.minWidth, startWidth + delta))
    }

    function onUp(ev: PointerEvent) {
      target.releasePointerCapture(ev.pointerId)
      target.removeEventListener('pointermove', onMove)
      target.removeEventListener('pointerup', onUp)
      target.removeEventListener('pointercancel', onUp)
    }

    target.addEventListener('pointermove', onMove)
    target.addEventListener('pointerup', onUp)
    target.addEventListener('pointercancel', onUp)
  }

  return { width, onResizeStart }
}
