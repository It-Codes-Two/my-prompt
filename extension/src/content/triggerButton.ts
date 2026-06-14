const TRIGGER_ID = 'myprompt-trigger'

const INPUT_SELECTORS = [
  '#prompt-textarea',                           // ChatGPT
  'div[contenteditable="true"].ProseMirror',    // Claude
  'rich-textarea .ql-editor[contenteditable="true"]', // Gemini
  '.ql-editor[contenteditable="true"]',               // Gemini (fallback)
  'textarea[placeholder]',                      // Perplexity
  'div[contenteditable="true"]',
  'textarea',
]

function isVisible(el: HTMLElement): boolean {
  const { width, height } = el.getBoundingClientRect()
  if (width < 40 || height < 10) return false
  const s = getComputedStyle(el)
  return s.display !== 'none' && s.visibility !== 'hidden' && s.opacity !== '0'
}

function findPromptInput(): HTMLElement | null {
  for (const sel of INPUT_SELECTORS)
    for (const el of document.querySelectorAll<HTMLElement>(sel))
      if (isVisible(el)) return el
  return null
}

// Walk up from the input to find the styled composer card (rounded pill with buttons).
function findComposerBox(input: HTMLElement): HTMLElement {
  let el: HTMLElement | null = input.parentElement
  while (el && el !== document.body) {
    const { borderRadius } = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    if (
      parseFloat(borderRadius) > 0 &&
      el.querySelectorAll('button').length > 0 &&
      r.width < window.innerWidth * 0.9 &&
      r.height > 20
    ) return el
    el = el.parentElement
  }
  return input
}

function createButton(): HTMLButtonElement {
  const btn = document.createElement('button')
  btn.id = TRIGGER_ID
  btn.type = 'button'
  btn.title = 'Open MyPrompt'

  const img = Object.assign(document.createElement('img'), {
    src: chrome.runtime.getURL('icons/icon16.png'), width: 16, height: 16,
  })
  img.style.cssText = 'display:block;pointer-events:none'
  btn.appendChild(img)

  btn.style.cssText =
    'position:fixed;z-index:2147483647;display:flex;align-items:center;' +
    'justify-content:center;width:28px;height:28px;padding:4px;margin:0;' +
    'border:1.5px solid oklch(62% 0.18 255);border-radius:6px;background:transparent;' +
    'cursor:pointer;opacity:0.75;transition:opacity 0.15s'

  btn.addEventListener('mouseenter', () => { btn.style.opacity = '1' })
  btn.addEventListener('mouseleave', () => { btn.style.opacity = '0.75' })
  btn.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation()
    chrome.runtime.sendMessage({ type: 'OPEN_POPUP' })
  })
  return btn
}

let trackedInput: HTMLElement | null = null

function position(): void {
  const btn = document.getElementById(TRIGGER_ID) as HTMLElement | null
  if (!btn) return

  if (!trackedInput?.isConnected || !isVisible(trackedInput))
    trackedInput = findPromptInput()

  if (!trackedInput) { btn.style.display = 'none'; return }

  const r = findComposerBox(trackedInput).getBoundingClientRect()
  if (r.width < 40 || r.height < 10) { btn.style.display = 'none'; return }

  btn.style.display = 'flex'
  btn.style.top  = `${r.top + r.height / 2 - 14}px`
  btn.style.left = `${r.left - 44}px`
}

function inject(): void {
  if (document.getElementById(TRIGGER_ID)) return
  const input = findPromptInput()
  if (!input) return
  trackedInput = input
  document.body.appendChild(createButton())
  position()
}

let syncQueued = false
function scheduleSync(): void {
  if (syncQueued) return
  syncQueued = true
  requestAnimationFrame(() => { syncQueued = false; inject(); position() })
}

export function initTriggerButton(): void {
  window.addEventListener('scroll', scheduleSync, true)
  window.addEventListener('resize', scheduleSync)
  new MutationObserver(scheduleSync).observe(document.body, { childList: true, subtree: true })
  inject()
}
