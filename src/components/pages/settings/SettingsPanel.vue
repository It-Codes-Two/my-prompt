<template>
  <SettingsProfilePanel v-if="activeSection === 'profile'" />
  <SettingsAppearancePanel v-else-if="activeSection === 'appearance'" />
  <SettingsNotificationsPanel v-else-if="activeSection === 'notifications'" />
  <SettingsIntegrationsPanel v-else-if="activeSection === 'integrations'" />
  <SettingsAccountPanel v-else-if="activeSection === 'account'" @delete-account="$emit('delete-account')" />
</template>

<script setup lang="ts">
import SettingsProfilePanel from './SettingsProfilePanel.vue'
import SettingsAppearancePanel from './SettingsAppearancePanel.vue'
import SettingsNotificationsPanel from './SettingsNotificationsPanel.vue'
import SettingsIntegrationsPanel from './SettingsIntegrationsPanel.vue'
import SettingsAccountPanel from './SettingsAccountPanel.vue'
import { useSettingsContext } from '@/composables/settings/useSettingsContext'

defineEmits<{ 'delete-account': [] }>()

const { activeSection } = useSettingsContext()
</script>
