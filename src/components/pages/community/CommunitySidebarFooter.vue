<template>
  <div class="px-2 py-3 border-t border-[var(--border)] shrink-0 space-y-1">
    <RouterLink
      :to="myPromptsRoute"
      class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
    >
      <component :is="COMMUNITY_MY_PROMPTS.icon" :size="18" class="shrink-0 text-[var(--accent)]" />
      <div class="flex-1 min-w-0">
        <div>{{ COMMUNITY_MY_PROMPTS.label }}</div>
        <div class="text-[11px] text-[var(--muted)] font-normal truncate">
          {{ isLoggedIn ? COMMUNITY_MY_PROMPTS.descriptionAuth : COMMUNITY_MY_PROMPTS.descriptionGuest }}
        </div>
      </div>
    </RouterLink>

    <RouterLink
      v-if="!isLoggedIn"
      :to="{ name: 'register' }"
      class="w-full flex items-center gap-2.5 px-3 py-2 rounded-[var(--radius-sm)] text-[12px] text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
    >
      <UserPlus :size="16" class="shrink-0" />
      Pubblica un prompt
    </RouterLink>

    <RouterLink
      v-else
      to="/dashboard"
      class="w-full flex items-center gap-2.5 px-3 py-2 rounded-[var(--radius-sm)] text-[12px] text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
    >
      <Globe :size="16" class="shrink-0" />
      Pubblica un prompt
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Globe, UserPlus } from '@lucide/vue'
import { useCurrentUser } from 'vuefire'
import { COMMUNITY_MY_PROMPTS } from '@/constants/communityNav'
import { useCommunityRoutes } from '@/composables/community/useCommunityRoutes'

const user = useCurrentUser()
const { libraryRoute } = useCommunityRoutes()
const isLoggedIn = computed(() => Boolean(user.value))

const myPromptsRoute = computed(() =>
  isLoggedIn.value
    ? libraryRoute.value
    : { path: '/login', query: { redirect: '/dashboard' } },
)
</script>
