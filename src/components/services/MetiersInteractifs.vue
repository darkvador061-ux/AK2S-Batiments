<template>
  <section class="metiers" id="metiers" aria-labelledby="metiers-title">
    <div class="container metiers__header">
      <span class="section-label">Savoir-faire</span>
      <h2 id="metiers-title">Nos domaines d'expertise</h2>
      <p class="metiers__intro">Survolez un métier pour découvrir le détail de nos prestations.</p>
    </div>

    <div
      class="panels"
      @mouseleave="activeDesktop = null"
      role="list"
    >
      <div
        v-for="(metier, i) in metiers"
        :key="metier.id"
        class="panel"
        :class="{ 'panel--active': activeMobile === i || activeDesktop === i, 'panel--dim': hasFocus && activeDesktop !== i && activeDesktop !== null }"
        :style="{ backgroundImage: `url('${metier.photo}')` }"
        role="listitem"
        :aria-label="metier.titre"
        @mouseenter="activeDesktop = i"
        @click="activeMobile = activeMobile === i ? null : i"
      >
        <!-- Overlay gradient -->
        <div class="panel__overlay" aria-hidden="true" />

        <!-- État réduit (numéro + titre vertical) -->
        <div class="panel__collapsed" aria-hidden="true">
          <span class="panel__num">0{{ i + 1 }}</span>
          <span class="panel__title-vert">{{ metier.titre }}</span>
        </div>

        <!-- État étendu -->
        <div class="panel__content">
          <div class="panel__icon" aria-hidden="true">
            <i :class="`ti ${metier.icone}`"></i>
          </div>
          <h3 class="panel__title">{{ metier.titre }}</h3>
          <ul class="panel__list">
            <li v-for="item in metier.details" :key="item">
              <i class="ti ti-check" aria-hidden="true"></i>
              {{ item }}
            </li>
          </ul>
          <span class="panel__badge">
            <i class="ti ti-certificate" aria-hidden="true"></i>
            {{ metier.badge }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const base = import.meta.env.BASE_URL
const activeDesktop = ref(null)
const activeMobile = ref(null)
const hasFocus = computed(() => activeDesktop.value !== null)

const metiers = [
  {
    id: 'platerie',
    titre: 'Plâtrerie & Isolation',
    icone: 'ti-layers',
    badge: 'Normes DTU 25',
    photo: base + '/184658743_1143502896123808_6999664684779800948_n.jpg',
    details: [
      'Création de cloisons (BA13, carreaux de plâtre)',
      'Faux-plafonds isolants et décoratifs',
      'Doublage acoustique et thermique',
      'Finitions prêtes à peindre',
    ],
  },
  {
    id: 'peinture',
    titre: 'Peinture & Décoration',
    icone: 'ti-brush',
    badge: 'Normes NF P 74-201',
    photo: base + '/488648985_2073917413082347_7560691523779605854_n.jpg',
    details: [
      'Peinture intérieure (mat, satiné, velours)',
      'Murs d\'accent et couleurs personnalisées',
      'Enduits décoratifs et effets matières',
      'Préparation minutieuse des supports',
    ],
  },
  {
    id: 'revetements',
    titre: 'Revêtements de Sols & Murs',
    icone: 'ti-grid-pattern',
    badge: 'DTU 52 / DTU 53',
    photo: base + '/481204017_1217383993220668_5356815404539593045_n.jpg',
    details: [
      'Carrelage (grès cérame, faïence, marbre)',
      'Parquet (flottant, collé, stratifié)',
      'Sols souples (vinyle, moquette, linoléum)',
      'Habillages muraux et crédences',
    ],
  },
]
</script>

<style scoped>
.metiers__header {
  padding-top: var(--section-padding);
  padding-bottom: 48px;
}

.metiers__header h2 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: var(--color-text);
  margin-bottom: 10px;
}

.metiers__intro {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

/* ── PANELS (desktop) ── */
.panels {
  display: flex;
  height: 560px;
  overflow: hidden;
}

.panel {
  flex: 1;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: flex 0.55s cubic-bezier(0.4, 0, 0.2, 1);
  background-size: cover;
  background-position: center;
}

.panel--active {
  flex: 3.2;
}

.panel--dim .panel__overlay {
  opacity: 1;
}

.panel__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(6, 14, 30, 0.92) 0%,
    rgba(6, 14, 30, 0.60) 40%,
    rgba(6, 14, 30, 0.35) 100%
  );
  transition: opacity 0.35s ease;
}

/* ── Collapsed state ── */
.panel__collapsed {
  position: absolute;
  bottom: 32px;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  transition: opacity 0.2s ease;
  z-index: 2;
}

.panel--active .panel__collapsed {
  opacity: 0;
  pointer-events: none;
}

.panel__num {
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: rgba(255, 255, 255, 0.45);
}

.panel__title-vert {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.88);
  text-transform: uppercase;
  white-space: nowrap;
}

/* ── Expanded content ── */
.panel__content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 36px 32px;
  z-index: 2;
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 0.3s ease 0.1s, transform 0.3s ease 0.1s;
  pointer-events: none;
}

.panel--active .panel__content {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.panel__icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  background-color: rgba(30, 58, 138, 0.55);
  border: 1px solid rgba(147, 197, 253, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.panel__icon .ti {
  font-size: 22px;
  color: var(--color-accent-text);
}

.panel__title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.02em;
  margin-bottom: 16px;
}

.panel__list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

.panel__list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.45;
}

.panel__list .ti {
  font-size: 15px;
  color: #60A5FA;
  flex-shrink: 0;
  margin-top: 2px;
}

.panel__badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: rgba(255, 255, 255, 0.75);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: 100px;
}

/* ── MOBILE (accordion) ── */
@media (max-width: 767px) {
  .panels {
    flex-direction: column;
    height: auto;
  }

  .panel {
    flex: none;
    height: 80px;
    transition: height 0.45s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .panel--active {
    height: 420px;
  }

  .panel__title-vert {
    writing-mode: horizontal-tb;
    transform: none;
  }

  .panel__collapsed {
    flex-direction: row;
    bottom: auto;
    top: 50%;
    transform: translateY(-50%);
    left: 24px;
    right: 24px;
    justify-content: flex-start;
    gap: 16px;
  }

  .panel--active .panel__collapsed {
    opacity: 0;
  }

  .panel__content {
    padding: 24px;
  }
}
</style>
