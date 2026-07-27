export type ContentToBackgroundMessage = { type: 'OPEN_POPUP' }

export type PopupToContentMessage =
  | { type: 'GET_CURRENT_TEXT' }
  | { type: 'INJECT_TEXT'; text: string }

export type ContentToPopupResponse =
  | { type: 'GET_CURRENT_TEXT_RESPONSE'; text: string; hasText: boolean }
  | { type: 'INJECT_TEXT_RESPONSE'; success: boolean; error?: string }
