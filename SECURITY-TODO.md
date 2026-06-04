# Security TODO — azioni manuali rimaste

Audit di sicurezza completato il **2026-06-04**. Tutte le fix di **codice** sono già
applicate nel working tree e verificate (unit 105/105, rules 23/23, build functions,
vue-tsc, e2e dei flussi toccati). Restano alcune azioni che **non** possono stare nel
codice: deploy, riscrittura della git history, rotazione chiavi e attivazione finale
della CSP. Sono elencate qui sotto in ordine consigliato, ognuna con il **perché**.

---

## 0. Committare le modifiche

Le fix sono nel working tree ma non ancora committate (`extension/dist.pem` è già
`git rm --cached`, quindi staged come rimozione).

```bash
git checkout -b security/audit-2026-06
git add -A
git commit   # vedi sotto per i file
```

**Perché:** finché non committi, le fix vivono solo sul tuo disco. Usa un branch dedicato
così puoi revisionare il diff prima di portarlo su `main`.

---

## 1. Deploy — item 3 (contatori fork/copy lato server)

Esegui **in quest'ordine** per evitare finestre di rottura:

```bash
firebase deploy --only functions          # 1) include ssr + la nuova incrementPromptCounter
firebase deploy --only firestore:rules    # 2) chiude la scrittura client dei contatori
# 3) build + deploy hosting dell'app (il client ora chiama il callable)
```

**Perché l'ordine conta:**
- Se deployi le **rules prima della function**, il client vecchio (ancora online) non
  riesce più a scrivere i contatori → smettono di incrementare. Non è una rottura grave
  (l'incremento è best-effort, fork/copy continuano a funzionare), ma è inutile.
- Deployando **prima la function**, l'incremento server-side è già disponibile quando le
  rules bloccano la scrittura diretta.

**Perché serve:** prima un qualsiasi utente autenticato poteva impostare `forkCount`/
`copyCount` a un valore arbitrario (es. 999999) scrivendo direttamente sul documento. Ora
i contatori sono scrivibili **solo** dalla Cloud Function (Admin SDK), che fa `+1` atomico.

> ⚠️ In locale (`npm run dev`, emulatori) il callable fallisce silenziosamente: l'emulatore
> Functions non è configurato in `firebase.json`. È best-effort e non blocca fork/copy.

---

## 2. Rimuovere `extension/dist.pem` dalla history + rotazione chiave — item 2

La chiave privata di firma dell'estensione era committata (commit `46af846`). Ora è
`untracked`, ma **resta nella history di git**.

```bash
cp extension/dist.pem ~/backup-myprompt-key.pem    # BACKUP prima di tutto!
pip install git-filter-repo                         # non è installato
git filter-repo --path extension/dist.pem --invert-paths --force
git remote add origin git@github.com:AleAlle62/my-prompt.git   # filter-repo rimuove il remote
git push origin --force --all                       # COORDINA con eventuali collaboratori
git push origin --force --tags
```

**Perché:** rimuoverla solo dal tracking non basta — chiunque abbia accesso al repo può
recuperarla da un vecchio commit. `filter-repo` la cancella da **tutta** la history. Il
backup è obbligatorio perché è la chiave di firma e la riscrittura rimuove anche il file
locale.

**Rotazione chiave (valuta caso per caso):**
- **Chrome**: rigenerare la `.pem` **cambia l'ID dell'estensione** → di fatto diventa una
  nuova estensione (gli utenti devono reinstallare). Valuta se ne vale la pena o se il
  purge della history è sufficiente, dato che il repo è privato.
- **Firefox**: la firma effettiva è di Mozilla (AMO) e l'ID è `gecko.id` esplicito
  (`myprompt@myprompt.app`), quindi la `.pem` locale ha un peso minore.

**Perché è meno urgente del previsto:** il repo è **privato**, quindi l'esposizione è
limitata ai collaboratori; e l'upload sugli store è protetto dal tuo account, non dalla
`.pem`. Il rischio reale è la firma di `.crx` malevoli per il sideload con lo stesso ID.

---

## 3. Attivare la CSP (da Report-Only a enforce) — item 4

Ora in `firebase.json` la CSP è in modalità **Report-Only** (segnala le violazioni senza
bloccare nulla), su entrambi i target `app` e `landing`.

1. Dopo il deploy, apri **app** e **landing** in produzione con la console aperta.
2. Naviga login, community, fork/copy (app) e la landing con Google Analytics attivo.
3. Se **non** compaiono violazioni CSP in console, in `firebase.json` rinomina su entrambi
   i target:
   - `Content-Security-Policy-Report-Only` → `Content-Security-Policy`
4. Ri-deploya l'hosting.

**Perché in due fasi:** una CSP enforce sbagliata **rompe** funzionalità reali in
produzione (un endpoint Firebase mancante in `connect-src` blocca il login; un dominio
mancante blocca Google Analytics). Report-Only ti fa vedere cosa bloccherebbe **prima** di
attivarla davvero. Una volta in enforce, `script-src 'self'` è ciò che avrebbe neutralizzato
l'XSS dell'item 1 anche senza l'escaping.

---

## 4. (Opzionale) `minify` dell'estensione

Lasciato a `false` di proposito in `extension/vite.config.ts`.

**Perché non l'ho attivato:** il beneficio di sicurezza è ~nullo (la web API key Firebase
non è un segreto e il codice dell'estensione è ispezionabile per natura), mentre attivarlo
impone un costo operativo: **Firefox AMO** richiede l'upload del sorgente originale per gli
addon con codice minificato, e l'estensione è già pubblicata. Attivalo solo se hai un motivo
specifico.

---

## Riferimento — cosa è già fatto nel codice

| Item | Fix applicata |
|---|---|
| 1 — XSS SSR | `escapeHtml` su URL/attributi + `encodeURIComponent` in `seo.ts` + validazione slug + tags in `firestore.rules` |
| 4 — Header | `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` (enforce) + CSP Report-Only |
| 5-6 — Estensione | CSP di produzione nel manifest + check `sender.id` e validazione `msg.text` |
| 7 — Segreti | `.env.example` + `.env.example` estensione |
| 2 — dist.pem | `git rm --cached` (resta history → vedi §2) |
| 3 — Contatori | Cloud Function `incrementPromptCounter` + rule server-only + refactor client |
