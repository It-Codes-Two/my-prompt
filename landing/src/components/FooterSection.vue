<template>
  <footer class="px-6 border-t" style="border-color: var(--border)">

    <!-- Support box -->
    <div class="max-w-6xl mx-auto pt-10 pb-6">
      <div
        class="flex flex-col md:flex-row items-center justify-between gap-4 px-6 py-5 rounded-xl border"
        style="background: var(--surface); border-color: var(--border)"
      >
        <div class="flex items-center gap-3 text-center md:text-left">
          <span class="text-xl shrink-0">☕</span>
          <div>
            <p class="text-sm font-medium" style="color: var(--fg)">MyPrompt is free and independent.</p>
            <p class="text-xs mt-0.5" style="color: var(--fg-secondary)">If it saves you time, consider supporting the project.</p>
          </div>
        </div>
        <a
          href="https://paypal.me/myprompt"
          target="_blank"
          rel="noopener"
          class="text-sm font-medium px-4 py-2 rounded-lg border transition-colors hover:border-white/30 shrink-0 whitespace-nowrap"
          style="border-color: var(--border); color: var(--fg-secondary)"
        >
          Support the project →
        </a>
      </div>
    </div>

    <div
      class="max-w-6xl mx-auto py-8 flex flex-col md:flex-row items-center justify-between gap-6"
    >
      <a href="#" class="flex items-center">
        <img src="/logo.png" alt="MyPrompt" class="h-7 w-auto" />
      </a>

      <nav class="flex items-center gap-6 text-sm" style="color: var(--muted)">
        <a
          href="https://app.myprompt.dev/community"
          class="hover:text-white transition-colors"
          >Community</a
        >
        <a
          :href="extensionUrl"
          target="_blank"
          rel="noopener"
          class="hover:text-white transition-colors"
          >Extension</a
        >
        <a
          href="https://app.myprompt.dev/privacy"
          class="hover:text-white transition-colors"
          >Privacy</a
        >
        <a
          href="https://app.myprompt.dev/terms"
          class="hover:text-white transition-colors"
          >Terms</a
        >
        <a
          href="mailto:support@myprompt.dev"
          class="hover:text-white transition-colors"
          >Support</a
        >
      </nav>

      <p class="text-sm" style="color: var(--muted)">© 2026 MyPrompt</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useBrowserExtension } from '../composables/useBrowserExtension'

const { extensionUrl } = useBrowserExtension()
</script>
