import localizedCopy from "../../assets/copy/book/plates/A6.json?v=11667e821c10" with { type: "json" }
// Plate A6 · Sky Raft, Open Flight's version of the Shaheen Shin credited to Shin Moo Joon. Content contract: ../README.md.
// Numbers come from figures/airplane-balance.js (A4, cut border, 80 g/m²): estimates, not measurements.
// Facts and sources: docs/research/unusual-flyer-sources.md. Spanish (tú) and Russian (вы) need a native read.
import { references as shared } from './A-references.js?v=11667e821c10'

export default {
  id: 'A6',
  model: 'shaheen-shin',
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
    shared.forces, shared.cg, shared.elevator, shared.gliders, shared.torres, shared.polhamus,
    {
      label: 'Guinness World Records · Longest time aloft at the Red Bull Paper Wings Championship',
      url: 'https://www.guinnessworldrecords.com/world-records/729617-longest-time-aloft-at-the-red-bull-paper-wings-championship',
      note: localizedCopy["plate.references.6.note"],
    },
    {
      label: 'Foldable Flight · Shaheen Shin tutorial (2022)',
      url: 'https://www.youtube.com/watch?v=lIBeQDtJLf4',
      note: localizedCopy["plate.references.7.note"],
    },
  ],
}
