import { ref } from 'vue'
import { fillPromptTemplate } from '@/composables/data/usePromptVariables'
import { incrementPromptCounter } from './incrementPromptCounter'
import type { PublicPrompt } from '@/types'

const COPY_FLASH_MS = 2000

export function useCommunityPromptActions() {
  const copySuccess = ref(false)
  let copyTimer: ReturnType<typeof setTimeout> | undefined

  function flashCopySuccess() {
    copySuccess.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { copySuccess.value = false }, COPY_FLASH_MS)
  }

  function incrementCopyCount(slug: string) {
    void incrementPromptCounter(slug, 'copy')
  }

  async function copyPromptToClipboard(
    prompt: Pick<PublicPrompt, 'slug' | 'title' | 'content'>,
    variableValues: Record<string, string>,
  ) {
    const body = fillPromptTemplate(prompt.content, variableValues)
    await navigator.clipboard.writeText(`${prompt.title}\n\n${body}`)
    flashCopySuccess()
    void incrementCopyCount(prompt.slug)
  }

  return {
    copySuccess,
    copyPromptToClipboard,
    incrementCopyCount,
  }
}
