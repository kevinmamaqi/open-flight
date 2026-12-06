import localizedCopy from "../../assets/copy/book/plates/A3.json?v=11667e821c10" with { type: "json" }
// Plate A3 · Tailwind, after the Ilyushin Il-62. Content contract: ../README.md.
// Numbers come from figures/airplane-balance.js (A4, cut border, 80 g/m²): estimates, not measurements.
// Spanish (tú) and Russian (вы) are drafts and need a native read before release.
// Editor: replace the tail-strut source (currently general knowledge) with an Ilyushin or museum source before print.
import { references as shared } from './A-references.js?v=11667e821c10'

export default {
  id: 'A3',
  model: 'ilyushin-il62',
  glance: [
    { label: localizedCopy["plate.glance.0.label"], value: localizedCopy["plate.glance.0.value"], state: 'estimate' },
    { label: localizedCopy["plate.glance.1.label"], value: localizedCopy["plate.glance.1.value"], state: null },
    { label: localizedCopy["plate.glance.2.label"], value: localizedCopy["plate.glance.2.value"], state: 'estimate' },
    { label: localizedCopy["plate.glance.3.label"], value: localizedCopy["plate.glance.3.value"], state: 'estimate' },
    { label: localizedCopy["plate.glance.4.label"], value: localizedCopy["plate.glance.4.value"], state: 'estimate' },
  ],
  howItFlies: localizedCopy["plate.howItFlies"],
  why: localizedCopy["plate.why"],
  tryThis: localizedCopy["plate.tryThis"],
  references: [
    shared.wing, shared.rotations, shared.cg,
    {
      label: 'State Aviation Museum, Kyiv · Il-62',
      url: 'https://aviamuseum.com.ua/ru/exposition/exposition/kb-ilyushina/173-il-62',
      note: localizedCopy["plate.references.3.note"],
    },
  ],
}
