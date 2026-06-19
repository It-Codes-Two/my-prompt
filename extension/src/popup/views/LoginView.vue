<template>
  <div class="p-5">
    <div class="text-center mb-5">
      <p class="text-[15px] font-semibold text-ext-fg tracking-tight">MyPrompt</p>
      <p class="text-[12px] text-ext-muted mt-0.5">Sign in to continue</p>
    </div>

    <form @submit.prevent="handleLogin" class="flex flex-col gap-2.5">
      <input
        v-model="email"
        type="email"
        placeholder="Email"
        autocomplete="email"
        :disabled="loading"
        class="w-full bg-ext-surface border border-ext rounded-ext-sm px-3 py-2 text-[13px] text-ext-fg outline-none box-border disabled:opacity-50"
      />
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        autocomplete="current-password"
        :disabled="loading"
        class="w-full bg-ext-surface border border-ext rounded-ext-sm px-3 py-2 text-[13px] text-ext-fg outline-none box-border disabled:opacity-50"
      />

      <p v-if="error" class="text-[12px] text-ext-danger px-0.5">{{ error }}</p>

      <button
        type="submit"
        :disabled="loading || !email || !password"
        class="mt-1 w-full bg-ext-accent text-white border-none rounded-ext-sm py-2.5 text-[13px] font-medium transition-opacity disabled:opacity-50"
      >
        {{ loading ? 'Signing in...' : 'Sign in' }}
      </button>

      <button
        type="button"
        @click="handleGoogle"
        :disabled="loading"
        class="w-full bg-ext-surface text-ext-fg border border-ext rounded-ext-sm py-2.5 text-[13px] font-medium transition-opacity disabled:opacity-50"
      >
        Continue with Google
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { login } from '../composables/useExtensionAuth'
import { loginWithGoogle } from '../composables/googleSignIn'
import { usePopupNavigation } from '../composables/usePopupNavigation'
import { getTextFromActiveTab } from '../composables/useContentScript'

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const { reset } = usePopupNavigation()

async function goHome() {
  const result = await getTextFromActiveTab()
  reset('HomeView', { hasCurrentText: result?.hasText ?? false })
}

async function handleLogin() {
  if (!email.value || !password.value) return
  loading.value = true
  error.value = ''
  try {
    await login(email.value, password.value)
    await goHome()
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg.includes('invalid-credential') || msg.includes('wrong-password') || msg.includes('user-not-found')) {
      error.value = 'Invalid email or password'
    } else if (msg.includes('too-many-requests')) {
      error.value = 'Too many attempts. Try again later'
    } else {
      error.value = 'Sign-in error. Please try again'
    }
  } finally {
    loading.value = false
  }
}

async function handleGoogle() {
  loading.value = true
  error.value = ''
  try {
    await loginWithGoogle()
    await goHome()
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    error.value = msg.includes('cancelled') ? '' : 'Google sign-in failed. Please try again'
  } finally {
    loading.value = false
  }
}
</script>
