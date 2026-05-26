import { computed } from 'vue'
import { useTypewriter } from '@/composables/auth/useTypewriter'
import type { AuthPreviewPrompt } from '@/types'

export const AUTH_PREVIEW_PROMPTS: AuthPreviewPrompt[] = [
  {
    label: 'Analysis',
    text: 'Analyze {{document}} and summarize the key points in at most {{num_words}} words.',
  },
  {
    label: 'Email',
    text: 'Write an email to {{recipient}} about {{subject}} with a {{tone}} tone.',
  },
  {
    label: 'Translation',
    text: 'Translate into {{language}} while keeping the {{tone}} of the original text.',
  },
  {
    label: 'Content',
    text: 'Generate {{num}} ideas for {{topic}} tailored for {{platform}}.',
  },
]

export const AUTH_PREVIEW_TAGLINES = [
  'Dynamic variables, tags, and folders.',
  'Find the right prompt in seconds.',
  'Duplicate, edit, reuse — always.',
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

  const currentLabel = computed(() => AUTH_PREVIEW_PROMPTS[activeIndex.value]?.label ?? 'Preview')
  const segments = computed(() => parsePromptSegments(displayed.value))

  return { displayed, currentLabel, segments, tagline }
}
