import localizedCopy from "../../assets/copy/book/plates/B1.json?v=11667e821c10" with { type: "json" }
// Plate B1, Monarch. Spanish and Russian need a native read before release.
import { butterflyFlight, butterflyGlance, butterflyReferences } from './B-shared.js?v=11667e821c10'

export default {
  id: 'B1', model: 'monarch',
  glance: butterflyGlance('monarch'),
  howItFlies: butterflyFlight('monarch'),
  why: localizedCopy["plate.why"],
  tryThis: localizedCopy["plate.tryThis"],
  references: [
    { label: 'U.S. Fish & Wildlife Service, Monarch (Danaus plexippus)', url: 'https://www.fws.gov/species/monarch-danaus-plexippus', note: localizedCopy["plate.references.0.note"] },
    { label: 'CONABIO, La travesía de la monarca', url: 'https://biomx.biodiversidad.gob.mx/especies/espPrioritaria/monarca/travesia', note: localizedCopy["plate.references.1.note"] },
    { label: 'Gibo, D. L. & Pallett, M. J. (1979). Soaring flight of monarch butterflies during the late summer migration in southern Ontario. Can. J. Zool. 57: 1393–1401', url: 'https://doi.org/10.1139/z79-180', note: localizedCopy["plate.references.2.note"] },
    ...butterflyReferences,
  ],
}
