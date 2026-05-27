<template>
  <div class="min-h-screen lg:grid lg:grid-cols-2 bg-[var(--bg)]">
    <!-- Product panel (desktop) -->
    <div class="hidden lg:flex bg-[var(--surface)] border-r border-[var(--border)]">
      <AuthPromptPreview class="w-full" :logo-img-class="previewLogoClass" />
    </div>

    <!-- Form panel -->
    <div class="flex flex-col min-h-screen">
      <div class="flex items-center justify-between px-6 pt-6">
        <div class="flex items-center lg:hidden">
          <AppLogo :img-class="mobileLogoClass" />
        </div>
        <button
          type="button"
          class="w-9 h-9 grid place-items-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] rounded-full border border-[var(--border)] transition-colors ml-auto"
          aria-label="Toggle theme"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" :size="17" />
          <Moon v-else :size="17" />
        </button>
      </div>

      <div class="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-20 pb-10 lg:pb-16">
        <div class="w-full max-w-[380px] mx-auto lg:mx-0 lg:max-w-[400px]">
          <header class="mb-8">
            <h1 class="text-[28px] font-semibold tracking-[-0.03em] leading-tight mb-2">
              {{ title }}
            </h1>
            <p class="text-[14px] text-[var(--muted)] leading-relaxed">
              {{ subtitle }}
            </p>
          </header>

          <slot />

          <footer v-if="$slots.footer" class="mt-8 pt-6 border-t border-[var(--border)]">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Moon, Sun } from '@lucide/vue'
import AppLogo from '@/components/ui/AppLogo.vue'
import AuthPromptPreview from '@/components/pages/AuthPromptPreview.vue'
import { useTheme } from '@/composables/ui/useTheme'

const props = withDefaults(
  defineProps<{
    title: string
    subtitle: string
    logoImgClass?: string
  }>(),
  { logoImgClass: 'h-14 w-auto lg:h-20' },
)

const mobileLogoClass = computed(() => props.logoImgClass)
const previewLogoClass = computed(() => props.logoImgClass)

const { isDark, toggleTheme } = useTheme()
</script>
