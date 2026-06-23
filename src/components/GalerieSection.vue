<template>
  <section class="realisations" id="realisations" aria-labelledby="realisations-title">
    <div class="container">

      <header class="realisations__header">
        <div>
          <span class="section-label">Nos réalisations</span>
          <h2 id="realisations-title">
            La <em>preuve</em> par l'image
          </h2>
        </div>
        <a href="contact.html" class="realisations__see-all">
          Demander un devis
          <i class="ti ti-arrow-right" aria-hidden="true"></i>
        </a>
      </header>

      <div class="gallery" role="list">
        <figure
          v-for="photo in galerie"
          :key="photo.id"
          class="gallery__item"
          role="listitem"
        >
          <img
            :src="photo.photo"
            :alt="photo.alt"
            loading="lazy"
            width="600"
            height="450"
          >
          <!-- TODO: remplacer les légendes par les descriptions exactes des chantiers -->
          <figcaption class="gallery__caption">
            <span>{{ photo.legende }}</span>
          </figcaption>
        </figure>
      </div>

    </div>
  </section>
</template>

<script setup>
import { galerie } from '../data/galerie.js'
</script>

<style scoped>
.realisations {
  padding-block: var(--section-padding);
  background-color: var(--color-bg);
}

.realisations__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 36px;
}

.realisations__header h2 {
  font-size: clamp(1.5rem, 3.5vw, 2.25rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.realisations__header h2 em {
  font-style: normal;
  color: var(--color-primary);
}

.realisations__see-all {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-primary);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  transition: gap var(--transition-fast);
}

.realisations__see-all:hover {
  gap: 10px;
}

.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.gallery__item {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--color-bg-alt);
}

.gallery__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-mid);
}

.gallery__item:hover img {
  transform: scale(1.04);
}

.gallery__caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 40px 16px 14px;
  background: linear-gradient(to top, rgba(15, 23, 42, 0.85), transparent);
  transform: translateY(100%);
  transition: transform var(--transition-mid);
}

.gallery__item:hover .gallery__caption {
  transform: translateY(0);
}

@media (max-width: 767px) {
  .gallery__caption {
    transform: translateY(0);
  }
}

.gallery__caption span {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #FFFFFF;
}
</style>
