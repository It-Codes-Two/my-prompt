<template>
  <div class="min-h-screen grid place-items-center p-6">
    <div class="w-full max-w-[400px] bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-8">

      <!-- Brand -->
      <div class="text-center mb-7">
        <div class="w-10 h-10 rounded-[10px] bg-[var(--accent)] inline-grid place-items-center text-white text-xl font-bold mb-2">
          P
        </div>
        <h1 class="text-xl font-bold tracking-tight">MyPrompt</h1>
        <p class="text-[13px] text-[var(--muted)] mt-0.5">Accedi al tuo account</p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" novalidate class="flex flex-col gap-4">
        <BaseInput
          label="Email"
          type="email"
          name="email"
          placeholder="nome@esempio.com"
          autocomplete="email"
          v-model="email"
          :error="emailError"
        />
        <BaseInput
          label="Password"
          type="password"
          name="password"
          placeholder="••••••••"
          autocomplete="current-password"
          v-model="password"
          :error="passwordError"
        />

        <!-- Remember me + forgot password -->
        <div class="flex items-center justify-between -mt-1">
          <label class="flex items-center gap-1.5 text-xs text-[var(--fg-secondary)] cursor-pointer select-none">
            <input type="checkbox" class="w-3.5 h-3.5 accent-[var(--accent)]" />
            Ricordami
          </label>
          <RouterLink to="/forgot-password" class="text-xs text-[var(--accent)] hover:underline">
            Password dimenticata?
          </RouterLink>
        </div>

        <!-- Firebase error -->
        <p v-if="error" class="text-[12px] text-[var(--danger)] text-center">
          {{ error }}
        </p>

        <BaseButton type="submit" variant="primary" :loading="loading">
          Accedi
        </BaseButton>
      </form>

      <!-- Switch to register -->
      <p class="text-center mt-5 text-[13px] text-[var(--fg-secondary)]">
        Non hai un account?
        <RouterLink to="/register" class="text-[var(--accent)] hover:underline">Registrati</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { login, loading, error } = useAuth()

const email = ref('')
const password = ref('')
const emailError = ref('')
const passwordError = ref('')

watch(email, () => { emailError.value = '' })
watch(password, () => { passwordError.value = '' })

function validate(): boolean {
  emailError.value = ''
  passwordError.value = ''
  let valid = true
  if (!email.value || !email.value.includes('@')) {
    emailError.value = 'Inserisci un indirizzo email valido'
    valid = false
  }
  if (!password.value) {
    passwordError.value = 'Inserisci la password'
    valid = false
  }
  return valid
}

async function handleSubmit() {
  if (!validate()) return
  await login(email.value, password.value)
  if (!error.value) router.push('/dashboard')
}
</script>
