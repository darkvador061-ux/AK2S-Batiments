<template>
  <section class="hero" id="hero" aria-label="Présentation AK2S Bâtiments" :style="{ backgroundImage: `url('${base}597993159_1462021458756919_389425364900792864_n.jpg')` }">
    <div class="container">
      <div class="hero__inner">

        <div class="hero__content">

          <div class="hero__badge">
            <i class="ti ti-map-pin" aria-hidden="true"></i>
            L'Isle-en-Dodon · Haute-Garonne
          </div>

          <h1>
            AK2S Bâtiments :<br>
            L'art de la <em>finition</em><br>
            et de la rénovation
          </h1>

          <p class="hero__subtitle">
            Plâtrerie, carrelage, sol souple et peinture.
            Des artisans qualifiés pour sublimer vos intérieurs,
            du chantier à la finition impeccable.
          </p>

          <ul class="hero__trust" aria-label="Garanties AK2S Bâtiments" role="list">
            <li class="hero__trust-item">
              <i class="ti ti-shield-check" aria-hidden="true"></i>
              Garantie décennale
            </li>
            <li class="hero__trust-item">
              <i class="ti ti-certificate" aria-hidden="true"></i>
              Artisan assuré
            </li>
            <li class="hero__trust-item">
              <i class="ti ti-star-filled" aria-hidden="true"></i>
              4,7 / 5 Google
            </li>
          </ul>

          <div class="hero__actions">
            <a href="services.html" class="btn btn--primary">
              Découvrir nos services
              <i class="ti ti-arrow-right" aria-hidden="true"></i>
            </a>
            <a href="tel:+33674682986" class="btn btn--outline-white hero__call-btn">
              <i class="ti ti-phone" aria-hidden="true"></i>
              06 74 68 29 86
            </a>
          </div>

          <div class="hero__stats" aria-label="Chiffres clés">
            <div v-for="stat in stats" :key="stat.label">
              <span class="hero__stat-number">{{ stat.number }}</span>
              <span class="hero__stat-label">{{ stat.label }}</span>
            </div>
          </div>

        </div>

        <!-- Aside visible uniquement sur tablette/desktop -->
        <aside class="hero__aside" aria-label="Nos métiers">
          <p class="hero__aside-title">Nos métiers</p>
          <ul class="hero__aside-list" role="list">
            <li v-for="metier in metiers" :key="metier.label" class="hero__aside-item">
              <i :class="`ti ${metier.icone}`" aria-hidden="true"></i>
              {{ metier.label }}
            </li>
          </ul>
          <div class="hero__aside-divider"></div>
          <p class="hero__aside-cta">
            <i class="ti ti-clock" aria-hidden="true"></i>
            Devis gratuit sous 48h
          </p>
        </aside>

      </div>
    </div>
  </section>
</template>

<script setup>
const base = import.meta.env.BASE_URL

const stats = [
  { number: '+150', label: 'Chantiers réalisés' },
  { number: '4',    label: 'Corps de métier' },
  { number: '+12',  label: "Ans d'expérience" },
]

const metiers = [
  { icone: 'ti-hammer',          label: 'Plâtrerie' },
  { icone: 'ti-grid-pattern',   label: 'Carrelage' },
  { icone: 'ti-layout-bottombar', label: 'Sol souple' },
  { icone: 'ti-brush',          label: 'Peinture' },
]
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 90vh;
  display: flex;
  align-items: center;
  background-size: cover;
  background-position: center 30%;
  background-repeat: no-repeat;
  color: #FFFFFF;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(15, 23, 42, 0.88) 0%,
    rgba(15, 23, 42, 0.60) 55%,
    rgba(15, 23, 42, 0.25) 100%
  );
}

.hero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  width: 100%;
  padding-block: 80px;
}

.hero__content {
  max-width: 580px;
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: rgba(255, 255, 255, 0.88);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 100px;
  margin-bottom: 24px;
}

.hero h1 {
  font-size: clamp(1.875rem, 5vw, 3rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
  margin-bottom: 18px;
}

.hero h1 em {
  font-style: normal;
  color: var(--color-accent-text);
}

.hero__subtitle {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.72);
  line-height: 1.65;
  margin-bottom: 20px;
  max-width: 460px;
}

.hero__trust {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin-bottom: 28px;
}

.hero__trust-item {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 0.8125rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.92);
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
  padding: 5px 12px;
  border-radius: 100px;
}

.hero__trust-item .ti {
  font-size: 15px;
  color: #60A5FA;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 44px;
}

.hero__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding-top: 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
}

.hero__stat-number {
  display: block;
  font-size: 1.75rem;
  font-weight: 800;
  color: #FFFFFF;
  line-height: 1;
}

.hero__stat-label {
  display: block;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.60);
  font-weight: 500;
  margin-top: 4px;
}

.hero__aside {
  display: none;
}

@media (min-width: 768px) {
  .hero__call-btn {
    display: none;
  }

  .hero__inner {
    grid-template-columns: 1fr auto;
    align-items: center;
  }

  .hero__aside {
    display: block;
    background-color: rgba(255, 255, 255, 0.09);
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: var(--radius-lg);
    padding: 24px 20px;
    min-width: 190px;
  }

  .hero__aside-title {
    font-size: 0.6875rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.55);
    margin-bottom: 16px;
  }

  .hero__aside-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .hero__aside-item {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.875rem;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.88);
  }

  .hero__aside-item .ti {
    font-size: 17px;
    color: var(--color-accent-text);
  }

  .hero__aside-divider {
    height: 1px;
    background-color: rgba(255, 255, 255, 0.12);
    margin-block: 16px;
  }

  .hero__aside-cta {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-accent-text);
    justify-content: center;
  }
}
</style>
