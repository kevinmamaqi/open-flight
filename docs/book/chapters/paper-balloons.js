import localizedCopy from "../../assets/copy/book/chapters/paper-balloons.json?v=7724033ed62a" with { type: "json" }
// The web activity and printable guide share these instructions.
export const balloonRoute = 'flying-objects/paper-balloons'
export const balloonArt = 'assets/objects/paper-balloon.svg'
export const balloonGuidePath = (paper, lang) => 'assets/objects/paper-balloons-' + paper + '-' + lang + '.pdf'
/** Photographs of the real places and objects the lesson cites (book/photos.js). `places` follows history.places. */
export const balloonPhotos = {
  opener: 'kamihinokinai-snow',
  buoyancy: 'hot-air-balloon',
  history: 'montgolfier-1783',
  places: ['pingxi-lanterns', 'kamihinokinai-lantern', 'cantoya-balloon', 'betanzos-balloon'],
  today: 'kamifusen',
}
/** Translation state, as each written chapter records it. */
export const balloonReview = { es: 'needs-native-review', ru: 'needs-native-review' }

export const balloonText = localizedCopy["balloonText"]

const sources = [
  {
    "id": "pingxi",
    "url": "https://taiwangods.moi.gov.tw/html/landscape_EN/1_0011.aspx?i=6"
  },
  {
    "id": "gusmao",
    "url": "https://tesourosdigitaiseuropeus.dglab.gov.pt/2021/06/18/edt3-a-priestly-project-to-fly/"
  },
  {
    "id": "montgolfier",
    "url": "https://www.si.edu/object/nasm_A19680097000"
  },
  {
    "id": "semboku",
    "url": "https://www.city.semboku.akita.jp/en/sightseeing/spot/06_kamifuusen.html"
  },
  {
    "id": "cantoya",
    "url": "https://sic.cultura.gob.mx/ficha.php?table=festival&table_id=936"
  },
  {
    "id": "buoyancy",
    "url": "https://www.grc.nasa.gov/www/k-12/WindTunnel/Activities/buoy_Archimedes.html"
  },
  {
    "id": "fold",
    "url": "https://www.amnh.org/content/download/262065/4454040/file/waterbomb-origami.pdf"
  },
  {
    "id": "aerocene",
    "url": "https://aerocene.org/museo-aero-solar/"
  },
  {
    "id": "kamifusen",
    "url": "https://doi.org/10.1063/PT.3.3437"
  },
  {
    "id": "betanzos",
    "url": "https://festasdesanroquebetanzos.gal/es/historia/"
  },
  {
    "id": "bimana",
    "url": "https://www.bimanafx.com/acerca-de-bimana-fx/"
  }
]

export const balloonReferences = lang => ({
  id: 'paper-balloons',
  references: sources.map((source, index) => ({ ...source, label: balloonText[lang].sourceLabels[index] })),
})
