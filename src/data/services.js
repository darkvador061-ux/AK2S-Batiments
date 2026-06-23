// Données des 4 services AK2S Bâtiments.
// Modifier ici pour mettre à jour les cartes sur la page d'accueil
// et (plus tard) la page Services complète.

const base = import.meta.env.BASE_URL

export const services = [
  {
    id: 'platerie',
    titre: 'Plâtrerie',
    description: 'Cloisons, doublages, faux-plafonds et enduits.',
    photo: base + '/184658743_1143502896123808_6999664684779800948_n.jpg',
    photoAlt: 'Chantier plâtrerie AK2S — mezzanine commerciale finitions',
    icone: 'ti-hammer',
    lien: 'services.html#platerie',
  },
  {
    id: 'carrelage',
    titre: 'Carrelage',
    description: 'Sols et murs, grès cérame, faïence, marbre.',
    photo: base + '/481204017_1217383993220668_5356815404539593045_n.jpg',
    photoAlt: 'Chantier carrelage AK2S — salle de bain carrelage marbre',
    icone: 'ti-grid-pattern',
    lien: 'services.html#carrelage',
  },
  {
    id: 'sol-souple',
    titre: 'Sol Souple',
    description: 'Vinyle, moquette, parquet flottant, linoléum.',
    photo: base + '/33962112_415788282228610_3545692981149302784_n.jpg',
    photoAlt: 'Chantier sol souple AK2S — bureaux pose moquette dalles',
    icone: 'ti-layout-bottombar',
    lien: 'services.html#sol-souple',
  },
  {
    id: 'peinture',
    // TODO: remplacer photo par une vraie réalisation peinture AK2S (actuelle = stock)
    titre: 'Peinture',
    description: 'Peinture décorative, lessivable, laque et effets matières.',
    photo: base + '/488648985_2073917413082347_7560691523779605854_n.jpg',
    photoAlt: 'Chantier peinture AK2S — intérieur contemporain',
    icone: 'ti-brush',
    lien: 'services.html#peinture',
  },
]
