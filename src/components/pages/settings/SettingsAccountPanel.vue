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
import SettingsRow from '@/components/ui/SettingsRow.vue'

defineEmits<{ 'delete-account': [] }>()
</script>
