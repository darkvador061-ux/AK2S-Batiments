<template>
  <header class="site-header" :class="{ 'is-scrolled': isScrolled }" id="site-header">
    <div class="container">
      <nav class="nav" aria-label="Navigation principale">

        <a href="/" class="nav__logo" aria-label="AK2S Bâtiments — retour accueil">
          <img :src="`${base}logo.png`" alt="AK2S Bâtiments" class="nav__logo-img">
        </a>

        <ul class="nav__links" role="list">
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              :aria-current="link.current ? 'page' : undefined"
            >{{ link.label }}</a>
          </li>
        </ul>

        <a href="tel:+33674682986" class="nav__phone">
          <i class="ti ti-phone" aria-hidden="true"></i>
          06 74 68 29 86
        </a>

        <a href="contact.html" class="btn btn--primary nav__cta">
          <i class="ti ti-file-text" aria-hidden="true"></i>
          Devis gratuit
        </a>

        <button
          class="nav__toggle"
          :class="{ 'is-open': menuOpen }"
          aria-label="Ouvrir le menu"
          :aria-expanded="String(menuOpen)"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </nav>
    </div>

    <div id="mobile-menu" class="mobile-menu" :class="{ 'is-open': menuOpen }">
      <ul class="mobile-menu__links" role="list">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            :aria-current="link.current ? 'page' : undefined"
            @click="menuOpen = false"
          >{{ link.label }}</a>
        </li>
      </ul>
      <div class="mobile-menu__actions">
        <a href="tel:+33674682986" class="btn btn--outline mobile-menu__call">
          <i class="ti ti-phone" aria-hidden="true"></i>
          06 74 68 29 86
        </a>
        <a href="contact.html" class="btn btn--primary mobile-menu__cta" @click="menuOpen = false">
          <i class="ti ti-file-text" aria-hidden="true"></i>
          Devis gratuit
        </a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const base = import.meta.env.BASE_URL
const isScrolled = ref(false)
const menuOpen = ref(false)

const path = window.location.pathname
const navLinks = [
  { href: '/',               label: 'Accueil',      current: path === '/' || path.endsWith('index.html') },
  { href: 'services.html',   label: 'Services',     current: path.includes('services') },

  { href: 'contact.html',    label: 'Contact',      current: path.includes('contact') },
]

const onScroll = () => {
  isScrolled.value = window.scrollY > 10
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-bg);
  border-bottom: 1px solid transparent;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.site-header.is-scrolled {
  border-bottom-color: var(--color-border);
  box-shadow: 0 1px 10px rgba(0, 0, 0, 0.06);
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  gap: 24px;
}

.nav__logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.nav__logo-img {
  height: 54px;
  width: auto;
  display: block;
}

.nav__links {
  display: none;
  align-items: center;
  gap: 28px;
}

.nav__links a {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-muted);
  transition: color var(--transition-fast);
}

.nav__links a:hover,
.nav__links a[aria-current="page"] {
  color: var(--color-text);
}

.nav__toggle {
  display: flex;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.nav__toggle span {
  display: block;
  width: 22px;
  height: 2px;
  background-color: var(--color-text);
  border-radius: 2px;
  transition: transform 200ms ease, opacity 200ms ease;
  transform-origin: center;
}

.nav__toggle.is-open span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
.nav__toggle.is-open span:nth-child(2) { opacity: 0; }
.nav__toggle.is-open span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

/* ── Mobile menu ── */
.mobile-menu {
  display: none;
  flex-direction: column;
  background-color: var(--color-bg);
  border-top: 1px solid var(--color-border);
  padding: 8px 20px 24px;
}

.mobile-menu.is-open {
  display: flex;
}

.mobile-menu__links {
  display: flex;
  flex-direction: column;
}

.mobile-menu__links a {
  display: block;
  padding: 14px 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text);
  border-bottom: 1px solid var(--color-border);
  transition: color var(--transition-fast);
}

.mobile-menu__links a:hover,
.mobile-menu__links a[aria-current="page"] {
  color: var(--color-primary);
}

.mobile-menu__actions {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mobile-menu__call {
  border-color: var(--color-border);
  color: var(--color-text);
}

.mobile-menu__cta {
  align-self: flex-start;
}

.nav__phone {
  display: none;
  align-items: center;
  gap: 7px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-muted);
  transition: color var(--transition-fast);
  white-space: nowrap;
}

.nav__phone:hover {
  color: var(--color-primary);
}

.nav__phone .ti {
  font-size: 16px;
  color: var(--color-primary);
}

.nav__cta {
  display: none;
}

@media (min-width: 768px) {
  .nav__links { display: flex; }
  .nav__toggle { display: none; }
  .mobile-menu { display: none !important; }
  .nav__phone { display: inline-flex; }
  .nav__cta { display: inline-flex; }
}
</style>
