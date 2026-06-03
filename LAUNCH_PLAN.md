# Piano di lancio — MyPrompt

## Stato attuale
- Firebase Hosting **non** configurato in `firebase.json`
- Dominio `myprompt.app` hardcoded ovunque ma non ancora acquistato/collegato
- Link Chrome Web Store con TODO placeholder in `src/components/pages/settings/SettingsIntegrationsPanel.vue:7`
- I tre progetti (web app, landing, extension) sono pronti per la build

---

## Step 1 — Configurare Firebase Hosting

Modifica `firebase.json` — aggiungere sezione hosting per due siti:

```json
"hosting": [
  {
    "target": "app",
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [{ "source": "**", "destination": "/index.html" }]
  },
  {
    "target": "landing",
    "public": "landing/dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [{ "source": "**", "destination": "/index.html" }]
  }
]
```

Modifica `.firebaserc` — aggiungere targets:
```json
"targets": {
  "my-prompt-265e8": {
    "hosting": {
      "app": ["my-prompt-app"],
      "landing": ["my-prompt-landing"]
    }
  }
}
```

> Prima di questo step: creare i due siti su **Firebase Console → Hosting → Add another site**
> con i nomi `my-prompt-app` e `my-prompt-landing`

---

## Step 2 — Build di produzione (tutti e tre i progetti)

```bash
# Web app
npm run build

# Landing page
cd landing && npm run build && cd ..

# Extension
cd extension && node_modules/.bin/vite build && cd ..
```

Output:
- `dist/` → web app
- `landing/dist/` → landing page
- `extension/dist/` + `extension/dist.crx` → extension

---

## Step 3 — Deploy su Firebase Hosting

```bash
firebase deploy --only hosting
```

---

## Step 4 — SEO (gestito dal collega)

Il collega si occupa della SEO sulla landing page post-deploy.

---

## Step 5 — Pubblicare l'estensione su Chrome Web Store

1. Andare su [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole)
2. "New Item" → caricare lo zip di `extension/dist/` (o `dist.crx`)
3. Compilare scheda: descrizione, screenshot, categoria, icone
4. Inviare per review (1-3 giorni lavorativi di attesa)
5. **Dopo approvazione**: copiare l'Extension ID dall'URL della pagina store

**Aggiornare il link TODO nel codice:**

File: `src/components/pages/settings/SettingsIntegrationsPanel.vue` riga 7
```
https://chromewebstore.google.com/detail/myprompt/TODO
→
https://chromewebstore.google.com/detail/myprompt/<EXTENSION_ID>
```

File: `landing/src/components/FooterSection.vue` riga 17
```
https://chromewebstore.google.com
→
https://chromewebstore.google.com/detail/myprompt/<EXTENSION_ID>
```

Poi rebuilddare e redeployare.

---

## Step 6 — Comprare il dominio e collegarlo a Firebase

1. Comprare `myprompt.app` (Namecheap, Google Domains, ecc.)
2. Firebase Console → Hosting → seleziona sito → "Add custom domain":
   - `myprompt.app` → sito landing
   - `app.myprompt.app` → sito web app
3. Aggiungere i record DNS forniti da Firebase nel pannello del registrar
4. SSL viene provisioned automaticamente (Let's Encrypt, ~24h)

---

## Step 7 — Verifica link per prod

| Posizione | URL | Check |
|---|---|---|
| `SettingsIntegrationsPanel.vue:7` | Chrome Web Store (TODO) | aggiornare dopo publish |
| `landing/FooterSection.vue:17` | Chrome Web Store (generico) | aggiornare dopo publish |
| `landing/FooterSection.vue:12` | `https://app.myprompt.app/community` | verificare live |
| `SettingsAccountPanel.vue:23` | `mailto:support@myprompt.app` | verificare che l'email esista |
| Landing CTA | `https://app.myprompt.app/register` | verificare live |

---

## Checklist finale

- [ ] `myprompt.app` carica la landing page
- [ ] `app.myprompt.app` carica la web app (login/register funzionanti)
- [ ] Link "Extension" nella landing apre la pagina Chrome Web Store corretta
- [ ] Link "Community", "Privacy", "Terms" funzionano nell'app
- [ ] `support@myprompt.app` è una email reale e riceve messaggi
- [ ] L'estensione installata da Chrome Store funziona su ChatGPT, Claude, Gemini, Perplexity
- [ ] Privacy policy e cookie policy visibili e linkate correttamente

---

## Ordine di esecuzione

1. Creare i due siti su Firebase Console (prerequisito Step 1)
2. Configurare `firebase.json` e `.firebaserc` (Step 1)
3. Build tutti e tre i progetti (Step 2)
4. Deploy Firebase Hosting (Step 3)
5. Pubblicare estensione Chrome (Step 5) ← inizia subito, review richiede giorni
6. Comprare dominio e configurare DNS (Step 6) ← in parallelo
7. SEO col collega (Step 4) ← dopo deploy
8. Aggiornare link TODO estensione dopo approvazione → rebuild → redeploy (Step 7)
