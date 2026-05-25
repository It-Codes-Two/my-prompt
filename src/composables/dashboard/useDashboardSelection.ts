import { ref, computed, type Ref, type ComputedRef } from 'vue'
import type { Prompt } from '@/types'
import type { DashboardSelectionContext } from './types'

export function useDashboardSelection(
  prompts: Ref<(Prompt & { id: string })[] | null | undefined>,
  touchPrompt: (id: string) => Promise<void>,
): DashboardSelectionContext {
  const selectedId = ref<string | null>(null)

  const selectedPrompt = computed(() =>
    selectedId.value
      ? (prompts.value ?? []).find(p => p.id === selectedId.value) ?? null
      : null,
  )

  const hasSelection = computed(() => selectedId.value !== null)

  function selectPrompt(id: string) {
    selectedId.value = id
    touchPrompt(id).catch(() => {})
  }

  function clearSelection() {
    selectedId.value = null
  }

  return {
    selectedId,
    selectedPrompt,
    hasSelection,
    selectPrompt,
    clearSelection,
  }
}
