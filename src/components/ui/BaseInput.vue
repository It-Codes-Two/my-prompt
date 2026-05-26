<template>
  <div class="flex flex-col gap-1">
    <label :for="name" class="text-xs font-medium text-[var(--fg-secondary)]">
      {{ label }}
    </label>
    <div class="relative">
      <input
        :id="name"
        :name="name"
        :type="isPassword ? (showPassword ? 'text' : 'password') : (type ?? 'text')"
        :value="modelValue"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :class="[
          'w-full rounded-[var(--radius-sm)] border bg-[var(--bg)] text-[var(--fg)] outline-none transition-colors placeholder:text-[var(--muted)]',
          variant === 'auth' ? 'px-3.5 py-3 text-[14px] focus:ring-2 focus:ring-[var(--accent)]/20' : 'px-3 py-2.5 text-sm',
          isPassword ? 'pr-10' : '',
          error
            ? 'border-[var(--danger)]'
            : 'border-[var(--border)] focus:border-[var(--accent)]',
        ]"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
      <button
        v-if="isPassword && modelValue"
        type="button"
        tabindex="-1"
        class="absolute inset-y-0 right-0 flex items-center px-3 text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
        @click="showPassword = !showPassword"
      >
        <EyeOff v-if="showPassword" :size="16" />
        <Eye v-else :size="16" />
      </button>
    </div>
    <p v-if="error" class="text-[11px] text-[var(--danger)]">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Eye, EyeOff } from '@lucide/vue'

const props = defineProps<{
  label: string
  modelValue: string
  type?: string
  placeholder?: string
  error?: string
  name?: string
  autocomplete?: string
  variant?: 'default' | 'auth'
}>()

defineEmits<{ 'update:modelValue': [value: string] }>()

const showPassword = ref(false)
const isPassword = computed(() => props.type === 'password')
</script>
