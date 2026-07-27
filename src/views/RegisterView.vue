<template>
  <AuthLayout
    title="Create your workspace"
    subtitle="Organize, search, and reuse your prompts."
  >
    <form @submit.prevent="submit" novalidate class="flex flex-col gap-5">
      <BaseInput
        label="Full name"
        name="name"
        placeholder="Jane Doe"
        autocomplete="name"
        variant="auth"
        v-model="name"
        :error="nameError"
      />
      <BaseInput
        label="Email"
        type="email"
        name="email"
        placeholder="jane@example.com"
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
          placeholder="At least 8 characters"
          autocomplete="new-password"
          variant="auth"
          v-model="password"
          :error="passwordError"
        />
        <PasswordStrength :password="password" />
      </div>

      <BaseInput
        label="Confirm password"
        type="password"
        name="confirm"
        placeholder="Repeat your password"
        autocomplete="new-password"
        variant="auth"
        v-model="confirm"
        :error="confirmError"
      />

      <p v-if="error" class="text-[13px] text-[var(--danger)]">
        {{ error }}
      </p>

      <BaseButton type="submit" variant="primary" size="auth" show-arrow :loading="loading">
        Create account
      </BaseButton>

      <p class="text-[11px] text-[var(--muted)] leading-relaxed text-center -mt-1">
        By signing up, you agree to the
        <RouterLink to="/terms" class="text-[var(--accent)] hover:underline">Terms of Service</RouterLink>
        and
        <RouterLink to="/privacy" class="text-[var(--accent)] hover:underline">Privacy Policy</RouterLink>.
      </p>
    </form>

    <template #footer>
      Already have an account?
      <RouterLink :to="{ path: '/login', query: $route.query }" class="text-[var(--accent)] hover:underline ml-1">
        Sign in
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
