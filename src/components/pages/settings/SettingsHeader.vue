<template>
  <header class="shrink-0 mb-6 lg:mb-8">
    <div class="w-full text-left lg:text-center">
      <h1 class="hidden lg:block text-[20px] font-semibold tracking-[-0.02em]">{{ meta.title }}</h1>
      <p class="text-[13px] text-[var(--muted)] lg:mt-1">{{ meta.description }}</p>

      <div
        v-if="saveSuccess || isDirty"
        class="flex items-center lg:justify-center gap-2 mt-4 lg:mt-5"
      >
        <span
          v-if="saveSuccess"
          class="inline-flex items-center gap-1.5 text-[12px] text-[var(--success)]"
        >
          <Check :size="14" />
          Salvato
        </span>
        <button
          v-if="isDirty"
          type="button"
          :disabled="saving"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
          @click="save()"
        >
          <LoaderCircle v-if="saving" :size="15" class="animate-spin" />
          Salva
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Check, LoaderCircle } from '@lucide/vue'
import { SETTINGS_SECTION_LABELS } from '@/constants/settingsNav'
import { useSettingsContext } from '@/composables/settings/useSettingsContext'

const { activeSection, saving, saveSuccess, isDirty, save } = useSettingsContext()

const meta = computed(() => SETTINGS_SECTION_LABELS[activeSection.value])
</script>
