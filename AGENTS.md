# MyPrompt — Monorepo

## Repo structure
This repo contains **two distinct projects** with separate stacks and builds.
Read only the section for the project you're working on.

| Project | Directory | Stack | Dev / build command |
|---|---|---|---|
| **Web app** | `src/` (root) | Vue 3 · Firebase · VueFire · Tailwind | `npm run dev` |
| **Extension** | `extension/` | Vue 3 · Vite · Chrome APIs | `cd extension && node_modules/.bin/vite build` |
| **Shared** | `shared/` | Plain TypeScript | — (imported via the `@shared` alias) |

> Rule of thumb: if the task is about the extension, work inside `extension/`. Don't build it with `npm` from the root.

---

## Web app (`src/`)

**Stack:** Vue 3 + TypeScript · Firebase / Firestore · VueFire (useCollection, useDocument) · Tailwind CSS

**Conventions:** `.claude/skills/conventions.md`

**Database schema:** `.claude/skills/db.md` — read it before writing queries or composables that access Firestore

**Local dev = emulators (NOT production):** `npm run dev` runs in `development` mode, which loads `.env.development` (`VITE_USE_EMULATORS=true`, demo config) → `src/config/firebase.ts` connects to the **Firebase Local Emulator Suite**, not the real project. Workflow:
1. terminal A: `npm run emulators` (Auth 9099 · Firestore 8080 · UI at 127.0.0.1:4000)
2. terminal B: `npm run dev`
Emulators start empty: create a user/data from the Emulator UI. Production builds (`vite build`, `production` mode) do **not** have the flag and use the real Firebase project from `.env` (gitignored).

**Security rules:** `firestore.rules` (wired in `firebase.json`). They are the versioned **source of truth**, not the Console anymore. Every new collection or field needs its own owner-scoped rule here. After changing them:
- test: `npm run test:rules` (requires Java/JRE — uses the Firestore emulator; tests in `test/rules/`)
- deploy: `firebase deploy --only firestore:rules`
> Note: Storage is not used (no uploads). If you re-enable it in the future, restore `storage.rules` and the `storage` block in `firebase.json`.

**Test:**
- Unit: `npm run test:run` (Vitest · `src/**/*.test.ts`)
- Security rules: `npm run test:rules` (Vitest + emulators · `test/rules/`)
- Everything: `npm run test:all`
- After every code change, run `npm run test:all` and fix any failures before considering the task done
- No e2e suite for now (removed — Playwright e2e were flaky in this environment); add one back if needed

---

## Extension (`extension/`)

**Stack:** Vue 3 · TypeScript · Firebase · Vite · `vite-plugin-web-extension`

**Entry points:**
- Popup: `src/popup/` — Vue UI mounted on `popup.html`
- Content script: `src/content/index.ts` + `src/content/triggerButton.ts`
- Background: `src/background/index.ts`
- Platform handlers: `src/content/platforms/` — one each for ChatGPT, Claude, Gemini, Perplexity

**Build:** `cd extension && node_modules/.bin/vite build`
*(don't use `pnpm build` directly — see the note in `extension/package.json`)*

**Reload after build:** `chrome://extensions` → reload → hard-refresh the AI tab

---

## Shared (`shared/`)

TypeScript types and utilities shared between the web app and the extension.
- `shared/types.ts` — Firestore interfaces (User, Folder, Prompt)
- `shared/utils/promptVariables.ts` — `extractVariables`, `fillPromptTemplate`, etc.

Imported via the `@shared` alias in both projects.

---

## Contesto privato (fuori dal repo)

Questo repo è pubblico: lo stato del progetto e le note che non riguardano il codice
non stanno qui. Prima di riprendere il lavoro leggere:

- `~/.dsh/memory/project-my-prompt-opensource.md` — stato del passaggio a open source,
  organizzazione GitHub, cosa resta aperto (l'add-on Firefox su AMO)
- `~/.dsh/memory/feedback-no-co-authored-by.md` — vale anche qui: niente trailer
  `Co-Authored-By` nei commit

`.claude/skills/` è una cartella di documenti di riferimento del progetto
(`conventions.md`, `db.md`): i file restano dove sono, si leggono quando servono.
