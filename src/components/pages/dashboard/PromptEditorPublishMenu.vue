<template>
  <div ref="rootRef" class="relative">
    <button
      v-if="!isPublished"
      type="button"
      :class="[
        'inline-flex items-center gap-1.5 px-3 py-2 rounded-[var(--radius-sm)] text-[13px] font-medium border transition-all duration-200 cursor-pointer',
        publishSuccess
          ? 'bg-[var(--success-bg)] text-[var(--success)] border-[var(--success)]/30'
          : 'bg-transparent text-[var(--muted)] border-[var(--border)] hover:text-[var(--fg)] hover:bg-[var(--hover)]',
      ]"
      @click="$emit('publish')"
    >
      <Check v-if="publishSuccess" :size="15" />
      <Globe v-else :size="15" />
      {{ publishSuccess ? 'Published' : 'Publish' }}
    </button>

    <button
      v-else
      type="button"
      class="inline-flex items-center gap-1.5 px-3 py-2 rounded-[var(--radius-sm)] text-[13px] font-medium bg-[var(--success-bg)] text-[var(--success)] border border-[var(--success)]/30 hover:opacity-90 transition-opacity cursor-pointer"
      @click="toggle"
    >
      <CheckCircle2 :size="15" />
      In Community
      <ChevronDown :size="13" :class="open ? 'rotate-180' : ''" />
    </button>

    <div
      v-if="open && isPublished"
      class="absolute top-full right-0 mt-1.5 z-30 min-w-[200px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] shadow-lg overflow-hidden"
    >
      <RouterLink
        v-if="publishedSlug"
        :to="{ name: 'dashboard-community-prompt', params: { slug: publishedSlug } }"
        target="_blank"
        class="w-full flex items-center gap-2 px-3 py-2.5 text-[13px] text-[var(--fg)] hover:bg-[var(--hover)] cursor-pointer text-left no-underline"
        @click="close"
      >
        <ExternalLink :size="15" class="shrink-0 text-[var(--muted)]" />
        Open community page
      </RouterLink>
      <button
        type="button"
        class="w-full flex items-center gap-2 px-3 py-2.5 text-[13px] text-[var(--danger)] hover:bg-[var(--hover)] cursor-pointer text-left border-t border-[var(--border)]"
        @click="onUnpublish"
      >
        <Trash2 :size="15" class="shrink-0" />
        Remove from community
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Globe,
  Trash2,
} from '@lucide/vue'
import { useDropdown } from '@/composables/ui/useDropdown'

defineProps<{
  isPublished: boolean
  publishSuccess: boolean
  publishedSlug: string | null
}>()

const emit = defineEmits<{
  publish: []
  unpublish: []
}>()

const { open, rootRef, toggle, close } = useDropdown()

function onUnpublish() {
  close()
  emit('unpublish')
}
</script>
