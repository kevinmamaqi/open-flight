import localizedCopy from "./assets/copy/print-guide-content.json?v=f622ac1bf4f9" with { type: "json" }
// What the one-page quick guide says. Pure data in English, Spanish and Russian:
// the print export lays it out (packages/print-export/quick-guide.js).
// Nothing here is a flight or a measurement. Launch and trim lines come from
// book/flight-notes.js, with its note that they are not yet tested on this design.
import { resolvePlate, shortURL, designURL } from './print-and-play.js?v=f622ac1bf4f9'
import { flightNoteLabels, flightNotesFor } from './book/flight-notes.js?v=f622ac1bf4f9'
import { baselines } from './assets/atlas/baselines.js?v=f622ac1bf4f9'
import { planeCatalog } from './assets/planes/catalog.js?v=f622ac1bf4f9'
import { objects } from './assets/objects/activities.js?v=f622ac1bf4f9'

const w = (en, es, ru) => ({ en, es, ru })

export const guideCopy = {
  materials: localizedCopy["guideCopy.materials"],
  tally: localizedCopy["guideCopy.tally"],
  scan: localizedCopy["guideCopy.scan"],
  licence: localizedCopy["guideCopy.licence"],
  // Open Flight's art and text are CC BY-NC 4.0 (30 November 2026). A record plane's folds are derived
  // from its credited original, so they carry no Open Flight licence.
  recordLicence: localizedCopy["guideCopy.recordLicence"],
}

// Tools come from the sheets' own text: the K3 sheet (paper, clips, scoring pen, glue stick), the airplane
// sheets (scissors for the cut border) and the activity cards (objects).
const butterflyTools = localizedCopy["butterflyTools"]
const airplaneTools = {
  cut: localizedCopy["airplaneTools.cut"],
  whole: localizedCopy["airplaneTools.whole"],
}

/** The design's own name: the original fold name first, never the aircraft's. */
export function designName(plateId, lang) {
  const plate = resolvePlate(plateId)
  if (plate.chapter === 'airplanes') return planeCatalog.find(plane => plane.model_id === plate.model).name[lang]
  if (plate.chapter === 'butterflies') return baselines[plate.model].names[lang]
  return objects.find(object => object.id === plate.model)[lang].title
}

export function materialsFor(plateId, lang, edge = 'cut') {
  const plate = resolvePlate(plateId)
  if (plate.chapter === 'butterflies') return butterflyTools[lang]
  if (plate.chapter === 'airplanes') return airplaneTools[edge === 'whole' ? 'whole' : 'cut'][lang]
  return objects.find(object => object.id === plate.model)[lang].materials
}

/** Everything the quick guide prints for one design, in one language. */
export function quickGuideContent(plateId, lang, { edge = 'cut' } = {}) {
  const plate = resolvePlate(plateId)
  const notes = flightNotesFor(plate.model, lang, 3)
  const deltaTrial = plate.id === 'A4' && edge === 'cut'
  return {
    id: plate.id,
    model: plate.model,
    family: plate.chapter === 'airplanes' ? 'airplane' : plate.chapter === 'butterflies' ? 'butterfly' : 'object',
    name: designName(plate.id, lang),
    lineage: plate.lineage[lang],
    kind: plate.kind[lang],
    evidence: plate.evidence[lang],
    statusLine: [...new Set([...plate.kind[lang].split(' · '), ...plate.evidence[lang].split(' · ')])].join(' · '),
    materials: { label: guideCopy.materials[lang], text: materialsFor(plate.id, lang, edge) },
    launch: { label: flightNoteLabels.launch[lang], text: deltaTrial ? w(
      'Use the same launcher, line and gentle, level push. A: flat back edges. B: bend up 15 mm of each back edge near the body by about 2 mm. Alternate for five flights each; mark first floor contact. Keep slips and wall hits.',
      'Misma persona, línea e impulso suave y horizontal. A: bordes traseros planos. B: levanta unos 2 mm un tramo de 15 mm de cada borde junto al fuselaje. Alterna hasta hacer cinco vuelos por ajuste. Marca el primer contacto con el suelo; anota también los fallos.',
      'Один участник запускает с одной линии мягким горизонтальным толчком. A: кромки ровные. B: на участке 15 мм у корпуса подогните обе задние кромки вверх примерно на 2 мм. Чередуйте A и B, по пять запусков. Отмечайте первое касание пола и неудачные попытки.',
    )[lang] : notes.launch },
    trim: {
      label: flightNoteLabels.trim[lang],
      seeLabel: flightNoteLabels.see[lang],
      fixLabel: flightNoteLabels.fix[lang],
      rows: notes.trim,
      note: notes.note,
    },
    tallies: deltaTrial ? [
      w('A · Flat edges', 'A · Bordes planos', 'A · Ровные кромки')[lang],
      w('B · Raised edges', 'B · Bordes levantados', 'B · Подогнутые кромки')[lang],
    ] : plate.id === 'F2' ? [
      w('A · Full turns', 'A · Vueltas completas', 'A · Полные обороты')[lang],
      w('B · Full turns', 'B · Vueltas completas', 'B · Полные обороты')[lang],
    ] : [guideCopy.tally[lang]],
    scan: guideCopy.scan[lang],
    url: designURL(plate.id, lang),
    shortUrl: shortURL(plate.id, lang),
    licence: (planeCatalog.find(plane => plane.model_id === plate.model)?.record ? guideCopy.recordLicence : guideCopy.licence)[lang],
  }
}
