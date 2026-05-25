<template>
  <SettingsLayout @delete-account="handleDeleteAccount" />
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import SettingsLayout from '@/components/pages/settings/SettingsLayout.vue'
import { provideSettings } from '@/composables/settings/useSettingsContext'

const router = useRouter()
const { deleteAccount } = provideSettings()

async function handleDeleteAccount() {
  if (!confirm('Eliminare definitivamente il tuo account e tutti i dati? Questa azione è irreversibile.')) return
  await deleteAccount()
  router.push('/login')
}
</script>
