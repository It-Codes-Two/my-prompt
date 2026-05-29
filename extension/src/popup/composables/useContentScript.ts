import type { PopupToContentMessage, ContentToPopupResponse } from '../../types/messages'

async function getActiveTabId(): Promise<number | null> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  return tab?.id ?? null
}

export async function getTextFromActiveTab(): Promise<{ text: string; hasText: boolean } | null> {
  try {
    const tabId = await getActiveTabId()
    if (!tabId) return null
    const msg: PopupToContentMessage = { type: 'GET_CURRENT_TEXT' }
    const response = (await chrome.tabs.sendMessage(tabId, msg)) as ContentToPopupResponse
    if (response.type === 'GET_CURRENT_TEXT_RESPONSE') {
      return { text: response.text, hasText: response.hasText }
    }
    return null
  } catch {
    // Content script not loaded — user is not on a supported AI platform
    return null
  }
}

export async function injectTextToActiveTab(text: string): Promise<{ success: boolean; error?: string }> {
  try {
    const tabId = await getActiveTabId()
    if (!tabId) return { success: false, error: 'Nessun tab attivo trovato' }
    const msg: PopupToContentMessage = { type: 'INJECT_TEXT', text }
    const response = (await chrome.tabs.sendMessage(tabId, msg)) as ContentToPopupResponse
    if (response.type === 'INJECT_TEXT_RESPONSE') {
      return { success: response.success, error: response.error }
    }
    return { success: false }
  } catch {
    return {
      success: false,
      error: 'Pagina non supportata. Apri ChatGPT, Claude, Gemini o Perplexity.',
    }
  }
}
