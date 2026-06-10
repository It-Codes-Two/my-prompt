<template>
  <AuthLayout :title="title" :subtitle="subtitle">
    <!-- Verifica del link in corso -->
    <p v-if="step === 'verifying'" class="text-[14px] text-[var(--muted)]">
      Checking your link…
    </p>

    <!-- Form nuova password -->
    <form v-else-if="step === 'form'" @submit.prevent="submit" novalidate class="flex flex-col gap-5">
      <div class="flex flex-col gap-1.5">
        <BaseInput
          label="New password"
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
        Set new password
      </BaseButton>
    </form>

    <!-- Successo -->
    <div v-else-if="step === 'success'" class="flex flex-col items-start gap-5">
      <div class="w-12 h-12 rounded-full bg-[var(--success-bg)] grid place-items-center">
        <CheckCircle :size="24" class="text-[var(--success)] shrink-0" />
      </div>
      <p class="text-[14px] text-[var(--muted)] leading-relaxed">
        Your password has been updated. You can now sign in with your new password.
      </p>
      <RouterLink to="/login" class="w-full">
        <BaseButton variant="primary" size="auth" show-arrow>
          Back to sign in
        </BaseButton>
      </RouterLink>
    </div>

    <!-- Link invalido o scaduto -->
    <div v-else class="flex flex-col items-start gap-5">
      <div class="w-12 h-12 rounded-full bg-[var(--danger-bg)] grid place-items-center">
        <XCircle :size="24" class="text-[var(--danger)] shrink-0" />
      </div>
      <p class="text-[14px] text-[var(--muted)] leading-relaxed">
        This password reset link is invalid or has expired.
        Request a new one to continue.
      </p>
      <RouterLink to="/forgot-password" class="w-full">
        <BaseButton variant="primary" size="auth" show-arrow>
          Request a new link
        </BaseButton>
      </RouterLink>
    </div>

    <template v-if="step === 'form'" #footer>
      <RouterLink
        to="/login"
        class="inline-flex items-center gap-1.5 text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors"
      >
        <ArrowLeft :size="14" />
        Back to sign in
      </RouterLink>
    </template>
  </AuthLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, CheckCircle, XCircle } from '@lucide/vue'
import AuthLayout from '@/components/pages/AuthLayout.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import PasswordStrength from '@/components/ui/PasswordStrength.vue'
import { useResetPasswordForm } from '@/composables/auth/useResetPasswordForm'

const {
  step,
  email,
  password,
  confirm,
  passwordError,
  confirmError,
  loading,
  error,
  submit,
} = useResetPasswordForm()

const title = computed(() => {
  switch (step.value) {
    case 'success': return 'Password updated'
    case 'invalid': return 'Link expired'
    default:        return 'Reset password'
  }
})

const subtitle = computed(() => {
  switch (step.value) {
    case 'verifying': return 'Hold on a moment.'
    case 'form':      return `Choose a new password for ${email.value}.`
    case 'success':   return 'You are all set.'
    default:          return 'This link is no longer valid.'
  }
})
</script>
