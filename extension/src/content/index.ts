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

const MAX_INJECT_LENGTH = 100_000

chrome.runtime.onMessage.addListener(
  (msg: PopupToContentMessage, sender, reply: (r: ContentToPopupResponse) => void) => {
    // Accetta solo messaggi originati dai componenti di questa estensione.
    if (sender.id !== chrome.runtime.id) return

    if (msg.type === 'GET_CURRENT_TEXT') {
      const text = platform.getText()
      reply({ type: 'GET_CURRENT_TEXT_RESPONSE', text, hasText: text.length > 0 })
    } else if (msg.type === 'INJECT_TEXT') {
      if (typeof msg.text !== 'string' || msg.text.length > MAX_INJECT_LENGTH) {
        reply({ type: 'INJECT_TEXT_RESPONSE', success: false, error: 'invalid text' })
        return
      }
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
