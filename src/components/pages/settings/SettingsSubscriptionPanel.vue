<template>
  <div class="w-full">
    <Transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition-all duration-200"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div
        v-if="checkoutSuccess"
        class="mb-4 px-4 py-3 rounded-[var(--radius-sm)] text-[13px] font-medium flex items-center gap-2"
        style="background: color-mix(in srgb, var(--accent) 12%, transparent); color: var(--accent)"
      >
        <CheckCircle :size="15" />
        Welcome to Pro! Your plan is now active.
      </div>
    </Transition>

    <div class="divide-y divide-[var(--border)]">
      <SettingsRow label="Current plan" description="The plan you are subscribed to">
        <span
          class="text-[11px] font-semibold px-2.5 py-1 rounded-full"
          :class="isPro ? 'text-white' : 'text-(--muted) bg-(--hover)'"
          :style="isPro ? 'background: var(--accent)' : ''"
        >{{ isPro ? 'Pro' : 'Free' }}</span>
      </SettingsRow>

      <SettingsRow label="Pro plan" description="Unlimited prompts, folders, and more">
        <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full text-(--muted) bg-(--hover)">
          Coming soon
        </span>
      </SettingsRow>
    </div>

    <div class="mt-6">
      <div
        class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-(--radius) border"
        style="border-color: var(--border)"
      >
        <div class="flex items-center gap-3">
          <span class="text-lg shrink-0">☕</span>
          <div>
            <p class="text-[13px] font-medium text-(--fg)">Support MyPrompt</p>
            <p class="text-[12px] mt-0.5 text-(--muted)">MyPrompt is free and independent. If it saves you time, consider buying us a coffee.</p>
          </div>
        </div>
        <a
          href="https://paypal.me/myprompt"
          target="_blank"
          rel="noopener"
          class="text-[12px] font-medium px-3 py-1.5 rounded-sm border transition-colors hover:bg-(--hover) shrink-0 whitespace-nowrap text-(--fg-secondary)"
          style="border-color: var(--border)"
        >
          Donate →
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCircle } from '@lucide/vue'
import SettingsRow from '@/components/ui/SettingsRow.vue'
import { usePlan } from '@/composables/usePlan'

const route = useRoute()
const { isPro } = usePlan()

const checkoutSuccess = computed(() => route.query.checkout === 'success')
</script>
