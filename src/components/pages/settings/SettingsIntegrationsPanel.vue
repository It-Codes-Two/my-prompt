<template>
  <div class="w-full divide-y divide-[var(--border)]">

    <!-- Browser Extension -->
    <SettingsRow label="Browser extension" description="Paste prompts directly into ChatGPT, Claude, Gemini and others">
      <a
        :href="extensionUrl"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--fg)] hover:bg-[var(--hover)] transition-colors cursor-pointer no-underline"
      >
        <ExternalLink :size="12" />
        Install for {{ browserName }}
      </a>
    </SettingsRow>

    <!-- Edit with AI -->
    <div class="flex flex-col gap-3 py-3.5 border-b border-[var(--border)] last:border-0">
      <div>
        <div class="text-[14px] text-[var(--fg)]">Edit with AI</div>
        <p class="text-[12px] text-[var(--muted)] mt-0.5 leading-relaxed">
          Choose a provider and add your API key to enable AI editing in the prompt editor.
        </p>
      </div>

      <!-- Configured -->
      <template v-if="profile?.aiProvider && !editing">
        <div class="flex items-center gap-3">
          <span class="text-[13px] font-medium text-[var(--fg)]">{{ activeProviderName }}</span>
          <span class="text-[12px] text-[var(--muted)] font-mono">••••••••{{ profile.aiProvider.apiKey.slice(-4) }}</span>
          <button
            type="button"
            class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--fg)] hover:bg-[var(--hover)] transition-colors cursor-pointer"
            @click="startEdit"
          >
            Change
          </button>
          <button
            type="button"
            class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--danger)]/40 text-[var(--danger)] hover:bg-[var(--danger-bg)] transition-colors cursor-pointer"
            @click="remove"
          >
            Remove
          </button>
        </div>
      </template>

      <!-- Setup / edit -->
      <template v-else>
        <div class="flex flex-col gap-2.5 max-w-sm">
          <select
            v-model="selectedProviderId"
            class="w-full px-3 py-2 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15 transition-all cursor-pointer"
          >
            <option value="" disabled>Select a provider…</option>
            <option v-for="p in AI_PROVIDERS" :key="p.id" :value="p.id">{{ p.name }}</option>
          </select>

          <template v-if="selectedProvider">
            <p class="text-[12px] text-[var(--muted)]">
              Get your free API key at
              <a :href="selectedProvider.keyLink" target="_blank" rel="noopener" class="text-[var(--accent)] hover:underline">
                {{ selectedProvider.keyLink.replace('https://', '') }}
              </a>
            </p>
            <div class="flex items-center gap-2">
              <div class="relative flex-1">
                <input
                  v-model="apiKeyInput"
                  :type="showKey ? 'text' : 'password'"
                  :placeholder="selectedProvider.keyPlaceholder"
                  class="w-full px-3 py-2 pr-8 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15 transition-all"
                />
                <button
                  type="button"
                  class="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                  @click="showKey = !showKey"
                >
                  <Eye v-if="!showKey" :size="13" />
                  <EyeOff v-else :size="13" />
                </button>
              </div>
              <button
                v-if="editing"
                type="button"
                class="px-3 py-2 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--muted)] hover:bg-[var(--hover)] transition-colors cursor-pointer"
                @click="cancelEdit"
              >
                Cancel
              </button>
              <button
                type="button"
                :disabled="saving || !apiKeyInput.trim()"
                class="px-3 py-2 text-[12px] rounded-[var(--radius-sm)] bg-[var(--accent)] text-white hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                @click="save"
              >
                {{ saved ? 'Saved!' : 'Save' }}
              </button>
            </div>
          </template>
        </div>
      </template>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Eye, EyeOff, ExternalLink } from '@lucide/vue'
import SettingsRow from '@/components/ui/SettingsRow.vue'
import { useUserProfile } from '@/composables/data/useUserProfile'
import { useBrowserExtension } from '@/composables/settings/useBrowserExtension'
import { AI_PROVIDERS } from '@/composables/useAiEdit'

const { profile, saveAiProvider, clearAiProvider } = useUserProfile()
const { extensionUrl, browserName } = useBrowserExtension()

const selectedProviderId = ref(profile.value?.aiProvider?.id ?? '')
const apiKeyInput = ref('')
const showKey = ref(false)
const editing = ref(false)
const saving = ref(false)
const saved = ref(false)

const selectedProvider = computed(() =>
  AI_PROVIDERS.find(p => p.id === selectedProviderId.value) ?? null,
)

const activeProviderName = computed(() =>
  AI_PROVIDERS.find(p => p.id === profile.value?.aiProvider?.id)?.name ?? '',
)

function startEdit() {
  selectedProviderId.value = profile.value?.aiProvider?.id ?? ''
  apiKeyInput.value = ''
  editing.value = true
}

function cancelEdit() {
  editing.value = false
  apiKeyInput.value = ''
}

async function save() {
  if (!apiKeyInput.value.trim() || !selectedProviderId.value || saving.value) return
  saving.value = true
  await saveAiProvider(selectedProviderId.value, apiKeyInput.value)
  apiKeyInput.value = ''
  editing.value = false
  saving.value = false
  saved.value = true
  setTimeout(() => { saved.value = false }, 2000)
}

async function remove() {
  await clearAiProvider()
  selectedProviderId.value = ''
}
</script>
