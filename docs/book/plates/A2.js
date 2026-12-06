import localizedCopy from "../../assets/copy/book/plates/A2.json?v=f622ac1bf4f9" with { type: "json" }
// Plate A2 · Prairie Skipper, after the Douglas DC-3. Content contract: ../README.md.
// Numbers come from figures/airplane-balance.js (A4, cut border, 80 g/m²): estimates, not measurements.
// Spanish (tú) and Russian (вы) are drafts and need a native read before release.
// Editor: source the near-vertical airtime launch before adding it to print.
import { references as shared } from './A-references.js?v=f622ac1bf4f9'

export default {
  id: 'A2',
  model: 'douglas-dc3',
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
    shared.wing, shared.gliders, shared.cg,
    {
      label: 'Smithsonian National Air and Space Museum · Douglas DC-3',
      url: 'https://www.si.edu/object/nasm_A19530075000',
      note: localizedCopy["plate.references.3.note"],
    },
    shared.torres,
  ],
}
