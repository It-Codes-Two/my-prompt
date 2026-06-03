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
