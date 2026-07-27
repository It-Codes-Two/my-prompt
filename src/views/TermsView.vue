<template>
  <LegalLayout title="Terms of Service" :last-updated="LAST_UPDATED">
    <p>
      By using MyPrompt (the "Service") you agree to these Terms of Service. If you do not
      agree, please do not use the Service.
    </p>

    <h2>The service</h2>
    <p>
      MyPrompt is a tool that lets you save, organize and reuse prompts for artificial
      intelligence platforms, including the ability to share prompts publicly in the
      community section. The Service is operated by <strong>Alessio Allegrini</strong> and
      <strong>Tommaso Musetti</strong>, natural persons based in Italy. The Service is
      currently offered free of charge.
    </p>

    <h2>Account</h2>
    <p>
      To use the Service you must register an account and provide truthful, up-to-date
      information. You are responsible for keeping your credentials confidential and for
      all activity carried out through your account. The Service is not intended for
      children under 14.
    </p>

    <h2>Acceptable use</h2>
    <p>When using the Service, you agree not to:</p>
    <ul>
      <li>violate applicable laws or the rights of third parties;</li>
      <li>
        publish content that is unlawful, offensive, defamatory, or that infringes others'
        intellectual property rights;
      </li>
      <li>
        attempt to compromise the security, integrity or availability of the Service
        (e.g. unauthorized access, automated abuse, overload);
      </li>
      <li>use the Service to send spam or deceptive content.</li>
    </ul>
    <p>
      We reserve the right to suspend or terminate accounts that violate these Terms.
    </p>

    <h2>User content</h2>
    <p>
      You retain <strong>ownership</strong> of the prompts and content you create. Content
      you keep private remains accessible only to you.
    </p>
    <p>
      When you choose to <strong>publish a prompt in the community</strong>, you
      acknowledge and agree that it becomes publicly accessible and that you grant MyPrompt
      and all other users a <strong>worldwide, royalty-free, non-exclusive, perpetual and
      irrevocable license</strong> to view, copy, use, modify and redistribute that prompt
      within the Service. This license <strong>remains valid even after the prompt is
      removed or your account is deleted</strong>, since other users may already have made
      a copy. You are solely responsible for the content you publish and warrant that you
      hold the necessary rights to it.
    </p>

    <h2>Service availability</h2>
    <p>
      The Service is provided "as is" and "as available", without warranties of any kind.
      We do not guarantee that the Service will always be available, uninterrupted or
      error-free, and we reserve the right to modify or suspend it at any time.
    </p>

    <h2>Limitation of liability</h2>
    <p>
      To the maximum extent permitted by law, the operators of the Service shall not be
      liable for any indirect, incidental or consequential damages arising from the use of
      or inability to use the Service, including any loss of data or content. We encourage
      you to keep independent copies of content that is important to you.
    </p>

    <h2>Changes to these terms</h2>
    <p>
      We may update these Terms over time. The date at the top of the page indicates the
      last update; material changes will be communicated through the Service. Continued
      use of the Service after changes are published constitutes acceptance.
    </p>

    <h2>Governing law</h2>
    <p>
      These Terms are governed by Italian law. For disputes with consumers, the mandatory
      jurisdiction provided by consumer protection law applies.
    </p>

    <h2>Contact</h2>
    <p>
      For questions about these terms:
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
  title: 'Terms of Service',
  description: 'The terms and conditions for using the MyPrompt service.',
  canonicalPath: '/terms',
})
</script>
