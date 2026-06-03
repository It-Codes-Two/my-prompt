<template>
  <LegalLayout title="Privacy Policy" :last-updated="LAST_UPDATED">
    <!-- TODO: sostituire i placeholder con il testo legale definitivo. -->

    <p>
      <!-- TODO: introduzione — chi è il titolare del trattamento, ambito di questa policy. -->
      Placeholder: questa Privacy Policy descrive come MyPrompt raccoglie e tratta
      i dati personali degli utenti.
    </p>

    <h2>Dati che raccogliamo</h2>
    <p><!-- TODO: account (email, nome), contenuti (prompt, cartelle), dati tecnici. --></p>
    <ul>
      <li>Dati dell'account (es. email, nome) forniti in fase di registrazione.</li>
      <li>Contenuti creati nell'app (prompt, cartelle).</li>
      <li><!-- TODO: altri dati eventualmente trattati --></li>
    </ul>

    <h2>Come usiamo i dati</h2>
    <p><!-- TODO: finalità del trattamento e base giuridica. --></p>

    <h2>Conservazione e sicurezza</h2>
    <p><!-- TODO: tempi di conservazione, misure di sicurezza, fornitori (Firebase/Google). --></p>

    <h2>I tuoi diritti</h2>
    <p><!-- TODO: accesso, rettifica, cancellazione, portabilità, opposizione (GDPR). --></p>

    <h2 id="cookie">Cookie</h2>
    <p>
      MyPrompt utilizza esclusivamente <strong>cookie strettamente necessari</strong>
      al funzionamento del servizio. Non utilizziamo cookie di profilazione o di
      analytics.
    </p>
    <ul>
      <li>
        <strong>Cookie di sessione (Firebase Authentication)</strong>: necessari per
        mantenere l'utente autenticato. Senza di essi il login non funziona.
      </li>
      <li><!-- TODO: eventuali altri cookie tecnici (preferenze tema in localStorage, ecc.) --></li>
    </ul>
    <p>
      Trattandosi di cookie tecnici strettamente necessari, non è richiesto il
      consenso preventivo dell'utente.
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

// TODO: aggiornare quando il testo legale viene finalizzato.
const LAST_UPDATED = '3 giugno 2026'

useSeoHead({
  title: 'Privacy Policy',
  description:
    'Come MyPrompt raccoglie, utilizza e protegge i dati personali degli utenti, inclusa la cookie policy.',
  canonicalPath: '/privacy',
})
</script>
