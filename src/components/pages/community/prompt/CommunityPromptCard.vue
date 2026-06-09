<template>
  <RouterLink
    :to="promptRoute(prompt.slug)"
    class="group flex flex-col gap-3 p-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]/40 transition-all no-underline"
  >
    <div class="flex items-start justify-between gap-2">
      <h3 class="text-[14px] font-semibold text-[var(--fg)] line-clamp-1 leading-snug">
        {{ prompt.title || 'Untitled' }}
      </h3>
      <ArrowUpRight
        :size="15"
        class="text-[var(--muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5"
      />
    </div>

    <p v-if="prompt.description" class="text-[12px] text-[var(--muted)] line-clamp-2 leading-relaxed -mt-1">
      {{ prompt.description }}
    </p>

    <div
      v-if="contentPreview"
      class="bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-sm)] px-3 py-2 font-mono text-[11px] text-[var(--muted)] leading-relaxed line-clamp-3 whitespace-pre-wrap"
    >{{ contentPreview }}</div>

    <div class="flex items-center gap-2 mt-auto pt-0.5">
      <RouterLink
        :to="`/u/${prompt.authorId}`"
        class="flex items-center gap-1.5 min-w-0 flex-1 no-underline hover:opacity-80 transition-opacity"
        @click.stop
      >
        <img
          v-if="prompt.authorPhotoURL"
          :src="prompt.authorPhotoURL"
          :alt="prompt.authorName"
          class="w-5 h-5 rounded-full shrink-0 object-cover"
        />
        <div
          v-else
          class="w-5 h-5 rounded-full grid place-items-center text-white text-[9px] font-bold shrink-0"
          :style="{ background: authorColor }"
        >
          {{ authorInitials }}
        </div>
        <span class="text-[12px] font-medium truncate" :style="{ color: authorColor }">
          {{ prompt.authorName }}
        </span>
      </RouterLink>
      <span class="inline-flex items-center gap-1 text-[11px] text-[var(--muted)] shrink-0">
        <Copy :size="11" />
        {{ prompt.copyCount ?? 0 }}
      </span>
      <span class="inline-flex items-center gap-1 text-[11px] text-[var(--muted)] shrink-0">
        <Bookmark :size="11" />
        {{ prompt.forkCount ?? 0 }}
      </span>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight, Bookmark, Copy } from '@lucide/vue'
import type { PublicPromptWithId } from '@/composables/community/usePublicPrompts'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'

const props = defineProps<{ prompt: PublicPromptWithId }>()

const { promptRoute } = useCommunityRoutes()

const AVATAR_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#06b6d4',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#ec4899',
]

const contentPreview = computed(() => {
  const raw = props.prompt.content?.trim() ?? ''
  return raw.length > 120 ? raw.slice(0, 120).trimEnd() + '…' : raw
})

const authorColor = computed(() => {
  const name = props.prompt.authorName ?? ''
  let hash = 0
  for (const c of name) hash = (hash * 31 + c.charCodeAt(0)) & 0xff
  return AVATAR_COLORS[hash % AVATAR_COLORS.length]!
})

const authorInitials = computed(() => {
  const parts = (props.prompt.authorName ?? '?').trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? '' : ''
  return `${first}${last}`.toUpperCase()
})
</script>
