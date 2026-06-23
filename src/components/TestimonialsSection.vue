<template>
  <section class="testimonials" aria-labelledby="testimonials-title">
    <div class="container">

      <div class="testimonials__header">
        <span class="section-label">Témoignages</span>
        <h2 id="testimonials-title" class="testimonials__title">
          Ce que disent nos clients
        </h2>
        <p class="testimonials__sub">
          <strong>4,7 / 5</strong> sur Google · 23 avis vérifiés
        </p>
      </div>

      <div class="testimonials__grid">
        <article v-for="t in testimonials" :key="t.name" class="testimonial-card">
          <div class="testimonial-card__stars" aria-label="5 étoiles sur 5">
            <i v-for="n in 5" :key="n" class="ti ti-star-filled" aria-hidden="true"></i>
          </div>
          <blockquote class="testimonial-card__text">
            "{{ t.text }}"
          </blockquote>
          <footer class="testimonial-card__footer">
            <div class="testimonial-card__author">
              <div class="testimonial-card__avatar" aria-hidden="true">
                {{ t.name[0].toUpperCase() }}
              </div>
              <div>
                <p class="testimonial-card__name">{{ t.name }}</p>
                <p class="testimonial-card__meta">{{ t.meta }}</p>
              </div>
            </div>
            <div class="testimonial-card__source" aria-label="Avis Google">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span>Google</span>
            </div>
          </footer>
        </article>
      </div>

      <div class="testimonials__cta">
        <a
          href="https://www.google.com/search?q=AK2S+BATIMENTS&ludocid=15048816571166298904#lkt=LocalPoiReviews"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--outline"
        >
          Voir tous les avis Google
          <i class="ti ti-external-link" aria-hidden="true"></i>
        </a>
      </div>

    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    name: 'Thibault',
    text: 'Merci pour la rénovation globale (sols, peintures, faïence SDB, chape extérieure). Très bon suivi avant, pendant et après chantier. Retouches effectuées sans difficulté. Je recommande.',
    meta: 'Rénovation complète · Local Guide',
  },
  {
    name: 'Zidorine',
    text: 'Artisan sérieux, réactif et patient. Travail rapide et très soigné. Finitions impeccables. Prix très raisonnable. Livraison en temps et en heure. Nous sommes plus que satisfaits et le recommandons chaudement.',
    meta: 'Travaux intérieurs',
  },
  {
    name: 'Florent C.',
    text: 'Très bon professionnel. Pour le devis, a su nous guider pour nous proposer les meilleurs matériaux sans chercher à faire du chiffre. Pour les travaux : ponctuel, rapide, efficace et propre.',
    meta: 'Pose de revêtement',
  },
  {
    name: 'HSBWEB',
    text: 'Je suis absolument ravi des services de AK2S Bâtiments ! Ils ont refait le sol de ma maison et le résultat est tout simplement exceptionnel. L\'équipe a fait preuve d\'un professionnalisme remarquable du début à la fin.',
    meta: 'Revêtement de sol',
  },
  {
    name: 'Lucien D.',
    text: 'Entreprise au top, qualité des prestations parfaite. Je recommande.',
    meta: 'Travaux second œuvre',
  },
  {
    name: 'Xavier D.',
    text: 'Prestation de qualité à de nombreuses reprises.',
    meta: 'Client fidèle',
  },
]
</script>

<style scoped>
.testimonials {
  background-color: var(--color-bg-alt);
  padding-block: var(--section-padding);
}

.testimonials__header {
  text-align: center;
  margin-bottom: 52px;
}

.testimonials__title {
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
  margin-top: 12px;
  margin-bottom: 12px;
}

.testimonials__sub {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

.testimonials__sub strong {
  color: var(--color-text);
}

.testimonials__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.testimonial-card {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: box-shadow 200ms ease, transform 200ms ease;
}

.testimonial-card:hover {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.testimonial-card__stars {
  display: flex;
  gap: 3px;
  color: #F59E0B;
  font-size: 16px;
}

.testimonial-card__text {
  font-size: 0.9375rem;
  line-height: 1.7;
  color: var(--color-text);
  flex: 1;
  margin: 0;
  font-style: italic;
}

.testimonial-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border);
}

.testimonial-card__author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.testimonial-card__avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
  font-size: 0.875rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.testimonial-card__name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.testimonial-card__meta {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin: 2px 0 0;
}

.testimonial-card__source {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.testimonials__cta {
  text-align: center;
  margin-top: 44px;
}

@media (min-width: 640px) {
  .testimonials__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .testimonials__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
