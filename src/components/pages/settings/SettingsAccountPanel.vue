<template>
  <div class="w-full divide-y divide-[var(--border)]">
    <SettingsRow
      v-if="hasPasswordProvider"
      label="Change password"
      description="We'll email you a link to set a new password"
    >
      <button
        type="button"
        :disabled="sendingReset"
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--fg)] hover:bg-[var(--hover)] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        @click="sendReset"
      >
        {{ resetSent ? 'Email sent ✓' : 'Send reset link' }}
      </button>
    </SettingsRow>

    <SettingsRow label="Export data" description="Download prompts and settings as JSON">
      <button
        type="button"
        disabled
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--muted)] cursor-not-allowed"
      >
        Coming soon
      </button>
    </SettingsRow>

    <SettingsRow label="Guided tour" description="Replay the intro tour of the app">
      <button
        type="button"
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--fg)] hover:bg-[var(--hover)] transition-colors cursor-pointer"
        @click="restartTour"
      >
        Replay tour
      </button>
    </SettingsRow>

    <SettingsRow label="Support" description="Need help? Contact us at support@myprompt.dev">
      <a
        href="mailto:support@myprompt.dev"
        class="px-3 py-1.5 text-[12px] rounded-sm border border-(--border) text-(--fg) hover:bg-(--hover) transition-colors cursor-pointer"
      >
        Contact
      </a>
    </SettingsRow>

    <SettingsRow label="Support MyPrompt" description="If you find it useful, buy us a coffee ☕">
      <a
        href="https://paypal.me/PLACEHOLDER"
        target="_blank"
        rel="noopener"
        class="px-3 py-1.5 text-[12px] rounded-sm border border-(--border) text-(--fg) hover:bg-(--hover) transition-colors cursor-pointer"
      >
        Donate
      </a>
    </SettingsRow>

    <SettingsRow label="Delete account" description="Permanently delete your account and all data">
      <button
        type="button"
        class="px-3 py-1.5 text-[12px] rounded-[var(--radius-sm)] border border-[var(--danger)] text-[var(--danger)] hover:bg-[var(--danger-bg)] transition-colors cursor-pointer"
        @click="$emit('delete-account')"
      >
        Delete
      </button>
    </SettingsRow>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCurrentUser } from 'vuefire'
import SettingsRow from '@/components/ui/SettingsRow.vue'
import { useAuth } from '@/composables/auth/useAuth'
import { scheduleTourRestart } from '@/composables/ui/useTour'

defineEmits<{ 'delete-account': [] }>()

const router = useRouter()
const user = useCurrentUser()
const { sendPasswordReset } = useAuth()

// Gli account solo-Google non hanno una password da resettare
const hasPasswordProvider = computed(() =>
  user.value?.providerData.some(p => p.providerId === 'password') ?? false,
)

const sendingReset = ref(false)
const resetSent = ref(false)

async function sendReset() {
  if (!user.value?.email || sendingReset.value) return
  sendingReset.value = true
  await sendPasswordReset(user.value.email)
  sendingReset.value = false
  resetSent.value = true
  setTimeout(() => { resetSent.value = false }, 3000)
}

function restartTour() {
  scheduleTourRestart()
  router.push({ name: 'dashboard' })
}
</script>
