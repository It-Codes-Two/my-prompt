<template>
  <div>
    <IntroScreen v-if="showIntro" @hero-ready="heroDone = true" @done="showIntro = false" />
    <LandingHeader />
    <main>
      <HeroSection :intro-done="heroDone" />
      <ExtensionSection />
      <FeaturesSection />
      <ProductsSection />
      <PricingSection />
      <CommunitySection />
    </main>
    <FooterSection />
    <CookieBanner />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import IntroScreen from './components/IntroScreen.vue'
import LandingHeader from './components/LandingHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ExtensionSection from './components/ExtensionSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import PricingSection from './components/PricingSection.vue'
import ProductsSection from './components/ProductsSection.vue'
import CommunitySection from './components/CommunitySection.vue'
import FooterSection from './components/FooterSection.vue'
import CookieBanner from './components/CookieBanner.vue'

const showIntro = ref(true)
const heroDone = ref(false)
</script>
