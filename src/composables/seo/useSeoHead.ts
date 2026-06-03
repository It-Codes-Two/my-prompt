import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { useHead } from '@unhead/vue'
import { canonicalUrl } from '../../../shared/seo'

interface SeoInput {
  /** Titolo base (senza suffisso brand). */
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  /** Path applicativo (es. `/p/foo`) o URL assoluto già canonico. */
  canonicalPath: MaybeRefOrGetter<string>
}

/**
 * Imposta title/description/canonical/OpenGraph/Twitter per la view corrente,
 * reattivo e rivertito automaticamente all'unmount (unhead).
 *
 * Nota: i crawler ricevono già questi meta server-side dalla function `ssr`.
 * Questo serve per la navigazione SPA (title della tab) e come fonte unica.
 */
export function useSeoHead(input: SeoInput) {
  const title = computed(() => `${toValue(input.title)} — MyPrompt`)
  const description = computed(() => toValue(input.description))
  const url = computed(() => {
    const path = toValue(input.canonicalPath)
    return path.startsWith('http') ? path : canonicalUrl(path)
  })

  useHead({
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'MyPrompt' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ],
    link: [{ rel: 'canonical', href: url }],
  })
}
