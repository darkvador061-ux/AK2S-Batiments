<template>
  <aside class="contact-info" aria-label="Coordonnées AK2S Bâtiments">

    <div class="badge-reactivite">
      <i class="ti ti-bolt" aria-hidden="true"></i>
      Devis gratuit · Réponse sous 48h
    </div>

    <div class="info-block">
      <h2 class="info-block__title">Contactez-nous directement</h2>
      <p class="info-block__sub">
        Une question avant de remplir le formulaire ? On est disponibles.
      </p>
    </div>

    <ul class="coords" role="list">
      <li class="coord">
        <div class="coord__icon" aria-hidden="true">
          <i class="ti ti-phone"></i>
        </div>
        <div>
          <span class="coord__label">Téléphone</span>
          <a href="tel:0674682986" class="coord__value">06 74 68 29 86</a>
        </div>
      </li>
      <li class="coord">
        <div class="coord__icon" aria-hidden="true">
          <i class="ti ti-mail"></i>
        </div>
        <div>
          <span class="coord__label">E-mail</span>
          <a href="mailto:ak2sbatiments@hotmail.com" class="coord__value">
            ak2sbatiments@hotmail.com
          </a>
        </div>
      </li>
      <li class="coord">
        <div class="coord__icon" aria-hidden="true">
          <i class="ti ti-map-pin"></i>
        </div>
        <div>
          <span class="coord__label">Zone d'intervention</span>
          <span class="coord__value">L'Isle-en-Dodon · Haute-Garonne<br>et région toulousaine</span>
        </div>
      </li>
      <li class="coord">
        <div class="coord__icon" aria-hidden="true">
          <i class="ti ti-clock"></i>
        </div>
        <div>
          <span class="coord__label">Horaires de contact</span>
          <span class="coord__value">Lun – Ven · 8h à 18h</span>
        </div>
      </li>
    </ul>

    <div class="trust-block" aria-label="Garanties">
      <div v-for="item in trust" :key="item.label" class="trust-item">
        <i :class="`ti ${item.icone}`" aria-hidden="true"></i>
        <span>{{ item.label }}</span>
      </div>
    </div>

  </aside>
</template>

<script setup>
const trust = [
  { icone: 'ti-shield-check', label: 'Garantie décennale' },
  { icone: 'ti-star',         label: '+150 chantiers réalisés' },
  { icone: 'ti-certificate',  label: 'Artisans qualifiés RGE' },
]
</script>

<style scoped>
.contact-info {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

/* Badge réactivité */
.badge-reactivite {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: var(--color-primary-light);
  border: 1px solid var(--color-primary-mid);
  color: var(--color-primary);
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 10px 16px;
  border-radius: var(--radius-md);
  align-self: flex-start;
}

.badge-reactivite .ti {
  font-size: 16px;
  color: #F59E0B;
}

/* Bloc texte */
.info-block__title {
  font-size: 1.1875rem;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.02em;
  margin-bottom: 6px;
}

.info-block__sub {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}

/* Coordonnées */
.coords {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.coord {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.coord__icon {
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  background-color: var(--color-primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.coord__icon .ti {
  font-size: 18px;
  color: var(--color-primary);
}

.coord__label {
  display: block;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-light);
  margin-bottom: 3px;
}

.coord__value {
  display: block;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.4;
  transition: color var(--transition-fast);
}

a.coord__value:hover {
  color: var(--color-primary);
}

/* Trust block */
.trust-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 24px;
  border-top: 1px solid var(--color-border);
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.trust-item .ti {
  font-size: 16px;
  color: var(--color-primary);
}
</style>
