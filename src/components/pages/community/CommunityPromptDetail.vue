<template>
  <article class="flex flex-col gap-6">
    <header class="flex flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2 text-[12px] text-[var(--muted)]">
        <span class="inline-flex items-center gap-1.5">
          <User :size="13" />
          {{ prompt.authorName }}
        </span>
        <span class="text-[var(--border)]">·</span>
        <span class="inline-flex items-center gap-1.5">
          <Copy :size="13" />
          {{ prompt.copyCount ?? 0 }} copie
        </span>
        <span class="text-[var(--border)]">·</span>
        <span class="inline-flex items-center gap-1.5">
          <Bookmark :size="13" />
          {{ prompt.forkCount ?? 0 }} salvataggi
        </span>
      </div>

      <h1 class="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-tight text-[var(--fg)]">
        {{ prompt.title || 'Senza titolo' }}
      </h1>

      <p v-if="prompt.description" class="text-[15px] text-[var(--muted)] leading-relaxed">
        {{ prompt.description }}
      </p>

      <div v-if="prompt.tags?.length" class="flex flex-wrap items-center gap-1.5">
        <span
          v-for="tag in prompt.tags"
          :key="tag"
          class="px-2.5 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] text-[11px] font-medium"
        >
          {{ tag }}
        </span>
      </div>
    </header>

    <section class="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <div class="text-[11px] font-medium text-[var(--muted)] uppercase tracking-wider mb-2">Contenuto</div>
      <p class="text-[15px] leading-[1.75] text-[var(--fg)] whitespace-pre-wrap">{{ prompt.content }}</p>
    </section>
  </article>
</template>

<script setup lang="ts">
import { Bookmark, Copy, User } from '@lucide/vue'
import type { PublicPrompt } from '@/types'

defineProps<{ prompt: PublicPrompt }>()
</script>
