import { describe, it, expect } from 'vitest'
import { timeAgo } from '../timeAgo'

function ts(offsetMs: number) {
  return { toMillis: () => Date.now() - offsetMs }
}

describe('timeAgo', () => {
  it('restituisce stringa vuota per null', () => {
    expect(timeAgo(null)).toBe('')
  })

  it('restituisce stringa vuota per oggetto senza toMillis', () => {
    expect(timeAgo({} as never)).toBe('')
  })

  it('restituisce "just now" per meno di 1 minuto fa', () => {
    expect(timeAgo(ts(30_000))).toBe('just now')
  })

  it('mostra minuti', () => {
    expect(timeAgo(ts(2 * 60_000))).toBe('2m ago')
  })

  it('mostra ore', () => {
    expect(timeAgo(ts(2 * 3600_000))).toBe('2h ago')
  })

  it('mostra giorni', () => {
    expect(timeAgo(ts(3 * 86400_000))).toBe('3d ago')
  })

  it('mostra settimane per >= 7 giorni', () => {
    expect(timeAgo(ts(14 * 86400_000))).toBe('2w ago')
  })

  it('boundary: esattamente 1 ora', () => {
    expect(timeAgo(ts(60 * 60_000))).toBe('1h ago')
  })

  it('boundary: esattamente 1 giorno', () => {
    expect(timeAgo(ts(24 * 3600_000))).toBe('1d ago')
  })
})
