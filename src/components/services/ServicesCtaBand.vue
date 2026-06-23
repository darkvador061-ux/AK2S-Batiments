<template>
  <section class="services-cta" aria-labelledby="services-cta-title">
    <div class="container">
      <div class="services-cta__inner">

        <div class="services-cta__text">
          <span class="section-label section-label--light">Passez à l'action</span>
          <h2 id="services-cta-title">
            Un cahier des charges précis,<br>
            des délais <em>respectés.</em>
          </h2>
          <p>
            Prêt à lancer votre projet ? Notre équipe répond sous 48h
            et se déplace gratuitement pour évaluer votre chantier.
          </p>
          <ul class="cta-guarantees" aria-label="Garanties AK2S">
            <li v-for="g in guarantees" :key="g.label">
              <i :class="`ti ${g.icone}`" aria-hidden="true"></i>
              {{ g.label }}
            </li>
          </ul>
        </div>

        <div class="services-cta__actions">
          <a href="contact.html" class="btn btn--white">
            <i class="ti ti-file-text" aria-hidden="true"></i>
            Configurer mon projet
          </a>
          <a href="tel:0674682986" class="btn btn--outline-white">
            <i class="ti ti-phone" aria-hidden="true"></i>
            06 74 68 29 86
          </a>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
const guarantees = [
  { icone: 'ti-clock',        label: 'Devis gratuit sous 48h' },
  { icone: 'ti-shield-check', label: 'Garantie décennale' },
  { icone: 'ti-map-pin',      label: 'Haute-Garonne & alentours' },
]
</script>

<style scoped>
.services-cta {
  padding-block: var(--section-padding);
  background: linear-gradient(135deg, var(--color-darker) 0%, var(--color-primary) 100%);
  color: #ffffff;
  position: relative;
  overflow: hidden;
}

/* Texture grille discrète identique au hero */
.services-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Cpath d='M 48 0 L 0 0 0 48' fill='none' stroke='%23ffffff' stroke-opacity='0.04' stroke-width='0.75'/%3E%3C/svg%3E");
  pointer-events: none;
}

.services-cta__inner {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.section-label--light {
  color: var(--color-accent-text);
}

.services-cta h2 {
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
  margin-bottom: 14px;
}

.services-cta h2 em {
  font-style: normal;
  color: var(--color-accent-text);
}

.services-cta p {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.70);
  line-height: 1.65;
  max-width: 460px;
  margin-bottom: 24px;
}

.cta-guarantees {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 28px;
}

.cta-guarantees li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.75);
}

.cta-guarantees .ti {
  font-size: 16px;
  color: #93C5FD;
}

.services-cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-self: flex-start;
}

@media (min-width: 900px) {
  .services-cta__inner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .services-cta__text {
    max-width: 560px;
  }

  .services-cta__actions {
    flex-direction: column;
    align-self: center;
    min-width: 220px;
  }

  .services-cta__actions .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
