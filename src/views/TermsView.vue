<template>
  <LegalLayout title="Terms of Service" :last-updated="LAST_UPDATED">
    <p>
      Utilizzando MyPrompt (di seguito "il Servizio") accetti i presenti Termini di
      Servizio. Se non li accetti, ti preghiamo di non utilizzare il Servizio.
    </p>

    <h2>Il servizio</h2>
    <p>
      MyPrompt è uno strumento che consente di salvare, organizzare e riutilizzare prompt
      per piattaforme di intelligenza artificiale, inclusa la possibilità di condividere
      prompt pubblicamente nella sezione community. Il Servizio è gestito da
      <strong>Alessio Allegrini</strong> e <strong>Tommaso Musetti</strong>, persone
      fisiche operanti in Italia. Il Servizio è attualmente offerto a titolo gratuito.
    </p>

    <h2>Account</h2>
    <p>
      Per utilizzare il Servizio devi registrare un account fornendo informazioni
      veritiere e aggiornate. Sei responsabile della riservatezza delle tue credenziali e
      di ogni attività svolta tramite il tuo account. Il Servizio non è destinato a minori
      di 14 anni.
    </p>

    <h2>Uso accettabile</h2>
    <p>Utilizzando il Servizio ti impegni a non:</p>
    <ul>
      <li>violare leggi applicabili o diritti di terzi;</li>
      <li>
        pubblicare contenuti illegali, offensivi, diffamatori, o che violino diritti di
        proprietà intellettuale altrui;
      </li>
      <li>
        tentare di compromettere la sicurezza, l'integrità o la disponibilità del
        Servizio (es. accessi non autorizzati, abusi automatizzati, sovraccarico);
      </li>
      <li>utilizzare il Servizio per inviare spam o contenuti ingannevoli.</li>
    </ul>
    <p>
      Ci riserviamo il diritto di sospendere o chiudere account che violino i presenti
      Termini.
    </p>

    <h2>Contenuti degli utenti</h2>
    <p>
      Mantieni la <strong>proprietà</strong> dei prompt e dei contenuti che crei. I
      contenuti che mantieni privati restano accessibili solo a te.
    </p>
    <p>
      Quando scegli di <strong>pubblicare un prompt nella community</strong>, riconosci e
      accetti che esso diventa pubblicamente accessibile e che concedi a MyPrompt e a tutti
      gli altri utenti una <strong>licenza mondiale, gratuita, non esclusiva, perpetua e
      irrevocabile</strong> di consultare, copiare, utilizzare, modificare e ridistribuire
      tale prompt nell'ambito del Servizio. Tale licenza <strong>rimane valida anche dopo
      l'eventuale rimozione del prompt o la cancellazione del tuo account</strong>, poiché
      altri utenti potrebbero averne già fatto copia. Sei l'unico responsabile dei
      contenuti che pubblichi e garantisci di averne i diritti necessari.
    </p>

    <h2>Disponibilità del servizio</h2>
    <p>
      Il Servizio è fornito "così com'è" ("as is") e "come disponibile", senza garanzie di
      alcun tipo. Non garantiamo che il Servizio sarà sempre disponibile, ininterrotto o
      privo di errori, e ci riserviamo il diritto di modificarlo o sospenderlo in qualsiasi
      momento.
    </p>

    <h2>Limitazione di responsabilità</h2>
    <p>
      Nei limiti massimi consentiti dalla legge, i gestori del Servizio non saranno
      responsabili per danni indiretti, incidentali o conseguenti derivanti dall'uso o
      dall'impossibilità di utilizzare il Servizio, inclusa l'eventuale perdita di dati o
      contenuti. Ti invitiamo a conservare copie autonome dei contenuti per te importanti.
    </p>

    <h2>Modifiche ai termini</h2>
    <p>
      Potremo aggiornare i presenti Termini nel tempo. La data in cima alla pagina indica
      l'ultimo aggiornamento; le modifiche sostanziali saranno comunicate tramite il
      Servizio. L'uso continuato del Servizio dopo la pubblicazione delle modifiche ne
      costituisce accettazione.
    </p>

    <h2>Legge applicabile</h2>
    <p>
      I presenti Termini sono regolati dalla legge italiana. Per le controversie con
      consumatori si applica il foro inderogabile previsto dalla normativa a tutela del
      consumatore.
    </p>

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

const LAST_UPDATED = '3 giugno 2026'

useSeoHead({
  title: 'Terms of Service',
  description: 'I termini e le condizioni di utilizzo del servizio MyPrompt.',
  canonicalPath: '/terms',
})
</script>
