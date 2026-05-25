import { computed, type Ref } from 'vue'

export function usePasswordStrength(password: Ref<string>) {
  const score = computed(() => {
    const p = password.value
    if (!p) return 0
    let s = 0
    if (p.length >= 8) s++
    if (/[A-Z]/.test(p)) s++
    if (/[0-9]/.test(p)) s++
    if (/[^A-Za-z0-9]/.test(p)) s++
    return s
  })

  const label = computed(() => {
    const labels = ['', 'Debole', 'Discreta', 'Forte', 'Molto forte']
    return labels[score.value] ?? ''
  })

  const segmentColor = computed(() => {
    if (score.value <= 1) return 'bg-[var(--danger)]'
    if (score.value === 2) return 'bg-[var(--warning)]'
    return 'bg-[var(--success)]'
  })

  return { score, label, segmentColor }
}
