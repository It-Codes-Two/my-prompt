import { httpsCallable } from 'firebase/functions'
import { functions } from '@/config/firebase'

type CounterKind = 'fork' | 'copy'

const callable = httpsCallable<{ slug: string; counter: CounterKind }, { ok: boolean }>(
  functions,
  'incrementPromptCounter',
)

// Best effort: i contatori non devono mai bloccare fork/copy se la chiamata fallisce
// (utente offline, function non deployata in locale, ecc.).
export async function incrementPromptCounter(slug: string, counter: CounterKind): Promise<void> {
  await callable({ slug, counter }).catch(() => {})
}
