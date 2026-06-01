<template>
  <p class="text-[12px] leading-relaxed text-[var(--fg-secondary)] whitespace-pre-wrap">{{ filledPreview }}</p>
</template>

<script setup lang="ts">
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor } = useDashboardContext()
const filledPreview = editor.filledPreview
</script>
