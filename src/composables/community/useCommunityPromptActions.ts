import { ref } from 'vue'
import { increment, updateDoc } from 'firebase/firestore'
import { publicPromptRef } from '@/config/firebase'
import { fillPromptTemplate } from '@/composables/data/usePromptVariables'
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

  async function incrementCopyCount(slug: string) {
    await updateDoc(publicPromptRef(slug), {
      copyCount: increment(1),
    }).catch(() => {
      // best effort
    })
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
