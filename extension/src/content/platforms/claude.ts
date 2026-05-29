const SELECTORS = [
  'div[contenteditable="true"].ProseMirror',
  'div[contenteditable="true"][data-testid="chat-input"]',
  'div[contenteditable="true"]',
]

function findInput(): HTMLElement | null {
  for (const sel of SELECTORS) {
    const el = document.querySelector<HTMLElement>(sel)
    if (el) return el
  }
  return null
}

export function findSendButton(): Element | null {
  return (
    document.querySelector('button[aria-label="Send Message"]') ??
    document.querySelector('button[aria-label*="Send"]')
  )
}

export function getText(): string {
  return findInput()?.innerText?.trim() ?? ''
}

export function injectText(text: string): void {
  const el = findInput()
  if (!el) throw new Error('Claude input not found')

  el.focus()
  document.execCommand('selectAll', false)
  document.execCommand('insertText', false, text)
}
