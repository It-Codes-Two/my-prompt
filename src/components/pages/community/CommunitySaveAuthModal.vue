<template>
  <BaseModal
    :open="open"
    title="Salva nei miei prompt"
    message="Per aggiungere questo prompt a I miei prompt devi accedere. Registrati gratis o accedi se hai già un account."
    :icon="Library"
    icon-bg-class="bg-[var(--accent-bg)]"
    icon-class="text-[var(--accent)]"
    @close="$emit('close')"
  >
    <template #actions>
      <RouterLink
        :to="loginRoute"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] text-[13px] font-medium hover:bg-[var(--hover)] transition-colors text-center no-underline"
        @click="$emit('close')"
      >
        Accedi
      </RouterLink>
      <RouterLink
        :to="registerRoute"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity text-center no-underline"
        @click="$emit('close')"
      >
        Registrati
      </RouterLink>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Library } from '@lucide/vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import { buildForkAuthRoute } from '@/composables/auth/useAuthRedirect'

const props = defineProps<{
  open: boolean
  forkSlug: string
}>()

defineEmits<{ close: [] }>()

const loginRoute = computed(() => buildForkAuthRoute(props.forkSlug, 'login'))
const registerRoute = computed(() => buildForkAuthRoute(props.forkSlug, 'register'))
</script>
