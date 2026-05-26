<template>
  <nav class="w-full">
    <div v-for="group in SETTINGS_NAV_GROUPS" :key="group.label" class="mb-2">
      <div class="px-2 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)] sm:text-left">
        {{ group.label }}
      </div>
      <button
        v-for="item in group.items"
        :key="item.id"
        type="button"
        :class="[
          'w-full flex items-center sm:justify-start gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] cursor-pointer transition-colors',
          activeSection === item.id
            ? 'bg-[var(--accent-bg)] text-[var(--accent)] font-medium'
            : 'text-[var(--fg)] hover:bg-[var(--hover)]',
        ]"
        @click="setSection(item.id)"
      >
        <component :is="item.icon" :size="18" class="shrink-0" />
        {{ item.label }}
      </button>
    </div>

    <div class="mt-4 pt-2">
      <button
        type="button"
        class="w-full flex items-center sm:justify-start gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] cursor-pointer transition-colors"
        @click="showLogoutModal = true"
      >
        <LogOut :size="18" class="shrink-0" />
        Esci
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
import { LogOut } from '@lucide/vue'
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
