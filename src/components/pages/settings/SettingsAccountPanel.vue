<template>
  <div class="w-full divide-y divide-[var(--border)]">
    <SettingsRow label="Export data" description="Download prompts and settings as JSON">
      <button
        type="button"
        disabled
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--muted)] cursor-not-allowed"
      >
        Coming soon
      </button>
    </SettingsRow>

    <SettingsRow label="Guided tour" description="Replay the intro tour of the app">
      <button
        type="button"
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--fg)] hover:bg-[var(--hover)] transition-colors cursor-pointer"
        @click="restartTour"
      >
        Replay tour
      </button>
    </SettingsRow>

    <SettingsRow label="Support" description="Need help? Contact us at support@myprompt.dev">
      <a
        href="mailto:support@myprompt.dev"
        class="px-3 py-1.5 text-[12px] rounded-sm border border-(--border) text-(--fg) hover:bg-(--hover) transition-colors cursor-pointer"
      >
        Contact
      </a>
    </SettingsRow>

    <SettingsRow label="Support MyPrompt" description="If you find it useful, buy us a coffee ☕">
      <a
        href="https://paypal.me/PLACEHOLDER"
        target="_blank"
        rel="noopener"
        class="px-3 py-1.5 text-[12px] rounded-sm border border-(--border) text-(--fg) hover:bg-(--hover) transition-colors cursor-pointer"
      >
        Donate
      </a>
    </SettingsRow>

    <SettingsRow label="Delete account" description="Permanently delete your account and all data">
      <button
        type="button"
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--danger)] text-[var(--danger)] hover:bg-[var(--danger-bg)] transition-colors cursor-pointer"
        @click="$emit('delete-account')"
      >
        Delete
      </button>
    </SettingsRow>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import SettingsRow from '@/components/ui/SettingsRow.vue'
import { scheduleTourRestart } from '@/composables/ui/useTour'

defineEmits<{ 'delete-account': [] }>()

const router = useRouter()

function restartTour() {
  scheduleTourRestart()
  router.push({ name: 'dashboard' })
}
</script>
