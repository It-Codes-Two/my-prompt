<template>
  <label class="relative inline-flex items-center cursor-pointer select-none">
    <input
      type="checkbox"
      class="sr-only"
      :checked="modelValue"
      :disabled="disabled"
      @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
    />
    <div
      :class="[
        'w-10 h-[22px] rounded-full transition-colors duration-200 relative',
        modelValue ? 'bg-[var(--accent)]' : 'bg-[var(--border)]',
        disabled ? 'opacity-50 cursor-not-allowed' : '',
      ]"
    >
      <div
        :class="[
          'absolute top-[2px] left-[2px] w-[18px] h-[18px] rounded-full bg-white transition-transform duration-200',
          modelValue ? 'translate-x-[18px]' : 'translate-x-0',
        ]"
      />
    </div>
  </label>
</template>

<script setup lang="ts">
defineProps<{ modelValue: boolean; disabled?: boolean }>()
defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>
