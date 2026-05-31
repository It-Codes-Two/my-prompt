<template>
  <RouterLink :to="promptRoute(prompt.slug)" class="block no-underline group">
    <div class="rounded-[var(--radius)] overflow-hidden bg-gradient-to-br from-[#1e1b4b] via-[#162032] to-[#0f172a] p-6 sm:p-8">
      <div class="flex gap-2 mb-5">
        <span class="text-[10px] font-semibold uppercase tracking-widest text-indigo-300 bg-indigo-500/20 px-2.5 py-1 rounded-full">
          Featured
        </span>
        <span class="text-[10px] font-semibold uppercase tracking-widest text-slate-400 bg-white/10 px-2.5 py-1 rounded-full">
          This week
        </span>
      </div>

      <h2 class="text-[24px] sm:text-[28px] font-bold text-white leading-tight mb-2 tracking-tight group-hover:text-indigo-200 transition-colors">
        {{ prompt.title || 'Untitled' }}
      </h2>
      <p v-if="prompt.description" class="text-[14px] text-slate-400 mb-6 line-clamp-2 leading-relaxed">
        {{ prompt.description }}
      </p>

      <div v-if="contentPreview" class="bg-black/40 rounded-lg px-4 py-3 mb-6 font-mono text-[12px] text-slate-300 leading-relaxed line-clamp-4 whitespace-pre-wrap">{{ contentPreview }}</div>

      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <img
            v-if="props.prompt.authorPhotoURL"
            :src="props.prompt.authorPhotoURL"
            :alt="props.prompt.authorName"
            class="w-7 h-7 rounded-full shrink-0 object-cover"
          />
          <div
            v-else
            class="w-7 h-7 rounded-full bg-indigo-500/30 text-indigo-300 text-[11px] font-semibold grid place-items-center shrink-0"
          >
            {{ authorInitials }}
          </div>
          <span class="text-[13px] text-slate-400 truncate">{{ prompt.authorName }}</span>
          <span class="hidden sm:inline-flex items-center gap-1 text-[12px] text-slate-500">
            <Copy :size="12" />
            {{ prompt.copyCount ?? 0 }}
          </span>
          <span class="hidden sm:inline-flex items-center gap-1 text-[12px] text-slate-500">
            <Bookmark :size="12" />
            {{ prompt.forkCount ?? 0 }}
          </span>
        </div>
        <span class="text-[13px] font-medium text-indigo-300 flex items-center gap-1.5 shrink-0 group-hover:text-indigo-200 transition-colors">
          Read prompt
          <ArrowRight :size="14" />
        </span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight, Bookmark, Copy } from '@lucide/vue'
import type { PublicPromptWithId } from '@/composables/community/usePublicPrompts'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'

const props = defineProps<{
  prompt: PublicPromptWithId
}>()

const { promptRoute } = useCommunityRoutes()

const contentPreview = computed(() => {
  const raw = props.prompt.content?.trim() ?? ''
  return raw.length > 180 ? raw.slice(0, 180).trimEnd() + '…' : raw
})

const authorInitials = computed(() => {
  const source = props.prompt.authorName?.trim() ?? '?'
  const parts = source.split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  const first = parts[0]![0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1]![0] ?? '' : ''
  return `${first}${last}`.toUpperCase()
})
</script>
