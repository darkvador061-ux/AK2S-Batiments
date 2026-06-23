<template>
  <TheHeader />

  <main id="main-content">
    <HeroSection />
    <ExpertiseSection />
    <ServicesSection />
    <GalerieSection />
    <TestimonialsSection />
    <ZoneInterventionSection />
    <CtaBand />
  </main>

  <TheFooter />
</template>

<script setup>
import TheHeader from './components/TheHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ExpertiseSection from './components/ExpertiseSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import GalerieSection from './components/GalerieSection.vue'
import TestimonialsSection from './components/TestimonialsSection.vue'
import ZoneInterventionSection from './components/ZoneInterventionSection.vue'
import CtaBand from './components/CtaBand.vue'
import TheFooter from './components/TheFooter.vue'
import { useReveal } from './composables/useReveal'

useReveal()
</script>
