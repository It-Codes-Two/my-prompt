<template>
  <div class="flex-1 overflow-y-auto">
    <div class="max-w-5xl mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <header class="mb-8">
        <h1 class="text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-tight text-[var(--fg)] mb-2">
          {{ title }}
        </h1>
        <p class="text-[14px] text-[var(--muted)] leading-relaxed">
          {{ description }}
        </p>
        <p v-if="!pending && prompts.length" class="text-[12px] text-[var(--accent)] font-medium mt-2">
          {{ prompts.length }} prompt
        </p>
      </header>

      <div v-if="pending" class="text-center py-16">
        <p class="text-[14px] text-[var(--muted)]">Caricamento...</p>
      </div>

      <CommunityEmptyState
        v-else-if="!prompts.length"
        :icon="SearchX"
        :title="emptyTitle"
        :message="emptyMessage"
      />

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        <CommunityPromptCard
          v-for="prompt in prompts"
          :key="prompt.id"
          :prompt="prompt"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { SearchX } from '@lucide/vue'
import CommunityPromptCard from '@/components/pages/community/CommunityPromptCard.vue'
import CommunityEmptyState from '@/components/pages/community/CommunityEmptyState.vue'
import { useCommunityContext } from '@/composables/community/useCommunityContext'

const { navigation, data } = useCommunityContext()

const title = navigation.sectionTitle
const description = navigation.sectionDescription
const prompts = data.displayPrompts
const pending = data.pending

const emptyTitle = computed(() => {
  if (navigation.isSearchActive.value) return 'Nessun risultato'
  if (navigation.category.value) return 'Nessun prompt in questa categoria'
  return 'Nessun prompt disponibile'
})

const emptyMessage = computed(() => {
  if (navigation.isSearchActive.value) return 'Prova con parole chiave diverse.'
  if (navigation.category.value) return 'Non ci sono ancora prompt in questa categoria.'
  return 'Torna a controllare presto.'
})
</script>
