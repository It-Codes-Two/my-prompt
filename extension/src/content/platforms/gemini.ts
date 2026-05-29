// Gemini uses a custom element <rich-textarea> — the contenteditable div
// is a regular child (not shadow DOM), so querySelector reaches it.
const SELECTORS = [
  'rich-textarea div[contenteditable="true"]',
  'div[contenteditable="true"][aria-label]',
]

function findInput(): HTMLElement | null {
  for (const sel of SELECTORS) {
    const el = document.querySelector<HTMLElement>(sel)
    if (el) return el
  }
  return null
}

export function getText(): string {
  return findInput()?.innerText?.trim() ?? ''
}

export function injectText(text: string): void {
  const el = findInput()
  if (!el) throw new Error('Gemini input not found')

  el.focus()
  document.execCommand('selectAll', false)
  document.execCommand('insertText', false, text)
}
