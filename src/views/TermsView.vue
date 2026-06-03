<template>
  <LegalLayout title="Terms of Service" :last-updated="LAST_UPDATED">
    <!-- TODO: sostituire i placeholder con il testo legale definitivo. -->

    <p>
      <!-- TODO: premessa — accettazione dei termini usando il servizio. -->
      Placeholder: utilizzando MyPrompt accetti i presenti Termini di Servizio.
    </p>

    <h2>Il servizio</h2>
    <p><!-- TODO: descrizione del servizio offerto. --></p>

    <h2>Account</h2>
    <p><!-- TODO: requisiti di registrazione, responsabilità sulle credenziali. --></p>

    <h2>Uso accettabile</h2>
    <p><!-- TODO: comportamenti vietati, contenuti vietati, community. --></p>

    <h2>Contenuti degli utenti</h2>
    <p><!-- TODO: proprietà dei prompt, licenza per i prompt pubblici/community. --></p>

    <h2>Limitazione di responsabilità</h2>
    <p><!-- TODO: servizio fornito "as is", esclusioni di garanzia. --></p>

    <h2>Modifiche ai termini</h2>
    <p><!-- TODO: come comunichiamo gli aggiornamenti. --></p>

    <h2>Contatti</h2>
    <p>
      Per domande sui presenti termini:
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
  title: 'Terms of Service',
  description: 'I termini e le condizioni di utilizzo del servizio MyPrompt.',
  canonicalPath: '/terms',
})
</script>
