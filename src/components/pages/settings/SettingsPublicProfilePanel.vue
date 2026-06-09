<template>
  <div class="w-full space-y-6">

    <!-- Public visibility toggle -->
    <div class="flex items-start justify-between gap-4">
      <div>
        <div class="text-[14px] text-[var(--fg)] font-medium">Public profile</div>
        <p class="text-[12px] text-[var(--muted)] mt-0.5 leading-relaxed">
          Allow others to view your profile page and published prompts at
          <span class="font-mono text-[var(--fg)]">/u/{{ uid }}</span>.
        </p>
      </div>
      <button
        type="button"
        role="switch"
        :aria-checked="publicProfile"
        class="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors mt-0.5"
        :class="publicProfile ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'"
        @click="publicProfile = !publicProfile; markDirty()"
      >
        <span
          class="pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transition-transform"
          :class="publicProfile ? 'translate-x-4' : 'translate-x-0.5'"
        />
      </button>
    </div>

    <!-- Bio -->
    <div class="flex flex-col gap-1.5">
      <label class="text-[12px] font-medium text-[var(--muted)]">Bio</label>
      <textarea
        v-model="bio"
        rows="3"
        maxlength="200"
        placeholder="A short description about yourself…"
        class="w-full px-3 py-2.5 text-[14px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] transition-colors resize-none"
        @input="markDirty()"
      />
      <span class="text-[11px] text-[var(--muted)] text-right">{{ bio.length }}/200</span>
    </div>

    <!-- Website -->
    <div class="flex flex-col gap-1.5">
      <label class="text-[12px] font-medium text-[var(--muted)]">Website</label>
      <input
        v-model="website"
        type="url"
        placeholder="https://yourwebsite.com"
        class="w-full px-3 py-2.5 text-[14px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] transition-colors"
        @input="markDirty()"
      />
    </div>

    <!-- Save button -->
    <div class="flex items-center justify-end gap-2 pt-2">
      <span v-if="saveSuccess" class="inline-flex items-center gap-1.5 text-[12px] text-[var(--success)]">
        <Check :size="14" />
        Saved
      </span>
      <button
        v-if="isDirty"
        type="button"
        :disabled="saving"
        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
        @click="save()"
      >
        <LoaderCircle v-if="saving" :size="15" class="animate-spin" />
        Save
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useCurrentUser } from 'vuefire'
import { Check, LoaderCircle } from '@lucide/vue'
import { useUserProfile } from '@/composables/data/useUserProfile'

const user = useCurrentUser()
const { profile, savePublicProfile } = useUserProfile()

const uid = ref('')
const bio = ref('')
const website = ref('')
const publicProfile = ref(true)
const saving = ref(false)
const saveSuccess = ref(false)
const isDirty = ref(false)
const initialized = ref(false)

watch(
  [user, profile],
  ([u, p]) => {
    if (u) uid.value = u.uid
    if (p && !initialized.value) {
      bio.value = p.bio ?? ''
      website.value = p.website ?? ''
      publicProfile.value = p.publicProfile ?? true
      initialized.value = true
    }
  },
  { immediate: true },
)

function markDirty() {
  isDirty.value = true
  saveSuccess.value = false
}

async function save() {
  saving.value = true
  try {
    await savePublicProfile({ bio: bio.value, website: website.value, publicProfile: publicProfile.value })
    isDirty.value = false
    saveSuccess.value = true
    setTimeout(() => { saveSuccess.value = false }, 2000)
  } finally {
    saving.value = false
  }
}
</script>
