<template>
  <RouterLink
    :to="promptRoute(prompt.slug)"
    class="group flex flex-col gap-3 p-5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]/50 hover:bg-[var(--hover)] transition-all no-underline"
  >
    <div class="flex items-start justify-between gap-3">
      <h3 class="text-[15px] font-semibold tracking-[-0.01em] text-[var(--fg)] line-clamp-2 leading-snug">
        {{ prompt.title || 'Senza titolo' }}
      </h3>
      <ArrowUpRight :size="16" class="text-[var(--muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5" />
    </div>

    <p v-if="prompt.description" class="text-[13px] text-[var(--muted)] leading-relaxed line-clamp-3">
      {{ prompt.description }}
    </p>

    <div v-if="prompt.tags?.length" class="flex flex-wrap items-center gap-1">
      <span
        v-for="tag in prompt.tags.slice(0, 4)"
        :key="tag"
        class="px-2 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] text-[11px] font-medium"
      >
        {{ tag }}
      </span>
    </div>

    <div class="flex items-center gap-3 text-[11px] text-[var(--muted)] pt-1 mt-auto">
      <span class="truncate">di {{ prompt.authorName }}</span>
      <span class="text-[var(--border)]">·</span>
      <span class="inline-flex items-center gap-1">
        <Copy :size="12" />
        {{ prompt.copyCount ?? 0 }}
      </span>
      <span class="inline-flex items-center gap-1">
        <Bookmark :size="12" />
        {{ prompt.forkCount ?? 0 }}
      </span>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { ArrowUpRight, Bookmark, Copy } from '@lucide/vue'
import type { PublicPromptWithId } from '@/composables/community/usePublicPrompts'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'

defineProps<{ prompt: PublicPromptWithId }>()

const { promptRoute } = useCommunityRoutes()
</script>
