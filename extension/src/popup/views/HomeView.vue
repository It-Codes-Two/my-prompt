<template>
  <div class="flex-1 flex flex-col relative">
    <div
      class="flex items-center justify-between px-3.5 py-3 border-b border-ext bg-(--sidebar-bg)"
    >
      <span class="text-[14px] font-semibold text-ext-fg">MyPrompt</span>
      <div class="flex items-center gap-2">
        <span
          class="text-[10px] font-semibold px-1.5 py-px rounded-full shrink-0"
          :class="plan === 'pro' ? 'text-white bg-(--ext-accent)' : 'text-ext-muted bg-ext-hover'"
        >{{ plan === 'pro' ? 'Pro' : 'Free' }}</span>
        <span class="text-[12px] text-ext-muted max-w-30 truncate">
          {{ currentUser?.displayName || currentUser?.email }}
        </span>
        <button
          @click="showConfirm = true"
          class="flex items-center gap-1 text-[12px] text-ext-danger bg-transparent border-none px-1.5 py-0.5 rounded-ext-sm hover:bg-ext-hover hover:text-ext-danger transition-colors"
        >
          <LogOut :size="12" />
          Sign out
        </button>
      </div>
    </div>

    <div class="p-3.5 flex flex-col flex-1 gap-2">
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
        class="text-[11px] text-ext-muted text-center mt-auto leading-relaxed"
      >
        Start writing on ChatGPT, Claude, Gemini, or Perplexity to save a prompt
      </p>

      <a
        href="https://paypal.me/PLACEHOLDER"
        target="_blank"
        rel="noopener"
        class="text-[11px] text-ext-muted text-center mt-auto hover:text-ext-fg transition-colors"
      >
        ☕ Support MyPrompt
      </a>
    </div>

    <!-- Sign out confirm overlay -->
    <div
      v-if="showConfirm"
      class="absolute inset-0 bg-(--bg)/80 backdrop-blur-sm flex items-center justify-center"
    >
      <div class="bg-ext-surface border border-ext rounded-ext-sm mx-4 p-4 flex flex-col gap-3">
        <div>
          <p class="text-[13px] font-medium text-ext-fg">Sign out?</p>
          <p class="text-[11px] text-ext-muted mt-0.5">You'll need to sign in again to use MyPrompt.</p>
        </div>
        <div class="flex gap-2">
          <button
            @click="showConfirm = false"
            class="flex-1 bg-transparent border border-ext rounded-ext-sm py-2 text-[12px] text-ext-fg hover:bg-ext-hover transition-colors"
          >
            Cancel
          </button>
          <button
            @click="handleLogout"
            class="flex-1 bg-(--danger) border-none rounded-ext-sm py-2 text-[12px] font-medium text-white hover:opacity-90 transition-opacity"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { Save, FolderOpen, LogOut } from "@lucide/vue";
import { usePopupNavigation } from "../composables/usePopupNavigation";
import { currentUser, logout } from "../composables/useExtensionAuth";
import { getTextFromActiveTab } from "../composables/useContentScript";
import { getUserPlan } from "../composables/useExtensionFirestore";

defineProps<{
  hasCurrentText: boolean;
}>();

const { push, reset } = usePopupNavigation();
const showConfirm = ref(false);
const plan = ref<'free' | 'pro'>('free');

onMounted(async () => {
  const uid = currentUser.value?.uid;
  if (uid) plan.value = await getUserPlan(uid);
});

async function handleSave() {
  const result = await getTextFromActiveTab();
  if (!result?.hasText) return;
  push("FolderPickerView", { currentText: result.text });
}

function handleBrowse() {
  push("BrowseFoldersView");
}

async function handleLogout() {
  showConfirm.value = false;
  await logout();
  reset("LoginView");
}
</script>
