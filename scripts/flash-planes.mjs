import { makePlane } from '../apps/editor/assets/planes/core.js'
import { plates } from '../apps/editor/book/catalog.js'
import { flashSettings, paintFlash } from '../apps/editor/assets/planes/flash-art.js'
import { experiments, experimentalPlane } from '../apps/editor/assets/planes/experiments.js'

export const flashIds = [
  ...plates.filter((p) => p.chapter === 'airplanes').map((p) => p.id),
  ...experiments.map(p => p.id),
]

export function flashPlane(id, paper = 'A4', locale = 'en') {
  const model_id = plates.find((p) => p.id === id && p.chapter === 'airplanes')?.model
  const plan = model_id ? makePlane({ model_id, paper }, locale) : experimentalPlane(id, paper, locale)
  return paintFlash(plan, flashSettings(id))
}
