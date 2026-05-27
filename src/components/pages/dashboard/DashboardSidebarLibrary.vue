<template>
  <div>
    <div class="px-3 pt-4 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
      My Library
    </div>
    <button
      v-for="item in DASHBOARD_NAV_ITEMS"
      :key="item.filter"
      type="button"
      :class="[
        'w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] cursor-pointer transition-colors text-left',
        !activeFolderId && activeFilter === item.filter
          ? 'bg-[var(--accent-bg)] text-[var(--accent)] font-medium'
          : 'text-[var(--fg)] hover:bg-[var(--hover)]',
      ]"
      @click="selectFilter(item.filter)"
    >
      <component :is="item.icon" :size="18" class="shrink-0" />
      {{ item.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { DASHBOARD_NAV_ITEMS } from '@/constants/dashboardNav'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { filters } = useDashboardContext()
const router = useRouter()
const route = useRoute()

const activeFolderId = filters.activeFolderId
const activeFilter = filters.activeFilter

function selectFilter(filter: typeof DASHBOARD_NAV_ITEMS[number]['filter']) {
  filters.setFilter(filter)
  if (route.name !== 'dashboard') router.push({ name: 'dashboard' })
}
</script>
