<template>
  <div
    class="relative flex shrink-0 h-full w-full lg:w-auto"
    :style="widthStyle"
  >
    <div class="flex flex-col w-full border-r border-[var(--border)] bg-[var(--surface)] overflow-hidden">
      <div class="px-4 py-3.5 border-b border-[var(--border)] shrink-0">
        <div class="flex items-center justify-between mb-0.5">
          <h2 class="text-sm font-semibold">{{ filterLabel }}</h2>
          <span class="text-[11px] text-[var(--muted)]">{{ count }} prompt</span>
        </div>
        <p v-if="count > 0 && !allTags.length" class="text-[11px] text-[var(--muted)]">{{ filterDescription }}</p>

        <div v-if="allTags.length" class="flex flex-wrap gap-1 mt-2">
          <button
            v-for="tag in allTags"
            :key="tag"
            type="button"
            :class="[
              'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border transition-colors cursor-pointer',
              activeTag === tag
                ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                : 'bg-transparent text-[var(--muted)] border-[var(--border)] hover:text-[var(--fg)] hover:border-[var(--fg)]',
            ]"
            @click="activeTag === tag ? filters.setFilter('all') : filters.setTagFilter(tag)"
          >
            #{{ tag }}
          </button>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-2">
        <template v-if="promptsPending">
          <SkeletonPromptCard v-for="n in 6" :key="n" />
        </template>

        <div
          v-else-if="count === 0"
          class="flex flex-col items-center justify-center h-full text-center px-4 py-10"
        >
          <ClipboardList :size="36" class="mb-4 text-[var(--muted)] opacity-40 shrink-0" />
          <p class="text-[14px] font-medium text-[var(--fg)] mb-1">
            {{ isLibraryEmpty ? 'No prompts' : 'No results' }}
          </p>
          <button
            v-if="isLibraryEmpty"
            type="button"
            class="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[14px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            @click="editor.handleCreatePrompt()"
          >
            <Plus :size="18" />
            Create prompt
          </button>
        </div>

        <template v-else>
          <PromptCard
            v-for="p in prompts"
            :key="p.id"
            :prompt="p"
            :active="selectedId === p.id"
            :time-ago="timeAgo(p.updatedAt)"
            :folders="foldersList"
            :is-dragging="draggingPromptId === p.id"
            @click="selection.selectPrompt(p.id)"
            @duplicate="editor.duplicatePrompt(p)"
            @favorite="editor.toggleFavoritePrompt(p)"
            @delete="editor.requestDeletePrompt(p.id, p.title || 'Untitled')"
            @move="folderId => folders.movePromptToFolder(p.id, folderId)"
            @drag-start="folders.onPromptDragStart($event)"
            @drag-end="folders.onPromptDragEnd()"
          />
        </template>
      </div>
    </div>

    <ResizeHandle v-if="isDesktop" @resize-start="onListResizeStart" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ClipboardList, Plus } from '@lucide/vue'
import PromptCard from '@/components/pages/PromptCard.vue'
import SkeletonPromptCard from '@/components/ui/SkeletonPromptCard.vue'
import ResizeHandle from '@/components/ui/ResizeHandle.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'
import { timeAgo } from '@/utils/timeAgo'

const { filters, selection, folders, editor, layout, promptsPending } = useDashboardContext()

const prompts = filters.filteredPrompts
const filterLabel = filters.filterLabel
const filterDescription = filters.filterDescription
const isLibraryEmpty = filters.isLibraryEmpty
const allTags = filters.allTags
const activeTag = filters.activeTag
const selectedId = selection.selectedId
const draggingPromptId = folders.draggingPromptId
const isDesktop = layout.isDesktop
const listWidth = layout.listWidth
const onListResizeStart = layout.onListResizeStart

const count = computed(() => prompts.value.length)
const foldersList = computed(() => folders.folders.value ?? [])

const widthStyle = computed(() =>
  isDesktop.value
    ? { width: `${listWidth.value}px`, minWidth: `${listWidth.value}px` }
    : undefined,
)
</script>
