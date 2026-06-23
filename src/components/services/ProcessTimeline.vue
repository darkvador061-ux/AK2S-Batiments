<template>
  <section class="processus" aria-labelledby="processus-title">
    <div class="container">
      <span class="section-label">Notre méthode</span>
      <h2 id="processus-title">La rigueur à chaque étape</h2>
      <p class="processus__intro">
        Chaque chantier AK2S suit le même protocole — un espace propre
        dès le premier jour, un rendu zéro défaut à la remise des clés.
      </p>

      <div class="timeline" role="list">
        <div class="timeline__track" aria-hidden="true" />

        <div
          v-for="(step, i) in steps"
          :key="i"
          class="step"
          role="listitem"
        >
          <div class="step__marker">
            <span class="step__num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <div class="step__body">
            <div class="step__icon" aria-hidden="true">
              <i :class="`ti ${step.icone}`"></i>
            </div>
            <h3 class="step__titre">{{ step.titre }}</h3>
            <p class="step__detail">{{ step.detail }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    titre: 'Protection & Préparation',
    detail: 'Bâchage intégral des zones, ponçage et impression des surfaces. Un chantier propre dès le premier jour — sols protégés, meubles couverts, aucun dégât collatéral.',
    icone: 'ti-shield-check',
  },
  {
    titre: 'Structure & Application',
    detail: 'Pose des rails, plaques ou couches intermédiaires. Respect strict des règles de l\'art et des DTU en vigueur. Contrôles à chaque étape, aucun raccourci.',
    icone: 'ti-tool',
  },
  {
    titre: 'Finitions & Contrôle',
    detail: 'Nettoyage complet du chantier, inspection aux lumières rasantes, retouches jusqu\'à la perfection. Réception avec vous — zéro défaut toléré.',
    icone: 'ti-circle-check',
  },
]
</script>

<style scoped>
.processus {
  padding-block: var(--section-padding);
  background-color: var(--color-bg-alt);
}

.processus h2 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-text);
  margin-bottom: 12px;
}

.processus__intro {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  max-width: 520px;
  line-height: 1.65;
  margin-bottom: 64px;
}

/* ── Timeline ── */
.timeline {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

/* Horizontal connecting line */
.timeline__track {
  position: absolute;
  top: 27px; /* centre du cercle */
  left: calc(100% / 6);
  right: calc(100% / 6);
  height: 1px;
  background: linear-gradient(to right, var(--color-primary), var(--color-primary-mid));
  z-index: 0;
}

.step {
  position: relative;
  z-index: 1;
}

.step__marker {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  position: relative;
  z-index: 1;
  box-shadow: 0 0 0 6px var(--color-bg-alt), 0 0 0 7px var(--color-primary-mid);
}

.step__num {
  font-size: 1rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.02em;
}

.step__icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background-color: var(--color-primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}

.step__icon .ti {
  font-size: 20px;
  color: var(--color-primary);
}

.step__titre {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}

.step__detail {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

/* ── Mobile : vertical ── */
@media (max-width: 767px) {
  .timeline {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .timeline__track {
    top: 28px;
    bottom: 28px;
    left: 27px;
    right: auto;
    width: 1px;
    height: auto;
    background: linear-gradient(to bottom, var(--color-primary), var(--color-primary-mid));
  }

  .step {
    display: flex;
    gap: 24px;
    align-items: flex-start;
    padding-bottom: 40px;
  }

  .step:last-child {
    padding-bottom: 0;
  }

  .step__marker {
    flex-shrink: 0;
    margin-bottom: 0;
  }

  .step__body {
    padding-top: 12px;
  }
}
</style>
