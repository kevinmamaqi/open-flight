import localizedCopy from "./assets/copy/atlas-guide.json?v=b38fc8f0b44e" with { type: "json" }
import { k3Facts } from './assets/atlas/k3-facts.js?v=b38fc8f0b44e'
import { appearanceArtPath } from './model-appearance.js?v=b38fc8f0b44e'
import { objects } from './assets/objects/activities.js?v=b38fc8f0b44e'
import { flightPhysics } from './atlas-physics.js?v=b38fc8f0b44e'
import { baselines } from './assets/atlas/baselines.js?v=b38fc8f0b44e'
import { planeCatalog } from './assets/planes/catalog.js?v=b38fc8f0b44e'

export const languages = ['en', 'es', 'ru']
export const words = (en, es, ru) => ({ en, es, ru })
const w = words
const shapes = {
  monarch: localizedCopy["shapes.monarch"],
  morpho: localizedCopy["shapes.morpho"],
  swallowtail: localizedCopy["shapes.swallowtail"],
}
const copy = {
  butterfly: localizedCopy["copy.butterfly"],
  plane: localizedCopy["copy.plane"],
  butterflyTools: localizedCopy["copy.butterflyTools"],
  planeTools: localizedCopy["copy.planeTools"],
  span: localizedCopy["copy.span"],
  rootAngle: localizedCopy["copy.rootAngle"],
  tab: localizedCopy["copy.tab"],
  tip: localizedCopy["copy.tip"],
  clip: localizedCopy["copy.clip"],
  keel: localizedCopy["copy.keel"],
  winglet: localizedCopy["copy.winglet"],
  wingTrial: localizedCopy["copy.wingTrial"],
}
export const designIds = [...Object.keys(baselines), ...planeCatalog.map((p) => p.model_id), ...objects.map(item => item.id)]
export function foldedLink(species, locale, settings = {}) {
  return './studio.html?' + new URLSearchParams({ construction: 'k1', species, lang: locale, ...settings })
}
export function studioLink(id, locale, flight = false) {
  const query = new URLSearchParams({ lang: locale })
  if (flight) query.set('view', 'flight')
  if (Object.hasOwn(baselines, id)) return './studio.html?' + query + '#design=butterfly-' + id + '&revision=w1'
  query.set('model', id)
  return './planes.html?' + query
}
export function fieldModel(id, locale = 'en') {
  const t = (x) => x[locale]
  const metrics = (entries) => entries.map(([key, value, unit]) => ({ label: t(copy[key]), value, unit }))
  if (Object.hasOwn(baselines, id)) {
    const b = baselines[id]
    return {
      id,
      name: t(b.names),
      inspiration: b.scientific,
      family: 'butterfly',
      technique: t(copy.butterfly),
      materials: t(copy.butterflyTools),
      shape: t(shapes[id]) + ' ' + flightPhysics(id, locale),
      experiment: t(copy.wingTrial),
      image: './' + appearanceArtPath(id+'-k3'),
      settings: metrics([
        ['span', k3Facts[id].span, 'mm'],
        ['rootAngle', k3Facts[id].angle, '°'],
        ['tip', k3Facts[id].tip, 'mm'],
      ]),
      studio: './costa.html?' + new URLSearchParams({species:id,lang:locale}),
    }
  }
  const activity = objects.find(item => item.id === id)
  if (activity) {
    const words = activity[locale]
    return {
      id, name: words.title, inspiration: activity.source.label, family: 'object',
      technique: words.verb, materials: words.materials, shape: words.physics, experiment: words.test,
      image: './' + activity.illustration, settings: [],
      studio: './flight-objects.html?' + new URLSearchParams({ model: id, lang: locale }),
    }
  }
  const p = planeCatalog.find((p) => p.model_id === id)
  if (!p) throw new RangeError('Unknown Open Flight design')
  return {
    id,
    name: t(p.name),
    inspiration: t(p.inspiration),
    family: 'airplane',
    technique: t(copy.plane),
    materials: t(copy.planeTools),
    shape: t(p.character) + '. ' + flightPhysics(id, locale),
    experiment: t(p.experiment),
    image: './assets/planes/' + id + '.svg',
    settings: metrics([
      ['keel', p.keel_mm, 'mm'],
      ['winglet', p.winglet_mm, 'mm'],
    ]),
    studio: studioLink(id, locale),
  }
}
const questions = {
  butterfly: localizedCopy["questions.butterfly"],
  airplane: localizedCopy["questions.airplane"],
  mixed: localizedCopy["questions.mixed"],
}
export function compareModels(left = 'monarch', right = 'morpho', locale = 'en') {
  if (!languages.includes(locale) || left === right)
    throw new RangeError('Choose a language and two distinct designs')
  const models = [fieldModel(left, locale), fieldModel(right, locale)]
  if (models.some(model => model.family === 'object')) {
    const question = w('How does each design move between release and first contact?',
      '¿Cómo se mueve cada modelo desde que lo sueltas hasta que toca el suelo?',
      'Как движется каждая модель от момента запуска до первого касания пола?')
    return { locale, models, question: question[locale] }
  }
  const kind = models[0].family === models[1].family ? models[0].family : 'mixed'
  return { locale, models, question: questions[kind][locale] }
}
