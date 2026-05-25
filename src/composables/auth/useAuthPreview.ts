import { computed } from 'vue'
import { useTypewriter } from '@/composables/auth/useTypewriter'
import type { AuthPreviewPrompt } from '@/types'

export const AUTH_PREVIEW_PROMPTS: AuthPreviewPrompt[] = [
  {
    label: 'Analisi',
    text: 'Analizza {{documento}} e riassumi i punti chiave in massimo {{num_parole}} parole.',
  },
  {
    label: 'Email',
    text: 'Scrivi una email per {{destinatario}} riguardo a {{argomento}} con tono {{tono}}.',
  },
  {
    label: 'Traduzione',
    text: 'Traduci in {{lingua}} mantenendo il tono {{tono}} del testo originale.',
  },
  {
    label: 'Contenuti',
    text: 'Genera {{num}} idee per {{topic}} pensate per {{piattaforma}}.',
  },
]

export const AUTH_PREVIEW_TAGLINES = [
  'Variabili dinamiche, tag e cartelle.',
  'Trova il prompt giusto in pochi secondi.',
  'Duplica, modifica, riusa — sempre.',
]

export function parsePromptSegments(text: string): { text: string; highlight: boolean }[] {
  const segments: { text: string; highlight: boolean }[] = []
  const regex = /(\{\{[^}]+\}\})/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index), highlight: false })
    }
    segments.push({ text: match[0], highlight: true })
    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), highlight: false })
  }

  return segments.length ? segments : [{ text, highlight: false }]
}

export function useAuthPreview() {
  const promptTexts = AUTH_PREVIEW_PROMPTS.map(p => p.text)
  const { displayed, activeIndex } = useTypewriter(promptTexts, {
    typeMs: 42,
    deleteMs: 22,
    pauseMs: 2800,
  })

  const { displayed: tagline } = useTypewriter(AUTH_PREVIEW_TAGLINES, {
    typeMs: 35,
    deleteMs: 20,
    pauseMs: 3200,
  })

  const currentLabel = computed(() => AUTH_PREVIEW_PROMPTS[activeIndex.value]?.label ?? 'Anteprima')
  const segments = computed(() => parsePromptSegments(displayed.value))

  return { displayed, currentLabel, segments, tagline }
}
