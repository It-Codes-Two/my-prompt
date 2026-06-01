<template>
  <BaseModal
    :open="open"
    title="Publish to Community"
    :icon="Globe"
    icon-bg-class="bg-[var(--accent-bg)]"
    icon-class="text-[var(--accent)]"
    :dismissible="!publishing"
    @close="$emit('close')"
  >
    <div class="flex flex-col gap-3 text-left -mt-1">
      <p class="text-[13px] text-[var(--muted)] leading-relaxed">
        This prompt will be visible to everyone at <span class="font-mono text-[12px] text-[var(--fg)]">/dashboard/community/p/{{ slugPreview }}</span>. You can remove it at any time.
      </p>

      <div class="flex flex-col gap-1.5">
        <label class="text-[12px] font-medium text-[var(--fg-secondary)]">Category</label>
        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="cat in COMMUNITY_CATEGORIES"
            :key="cat.slug"
            type="button"
            :class="[
              'px-2.5 py-1 rounded-[var(--radius-sm)] text-[12px] font-medium border transition-colors cursor-pointer',
              category === cat.slug
                ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--fg)] hover:bg-[var(--hover)]',
            ]"
            @click="category = cat.slug"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-[12px] font-medium text-[var(--fg-secondary)]">
          Short description
        </label>
        <textarea
          v-model="description"
          rows="3"
          maxlength="180"
          placeholder="What is this prompt for? One sentence is enough."
          class="w-full px-3 py-2.5 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none resize-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15 transition-all"
        />
        <div class="flex items-center justify-between text-[11px] text-[var(--muted)]">
          <span>{{ description.length }}/180</span>
        </div>
      </div>

      <p v-if="error" class="text-[12px] text-[var(--danger)]">{{ error }}</p>
    </div>

    <template #actions>
      <button
        type="button"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] text-[13px] font-medium hover:bg-[var(--hover)] transition-colors cursor-pointer disabled:opacity-50"
        :disabled="publishing"
        @click="$emit('close')"
      >
        Cancel
      </button>
      <button
        type="button"
        class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
        :disabled="publishing"
        @click="$emit('confirm')"
      >
        {{ publishing ? 'Publishing...' : 'Publish' }}
      </button>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { Globe } from '@lucide/vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import { COMMUNITY_CATEGORIES } from '@/constants/communityCategories'

const description = defineModel<string>({ default: '' })
const category = defineModel<string>('category', { default: '' })

defineProps<{
  open: boolean
  slugPreview: string
  publishing: boolean
  error: string | null
}>()

defineEmits<{
  close: []
  confirm: []
}>()
</script>
