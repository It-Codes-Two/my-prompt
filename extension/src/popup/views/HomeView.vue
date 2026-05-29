<template>
  <div>
    <div
      class="flex items-center justify-between px-3.5 py-3 border-b border-ext bg-(--sidebar-bg)"
    >
      <span class="text-[14px] font-semibold text-ext-fg">MyPrompt</span>
      <div class="flex items-center gap-2">
        <span class="text-[12px] text-ext-muted max-w-30 truncate">
          {{ currentUser?.displayName || currentUser?.email }}
        </span>
        <button
          @click="handleLogout"
          class="flex items-center gap-1 text-[12px] text-ext-muted bg-transparent border-none px-1.5 py-0.5 rounded-ext-sm hover:bg-ext-hover hover:text-ext-fg transition-colors"
        >
          <LogOut :size="12" />
          Sign out
        </button>
      </div>
    </div>

    <div class="p-3.5 flex flex-col gap-2">
      <button
        v-if="hasCurrentText"
        @click="handleSave"
        class="flex items-center gap-2.5 w-full bg-ext-surface border border-ext rounded-ext-sm px-3.5 py-3 text-left hover:bg-ext-hover transition-colors"
      >
        <Save :size="18" class="text-ext-accent shrink-0" />
        <div>
          <p class="text-[13px] font-medium text-ext-fg">Save prompt</p>
          <p class="text-[11px] text-ext-muted mt-0.5">
            Save the text you're currently writing
          </p>
        </div>
      </button>

      <button
        @click="handleBrowse"
        class="flex items-center gap-2.5 w-full bg-ext-surface border border-ext rounded-ext-sm px-3.5 py-3 text-left hover:bg-ext-hover transition-colors"
      >
        <FolderOpen :size="18" class="text-ext-accent shrink-0" />
        <div>
          <p class="text-[13px] font-medium text-ext-fg">Browse prompts</p>
          <p class="text-[11px] text-ext-muted mt-0.5">
            Insert a prompt from your library
          </p>
        </div>
      </button>

      <p
        v-if="!hasCurrentText"
        class="text-[11px] text-ext-muted text-center mt-1 leading-relaxed"
      >
        Start writing on ChatGPT, Claude, Gemini, or Perplexity to save a prompt
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Save, FolderOpen, LogOut } from "@lucide/vue";
import { usePopupNavigation } from "../composables/usePopupNavigation";
import { currentUser, logout } from "../composables/useExtensionAuth";
import { getTextFromActiveTab } from "../composables/useContentScript";

defineProps<{
  hasCurrentText: boolean;
}>();

const { push, reset } = usePopupNavigation();

async function handleSave() {
  const result = await getTextFromActiveTab();
  if (!result?.hasText) return;
  push("FolderPickerView", { currentText: result.text });
}

function handleBrowse() {
  push("BrowseFoldersView");
}

async function handleLogout() {
  await logout();
  reset("LoginView");
}
</script>
