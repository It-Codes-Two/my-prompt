# Sicurezza — passaggi da completare

Questo documento elenca le azioni di sicurezza rimaste, da eseguire **a mano** perché
richiedono accessi ad account esterni (store estensioni, GitHub, Firebase/Google Cloud Console).
Ogni sezione spiega **perché**, i **passi** esatti e come **verificare**.

> Contesto: è stato fatto un audit di sicurezza. La parte lato codice è già stata risolta
> (vedi “Cosa è già stato fatto” in fondo). Restano le azioni operative qui sotto.

---

## ✅ Già risolto e verificato
- **Regole Firestore deployate e attive in produzione** (`myprompt-953b7`): i dati privati
  (`users`/`folders`/`prompts`) sono chiusi, i `publicPrompts` pubblicati restano leggibili.
  Non serve rifare nulla qui.

---

## 🔴 1. Ruotare la chiave di firma dell'estensione

**Perché:** la chiave privata `extension/dist.pem` era stata committata su git (e quindi
finita sul remote condiviso e in eventuali cloni). È da considerare **compromessa**: con quella
chiave qualcuno potrebbe firmare un aggiornamento malevolo con l'identità dell'estensione.
La chiave è già stata rimossa dal repo e dalla history, ma **va comunque rigenerata**.

**Passi:**
1. Genera una nuova chiave privata (NON committarla — è già in `.gitignore` come `*.pem`):
   ```bash
   cd extension
   openssl genpkey -algorithm RSA -pkcs8 -out dist.pem
   ```
2. **Conservala in un posto sicuro** (password manager / secret manager del team), non su git
   e non in chat/email.
3. Ricostruisci/ripacchetta l'estensione con la nuova chiave:
   - **Chrome (CRX self-hosted):** `chrome://extensions` → attiva “Modalità sviluppatore” →
     “Pacchettizza estensione” → cartella dell'estensione + la nuova `dist.pem`.
     ⚠️ Cambiando chiave **cambia anche l'ID dell'estensione**: aggiorna eventuali
     `update_url`/riferimenti all'ID.
   - **Chrome Web Store / Firefox AMO:** la firma di pubblicazione è gestita dallo store,
     ma rigenera comunque la chiave locale e **elimina la vecchia `dist.pem`/`dist.crx`**
     da ogni macchina/backup.
4. Elimina ovunque i vecchi file `dist.pem` / `dist.crx` (anche da backup personali).

**Verifica:** `git ls-files | grep -E '\.(pem|crx)$'` non deve restituire nulla (già così).

---

## 🔴 2. Revocare il Personal Access Token (PAT) GitHub esposto

**Perché:** nell'URL del remote git era salvato in chiaro un PAT GitHub (inizia con `ghp_…`).
Un token in chiaro è una credenziale viva: va revocato e non va più messo nell'URL.

**Passi:**
1. Vai su <https://github.com/settings/tokens> → trova il token che inizia con `ghp_…` →
   **Revoke / Delete**.
2. Togli il token dall'URL del remote su ogni macchina che ha clonato il repo:
   ```bash
   git remote set-url origin https://github.com/AleAlle62/my-prompt.git
   ```
3. Riautèntica git senza token in chiaro, scegli uno:
   - **GitHub CLI:** `gh auth login`
   - **Credential manager:** `git config --global credential.helper manager` (o `store`/`cache`)
   - **SSH:** crea una chiave SSH e usa l'URL `git@github.com:AleAlle62/my-prompt.git`
4. Se serve un nuovo token per automazioni, creane uno **fine-grained** con i soli permessi
   necessari e scadenza breve.

**Verifica:** `git remote -v` non deve contenere `ghp_…`; un `git fetch` deve funzionare
con la nuova autenticazione.

---

## 🟠 3. Firebase App Check + restrizioni sull'API key

**Perché:** la API key Firebase è pubblica per natura (sta nel bundle). Senza protezioni,
qualcuno può usarla per colpire direttamente le API del progetto (abuso di quota, costi,
brute-force su Auth). App Check e le restrizioni della key sono la vera difesa.

### 3a. App Check
1. Firebase Console → **App Check** → registra l'app **Web** con provider **reCAPTCHA v3**
   (o reCAPTCHA Enterprise). Ottieni la **site key**.
2. Aggiungi l'inizializzazione nel codice (`src/config/firebase.ts`), dopo `initializeApp`:
   ```ts
   import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check'
   initializeAppCheck(firebaseApp, {
     provider: new ReCaptchaV3Provider('LA_TUA_SITE_KEY'),
     isTokenAutoRefreshEnabled: true,
   })
   ```
   > Questo è un piccolo intervento sul codice: se preferisci lo fa lo sviluppo.
3. In Console tieni App Check in **monitor** per qualche giorno, poi passa a **enforce**
   su Firestore (e Auth se disponibile).

### 3b. Restrizioni API key
1. Google Cloud Console → **API e servizi → Credenziali** → apri la *Browser key*.
2. **Restrizioni applicazione → Referrer HTTP** → aggiungi i domini di produzione
   (es. `https://tuodominio.app/*`).
3. **Restrizioni API** → limita alle sole API effettivamente usate (Firestore, Identity Toolkit, ecc.).

**Verifica:** dopo l'enforce, una richiesta senza token App Check valido deve essere rifiutata;
l'app legittima sul dominio autorizzato deve continuare a funzionare.

---

## 🟡 4. Mergiare la PR di sicurezza

**Cosa:** PR **#1** — <https://github.com/AleAlle62/my-prompt/pull/1> (branch
`test/security-check` → `develop`). Contiene regole Firestore + test + isolamento emulatori
in locale + rimozione dello Storage inutilizzato.

**Passi:** rivedi la PR, verifica che i test passino, poi merge. Successivamente promuovi
`develop → main` secondo il vostro flusso abituale.

---

## 🟡 5. (Opzionale) Chiave API del provider AI in chiaro

In `users/{uid}` viene salvata `aiProvider.apiKey` in chiaro. Con le regole attuali è
leggibile **solo dal proprietario**, quindi non è esposta ad altri utenti. È intrinseco
alle chiamate AI lato client. Da valutare solo se si vuole alzare ulteriormente il livello
(es. proxy server-side che tiene la chiave fuori dal client).

---

## Riferimenti utili
- Backup completo della history pre-rewrite (in caso servisse ripristinare):
  `../my-prompt-backup-<timestamp>.bundle` (fuori dal repo).
- Workflow dev locale con emulatori e regole: vedi `CLAUDE.md` (sezione Web app).
- Come riverificare le regole live: probe di sola lettura col client SDK non autenticato
  (read su `users`/`prompts` deve dare *permission-denied*, query `publicPrompts` con
  `status == 'published'` deve essere consentita).

## Checklist
- [ ] 1. Chiave di firma estensione rigenerata e vecchia rimossa ovunque
- [ ] 2. PAT GitHub revocato + remote URL ripulito + nuova auth
- [ ] 3a. App Check registrato, inizializzato nel codice, in enforce
- [ ] 3b. Restrizioni HTTP referrer + restrizioni API sulla key
- [ ] 4. PR #1 mergiata (e `develop → main`)
- [ ] 5. (Opzionale) Valutata la chiave AI in chiaro
