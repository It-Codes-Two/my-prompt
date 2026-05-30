<template>
  <header class="shrink-0 mb-6 lg:mb-8">
    <div class="w-full text-left lg:text-center">
      <h1 class="hidden lg:block text-[20px] font-semibold tracking-[-0.02em]">{{ meta.title }}</h1>
      <p class="text-[13px] text-[var(--muted)] lg:mt-1">{{ meta.description }}</p>

    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { SETTINGS_SECTION_LABELS } from '@/constants/settingsNav'
import { useSettingsContext } from '@/composables/settings/useSettingsContext'

const { activeSection } = useSettingsContext()

const meta = computed(() => SETTINGS_SECTION_LABELS[activeSection.value])
</script>
