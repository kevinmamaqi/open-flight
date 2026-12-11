// The licence of Open Flight's fourteen model designs and the credit line that goes with each.
// Kevin chose Creative Commons Attribution-NonCommercial 4.0 on 30 November 2026: anyone may
// print, share, adapt and translate a design for a non-commercial purpose if they credit Open
// Flight; commercial use needs permission. Book chapters and other text keep the © terms in
// NOTICES.md. The website, the JSON catalog, JSON-LD and the agent tools all read this module.
import { plateFor, plates } from './book/catalog.js?v=7724033ed62a'
import { makePlane } from './assets/planes/core.js?v=7724033ed62a'
import { fieldModel } from './atlas-guide.js?v=7724033ed62a'
import { publicPath } from './site-navigation.js?v=7724033ed62a'
import { workshopHome } from './assets/workshop-address.js?v=7724033ed62a'
import orgCopy from './assets/copy/organizations.json?v=7724033ed62a' with { type: 'json' }

const w = (en, es, ru) => ({ en, es, ru })

export const designLicense = Object.freeze({
  spdx: 'CC-BY-NC-4.0',
  short: 'CC BY-NC 4.0',
  name: 'Creative Commons Attribution-NonCommercial 4.0 International',
  url: 'https://creativecommons.org/licenses/by-nc/4.0/',
  legalcode: 'https://creativecommons.org/licenses/by-nc/4.0/legalcode',
  holder: 'Open Flight',
  holderUrl: workshopHome,
  since: '2026-11-30',
})

/** What the licence covers and what it leaves out, in each language. */
export const licenseScope = {
  covers: w(
    'The printable sheets and guides for models A1–A8, B1–B3 and F1–F3, their fold, cut and build drawings and steps, the model drawings and colour schemes, and the settings files the labs export.',
    'Las hojas y guías imprimibles de los modelos A1–A8, B1–B3 y F1–F3, sus dibujos y pasos de plegado, corte y montaje, los dibujos de los modelos y sus combinaciones de colores, y los archivos de ajustes que exportan los laboratorios.',
    'Листы и инструкции для печати моделей A1–A8, B1–B3 и F1–F3, их схемы и шаги сгибания, вырезания и сборки, рисунки моделей и их раскраски, а также файлы настроек, которые сохраняют лаборатории.',
  ),
  excludes: w(
    'The book’s chapters and other text stay © Open Flight, free to read and print at home and in class. Photographs and other third-party images keep their own licences and credits. The licence gives no rights to the Open Flight name or logo. The software is Apache-2.0 and the editable geometry source is CERN-OHL-W-2.0.',
    'Los capítulos del libro y el resto de los textos siguen siendo © Open Flight y se pueden leer e imprimir gratis en casa y en el aula. Las fotografías y demás imágenes de terceros conservan sus propias licencias y créditos. La licencia no da derechos sobre el nombre ni el logotipo de Open Flight. El software es Apache-2.0 y el código editable de la geometría, CERN-OHL-W-2.0.',
    'Главы книги и остальные тексты остаются © Open Flight: их можно бесплатно читать и печатать дома и в классе. Фотографии и другие чужие изображения сохраняют свои лицензии и подписи. Лицензия не даёт прав на название и логотип Open Flight. Программы распространяются по Apache-2.0, а редактируемый исходный код геометрии — по CERN-OHL-W-2.0.',
  ),
  summary: w(
    'Print it, share it, adapt it or translate it for any non-commercial purpose, as long as you credit Open Flight. Selling it or using it commercially needs our permission.',
    'Puedes imprimirlo, compartirlo, adaptarlo o traducirlo con cualquier fin no comercial, siempre que cites a Open Flight. Para venderlo o usarlo con fines comerciales, necesitas nuestro permiso.',
    'Модель можно печатать, распространять, изменять и переводить для любых некоммерческих целей, если указать Open Flight. Для продажи или коммерческого использования нужно наше разрешение.',
  ),
  short: w(
    'Free to share and adapt with credit',
    'Libre para compartir y adaptar citando la fuente',
    'Можно распространять и изменять с указанием авторства',
  ),
}

// Flying objects that follow a published activity. Record planes credit their original and
// designer through the airplane catalog (`inspiration`), so the wording matches the plates.
const objectSources = {
  ring: w('after the ring glider activity by NASA/JPL Education', 'basado en la actividad del planeador de anillo de NASA/JPL Education', 'по мотивам занятия NASA/JPL Education о кольцевом планёре'),
  samara: w('after the maple seed activity by Gregory Vogt, NASA Glenn', 'basado en la actividad de la semilla de arce de Gregory Vogt, NASA Glenn', 'по мотивам занятия Грегори Вогта (NASA Glenn) о крылатке клёна'),
  tandem: w('after Model B in Archibald Williams’s Things To Make (1918)', 'basado en el modelo B de «Things To Make», de Archibald Williams (1918)', 'по мотивам модели B из книги Арчибальда Уильямса «Things To Make» (1918)'),
}
const lowerFirst = text => text.charAt(0).toLocaleLowerCase() + text.slice(1)

/** Whose design an Open Flight model follows, or null for an original Open Flight design. */
export function basedOn(model, lang) {
  if (objectSources[model]) return objectSources[model][lang]
  const plate = plateFor(model)
  if (plate?.chapter !== 'airplanes') return null
  const plane = makePlane({ model_id: model }, lang)
  return plane.designer ? lowerFirst(plane.inspiration) : null
}

const byWords = w(' by Open Flight', ', de Open Flight', ', Open Flight')
const quote = (name, lang) => (lang === 'en' ? name : '«' + name + '»')

/** The page each credit links to, as an absolute URL. */
export const designPage = (model, lang) => workshopHome + publicPath(plateFor(model).chapter + '/' + model, lang)

/**
 * The credit line for one design: title, author, original designer where there is one, source
 * and licence. It is plain text so it can go on a printed sheet, a slide or a video description.
 */
export function creditLine(model, lang = 'en') {
  const plate = plateFor(model)
  if (!plate) throw new RangeError('No Open Flight design ' + model)
  const origin = basedOn(model, lang)
  return quote(fieldModel(model, lang).name, lang) + ' (' + plate.id + ')' + byWords[lang] +
    (origin ? ', ' + origin : '') + '. ' + designPage(model, lang).replace(/^https:\/\//, '') + ' · ' + designLicense.short
}

/** The same credit as HTML with the three links the licence asks for. */
export function creditHtml(model, lang = 'en', escape = String) {
  const plate = plateFor(model)
  const origin = basedOn(model, lang)
  const page = designPage(model, lang)
  return '<a href="' + escape(page) + '">' + escape(quote(fieldModel(model, lang).name, lang)) + '</a> (' + plate.id + ')' +
    escape(byWords[lang]).replace('Open Flight', '<a href="' + workshopHome + '">Open Flight</a>') +
    (origin ? ', ' + escape(origin) : '') + ' · <a rel="license" href="' + designLicense.url + '">' + designLicense.short + '</a>'
}

/** Every design's credit, for the catalog and the guide for agents. */
export const designModels = () => plates.map(plate => plate.model)

// Which designs Open Flight may offer under a commercial licence. Free non-commercial use with
// credit is a separate question and covers all fourteen. Attribution, ownership and permission
// differ: a credited designer has not given permission, and silence or contact is not consent.
// The record planes stay out until their designers' credit and permission are settled in writing.
export const commercialRights = Object.freeze({
  available: Object.freeze(['boeing-747', 'douglas-dc3', 'ilyushin-il62', 'tupolev-tu144', 'monarch', 'morpho', 'swallowtail']),
  'after-source-check': Object.freeze(['ring', 'samara', 'tandem']),
  'not-available': Object.freeze(['red-dart', 'shaheen-shin', 'crescent-boomerang', 'sky-king']),
})

/** available, after-source-check or not-available. */
export function commercialStatus(model) {
  const status = Object.keys(commercialRights).find(key => commercialRights[key].includes(model))
  if (!status) throw new RangeError('No commercial status for ' + model)
  return status
}

/** For a design we cannot license: who is credited and whether permission was given. */
export const commercialNote = (model, lang) => orgCopy['records.' + model]?.[lang] ?? null
