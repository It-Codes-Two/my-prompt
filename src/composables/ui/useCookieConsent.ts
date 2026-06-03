import { ref } from 'vue'

const STORAGE_KEY = 'mp-cookie-consent'

function readConsent(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'accepted'
  } catch {
    return false
  }
}

const accepted = ref(readConsent())

/**
 * Consenso cookie informativo (l'app usa solo cookie strettamente necessari:
 * sessione Firebase Auth). Persistito in localStorage, condiviso tra istanze.
 */
export function useCookieConsent() {
  function accept() {
    accepted.value = true
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted')
    } catch {
      /* localStorage non disponibile (es. private mode): no-op */
    }
  }

  return { accepted, accept }
}
