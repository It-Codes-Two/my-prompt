<template>
  <div class="w-full divide-y divide-[var(--border)]">
    <SettingsRow
      v-for="item in items"
      :key="item.key"
      :label="item.label"
      :description="item.description"
    >
      <BaseToggle
        :model-value="values[item.key]"
        @update:model-value="v => setNotif(item.key, v)"
      />
    </SettingsRow>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseToggle from '@/components/ui/BaseToggle.vue'
import SettingsRow from '@/components/ui/SettingsRow.vue'
import { useSettingsContext } from '@/composables/settings/useSettingsContext'

const { notifPush, notifEmail, notifSounds } = useSettingsContext()

type NotifKey = 'notifPush' | 'notifEmail' | 'notifSounds'

const values = computed(() => ({
  notifPush: notifPush.value,
  notifEmail: notifEmail.value,
  notifSounds: notifSounds.value,
}))

function setNotif(key: NotifKey, val: boolean) {
  if (key === 'notifPush') notifPush.value = val
  else if (key === 'notifEmail') notifEmail.value = val
  else notifSounds.value = val
}

const items: { key: NotifKey; label: string; description: string }[] = [
  { key: 'notifPush', label: 'Notifiche push', description: 'Aggiornamenti sulle novità' },
  { key: 'notifEmail', label: 'Email settimanali', description: 'Riepilogo prompt più usati' },
  { key: 'notifSounds', label: 'Suoni', description: 'Feedback sonoro sulle azioni' },
]
</script>
