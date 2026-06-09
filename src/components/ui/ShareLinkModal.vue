<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-150"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        @keydown.escape="$emit('close')"
        @click.self="$emit('close')"
      >
        <div class="absolute inset-0 bg-black/45 backdrop-blur-[2px] pointer-events-none" />
        <div
          role="dialog"
          aria-modal="true"
          class="relative w-full max-w-[400px] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] shadow-2xl p-6"
        >
          <!-- Header -->
          <div class="flex items-center justify-between mb-5">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-full bg-[var(--accent-bg)] grid place-items-center">
                <Link2 :size="18" class="text-[var(--accent)]" />
              </div>
              <h3 class="text-[16px] font-semibold text-[var(--fg)]">Share link</h3>
            </div>
            <button
              type="button"
              class="w-7 h-7 grid place-items-center rounded-[var(--radius-sm)] text-[var(--muted)] hover:bg-[var(--hover)] transition-colors cursor-pointer"
              @click="$emit('close')"
            >
              <X :size="16" />
            </button>
          </div>

          <!-- No link yet -->
          <template v-if="!shareUrl">
            <p class="text-[13px] text-[var(--muted)] leading-relaxed mb-5">
              Generate a private link to share this prompt with anyone — no login required to view it.
            </p>
            <button
              type="button"
              :disabled="generating"
              class="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
              @click="$emit('generate')"
            >
              <LoaderCircle v-if="generating" :size="15" class="animate-spin" />
              <Link2 v-else :size="15" />
              Generate link
            </button>
          </template>

          <!-- Link exists -->
          <template v-else>
            <p class="text-[12px] text-[var(--muted)] mb-2">Anyone with this link can view the prompt.</p>
            <div class="flex items-center gap-2 mb-5">
              <code class="flex-1 min-w-0 px-3 py-2 text-[12px] font-mono bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-sm)] text-[var(--fg)] truncate">
                {{ shareUrl }}
              </code>
              <button
                type="button"
                class="shrink-0 flex items-center gap-1.5 px-3 py-2 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--fg)] hover:bg-[var(--hover)] transition-colors cursor-pointer"
                @click="copy"
              >
                <Check v-if="copySuccess" :size="13" class="text-[var(--success)]" />
                <Copy v-else :size="13" />
                {{ copySuccess ? 'Copied!' : 'Copy' }}
              </button>
            </div>
            <button
              type="button"
              :disabled="revoking"
              class="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-[var(--radius-sm)] border border-[var(--danger)]/40 text-[var(--danger)] text-[13px] hover:bg-[var(--danger-bg)] transition-colors disabled:opacity-50 cursor-pointer"
              @click="$emit('revoke')"
            >
              <LoaderCircle v-if="revoking" :size="14" class="animate-spin" />
              <Unlink v-else :size="14" />
              Revoke link
            </button>
          </template>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Link2, X, Copy, Check, LoaderCircle, Unlink } from '@lucide/vue'

const props = defineProps<{
  open: boolean
  shareUrl: string | null
  generating: boolean
  revoking: boolean
}>()

defineEmits<{
  close: []
  generate: []
  revoke: []
}>()

const copySuccess = ref(false)

async function copy() {
  if (!props.shareUrl) return
  await navigator.clipboard.writeText(props.shareUrl)
  copySuccess.value = true
  setTimeout(() => { copySuccess.value = false }, 2000)
}
</script>
