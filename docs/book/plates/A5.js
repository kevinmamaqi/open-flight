import localizedCopy from "../../assets/copy/book/plates/A5.json?v=7724033ed62a" with { type: "json" }
// Plate A5 · Needle, Open Flight's version of the Red Dart by Lazar Krstić. Content contract: ../README.md.
// Numbers come from figures/airplane-balance.js (A4, cut border, 80 g/m²): estimates, not measurements.
// Facts and sources: docs/research/unusual-flyer-sources.md. Spanish (tú) and Russian (вы) need a native read.
import { references as shared } from './A-references.js?v=7724033ed62a'

export default {
  id: 'A5',
  model: 'red-dart',
  glance: [
    { label: localizedCopy["plate.glance.0.label"], value: localizedCopy["plate.glance.0.value"], state: 'estimate' },
    { label: localizedCopy["plate.glance.1.label"], value: localizedCopy["plate.glance.1.value"], state: null },
    { label: localizedCopy["plate.glance.2.label"], value: localizedCopy["plate.glance.2.value"], state: 'estimate' },
    { label: localizedCopy["plate.glance.3.label"], value: localizedCopy["plate.glance.3.value"], state: 'estimate' },
    { label: localizedCopy["plate.glance.4.label"], value: localizedCopy["plate.glance.4.value"], state: null },
    { label: localizedCopy["plate.glance.5.label"], value: localizedCopy["plate.glance.5.value"], state: 'estimate' },
  ],
  howItFlies: localizedCopy["plate.howItFlies"],
  why: localizedCopy["plate.why"],
  tryThis: localizedCopy["plate.tryThis"],
  references: [
    shared.forces, shared.cg, shared.gliders,
    {
      label: 'Red Bull · Red Bull Paper Wings World Final 2022 results',
      url: 'https://www.redbull.com/us-en/red-bull-paper-wings-world-final-results',
      note: localizedCopy["plate.references.3.note"],
    },
    {
      label: 'Guinness World Records · Farthest throw at the Red Bull Paper Plane Championship',
      url: 'https://www.guinnessworldrecords.com/world-records/729614-farthest-throw-at-the-red-bull-paper-plane-championship',
      note: localizedCopy["plate.references.4.note"],
    },
    {
      label: 'Foldable Flight · Red Dart tutorial (2022)',
      url: 'https://www.youtube.com/watch?v=4D6HZRaVFF8',
      note: localizedCopy["plate.references.5.note"],
    },
  ],
}
