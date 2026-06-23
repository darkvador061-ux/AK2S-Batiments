<template>

  <!-- État succès -->
  <div v-if="state === 'success'" class="form-success" role="alert" aria-live="polite">
    <div class="form-success__icon" aria-hidden="true">
      <i class="ti ti-circle-check"></i>
    </div>
    <h2>Message envoyé !</h2>
    <p>
      Merci <strong>{{ form.prenom }}</strong>, votre demande de devis a bien été reçue.
      On vous recontacte sous 48h au <strong>{{ form.tel }}</strong>.
    </p>
    <a href="/" class="btn btn--outline">
      <i class="ti ti-home" aria-hidden="true"></i>
      Retour à l'accueil
    </a>
  </div>

  <!-- Formulaire -->
  <form
    v-else
    ref="formEl"
    class="contact-form"
    novalidate
    @submit.prevent="onSubmit"
    aria-label="Formulaire de demande de devis"
  >
    <!-- Honeypot anti-spam — caché aux humains, visible aux bots -->
    <input type="text" name="_gotcha" tabindex="-1" aria-hidden="true" style="display:none" />

    <!-- ── Groupe 1 : Votre projet ── -->
    <fieldset class="form-group">
      <legend class="form-group__legend">
        <span class="form-group__num" aria-hidden="true">01</span>
        Quel est votre projet ?
        <span class="required-star" aria-label="champ obligatoire">*</span>
      </legend>

      <div class="radio-grid" role="group" aria-label="Type de projet">
        <label
          v-for="opt in projets"
          :key="opt.value"
          class="radio-card"
          :class="{ 'radio-card--selected': form.projet === opt.value }"
        >
          <input
            type="radio"
            name="projet"
            :value="opt.value"
            v-model="form.projet"
            class="sr-only"
            required
          />
          <i :class="`ti ${opt.icone}`" aria-hidden="true"></i>
          <span>{{ opt.label }}</span>
          <i class="ti ti-check radio-card__check" aria-hidden="true"></i>
        </label>
      </div>
      <p v-if="errors.projet" class="field-error" role="alert">{{ errors.projet }}</p>
    </fieldset>

    <!-- ── Groupe 2 : Le lieu ── -->
    <fieldset class="form-group">
      <legend class="form-group__legend">
        <span class="form-group__num" aria-hidden="true">02</span>
        Votre projet concerne…
        <span class="required-star" aria-label="champ obligatoire">*</span>
      </legend>

      <div class="radio-grid radio-grid--3" role="group" aria-label="Type de lieu">
        <label
          v-for="opt in lieux"
          :key="opt.value"
          class="radio-card"
          :class="{ 'radio-card--selected': form.lieu === opt.value }"
        >
          <input
            type="radio"
            name="lieu"
            :value="opt.value"
            v-model="form.lieu"
            class="sr-only"
            required
          />
          <i :class="`ti ${opt.icone}`" aria-hidden="true"></i>
          <span>{{ opt.label }}</span>
          <i class="ti ti-check radio-card__check" aria-hidden="true"></i>
        </label>
      </div>
      <p v-if="errors.lieu" class="field-error" role="alert">{{ errors.lieu }}</p>
    </fieldset>

    <!-- ── Groupe 3 : Le chantier ── -->
    <fieldset class="form-group">
      <legend class="form-group__legend">
        <span class="form-group__num" aria-hidden="true">03</span>
        Votre chantier
      </legend>

      <div class="fields-row">
        <div class="field">
          <label for="surface" class="field-label">
            Surface estimée
            <span class="field-optional">(optionnel)</span>
          </label>
          <div class="field-input-wrap">
            <input
              id="surface"
              type="number"
              name="surface"
              v-model="form.surface"
              min="1"
              max="9999"
              placeholder="ex: 45"
              class="field-input"
            />
            <span class="field-suffix" aria-hidden="true">m²</span>
          </div>
        </div>

        <div class="field">
          <label for="localisation" class="field-label">
            Localisation du chantier
            <span class="required-star" aria-label="obligatoire">*</span>
          </label>
          <input
            id="localisation"
            type="text"
            name="localisation"
            v-model="form.localisation"
            placeholder="Code postal ou ville"
            class="field-input"
            :class="{ 'field-input--error': errors.localisation }"
            required
          />
          <p v-if="errors.localisation" class="field-error" role="alert">{{ errors.localisation }}</p>
        </div>
      </div>

      <div class="field">
        <label for="description" class="field-label">
          Description de vos besoins
          <span class="field-optional">(optionnel)</span>
        </label>
        <textarea
          id="description"
          name="description"
          v-model="form.description"
          rows="4"
          placeholder="État actuel des supports, contraintes d'accès, délais souhaités…"
          class="field-input field-input--textarea"
        ></textarea>
      </div>
    </fieldset>

    <!-- ── Groupe 4 : Vos coordonnées ── -->
    <fieldset class="form-group">
      <legend class="form-group__legend">
        <span class="form-group__num" aria-hidden="true">04</span>
        Vos coordonnées
      </legend>

      <div class="fields-row">
        <div class="field">
          <label for="prenom" class="field-label">
            Prénom <span class="required-star" aria-label="obligatoire">*</span>
          </label>
          <input
            id="prenom"
            type="text"
            name="prenom"
            v-model="form.prenom"
            autocomplete="given-name"
            placeholder="Jean"
            class="field-input"
            :class="{ 'field-input--error': errors.prenom }"
            required
          />
          <p v-if="errors.prenom" class="field-error" role="alert">{{ errors.prenom }}</p>
        </div>

        <div class="field">
          <label for="nom" class="field-label">
            Nom <span class="required-star" aria-label="obligatoire">*</span>
          </label>
          <input
            id="nom"
            type="text"
            name="nom"
            v-model="form.nom"
            autocomplete="family-name"
            placeholder="Dupont"
            class="field-input"
            :class="{ 'field-input--error': errors.nom }"
            required
          />
          <p v-if="errors.nom" class="field-error" role="alert">{{ errors.nom }}</p>
        </div>
      </div>

      <div class="fields-row">
        <div class="field">
          <label for="tel" class="field-label">
            Téléphone <span class="required-star" aria-label="obligatoire">*</span>
          </label>
          <input
            id="tel"
            type="tel"
            name="tel"
            v-model="form.tel"
            autocomplete="tel"
            placeholder="06 12 34 56 78"
            class="field-input"
            :class="{ 'field-input--error': errors.tel }"
            required
          />
          <p v-if="errors.tel" class="field-error" role="alert">{{ errors.tel }}</p>
        </div>

        <div class="field">
          <label for="email" class="field-label">
            Adresse e-mail <span class="required-star" aria-label="obligatoire">*</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            v-model="form.email"
            autocomplete="email"
            placeholder="jean.dupont@email.fr"
            class="field-input"
            :class="{ 'field-input--error': errors.email }"
            required
          />
          <p v-if="errors.email" class="field-error" role="alert">{{ errors.email }}</p>
        </div>
      </div>
    </fieldset>

    <!-- Erreur d'envoi -->
    <p v-if="state === 'error'" class="submit-error" role="alert">
      <i class="ti ti-alert-circle" aria-hidden="true"></i>
      Une erreur est survenue. Réessayez ou appelez-nous directement au 06 74 68 29 86.
    </p>

    <!-- Bouton submit -->
    <div class="form-footer">
      <button
        type="submit"
        class="btn btn--primary btn--lg"
        :disabled="state === 'submitting'"
      >
        <i
          :class="state === 'submitting' ? 'ti ti-loader-2 spin' : 'ti ti-send'"
          aria-hidden="true"
        ></i>
        {{ state === 'submitting' ? 'Envoi en cours…' : 'Envoyer ma demande' }}
      </button>
      <p class="form-footer__mention">
        <i class="ti ti-lock" aria-hidden="true"></i>
        Données confidentielles — jamais transmises à des tiers.
      </p>
    </div>

  </form>

</template>

<script setup>
import { reactive, ref } from 'vue'

const formEl = ref(null)
const state  = ref('idle') // idle | submitting | success | error

const form = reactive({
  projet:      '',
  lieu:        '',
  surface:     '',
  localisation: '',
  description: '',
  prenom:      '',
  nom:         '',
  tel:         '',
  email:       '',
})

const errors = reactive({
  projet:      '',
  lieu:        '',
  localisation: '',
  prenom:      '',
  nom:         '',
  tel:         '',
  email:       '',
})

const projets = [
  { value: 'peinture',    label: 'Peinture & Décoration',    icone: 'ti-brush' },
  { value: 'platerie',    label: 'Plâtrerie & Isolation',    icone: 'ti-layers' },
  { value: 'revetements', label: 'Revêtements Sols/Murs',   icone: 'ti-grid-pattern' },
  { value: 'renovation',  label: 'Rénovation Complète',      icone: 'ti-home-check' },
]

const lieux = [
  { value: 'appartement', label: 'Appartement',         icone: 'ti-building' },
  { value: 'maison',      label: 'Maison',               icone: 'ti-home' },
  { value: 'local',       label: 'Local / Bureau',       icone: 'ti-building-store' },
]

const validate = () => {
  let ok = true
  const required = [
    ['projet',       'Sélectionnez un type de projet.'],
    ['lieu',         'Sélectionnez un type de lieu.'],
    ['localisation', 'Indiquez la localisation du chantier.'],
    ['prenom',       'Votre prénom est requis.'],
    ['nom',          'Votre nom est requis.'],
    ['tel',          'Votre numéro de téléphone est requis.'],
    ['email',        'Votre adresse e-mail est requise.'],
  ]
  for (const [field, msg] of required) {
    errors[field] = form[field].trim() ? '' : msg
    if (errors[field]) ok = false
  }
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Format d'e-mail invalide."
    ok = false
  }
  return ok
}

const onSubmit = async () => {
  if (!validate()) return

  state.value = 'submitting'
  try {
    const res  = await fetch('/send.php', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(formEl.value),
    })
    const data = await res.json()
    state.value = data.ok ? 'success' : 'error'
  } catch {
    state.value = 'error'
  }
}
</script>

<style scoped>
/* ── Succès ── */
.form-success {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: 48px 40px;
  background-color: var(--color-primary-light);
  border: 1px solid var(--color-primary-mid);
  border-radius: var(--radius-lg);
}

.form-success__icon .ti {
  font-size: 48px;
  color: var(--color-primary);
}

.form-success h2 {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.02em;
}

.form-success p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  max-width: 420px;
}

/* ── Formulaire ── */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

/* ── Groupe champs ── */
.form-group {
  border: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group__legend {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.01em;
  margin-bottom: 4px;
}

.form-group__num {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background-color: var(--color-primary);
  color: #fff;
  font-size: 0.6875rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.required-star {
  color: #EF4444;
  font-weight: 700;
}

/* ── Radio cards ── */
.radio-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.radio-grid--3 {
  grid-template-columns: repeat(3, 1fr);
}

.radio-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 14px 16px;
  background-color: var(--color-bg);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition:
    border-color var(--transition-fast),
    background-color var(--transition-fast),
    box-shadow var(--transition-fast);
  user-select: none;
}

.radio-card:hover {
  border-color: var(--color-primary-mid);
  background-color: var(--color-primary-light);
}

.radio-card--selected {
  border-color: var(--color-primary);
  background-color: var(--color-primary-light);
  box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.1);
}

.radio-card .ti:first-child {
  font-size: 20px;
  color: var(--color-text-muted);
  transition: color var(--transition-fast);
}

.radio-card--selected .ti:first-child {
  color: var(--color-primary);
}

.radio-card span {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-muted);
  line-height: 1.3;
  transition: color var(--transition-fast);
}

.radio-card--selected span {
  color: var(--color-primary);
}

.radio-card__check {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 15px;
  color: var(--color-primary);
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.radio-card--selected .radio-card__check {
  opacity: 1;
}

/* ── Champs texte ── */
.fields-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text);
}

.field-optional {
  font-weight: 400;
  color: var(--color-text-light);
  font-size: 0.8125rem;
}

.field-input {
  width: 100%;
  padding: 11px 14px;
  font-family: var(--font-family);
  font-size: 0.9375rem;
  color: var(--color-text);
  background-color: var(--color-bg);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: none;
  transition:
    border-color var(--transition-fast),
    box-shadow var(--transition-fast);
  -webkit-appearance: none;
}

.field-input::placeholder {
  color: var(--color-text-light);
}

.field-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.12);
}

.field-input--error {
  border-color: #EF4444;
  box-shadow: none;
}

.field-input--error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.12);
}

.field-input--textarea {
  resize: vertical;
  min-height: 112px;
  line-height: 1.6;
}

/* Champ surface avec suffixe m² */
.field-input-wrap {
  position: relative;
}

.field-input-wrap .field-input {
  padding-right: 40px;
}

.field-suffix {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-muted);
  pointer-events: none;
}

/* Erreurs inline */
.field-error {
  font-size: 0.8125rem;
  color: #EF4444;
  font-weight: 500;
}

/* Erreur envoi */
.submit-error {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  color: #DC2626;
  background-color: #FEF2F2;
  border: 1px solid #FECACA;
  padding: 12px 16px;
  border-radius: var(--radius-md);
}

/* Submit */
.btn--lg {
  padding: 14px 28px;
  font-size: 1rem;
}

.form-footer {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-footer__mention {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: var(--color-text-light);
}

.form-footer__mention .ti {
  font-size: 14px;
}

/* Loader spin */
.spin {
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Accessibilité */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Mobile */
@media (max-width: 540px) {
  .radio-grid,
  .radio-grid--3,
  .fields-row {
    grid-template-columns: 1fr;
  }
}
</style>
