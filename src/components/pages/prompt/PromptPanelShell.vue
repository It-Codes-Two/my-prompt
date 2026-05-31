<template>
  <div class="flex flex-col flex-1 min-h-0 px-4 sm:px-6 lg:px-8 py-4 lg:py-5">
    <header class="shrink-0 flex flex-col gap-3 mb-3 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
      <div class="min-w-0 flex-1">
        <slot name="title" />
        <div v-if="$slots.meta" class="mt-2">
          <slot name="meta" />
        </div>
      </div>
      <div v-if="$slots.actions" id="tour-actions" class="flex flex-wrap items-center gap-2 shrink-0">
        <slot name="actions" />
      </div>
    </header>

    <div v-if="$slots.hint" class="shrink-0 mb-3">
      <slot name="hint" />
    </div>

    <div
      :class="[
        'flex-1 min-h-0 grid gap-4',
        hasVariables ? 'lg:grid-cols-[minmax(240px,300px)_1fr]' : 'grid-cols-1',
      ]"
    >
      <aside
        v-if="hasVariables && $slots.variables"
        id="tour-variables"
        class="min-h-0 flex flex-col rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] overflow-hidden max-h-[280px] lg:max-h-none"
      >
        <div class="shrink-0 flex items-center gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg)]">
          <Braces :size="15" class="text-[var(--accent)] shrink-0" />
          <span class="text-[13px] font-medium">Variables</span>
        </div>
        <div class="flex-1 min-h-0 overflow-y-auto p-3">
          <slot name="variables" />
        </div>
        <div v-if="$slots.preview" class="hidden lg:block shrink-0 border-t border-[var(--border)] p-3 max-h-[140px] overflow-y-auto bg-[var(--bg)]">
          <div class="text-[10px] font-medium text-[var(--muted)] uppercase tracking-wider mb-1.5">Preview</div>
          <slot name="preview" />
        </div>
      </aside>

      <section id="tour-content" class="min-h-0 flex flex-col rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        <div class="shrink-0 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg)] text-[13px] font-medium">
          Prompt content
        </div>
        <div class="flex-1 min-h-0 flex flex-col overflow-hidden">
          <slot name="content" />
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Braces } from '@lucide/vue'

defineProps<{
  hasVariables: boolean
}>()
</script>
