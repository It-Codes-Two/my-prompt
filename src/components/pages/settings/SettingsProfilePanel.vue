<template>
  <div class="w-full">
    <div class="flex flex-col items-center text-center mb-8">
      <!-- Avatar -->
      <div class="relative mb-3">
        <img
          v-if="photoURL"
          :src="photoURL"
          alt="Profile photo"
          class="w-14 h-14 rounded-full object-cover"
        />
        <div
          v-else
          class="w-14 h-14 rounded-full bg-[var(--accent)] grid place-items-center text-white text-lg font-semibold"
        >
          {{ initials }}
        </div>
      </div>

      <div class="text-[15px] font-medium">{{ name || '—' }}</div>
      <div class="text-[13px] text-[var(--muted)]">{{ email }}</div>
    </div>

    <div class="space-y-4 text-left">
      <div class="flex flex-col gap-1.5">
        <label class="text-[12px] font-medium text-[var(--muted)]">Name</label>
        <input
          v-model="name"
          type="text"
          class="w-full px-3 py-2.5 text-[14px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] outline-none focus:border-[var(--accent)] transition-colors"
        />
      </div>
      <div class="flex flex-col gap-1.5">
        <label class="text-[12px] font-medium text-[var(--muted)]">Email</label>
        <input
          v-model="email"
          type="email"
          class="w-full px-3 py-2.5 text-[14px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] outline-none focus:border-[var(--accent)] transition-colors"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCurrentUser } from 'vuefire'
import { useSettingsContext } from '@/composables/settings/useSettingsContext'

const { name, email, initials } = useSettingsContext()

const user = useCurrentUser()

const photoURL = computed(() => user.value?.photoURL ?? null)
</script>
