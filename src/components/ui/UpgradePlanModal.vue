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
          class="relative w-full max-w-[480px] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] shadow-2xl p-6"
        >
          <div class="flex items-start justify-between mb-5">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <Sparkles :size="16" class="text-[var(--accent)]" />
                <h3 class="text-[17px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Upgrade to Pro
                </h3>
              </div>
              <p class="text-[13px] text-[var(--muted)] leading-relaxed">
                {{ limitMessage }}
              </p>
            </div>
            <button
              class="p-1 rounded hover:bg-[var(--hover)] transition-colors cursor-pointer"
              @click="$emit('close')"
            >
              <X :size="16" class="text-[var(--muted)]" />
            </button>
          </div>

          <div class="grid grid-cols-2 gap-3 mb-5">
            <div class="p-4 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)]">
              <div class="text-[11px] font-semibold text-[var(--muted)] mb-3 uppercase tracking-wider">
                Free
              </div>
              <ul class="space-y-2">
                <li class="flex items-center gap-2 text-[12px] text-[var(--fg)]">
                  <Check :size="11" class="text-[var(--muted)] shrink-0" />
                  <span>{{ promptUsage.current }} / {{ promptUsage.max }} prompts</span>
                </li>
                <li class="flex items-center gap-2 text-[12px] text-[var(--fg)]">
                  <Check :size="11" class="text-[var(--muted)] shrink-0" />
                  <span>{{ folderUsage.current }} / {{ folderUsage.max }} folder</span>
                </li>
              </ul>
              <div class="mt-3 text-[13px] font-semibold text-[var(--fg)]">€0</div>
            </div>

            <div
              class="p-4 rounded-[var(--radius-sm)] border-2 relative"
              style="border-color: var(--accent); background: color-mix(in srgb, var(--accent) 6%, var(--bg))"
            >
              <div
                class="absolute -top-2.5 left-3 text-[10px] font-semibold px-2 py-0.5 rounded-full text-white"
                style="background: var(--accent)"
              >
                Recommended
              </div>
              <div class="flex items-center gap-1.5 mb-3">
                <Sparkles :size="11" class="text-[var(--accent)]" />
                <span class="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">Pro</span>
              </div>
              <ul class="space-y-2">
                <li class="flex items-center gap-2 text-[12px] text-[var(--fg)]">
                  <Check :size="11" class="text-[var(--accent)] shrink-0" />
                  <span>Unlimited prompts</span>
                </li>
                <li class="flex items-center gap-2 text-[12px] text-[var(--fg)]">
                  <Check :size="11" class="text-[var(--accent)] shrink-0" />
                  <span>Unlimited folders</span>
                </li>
              </ul>
              <div class="mt-3 text-[13px] font-semibold text-[var(--accent)]">€4.99 / month</div>
            </div>
          </div>

          <button
            class="w-full py-2.5 rounded-[var(--radius-sm)] text-[13px] font-semibold text-white transition-opacity cursor-pointer flex items-center justify-center gap-2"
            style="background: var(--accent)"
            :class="{ 'opacity-70 cursor-not-allowed': isLoading }"
            :disabled="isLoading"
            @click="handleUpgrade"
          >
            <Loader2 v-if="isLoading" :size="14" class="animate-spin" />
            <span>{{ isLoading ? 'Redirecting…' : 'Upgrade to Pro →' }}</span>
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Sparkles, X, Check, Loader2 } from '@lucide/vue'
import { usePlan } from '@/composables/usePlan'
import { useStripe } from '@/composables/useStripe'

const props = defineProps<{
  open: boolean
  reason: 'prompt' | 'folder'
}>()

defineEmits<{ close: [] }>()

const { promptUsage, folderUsage } = usePlan()
const { redirectToCheckout, isLoading } = useStripe()

const limitMessage = computed(() =>
  props.reason === 'prompt'
    ? 'The Free plan allows up to 5 prompts. Upgrade to Pro for unlimited.'
    : 'The Free plan allows 1 folder. Upgrade to Pro for unlimited.',
)

function handleUpgrade() {
  redirectToCheckout()
}
</script>
