import type { PopupToContentMessage, ContentToPopupResponse } from '../types/messages'
import * as chatgpt    from './platforms/chatgpt'
import * as claude     from './platforms/claude'
import * as gemini     from './platforms/gemini'
import * as perplexity from './platforms/perplexity'
import * as generic    from './platforms/generic'

interface Platform {
  getText(): string
  injectText(text: string): void
}

const PLATFORM_MAP: Record<string, Platform> = {
  'chatgpt.com':       chatgpt,
  'claude.ai':         claude,
  'gemini.google.com': gemini,
  'perplexity.ai':     perplexity,
}

const hostname = window.location.hostname.replace(/^www\./, '')
const platform: Platform = PLATFORM_MAP[hostname] ?? generic

chrome.runtime.onMessage.addListener(
  (message: PopupToContentMessage, _sender, sendResponse: (r: ContentToPopupResponse) => void) => {
    if (message.type === 'GET_CURRENT_TEXT') {
      const text = platform.getText()
      sendResponse({ type: 'GET_CURRENT_TEXT_RESPONSE', text, hasText: text.length > 0 })
    } else if (message.type === 'INJECT_TEXT') {
      try {
        platform.injectText(message.text)
        sendResponse({ type: 'INJECT_TEXT_RESPONSE', success: true })
      } catch (err) {
        sendResponse({ type: 'INJECT_TEXT_RESPONSE', success: false, error: String(err) })
      }
    }
  },
)

// ── In-page trigger button ────────────────────────────────────────────────────

const TRIGGER_ID = 'myprompt-trigger'

const INPUT_SELECTORS = [
  '#prompt-textarea',                          // ChatGPT
  'div[contenteditable="true"].ProseMirror',   // Claude
  'rich-textarea div[contenteditable="true"]', // Gemini
  'textarea[placeholder]',                     // Perplexity
  'div[contenteditable="true"]',               // Generic contenteditable
  'textarea',                                  // Generic textarea
]

function isVisible(el: HTMLElement): boolean {
  const r = el.getBoundingClientRect()
  if (r.width < 40 || r.height < 10) return false
  const s = getComputedStyle(el)
  return s.display !== 'none' && s.visibility !== 'hidden' && s.opacity !== '0'
}

function findPromptInput(): HTMLElement | null {
  for (const sel of INPUT_SELECTORS) {
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      if (isVisible(el)) return el
    }
  }
  return null
}


let trackedInput: HTMLElement | null = null

function positionTriggerButton(): void {
  const btn = document.getElementById(TRIGGER_ID) as HTMLElement | null
  if (!btn) return

  // Self-heal: SPA may have recreated the input
  if (!trackedInput || !trackedInput.isConnected || !isVisible(trackedInput)) {
    trackedInput = findPromptInput()
  }
  if (!trackedInput) {
    btn.style.display = 'none'
    return
  }

  // Walk up from the input to find the visible composer card:
  // the first ancestor that has border-radius (styled pill/card), contains
  // buttons, and is not full-viewport-width.
  let box: HTMLElement = trackedInput
  let el: HTMLElement | null = trackedInput.parentElement
  while (el && el !== document.body) {
    const cs = getComputedStyle(el)
    const r  = el.getBoundingClientRect()
    if (
      parseFloat(cs.borderRadius) > 0 &&
      el.querySelectorAll('button').length > 0 &&
      r.width < window.innerWidth * 0.9 &&
      r.height > 20
    ) {
      box = el
      break
    }
    el = el.parentElement
  }

  const r = box.getBoundingClientRect()
  if (r.width < 40 || r.height < 10) {
    btn.style.display = 'none'
    return
  }

  btn.style.display = 'flex'
  // Outside-left of the full composer box, vertically centered
  btn.style.top  = `${r.top + r.height / 2 - 14}px`
  btn.style.left = `${r.left - 44}px`   // 28px button + 16px gap
}

function createTriggerButton(): HTMLButtonElement {
  const btn = document.createElement('button')
  btn.id = TRIGGER_ID
  btn.type = 'button'
  btn.title = 'Open MyPrompt'

  const img = document.createElement('img')
  img.src = chrome.runtime.getURL('icons/icon16.png')
  img.width = 16
  img.height = 16
  img.style.cssText = 'display:block;pointer-events:none;'
  btn.appendChild(img)

  btn.style.cssText = [
    'position:fixed',
    'z-index:2147483647',
    'display:flex',
    'align-items:center',
    'justify-content:center',
    'width:28px',
    'height:28px',
    'padding:4px',
    'margin:0',
    'border:1.5px solid oklch(62% 0.18 255)',
    'border-radius:6px',
    'background:transparent',
    'cursor:pointer',
    'opacity:0.75',
    'transition:opacity 0.15s',
  ].join(';')

  btn.addEventListener('mouseenter', () => { btn.style.opacity = '1' })
  btn.addEventListener('mouseleave', () => { btn.style.opacity = '0.75' })
  btn.addEventListener('click', (e) => {
    e.preventDefault()
    e.stopPropagation()
    chrome.runtime.sendMessage({ type: 'OPEN_POPUP' })
  })

  return btn
}

function injectTriggerButton(): void {
  if (document.getElementById(TRIGGER_ID)) return

  const input = findPromptInput()
  if (!input) return

  trackedInput = input
  document.body.appendChild(createTriggerButton())
  positionTriggerButton()
}

// Throttle to one sync per frame
let syncQueued = false
function scheduleSync(): void {
  if (syncQueued) return
  syncQueued = true
  requestAnimationFrame(() => {
    syncQueued = false
    injectTriggerButton()
    positionTriggerButton()
  })
}

window.addEventListener('scroll', scheduleSync, true)
window.addEventListener('resize', scheduleSync)

const observer = new MutationObserver(scheduleSync)
observer.observe(document.body, { childList: true, subtree: true })

injectTriggerButton()
