export const PROMPT_DRAG_MIME = 'application/x-myprompt-id'

export function setPromptDragData(event: DragEvent, promptId: string) {
  event.dataTransfer?.setData(PROMPT_DRAG_MIME, promptId)
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'
}

export function getPromptIdFromDragEvent(event: DragEvent): string | null {
  return event.dataTransfer?.getData(PROMPT_DRAG_MIME) || null
}
