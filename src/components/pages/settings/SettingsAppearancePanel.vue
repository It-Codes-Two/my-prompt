<template>
  <div class="w-full divide-y divide-[var(--border)]">
    <SettingsRow label="Tema scuro" description="Passa tra tema scuro e chiaro">
      <BaseToggle :model-value="isDark" @update:model-value="toggleTheme" />
    </SettingsRow>

    <SettingsRow label="Colore accento" description="Colore primario dell'interfaccia">
      <div class="flex gap-2">
        <button
          v-for="color in ACCENT_COLORS"
          :key="color"
          type="button"
          :style="{ background: color }"
          :class="[
            'w-6 h-6 rounded-full border-2 transition-colors cursor-pointer',
            currentAccent() === color ? 'border-[var(--fg)]' : 'border-transparent hover:border-[var(--muted)]',
          ]"
          :aria-label="'Colore accento'"
          @click="setAccent(color)"
        />
      </div>
    </SettingsRow>
  </div>
</template>

<script setup lang="ts">
import BaseToggle from '@/components/ui/BaseToggle.vue'
import SettingsRow from '@/components/ui/SettingsRow.vue'
import { useSettingsContext } from '@/composables/settings/useSettingsContext'

const { isDark, toggleTheme, setAccent, currentAccent, ACCENT_COLORS } = useSettingsContext()
</script>
