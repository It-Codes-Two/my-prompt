<template>
  <LegalLayout title="Privacy Policy" :last-updated="LAST_UPDATED">
    <p>
      This Privacy Policy describes how MyPrompt (the "Service") collects, uses and
      protects users' personal data, in compliance with Regulation (EU) 2016/679 (the
      "GDPR") and applicable Italian law.
    </p>

    <h2>Data controllers</h2>
    <p>
      The Service is operated as <strong>joint controllers</strong> by
      <strong>Alessio Allegrini</strong> and <strong>Tommaso Musetti</strong>, natural
      persons based in Italy. For any request regarding your data you can reach us at
      <a :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>.
    </p>

    <h2>Data we collect</h2>
    <ul>
      <li>
        <strong>Account data</strong>: email address and name, provided during sign-up
        and authentication.
      </li>
      <li>
        <strong>Content you create</strong>: prompts, folders and related settings you
        choose to save.
      </li>
      <li>
        <strong>Technical and usage data</strong>: data automatically collected by our
        infrastructure (Google Firebase) to operate and secure the Service, such as IP
        address, session identifiers and access logs.
      </li>
    </ul>

    <h2>How we use data and legal basis</h2>
    <p>We process your personal data for the following purposes:</p>
    <ul>
      <li>
        <strong>Providing the Service</strong> (account creation, authentication, saving
        and syncing your content). Legal basis: performance of a contract —
        Art. 6(1)(b) GDPR.
      </li>
      <li>
        <strong>Security and abuse prevention</strong> (technical monitoring, protection
        against unauthorized access). Legal basis: legitimate interest —
        Art. 6(1)(f) GDPR.
      </li>
      <li>
        <strong>Legal compliance</strong>, where applicable. Legal basis: legal
        obligation — Art. 6(1)(c) GDPR.
      </li>
    </ul>
    <p>We do not use your data for profiling or advertising.</p>

    <h2>Providers and data transfers</h2>
    <p>
      To operate the Service we rely on <strong>Google Firebase</strong> (Authentication,
      Cloud Firestore, Hosting and Cloud Functions), provided by Google, which acts as a
      data processor. Data is hosted on their cloud infrastructure and may be transferred
      outside the European Economic Area; such transfers are governed by the Standard
      Contractual Clauses approved by the European Commission. We do not sell or rent your
      personal data to third parties.
    </p>

    <h2>Retention and security</h2>
    <p>
      We retain your data for as long as your account exists. When you delete your
      account, the associated personal data is removed, except for content you have made
      public (see "Public content") and any retention obligations required by law. We
      apply appropriate technical and organizational measures to protect data against
      unauthorized access, loss or destruction.
    </p>

    <h2>Your rights</h2>
    <p>
      As a data subject you have the right to access, rectify, erase, restrict or object
      to the processing of your data, as well as the right to data portability, under
      Articles 15-22 GDPR. You can exercise these rights by writing to
      <a :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>. You also have the
      right to lodge a complaint with the Italian Data Protection Authority
      (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>).
    </p>

    <h2>Public content</h2>
    <p>
      When you choose to publish a prompt in the community section, it becomes
      <strong>visible and accessible to anyone</strong>. Please
      <strong>do not include personal, confidential or sensitive data</strong> in prompts
      you make public: such content is made public by your own choice and may be viewed,
      copied and reused by other users (see the Terms of Service).
    </p>

    <h2 id="cookie">Cookies</h2>
    <p>
      MyPrompt uses only <strong>strictly necessary cookies and storage
      technologies</strong> required for the Service to function. We do not use profiling
      or analytics cookies, nor any third-party tracking tools.
    </p>
    <ul>
      <li>
        <strong>Authentication session (Firebase Authentication)</strong>: required to
        keep you signed in. Without it, login does not work.
      </li>
      <li>
        <strong>Local preferences</strong>: browser storage (localStorage) of settings
        such as the interface theme and your acknowledgment of this cookie notice.
      </li>
    </ul>
    <p>
      As these are strictly necessary technical tools, no prior user consent is required.
    </p>

    <h2>Changes to this policy</h2>
    <p>
      We may update this Privacy Policy over time. The date at the top of the page
      indicates the last update; material changes will be communicated through the
      Service.
    </p>

    <h2>Contact</h2>
    <p>
      For any request regarding data processing:
      <a :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>.
    </p>
  </LegalLayout>
</template>

<script setup lang="ts">
import LegalLayout from '@/components/pages/LegalLayout.vue'
import { useSeoHead } from '@/composables/seo/useSeoHead'
import { SUPPORT_EMAIL } from '@/constants/contact'

const LAST_UPDATED = 'June 3, 2026'

useSeoHead({
  title: 'Privacy Policy',
  description:
    'How MyPrompt collects, uses and protects users’ personal data, including the cookie policy.',
  canonicalPath: '/privacy',
})
</script>
