import localizedCopy from "../../assets/copy/book/plates/B2.json?v=11667e821c10" with { type: "json" }
// Plate B2, Blue morpho. Spanish and Russian need a native read before release.
import { butterflyFlight, butterflyGlance, butterflyReferences } from './B-shared.js?v=11667e821c10'

export default {
  id: 'B2', model: 'morpho',
  glance: butterflyGlance('morpho'),
  howItFlies: butterflyFlight('morpho'),
  why: localizedCopy["plate.why"],
  tryThis: localizedCopy["plate.tryThis"],
  references: [
    { label: 'Natural History Museum, Spotlight: blue morpho', url: 'https://www.nhm.ac.uk/discover/spotlight-blue-morpho.html', note: localizedCopy["plate.references.0.note"] },
    { label: 'Área de Conservación Guanacaste, Morpho peleides', url: 'https://www.acguanacaste.ac.cr/bosque_seco_virtual/bs_web_page/paginas_de_especies/morpho_peleides.html', note: localizedCopy["plate.references.1.note"] },
    { label: 'Le Roy, C. et al. (2021). Adaptive evolution of flight in Morpho butterflies. Science 374: 1158–1162. doi:10.1126/science.abh2620', url: 'https://doi.org/10.1126/science.abh2620', note: localizedCopy["plate.references.2.note"] },
    ...butterflyReferences,
  ],
}
