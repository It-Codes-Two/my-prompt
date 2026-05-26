<template>
  <AuthLayout
    title="Crea il tuo spazio"
    subtitle="Organizza, cerca e riusa i tuoi prompt."
  >
    <form @submit.prevent="submit" novalidate class="flex flex-col gap-5">
      <BaseInput
        label="Nome completo"
        name="name"
        placeholder="Mario Rossi"
        autocomplete="name"
        variant="auth"
        v-model="name"
        :error="nameError"
      />
      <BaseInput
        label="Email"
        type="email"
        name="email"
        placeholder="mario@esempio.com"
        autocomplete="email"
        variant="auth"
        v-model="email"
        :error="emailError"
      />

      <div class="flex flex-col gap-1">
        <BaseInput
          label="Password"
          type="password"
          name="password"
          placeholder="Almeno 8 caratteri"
          autocomplete="new-password"
          variant="auth"
          v-model="password"
          :error="passwordError"
        />
        <PasswordStrength :password="password" />
      </div>

      <BaseInput
        label="Conferma password"
        type="password"
        name="confirm"
        placeholder="Ripeti la password"
        autocomplete="new-password"
        variant="auth"
        v-model="confirm"
        :error="confirmError"
      />

      <p v-if="error" class="text-[13px] text-[var(--danger)]">
        {{ error }}
      </p>

      <BaseButton type="submit" variant="primary" size="auth" show-arrow :loading="loading">
        Crea account
      </BaseButton>

      <p class="text-[11px] text-[var(--muted)] leading-relaxed text-center -mt-1">
        Registrandoti accetti i Termini di Servizio e la Privacy Policy.
      </p>
    </form>

    <template #footer>
      Hai già un account?
      <RouterLink :to="{ path: '/login', query: $route.query }" class="text-[var(--accent)] hover:underline ml-1">
        Accedi
      </RouterLink>
    </template>
  </AuthLayout>
</template>

<script setup lang="ts">
import AuthLayout from '@/components/pages/AuthLayout.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import PasswordStrength from '@/components/ui/PasswordStrength.vue'
import { useRegisterForm } from '@/composables/auth/useRegisterForm'

const {
  name,
  email,
  password,
  confirm,
  nameError,
  emailError,
  passwordError,
  confirmError,
  loading,
  error,
  submit,
} = useRegisterForm()
</script>
