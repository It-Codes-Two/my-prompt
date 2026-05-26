<template>
  <div v-if="variables.length" class="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
    <div class="flex items-center gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg)]">
      <Braces :size="15" class="text-[var(--accent)] shrink-0" />
      <div>
        <div class="text-[13px] font-medium">Personalizza il prompt</div>
        <div class="text-[11px] text-[var(--muted)]">I valori verranno sostituiti quando copi.</div>
      </div>
    </div>
    <div class="p-4 space-y-3">
      <div v-for="v in variables" :key="v" class="flex flex-col gap-1">
        <label class="text-[11px] font-mono text-[var(--accent)]">&#123;&#123;{{ v }}&#125;&#125;</label>
        <input
          :value="modelValue[v] ?? ''"
          type="text"
          :placeholder="`Valore per ${v}...`"
          class="w-full px-3 py-2 text-[14px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15"
          @input="onInput(v, $event)"
        />
      </div>
    </div>
    <div v-if="preview" class="px-4 pb-4">
      <div class="text-[11px] font-medium text-[var(--muted)] uppercase tracking-wider mb-2">Anteprima compilata</div>
      <p class="text-[14px] leading-[1.7] text-[var(--fg-secondary)] whitespace-pre-wrap">{{ preview }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Braces } from '@lucide/vue'

const props = defineProps<{
  variables: string[]
  modelValue: Record<string, string>
  preview?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: Record<string, string>]
}>()

function onInput(name: string, event: Event) {
  const value = (event.target as HTMLInputElement).value
  emit('update:modelValue', { ...props.modelValue, [name]: value })
}
</script>
