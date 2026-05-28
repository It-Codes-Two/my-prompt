import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { usePasswordStrength } from '../usePasswordStrength'

describe('usePasswordStrength', () => {
  it('score 0 per password vuota', () => {
    const { score, label } = usePasswordStrength(ref(''))
    expect(score.value).toBe(0)
    expect(label.value).toBe('')
  })

  it('score 1: solo lunghezza >= 8', () => {
    const { score, label } = usePasswordStrength(ref('abcdefgh'))
    expect(score.value).toBe(1)
    expect(label.value).toBe('Weak')
  })

  it('score 2: lunghezza + maiuscola', () => {
    const { score, label } = usePasswordStrength(ref('Abcdefgh'))
    expect(score.value).toBe(2)
    expect(label.value).toBe('Fair')
  })

  it('score 3: lunghezza + maiuscola + cifra', () => {
    const { score, label } = usePasswordStrength(ref('Abcdefg1'))
    expect(score.value).toBe(3)
    expect(label.value).toBe('Strong')
  })

  it('score 4: tutti i criteri soddisfatti', () => {
    const { score, label } = usePasswordStrength(ref('Abcdef1!'))
    expect(score.value).toBe(4)
    expect(label.value).toBe('Very strong')
  })

  it('score <= 1 → colore danger', () => {
    const { segmentColor } = usePasswordStrength(ref('abc'))
    expect(segmentColor.value).toContain('danger')
  })

  it('score 2 → colore warning', () => {
    const { segmentColor } = usePasswordStrength(ref('Abcdefgh'))
    expect(segmentColor.value).toContain('warning')
  })

  it('score >= 3 → colore success', () => {
    const { segmentColor } = usePasswordStrength(ref('Abcdefg1'))
    expect(segmentColor.value).toContain('success')
  })

  it('è reattivo: score si aggiorna cambiando il ref', () => {
    const password = ref('')
    const { score } = usePasswordStrength(password)
    expect(score.value).toBe(0)
    password.value = 'Abcdef1!'
    expect(score.value).toBe(4)
  })
})
