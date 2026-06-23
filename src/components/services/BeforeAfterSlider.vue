<template>
  <section class="avant-apres" aria-labelledby="slider-title">
    <div class="container">
      <span class="section-label">La transformation</span>
      <h2 id="slider-title">La différence AK2S</h2>
      <p class="slider-desc">
        Du chantier brut à la finition impeccable — glissez pour comparer.
      </p>
    </div>

    <div
      ref="wrap"
      class="slider-wrap"
      @pointerdown="startDrag"
      @pointermove="onDrag"
      @pointerup="stopDrag"
      @pointercancel="stopDrag"
      @pointerleave="stopDrag"
      aria-label="Comparaison avant / après chantier AK2S"
      role="img"
    >
      <!-- Image Après (arrière-plan) -->
      <img
        class="slide-img slide-img--apres"
        :src="apres"
        alt="Après travaux AK2S — finition impeccable"
        draggable="false"
      />

      <!-- Image Avant (clippée) -->
      <img
        class="slide-img slide-img--avant"
        :src="avant"
        alt="Avant travaux — chantier en cours"
        :style="{ clipPath: `inset(0 ${100 - pct}% 0 0)` }"
        draggable="false"
      />

      <!-- Handle -->
      <div class="handle" :style="{ left: pct + '%' }" aria-hidden="true">
        <div class="handle-line" />
        <div class="handle-circle">
          <i class="ti ti-arrows-horizontal"></i>
        </div>
      </div>

      <!-- Labels -->
      <span class="slide-label slide-label--avant" aria-hidden="true">Avant</span>
      <span class="slide-label slide-label--apres" aria-hidden="true">Après</span>
    </div>

    <p class="slider-caption">Exemples de réalisations AK2S Bâtiments — L'Isle-en-Dodon</p>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const base = import.meta.env.BASE_URL
const avant  = base + '/avant.jpg'
const apres  = base + '/apres.jpg'

const wrap    = ref(null)
const pct     = ref(50)
const dragging = ref(false)

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

const updatePct = (clientX) => {
  const rect = wrap.value.getBoundingClientRect()
  pct.value = clamp(((clientX - rect.left) / rect.width) * 100, 2, 98)
}

const startDrag = (e) => {
  dragging.value = true
  wrap.value.setPointerCapture(e.pointerId)
  updatePct(e.clientX)
}

const onDrag = (e) => {
  if (!dragging.value) return
  updatePct(e.clientX)
}

const stopDrag = () => { dragging.value = false }
</script>

<style scoped>
.avant-apres {
  padding-top: var(--section-padding);
  padding-bottom: 0;
  background-color: var(--color-bg);
}

.avant-apres .container {
  padding-bottom: 40px;
}

.avant-apres h2 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-text);
  margin-bottom: 10px;
}

.slider-desc {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

/* ── Slider ── */
.slider-wrap {
  position: relative;
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  cursor: col-resize;
  user-select: none;
  touch-action: none;
}

.slide-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.slide-img--avant {
  /* clip-path controlled by binding */
  z-index: 1;
}

/* ── Handle ── */
.handle {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 10;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.handle-line {
  flex: 1;
  width: 2px;
  background-color: #ffffff;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.4);
}

.handle-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #ffffff;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.handle-circle .ti {
  font-size: 20px;
  color: var(--color-primary);
}

/* ── Labels ── */
.slide-label {
  position: absolute;
  top: 20px;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #ffffff;
  background-color: rgba(0, 0, 0, 0.45);
  padding: 5px 12px;
  border-radius: 100px;
  z-index: 5;
  pointer-events: none;
}

.slide-label--avant { left: 20px;  z-index: 6; }
.slide-label--apres { right: 20px; }

/* ── Caption ── */
.slider-caption {
  text-align: center;
  font-size: 0.75rem;
  color: var(--color-text-light);
  padding: 16px 20px 0;
}
</style>
