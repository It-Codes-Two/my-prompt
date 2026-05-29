// Perplexity uses a standard <textarea> controlled by React.
// Setting .value directly doesn't trigger React's state update,
// so we use the native setter from the prototype to bypass React's override.
const SELECTOR = 'textarea[placeholder]'

export function findSendButton(): Element | null {
  return (
    document.querySelector('button[aria-label*="Submit"]') ??
    document.querySelector('button[aria-label*="Send"]') ??
    document.querySelector('button[type="submit"]')
  )
}

export function getText(): string {
  const el = document.querySelector<HTMLTextAreaElement>(SELECTOR)
  return el?.value?.trim() ?? ''
}

export function injectText(text: string): void {
  const el = document.querySelector<HTMLTextAreaElement>(SELECTOR)
  if (!el) throw new Error('Perplexity input not found')

  const nativeSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set
  if (nativeSetter) {
    nativeSetter.call(el, text)
  } else {
    el.value = text
  }

  el.dispatchEvent(new Event('input', { bubbles: true }))
  el.dispatchEvent(new Event('change', { bubbles: true }))
  el.focus()
}
