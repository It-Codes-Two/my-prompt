<template>
  <div class="flex flex-col items-center justify-center h-full px-10 xl:px-16 py-12 text-center">
    <div class="flex items-center justify-center mb-12 lg:mb-16">
      <AppLogo :img-class="logoImgClass" />
    </div>

    <div class="flex flex-col items-center w-full max-w-xl xl:max-w-2xl">
      <h2 class="text-[32px] xl:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] mb-5">
        Your prompts,<br />always at hand.
      </h2>
      <p class="text-[15px] xl:text-[16px] text-[var(--muted)] leading-relaxed mb-10 max-w-md">
        Organize, search, and reuse the prompts you use every day with AI.
      </p>

      <div class="w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg)] p-5 xl:p-6 text-left min-h-[160px] flex flex-col">
        <div class="text-[11px] font-medium text-[var(--muted)] uppercase tracking-wider mb-4">
          {{ currentLabel }}
        </div>
        <p class="font-mono text-[14px] xl:text-[15px] leading-relaxed text-[var(--fg-secondary)] flex-1">
          <template v-for="(segment, i) in segments" :key="i">
            <span :class="segment.highlight ? 'text-[var(--accent)]' : ''">{{ segment.text }}</span>
          </template>
          <span class="inline-block w-[2px] h-[1em] bg-[var(--accent)] ml-0.5 animate-pulse align-[-2px]" />
        </p>
      </div>

      <p class="text-[13px] text-[var(--muted)] mt-10 min-h-[1.25rem] max-w-md">
        {{ tagline }}<span class="inline-block w-[2px] h-[0.85em] bg-[var(--muted)] ml-0.5 animate-pulse align-[-1px]" />
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppLogo from '@/components/ui/AppLogo.vue'
import { useAuthPreview } from '@/composables/auth/useAuthPreview'

withDefaults(
  defineProps<{
    logoImgClass?: string
  }>(),
  { logoImgClass: 'h-14 w-auto lg:h-20' },
)

const { currentLabel, segments, tagline } = useAuthPreview()
</script>
