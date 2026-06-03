# SEO — Implementazione (branch `feat/seo-globale`)

Documento di riferimento per il lavoro SEO sulla **web app** (`app.myprompt.app`).
Spiega *cosa* è stato fatto e *perché*, file per file, più la checklist di go-live.

---

## 1. Il problema di partenza

La web app è una **SPA Vue 3 puramente client-side** (niente SSR/prerender).
L'HTML servito ai crawler era di fatto vuoto:

```html
<body><div id="app"></div><script type="module" src="/src/main.ts"></script></body>
```

Conseguenze:

- **Google** renderizza il JS, ma in una seconda passata lenta e inaffidabile → indicizzazione parziale.
- **Bing, crawler social (WhatsApp/LinkedIn/X), crawler degli LLM** spesso non eseguono JS → vedono pagina vuota, zero anteprime, zero indicizzazione.
- Ogni pagina aveva lo **stesso `<title>`** e nessuna `meta description` → niente per cui posizionarsi.
- **Architettura URL invertita**: il contenuto pubblico (community/prompt) viveva sotto `/dashboard/community/...` e gli URL puliti (`/p/:slug`) *redirigevano dentro* `/dashboard` — che per Google ha l'aspetto di area privata.
- Nessun `robots.txt` né `sitemap.xml`.

Il contenuto realmente indicizzabile è un insieme di pagine pubbliche:
la **home community**, le **tag-page** e i **dettagli prompt**. Tutto il resto
(`/dashboard`, `/settings`, auth) è privato e va escluso.

---

## 2. La strategia scelta

**Firebase Hosting serve la SPA per tutto, tranne le rotte pubbliche SEO che
vengono riscritte a una Cloud Function di rendering on-demand.**

```
Hosting (CDN)
 ├─ /dashboard/**, /settings, /login ...        → index.html (SPA, invariato)
 └─ /, /community, /community/tag/**, /p/**, /sitemap.xml → function "ssr"
                                                  ├─ fetch da Firestore (firebase-admin)
                                                  ├─ HTML reale + meta + OpenGraph + JSON-LD
                                                  └─ Cache-Control con s-maxage + SWR
```

Perché on-demand e non build statica (SSG): il contenuto **cambia spesso**
(nuovi prompt pubblicati di continuo) → una build statica richiederebbe rebuild
ad ogni pubblicazione. Con la function + caching CDN, una pagina viene
renderizzata ~1 volta/ora ma un prompt nuovo è comunque online al primo hit.

Dominio: scelta già implicita nel codice (`functions/src/checkout.ts`,
landing). La web app sta su **`https://app.myprompt.app`** (sottodominio),
la landing marketing sulla radice `myprompt.app`. Il cross-linking
landing→`/community` mitiga la separazione di autorità del sottodominio.

---

## 3. Modifiche file per file

### Fase 1 — Raddrizzare gli URL

Obiettivo: rendere canonici gli URL puliti e relegare `/dashboard/*` all'app
autenticata. I `name` delle route sono stati **mantenuti invariati** (molti
componenti dipendono da `route.name`); sono cambiati solo i `path`.

| File | Modifica | Perché |
|---|---|---|
| `src/router/index.ts` | `/community`, `/community/tag/:tag`, `/p/:slug` diventano i path **canonici** (component `DashboardView`). I vecchi `/dashboard/community/**` diventano **redirect** ai puliti. Alias tag IT (`scrittura`→`writing`, ecc.) ritargettati ai canonici. | URL pubblici fuori da `/dashboard` (che sa di privato). I redirect preservano i link esistenti. |
| `src/composables/auth/useAuthRedirect.ts` | `LANDING_ROUTE`: `/dashboard/community` → `/community`. | Landing post-redirect e post-logout punta al nuovo canonico. |
| `src/composables/community/useCommunityRoutes.ts` | `isDashboardCommunityPath()` ora riconosce `/community`, `/community/tag/`, `/p/` (più back-compat `/dashboard/community`). Nome funzione invariato. | È il matcher che mette `DashboardView` in "modalità community"; deve riconoscere i nuovi path. Nome invariato per non toccare i 3 import. |
| `src/components/pages/dashboard/editor/PromptEditorPublishMenu.vue` | `:href` del link "Open community page" → `/p/${publishedSlug}`. | Link hardcoded all'URL vecchio. |
| `src/components/pages/dashboard/editor/PublishPromptModal.vue` | Testo "visible at /dashboard/community/p/…" → `/p/…`. | Copy mostrata all'utente, coerenza. |
| `e2e/community.spec.ts` | `goto('/community')`, selettore card `a[href*="/p/"]`, `goto('/p/professional-email')`. | Gli e2e usavano i path vecchi; le card ora linkano `/p/:slug`. |

> I `name` `dashboard-community`, `dashboard-community-tag`, `dashboard-community-prompt`
> sono stati mantenuti: `useCommunityRoutes` genera i link via `name` → producono
> automaticamente gli URL puliti, e nessun `route.name === '...'` nei componenti si rompe.

### Fase 2 — Infrastruttura statica

| File | Modifica | Perché |
|---|---|---|
| `shared/seo.ts` *(nuovo)* | `SITE_ORIGIN = 'https://app.myprompt.app'` + helper `canonicalUrl`, `promptUrl`, `tagUrl`, `COMMUNITY_URL`. | Single source of truth dei canonical/OG lato app. Cambiare dominio = 1 riga. |
| `functions/src/seo.ts` *(nuovo)* | **Copia sincronizzata** della costante e degli helper. | `functions/` ha `rootDir: src` e **non può importare** fuori da `functions/src`. Duplicazione di una stringa è il compromesso low-risk (commento di sync su entrambi i file). |
| `public/robots.txt` *(nuovo)* | `Allow: /`; `Disallow` su `/dashboard`, `/settings`, `/login`, `/register`, `/forgot-password`; `Sitemap:` assoluto. | Indica ai crawler cosa indicizzare (pubblico) e cosa no (app/auth), e dove trovare la mappa. |
| `firebase.json` | Aggiunto blocco `hosting`: `public: "dist"`, redirect `/`→`/community` (301), rewrite rotte SEO → function `ssr` (con `region: europe-west1`), catch-all `**`→`/index.html`, `Cache-Control` immutable su `/assets/**`. | Senza `hosting` non c'era deploy né rewrite. La forma `{ functionId, region }` è necessaria per le 2nd-gen function fuori da us-central1. |
| `firestore.indexes.json` | Aggiunto indice composito `publicPrompts`: `status (ASC)` + `tags (CONTAINS)`. | La query delle tag-page (`status == published` + `array-contains tag`) richiede un indice composito, altrimenti fallisce a runtime. |

### Fase 3 — Cloud Function `ssr`

| File | Modifica | Perché |
|---|---|---|
| `functions/src/ssr.ts` *(nuovo)* | Function `onRequest` (region `europe-west1`). Gestisce: `/p/:slug` (meta + OG/Twitter + JSON-LD `CreativeWork` + contenuto crawlable + 404 se non published), `/community` e `/community/tag/:tag` (meta + lista link ai prompt), `/sitemap.xml` (generata da Firestore). | Fa vedere ai crawler **HTML reale** invece del div vuoto. |
| `functions/src/index.ts` | `export { ssr } from './ssr'`. | Registra la function per il deploy. |

**Dettagli di design della function:**

- **Template HTML**: fetchato a runtime da `${SITE_ORIGIN}/index.html` (che
  Hosting serve come file statico via catch-all), cache in-memory 5 min +
  fallback minimale. Niente accoppiamento col build, template sempre in sync
  con l'app deployata. Nessun rischio di loop: si fetcha `/index.html`, non una
  rotta riscritta alla function.
- **Iniezione**: rimuove il `<title>` di default, inserisce gli head tag prima
  di `</head>`, sostituisce `<div id="app"></div>` col contenuto crawlable
  (Vue lo idrata sopra al mount). Tutto l'input da Firestore è **HTML-escaped**.
- **Dati**: legge **solo Firestore** `publicPrompts` (status `published`). I seed
  non sono gestiti dalla function: per indicizzarli si esegue lo script di seed
  contro prod così diventano doc reali (vedi checklist).
- **Caching**: `Cache-Control: public, max-age=0, s-maxage=3600, stale-while-revalidate=86400`.
  La CDN di Hosting cacha la risposta → la function viene invocata ~1 volta/ora
  per pagina, non ad ogni crawl. In caso di errore serve il guscio SPA (no crash utente).

### Fase 4 — Meta lato client (`@unhead/vue`)

Valore SEO basso (i crawler usano già l'HTML della function), valore UX +
manutenzione: title della tab corretto durante la navigazione SPA e **fonte
meta unica**. Versione *light* (no JSON-LD client ridondante).

| File | Modifica | Perché |
|---|---|---|
| `package.json` | Dipendenza `@unhead/vue` (v3). | Gestione `<head>` reattiva in Vue 3. |
| `src/main.ts` | `createHead()` registrato nell'app. | Attiva unhead globalmente. |
| `src/composables/seo/useSeoHead.ts` *(nuovo)* | Helper reattivo: title (`… — MyPrompt`), description, canonical, OG/Twitter. Riusa `shared/seo.ts`. | DRY: stesse stringhe meta lato client. Revertito all'unmount da unhead. |
| `src/components/pages/community/prompt/CommunityPromptDetailContent.vue` | `useSeoHead` con titolo/description/canonical del prompt. | Meta unici per ogni prompt durante la navigazione SPA. |
| `src/components/pages/community/layout/CommunityMainContent.vue` | `useSeoHead` per community/tag (titolo = label categoria o "Community"). | Meta unici per lista e tag-page. |

### Fase 5 — Semantica `<h1>` (light)

| File | Modifica | Perché |
|---|---|---|
| `src/components/pages/community/layout/CommunityMainContent.vue` | Aggiunto `<h1>` (label categoria) + descrizione nelle **tag-page** (solo categoria, non ricerca). | Showcase e dettaglio avevano già 1 `<h1>`; le tag-page no. Un solo `<h1>` semantico per pagina aiuta il ranking del DOM idratato. |

> JSON-LD lato client **volutamente omesso**: ridondante con quello già iniettato
> dalla function `ssr`.

---

## 4. Verifiche eseguite

- `vue-tsc --build` → **0 errori**.
- `npm run test:run` (Vitest) → **101/101 verdi**.
- `cd functions && npm run build` (tsc) → compila pulito.
- `npm run build-only` → build OK; `dist/index.html` mantiene `<div id="app"></div>`
  e `<title>MyPrompt</title>` (target d'iniezione della function validati).
- `graphify update .` → grafo aggiornato.

> e2e Playwright **non eseguiti** (richiedono emulatori avviati). Gli spec sono
> stati aggiornati ai nuovi URL: lanciarli con `npm run emulators` + `npm run test:e2e`.

---

## 5. Checklist di go-live (azioni non-codice)

1. **Dipendenze functions**: assicurarsi che `npm install` in `functions/` giri in
   CI/deploy (i `node_modules` mancavano).
2. **Seed in produzione**: `npm run seed:community` contro prod → i seed diventano
   doc reali in `publicPrompts` (la function legge solo Firestore).
3. **Deploy**: `firebase deploy --only hosting,functions,firestore:indexes`
   (la function `ssr` deve esistere prima — ✅ creata).
4. **Route `/privacy` e `/terms`**: linkate dalla landing ma assenti nel router →
   crearle prima del go-live (utili anche per E-E-A-T).
5. **Google Search Console**: verifica dominio, submit `sitemap.xml`, richiedi
   indicizzazione, monitora la copertura.
6. **Verifica social/crawler**: testare un URL `/p/:slug` con curl + un debugger
   OpenGraph per confermare meta e anteprima.

---

## 6. Possibili evoluzioni future

- **Full SSR** (`renderToString` di `vue/server-renderer`) al posto del livello
  "lite", se serve HTML completo riusando i componenti.
- **`og:image` dinamica** per prompt (Cloud Function che genera l'immagine card).
- **Dominio radice**: spostare i prompt pubblici su `myprompt.app/p/:slug` per
  concentrare l'autorità (oggi su sottodominio). Basta cambiare `SITE_ORIGIN`
  in `shared/seo.ts` + `functions/src/seo.ts` e la config Hosting.
- **`hreflang`** se in futuro si aggiunge contenuto multilingua (oggi `lang="en"`).
- **Allineare i `name` delle route** (rimuovere il prefisso `dashboard-` legacy
  dai nomi community) — refactor cosmetico, tocca diversi componenti.
```
