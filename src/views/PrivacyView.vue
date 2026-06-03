<template>
  <LegalLayout title="Privacy Policy" :last-updated="LAST_UPDATED">
    <p>
      La presente Privacy Policy descrive come MyPrompt (di seguito "il Servizio")
      raccoglie, utilizza e protegge i dati personali degli utenti, in conformità al
      Regolamento (UE) 2016/679 ("GDPR") e alla normativa italiana applicabile.
    </p>

    <h2>Titolari del trattamento</h2>
    <p>
      Il Servizio è gestito in qualità di <strong>contitolari del trattamento</strong>
      da <strong>Alessio Allegrini</strong> e <strong>Tommaso Musetti</strong>, persone
      fisiche operanti in Italia. Per qualsiasi richiesta relativa ai tuoi dati puoi
      contattarci all'indirizzo
      <a href="mailto:support@myprompt.dev">support@myprompt.dev</a>.
    </p>

    <h2>Dati che raccogliamo</h2>
    <ul>
      <li>
        <strong>Dati dell'account</strong>: indirizzo email e nome, forniti in fase di
        registrazione e autenticazione.
      </li>
      <li>
        <strong>Contenuti creati nell'app</strong>: prompt, cartelle e relative
        impostazioni che scegli di salvare.
      </li>
      <li>
        <strong>Dati tecnici e di utilizzo</strong>: dati raccolti automaticamente dalla
        nostra infrastruttura (Google Firebase) per il funzionamento e la sicurezza del
        Servizio, quali indirizzo IP, identificativi di sessione e log di accesso.
      </li>
    </ul>

    <h2>Come usiamo i dati e base giuridica</h2>
    <p>Trattiamo i tuoi dati personali per le seguenti finalità:</p>
    <ul>
      <li>
        <strong>Erogazione del Servizio</strong> (creazione account, autenticazione,
        salvataggio e sincronizzazione dei tuoi contenuti). Base giuridica:
        esecuzione del contratto — art. 6, par. 1, lett. b) GDPR.
      </li>
      <li>
        <strong>Sicurezza e prevenzione degli abusi</strong> (monitoraggio tecnico,
        protezione da accessi non autorizzati). Base giuridica: legittimo interesse —
        art. 6, par. 1, lett. f) GDPR.
      </li>
      <li>
        <strong>Adempimenti di legge</strong>, ove applicabili. Base giuridica:
        obbligo legale — art. 6, par. 1, lett. c) GDPR.
      </li>
    </ul>
    <p>Non utilizziamo i tuoi dati per profilazione o pubblicità.</p>

    <h2>Fornitori e trasferimenti dei dati</h2>
    <p>
      Per erogare il Servizio ci avvaliamo di <strong>Google Firebase</strong>
      (Authentication, Cloud Firestore, Hosting e Cloud Functions), fornito da Google,
      che agisce come responsabile del trattamento. I dati sono ospitati sulla loro
      infrastruttura cloud e potrebbero essere trasferiti al di fuori dello Spazio
      Economico Europeo; tali trasferimenti sono regolati dalle Clausole Contrattuali
      Standard approvate dalla Commissione Europea. Non vendiamo né cediamo i tuoi dati
      personali a terzi.
    </p>

    <h2>Conservazione e sicurezza</h2>
    <p>
      Conserviamo i tuoi dati per tutta la durata del tuo account. Alla cancellazione
      dell'account, i dati personali associati vengono eliminati, fatti salvi i
      contenuti resi pubblici (vedi sezione "Contenuti pubblici") e gli eventuali
      obblighi di conservazione previsti dalla legge. Adottiamo misure tecniche e
      organizzative adeguate per proteggere i dati da accessi non autorizzati, perdita o
      distruzione.
    </p>

    <h2>I tuoi diritti</h2>
    <p>
      In qualità di interessato hai il diritto di accedere ai tuoi dati, rettificarli,
      cancellarli, limitarne o opporti al trattamento, nonché alla portabilità dei dati,
      ai sensi degli artt. 15-22 GDPR. Puoi esercitare questi diritti scrivendo a
      <a href="mailto:support@myprompt.dev">support@myprompt.dev</a>. Hai inoltre il
      diritto di proporre reclamo all'Autorità Garante per la protezione dei dati
      personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>).
    </p>

    <h2>Contenuti pubblici</h2>
    <p>
      Quando scegli di pubblicare un prompt nella sezione community, questo diventa
      <strong>visibile e accessibile a chiunque</strong>. Ti invitiamo a
      <strong>non inserire dati personali, riservati o sensibili</strong> nei prompt che
      rendi pubblici: tali contenuti sono resi pubblici per tua libera scelta e possono
      essere consultati, copiati e riutilizzati da altri utenti (vedi i Termini di
      Servizio).
    </p>

    <h2 id="cookie">Cookie</h2>
    <p>
      MyPrompt utilizza esclusivamente <strong>cookie e tecnologie di archiviazione
      strettamente necessari</strong> al funzionamento del Servizio. Non utilizziamo
      cookie di profilazione o di analytics, né strumenti di tracciamento di terze parti.
    </p>
    <ul>
      <li>
        <strong>Sessione di autenticazione (Firebase Authentication)</strong>: necessaria
        per mantenerti autenticato. Senza di essa il login non funziona.
      </li>
      <li>
        <strong>Preferenze locali</strong>: archiviazione nel browser (localStorage) di
        impostazioni quali il tema dell'interfaccia e la conferma di presa visione di
        questa informativa cookie.
      </li>
    </ul>
    <p>
      Trattandosi di strumenti tecnici strettamente necessari, non è richiesto il
      consenso preventivo dell'utente.
    </p>

    <h2>Modifiche a questa informativa</h2>
    <p>
      Potremo aggiornare la presente Privacy Policy nel tempo. La data in cima alla
      pagina indica l'ultimo aggiornamento; le modifiche sostanziali saranno comunicate
      tramite il Servizio.
    </p>

    <h2>Contatti</h2>
    <p>
      Per qualsiasi richiesta relativa al trattamento dei dati:
      <a href="mailto:support@myprompt.dev">support@myprompt.dev</a>.
    </p>
  </LegalLayout>
</template>

<script setup lang="ts">
import LegalLayout from '@/components/pages/LegalLayout.vue'
import { useSeoHead } from '@/composables/seo/useSeoHead'

const LAST_UPDATED = '3 giugno 2026'

useSeoHead({
  title: 'Privacy Policy',
  description:
    'Come MyPrompt raccoglie, utilizza e protegge i dati personali degli utenti, inclusa la cookie policy.',
  canonicalPath: '/privacy',
})
</script>
