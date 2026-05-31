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
        @keydown.escape="close"
        @click.self="close"
      >
        <div class="absolute inset-0 bg-black/45 backdrop-blur-[2px] pointer-events-none" />
        <div
          role="dialog"
          aria-modal="true"
          class="relative w-full max-w-[520px] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] shadow-2xl flex flex-col max-h-[90vh]"
        >
          <div class="flex items-center justify-between px-5 py-4 border-b border-[var(--border)] shrink-0">
            <div class="flex items-center gap-2">
              <Sparkles :size="16" class="text-[var(--accent)]" />
              <span class="text-[14px] font-semibold text-[var(--fg)]">Edit with AI</span>
              <span v-if="providerName" class="text-[11px] text-[var(--muted)] font-medium px-1.5 py-0.5 rounded bg-[var(--hover)]">
                {{ providerName }}
              </span>
            </div>
            <button type="button" class="text-[var(--muted)] hover:text-[var(--fg)] transition-colors" @click="close">
              <X :size="16" />
            </button>
          </div>

          <!-- No provider configured -->
          <div v-if="!aiProvider" class="flex flex-col items-center gap-3 px-5 py-10 text-center">
            <div class="w-10 h-10 rounded-full bg-[var(--accent-bg)] grid place-items-center">
              <KeyRound :size="18" class="text-[var(--accent)]" />
            </div>
            <div>
              <p class="text-[14px] font-medium text-[var(--fg)]">No AI provider configured</p>
              <p class="text-[13px] text-[var(--muted)] mt-1 leading-relaxed">
                Go to Settings → Integrations, choose a provider and add your API key.
              </p>
            </div>
            <router-link
              to="/settings"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity"
              @click="close"
            >
              Go to Settings
            </router-link>
          </div>

          <!-- Main edit UI -->
          <template v-else>
            <div class="flex-1 overflow-y-auto p-5 flex flex-col gap-4 min-h-0">
              <div class="flex flex-col gap-1.5">
                <span class="text-[11px] font-medium text-[var(--muted)] uppercase tracking-wider">Quick actions</span>
                <div class="flex flex-wrap gap-1.5">
                  <button
                    v-for="action in QUICK_ACTIONS"
                    :key="action"
                    type="button"
                    :class="[
                      'px-2.5 py-1 rounded-[var(--radius-sm)] text-[12px] font-medium border transition-colors cursor-pointer',
                      instruction === action
                        ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                        : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--fg)] hover:bg-[var(--hover)]',
                    ]"
                    @click="instruction = instruction === action ? '' : action"
                  >
                    {{ action }}
                  </button>
                </div>
              </div>

              <div class="flex flex-col gap-1.5">
                <label class="text-[11px] font-medium text-[var(--muted)] uppercase tracking-wider">
                  Or describe what to change
                </label>
                <textarea
                  v-model="instruction"
                  rows="2"
                  placeholder="e.g. make it more concise and add an example"
                  class="w-full px-3 py-2.5 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none resize-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15 transition-all"
                />
              </div>

              <div v-if="result" class="flex flex-col gap-1.5">
                <span class="text-[11px] font-medium text-[var(--muted)] uppercase tracking-wider">Result</span>
                <div class="px-3 py-2.5 rounded-[var(--radius-sm)] border border-[var(--accent)]/30 bg-[var(--accent-bg)] text-[13px] text-[var(--fg)] leading-relaxed whitespace-pre-wrap">
                  {{ result }}
                </div>
              </div>

              <p v-if="error" class="text-[12px] text-[var(--danger)]">{{ error }}</p>
            </div>

            <div class="shrink-0 flex gap-2 px-5 py-4 border-t border-[var(--border)]">
              <template v-if="result">
                <button
                  type="button"
                  class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] text-[13px] font-medium hover:bg-[var(--hover)] transition-colors cursor-pointer"
                  @click="result = ''"
                >
                  Try again
                </button>
                <button
                  type="button"
                  class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
                  @click="applyResult"
                >
                  Apply
                </button>
              </template>
              <template v-else>
                <button
                  type="button"
                  class="flex-1 px-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] text-[13px] font-medium hover:bg-[var(--hover)] transition-colors cursor-pointer"
                  @click="close"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  :disabled="!instruction.trim() || loading"
                  class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  @click="run"
                >
                  <Loader2 v-if="loading" :size="14" class="animate-spin" />
                  <Sparkles v-else :size="14" />
                  {{ loading ? 'Editing…' : 'Edit' }}
                </button>
              </template>
            </div>
          </template>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Sparkles, X, Loader2, KeyRound } from '@lucide/vue'
import { useUserProfile } from '@/composables/data/useUserProfile'
import { editPromptWithAI, AI_PROVIDERS } from '@/composables/useAiEdit'

const QUICK_ACTIONS = [
  'Improve clarity',
  'Make shorter',
  'Make longer',
  'Add examples',
  'Formal tone',
  'Casual tone',
]

const props = defineProps<{
  open: boolean
  promptContent: string
}>()

const emit = defineEmits<{
  close: []
  apply: [content: string]
}>()

const { profile } = useUserProfile()
const aiProvider = computed(() => profile.value?.aiProvider ?? null)
const providerName = computed(() =>
  AI_PROVIDERS.find(p => p.id === aiProvider.value?.id)?.name ?? '',
)

const instruction = ref('')
const result = ref('')
const error = ref('')
const loading = ref(false)

watch(() => props.open, (val) => {
  if (!val) {
    instruction.value = ''
    result.value = ''
    error.value = ''
    loading.value = false
  }
})

async function run() {
  if (!instruction.value.trim() || loading.value || !aiProvider.value) return
  error.value = ''
  result.value = ''
  loading.value = true
  try {
    result.value = await editPromptWithAI(
      aiProvider.value.id,
      aiProvider.value.apiKey,
      props.promptContent,
      instruction.value,
    )
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Something went wrong.'
  } finally {
    loading.value = false
  }
}

function applyResult() {
  emit('apply', result.value)
  emit('close')
}

function close() {
  if (!loading.value) emit('close')
}
</script>
