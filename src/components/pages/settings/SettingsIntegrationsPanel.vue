<template>
  <div class="w-full divide-y divide-[var(--border)]">
    <SettingsRow label="Browser extension" description="Paste prompts directly into ChatGPT, Claude, and others">
      <span class="text-[12px] text-[var(--muted)]">Coming soon</span>
    </SettingsRow>

    <SettingsRow label="API Key" description="For custom integrations and automations">
      <button
        type="button"
        disabled
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--muted)] cursor-not-allowed"
      >
        Coming soon
      </button>
    </SettingsRow>
  </div>
</template>

<script setup lang="ts">
import SettingsRow from '@/components/ui/SettingsRow.vue'
</script>
