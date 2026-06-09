<template>
  <div class="min-h-screen bg-[var(--bg)]">
    <!-- Header -->
    <header class="sticky top-0 z-20 h-[52px] flex items-center px-5 gap-3 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur">
      <RouterLink to="/community" class="flex items-center gap-2 no-underline">
        <AppLogo class="h-6 w-auto" />
      </RouterLink>
      <span class="px-2 py-0.5 text-[11px] font-medium rounded-full bg-[var(--accent-bg)] text-[var(--accent)]">
        Shared prompt
      </span>
    </header>

    <!-- Loading -->
    <div v-if="pending" class="flex items-center justify-center py-32">
      <LoaderCircle :size="24" class="animate-spin text-[var(--muted)]" />
    </div>

    <!-- Not found -->
    <div v-else-if="notFound" class="flex flex-col items-center justify-center py-32 text-center px-6">
      <Unlink :size="40" class="text-[var(--muted)] mb-4" />
      <h1 class="text-[20px] font-semibold text-[var(--fg)] mb-2">Link not found</h1>
      <p class="text-[14px] text-[var(--muted)] mb-6">This link may have been revoked or doesn't exist.</p>
      <RouterLink
        to="/community"
        class="px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity no-underline"
      >
        Browse community
      </RouterLink>
    </div>

    <!-- Content -->
    <main v-else-if="shareLink" class="max-w-2xl mx-auto px-5 py-10">
      <!-- Owner badge -->
      <div v-if="isOwner" class="flex items-center gap-2 mb-6 px-3 py-2 rounded-[var(--radius-sm)] bg-[var(--accent-bg)] border border-[var(--accent)]/20 text-[13px] text-[var(--accent)]">
        <Info :size="14" />
        This is your shared prompt.
        <RouterLink to="/dashboard" class="font-medium underline ml-auto">Go to dashboard →</RouterLink>
      </div>

      <!-- Title -->
      <h1 class="text-[26px] font-bold tracking-tight text-[var(--fg)] mb-3">
        {{ shareLink.title || 'Untitled' }}
      </h1>

      <!-- Tags -->
      <div v-if="shareLink.tags?.length" class="flex flex-wrap gap-1.5 mb-6">
        <span
          v-for="tag in shareLink.tags"
          :key="tag"
          class="px-2 py-0.5 text-[11px] rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]"
        >
          {{ tag }}
        </span>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-2 mb-8">
        <button
          type="button"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
          @click="onCopy"
        >
          <Copy :size="14" />
          Copy prompt
        </button>
        <button
          v-if="!saved"
          type="button"
          :disabled="saving"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--fg)] text-[13px] font-medium hover:bg-[var(--hover)] transition-colors disabled:opacity-50 cursor-pointer"
          @click="onSave"
        >
          <LoaderCircle v-if="saving" :size="14" class="animate-spin" />
          <BookmarkPlus v-else :size="14" />
          Save to library
        </button>
        <span v-else class="inline-flex items-center gap-1.5 text-[13px] text-[var(--success)]">
          <Check :size="14" />
          Saved! <RouterLink to="/dashboard" class="underline">Open dashboard →</RouterLink>
        </span>
      </div>

      <!-- Variables -->
      <div v-if="variables.length" class="mb-6 p-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] space-y-3">
        <p class="text-[12px] font-semibold uppercase tracking-wider text-[var(--muted)]">Variables</p>
        <div v-for="v in variables" :key="v" class="flex flex-col gap-1">
          <label class="text-[12px] font-medium text-[var(--fg)]">{{ v }}</label>
          <input
            v-model="variableValues[v]"
            type="text"
            :placeholder="`Enter ${v}…`"
            class="w-full px-3 py-2 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] transition-colors"
          />
        </div>
      </div>

      <!-- Content -->
      <div class="p-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] font-mono text-[13px] text-[var(--fg)] whitespace-pre-wrap leading-relaxed">
        {{ shareLink.content }}
      </div>

      <!-- Auth modal -->
      <BaseModal
        :open="showSaveAuthModal"
        :icon="BookmarkPlus"
        icon-bg-class="bg-[var(--accent-bg)]"
        icon-class="text-[var(--accent)]"
        title="Save to your library"
        description="Sign in or create a free account to save this prompt to your personal library."
        confirm-label="Sign in"
        cancel-label="Sign up free"
        @close="showSaveAuthModal = false"
        @confirm="router.push(buildLoginRedirect(`/share/${token}`))"
        @cancel="router.push({ path: '/register', query: { redirect: `/share/${token}` } })"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { LoaderCircle, Unlink, Copy, BookmarkPlus, Check, Info } from '@lucide/vue'
import AppLogo from '@/components/ui/AppLogo.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import { useSharedPromptView } from '@/composables/community/useSharedPromptView'
import { buildLoginRedirect } from '@/composables/auth/useAuthRedirect'

const route = useRoute()
const router = useRouter()
const token = computed(() => String(route.params.token ?? ''))

const {
  shareLink,
  pending,
  notFound,
  variables,
  variableValues,
  isOwner,
  showSaveAuthModal,
  saving,
  saved,
  onCopy,
  onSave,
} = useSharedPromptView(token)
</script>
