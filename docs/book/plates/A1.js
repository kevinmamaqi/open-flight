import localizedCopy from "../../assets/copy/book/plates/A1.json?v=ce7d156b2efd" with { type: "json" }
// Plate A1 · Upper Deck, after the Boeing 747. Content contract: ../README.md.
// Numbers come from figures/airplane-balance.js (A4, cut border, 80 g/m²): estimates, not measurements.
// Spanish (tú) and Russian (вы) are drafts and need a native read before release.
// Editor: check the cargo-nose sentence against a Museum of Flight or Boeing source before print.
import { references as shared } from './A-references.js?v=ce7d156b2efd'

export default {
  id: 'A1',
  model: 'boeing-747',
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
    shared.forces, shared.cg, shared.elevator, shared.gliders, shared.exploratorium,
    {
      label: 'The Museum of Flight · Boeing 747-121',
      url: 'https://www.museumofflight.org/exhibits-and-events/aircraft/boeing-747-121',
      note: localizedCopy["plate.references.5.note"],
    },
    shared.torres, shared.polhamus,
  ],
}
