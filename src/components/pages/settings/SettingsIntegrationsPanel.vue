<template>
  <div class="w-full divide-y divide-[var(--border)]">
    <SettingsRow label="Estensione browser" description="Incolla prompt direttamente in ChatGPT, Claude e altri">
      <span class="text-[12px] text-[var(--muted)]">Presto disponibile</span>
    </SettingsRow>

    <SettingsRow label="API Key" description="Per integrazioni custom e automazioni">
      <button
        type="button"
        disabled
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--muted)] cursor-not-allowed"
      >
        Presto
      </button>
    </SettingsRow>
  </div>
</template>

<script setup lang="ts">
import SettingsRow from '@/components/ui/SettingsRow.vue'
</script>
