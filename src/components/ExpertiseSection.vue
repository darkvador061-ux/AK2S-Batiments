<template>
  <section class="expertise" id="expertise" aria-labelledby="expertise-title">
    <div class="container">

      <header class="expertise__header">
        <span class="section-label">Notre expertise</span>
        <h2 id="expertise-title">
          Chez <em>AK2S Bâtiments</em>
        </h2>
        <p>
          Une équipe qualifiée au service de vos projets de rénovation
          et d'aménagement intérieur, du premier tracé à la finition finale.
        </p>
      </header>

      <div class="expertise__grid">
        <article v-for="pilier in piliers" :key="pilier.titre" class="expertise-card">
          <div class="expertise-card__icon">
            <i :class="`ti ${pilier.icone}`" aria-hidden="true"></i>
          </div>
          <h3>{{ pilier.titre }}</h3>
          <p>{{ pilier.description }}</p>
        </article>
      </div>

    </div>
  </section>
</template>

<script setup>
const piliers = [
  {
    icone: 'ti-ruler-2',
    titre: 'Maîtrise Technique',
    description: "Pose de revêtements, plâtrerie et travaux de peinture exécutés dans le respect des normes et des règles de l'art.",
  },
  {
    icone: 'ti-certificate',
    titre: 'Équipe Qualifiée',
    description: 'Formée aux dernières techniques et normes de construction, notre équipe garantit un travail rigoureux et pérenne.',
  },
  {
    icone: 'ti-diamond',
    titre: 'Finitions Haut de Gamme',
    description: 'Une attention minutieuse portée aux détails : chaque finition est soignée pour un rendu impeccable et durable.',
  },
]
</script>

<style scoped>
.expertise {
  padding-block: var(--section-padding);
  background-color: var(--color-bg);
}

.expertise__header {
  margin-bottom: 44px;
}

.expertise__header h2 {
  font-size: clamp(1.5rem, 3.5vw, 2.25rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
  margin-bottom: 12px;
}

.expertise__header h2 em {
  font-style: normal;
  color: var(--color-primary);
}

.expertise__header p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  max-width: 500px;
  line-height: 1.65;
}

.expertise__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.expertise-card {
  background-color: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 28px 24px;
  transition: border-color var(--transition-fast), transform var(--transition-fast);
}

.expertise-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-2px);
}

.expertise-card__icon {
  width: 44px;
  height: 44px;
  background-color: var(--color-primary-light);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
}

.expertise-card__icon .ti {
  font-size: 22px;
  color: var(--color-primary);
}

.expertise-card h3 {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.expertise-card p {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

@media (min-width: 768px) {
  .expertise__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
