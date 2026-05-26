<template>
  <div class="w-full divide-y divide-[var(--border)]">
    <SettingsRow label="Dark theme" description="Switch between dark and light theme">
      <BaseToggle :model-value="isDark" @update:model-value="toggleTheme" />
    </SettingsRow>

    <SettingsRow label="Accent color" description="Primary interface color">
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
          :aria-label="'Accent color'"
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
