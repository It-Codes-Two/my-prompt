<template>
  <SettingsLayout @delete-account="handleDeleteAccount" />
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import SettingsLayout from '@/components/pages/settings/SettingsLayout.vue'
import { provideSettings } from '@/composables/settings/useSettingsContext'
import { POST_LOGOUT_ROUTE } from '@/composables/auth/useAuthRedirect'

const router = useRouter()
const { deleteAccount } = provideSettings()

async function handleDeleteAccount() {
  if (!confirm('Permanently delete your account and all data? This action cannot be undone.')) return
  await deleteAccount()
  router.push(POST_LOGOUT_ROUTE)
}
</script>
