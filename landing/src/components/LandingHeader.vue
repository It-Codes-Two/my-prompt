<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 border-b transition-all duration-200"
    :style="{
      background: scrolled ? 'oklch(11% 0.012 250 / 0.92)' : 'transparent',
      borderColor: scrolled ? 'var(--border)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
    }"
  >
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <a href="#" class="flex items-center">
        <img src="/logo.png" alt="MyPrompt" class="h-12 w-auto" />
      </a>

      <nav
        class="hidden md:flex items-center gap-8 text-sm"
        style="color: var(--fg-secondary)"
      >
        <a href="#features" class="hover:text-white transition-colors"
          >Features</a
        >
        <a href="#pricing" class="hover:text-white transition-colors"
          >Pricing</a
        >
        <a href="#products" class="hover:text-white transition-colors"
          >Products</a
        >
        <a href="#community" class="hover:text-white transition-colors"
          >Community</a
        >
        <a
          href="https://chromewebstore.google.com"
          target="_blank"
          rel="noopener"
          class="hover:text-white transition-colors"
          >Extension</a
        >
      </nav>

      <div class="flex items-center gap-3">
        <a
          href="https://app.myprompt.app"
          class="hidden md:inline-flex text-sm px-4 py-2 rounded-lg transition-colors"
          style="color: var(--fg-secondary)"
          >Sign in</a
        >
        <a
          href="https://app.myprompt.app/register"
          class="inline-flex text-sm px-4 py-2 rounded-lg font-medium text-white transition-opacity hover:opacity-90"
          style="background: var(--accent)"
          >Get started</a
        >
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

const scrolled = ref(false);

function onScroll() {
  scrolled.value = window.scrollY > 20;
}

onMounted(() => window.addEventListener("scroll", onScroll));
onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>
