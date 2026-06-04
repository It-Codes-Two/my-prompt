<template>
  <section id="extension" class="py-32 px-6">
    <div class="max-w-6xl mx-auto">

      <div class="text-center mb-16">
        <span
          class="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full mb-6"
          style="background: var(--accent-bg); color: var(--accent)"
        >
          <PuzzleIcon :size="12" />
          Browser Extension
        </span>
        <h2 class="text-3xl md:text-4xl font-bold mb-5 tracking-tight" style="color: var(--fg)">
          Your library, inside every AI chat
        </h2>
        <p class="text-lg max-w-xl mx-auto" style="color: var(--fg-secondary)">
          Other tools make you copy and paste. MyPrompt inserts any prompt directly into ChatGPT, Claude, Gemini, and Perplexity — without leaving the chat.
        </p>
      </div>

      <!-- 3 steps with mockups above each -->
      <div class="grid md:grid-cols-3 gap-8 mb-14">

        <!-- ─── Step 1: Find & install ─── -->
        <div class="flex flex-col">
          <div
            class="rounded-2xl border overflow-hidden mb-6"
            style="border-color: var(--border); box-shadow: 0 16px 40px rgba(0,0,0,0.3)"
          >
            <!-- Browser chrome -->
            <div class="px-3 py-2 flex items-center gap-2 border-b" style="background: var(--surface); border-color: var(--border)">
              <div class="flex gap-1">
                <div class="w-2 h-2 rounded-full" style="background: #ff5f5780" />
                <div class="w-2 h-2 rounded-full" style="background: #febc2e80" />
                <div class="w-2 h-2 rounded-full" style="background: #28c84080" />
              </div>
              <div class="flex-1 flex justify-center">
                <div
                  class="flex items-center gap-1 px-2 py-0.5 rounded text-[10px]"
                  style="background: var(--bg); color: var(--muted); min-width: 160px; justify-content: center"
                >
                  <Lock :size="8" />
                  chrome.google.com/webstore
                </div>
              </div>
            </div>
            <!-- Store content -->
            <div class="flex flex-col" style="height: 200px; background: var(--bg)">
              <!-- Store header bar -->
              <div class="px-3 py-2 border-b flex items-center gap-2" style="border-color: var(--border); background: var(--surface)">
                <span class="text-[10px] font-semibold" style="color: var(--fg)">Chrome Web Store</span>
              </div>
              <!-- Search bar with "myprompt" -->
              <div class="px-3 pt-3 pb-2">
                <div
                  class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[10px]"
                  style="border-color: var(--accent); color: var(--fg)"
                >
                  <Search :size="10" style="color: var(--accent)" />
                  <span class="flex-1">myprompt</span>
                </div>
              </div>
              <!-- Search result -->
              <div class="px-3 pb-3 flex-1 flex flex-col justify-start">
                <p class="text-[9px] mb-1.5" style="color: var(--muted)">Results for "myprompt"</p>
                <div
                  class="flex items-center gap-2.5 p-2.5 rounded-xl border"
                  style="border-color: var(--border); background: var(--surface)"
                >
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style="background: var(--accent-bg)">
                    <PuzzleIcon :size="20" style="color: var(--accent)" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-[11px] font-semibold" style="color: var(--fg)">MyPrompt</p>
                    <p class="text-[9px] mt-0.5" style="color: var(--muted)">★★★★★ · Productivity</p>
                  </div>
                  <div
                    class="px-2.5 py-1 rounded-md text-[9px] font-semibold text-white shrink-0"
                    style="background: var(--accent)"
                  >
                    Add
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p class="text-xs font-semibold uppercase tracking-wider mb-2 text-center" style="color: var(--accent)">Step 1</p>
          <h3 class="text-base font-semibold mb-2 text-center" style="color: var(--fg)">Find & install</h3>
          <p class="text-sm leading-relaxed text-center" style="color: var(--fg-secondary)">
            Search "MyPrompt" in the extension store and add it to your browser in one click — no restart needed.
          </p>
        </div>

        <!-- ─── Step 2: Pin to toolbar ─── -->
        <div class="flex flex-col">
          <div
            class="rounded-2xl border overflow-hidden mb-6"
            style="border-color: var(--border); box-shadow: 0 16px 40px rgba(0,0,0,0.3)"
          >
            <!-- Browser chrome -->
            <div class="px-3 py-2 flex items-center gap-2 border-b" style="background: var(--surface); border-color: var(--border)">
              <div class="flex gap-1">
                <div class="w-2 h-2 rounded-full" style="background: #ff5f5780" />
                <div class="w-2 h-2 rounded-full" style="background: #febc2e80" />
                <div class="w-2 h-2 rounded-full" style="background: #28c84080" />
              </div>
              <div class="flex-1 flex justify-center">
                <div
                  class="flex items-center gap-1 px-2 py-0.5 rounded text-[10px]"
                  style="background: var(--bg); color: var(--muted); min-width: 120px; justify-content: center"
                >
                  chrome://extensions
                </div>
              </div>
            </div>
            <!-- Extensions list -->
            <div class="flex flex-col" style="height: 200px; background: var(--bg)">
              <div class="px-3 py-2 border-b" style="border-color: var(--border)">
                <p class="text-[11px] font-semibold" style="color: var(--fg)">Extensions</p>
              </div>
              <div class="p-2 flex flex-col gap-1.5">
                <!-- MyPrompt — highlighted, enabled, pinned -->
                <div
                  class="flex items-center gap-2 px-2.5 py-2 rounded-xl"
                  style="background: var(--accent-bg)"
                >
                  <div class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style="background: var(--accent-bg)">
                    <PuzzleIcon :size="16" style="color: var(--accent)" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-[10px] font-semibold" style="color: var(--fg)">MyPrompt</p>
                    <p class="text-[9px]" style="color: var(--muted)">v1.0.0</p>
                  </div>
                  <!-- Toggle ON -->
                  <div class="w-7 h-3.5 rounded-full relative shrink-0 flex items-center" style="background: var(--accent)">
                    <div class="w-2.5 h-2.5 rounded-full bg-white absolute right-0.5" />
                  </div>
                  <!-- Pin active -->
                  <Pin :size="12" style="color: var(--accent)" />
                </div>
                <!-- Other extension — muted -->
                <div class="flex items-center gap-2 px-2.5 py-2 rounded-xl" style="opacity: 0.35">
                  <div class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style="background: var(--surface)">
                    <Globe :size="14" style="color: var(--muted)" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-[10px]" style="color: var(--fg)">uBlock Origin</p>
                    <p class="text-[9px]" style="color: var(--muted)">v1.53.0</p>
                  </div>
                  <div class="w-7 h-3.5 rounded-full relative shrink-0 flex items-center" style="background: var(--border)">
                    <div class="w-2.5 h-2.5 rounded-full bg-white absolute right-0.5" />
                  </div>
                  <Pin :size="12" style="color: var(--muted)" />
                </div>
                <!-- Another extension — muted -->
                <div class="flex items-center gap-2 px-2.5 py-2 rounded-xl" style="opacity: 0.35">
                  <div class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style="background: var(--surface)">
                    <Zap :size="14" style="color: var(--muted)" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-[10px]" style="color: var(--fg)">Grammarly</p>
                    <p class="text-[9px]" style="color: var(--muted)">v14.1100.0</p>
                  </div>
                  <div class="w-7 h-3.5 rounded-full relative shrink-0 flex items-center" style="background: var(--border)">
                    <div class="w-2.5 h-2.5 rounded-full bg-white absolute right-0.5" />
                  </div>
                  <Pin :size="12" style="color: var(--muted)" />
                </div>
              </div>
            </div>
          </div>
          <p class="text-xs font-semibold uppercase tracking-wider mb-2 text-center" style="color: var(--accent)">Step 2</p>
          <h3 class="text-base font-semibold mb-2 text-center" style="color: var(--fg)">Pin to your toolbar</h3>
          <p class="text-sm leading-relaxed text-center" style="color: var(--fg-secondary)">
            MyPrompt appears in your extension list. Enable it and pin it to your toolbar for instant one-click access.
          </p>
        </div>

        <!-- ─── Step 3: Use it ─── -->
        <div class="flex flex-col">
          <div
            class="rounded-2xl border overflow-hidden mb-6"
            style="border-color: var(--border); box-shadow: 0 16px 40px rgba(0,0,0,0.3)"
          >
            <!-- Browser chrome -->
            <div class="px-3 py-2 flex items-center gap-2 border-b" style="background: var(--surface); border-color: var(--border)">
              <div class="flex gap-1">
                <div class="w-2 h-2 rounded-full" style="background: #ff5f5780" />
                <div class="w-2 h-2 rounded-full" style="background: #febc2e80" />
                <div class="w-2 h-2 rounded-full" style="background: #28c84080" />
              </div>
              <div class="flex-1 flex justify-center">
                <div
                  class="flex items-center gap-1 px-2 py-0.5 rounded text-[10px]"
                  style="background: var(--bg); color: var(--muted); min-width: 120px; justify-content: center"
                >
                  <Lock :size="8" />
                  chat.openai.com
                </div>
              </div>
              <!-- Toolbar extension icon -->
              <div
                class="w-5 h-5 rounded flex items-center justify-center shrink-0 ring-1"
                style="background: var(--accent-bg); ring-color: var(--accent)"
              >
                <PuzzleIcon :size="11" style="color: var(--accent)" />
              </div>
            </div>
            <!-- Chat + MyPrompt panel -->
            <div class="flex" style="height: 200px; background: var(--bg)">
              <!-- Chat (minimal) -->
              <div class="flex-1 p-3 flex flex-col gap-2 min-w-0">
                <div class="flex gap-2">
                  <div class="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style="background: var(--surface)">
                    <span class="text-[8px] font-bold" style="color: var(--muted)">AI</span>
                  </div>
                  <p class="text-[10px] leading-relaxed" style="color: var(--fg-secondary)">How can I help you today?</p>
                </div>
                <div
                  class="mt-auto flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[10px]"
                  style="border-color: var(--border); color: var(--muted)"
                >
                  Message ChatGPT…
                </div>
              </div>
              <!-- MyPrompt side panel -->
              <div class="w-40 border-l flex flex-col shrink-0" style="border-color: var(--border); background: var(--surface)">
                <div class="px-2 py-2 border-b flex items-center gap-1.5" style="border-color: var(--border)">
                  <div class="w-3 h-3 rounded" style="background: var(--accent)" />
                  <span class="text-[10px] font-semibold" style="color: var(--fg)">MyPrompt</span>
                </div>
                <div class="px-1.5 py-1.5 border-b" style="border-color: var(--border)">
                  <div class="flex items-center gap-1 px-1.5 py-1 rounded text-[9px]" style="background: var(--bg); color: var(--muted)">
                    <Search :size="8" />
                    Search prompts…
                  </div>
                </div>
                <div class="flex-1 p-1 overflow-hidden">
                  <div
                    v-for="item in mockPrompts"
                    :key="item.label"
                    class="px-1.5 py-1 rounded text-[9px] mb-0.5 flex items-center gap-1"
                    :style="{
                      background: item.active ? 'var(--accent-bg)' : 'transparent',
                      color: item.active ? 'var(--accent)' : 'var(--fg-secondary)',
                      fontWeight: item.active ? '600' : '400',
                    }"
                  >
                    <component :is="item.icon" :size="8" class="shrink-0" />
                    {{ item.label }}
                  </div>
                </div>
                <!-- Insert button -->
                <div class="p-1.5 border-t shrink-0" style="border-color: var(--border)">
                  <div
                    class="w-full py-1.5 rounded-md text-[9px] font-semibold text-white text-center"
                    style="background: var(--accent)"
                  >
                    Insert prompt ↵
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p class="text-xs font-semibold uppercase tracking-wider mb-2 text-center" style="color: var(--accent)">Step 3</p>
          <h3 class="text-base font-semibold mb-2 text-center" style="color: var(--fg)">Insert with one click</h3>
          <p class="text-sm leading-relaxed text-center" style="color: var(--fg-secondary)">
            Click the icon in any AI chat. Your prompt library opens as a side panel — pick one and it fills the chat input instantly.
          </p>
        </div>

      </div>

      <!-- CTA -->
      <div class="text-center">
        <a
          :href="extensionUrl"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-base transition-opacity hover:opacity-90"
          style="background: var(--accent)"
        >
          <component :is="isFirefox ? Globe : Chrome" :size="18" />
          Install for {{ browserName }} — it's free
        </a>
        <p class="mt-4 text-sm" style="color: var(--muted)">
          Works on ChatGPT · Claude · Gemini · Perplexity
        </p>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { Lock, Search, Pin, Zap, Globe, Chrome, Mail, Code2, PenLine, FileText, PuzzleIcon } from 'lucide-vue-next'
import { useBrowserExtension } from '../composables/useBrowserExtension'

const { extensionUrl, browserName, isFirefox } = useBrowserExtension()

const mockPrompts = [
  { label: 'Email rewriter', icon: Mail, active: false },
  { label: 'Code reviewer', icon: Code2, active: true },
  { label: 'Blog post draft', icon: PenLine, active: false },
  { label: 'SQL query builder', icon: FileText, active: false },
]
</script>
