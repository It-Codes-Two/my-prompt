<template>
  <aside class="flex flex-col h-full w-[280px] min-w-[280px] bg-[var(--sidebar-bg)] border-r border-[var(--border)]">
    <!-- Header -->
    <div class="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border)] shrink-0">
      <div class="w-7 h-7 rounded-lg bg-[var(--accent)] grid place-items-center text-white text-sm font-bold shrink-0">P</div>
      <span class="text-[15px] font-semibold tracking-tight flex-1">MyPrompt</span>
    </div>

    <!-- Search -->
    <div class="px-4 py-2.5 shrink-0">
      <div class="relative">
        <Search :size="16" class="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none shrink-0" />
        <input
          type="text"
          placeholder="Cerca prompt..."
          :value="searchQuery"
          @input="$emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
          class="w-full pl-8 pr-3 py-2 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] transition-colors"
        />
      </div>
    </div>

    <!-- Nav -->
    <nav class="flex-1 overflow-y-auto px-2 py-1">
      <button
        v-for="item in NAV_ITEMS"
        :key="item.filter"
        :class="[
          'w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] cursor-pointer transition-colors text-left',
          activeFilter === item.filter
            ? 'bg-[var(--accent-bg)] text-[var(--accent)] font-medium'
            : 'text-[var(--fg)] hover:bg-[var(--hover)]',
        ]"
        @click="$emit('filter', item.filter)"
      >
        <component :is="item.icon" :size="18" class="shrink-0" />
        {{ item.label }}
      </button>

      <!-- Folders -->
      <template v-if="folders && folders.length">
        <div class="px-3 pt-4 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
          Cartelle
        </div>
        <button
          v-for="folder in folders"
          :key="folder.id"
          class="w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] text-[var(--fg)] hover:bg-[var(--hover)] cursor-pointer transition-colors text-left"
        >
          <Folder :size="18" class="shrink-0" />
          <span class="truncate">{{ folder.name }}</span>
        </button>
      </template>

      <!-- Tags -->
      <template v-if="allTags.length">
        <div class="px-3 pt-4 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
          Tag
        </div>
        <button
          v-for="tag in allTags"
          :key="tag"
          class="w-full flex items-center gap-2.5 px-3 py-[7px] rounded-[var(--radius-sm)] text-[13px] text-[var(--fg)] hover:bg-[var(--hover)] cursor-pointer transition-colors text-left"
        >
          <Hash :size="18" class="shrink-0 text-[var(--muted)]" />
          <span class="truncate">{{ tag }}</span>
        </button>
      </template>
    </nav>

    <!-- Footer -->
    <div class="flex items-center gap-2.5 px-4 py-3 border-t border-[var(--border)] shrink-0">
      <div class="w-7 h-7 rounded-full bg-[var(--accent)] grid place-items-center text-white text-xs font-semibold shrink-0">
        {{ initials }}
      </div>
      <div class="flex-1 min-w-0">
        <div class="text-[13px] font-medium truncate">{{ displayName }}</div>
        <div class="text-[11px] text-[var(--muted)] truncate">{{ email }}</div>
      </div>
      <RouterLink
        to="/settings"
        class="w-7 h-7 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors shrink-0"
      >
        <Settings :size="18" />
      </RouterLink>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ClipboardList, Clock, Folder, Hash, Search, Settings, Star } from '@lucide/vue'
import type { LucideIcon } from '@lucide/vue'
import type { Folder as FolderType } from '@/types'

defineProps<{
  searchQuery: string
  activeFilter: string
  folders: (FolderType & { id: string })[] | null
  allTags: string[]
  initials: string
  displayName: string
  email: string
}>()

defineEmits<{
  'update:searchQuery': [value: string]
  'filter': [value: string]
}>()

const NAV_ITEMS: { filter: string; icon: LucideIcon; label: string }[] = [
  { filter: 'all',       icon: ClipboardList, label: 'Tutti i prompt' },
  { filter: 'favorites', icon: Star,          label: 'Preferiti' },
  { filter: 'recent',    icon: Clock,         label: 'Recenti' },
]
</script>
