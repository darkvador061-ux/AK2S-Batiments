<template>
  <footer class="site-footer" aria-label="Pied de page AK2S Bâtiments">
    <div class="container">

      <div class="footer__grid">

        <!-- Marque & description -->
        <div>
          <img src="/logo.png" alt="AK2S Bâtiments" class="footer__logo-img">
          <p class="footer__brand-desc">
            Artisans spécialisés en second œuvre : plâtrerie, carrelage,
            sol souple et peinture. Basés en Haute-Garonne, interventions
            dans toute la région toulousaine.
          </p>
        </div>

        <!-- Navigation rapide -->
        <div>
          <p class="footer__col-title">Navigation</p>
          <ul class="footer__links" role="list">
            <li><a href="/">Accueil</a></li>
            <li><a href="services.html">Services</a></li>

            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>

        <!-- Coordonnées -->
        <div>
          <p class="footer__col-title">Contact</p>

          <div class="footer__contact-item">
            <i class="ti ti-phone" aria-hidden="true"></i>
            <a href="tel:+33674682986">06 74 68 29 86</a>
          </div>

          <div class="footer__contact-item">
            <i class="ti ti-mail" aria-hidden="true"></i>
            <a href="mailto:ak2sbatiments@hotmail.com">ak2sbatiments@hotmail.com</a>
          </div>

          <div class="footer__contact-item">
            <i class="ti ti-map-pin" aria-hidden="true"></i>
            <address>
              L'Isle-en-Dodon<br>
              31230 Haute-Garonne, France
            </address>
          </div>
        </div>

      </div>

      <div class="footer__bottom">
        <p>© 2025 AK2S Bâtiments. Tous droits réservés.</p>
        <a href="mentions-legales.html">Mentions légales</a>
      </div>

    </div>
  </footer>
</template>

<script setup>
// Pas de logique — composant purement statique
</script>

<style scoped>
.site-footer {
  background-color: var(--color-darker);
  padding-block: 52px 28px;
  color: var(--color-text-light);
}

.footer__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
  margin-bottom: 44px;
}

.footer__logo-img {
  height: 40px;
  width: auto;
  display: block;
  margin-bottom: 10px;
  filter: brightness(0) invert(1);
}

.footer__brand-desc {
  font-size: 0.8125rem;
  line-height: 1.65;
  max-width: 280px;
}

.footer__col-title {
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #FFFFFF;
  margin-bottom: 16px;
}

.footer__links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer__links a {
  font-size: 0.875rem;
  transition: color var(--transition-fast);
}

.footer__links a:hover {
  color: #FFFFFF;
}

.footer__contact-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.875rem;
  margin-bottom: 12px;
}

.footer__contact-item .ti {
  font-size: 17px;
  color: #60A5FA;
  flex-shrink: 0;
  margin-top: 1px;
}

.footer__contact-item a {
  transition: color var(--transition-fast);
}

.footer__contact-item a:hover {
  color: #FFFFFF;
}

.footer__bottom {
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: space-between;
  align-items: center;
}

.footer__bottom p,
.footer__bottom a {
  font-size: 0.8125rem;
  transition: color var(--transition-fast);
}

.footer__bottom a:hover {
  color: #FFFFFF;
}

@media (min-width: 768px) {
  .footer__grid {
    grid-template-columns: 2fr 1fr 1.2fr;
  }
}
</style>
