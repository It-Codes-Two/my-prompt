<template>
  <div :class="currentViewName === 'VariablesView' ? 'w-[560px]' : 'w-[400px]'" class="border border-ext overflow-hidden bg-ext-bg min-h-70 flex flex-col">
    <div
      v-if="loading"
      class="flex items-center justify-center p-8 text-ext-muted text-[13px]"
    >
      Loading...
    </div>
    <component v-else :is="currentComponent" v-bind="currentProps" class="flex-1 flex flex-col" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";
import { usePopupNavigation } from "./composables/usePopupNavigation";
import { currentUser, authReady } from "./composables/useExtensionAuth";
import { getTextFromActiveTab } from "./composables/useContentScript";
import LoginView from "./views/LoginView.vue";
import HomeView from "./views/HomeView.vue";
import FolderPickerView from "./views/FolderPickerView.vue";
import BrowseFoldersView from "./views/BrowseFoldersView.vue";
import BrowsePromptsView from "./views/BrowsePromptsView.vue";
import VariablesView from "./views/VariablesView.vue";

const viewMap = {
  LoginView,
  HomeView,
  FolderPickerView,
  BrowseFoldersView,
  BrowsePromptsView,
  VariablesView,
} as const;

const { current, reset } = usePopupNavigation();
const loading = ref(true);

onMounted(async () => {
  if (!authReady.value) {
    await new Promise<void>((resolve) => {
      const stop = watch(
        authReady,
        (ready) => {
          if (ready) {
            stop();
            resolve();
          }
        },
        { immediate: true },
      );
    });
  }

  if (!currentUser.value) {
    reset("LoginView");
    loading.value = false;
    return;
  }

  const result = await getTextFromActiveTab();
  reset("HomeView", { hasCurrentText: result?.hasText ?? false });
  loading.value = false;
});

const currentComponent = computed(() => viewMap[current.value.name]);
const currentProps = computed(() => current.value.props ?? {});
const currentViewName = computed(() => current.value.name);
</script>
