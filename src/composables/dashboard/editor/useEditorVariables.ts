import { ref, computed, watch, type Ref, type ComputedRef } from 'vue'
import {
  extractVariables,
  fillPromptTemplate,
  removeVariableFromContent,
  syncVariableValues,
} from '@/composables/data/usePromptVariables'
import type { Prompt } from '@/types'

export function useEditorVariables(
  editorContent: Ref<string>,
  selectedPrompt: ComputedRef<(Prompt & { id: string }) | null>,
) {
  const editorVariableValues = ref<Record<string, string>>({})
  const showInsertVar = ref(false)
  const newVarName = ref('')

  const editorVariables = computed(() => extractVariables(editorContent.value))

  const filledPreview = computed(() =>
    fillPromptTemplate(editorContent.value, editorVariableValues.value),
  )

  watch(editorVariables, vars => {
    editorVariableValues.value = syncVariableValues(vars, editorVariableValues.value)
  })

  watch(selectedPrompt, p => {
    if (!p) return
    editorVariableValues.value = syncVariableValues(
      extractVariables(p.content),
      p.variableValues ?? {},
    )
  })

  function setVariableValue(name: string, value: string) {
    editorVariableValues.value = { ...editorVariableValues.value, [name]: value }
  }

  function insertVariable(name: string) {
    const trimmed = name.trim().replace(/\s+/g, '_').toLowerCase()
    if (!trimmed) return
    const snippet = `{{${trimmed}}}`
    editorContent.value = editorContent.value
      ? `${editorContent.value}${editorContent.value.endsWith(' ') ? '' : ' '}${snippet}`
      : snippet
  }

  function submitInsertVar() {
    if (!newVarName.value.trim()) return
    insertVariable(newVarName.value)
    newVarName.value = ''
    showInsertVar.value = false
  }

  function removeVariable(name: string) {
    editorContent.value = removeVariableFromContent(editorContent.value, name)
    const next = { ...editorVariableValues.value }
    delete next[name]
    editorVariableValues.value = next
  }

  function clearVariableValues() {
    editorVariableValues.value = {}
  }

  return {
    editorVariableValues,
    editorVariables,
    filledPreview,
    showInsertVar,
    newVarName,
    setVariableValue,
    insertVariable,
    submitInsertVar,
    removeVariable,
    clearVariableValues,
  }
}

export type EditorVariables = ReturnType<typeof useEditorVariables>
