<template>
  <div class="space-y-4">
    <h3 class="text-[13px] font-semibold uppercase tracking-wider text-[var(--muted)]">
      Comments · {{ comments.length }}
    </h3>

    <!-- Comment list -->
    <div class="space-y-3">
      <div
        v-for="c in comments"
        :key="c.id"
        class="flex gap-3"
      >
        <img
          v-if="c.authorPhotoURL"
          :src="c.authorPhotoURL"
          :alt="c.authorName"
          class="w-7 h-7 rounded-full shrink-0 object-cover mt-0.5"
        />
        <div
          v-else
          class="w-7 h-7 rounded-full grid place-items-center text-white text-[10px] font-bold shrink-0 mt-0.5"
          :style="{ background: avatarColor(c.authorName) }"
        >
          {{ initials(c.authorName) }}
        </div>

        <div class="flex-1 min-w-0">
          <div class="flex items-baseline gap-2 mb-0.5">
            <span class="text-[13px] font-medium text-[var(--fg)]">{{ c.authorName }}</span>
            <span class="text-[11px] text-[var(--muted)]">{{ relativeTime(c.createdAt) }}</span>
          </div>
          <p class="text-[13px] text-[var(--fg-secondary)] leading-relaxed">{{ c.text }}</p>
          <button
            v-if="currentUserId === c.authorId"
            type="button"
            class="mt-1 text-[11px] text-[var(--muted)] hover:text-[var(--danger)] transition-colors cursor-pointer"
            @click="$emit('delete', c.id)"
          >
            Delete
          </button>
        </div>
      </div>

      <p v-if="!comments.length && !pending" class="text-[13px] text-[var(--muted)]">
        No comments yet. Be the first!
      </p>
    </div>

    <!-- Add comment -->
    <div v-if="currentUserId" class="flex gap-2 pt-1">
      <textarea
        :value="newText"
        rows="2"
        maxlength="1000"
        placeholder="Add a comment…"
        class="flex-1 px-3 py-2 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] resize-none transition-colors"
        @input="$emit('update:newText', ($event.target as HTMLTextAreaElement).value)"
        @keydown.ctrl.enter.prevent="$emit('submit')"
      />
      <button
        type="button"
        :disabled="!newText.trim() || submitting"
        class="self-end px-3 py-2 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity disabled:opacity-40 cursor-pointer"
        @click="$emit('submit')"
      >
        <LoaderCircle v-if="submitting" :size="15" class="animate-spin" />
        <Send v-else :size="15" />
      </button>
    </div>
    <p v-else class="text-[12px] text-[var(--muted)]">
      <RouterLink to="/login" class="text-[var(--accent)] no-underline hover:opacity-80">Sign in</RouterLink> to leave a comment.
    </p>
  </div>
</template>

<script setup lang="ts">
import { LoaderCircle, Send } from '@lucide/vue'
import type { CommentWithId } from '@/composables/community/usePromptComments'
import type { Timestamp } from 'firebase/firestore'

defineProps<{
  comments: CommentWithId[]
  pending: boolean
  currentUserId: string | null | undefined
  newText: string
  submitting: boolean
}>()

defineEmits<{
  submit: []
  delete: [id: string]
  'update:newText': [value: string]
}>()

const AVATAR_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899']

function avatarColor(name: string): string {
  let hash = 0
  for (const c of name) hash = (hash * 31 + c.charCodeAt(0)) & 0xff
  return AVATAR_COLORS[hash % AVATAR_COLORS.length]!
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  return `${parts[0]?.[0] ?? ''}${parts.length > 1 ? parts[parts.length - 1]?.[0] ?? '' : ''}`.toUpperCase()
}

function relativeTime(ts: Timestamp | null | undefined): string {
  if (!ts) return ''
  const diff = Date.now() - ts.toMillis()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}
</script>
