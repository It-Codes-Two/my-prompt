<template>
  <div class="px-4 py-3 border-t border-[var(--border)] shrink-0">
    <p class="text-[13px] font-medium text-[var(--fg)] mb-0.5">Save what you find</p>
    <p class="text-[11px] text-[var(--muted)] leading-relaxed mb-2.5">
      Sign in to save prompts to your personal library.
    </p>
    <div class="flex flex-col gap-1.5">
      <RouterLink
        to="/login"
        class="w-full flex items-center justify-center px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity no-underline"
      >
        Sign in
      </RouterLink>
      <RouterLink
        to="/register"
        class="w-full flex items-center justify-center px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] text-[13px] text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
      >
        Create account
      </RouterLink>
    </div>
  </div>
</template>
