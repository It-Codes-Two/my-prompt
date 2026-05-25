<template>
  <div class="min-h-screen grid place-items-center p-6">
    <div class="w-full max-w-[420px] bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-8">

      <!-- Brand -->
      <div class="text-center mb-7">
        <div class="w-10 h-10 rounded-[10px] bg-[var(--accent)] inline-grid place-items-center text-white text-xl font-bold mb-2">P</div>
        <h1 class="text-xl font-bold tracking-tight">MyPrompt</h1>
        <p class="text-[13px] text-[var(--muted)] mt-0.5">Crea il tuo account</p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" novalidate class="flex flex-col gap-4">
        <BaseInput
          label="Nome completo"
          name="name"
          placeholder="Mario Rossi"
          autocomplete="name"
          v-model="name"
          :error="nameError"
        />
        <BaseInput
          label="Email"
          type="email"
          name="email"
          placeholder="mario@esempio.com"
          autocomplete="email"
          v-model="email"
          :error="emailError"
        />

        <!-- Password + strength -->
        <div class="flex flex-col gap-1">
          <BaseInput
            label="Password"
            type="password"
            name="password"
            placeholder="Almeno 8 caratteri"
            autocomplete="new-password"
            v-model="password"
            :error="passwordError"
          />
          <div v-if="password" class="flex flex-col gap-1 mt-1">
            <div class="h-[3px] rounded-full bg-[var(--border)] overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-300"
                :style="{ width: strengthPercent + '%', background: strengthColor }"
              />
            </div>
            <span class="text-[10px] text-[var(--muted)]">{{ strengthLabel }}</span>
          </div>
        </div>

        <BaseInput
          label="Conferma password"
          type="password"
          name="confirm"
          placeholder="Ripeti la password"
          autocomplete="new-password"
          v-model="confirm"
          :error="confirmError"
        />

        <p v-if="error" class="text-[12px] text-[var(--danger)] text-center">{{ error }}</p>

        <BaseButton type="submit" variant="primary" :loading="loading">
          Crea account
        </BaseButton>
      </form>

      <p class="text-center mt-5 text-[13px] text-[var(--fg-secondary)]">
        Hai già un account?
        <RouterLink to="/login" class="text-[var(--accent)] hover:underline">Accedi</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { register, loading, error } = useAuth()

const name = ref('')
const email = ref('')
const password = ref('')
const confirm = ref('')
const nameError = ref('')
const emailError = ref('')
const passwordError = ref('')
const confirmError = ref('')

watch(name,     () => { nameError.value     = '' })
watch(email,    () => { emailError.value    = '' })
watch(password, () => { passwordError.value = '' })
watch(confirm,  () => { confirmError.value  = '' })

const strengthScore = computed(() => {
  const p = password.value
  if (!p) return 0
  let s = 0
  if (p.length >= 8)            s++
  if (/[A-Z]/.test(p))         s++
  if (/[0-9]/.test(p))         s++
  if (/[^A-Za-z0-9]/.test(p)) s++
  return s
})

const strengthPercent = computed(() => strengthScore.value * 25)

const strengthColor = computed(() => {
  if (strengthScore.value <= 1) return 'var(--danger)'
  if (strengthScore.value === 2) return 'var(--warning)'
  return 'var(--success)'
})

const strengthLabel = computed(() => {
  const labels = ['', 'Debole', 'Media', 'Forte', 'Molto forte']
  return labels[strengthScore.value] ?? ''
})

function validate(): boolean {
  let valid = true
  if (!name.value.trim()) {
    nameError.value = 'Inserisci il tuo nome'
    valid = false
  }
  if (!email.value || !email.value.includes('@')) {
    emailError.value = 'Inserisci un indirizzo email valido'
    valid = false
  }
  if (password.value.length < 8) {
    passwordError.value = 'La password deve avere almeno 8 caratteri'
    valid = false
  }
  if (confirm.value !== password.value) {
    confirmError.value = 'Le password non coincidono'
    valid = false
  }
  return valid
}

async function handleSubmit() {
  if (!validate()) return
  await register(name.value.trim(), email.value, password.value)
  if (!error.value) router.push('/dashboard')
}
</script>
