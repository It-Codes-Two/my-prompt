<template>
  <nav class="w-full">
    <div
      v-for="group in SETTINGS_NAV_GROUPS"
      :key="group.label"
      class="mb-1 lg:mb-2 rounded-[var(--radius)] lg:rounded-none border border-[var(--border)] lg:border-0 overflow-hidden"
    >
      <div class="px-3 lg:px-2 pt-3 lg:pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)] bg-[var(--surface)] lg:bg-transparent">
        {{ group.label }}
      </div>
      <button
        v-for="item in group.items"
        :key="item.id"
        type="button"
        :class="[
          'w-full flex items-center justify-between gap-2.5 px-3 py-3 lg:py-[7px] text-[13px] cursor-pointer transition-colors border-t border-[var(--border)] lg:border-0 bg-[var(--surface)] lg:bg-transparent',
          activeSection === item.id
            ? 'lg:bg-[var(--accent-bg)] lg:text-[var(--accent)] lg:font-medium text-[var(--fg)]'
            : 'text-[var(--fg)] hover:bg-[var(--hover)]',
        ]"
        @click="setSection(item.id)"
      >
        <span class="flex items-center gap-2.5 min-w-0">
          <component :is="item.icon" :size="18" class="shrink-0" />
          <span class="truncate">{{ item.label }}</span>
        </span>
        <ChevronRight :size="16" class="shrink-0 text-[var(--muted)] lg:hidden" />
      </button>
    </div>

    <div class="mt-4 pt-2">
      <button
        type="button"
        class="w-full flex items-center gap-2.5 px-3 py-3 lg:py-[7px] rounded-[var(--radius)] lg:rounded-[var(--radius-sm)] text-[13px] text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] cursor-pointer transition-colors border border-[var(--border)] lg:border-0 bg-[var(--surface)] lg:bg-transparent"
        @click="showLogoutModal = true"
      >
        <LogOut :size="18" class="shrink-0" />
        Log out
      </button>
    </div>

    <SettingsLogoutModal
      :open="showLogoutModal"
      @close="showLogoutModal = false"
      @confirm="confirmLogout"
    />
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronRight, LogOut } from '@lucide/vue'
import { SETTINGS_NAV_GROUPS } from '@/constants/settingsNav'
import SettingsLogoutModal from '@/components/pages/settings/SettingsLogoutModal.vue'
import { useSettingsContext } from '@/composables/settings/useSettingsContext'
import { POST_LOGOUT_ROUTE } from '@/composables/auth/useAuthRedirect'

const router = useRouter()
const { activeSection, setSection, logout } = useSettingsContext()

const showLogoutModal = ref(false)

async function confirmLogout() {
  showLogoutModal.value = false
  await logout()
  router.push(POST_LOGOUT_ROUTE)
}
</script>
