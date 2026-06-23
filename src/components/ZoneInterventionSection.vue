<template>
  <section class="zone" aria-labelledby="zone-title" data-reveal="true">
    <div class="container">

      <div class="zone__inner">

        <div class="zone__content">
          <span class="section-label">Zone d'intervention</span>
          <h2 id="zone-title" class="zone__title">
            On se déplace chez vous,<br>
            <em>de L'Isle-en-Dodon à Toulouse</em>
          </h2>
          <p class="zone__sub">
            Basés en Haute-Garonne, nous intervenons sur tout le corridor
            toulousain — particuliers, professionnels et collectivités.
          </p>

          <div class="zone__cities">
            <span v-for="city in cities" :key="city" class="zone__chip">
              <i class="ti ti-map-pin" aria-hidden="true"></i>
              {{ city }}
            </span>
          </div>

          <a href="contact.html" class="btn btn--primary zone__cta">
            Votre chantier est dans la zone ?
            <i class="ti ti-arrow-right" aria-hidden="true"></i>
          </a>
        </div>

        <div class="zone__visual" aria-hidden="true">
          <div class="zone__corridor">
            <div class="zone__node zone__node--origin">
              <div class="zone__node-dot"></div>
              <span>L'Isle-en-Dodon</span>
              <small>Siège · 31230</small>
            </div>

            <div class="zone__line">
              <div class="zone__line-inner">
                <span class="zone__km">~80 km</span>
              </div>
            </div>

            <div class="zone__node zone__node--dest">
              <div class="zone__node-dot"></div>
              <span>Toulouse</span>
              <small>Haute-Garonne</small>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
const cities = [
  'L\'Isle-en-Dodon',
  'Saint-Gaudens',
  'Carbonne',
  'Muret',
  'Toulouse',
  'Et environs',
]
</script>

<style scoped>
.zone {
  padding-block: var(--section-padding);
  background-color: var(--color-darker);
  color: #fff;
}

.zone__inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: 52px;
  align-items: center;
}

.zone__title {
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: #fff;
  margin-top: 12px;
  margin-bottom: 16px;
}

.zone__title em {
  font-style: normal;
  color: var(--color-accent-text);
}

.zone__sub {
  font-size: 1rem;
  color: rgba(255,255,255,0.65);
  line-height: 1.65;
  max-width: 440px;
  margin-bottom: 28px;
}

.zone__cities {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 32px;
}

.zone__chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.14);
  border-radius: 100px;
  padding: 6px 14px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255,255,255,0.82);
}

.zone__chip .ti {
  font-size: 13px;
  color: var(--color-accent-text);
}

/* Corridor visual */
.zone__visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.zone__corridor {
  display: flex;
  align-items: center;
  gap: 0;
  width: 100%;
  max-width: 420px;
}

.zone__node {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.zone__node-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: var(--color-accent-text);
  box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.25);
}

.zone__node span {
  font-size: 0.875rem;
  font-weight: 700;
  color: #fff;
  white-space: nowrap;
}

.zone__node small {
  font-size: 0.6875rem;
  color: rgba(255,255,255,0.45);
  white-space: nowrap;
}

.zone__node--origin .zone__node-dot {
  background-color: #60A5FA;
}

.zone__node--dest .zone__node-dot {
  background-color: var(--color-primary);
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.30);
}

.zone__line {
  flex: 1;
  height: 2px;
  background: linear-gradient(to right, #60A5FA, var(--color-primary));
  position: relative;
  margin: 0 8px;
  margin-bottom: 28px;
}

.zone__line-inner {
  position: absolute;
  top: -24px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
}

.zone__km {
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: rgba(255,255,255,0.45);
  text-transform: uppercase;
  background: var(--color-darker);
  padding: 0 8px;
}

@media (min-width: 900px) {
  .zone__inner {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
