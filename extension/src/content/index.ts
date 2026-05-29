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
    // return true not needed — sendResponse is called synchronously
  },
)
