<template>
  <CommunityLayout>
    <div class="flex-1 overflow-y-auto">
      <!-- Loading -->
      <div v-if="pending" class="flex items-center justify-center py-32">
        <LoaderCircle :size="24" class="animate-spin text-[var(--muted)]" />
      </div>

      <!-- Not found / private -->
      <div v-else-if="notFound" class="flex flex-col items-center justify-center py-32 text-center px-6">
        <UserX :size="40" class="text-[var(--muted)] mb-4" />
        <h1 class="text-[20px] font-semibold text-[var(--fg)] mb-2">Profile not found</h1>
        <p class="text-[14px] text-[var(--muted)] mb-6">This profile is private or doesn't exist.</p>
        <RouterLink
          to="/community"
          class="px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity no-underline"
        >
          Browse community
        </RouterLink>
      </div>

      <!-- Profile -->
      <template v-else-if="author">
        <!-- Header -->
        <div class="px-6 pt-12 pb-8 border-b border-[var(--border)]">
          <div class="max-w-3xl mx-auto flex items-start gap-5">
            <img
              v-if="author.photoURL"
              :src="author.photoURL"
              :alt="author.displayName"
              class="w-16 h-16 rounded-full object-cover shrink-0"
            />
            <div
              v-else
              class="w-16 h-16 rounded-full grid place-items-center text-white text-[22px] font-bold shrink-0"
              :style="{ background: authorColor }"
            >
              {{ authorInitials }}
            </div>

            <div class="flex-1 min-w-0">
              <h1 class="text-[22px] font-semibold tracking-tight text-[var(--fg)]">
                {{ author.displayName }}
              </h1>
              <p v-if="author.bio" class="text-[14px] text-[var(--muted)] mt-1 leading-relaxed">
                {{ author.bio }}
              </p>
              <a
                v-if="author.website"
                :href="author.website"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 mt-2 text-[13px] text-[var(--accent)] hover:opacity-80 transition-opacity no-underline"
              >
                <Globe :size="13" />
                {{ websiteLabel }}
              </a>
            </div>
          </div>
        </div>

        <!-- Prompts grid -->
        <div class="px-6 py-10 max-w-3xl mx-auto">
          <h2 class="text-[13px] font-semibold uppercase tracking-wider text-[var(--muted)] mb-5">
            Published prompts · {{ prompts.length }}
          </h2>

          <div v-if="prompts.length" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <CommunityPromptCard v-for="p in prompts" :key="p.id" :prompt="p" />
          </div>

          <div v-else class="flex flex-col items-center py-16 text-center">
            <BookOpen :size="32" class="text-[var(--muted)] mb-3" />
            <p class="text-[14px] text-[var(--muted)]">No published prompts yet.</p>
          </div>
        </div>
      </template>
    </div>
  </CommunityLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { LoaderCircle, UserX, Globe, BookOpen } from '@lucide/vue'
import CommunityLayout from '@/components/pages/community/layout/CommunityLayout.vue'
import CommunityPromptCard from '@/components/pages/community/prompt/CommunityPromptCard.vue'
import { useAuthorProfile } from '@/composables/community/useAuthorProfile'

const route = useRoute()
const uid = computed(() => String(route.params.uid ?? ''))

const { author, prompts, pending, notFound } = useAuthorProfile(uid)

const AVATAR_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899']

const authorColor = computed(() => {
  const name = author.value?.displayName ?? ''
  let hash = 0
  for (const c of name) hash = (hash * 31 + c.charCodeAt(0)) & 0xff
  return AVATAR_COLORS[hash % AVATAR_COLORS.length]!
})

const authorInitials = computed(() => {
  const parts = (author.value?.displayName ?? '?').trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? '' : ''
  return `${first}${last}`.toUpperCase()
})

const websiteLabel = computed(() => {
  try {
    return new URL(author.value?.website ?? '').hostname.replace(/^www\./, '')
  } catch {
    return author.value?.website ?? ''
  }
})
</script>
