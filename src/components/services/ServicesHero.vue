<template>
  <section
    class="services-hero"
    :style="{ backgroundPosition: `calc(50% + ${offset.x}px) calc(50% + ${offset.y}px)` }"
    @mousemove="onMouseMove"
    aria-label="Nos prestations"
  >
    <div class="container">
      <span class="section-label">Nos prestations</span>
      <h1 class="hero-title">
        De la préparation<br>
        à la finition :<br>
        <em>des prestations sur-mesure.</em>
      </h1>
      <p class="hero-sub">
        Plâtrerie, peinture, carrelage, revêtements de sols — chaque
        chantier traité avec la même rigueur, du bâchage initial
        à la réception finale.
      </p>
      <div class="hero-actions">
        <a href="#metiers" class="btn btn--primary">
          Découvrir nos métiers
          <i class="ti ti-arrow-down" aria-hidden="true"></i>
        </a>
        <a href="contact.html" class="btn btn--outline-white">
          <i class="ti ti-file-text" aria-hidden="true"></i>
          Devis gratuit
        </a>
      </div>
    </div>

    <div class="scroll-hint" aria-hidden="true">
      <span>Nos savoir-faire</span>
      <i class="ti ti-arrow-down"></i>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const offset = ref({ x: 0, y: 0 })

const onMouseMove = (e) => {
  offset.value = {
    x: ((e.clientX / window.innerWidth) - 0.5) * 20,
    y: ((e.clientY / window.innerHeight) - 0.5) * 20,
  }
}
</script>

<style scoped>
.services-hero {
  position: relative;
  min-height: 72vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background:
    radial-gradient(ellipse at 78% -10%, rgba(37, 99, 235, 0.65) 0%, transparent 52%),
    radial-gradient(ellipse at 8% 100%, rgba(30, 58, 138, 0.45) 0%, transparent 40%),
    #0F172A;
  transition: background-position 80ms linear;
  padding-block: var(--section-padding);
  overflow: hidden;
}

/* Accent circles décoratifs */
.services-hero::before,
.services-hero::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.services-hero::before {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(30, 58, 138, 0.06) 0%, transparent 70%);
  top: -200px;
  right: -100px;
}

.services-hero::after {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(30, 58, 138, 0.04) 0%, transparent 70%);
  bottom: -150px;
  left: -80px;
}

.container {
  position: relative;
  z-index: 1;
}

.section-label {
  margin-bottom: 16px;
  color: var(--color-accent-text);
}

.hero-title {
  font-size: clamp(2rem, 5.5vw, 3.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.07;
  color: #FFFFFF;
  margin-bottom: 20px;
  max-width: 680px;
}

.hero-title em {
  font-style: normal;
  color: var(--color-accent-text);
}

.hero-sub {
  font-size: 1.0625rem;
  color: rgba(255, 255, 255, 0.68);
  line-height: 1.65;
  max-width: 520px;
  margin-bottom: 36px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.scroll-hint {
  position: absolute;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.40);
  animation: bounce 2s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50%       { transform: translateX(-50%) translateY(5px); }
}
</style>
