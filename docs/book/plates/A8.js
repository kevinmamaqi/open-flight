import localizedCopy from "../../assets/copy/book/plates/A8.json?v=7724033ed62a" with { type: "json" }
// Plate A8 · Snub Nose, Open Flight's version of the Sky King by Takuo Toda. Content contract: ../README.md.
// Numbers come from figures/airplane-balance.js (A4, cut border, 80 g/m²): estimates, not measurements.
// Facts and sources: docs/research/unusual-flyer-sources.md. Spanish (tú) and Russian (вы) need a native read.
import { references as shared } from './A-references.js?v=7724033ed62a'

export default {
  id: 'A8',
  model: 'sky-king',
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
    shared.forces, shared.cg, shared.elevator, shared.gliders, shared.wing,
    {
      label: 'WIRED (2009) · Takuo Toda folds the Sky King',
      url: 'https://www.youtube.com/watch?v=c1fXWVhd6dU',
      note: localizedCopy["plate.references.5.note"],
    },
    {
      label: 'Guinness World Records · Longest time flying a paper aircraft',
      url: 'https://www.guinnessworldrecords.com/world-records/longest-time-flying-a-paper-aircraft.html',
      note: localizedCopy["plate.references.6.note"],
    },
    {
      label: 'PPO · Sky King tutorial on A4 (2020)',
      url: 'https://www.youtube.com/watch?v=JV2aMbGtmZE',
      note: localizedCopy["plate.references.7.note"],
    },
  ],
}
