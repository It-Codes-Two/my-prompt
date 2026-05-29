// Best-effort fallback for unsupported sites

function findContenteditable(): HTMLElement | null {
  return document.querySelector<HTMLElement>('div[contenteditable="true"]')
}

function findTextarea(): HTMLTextAreaElement | null {
  return document.querySelector<HTMLTextAreaElement>(
    'textarea:not([style*="display: none"]):not([hidden])',
  )
}

export function findSendButton(): Element | null {
  return (
    document.querySelector('button[type="submit"]') ??
    document.querySelector('button[aria-label*="Send" i]')
  )
}

export function getText(): string {
  const ta = findTextarea()
  if (ta) return ta.value.trim()
  return findContenteditable()?.innerText?.trim() ?? ''
}

export function injectText(text: string): void {
  const ta = findTextarea()
  if (ta) {
    const nativeSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set
    nativeSetter ? nativeSetter.call(ta, text) : (ta.value = text)
    ta.dispatchEvent(new Event('input', { bubbles: true }))
    ta.focus()
    return
  }

  const ce = findContenteditable()
  if (ce) {
    ce.focus()
    document.execCommand('selectAll', false)
    document.execCommand('insertText', false, text)
    return
  }

  throw new Error('No supported input found on this page')
}
