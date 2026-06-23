<template>
  <TheHeader />
  <main id="main-content">
    <ServicesHero />
    <MetiersInteractifs />
    <BeforeAfterSlider />
    <ProcessTimeline />
    <ServicesCtaBand />
  </main>
  <TheFooter />
</template>

<script setup>
import TheHeader from './components/TheHeader.vue'
import TheFooter from './components/TheFooter.vue'
import ServicesHero from './components/services/ServicesHero.vue'
import MetiersInteractifs from './components/services/MetiersInteractifs.vue'
import BeforeAfterSlider from './components/services/BeforeAfterSlider.vue'
import ProcessTimeline from './components/services/ProcessTimeline.vue'
import ServicesCtaBand from './components/services/ServicesCtaBand.vue'
</script>
