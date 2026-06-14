// Gemini compone i prompt in un editor Quill (`.ql-editor`, classe firma di Quill)
// dentro il web component Angular `<rich-textarea>`. Quill sincronizza il proprio
// modello dalle mutazioni del DOM prodotte dagli eventi di input nativi: per questo
// `execCommand('insertText')` di norma basta. I selettori coprono sia la struttura
// `<rich-textarea>` sia il caso in cui l'editor venga spostato/rinominato.
const INPUT_SELECTORS = [
  'rich-textarea .ql-editor[contenteditable="true"]',
  'rich-textarea div[contenteditable="true"]',
  '.ql-editor.textarea[contenteditable="true"]',
  '.ql-editor[contenteditable="true"]',
  'div[contenteditable="true"][aria-label]',
]

function findInput(): HTMLElement | null {
  for (const sel of INPUT_SELECTORS) {
    const el = document.querySelector<HTMLElement>(sel)
    if (el) return el
  }
  return null
}

export function findSendButton(): Element | null {
  return (
    document.querySelector('button.send-button.submit') ??
    document.querySelector('button.send-button') ??
    // l'aria-label è localizzato (Send message / Invia messaggio / …): match parziale
    document.querySelector('button[aria-label*="send" i]') ??
    document.querySelector('button[aria-label*="invia" i]')
  )
}

export function getText(): string {
  return findInput()?.innerText?.trim() ?? ''
}

function selectAllIn(el: HTMLElement): void {
  const sel = window.getSelection()
  const range = document.createRange()
  range.selectNodeContents(el)
  sel?.removeAllRanges()
  sel?.addRange(range)
}

const collapse = (s: string): string => s.replace(/\s+/g, ' ').trim()

export function injectText(text: string): void {
  const el = findInput()
  if (!el) throw new Error('Gemini input not found')

  el.focus()
  selectAllIn(el)

  // Percorso preferito: execCommand genera gli eventi di input nativi che Quill
  // ascolta per aggiornare il proprio modello (e riabilitare il send button).
  document.execCommand('insertText', false, text)

  // Fallback: se execCommand non ha attecchito (documento senza focus, o variante
  // dell'editor che lo ignora) iniettiamo via beforeinput/input + DOM e notifichiamo
  // Quill/Angular, così il modello e il send button si aggiornano comunque.
  if (!collapse(el.innerText).includes(collapse(text))) {
    const before = new InputEvent('beforeinput', {
      bubbles: true, cancelable: true, inputType: 'insertText', data: text,
    })
    el.dispatchEvent(before)
    if (!before.defaultPrevented) {
      el.textContent = text
      el.dispatchEvent(new InputEvent('input', {
        bubbles: true, inputType: 'insertText', data: text,
      }))
    }
  }
}
