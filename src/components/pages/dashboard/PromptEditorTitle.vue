<template>
  <input
    v-model="editorTitle"
    type="text"
    placeholder="Titolo del prompt"
    class="w-full text-[24px] lg:text-[26px] font-semibold tracking-[-0.02em] leading-tight border-0 bg-transparent text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
  />
</template>

<script setup lang="ts">
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor } = useDashboardContext()
const editorTitle = editor.editorTitle
</script>
