import { onMounted, onUnmounted, ref } from 'vue'

export interface TypewriterOptions {
  typeMs?: number
  deleteMs?: number
  pauseMs?: number
}

export function useTypewriter(texts: string[], options: TypewriterOptions = {}) {
  const { typeMs = 45, deleteMs = 25, pauseMs = 2500 } = options

  const displayed = ref('')
  const activeIndex = ref(0)

  let timer: ReturnType<typeof setTimeout> | undefined
  let interval: ReturnType<typeof setInterval> | undefined
  let charIndex = 0
  let deleting = false

  function clearTimers() {
    if (timer) clearTimeout(timer)
    if (interval) clearInterval(interval)
    timer = undefined
    interval = undefined
  }

  function tick() {
    const full = texts[activeIndex.value] ?? ''

    if (!deleting) {
      charIndex++
      displayed.value = full.slice(0, charIndex)
      if (charIndex >= full.length) {
        deleting = true
        timer = setTimeout(tick, pauseMs)
        return
      }
      timer = setTimeout(tick, typeMs)
      return
    }

    charIndex--
    displayed.value = full.slice(0, charIndex)
    if (charIndex <= 0) {
      deleting = false
      activeIndex.value = (activeIndex.value + 1) % texts.length
      timer = setTimeout(tick, typeMs)
      return
    }
    timer = setTimeout(tick, deleteMs)
  }

  onMounted(() => {
    if (!texts.length) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      displayed.value = texts[0] ?? ''
      interval = setInterval(() => {
        activeIndex.value = (activeIndex.value + 1) % texts.length
        displayed.value = texts[activeIndex.value] ?? ''
      }, pauseMs + 1000)
      return
    }

    timer = setTimeout(tick, typeMs)
  })

  onUnmounted(clearTimers)

  return { displayed, activeIndex }
}
