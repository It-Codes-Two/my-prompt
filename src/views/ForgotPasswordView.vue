<template>
  <div class="min-h-screen grid place-items-center p-6">
    <div class="w-full max-w-[400px] bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-8">

      <!-- Brand -->
      <div class="text-center mb-6">
        <div class="w-10 h-10 rounded-[10px] bg-[var(--accent)] inline-grid place-items-center text-white text-xl font-bold mb-2">P</div>
        <h1 class="text-xl font-bold tracking-tight">MyPrompt</h1>
        <p class="text-[13px] text-[var(--muted)] mt-0.5">Recupera accesso al tuo account</p>
      </div>

      <!-- Step dots -->
      <div class="flex justify-center gap-2 mb-6">
        <div
          v-for="n in 2"
          :key="n"
          :class="[
            'w-2 h-2 rounded-full transition-colors',
            n === step ? 'bg-[var(--accent)]' : n < step ? 'bg-[var(--success)]' : 'bg-[var(--border)]',
          ]"
        />
      </div>

      <!-- Step 1: email -->
      <template v-if="step === 1">
        <div class="text-center mb-6">
          <h2 class="text-base font-semibold mb-1">Inserisci la tua email</h2>
          <p class="text-[13px] text-[var(--muted)]">Ti invieremo un link per reimpostare la password</p>
        </div>
        <form @submit.prevent="handleSend" novalidate class="flex flex-col gap-4">
          <BaseInput
            label="Email"
            type="email"
            name="email"
            placeholder="nome@esempio.com"
            autocomplete="email"
            v-model="email"
            :error="emailError"
          />
          <p v-if="error" class="text-[12px] text-[var(--danger)] text-center">{{ error }}</p>
          <BaseButton type="submit" variant="primary" :loading="loading">
            Invia link di recupero
          </BaseButton>
        </form>
      </template>

      <!-- Step 2: success -->
      <template v-else>
        <div class="text-center py-4">
          <div class="w-14 h-14 rounded-full bg-[var(--success-bg)] inline-grid place-items-center mb-4">
            <CheckCircle :size="28" class="text-[var(--success)] shrink-0" />
          </div>
          <h2 class="text-lg font-semibold mb-1">Email inviata</h2>
          <p class="text-[13px] text-[var(--muted)] mb-6">
            Controlla la tua casella di posta a <strong class="text-[var(--fg)]">{{ email }}</strong>
            e segui le istruzioni per reimpostare la password.
          </p>
          <RouterLink to="/login">
            <BaseButton variant="primary">Torna al login</BaseButton>
          </RouterLink>
        </div>
      </template>

      <!-- Back link -->
      <p class="text-center mt-5 text-[13px] text-[var(--fg-secondary)]">
        <RouterLink to="/login" class="inline-flex items-center gap-1 text-[var(--accent)] hover:underline">
          <ArrowLeft :size="14" />
          Torna al login
        </RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ArrowLeft, CheckCircle } from '@lucide/vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useAuth } from '@/composables/useAuth'

const { sendPasswordReset, loading, error } = useAuth()

const step = ref(1)
const email = ref('')
const emailError = ref('')

watch(email, () => { emailError.value = '' })

async function handleSend() {
  emailError.value = ''
  if (!email.value || !email.value.includes('@')) {
    emailError.value = 'Inserisci un indirizzo email valido'
    return
  }
  await sendPasswordReset(email.value)
  if (!error.value) step.value = 2
}
</script>
