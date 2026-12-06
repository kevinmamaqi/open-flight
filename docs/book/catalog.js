import localizedCopy from "../assets/copy/book/catalog.json" with { type: "json" }
// The book's structure, shared by the site, Print & Play and the book PDF.
// The site is the book's free web edition: chapters replace the workshop's tool
// list and every design is a numbered plate. Plate IDs never change: a new design
// takes the next free ID in its family (A5, B4, F4).
const w = (en, es, ru) => ({ en, es, ru })

/**
 * The book's title, decided by Kevin on 29 November 2026 (PLAN.md, K1; it replaced the
 * working title One Sheet). Open Flight is the series; each book is a numbered
 * collection with its own title. A new collection takes the next number, and a new
 * edition of this book keeps both. `titleLines` is how covers break the title;
 * `title` is the same words on one line.
 */
const titleLines = localizedCopy["titleLines"]
export const book = {
  title: w(titleLines.en.join(' '), titleLines.es.join(' '), titleLines.ru.join(' ')),
  titleLines,
  collection: localizedCopy["book.collection"],
  subtitle: localizedCopy["book.subtitle"],
  promise: localizedCopy["book.promise"],
}

/**
 * Chapters in book order. `route` is the public path segment (see publicPath in
 * site-navigation.js); null means the chapter has no page of its own yet.
 */
export const chapters = [
  {
    n: 1, id: 'one-sheet', route: null,
    title: localizedCopy["chapters.one-sheet.title"],
    standfirst: localizedCopy["chapters.one-sheet.standfirst"],
  },
  {
    n: 2, id: 'how-it-flies', route: 'how-it-flies',
    title: localizedCopy["chapters.how-it-flies.title"],
    standfirst: localizedCopy["chapters.how-it-flies.standfirst"],
  },
  {
    n: 3, id: 'nature', route: 'nature',
    title: localizedCopy["chapters.nature.title"],
    standfirst: localizedCopy["chapters.nature.standfirst"],
  },
  {
    n: 4, id: 'airplanes', route: 'airplanes', family: 'airplane', plates: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'],
    title: localizedCopy["chapters.airplanes.title"],
    standfirst: localizedCopy["chapters.airplanes.standfirst"],
  },
  {
    n: 5, id: 'butterflies', route: 'butterflies', family: 'butterfly', plates: ['B1', 'B2', 'B3'],
    title: localizedCopy["chapters.butterflies.title"],
    standfirst: localizedCopy["chapters.butterflies.standfirst"],
  },
  {
    n: 6, id: 'flying-objects', route: 'flying-objects', family: 'object', plates: ['F1', 'F2', 'F3'],
    title: localizedCopy["chapters.flying-objects.title"],
    standfirst: localizedCopy["chapters.flying-objects.standfirst"],
  },
  {
    n: 7, id: 'history', route: 'history',
    title: localizedCopy["chapters.history.title"],
    standfirst: localizedCopy["chapters.history.standfirst"],
  },
  {
    n: 8, id: 'space', route: 'space',
    title: localizedCopy["chapters.space.title"],
    standfirst: localizedCopy["chapters.space.standfirst"],
  },
  {
    n: 9, id: 'contests', route: 'contests',
    title: localizedCopy["chapters.contests.title"],
    standfirst: localizedCopy["chapters.contests.standfirst"],
  },
  {
    n: 10, id: 'experiments', route: 'experiments',
    title: localizedCopy["chapters.experiments.title"],
    standfirst: localizedCopy["chapters.experiments.standfirst"],
  },
]

/** Pages that close the book. */
export const appendix = [
  { id: 'print', route: 'print', title: localizedCopy["appendix.print.title"] },
  { id: 'references', route: null, title: localizedCopy["appendix.references.title"] },
  {
    id: 'motor-lab', route: 'motor-lab',
    title: localizedCopy["appendix.motor-lab.title"],
    standfirst: localizedCopy["appendix.motor-lab.standfirst"],
  },
]

const evidence = {
  fold: localizedCopy["evidence.fold"],
  traditional: localizedCopy["evidence.traditional"],
  experimental: localizedCopy["evidence.experimental"],
  classic: localizedCopy["evidence.classic"],
  historic: localizedCopy["evidence.historic"],
  record: localizedCopy["evidence.record"],
}

/**
 * Plates. `model` is the existing design id used by URLs, sheets and book links.
 * `lineage` replaces the aircraft name as a title: the paper design leads and the
 * aircraft is a reference. `kind` is the flight the geometry suggests, untested.
 */
export const plates = [
  {
    id: 'A1', model: 'boeing-747', chapter: 'airplanes', evidence: evidence.fold, category: 'airtime',
    lineage: localizedCopy["plates.A1.lineage"],
    kind: localizedCopy["plates.A1.kind"],
  },
  {
    id: 'A2', model: 'douglas-dc3', chapter: 'airplanes', evidence: evidence.fold, category: 'airtime',
    lineage: localizedCopy["plates.A2.lineage"],
    kind: localizedCopy["plates.A2.kind"],
  },
  {
    id: 'A3', model: 'ilyushin-il62', chapter: 'airplanes', evidence: evidence.fold, category: 'accuracy',
    lineage: localizedCopy["plates.A3.lineage"],
    kind: localizedCopy["plates.A3.kind"],
  },
  {
    id: 'A4', model: 'tupolev-tu144', chapter: 'airplanes', evidence: evidence.traditional, category: 'distance',
    lineage: localizedCopy["plates.A4.lineage"],
    kind: localizedCopy["plates.A4.kind"],
  },
  // Open Flight versions of record and championship planes. The original and its designer are
  // credited on every surface; see docs/research/unusual-flyer-sources.md.
  {
    id: 'A5', model: 'red-dart', chapter: 'airplanes', evidence: evidence.record, category: 'distance',
    lineage: localizedCopy["plates.A5.lineage"],
    kind: localizedCopy["plates.A5.kind"],
  },
  {
    id: 'A6', model: 'shaheen-shin', chapter: 'airplanes', evidence: evidence.record, category: 'airtime',
    lineage: localizedCopy["plates.A6.lineage"],
    kind: localizedCopy["plates.A6.kind"],
  },
  {
    id: 'A7', model: 'crescent-boomerang', chapter: 'airplanes', evidence: evidence.record, category: 'accuracy',
    lineage: localizedCopy["plates.A7.lineage"],
    kind: localizedCopy["plates.A7.kind"],
  },
  {
    id: 'A8', model: 'sky-king', chapter: 'airplanes', evidence: evidence.record, category: 'airtime',
    lineage: localizedCopy["plates.A8.lineage"],
    kind: localizedCopy["plates.A8.kind"],
  },
  {
    id: 'B1', model: 'monarch', chapter: 'butterflies', evidence: evidence.experimental,
    lineage: localizedCopy["plates.B1.lineage"],
    kind: localizedCopy["plates.B1.kind"],
  },
  {
    id: 'B2', model: 'morpho', chapter: 'butterflies', evidence: evidence.experimental,
    lineage: localizedCopy["plates.B2.lineage"],
    kind: localizedCopy["plates.B2.kind"],
  },
  {
    id: 'B3', model: 'swallowtail', chapter: 'butterflies', evidence: evidence.experimental,
    lineage: localizedCopy["plates.B3.lineage"],
    kind: localizedCopy["plates.B3.kind"],
  },
  {
    id: 'F1', model: 'ring', chapter: 'flying-objects', evidence: evidence.classic,
    lineage: localizedCopy["plates.F1.lineage"],
    kind: localizedCopy["plates.F1.kind"],
  },
  {
    id: 'F2', model: 'samara', chapter: 'flying-objects', evidence: evidence.classic,
    lineage: localizedCopy["plates.F2.lineage"],
    kind: localizedCopy["plates.F2.kind"],
  },
  {
    id: 'F3', model: 'tandem', chapter: 'flying-objects', evidence: evidence.historic,
    lineage: localizedCopy["plates.F3.lineage"],
    kind: localizedCopy["plates.F3.kind"],
  },
]

export const plateFor = model => plates.find(plate => plate.model === model) ?? null
export const plateById = id => plates.find(plate => plate.id === id) ?? null
export const chapterById = id => chapters.find(chapter => chapter.id === id) ?? null
export const chapterOf = model => chapterById(plateFor(model)?.chapter)

/** "4 · Airplanes": the chapter label used in breadcrumbs and contents. */
export const chapterLabel = (chapter, lang) => chapter.n + ' · ' + chapter.title[lang]

/** Neighbouring plates in book order, for previous and next links. */
export function plateNeighbours(model) {
  const index = plates.findIndex(plate => plate.model === model)
  if (index < 0) return { previous: null, next: null }
  return { previous: plates[index - 1] ?? null, next: plates[index + 1] ?? null }
}
