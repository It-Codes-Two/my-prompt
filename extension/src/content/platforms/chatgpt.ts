const SELECTOR = '#prompt-textarea'

export function findSendButton(): Element | null {
  return (
    document.querySelector('button[data-testid="send-button"]') ??
    document.querySelector('button[aria-label*="Send"]')
  )
}

export function getText(): string {
  const el = document.querySelector<HTMLElement>(SELECTOR)
  return el?.innerText?.trim() ?? ''
}

export function injectText(text: string): void {
  const el = document.querySelector<HTMLElement>(SELECTOR)
  if (!el) throw new Error('ChatGPT input not found')

  el.focus()
  // execCommand triggers React's internal synthetic event system correctly.
  // Direct innerText assignment bypasses React state and leaves the send button disabled.
  document.execCommand('selectAll', false)
  document.execCommand('insertText', false, text)
}
