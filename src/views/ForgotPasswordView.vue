<template>
  <AuthLayout
    :title="step === 1 ? 'Recover access' : 'Email sent'"
    :subtitle="step === 1 ? 'We will send you a link to reset your password.' : 'Check your inbox.'"
  >
    <template v-if="step === 1">
      <form @submit.prevent="submit" novalidate class="flex flex-col gap-5">
        <BaseInput
          label="Email"
          type="email"
          name="email"
          placeholder="name@example.com"
          autocomplete="email"
          variant="auth"
          v-model="email"
          :error="emailError"
        />

        <p v-if="error" class="text-[13px] text-[var(--danger)]">
          {{ error }}
        </p>

        <BaseButton type="submit" variant="primary" size="auth" show-arrow :loading="loading">
          Send recovery link
        </BaseButton>
      </form>
    </template>

    <template v-else>
      <div class="flex flex-col items-start gap-5">
        <div class="w-12 h-12 rounded-full bg-[var(--success-bg)] grid place-items-center">
          <CheckCircle :size="24" class="text-[var(--success)] shrink-0" />
        </div>
        <p class="text-[14px] text-[var(--muted)] leading-relaxed">
          We sent instructions to
          <span class="text-[var(--fg)] font-medium">{{ email }}</span>.
          Follow the link in the email to reset your password.
        </p>
        <RouterLink to="/login" class="w-full">
          <BaseButton variant="primary" size="auth" show-arrow>
            Back to sign in
          </BaseButton>
        </RouterLink>
      </div>
    </template>

    <template v-if="step === 1" #footer>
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
import { ArrowLeft, CheckCircle } from '@lucide/vue'
import AuthLayout from '@/components/pages/AuthLayout.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useForgotPasswordForm } from '@/composables/auth/useForgotPasswordForm'

const {
  step,
  email,
  emailError,
  loading,
  error,
  submit,
} = useForgotPasswordForm()
</script>
