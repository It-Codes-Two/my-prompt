<template>
  <div>
    <LandingHeader />
    <main>
      <HeroSection />
      <FeaturesSection />
      <ProductsSection />
      <CommunitySection />
    </main>
    <FooterSection />
  </div>
</template>

<script setup lang="ts">
import LandingHeader from './components/LandingHeader.vue'
import HeroSection from './components/HeroSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import ProductsSection from './components/ProductsSection.vue'
import CommunitySection from './components/CommunitySection.vue'
import FooterSection from './components/FooterSection.vue'
</script>
