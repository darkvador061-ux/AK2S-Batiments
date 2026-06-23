<template>
  <section class="services" id="services" aria-labelledby="services-title">
    <div class="container">

      <header class="services__header">
        <span class="section-label">Nos prestations</span>
        <h2 id="services-title">
          4 métiers,<br>
          une seule <em>exigence</em>
        </h2>
        <p>
          Chaque intervention est menée avec le même niveau de soin
          et de précision, quelle que soit la prestation.
        </p>
      </header>

      <div class="services__grid">
        <article v-for="service in services" :key="service.id" class="service-card">
          <img
            class="service-card__bg"
            :src="service.photo"
            :alt="service.photoAlt"
            loading="lazy"
            width="400"
            height="500"
          >
          <div class="service-card__content">
            <div class="service-card__icon">
              <i :class="`ti ${service.icone}`" aria-hidden="true"></i>
            </div>
            <h3>{{ service.titre }}</h3>
            <p>{{ service.description }}</p>
            <a :href="service.lien" class="service-card__link">
              En savoir plus
              <i class="ti ti-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </article>
      </div>

    </div>
  </section>
</template>

<script setup>
import { services } from '../data/services.js'
</script>

<style scoped>
.services {
  padding-block: var(--section-padding);
  background-color: var(--color-bg-alt);
}

.services__header {
  margin-bottom: 44px;
}

.services__header h2 {
  font-size: clamp(1.5rem, 3.5vw, 2.25rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
  margin-bottom: 12px;
}

.services__header h2 em {
  font-style: normal;
  color: var(--color-primary);
}

.services__header p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  max-width: 500px;
  line-height: 1.65;
}

.services__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.service-card {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 4 / 5;
  background-color: var(--color-dark);
}

.service-card__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-mid);
}

.service-card:hover .service-card__bg {
  transform: scale(1.05);
}

.service-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(15, 23, 42, 0.90) 0%,
    rgba(15, 23, 42, 0.30) 55%,
    transparent 100%
  );
}

.service-card__content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1;
  padding: 20px 18px;
}

.service-card__icon {
  width: 34px;
  height: 34px;
  background-color: var(--color-primary);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.service-card__icon .ti {
  font-size: 17px;
  color: #FFFFFF;
}

.service-card h3 {
  font-size: 0.9375rem;
  font-weight: 700;
  color: #FFFFFF;
  margin-bottom: 4px;
}

.service-card p {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.72);
  line-height: 1.5;
  margin-bottom: 12px;
}

.service-card__link {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-accent-text);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: gap var(--transition-fast);
}

.service-card:hover .service-card__link {
  gap: 8px;
}

@media (min-width: 768px) {
  .services__grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .service-card {
    aspect-ratio: 3 / 4;
  }
}
</style>
