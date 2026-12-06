import localizedCopy from "../../assets/copy/book/plates/A7.json?v=ce7d156b2efd" with { type: "json" }
// Plate A7 · Homecoming, Open Flight's version of the Crescent Boomerang flown by Seunghoon Lee. Content contract: ../README.md.
// Numbers come from figures/airplane-balance.js (A4, cut border, 80 g/m²): estimates, not measurements.
// Circle radius r = 2m / (ρ·S·CL) with ρ = 1.2 kg/m³ and CL 0.6–1.0.
// Facts and sources: docs/research/unusual-flyer-sources.md. Spanish (tú) and Russian (вы) need a native read.
import { references as shared } from './A-references.js?v=ce7d156b2efd'

export default {
  id: 'A7',
  model: 'crescent-boomerang',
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
    shared.forces, shared.elevator, shared.rotations,
    {
      label: 'Red Bull · Red Bull Paper Wings World Final 2022 results',
      url: 'https://www.redbull.com/int-en/red-bull-paper-wings-world-final-results',
      note: localizedCopy["plate.references.3.note"],
    },
    {
      label: 'WePlay · Boomerang plane (2018)',
      url: 'https://www.youtube.com/watch?v=qP8FrPScgos',
      note: localizedCopy["plate.references.4.note"],
    },
    {
      label: 'Foldable Flight · Crescent Boomerang tutorial (2022)',
      url: 'https://www.youtube.com/watch?v=PAp6CToFr3Y',
      note: localizedCopy["plate.references.5.note"],
    },
  ],
}
