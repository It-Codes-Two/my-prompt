<template>
  <div class="flex h-screen overflow-hidden bg-[var(--bg)]">

    <DashboardSidebar
      :search-query="searchQuery"
      :active-filter="activeFilter"
      :folders="(folders as any)"
      :all-tags="allTags"
      :initials="userInitials"
      :display-name="user?.displayName ?? ''"
      :email="user?.email ?? ''"
      @update:search-query="val => searchQuery = val"
      @filter="val => setFilter(val as any)"
    />

    <div class="flex flex-col flex-1 min-w-0">
      <!-- Topbar -->
      <header class="h-[52px] flex items-center px-5 gap-3 border-b border-[var(--border)] shrink-0 bg-[var(--bg)]">
        <div class="text-[13px] text-[var(--muted)] flex items-center gap-1.5 flex-1">
          <span>MyPrompt</span>
          <ChevronRight :size="14" class="shrink-0" />
          <span class="text-[var(--fg)] font-medium">{{ filterLabel }}</span>
        </div>
        <button
          class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity"
          @click="handleCreatePrompt"
        >
          <Plus :size="16" />
          Nuovo Prompt
        </button>
        <button
          class="w-8 h-8 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] transition-colors"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" :size="18" />
          <Moon v-else :size="18" />
        </button>
      </header>

      <!-- Content -->
      <div class="flex flex-1 overflow-hidden">
        <!-- Prompt list -->
        <div class="w-[320px] min-w-[320px] flex flex-col border-r border-[var(--border)] bg-[var(--surface)] overflow-hidden">
          <div class="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] shrink-0">
            <h2 class="text-sm font-semibold">{{ filterLabel }}</h2>
            <span class="text-[11px] text-[var(--muted)]">{{ filteredPrompts.length }} prompt</span>
          </div>
          <div class="flex-1 overflow-y-auto p-2">
            <div v-if="filteredPrompts.length === 0" class="flex flex-col items-center justify-center h-full text-[var(--muted)] text-center py-10">
              <ClipboardList :size="40" class="mb-3 opacity-50 shrink-0" />
              <p class="text-sm">Nessun prompt trovato</p>
            </div>
            <PromptCard
              v-for="p in filteredPrompts"
              :key="p.id"
              :prompt="p"
              :active="selectedId === p.id"
              :time-ago="timeAgo(p.updatedAt)"
              @click="selectPrompt(p.id)"
            />
          </div>
        </div>

        <!-- Editor -->
        <div class="flex-1 flex flex-col overflow-hidden p-6">
          <!-- Empty state -->
          <div v-if="!selectedPrompt" class="flex flex-col items-center justify-center h-full text-[var(--muted)] text-center">
            <SquarePen :size="48" class="mb-3 opacity-40 shrink-0" />
            <h3 class="text-base font-medium text-[var(--fg)] mb-1.5">Nessun prompt selezionato</h3>
            <p class="text-sm max-w-[240px]">Seleziona un prompt dalla lista o creane uno nuovo</p>
          </div>

          <!-- Editor content -->
          <template v-else>
            <input
              v-model="editorTitle"
              type="text"
              placeholder="Titolo del prompt..."
              class="text-[22px] font-semibold tracking-tight border-0 bg-transparent text-[var(--fg)] w-full outline-none pb-1 mb-1 placeholder:text-[var(--muted)]"
            />

            <!-- Tags -->
            <div class="flex items-center flex-wrap gap-1.5 mb-4">
              <span
                v-for="tag in editorTags"
                :key="tag"
                class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] text-[11px] font-medium"
              >
                {{ tag }}
                <button class="opacity-50 hover:opacity-100 leading-none" @click="removeTag(tag)">
                  <X :size="12" />
                </button>
              </span>
              <input
                type="text"
                placeholder="+ Tag"
                class="text-xs bg-transparent text-[var(--muted)] outline-none w-20 placeholder:text-[var(--muted)]"
                @keydown.enter.prevent="e => { addTag((e.target as HTMLInputElement).value); (e.target as HTMLInputElement).value = '' }"
                @keydown.comma.prevent="e => { addTag((e.target as HTMLInputElement).value); (e.target as HTMLInputElement).value = '' }"
              />
            </div>

            <!-- Variables -->
            <div v-if="editorVariables.length" class="flex flex-wrap gap-2 mb-4">
              <span
                v-for="v in editorVariables"
                :key="v"
                :data-var="v"
                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-sm)] border text-[12px] font-mono text-[var(--accent)] border-[var(--accent-bg)] bg-[var(--accent-bg)]"
                v-text="'{{' + v + '}}'"
              />
            </div>

            <!-- Textarea -->
            <div class="flex-1 min-h-0">
              <textarea
                v-model="editorContent"
                placeholder="Scrivi il tuo prompt... Usa {{variabile}} per contenuto dinamico."
                class="w-full h-full border border-[var(--border)] rounded-[var(--radius)] bg-[var(--surface)] text-[var(--fg)] font-mono text-[13px] leading-relaxed p-4 resize-none outline-none focus:border-[var(--accent)] transition-colors placeholder:text-[var(--muted)]"
              />
            </div>

            <!-- Actions -->
            <div class="flex gap-2 pt-4 shrink-0">
              <button
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-xs font-medium border border-[var(--accent)] hover:opacity-90 transition-opacity"
                @click="copyCurrentPrompt"
              >
                <Copy :size="14" />
                Copia
              </button>
              <button
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--surface)] text-[var(--fg)] text-xs font-medium border border-[var(--border)] hover:bg-[var(--hover)] transition-colors"
                @click="saveCurrentPrompt"
              >
                <Save :size="14" />
                Salva
              </button>
              <button
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--surface)] text-[var(--fg)] text-xs font-medium border border-[var(--border)] hover:bg-[var(--hover)] transition-colors"
                @click="duplicateCurrentPrompt"
              >
                <Files :size="14" />
                Duplica
              </button>
              <button
                :class="[
                  'inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-sm)] text-xs font-medium border transition-colors',
                  selectedPrompt?.isFavorite
                    ? 'bg-[var(--accent-bg)] text-[var(--accent)] border-[var(--accent-bg)]'
                    : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--border)] hover:bg-[var(--hover)]',
                ]"
                @click="toggleFavorite"
              >
                <Star
                  :size="14"
                  :fill="selectedPrompt?.isFavorite ? 'currentColor' : 'none'"
                />
                {{ selectedPrompt?.isFavorite ? 'Preferito' : 'Aggiungi' }}
              </button>
              <button
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--surface)] text-xs font-medium border transition-colors text-[var(--danger)] border-[var(--danger)]/30 hover:bg-[var(--danger-bg)]"
                @click="deleteCurrentPrompt"
              >
                <Trash2 :size="14" />
                Elimina
              </button>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCurrentUser } from 'vuefire'
import {
  ChevronRight,
  ClipboardList,
  Copy,
  Files,
  Moon,
  Plus,
  Save,
  SquarePen,
  Star,
  Sun,
  Trash2,
  X,
} from '@lucide/vue'
import DashboardSidebar from '@/components/pages/DashboardSidebar.vue'
import PromptCard from '@/components/pages/PromptCard.vue'
import { useDashboard } from '@/composables/useDashboard'
import { useTheme } from '@/composables/useTheme'

const user = useCurrentUser()
const { isDark, toggleTheme } = useTheme()

const {
  folders,
  filteredPrompts,
  selectedPrompt,
  allTags,
  searchQuery,
  activeFilter,
  selectedId,
  editorTitle,
  editorContent,
  editorTags,
  editorVariables,
  selectPrompt,
  setFilter,
  handleCreatePrompt,
  saveCurrentPrompt,
  copyCurrentPrompt,
  duplicateCurrentPrompt,
  deleteCurrentPrompt,
  addTag,
  removeTag,
  timeAgo,
  toggleFavorite,
} = useDashboard()

const userInitials = computed(() => {
  const n = user.value?.displayName ?? user.value?.email ?? '?'
  return n.split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase()
})

const filterLabel = computed(() => {
  if (activeFilter.value === 'favorites') return 'Preferiti'
  if (activeFilter.value === 'recent') return 'Recenti'
  return 'Tutti i prompt'
})
</script>
