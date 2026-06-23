<template>
  <TheHeader />
  <main id="main-content">

    <div class="contact-page">
      <div class="contact-page__intro container">
        <span class="section-label">Devis gratuit</span>
        <h1>Parlons de <em>votre projet</em></h1>
        <p>Décrivez-nous votre chantier en 2 minutes. On vous répond sous 48h.</p>
      </div>

      <div class="contact-page__body container">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>

  </main>
  <TheFooter />
</template>

<script setup>
import TheHeader from './components/TheHeader.vue'
import TheFooter from './components/TheFooter.vue'
import ContactInfo from './components/contact/ContactInfo.vue'
import ContactForm from './components/contact/ContactForm.vue'
</script>

<style scoped>
.contact-page {
  padding-block: var(--section-padding);
}

.contact-page__intro {
  margin-bottom: 56px;
}

.contact-page__intro h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: var(--color-text);
  margin-bottom: 10px;
}

.contact-page__intro h1 em {
  font-style: normal;
  color: var(--color-primary);
}

.contact-page__intro p {
  font-size: 1rem;
  color: var(--color-text-muted);
}

.contact-page__body {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  align-items: start;
}

@media (min-width: 900px) {
  .contact-page__body {
    grid-template-columns: 38fr 62fr;
    gap: 64px;
  }
}
</style>
