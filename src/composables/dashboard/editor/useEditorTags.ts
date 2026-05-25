import type { Ref } from 'vue'

export function useEditorTags(editorTags: Ref<string[]>) {
  function addTag(tag: string) {
    const t = tag.trim().toLowerCase()
    if (t && !editorTags.value.includes(t)) editorTags.value.push(t)
  }

  function removeTag(tag: string) {
    editorTags.value = editorTags.value.filter(t => t !== tag)
  }

  function handleTagKeydown(e: KeyboardEvent) {
    if (e.key !== 'Enter' && e.key !== ',') return
    e.preventDefault()
    const input = e.target as HTMLInputElement
    addTag(input.value)
    input.value = ''
  }

  return { addTag, removeTag, handleTagKeydown }
}
