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

      <SettingsRow
        v-if="!isPro"
        label="Usage"
        description="Prompts and folders used on the Free plan"
      >
        <div class="text-right text-[12px] text-(--muted) space-y-0.5">
          <div>{{ promptUsage.current }} / {{ promptUsage.max }} prompts</div>
          <div>{{ folderUsage.current }} / {{ folderUsage.max }} folder</div>
        </div>
      </SettingsRow>

      <div v-if="!isPro" class="py-4">
        <div class="grid grid-cols-2 gap-3 mb-4">
          <div class="p-4 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)]">
            <div class="text-[11px] font-semibold text-(--muted) mb-3 uppercase tracking-wider">Free</div>
            <ul class="space-y-1.5 text-[12px] text-(--fg)">
              <li class="flex items-center gap-2"><Check :size="11" class="text-(--muted) shrink-0" /> Up to 5 prompts</li>
              <li class="flex items-center gap-2"><Check :size="11" class="text-(--muted) shrink-0" /> 1 folder</li>
              <li class="flex items-center gap-2"><Check :size="11" class="text-(--muted) shrink-0" /> Variable templates</li>
              <li class="flex items-center gap-2"><Check :size="11" class="text-(--muted) shrink-0" /> Browser extension</li>
            </ul>
            <div class="mt-3 text-[14px] font-semibold text-(--fg)">€0 / month</div>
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
              <Sparkles :size="11" class="text-(--accent)" />
              <span class="text-[11px] font-semibold uppercase tracking-wider text-(--accent)">Pro</span>
            </div>
            <ul class="space-y-1.5 text-[12px] text-(--fg)">
              <li class="flex items-center gap-2"><Check :size="11" class="text-(--accent) shrink-0" /> Unlimited prompts</li>
              <li class="flex items-center gap-2"><Check :size="11" class="text-(--accent) shrink-0" /> Unlimited folders</li>
              <li class="flex items-center gap-2"><Check :size="11" class="text-(--accent) shrink-0" /> Everything in Free</li>
              <li class="flex items-center gap-2"><Check :size="11" class="text-(--accent) shrink-0" /> Priority support</li>
            </ul>
            <div class="mt-3 text-[14px] font-semibold text-(--accent)">€4.99 / month</div>
          </div>
        </div>

        <button
          class="w-full py-2.5 rounded-[var(--radius-sm)] text-[13px] font-semibold text-white transition-opacity cursor-pointer flex items-center justify-center gap-2"
          style="background: var(--accent)"
          :class="{ 'opacity-70 cursor-not-allowed': isLoading }"
          :disabled="isLoading"
          @click="redirectToCheckout"
        >
          <Loader2 v-if="isLoading" :size="14" class="animate-spin" />
          <span>{{ isLoading ? 'Redirecting…' : 'Upgrade to Pro — €4.99/month' }}</span>
        </button>
      </div>

      <SettingsRow
        v-if="isPro"
        label="Manage subscription"
        description="Change plan, cancel, or view invoices"
      >
        <button
          type="button"
          class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-(--fg) hover:bg-(--hover) transition-colors cursor-pointer flex items-center gap-1.5"
          :class="{ 'opacity-70 cursor-not-allowed': isLoading }"
          :disabled="isLoading"
          @click="redirectToPortal"
        >
          <Loader2 v-if="isLoading" :size="12" class="animate-spin" />
          <span>{{ isLoading ? 'Loading…' : 'Manage' }}</span>
        </button>
      </SettingsRow>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Check, CheckCircle, Loader2, Sparkles } from '@lucide/vue'
import SettingsRow from '@/components/ui/SettingsRow.vue'
import { usePlan } from '@/composables/usePlan'
import { useStripe } from '@/composables/useStripe'

const route = useRoute()
const { isPro, promptUsage, folderUsage } = usePlan()
const { redirectToCheckout, redirectToPortal, isLoading } = useStripe()

const checkoutSuccess = computed(() => route.query.checkout === 'success')
</script>
