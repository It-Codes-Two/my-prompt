import { ref } from 'vue'

export const ACCENT_COLORS = [
  'oklch(62% 0.18 255)',
  'oklch(62% 0.18 145)',
  'oklch(62% 0.18 45)',
  'oklch(62% 0.18 325)',
  'oklch(62% 0.12 20)',
  'oklch(62% 0.14 170)',
]

export function useTheme() {
  const isDark = ref(
    (document.documentElement.getAttribute('data-theme') ?? 'dark') !== 'light',
  )

  function toggleTheme() {
    isDark.value = !isDark.value
    const theme = isDark.value ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('mp-theme', theme)
  }

  function setAccent(color: string) {
    document.documentElement.style.setProperty('--accent', color)
    document.documentElement.style.setProperty('--accent-bg', color.replace(')', ' / 0.12)'))
    localStorage.setItem('mp-accent', color)
  }

  function currentAccent(): string {
    return localStorage.getItem('mp-accent') ?? ACCENT_COLORS[0]!
  }

  return { isDark, toggleTheme, setAccent, currentAccent, ACCENT_COLORS }
}
