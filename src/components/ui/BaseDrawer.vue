<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-150"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-50 lg:hidden">
        <div
          class="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          aria-hidden="true"
          @click="$emit('close')"
        />
        <Transition
          enter-active-class="transition-transform duration-200 ease-out"
          enter-from-class="-translate-x-full"
          leave-active-class="transition-transform duration-150 ease-in"
          leave-to-class="-translate-x-full"
        >
          <div
            v-if="open"
            class="relative h-full w-[min(100vw-3rem,320px)] max-w-[85vw] bg-[var(--sidebar-bg)] border-r border-[var(--border)] shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            :aria-label="ariaLabel"
          >
            <slot />
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
defineProps<{
  open: boolean
  ariaLabel?: string
}>()

defineEmits<{ close: [] }>()
</script>
