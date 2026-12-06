import localizedCopy from "../../assets/copy/book/plates/A4.json?v=ce7d156b2efd" with { type: "json" }
// Plate A4 · Delta Comet, after the Tupolev Tu-144. Content contract: ../README.md.
// The fold is the traditional paper dart; nobody knows who folded it first. Open Flight drew it
// to scale and added 4 mm tips. Numbers come from figures/airplane-balance.js (A4, cut border,
// 80 g/m²): estimates, not measurements. Records belong to the contests chapter, not here.
// Spanish (tú) and Russian (вы) are drafts and need a native read before release.
// Editor: replace the general source for the Tu-144 elevons and canards with a primary source before print.
import { references as shared } from './A-references.js?v=ce7d156b2efd'

export default {
  id: 'A4',
  model: 'tupolev-tu144',
  glance: [
    { label: localizedCopy["plate.glance.0.label"], value: localizedCopy["plate.glance.0.value"], state: 'estimate' },
    { label: localizedCopy["plate.glance.1.label"], value: localizedCopy["plate.glance.1.value"], state: null },
    { label: localizedCopy["plate.glance.2.label"], value: localizedCopy["plate.glance.2.value"], state: 'estimate' },
    { label: localizedCopy["plate.glance.3.label"], value: localizedCopy["plate.glance.3.value"], state: 'estimate' },
    { label: localizedCopy["plate.glance.4.label"], value: localizedCopy["plate.glance.4.value"], state: 'estimate' },
    { label: localizedCopy["plate.glance.5.label"], value: localizedCopy["plate.glance.5.value"], state: null },
  ],
  howItFlies: localizedCopy["plate.howItFlies"],
  why: localizedCopy["plate.why"],
  tryThis: localizedCopy["plate.tryThis"],
  references: [
    shared.elevator, shared.cg, shared.exploratorium,
    {
      label: 'NASA Technical Reports Server · Tu-144 flight research',
      url: 'https://ntrs.nasa.gov/api/citations/20000052206/downloads/20000052206.pdf',
      note: localizedCopy["plate.references.3.note"],
    },
    {
      label: 'Technik Museum Sinsheim · Tupolev Tu-144',
      url: 'https://www.technik-museum.de/en/discover/exhibits/tupolev-tu-144/',
      note: localizedCopy["plate.references.4.note"],
    },
    shared.polhamus,
  ],
}
