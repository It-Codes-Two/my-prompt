<template>
  <AuthLayout
    title="Bentornato"
    subtitle="Accedi per gestire i tuoi prompt."
  >
    <form @submit.prevent="submit" novalidate class="flex flex-col gap-5">
      <BaseInput
        label="Email"
        type="email"
        name="email"
        placeholder="nome@esempio.com"
        autocomplete="email"
        variant="auth"
        v-model="email"
        :error="emailError"
      />
      <div class="flex flex-col gap-1.5">
        <BaseInput
          label="Password"
          type="password"
          name="password"
          placeholder="••••••••"
          autocomplete="current-password"
          variant="auth"
          v-model="password"
          :error="passwordError"
        />
        <div class="flex justify-end -mt-1">
          <RouterLink
            to="/forgot-password"
            class="text-[12px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            Password dimenticata?
          </RouterLink>
        </div>
      </div>

      <p v-if="error" class="text-[13px] text-[var(--danger)]">
        {{ error }}
      </p>

      <BaseButton type="submit" variant="primary" size="auth" show-arrow :loading="loading">
        Accedi
      </BaseButton>
    </form>

    <template #footer>
      Non hai un account?
      <RouterLink :to="{ path: '/register', query: $route.query }" class="text-[var(--accent)] hover:underline ml-1">
        Registrati
      </RouterLink>
    </template>
  </AuthLayout>
</template>

<script setup lang="ts">
import AuthLayout from '@/components/pages/AuthLayout.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useLoginForm } from '@/composables/auth/useLoginForm'

const {
  email,
  password,
  emailError,
  passwordError,
  loading,
  error,
  submit,
} = useLoginForm()
</script>
