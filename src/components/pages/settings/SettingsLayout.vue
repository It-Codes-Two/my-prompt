<template>
  <div class="min-h-screen bg-[var(--bg)]">
    <header class="lg:hidden sticky top-0 z-20 h-[52px] flex items-center px-4 gap-3 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur shrink-0">
      <button
        v-if="mobilePanelOpen"
        type="button"
        class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0 cursor-pointer"
        aria-label="Back to settings"
        @click="backToNav()"
      >
        <ArrowLeft :size="18" />
      </button>
      <RouterLink
        v-else
        to="/dashboard"
        class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors no-underline shrink-0"
        aria-label="Back to dashboard"
      >
        <ArrowLeft :size="18" />
      </RouterLink>
      <span class="text-[15px] font-semibold tracking-tight flex-1 truncate">
        {{ mobilePanelOpen ? sectionTitle : 'Settings' }}
      </span>
    </header>

    <div class="overflow-y-auto lg:min-h-screen">
      <div class="max-w-3xl mx-auto px-4 py-6 sm:px-6 lg:px-6 lg:py-10 pb-16">
        <div class="flex flex-col lg:flex-row gap-8 lg:gap-14 items-start justify-center">
          <div v-if="showNav" class="w-full lg:w-[200px] shrink-0">
            <div class="hidden lg:flex items-center gap-2.5 mb-6">
              <RouterLink
                to="/dashboard"
                class="w-7 h-7 rounded-[var(--radius-sm)] grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline shrink-0"
                aria-label="Back to dashboard"
              >
                <ArrowLeft :size="16" />
              </RouterLink>
              <span class="text-[15px] font-semibold tracking-tight">Settings</span>
            </div>

            <SettingsSidebar />
          </div>

          <div v-if="showPanel" class="flex-1 w-full max-w-md min-w-0">
            <SettingsHeader />
            <SettingsPanel @delete-account="$emit('delete-account')" />
            <div v-if="saveSuccess || isDirty" class="flex items-center justify-end gap-2 mt-10">
              <button
                v-if="isDirty"
                type="button"
                :disabled="saving"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
                @click="save()"
              >
                <LoaderCircle v-if="saving" :size="15" class="animate-spin" />
                Save
              </button>
              <span
                v-if="saveSuccess"
                class="inline-flex items-center gap-1.5 text-[12px] text-[var(--success)]"
              >
                <Check :size="14" />
                Saved
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, Check, LoaderCircle } from '@lucide/vue'
import { SETTINGS_SECTION_LABELS } from '@/constants/settingsNav'
import SettingsSidebar from '@/components/pages/settings/SettingsSidebar.vue'
import SettingsHeader from '@/components/pages/settings/SettingsHeader.vue'
import SettingsPanel from '@/components/pages/settings/SettingsPanel.vue'
import { useSettingsContext } from '@/composables/settings/useSettingsContext'

defineEmits<{ 'delete-account': [] }>()

const { activeSection, isDesktop, mobilePanelOpen, backToNav, saving, saveSuccess, isDirty, save } = useSettingsContext()

const showNav = computed(() => isDesktop.value || !mobilePanelOpen.value)
const showPanel = computed(() => isDesktop.value || mobilePanelOpen.value)

const sectionTitle = computed(() => SETTINGS_SECTION_LABELS[activeSection.value].title)
</script>
