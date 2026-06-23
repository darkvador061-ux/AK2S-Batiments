// Photos de la galerie affichées sur la page d'accueil (4 photos).
// TODO : remplacer les légendes par les descriptions exactes des chantiers
//        dès que le client indique quel chantier correspond à chaque photo.
// TODO : confirmer si "parquet-chevrons" est une photo AK2S ou stock.

const base = import.meta.env.BASE_URL

export const galerie = [
  {
    id: 'salle-de-bain',
    photo: base + '/481204017_1217383993220668_5356815404539593045_n.jpg',
    alt: 'Salle de bain rénovée — carrelage effet marbre et baignoire îlot',
    legende: 'Salle de bain — Carrelage marbre',
  },
  {
    id: 'mezzanine',
    photo: base + '/184658743_1143502896123808_6999664684779800948_n.jpg',
    alt: 'Mezzanine commerciale — plâtrerie, peinture et sol souple',
    legende: 'Mezzanine commerciale — Plâtrerie & peinture',
  },
  {
    id: 'bureaux-moquette',
    photo: base + '/33962112_415788282228610_3545692981149302784_n.jpg',
    alt: 'Rénovation bureaux — pose moquette dalles modulaires',
    legende: 'Bureaux — Sol souple moquette',
  },
  {
    id: 'parquet-chevrons',
    // TODO: confirmer si photo AK2S ou stock — remplacer si stock
    photo: base + '/488601751_2073912036416218_6625641369049656661_n.jpg',
    alt: 'Salon — parquet chevrons bois massif',
    legende: 'Salon — Parquet chevrons',
  },
]
