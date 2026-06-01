<template>
  <UpgradePlanModal
    :open="isOpen"
    :reason="reason"
    @close="handleClose"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import UpgradePlanModal from '@/components/ui/UpgradePlanModal.vue'
import { useDashboardContext } from '@/composables/dashboard/useDashboardContext'

const { editor, folders } = useDashboardContext()

const reason = ref<'prompt' | 'folder'>('prompt')

const isOpen = computed(() => {
  if (editor.showUpgradeModal.value) {
    reason.value = 'prompt'
    return true
  }
  if (folders.showUpgradeModal.value) {
    reason.value = 'folder'
    return true
  }
  return false
})

function handleClose() {
  editor.showUpgradeModal.value = false
  folders.showUpgradeModal.value = false
}
</script>
