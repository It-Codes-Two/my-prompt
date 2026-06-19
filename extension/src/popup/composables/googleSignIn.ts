import type { BackgroundToPopupResponse } from '../../types/messages'

// Il login Google vero gira nel background service worker (vedi background/index.ts):
// il popup si chiude quando launchWebAuthFlow apre la finestra di consenso, quindi
// non può completarlo da solo. Qui chiediamo soltanto al background di eseguirlo.
export async function loginWithGoogle(): Promise<void> {
  const res = (await chrome.runtime.sendMessage({ type: 'GOOGLE_LOGIN' })) as
    | BackgroundToPopupResponse
    | undefined
  if (!res?.success) throw new Error(res?.error ?? 'Google sign-in failed')
}
