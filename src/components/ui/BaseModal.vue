<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-150"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        @keydown.escape="dismissible && $emit('close')"
        @click.self="dismissible && $emit('close')"
      >
        <div class="absolute inset-0 bg-black/45 backdrop-blur-[2px] pointer-events-none" />
        <div
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          class="relative w-full max-w-[360px] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] shadow-2xl p-6"
        >
          <div
            :class="[
              'w-11 h-11 rounded-full grid place-items-center mb-4',
              iconBgClass,
            ]"
          >
            <component :is="icon" :size="22" :class="iconClass" />
          </div>
          <h3 :id="titleId" class="text-[17px] font-semibold tracking-[-0.02em] text-[var(--fg)] mb-1.5">
            {{ title }}
          </h3>
          <p v-if="message" class="text-[14px] text-[var(--muted)] leading-relaxed">
            {{ message }}
          </p>
          <slot />
          <div class="flex gap-2 mt-6">
            <slot name="actions" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import type { LucideIcon } from '@lucide/vue'

defineProps<{
  open: boolean
  title: string
  message?: string
  icon: LucideIcon
  iconBgClass?: string
  iconClass?: string
  dismissible?: boolean
}>()

defineEmits<{ close: [] }>()

const titleId = useId()
</script>
