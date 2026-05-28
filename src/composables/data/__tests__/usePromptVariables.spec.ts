import { describe, it, expect } from 'vitest'
import {
  extractVariables,
  fillPromptTemplate,
  syncVariableValues,
  removeVariableFromContent,
} from '../usePromptVariables'

describe('extractVariables', () => {
  it('estrae variabili singole', () => {
    expect(extractVariables('Ciao {{nome}}')).toEqual(['nome'])
  })

  it('estrae variabili multiple', () => {
    expect(extractVariables('{{nome}} ha {{anni}} anni')).toEqual(['nome', 'anni'])
  })

  it('deduplica variabili ripetute', () => {
    expect(extractVariables('{{a}} e ancora {{a}}')).toEqual(['a'])
  })

  it('restituisce array vuoto se non ci sono variabili', () => {
    expect(extractVariables('nessuna variabile qui')).toEqual([])
  })

  it('trima gli spazi nel nome della variabile', () => {
    expect(extractVariables('{{ nome }}')).toEqual(['nome'])
  })
})

describe('fillPromptTemplate', () => {
  it('sostituisce una variabile', () => {
    expect(fillPromptTemplate('Ciao {{nome}}', { nome: 'Alice' })).toBe('Ciao Alice')
  })

  it('sostituisce variabili multiple', () => {
    expect(fillPromptTemplate('{{a}} + {{b}}', { a: '1', b: '2' })).toBe('1 + 2')
  })

  it('lascia la variabile intatta se il valore è assente', () => {
    expect(fillPromptTemplate('Ciao {{nome}}', {})).toBe('Ciao {{nome}}')
  })

  it('lascia la variabile intatta se il valore è stringa vuota', () => {
    expect(fillPromptTemplate('Ciao {{nome}}', { nome: '' })).toBe('Ciao {{nome}}')
  })

  it('gestisce variabili con spazi nei placeholder', () => {
    expect(fillPromptTemplate('{{ nome }}', { nome: 'Bob' })).toBe('Bob')
  })
})

describe('syncVariableValues', () => {
  it('mantiene i valori esistenti per le variabili presenti', () => {
    expect(syncVariableValues(['a', 'b'], { a: 'val-a', b: 'val-b' })).toEqual({
      a: 'val-a',
      b: 'val-b',
    })
  })

  it('aggiunge stringa vuota per variabili nuove', () => {
    expect(syncVariableValues(['a', 'nuova'], { a: 'val' })).toEqual({
      a: 'val',
      nuova: '',
    })
  })

  it('rimuove variabili che non esistono più', () => {
    const result = syncVariableValues(['a'], { a: 'val', rimossa: 'x' })
    expect(result).not.toHaveProperty('rimossa')
  })

  it('restituisce oggetto vuoto per lista vuota', () => {
    expect(syncVariableValues([], { a: 'val' })).toEqual({})
  })
})

describe('removeVariableFromContent', () => {
  it('rimuove una variabile dal contenuto', () => {
    const result = removeVariableFromContent('Ciao {{nome}} benvenuto', 'nome')
    expect(result).not.toContain('{{nome}}')
  })

  it('funziona con spazi attorno al nome', () => {
    const result = removeVariableFromContent('Ciao {{ nome }} benvenuto', 'nome')
    expect(result).not.toContain('{{ nome }}')
  })

  it('non tocca altre variabili', () => {
    const result = removeVariableFromContent('{{a}} e {{b}}', 'a')
    expect(result).toContain('{{b}}')
  })

  it('pulisce doppi spazi residui', () => {
    const result = removeVariableFromContent('prima  {{nome}}  dopo', 'nome')
    expect(result).not.toMatch(/  /)
  })
})
