import { experiments } from './assets/planes/experiments.js'
import { plates } from './book/catalog.js'
import { fieldModel } from './atlas-guide.js'
import { specimenPath } from './model-appearance.js'

// Keep web navigation in gallery order without renumbering the printed plates.
export const collection = [
  ...plates.filter(p => p.chapter === 'airplanes'),
  ...experiments,
  ...plates.filter(p => p.chapter !== 'airplanes'),
]
export const displayName = (plate, lang) => plate.name ?? fieldModel(plate.model, lang).name
export const coverArt = plate => plate.chapter === 'airplanes' ? 'assets/flash/' + plate.id + '.webp' : specimenPath(plate.model)
