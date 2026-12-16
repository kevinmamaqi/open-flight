import { experiments } from './assets/planes/experiments.js?v=308b50cdb340'
import { plates } from './book/catalog.js?v=308b50cdb340'
import { fieldModel } from './atlas-guide.js?v=308b50cdb340'
import { specimenPath } from './model-appearance.js?v=308b50cdb340'

// Keep web navigation in gallery order without renumbering the printed plates.
export const collection = [
  ...plates.filter(p => p.chapter === 'airplanes'),
  ...experiments,
  ...plates.filter(p => p.chapter !== 'airplanes'),
]
export const displayName = (plate, lang) => plate.name ?? fieldModel(plate.model, lang).name
export const coverArt = plate => plate.chapter === 'airplanes' ? 'assets/flash/' + plate.id + '.webp' : specimenPath(plate.model)
