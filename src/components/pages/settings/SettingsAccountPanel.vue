<template>
  <div class="w-full divide-y divide-[var(--border)]">
    <SettingsRow label="Esporta dati" description="Scarica prompt e impostazioni in JSON">
      <button
        type="button"
        disabled
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--muted)] cursor-not-allowed"
      >
        Presto
      </button>
    </SettingsRow>

    <SettingsRow label="Elimina account" description="Cancella definitivamente account e tutti i dati">
      <button
        type="button"
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--danger)] text-[var(--danger)] hover:bg-[var(--danger-bg)] transition-colors cursor-pointer"
        @click="$emit('delete-account')"
      >
        Elimina
      </button>
    </SettingsRow>
  </div>
</template>

<script setup lang="ts">
import SettingsRow from '@/components/ui/SettingsRow.vue'

defineEmits<{ 'delete-account': [] }>()
</script>
