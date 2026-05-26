import { onMounted, type Ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useForkPrompt, forkQueryKey } from '@/composables/community/useForkPrompt'

interface UseDashboardForkHandlerOptions {
  selectedId: Ref<string | null>
}

export function useDashboardForkHandler({ selectedId }: UseDashboardForkHandlerOptions) {
  const route = useRoute()
  const router = useRouter()
  const { forkPublicPrompt } = useForkPrompt()

  async function consumePendingFork() {
    const raw = route.query[forkQueryKey]
    if (typeof raw !== 'string' || !raw.trim()) return

    const slug = raw.trim()

    const { [forkQueryKey]: _omitted, ...rest } = route.query
    void _omitted
    await router.replace({ path: route.path, query: rest })

    try {
      const newId = await forkPublicPrompt(slug)
      selectedId.value = newId
    } catch {
      // fork fallito: ignoriamo silenziosamente, l'utente vede comunque la dashboard
    }
  }

  onMounted(() => {
    void consumePendingFork()
  })
}
