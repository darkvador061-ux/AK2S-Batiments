<template>
  <section class="cta-band" id="contact-cta" aria-labelledby="cta-title">
    <div class="container">
      <div class="cta-band__inner">

        <div>
          <h2 id="cta-title">
            Un projet de rénovation<br>
            ou de peinture ?
            <em>Discutons-en.</em>
          </h2>

          <p class="cta-band__desc">
            Faites confiance à AK2S Bâtiments pour réaliser vos projets
            avec passion et professionnalisme. Nous intervenons en
            Haute-Garonne et dans toute la région toulousaine.
          </p>

          <ul class="trust-list" role="list" aria-label="Nos garanties">
            <li v-for="item in trustItems" :key="item.label" class="trust-item">
              <i :class="`ti ${item.icone}`" aria-hidden="true"></i>
              {{ item.label }}
            </li>
          </ul>
        </div>

        <a href="contact.html" class="btn btn--white">
          <i class="ti ti-file-text" aria-hidden="true"></i>
          Demander un devis gratuit
        </a>

      </div>
    </div>
  </section>
</template>

<script setup>
const trustItems = [
  { icone: 'ti-clock',        label: 'Devis gratuit sous 48h' },
  { icone: 'ti-shield-check', label: 'Garantie décennale' },
  { icone: 'ti-star',         label: '+150 chantiers réalisés' },
]
</script>

<style scoped>
.cta-band {
  padding-block: var(--section-padding);
  background-color: var(--color-dark);
}

.cta-band__inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;
}

.cta-band h2 {
  font-size: clamp(1.625rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #FFFFFF;
  letter-spacing: -0.03em;
  line-height: 1.1;
  max-width: 560px;
  margin-bottom: 16px;
}

.cta-band h2 em {
  font-style: normal;
  color: var(--color-accent-text);
}

.cta-band__desc {
  font-size: 0.9375rem;
  color: var(--color-text-light);
  line-height: 1.65;
  max-width: 500px;
  margin-bottom: 24px;
}

.trust-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text-light);
}

.trust-item .ti {
  font-size: 17px;
  color: #60A5FA;
}

@media (min-width: 768px) {
  .cta-band__inner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
