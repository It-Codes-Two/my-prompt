<template>
  <AuthLayout
    title="Create your workspace"
    subtitle="Organize, search, and reuse your prompts."
  >
    <button
      type="button"
      class="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-sm border border-(--border) text-[14px] font-medium text-(--fg) hover:bg-(--hover) transition-colors mb-5"
      :disabled="googleLoading"
      @click="handleGoogle"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      {{ googleLoading ? 'Signing in…' : 'Continue with Google' }}
    </button>

    <div class="flex items-center gap-3 mb-5">
      <div class="flex-1 h-px bg-(--border)" />
      <span class="text-[12px] text-(--muted)">or</span>
      <div class="flex-1 h-px bg-(--border)" />
    </div>

    <p v-if="googleError" class="text-[13px] text-(--danger) -mt-2 mb-3">{{ googleError }}</p>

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
import { useRoute, useRouter } from 'vue-router'
import AuthLayout from '@/components/pages/AuthLayout.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import PasswordStrength from '@/components/ui/PasswordStrength.vue'
import { useRegisterForm } from '@/composables/auth/useRegisterForm'
import { useAuth } from '@/composables/auth/useAuth'
import { resolvePostAuthRoute } from '@/composables/auth/useAuthRedirect'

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

const router = useRouter()
const route = useRoute()
const { loginWithGoogle, loading: googleLoading, error: googleError } = useAuth()

async function handleGoogle() {
  await loginWithGoogle()
  if (!googleError.value) router.push(resolvePostAuthRoute(route.query))
}
</script>
