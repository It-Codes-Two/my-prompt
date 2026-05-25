<template>
  <div
    ref="rootRef"
    draggable="true"
    :class="[
      'group relative p-3.5 rounded-[var(--radius-sm)] cursor-pointer transition-colors mb-1 border',
      active
        ? 'bg-[var(--accent-bg)] border-[var(--accent)]'
        : 'border-transparent hover:bg-[var(--hover)]',
      isDragging ? 'opacity-40' : '',
    ]"
    @click="$emit('click')"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
  >
    <button
      type="button"
      :class="[
        'absolute top-2 right-2 w-7 h-7 grid place-items-center rounded-[var(--radius-sm)] text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-opacity cursor-pointer z-10',
        active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
      ]"
      aria-label="Opzioni prompt"
      @click.stop="toggleMenu"
    >
      <MoreVertical :size="16" />
    </button>

    <div
      v-if="menuOpen"
      class="absolute top-10 right-2 z-20 min-w-[180px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] shadow-lg overflow-hidden"
      @click.stop
    >
      <button
        type="button"
        class="w-full flex items-center gap-2 px-3 py-2.5 text-[13px] text-[var(--fg)] hover:bg-[var(--hover)] cursor-pointer text-left"
        @click="onDuplicate"
      >
        <Files :size="16" class="shrink-0 text-[var(--muted)]" />
        Duplica
      </button>
      <button
        type="button"
        class="w-full flex items-center gap-2 px-3 py-2.5 text-[13px] hover:bg-[var(--hover)] cursor-pointer text-left"
        :class="prompt.isFavorite ? 'text-[var(--accent)]' : 'text-[var(--fg)]'"
        @click="onFavorite"
      >
        <Star :size="16" class="shrink-0" :fill="prompt.isFavorite ? 'currentColor' : 'none'" />
        {{ prompt.isFavorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti' }}
      </button>
      <button
        type="button"
        class="w-full flex items-center gap-2 px-3 py-2.5 text-[13px] text-[var(--danger)] hover:bg-[var(--hover)] cursor-pointer text-left"
        @click="onDelete"
      >
        <Trash2 :size="16" class="shrink-0" />
        Elimina
      </button>
      <button
        type="button"
        class="w-full flex items-center gap-2 px-3 py-2.5 text-[13px] text-[var(--fg)] hover:bg-[var(--hover)] cursor-pointer text-left border-t border-[var(--border)]"
        @click="showMovePicker = !showMovePicker"
      >
        <FolderInput :size="16" class="shrink-0 text-[var(--muted)]" />
        Sposta
        <ChevronDown :size="14" class="ml-auto shrink-0 text-[var(--muted)]" :class="showMovePicker ? 'rotate-180' : ''" />
      </button>
      <div v-if="showMovePicker" class="border-t border-[var(--border)] max-h-[200px] overflow-y-auto">
        <PromptFolderPicker
          :folders="folders"
          :current-folder-id="prompt.folderId"
          @select="onMoveSelect"
        />
      </div>
    </div>

    <div class="flex gap-1.5">
      <GripVertical
        :size="14"
        class="shrink-0 mt-0.5 text-[var(--muted)] opacity-0 group-hover:opacity-60 cursor-grab active:cursor-grabbing"
      />
      <div class="flex-1 min-w-0 pr-8">
        <div class="flex items-center gap-1.5 text-[14px] font-medium mb-1 min-w-0">
          <Star
            v-if="prompt.isFavorite"
            :size="14"
            fill="currentColor"
            class="text-[var(--accent)] shrink-0"
          />
          <span class="truncate">{{ prompt.title || 'Senza titolo' }}</span>
        </div>
        <div class="text-[13px] text-[var(--muted)] line-clamp-2 leading-[1.5]">
          {{ prompt.content || 'Nessun contenuto' }}
        </div>
        <div class="flex items-center gap-1.5 mt-2 text-[11px] text-[var(--muted)]">
          <span
            v-for="tag in prompt.tags.slice(0, 2)"
            :key="tag"
            class="px-1.5 py-px rounded bg-[var(--accent-bg)] text-[var(--accent)] font-medium"
          >{{ tag }}</span>
          <span class="ml-auto shrink-0">{{ timeAgo }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown, Files, FolderInput, GripVertical, MoreVertical, Star, Trash2 } from '@lucide/vue'
import PromptFolderPicker from '@/components/ui/PromptFolderPicker.vue'
import { useDropdown } from '@/composables/ui/useDropdown'
import { setPromptDragData } from '@/composables/ui/usePromptDrag'
import type { Folder, Prompt } from '@/types'

const props = defineProps<{
  prompt: Prompt & { id: string }
  active: boolean
  timeAgo: string
  folders: (Folder & { id: string })[]
  isDragging?: boolean
}>()

const emit = defineEmits<{
  click: []
  duplicate: []
  favorite: []
  delete: []
  move: [folderId: string | null]
  'drag-start': [promptId: string]
  'drag-end': []
}>()

const { open: menuOpen, rootRef, toggle: toggleMenu, close: closeMenu } = useDropdown()
const showMovePicker = ref(false)

function onDragStart(event: DragEvent) {
  setPromptDragData(event, props.prompt.id)
  emit('drag-start', props.prompt.id)
}

function onDragEnd() {
  emit('drag-end')
}

function onDuplicate() {
  emit('duplicate')
  closeMenu()
}

function onFavorite() {
  emit('favorite')
  closeMenu()
}

function onDelete() {
  emit('delete')
  closeMenu()
}

function onMoveSelect(folderId: string | null) {
  emit('move', folderId)
  showMovePicker.value = false
  closeMenu()
}
</script>
