<template>
  <BaseModal
    :open="open"
    title="Uscire dall'account?"
    message="Verrai disconnesso da MyPrompt. Potrai accedere di nuovo in qualsiasi momento."
    :icon="LogOut"
    icon-bg-class="bg-[var(--accent-bg)]"
    icon-class="text-[var(--accent)]"
    :dismissible="false"
    @close="$emit('close')"
  >
    <template #actions>
      <button
        type="button"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] text-[13px] font-medium hover:bg-[var(--hover)] transition-colors cursor-pointer"
        @click="$emit('close')"
      >
        Annulla
      </button>
      <button
        type="button"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
        @click="$emit('confirm')"
      >
        Esci
      </button>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { LogOut } from '@lucide/vue'
import BaseModal from '@/components/ui/BaseModal.vue'

defineProps<{ open: boolean }>()

defineEmits<{ close: []; confirm: [] }>()
</script>
