# MyPrompt — Monorepo

## Struttura del repo
Questo repo contiene **tre progetti distinti** con stack e build separati.
Leggi solo la sezione del progetto su cui stai lavorando.

| Progetto | Directory | Stack | Comando dev / build |
|---|---|---|---|
| **Web app** | `src/` (root) | Vue 3 · Firebase · VueFire · Tailwind | `npm run dev` |
| **Extension** | `extension/` | Vue 3 · Vite · Chrome APIs | `cd extension && node_modules/.bin/vite build` |
| **Landing page** | `landing/` | Vue 3 · Vite · Tailwind (no Firebase) | `cd landing && npm run dev` / `npm run build` |
| **Shared** | `shared/` | TypeScript puro | — (importato come alias `@shared`) |

> Regola pratica: se la task riguarda l'estensione, opera dentro `extension/`. Non usare `npm` dal root per buildarla.

---

## Web app (`src/`)

**Stack:** Vue 3 + TypeScript · Firebase / Firestore · VueFire (useCollection, useDocument) · Tailwind CSS

**Conventions:** `.claude/skills/conventions.md`

**Database schema:** `.claude/skills/db.md` — leggilo prima di scrivere query o composables che accedono a Firestore

**Dev locale = emulatori (NON produzione):** `npm run dev` gira in mode `development`, che carica `.env.development` (`VITE_USE_EMULATORS=true`, config demo) → `src/config/firebase.ts` si connette al **Firebase Local Emulator Suite**, non al progetto reale. Workflow:
1. terminale A: `npm run emulators` (Auth 9099 · Firestore 8080 · UI su 127.0.0.1:4000)
2. terminale B: `npm run dev`
Gli emulatori partono vuoti: crea utente/dati dalla Emulator UI. I build di produzione (`vite build`, mode `production`) **non** hanno il flag e usano il Firebase reale da `.env` (gitignored).

**Security rules:** `firestore.rules` (wiring in `firebase.json`). Sono la **fonte di verità** versionata, non più la Console. Ogni nuova collezione o nuovo campo deve avere la sua regola owner-scoped qui. Dopo averle modificate:
- testa: `npm run test:rules` (richiede Java/JRE — usa l'emulatore Firestore; test in `test/rules/`)
- deploya: `firebase deploy --only firestore:rules`
> Nota: Storage non è usato (niente upload). Se in futuro lo riattivi, ripristina `storage.rules` + il blocco `storage` in `firebase.json`.

**Architettura / dipendenze:** `graphify-out/GRAPH_REPORT.md` — leggilo prima di rispondere a domande su struttura e dipendenze

**Test:**
- Unit: `npm run test:run` (Vitest · `src/**/*.test.ts`)
- E2E: `npm run test:e2e` (Playwright · `e2e/*.spec.ts` · `e2e/extension/*.spec.ts`)
- Security rules: `npm run test:rules` (Vitest + emulatori · `test/rules/`)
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

## Landing page (`landing/`)

**Stack:** Vue 3 + TypeScript · Vite · Tailwind CSS. **Sito marketing statico, senza Firebase.**

**Entry:** `index.html` → `src/main.ts` → `src/App.vue`. Sezioni in `src/components/` (Hero, Features, Products, Pricing, Community, Footer, ecc.).

**Build:** `cd landing && npm run dev` (sviluppo) · `npm run build` → `landing/dist/`.

**Domini (architettura di produzione):**
- Landing (marketing) = dominio **radice** `https://myprompt.app`
- Web app = sottodominio `https://app.myprompt.app` (origin canonico per la SEO dei prompt pubblici — vedi `shared/seo.ts`, `SITE_ORIGIN`)
- La landing linka l'app (`/register`, `/community`, `/privacy`, `/terms`); le route `/privacy` e `/terms` vanno ancora create nell'app.

---

## Shared (`shared/`)

Tipi TypeScript e utilities condivise tra web app ed extension.
- `shared/types.ts` — interfacce Firestore (User, Folder, Prompt)
- `shared/utils/promptVariables.ts` — `extractVariables`, `fillPromptTemplate`, ecc.

Importato con alias `@shared` in entrambi i progetti.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
