# MyPrompt — Monorepo

## Struttura del repo
Questo repo contiene **tre progetti distinti** con stack e build separati.
Leggi solo la sezione del progetto su cui stai lavorando.

| Progetto | Directory | Stack | Comando dev / build |
|---|---|---|---|
| **Web app** | `src/` (root) | Vue 3 · Firebase · VueFire · Tailwind | `npm run dev` |
| **Extension** | `extension/` | Vue 3 · Vite · Chrome APIs | `cd extension && node_modules/.bin/vite build` |
| **Landing page** | `landing/` *(non ancora creata)* | TBD | TBD |
| **Shared** | `shared/` | TypeScript puro | — (importato come alias `@shared`) |

> Regola pratica: se la task riguarda l'estensione, opera dentro `extension/`. Non usare `npm` dal root per buildarla.

---

## Web app (`src/`)

**Stack:** Vue 3 + TypeScript · Firebase / Firestore · VueFire (useCollection, useDocument) · Tailwind CSS

**Conventions:** `.claude/skills/conventions.md`

**Database schema:** `.claude/skills/db.md` — leggilo prima di scrivere query o composables che accedono a Firestore

**Architettura / dipendenze:** `graphify-out/GRAPH_REPORT.md` — leggilo prima di rispondere a domande su struttura e dipendenze

**Test:**
- Unit: `npm run test:run` (Vitest · `src/**/*.test.ts`)
- E2E: `npm run test:e2e` (Playwright · `e2e/*.spec.ts` · `e2e/extension/*.spec.ts`)
- Tutto: `npm run test:all`
- Dopo ogni modifica al codice, esegui `npm run test:all` e correggi eventuali fallimenti prima di considerare il task completo

---

## Extension (`extension/`)

**Stack:** Vue 3 · TypeScript · Firebase · Vite · `vite-plugin-web-extension`

**Entry points:**
- Popup: `src/popup/` — UI Vue montata su `popup.html`
- Content script: `src/content/index.ts` + `src/content/triggerButton.ts`
- Background: `src/background/index.ts`
- Platform handlers: `src/content/platforms/` — uno per ChatGPT, Claude, Gemini, Perplexity

**Build:** `cd extension && node_modules/.bin/vite build`
*(non usare `pnpm build` direttamente — vedi nota in `extension/package.json`)*

**Ricarica dopo build:** `chrome://extensions` → ricarica → hard-refresh sulla tab AI

**Test e2e:** `npm run test:e2e:extension` (dalla root — usa `e2e/extension/`)

---

## Shared (`shared/`)

Tipi TypeScript e utilities condivise tra web app ed extension.
- `shared/types.ts` — interfacce Firestore (User, Folder, Prompt)
- `shared/utils/promptVariables.ts` — `extractVariables`, `fillPromptTemplate`, ecc.

Importato con alias `@shared` in entrambi i progetti.
