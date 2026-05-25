<template>
  <div class="min-h-screen bg-[var(--bg)] overflow-y-auto">
    <div class="max-w-3xl mx-auto px-6 py-10 pb-16">
      <div class="flex flex-col sm:flex-row gap-10 sm:gap-14 items-start justify-center">
        <div class="w-full sm:w-[200px] shrink-0">
          <div class="flex items-center gap-2.5 mb-6 px-2 sm:px-0">
            <RouterLink
              to="/dashboard"
              class="w-7 h-7 rounded-[var(--radius-sm)] grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline shrink-0"
              aria-label="Torna alla dashboard"
            >
              <ArrowLeft :size="16" />
            </RouterLink>
            <span class="text-[15px] font-semibold tracking-tight">Impostazioni</span>
          </div>

          <SettingsSidebar />
        </div>

        <div class="flex-1 w-full max-w-md min-w-0">
          <SettingsHeader />
          <SettingsPanel @delete-account="$emit('delete-account')" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import SettingsSidebar from '@/components/pages/settings/SettingsSidebar.vue'
import SettingsHeader from '@/components/pages/settings/SettingsHeader.vue'
import SettingsPanel from '@/components/pages/settings/SettingsPanel.vue'

defineEmits<{ 'delete-account': [] }>()
</script>
