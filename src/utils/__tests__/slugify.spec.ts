import { describe, it, expect } from 'vitest'
import { slugify, buildCandidateSlug } from '../slugify'

describe('slugify', () => {
  it('converte spazi in trattini', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })

  it('rimuove caratteri speciali', () => {
    expect(slugify('Hello World!')).toBe('hello-world')
  })

  it('trimma gli spazi', () => {
    expect(slugify('  spazi  ')).toBe('spazi')
  })

  it('rimuove accenti', () => {
    expect(slugify('àèìòù café')).toBe('aeiou-cafe')
  })

  it('tronca a 60 caratteri', () => {
    const long = 'a'.repeat(100)
    expect(slugify(long).length).toBeLessThanOrEqual(60)
  })

  it('restituisce il fallback per stringa vuota', () => {
    expect(slugify('')).toBe('prompt')
  })

  it('restituisce il fallback per stringa di soli caratteri speciali', () => {
    expect(slugify('!!!')).toBe('prompt')
  })

  it('lowercasa il risultato', () => {
    expect(slugify('UPPER CASE')).toBe('upper-case')
  })

  it('collassa trattini multipli', () => {
    expect(slugify('a---b')).toBe('a-b')
  })
})

describe('buildCandidateSlug', () => {
  it('attempt 0 restituisce lo slug base', () => {
    expect(buildCandidateSlug('my title', 0)).toBe('my-title')
  })

  it('attempt 1 aggiunge -2', () => {
    expect(buildCandidateSlug('my title', 1)).toBe('my-title-2')
  })

  it('attempt 2 aggiunge -3', () => {
    expect(buildCandidateSlug('my title', 2)).toBe('my-title-3')
  })

  it('rimane dentro i 60 caratteri con slug lungo', () => {
    const long = 'a'.repeat(80)
    expect(buildCandidateSlug(long, 5).length).toBeLessThanOrEqual(60)
  })
})
