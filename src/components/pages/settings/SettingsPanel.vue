<template>
  <SettingsProfilePanel v-if="activeSection === 'profile'" />
  <SettingsPublicProfilePanel v-else-if="activeSection === 'public-profile'" />
  <SettingsAppearancePanel v-else-if="activeSection === 'appearance'" />
  <SettingsIntegrationsPanel v-else-if="activeSection === 'integrations'" />
  <SettingsSubscriptionPanel v-else-if="activeSection === 'subscription'" />
  <SettingsAccountPanel v-else-if="activeSection === 'account'" @delete-account="$emit('delete-account')" />
</template>

<script setup lang="ts">
import SettingsProfilePanel from './SettingsProfilePanel.vue'
import SettingsPublicProfilePanel from './SettingsPublicProfilePanel.vue'
import SettingsAppearancePanel from './SettingsAppearancePanel.vue'
import SettingsIntegrationsPanel from './SettingsIntegrationsPanel.vue'
import SettingsSubscriptionPanel from './SettingsSubscriptionPanel.vue'
import SettingsAccountPanel from './SettingsAccountPanel.vue'
import { useSettingsContext } from '@/composables/settings/useSettingsContext'

defineEmits<{ 'delete-account': [] }>()

const { activeSection } = useSettingsContext()
</script>
