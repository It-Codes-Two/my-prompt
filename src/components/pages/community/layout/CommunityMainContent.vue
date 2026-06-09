<template>
  <div class="flex-1 overflow-y-auto">
    <!-- Mode A: search or category filter active -->
    <template v-if="isFiltered">
      <div class="px-6 py-8 max-w-7xl mx-auto">
        <!-- Header risultati -->
        <div class="flex items-center gap-3 mb-6">
          <RouterLink
            :to="featuredRoute"
            class="text-[var(--muted)] hover:text-[var(--fg)] transition-colors no-underline text-[13px]"
          >
            ← Browse all
          </RouterLink>
          <span class="text-[var(--border)]">/</span>
          <span class="text-[var(--fg)] text-[13px] font-medium">
            <template v-if="navigation.isSearchActive.value">
              Results for "{{ data.searchQuery.value }}"
            </template>
            <template v-else>{{ navigation.category.value?.label }}</template>
          </span>
        </div>

        <!-- Heading SEO della tag-page (solo categoria, non ricerca) -->
        <template v-if="navigation.category.value">
          <h1
            class="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[var(--fg)] mb-1"
          >
            {{ navigation.category.value.label }}
          </h1>
          <p class="text-[14px] text-[var(--muted)] mb-6">
            {{ navigation.category.value.description }}
          </p>
        </template>

        <!-- Search bar compatta -->
        <div class="relative mb-8 max-w-md">
          <Search
            :size="15"
            class="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none"
          />
          <input
            v-model="data.searchQuery.value"
            type="text"
            placeholder="Search prompts…"
            class="w-full pl-9 pr-4 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-sm)] text-[13px] text-[var(--fg)] placeholder-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
          />
        </div>

        <!-- Loading -->
        <div v-if="pending" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          <SkeletonCommunityCard v-for="n in 6" :key="n" />
        </div>

        <!-- Grid risultati -->
        <div
          v-else-if="displayPrompts.length"
          class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3"
        >
          <CommunityPromptCard
            v-for="p in displayPrompts"
            :key="p.id"
            :prompt="p"
          />
        </div>

        <!-- Empty state -->
        <CommunityEmptyState
          v-else
          :icon="SearchX"
          :title="emptyTitle"
          :message="emptyMessage"
        />
      </div>
    </template>

    <!-- Mode B: default showcase -->
    <template v-else>
      <!-- Hero -->
      <section class="px-6 pt-16 pb-12 border-b-2 border-b-[var(--accent)]">
        <div class="max-w-2xl mx-auto text-center">
          <h1
            class="text-[36px] sm:text-[48px] tracking-[-0.04em] leading-[1.1] text-[var(--fg)] mb-4"
          >
            <span class="font-bold">Community </span
            ><span class="font-normal italic">Prompts</span>
          </h1>
          <p class="text-[15px] text-[var(--muted)] leading-relaxed mb-8">
            Discover ready-to-use prompts for writing, code, marketing, and
            more.
          </p>

          <!-- Search bar -->
          <div class="relative max-w-md mx-auto">
            <Search
              :size="16"
              class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none"
            />
            <input
              v-model="data.searchQuery.value"
              type="text"
              placeholder="Search prompts…"
              class="w-full pl-10 pr-4 py-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] text-[14px] text-[var(--fg)] placeholder-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
          </div>

          <!-- Guest CTA -->
          <p v-if="!isLoggedIn" class="mt-5 text-[13px] text-[var(--muted)]">
            Have a prompt to share?
            <RouterLink
              to="/register"
              class="text-[var(--accent)] hover:opacity-80 transition-opacity no-underline font-medium"
            >
              Sign up free →
            </RouterLink>
          </p>
        </div>
      </section>

      <!-- Sort controls -->
      <div class="px-6 pt-6 max-w-7xl mx-auto flex items-center gap-2">
        <span class="text-[12px] text-[var(--muted)] mr-1">Sort:</span>
        <button
          v-for="opt in sortOptions"
          :key="opt.value"
          type="button"
          :class="[
            'px-3 py-1.5 text-[12px] rounded-full border transition-colors cursor-pointer',
            data.sortMode.value === opt.value
              ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
              : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)]',
          ]"
          @click="data.sortMode.value = opt.value"
        >
          {{ opt.label }}
        </button>
      </div>

      <!-- Category sections -->
      <div v-if="pending" class="px-6 py-12 max-w-7xl mx-auto">
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          <SkeletonCommunityCard v-for="n in 9" :key="n" />
        </div>
      </div>

      <div v-else class="px-6 py-12 max-w-7xl mx-auto space-y-14">
        <CommunityCategorySection
          v-for="cat in categoriesWithCounts"
          :key="cat.slug"
          :category="cat"
          :prompts="data.publicPrompts.value"
        />

        <!-- Inline guest CTA (after categories) -->
        <div
          v-if="!isLoggedIn"
          class="flex items-center justify-between gap-6 px-6 py-5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]"
        >
          <p class="text-[14px] text-[var(--fg-secondary)]">
            Save prompts to your personal library and publish your own.
          </p>
          <div class="flex items-center gap-2 shrink-0">
            <RouterLink
              to="/login"
              class="px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
            >
              Sign in
            </RouterLink>
            <RouterLink
              to="/register"
              class="px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-[13px] font-medium text-white hover:opacity-90 transition-opacity no-underline"
            >
              Sign up free
            </RouterLink>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { Search, SearchX } from "@lucide/vue";
import { useCurrentUser } from "vuefire";
import CommunityPromptCard from "@/components/pages/community/prompt/CommunityPromptCard.vue";
import CommunityEmptyState from "@/components/pages/community/layout/CommunityEmptyState.vue";
import CommunityCategorySection from "@/components/pages/community/layout/CommunityCategorySection.vue";
import SkeletonCommunityCard from "@/components/ui/SkeletonCommunityCard.vue";
import { useCommunityContext } from "@/composables/community/useCommunityContext";
import { useCommunityRoutes } from "@/composables/community/useCommunityRoutes";
import { useSeoHead } from "@/composables/seo/useSeoHead";

const { navigation, data } = useCommunityContext();
const { featuredRoute } = useCommunityRoutes();
const user = useCurrentUser();

useSeoHead({
  title: computed(() => navigation.category.value?.label ?? "Community"),
  description: navigation.sectionDescription,
  canonicalPath: computed(() =>
    navigation.categorySlug.value
      ? `/community/tag/${navigation.categorySlug.value}`
      : "/community",
  ),
});

const displayPrompts = data.displayPrompts;
const pending = data.pending;
const categoriesWithCounts = data.categoriesWithCounts;

const sortOptions = [
  { value: 'trending' as const, label: 'Trending' },
  { value: 'top-rated' as const, label: '⭐ Top rated' },
]

const isFiltered = computed(
  () =>
    navigation.isSearchActive.value || Boolean(navigation.categorySlug.value),
);
const isLoggedIn = computed(() => Boolean(user.value));

const emptyTitle = computed(() => {
  if (navigation.isSearchActive.value) return "No results";
  if (navigation.category.value) return "No prompts in this category";
  return "No prompts available";
});

const emptyMessage = computed(() => {
  if (navigation.isSearchActive.value) return "Try different keywords.";
  if (navigation.category.value)
    return "There are no prompts in this category yet.";
  return "Check back soon.";
});
</script>
