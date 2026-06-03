<template>
  <div class="flex flex-col gap-3 p-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] animate-pulse">
    <!-- Title -->
    <div class="h-4 bg-[var(--hover)] rounded-full w-3/4" />

    <!-- Description (2 lines) -->
    <div class="space-y-1.5 -mt-1">
      <div class="h-2.5 bg-[var(--hover)] rounded-full w-full" />
      <div class="h-2.5 bg-[var(--hover)] rounded-full w-5/6" />
    </div>

    <!-- Content preview box -->
    <div class="bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-sm)] px-3 py-2 space-y-1.5">
      <div class="h-2 bg-[var(--hover)] rounded-full w-full" />
      <div class="h-2 bg-[var(--hover)] rounded-full w-4/5" />
      <div class="h-2 bg-[var(--hover)] rounded-full w-3/5" />
    </div>

    <!-- Footer: avatar + name + stats -->
    <div class="flex items-center gap-2 mt-auto pt-0.5">
      <div class="w-5 h-5 rounded-full bg-[var(--hover)] shrink-0" />
      <div class="h-2.5 bg-[var(--hover)] rounded-full flex-1 max-w-[100px]" />
      <div class="h-2.5 bg-[var(--hover)] rounded-full w-8 shrink-0" />
      <div class="h-2.5 bg-[var(--hover)] rounded-full w-8 shrink-0" />
    </div>
  </div>
</template>
