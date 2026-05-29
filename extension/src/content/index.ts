import type { PopupToContentMessage, ContentToPopupResponse } from '../types/messages'
import * as chatgpt    from './platforms/chatgpt'
import * as claude     from './platforms/claude'
import * as gemini     from './platforms/gemini'
import * as perplexity from './platforms/perplexity'
import * as generic    from './platforms/generic'
import { initTriggerButton } from './triggerButton'

const PLATFORM_MAP: Record<string, { getText(): string; injectText(t: string): void }> = {
  'chatgpt.com':       chatgpt,
  'claude.ai':         claude,
  'gemini.google.com': gemini,
  'perplexity.ai':     perplexity,
}
const platform = PLATFORM_MAP[window.location.hostname.replace(/^www\./, '')] ?? generic

chrome.runtime.onMessage.addListener(
  (msg: PopupToContentMessage, _sender, reply: (r: ContentToPopupResponse) => void) => {
    if (msg.type === 'GET_CURRENT_TEXT') {
      const text = platform.getText()
      reply({ type: 'GET_CURRENT_TEXT_RESPONSE', text, hasText: text.length > 0 })
    } else if (msg.type === 'INJECT_TEXT') {
      try {
        platform.injectText(msg.text)
        reply({ type: 'INJECT_TEXT_RESPONSE', success: true })
      } catch (err) {
        reply({ type: 'INJECT_TEXT_RESPONSE', success: false, error: String(err) })
      }
    }
  },
)

initTriggerButton()
