import { licenseUrls, photoCredit, photoFor, photoPath } from './photos.js'
import { galleryFigure } from '../image-gallery.js'
// Web rendering of a book chapter: chapterBody(chapterId, lang, base) returns an HTML
// fragment (no <head>, no site header) for /how-it-flies/, /contests/ and /experiments/.
// The book pipeline (packages/one-sheet) reuses inline(), chip(), boxes and tables from here,
// so the web edition and the book set the same words. Styles: apps/editor/chapter.css.
import { chapterById } from './catalog.js'
import howItFlies from './chapters/how-it-flies.js'
import contests, { records } from './chapters/contests.js'
import experiments from './chapters/experiments.js'
import nature from './chapters/nature.js'
import * as figuresNature from './figures/chapter-nature.js'
import history from './chapters/history.js'
import * as figuresHistory from './figures/chapter-history.js'
import space from './chapters/space.js'
import * as figuresSpace from './figures/chapter-space.js'
import games from './chapters/games.js'
import * as figuresHow from './figures/chapter-how-it-flies.js'
import * as figuresContests from './figures/chapter-contests.js'
import * as figuresExperiments from './figures/chapter-experiments.js'
import { publicPath } from '../site-navigation.js'

const w = (en, es, ru) => ({ en, es, ru })
export const contestWords = {
  title: w('Paper airplane competition rules and records', 'Reglas y récords de los concursos de aviones de papel', 'Бумажные самолёты: правила соревнований и рекорды'),
  summary: w('For classroom distance and time aloft contests, each pilot folds one sheet without scissors or tape and gets two throws. Measure distance to first floor contact or time in the air. The better throw counts. Use these house rules for a classroom contest.',
    'Para las pruebas de distancia y tiempo en el aire, cada piloto dobla una hoja sin tijeras ni cinta y hace dos lanzamientos. Mide la distancia hasta el primer contacto con el suelo o el tiempo en el aire. Cuenta el mejor intento. Usa estas reglas para un concurso en clase.',
    'Для соревнований на дальность и время в воздухе каждый пилот складывает модель из одного листа без ножниц и клейкой ленты и делает два броска. Измеряйте расстояние до первого касания пола или время в воздухе. В зачёт идёт лучший бросок. Эти правила подходят для соревнований в классе.'),
  records: w('See the records and sources', 'Ver los récords y sus fuentes', 'Рекорды и источники'),
  rules: w('Classroom rules', 'Reglas para el aula', 'Правила для класса'),
  sheet: w('Printable contest score sheet', 'Hoja de puntuación para imprimir', 'Таблица результатов для печати'),
  print: w('Print this sheet', 'Imprimir esta hoja', 'Распечатать лист'),
  sheetIntro: w('Give each pilot a number. Choose one event for the group. Use metres for distance or seconds for time aloft. Record both throws and enter the better result in the last column.',
    'Asigna un número a cada piloto. Elige una prueba para todo el grupo. Usa metros para la distancia o segundos para el tiempo en el aire. Anota ambos lanzamientos y pon el mejor en la última columna.',
    'Присвойте каждому пилоту номер. Выберите одну дисциплину для группы. Записывайте дальность в метрах или время в воздухе в секундах. Запишите обе попытки и внесите лучший результат в последнюю колонку.'),
}
export const chapterModules = { 'how-it-flies': howItFlies, nature, history, space, games, contests, experiments }
const figureModules = [figuresHow, figuresContests, figuresExperiments, figuresNature, figuresHistory, figuresSpace]
export { records }

/** Evidence states, always shown as words (book/README.md). */
export const evidenceLabels = {
  estimate: w('estimate', 'estimación', 'оценка'),
  'not-yet-measured': w('not yet measured', 'aún sin medir', 'ещё не измерено'),
  measured: w('measured', 'medido', 'измерено'),
  concept: w('concept', 'concepto', 'концепция'),
  render: w('render', 'render', 'рендер'),
  photograph: w('photograph', 'fotografía', 'фотография'),
}

export const ui = {
  chapter: w('Chapter', 'Capítulo', 'Глава'),
  contents: w('In this chapter', 'En este capítulo', 'В этой главе'),
  tryIt: w('Try it', 'Pruébalo', 'Попробуйте'),
  lookFor: w('Look for', 'Fíjate en', 'Обратите внимание'),
  grownUps: w('Go deeper', 'Más a fondo', 'Копнём глубже'),
  sources: w('Sources', 'Fuentes', 'Источники'),
  question: w('Question', 'Pregunta', 'Вопрос'),
  why: w('Why it matters', 'Por qué importa', 'Зачем это нужно'),
  need: w('You need', 'Necesitas', 'Понадобится'),
  steps: w('Steps', 'Pasos', 'Шаги'),
  record: w('Record your launches on sheet L2', 'Anota tus lanzamientos en la hoja L2', 'Записывайте запуски на листе L2'),
  look: w('What to look for', 'En qué fijarse', 'На что смотреть'),
  known: w('What we know so far', 'Lo que sabemos hasta ahora', 'Что известно сейчас'),
  safety: w('Safety', 'Seguridad', 'Безопасность'),
  see: w('If it…', 'Si…', 'Если модель…'),
  scrollFigure: w('Figure, scrolls sideways', 'Figura, se desplaza en horizontal', 'Рисунок, прокручивается вбок'),
  scrollTable: w('Table, scrolls sideways', 'Tabla, se desplaza en horizontal', 'Таблица, прокручивается вбок'),
  cause: w('Why', 'Por qué', 'Почему'),
  fix: w('Try this', 'Prueba esto', 'Попробуйте'),
  review: w('', 'Traducción en borrador: pendiente de revisión por un hablante nativo.', 'Черновик перевода: ждёт проверки носителем языка.'),
  asOf: w('Facts checked on', 'Datos comprobados el', 'Факты проверены'),
  goal: w('Goal', 'Objetivo', 'Цель'),
  players: w('Players', 'Jugadores', 'Игроки'),
  setup: w('Set up', 'Preparación', 'Подготовка'),
  play: w('Play', 'Cómo se juega', 'Игра'),
  score: w('Score', 'Puntuación', 'Очки'),
  teaches: w('What it teaches', 'Qué enseña', 'Чему учит'),
  after: w('Play it after chapter', 'Juégalo tras el capítulo', 'Играйте после главы'),
  interlude: w('Between chapters', 'Entre capítulos', 'Между главами'),
  noLink: w('In the Open Flight source', 'En el código fuente de Open Flight', 'В исходных материалах Open Flight'),
}
const say = (entry, lang) => entry[lang] ?? entry.en

/** Photo slots: ids the lead supplies as assets/photos/<id>.jpg. Alt text is written here, in three languages. */
export const photoAlt = {
  'paper-plane': w('A paper plane in flight', 'Un avión de papel en vuelo', 'Бумажный самолёт в полёте'),
  'maple-seeds': w('Maple seeds with one wing each', 'Semillas de arce con un ala cada una', 'Семена клёна с одним крылом'),
  dandelion: w('A dandelion seed head', 'Una cabezuela de diente de león', 'Пушистое соцветие одуванчика'),
  dragonfly: w('A dragonfly with its four wings open', 'Una libélula con las cuatro alas abiertas', 'Стрекоза с раскрытыми четырьмя крыльями'),
  monarch: w('A monarch butterfly', 'Una mariposa monarca', 'Бабочка-монарх'),
  'gliding-bird': w('A bird gliding on still wings', 'Un ave planeando con las alas quietas', 'Птица, планирующая на неподвижных крыльях'),
  bat: w('A bat in flight', 'Un murciélago en vuelo', 'Летучая мышь в полёте'),
  kite: w('A kite in the sky', 'Una cometa en el cielo', 'Воздушный змей в небе'),
  glider: w('A glider in flight', 'Un planeador en vuelo', 'Планёр в полёте'),
  'vintage-plane': w('An early aeroplane', 'Un avión de los primeros tiempos', 'Ранний самолёт'),
  rocket: w('A rocket rising', 'Un cohete ascendiendo', 'Взлетающая ракета'),
  'earth-orbit': w('Earth’s edge seen from orbit', 'El borde de la Tierra visto desde la órbita', 'Край Земли, вид с орбиты'),
  mars: w('The surface of Mars', 'La superficie de Marte', 'Поверхность Марса'),
  'folding-hands': w('Hands folding a sheet of paper', 'Manos plegando una hoja de papel', 'Руки складывают лист бумаги'),
  feather: w('A feather', 'Una pluma', 'Перо'),
}

/** Number, title and route of a chapter: the catalog first, then the module's own fallback `meta`. */
export const chapterMeta = (id) => chapterById(id) ?? chapterModules[id]?.meta ?? null
const chapterHref = (meta, lang, base) => (meta?.route ? base + (lang === 'en' ? '' : lang + '/') + meta.route + '/' : null)

/**
 * The opener's photograph. A chapter opens on a photograph, not a render: if the chosen
 * picture is a render, the first photograph offered here for that chapter leads instead.
 * The book's photo opener (packages/one-sheet/editorial.js) uses the same rule.
 */
const openerPhotographs = { space: ['dragon-over-earth', 'aurora', 'milky-way'] }
export function openerPhoto(chapterId, id) {
  if (!id || photoFor(id)?.kind !== 'render') return id
  return (openerPhotographs[chapterId] ?? []).find((x) => photoFor(x)?.kind === 'photograph') ?? id
}

/** Section numbers as in the book: 8.1, 8.2 … Games are not numbered. */
export function sectionNumber(chapterId, section) {
  const n = chapterMeta(chapterId)?.n
  const numbered = chapterModules[chapterId]?.sections.filter((s) => s.kind !== 'game') ?? []
  const i = numbered.indexOf(section)
  return n && i >= 0 ? `${n}.${i + 1}` : ''
}

export function photoBlock(id, lang, base = './') {
  // Files, captions and credits come from photos.js; a slot without a photograph renders nothing.
  // The credit links the photo's source page, as plate captions do, so its licence can be checked.
  // The picture opens in the page gallery (image-gallery.js); without JavaScript the link opens the file.
  const photo = photoFor(id)
  if (!photo) return ''
  const alt = photoAlt[id]
  const licenseUrl = licenseUrls[photo.license]
  // Commons credits already name their licence; Pixabay and Pexels get the licence link here.
  const license = licenseUrl && photo.source !== 'Wikimedia Commons'
    ? ` · <a rel="license" href="${e(licenseUrl)}" lang="en">${e(photo.license)}</a>` : ''
  return galleryFigure({
    path: photoPath(id), group: 'photos',
    figureClass: `chapter-figure chapter-photo${photo.shape === 'tall' ? ' chapter-photo-tall' : ''}`,
    figureAttrs: ` data-photo="${id}"`,
    alt: alt ? say(alt, lang) : say(photo.caption, lang),
    caption: `${e(say(photo.caption, lang))} <a class="credit" href="${e(photo.url)}" rel="noopener">${e(photoCredit(id, lang))}</a>${license}`,
    rights: {
      caption: say(photo.caption, lang), credit: photoCredit(id, lang),
      // The BnF holds the 1783 print without a named creator. Keep its collection credit separate from authorship.
      creator: id === 'montgolfier-1783' ? undefined : {
        '@type': ['SpaceX', 'Pixabay', 'cottonbro studio'].includes(photo.user) ? 'Organization' : 'Person',
        name: photo.user,
      },
      copyright: photo.license === 'Public domain' ? photo.license : photo.user,
      license: licenseUrl, acquire: photo.url,
    },
  }, base, lang)
}

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const e = escapeHtml

export function chapterData(chapterId) {
  const chapter = chapterModules[chapterId]
  if (!chapter) throw new RangeError('No chapter content for ' + chapterId)
  return chapter
}

/** The language block of a section or opener, falling back to English if a draft is missing. */
export function textOf(item, lang) {
  const own = item.text[lang]
  return own ? { lang, t: own } : { lang: 'en', t: item.text.en }
}

export function chip(state, lang) {
  const label = evidenceLabels[state]
  if (!label) throw new RangeError('Unknown evidence state ' + state)
  return `<span class="chip chip-evidence" data-state="${state}">${e(say(label, lang))}</span>`
}

/** Escape a string, then turn [[ref]] into a numbered note and {{state}} into an evidence chip. */
export function inline(value, lang, chapter, prefix = 'ref') {
  return e(value)
    .replace(/\s*\[\[([\w-]+)\]\]/g, (_, id) => {
      const index = chapter.references.findIndex((ref) => ref.id === id)
      if (index < 0) throw new RangeError(`Unknown reference ${id} in ${chapter.id}`)
      return `<sup class="chapter-note"><a href="#${prefix}-${chapter.id}-${index + 1}">${index + 1}</a></sup>`
    })
    // Adjacent notes share one superscript, separated by commas: 13,14 rather than 1314.
    .replace(/<\/a><\/sup><sup class="chapter-note">/g, '</a>,')
    .replace(/\{\{([\w-]+)\}\}/g, (_, state) => chip(state, lang))
}

export function chapterFigure(id, lang) {
  const module = figureModules.find((m) => m.figureIds.includes(id))
  if (!module) throw new RangeError('No chapter figure ' + id)
  return { svg: module.figure(id, lang), text: module.figureText(id, lang) }
}

const paragraphs = (list, lang, chapter, cls = '') => (list ?? []).map((p) => `<p${cls ? ` class="${cls}"` : ''}>${inline(p, lang, chapter)}</p>`).join('')
const list = (items, lang, chapter, tag = 'ul', cls = '') => `<${tag}${cls ? ` class="${cls}"` : ''}>${items.map((i) => `<li>${inline(i, lang, chapter)}</li>`).join('')}</${tag}>`

export function tryItBox(tryIt, lang, chapter) {
  if (!tryIt) return ''
  return `<aside class="chapter-box chapter-try"><h3>${say(ui.tryIt, lang)}</h3>${list(tryIt.steps, lang, chapter, 'ol')}${tryIt.lookFor ? `<p><strong>${say(ui.lookFor, lang)}:</strong> ${inline(tryIt.lookFor, lang, chapter)}</p>` : ''}</aside>`
}

export function grownUpsBox(items, lang, chapter) {
  if (!items?.length) return ''
  return `<aside class="chapter-box chapter-grownups"><h3>${say(ui.grownUps, lang)}</h3>${paragraphs(items, lang, chapter)}</aside>`
}

export function figureBlock(id, caption, lang, chapter, cls = '') {
  if (!id) return ''
  const { svg, text } = chapterFigure(id, lang)
  return `<figure class="chapter-figure${cls ? ' ' + cls : ''}"><div class="chapter-figure-frame stage-grid" tabindex="0" role="region" aria-label="${say(ui.scrollFigure, lang)}">${svg}</div>${caption ? `<figcaption>${inline(caption, lang, chapter)}</figcaption>` : `<figcaption class="sr-only">${e(text)}</figcaption>`}</figure>`
}

export function timelineList(entries, lang, chapter) {
  if (!entries?.length) return ''
  return `<ol class="chapter-dates">${entries.map((entry) => `<li><span class="chapter-when">${e(entry.when)}</span><span class="chapter-what">${inline(entry.what, lang, chapter)}</span></li>`).join('')}</ol>`
}

export function gameBox(t, section, lang, chapter) {
  const meta = chapterMeta(section.chapter)
  return `<dl class="chapter-game-facts"><div><dt>${say(ui.goal, lang)}</dt><dd>${inline(t.goal, lang, chapter)}</dd></div><div><dt>${say(ui.players, lang)}</dt><dd>${e(t.players)}</dd></div></dl>` +
    `<h3>${say(ui.need, lang)}</h3>${list(t.need, lang, chapter)}` +
    `<h3>${say(ui.setup, lang)}</h3>${list(t.setup, lang, chapter, 'ol', 'chapter-steps')}` +
    `<h3>${say(ui.play, lang)}</h3>${list(t.play, lang, chapter, 'ol', 'chapter-steps')}` +
    `<p class="chapter-score"><strong>${say(ui.score, lang)}:</strong> ${inline(t.score, lang, chapter)}</p>` +
    `<p class="chapter-teaches"><strong>${say(ui.teaches, lang)}:</strong> ${inline(t.teaches, lang, chapter)}</p>`
}

export function trimTable(t, lang, chapter) {
  if (!t.rows) return ''
  return `<div class="chapter-table-wrap" tabindex="0" role="region" aria-label="${say(ui.scrollTable, lang)}"><table class="chapter-table"><thead><tr><th scope="col">${say(ui.see, lang)}</th><th scope="col">${say(ui.cause, lang)}</th><th scope="col">${say(ui.fix, lang)}</th></tr></thead><tbody>${t.rows.map((r) => `<tr><th scope="row">${e(r.see)}</th><td>${e(r.why)}</td><td>${e(r.fix)}</td></tr>`).join('')}</tbody></table>${t.rowsNote ? `<p class="chapter-small">${e(t.rowsNote)}</p>` : ''}</div>`
}

const formatValue = (value, lang) => (lang === 'en' ? String(value) : String(value).replace('.', ','))
const formatDate = (date, lang) => {
  const [y, m, d] = date.split('-').map(Number)
  if (!m) return String(y)
  const options = d ? { day: 'numeric', month: 'short', year: 'numeric' } : { month: 'short', year: 'numeric' }
  return new Intl.DateTimeFormat(lang, { ...options, timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d || 1))
}

export function recordsTable(kind, t, lang, chapter) {
  const unit = kind === 'distance' ? (lang === 'ru' ? 'м' : 'm') : lang === 'ru' ? 'с' : 's'
  const rows = records[kind].map((r) => `<tr${r.current ? ' class="is-current"' : ''}><td>${formatDate(r.date, lang)}</td><td class="chapter-num">${formatValue(r.value, lang)}&nbsp;${unit}${r.imperial ? `<span class="chapter-small"> (${e(r.imperial)})</span>` : ''}</td><td>${e(say(r.who, lang))}</td><td>${r.place ? e(say(r.place, lang)) : '—'}</td><td>${r.refs.map((id) => inline(`[[${id}]]`, lang, chapter)).join('')}</td></tr>`).join('')
  return `<div class="chapter-table-wrap" tabindex="0" role="region" aria-label="${say(ui.scrollTable, lang)}"><table class="chapter-table chapter-records"><caption>${e(t.table[kind])}</caption><thead><tr><th scope="col">${e(t.table.date)}</th><th scope="col">${e(t.table.value)}</th><th scope="col">${e(t.table.who)}</th><th scope="col">${e(t.table.where)}</th><th scope="col">${e(t.table.source)}</th></tr></thead><tbody>${rows}<tr class="is-yours"><td colspan="5">${e(t.table.yours)}: ______</td></tr></tbody></table></div>`
}

export function recordSheet(record, lang) {
  const rows = record.rows.map((row) => `<tr><th scope="row">${e(row)}</th>${record.columns.slice(1).map(() => '<td></td>').join('')}</tr>`).join('')
  return `<div class="chapter-table-wrap" tabindex="0" role="region" aria-label="${say(ui.scrollTable, lang)}"><table class="chapter-table chapter-log"><thead><tr>${record.columns.map((c) => `<th scope="col">${e(c)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`
}

export function contestScorecard(lang, chapterUrl) {
  const { record, safety } = contests.sections.find(s => s.kind === 'contest').text[lang]
  return `<article class="chapter contest-scorecard"><header class="chapter-head">
    <p class="eyebrow">Open Flight · L3</p><h1>${contestWords.sheet[lang]}</h1>
    <p>${contestWords.sheetIntro[lang]}</p></header>
    ${recordSheet({ columns: record, rows: Array(8).fill('') }, lang)}
    <p><strong>${ui.safety[lang]}:</strong> ${e(safety)}</p>
    <div class="actions"><button type="button" class="button primary" data-print-scorecard hidden>${contestWords.print[lang]}</button>
    <a class="text-link" href="${e(chapterUrl)}#your-contest">${contestWords.rules[lang]}</a></div></article>`
}

export function logSheet(log) {
  const rows = Array.from({ length: log.rows }, (_, i) => `<tr><th scope="row">${i + 1}</th>${log.columns.slice(1).map(() => '<td></td>').join('')}</tr>`).join('')
  return `<div class="chapter-log-sheet"><p class="chapter-log-title">${e(log.title)}</p><dl class="chapter-log-fields">${log.fields.map((f) => `<div><dt>${e(f)}</dt><dd></dd></div>`).join('')}</dl><div class="chapter-table-wrap" tabindex="0" role="region" aria-label="${e(log.title)}"><table class="chapter-table chapter-log"><thead><tr>${log.columns.map((c) => `<th scope="col">${e(c)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div><dl class="chapter-log-fields">${log.after.map((f) => `<div><dt>${e(f)}</dt><dd></dd></div>`).join('')}</dl><ol class="chapter-log-notes">${log.notes.map((note) => `<li>${e(note)}</li>`).join('')}</ol></div>`
}

function sectionBody(section, t, lang, chapter, base) {
  const parts = []
  if (section.photo) parts.push(photoBlock(section.photo, lang, base))
  if (t.lead) parts.push(`<p class="chapter-lead">${inline(t.lead, lang, chapter)}</p>`)
  if (section.kind === 'profile') parts.push(`<p class="chapter-role">${e(t.role)}</p><p class="chapter-why">${e(t.why)}</p>`)
  if (section.kind === 'experiment') {
    parts.push(`<p class="chapter-question">${e(t.question)}</p>`)
    parts.push(`<aside class="chapter-box chapter-grownups"><h3>${say(ui.why, lang)}</h3><p>${inline(t.why, lang, chapter)}</p></aside>`)
    parts.push(`<h3>${say(ui.need, lang)}</h3>${list(t.need, lang, chapter)}`)
    parts.push(`<h3>${say(ui.steps, lang)}</h3>${list(t.steps, lang, chapter, 'ol', 'chapter-steps')}`)
    parts.push(`<h3>${say(ui.record, lang)}</h3>${recordSheet(t.record, lang)}`)
    parts.push(`<p><strong>${say(ui.look, lang)}:</strong> ${inline(t.lookFor, lang, chapter)}</p>`)
    if (t.knownSoFar) parts.push(`<p class="chapter-known"><strong>${say(ui.known, lang)}:</strong> ${inline(t.knownSoFar, lang, chapter)}</p>`)
    parts.push(`<p class="chapter-safety"><strong>${say(ui.safety, lang)}:</strong> ${e(t.safety)}</p>`)
    return parts.join('')
  }
  if (section.kind === 'game') {
    parts.push(gameBox(t, section, lang, chapter))
    parts.push(tryItBox(t.tryIt, lang, chapter))
    parts.push(grownUpsBox(t.grownUps, lang, chapter))
    const meta = chapterMeta(section.chapter), href = chapterHref(meta, lang, base)
    if (meta) parts.push(`<p class="chapter-after">${say(ui.after, lang)} ${href ? `<a href="${e(href)}">` : ''}${meta.n ? e(meta.n) + ' · ' : ''}${e(meta.title[lang])}${href ? '</a>' : ''}</p>`)
    return parts.join('')
  }
  if (section.figure && section.kind !== 'records') parts.push(figureBlock(section.figure, t.caption, lang, chapter))
  if (section.image) parts.push(`<figure class="chapter-figure chapter-image"><img src="${e(base + section.image.src)}" alt="" loading="lazy" decoding="async"><figcaption>${inline(t.caption, lang, chapter)}</figcaption></figure>`)
  parts.push(paragraphs(t.body, lang, chapter))
  parts.push(timelineList(t.timeline, lang, chapter))
  if (section.kind === 'records') {
    parts.push(figureBlock('records-distance', t.caption, lang, chapter, 'chapter-figure-wide'))
    parts.push(recordsTable('distance', t, lang, chapter))
    parts.push(figureBlock('records-time', t.captionTime, lang, chapter))
    parts.push(recordsTable('time', t, lang, chapter))
  }
  parts.push(trimTable(t, lang, chapter))
  if (t.log) parts.push(logSheet(t.log))
  if (section.kind === 'contest') {
    parts.push(`<div class="chapter-events">${t.events.map((ev) => `<section class="chapter-event"><h3>${e(ev.name)}</h3>${list(ev.rules, lang, chapter, 'ol')}</section>`).join('')}</div>`)
    parts.push(`<h3>${e(t.classroomTitle)}</h3>${list(t.classroom, lang, chapter)}`)
    parts.push(`<h3>${e(t.recordTitle)}</h3>${recordSheet({ columns: t.record, rows: ['', '', ''] }, lang)}
      <a class="button secondary" href="${base + publicPath('contest-scorecard', lang)}">${contestWords.sheet[lang]} →</a>`)
    parts.push(`<p class="chapter-safety"><strong>${say(ui.safety, lang)}:</strong> ${e(t.safety)}</p>`)
  }
  if (t.watch) parts.push(`<aside class="chapter-box chapter-watch"><h3>${e(t.watchTitle)}</h3><ul>${t.watch.map((item) => {
    const ref = chapter.references.find((r) => r.id === item.ref)
    return `<li><a href="${e(ref.url)}" rel="noopener">${e(item.label)}</a></li>`
  }).join('')}</ul>${t.portrait ? `<p class="chapter-small">${e(t.portrait)}</p>` : ''}</aside>`)
  parts.push(tryItBox(t.tryIt, lang, chapter))
  parts.push(grownUpsBox(t.grownUps, lang, chapter))
  return parts.join('')
}

export function referencesList(chapter, lang, prefix = 'ref') {
  return `<ol class="chapter-references">${chapter.references.map((ref, i) => `<li id="${prefix}-${chapter.id}-${i + 1}">${ref.url ? `<a href="${e(ref.url)}" rel="noopener">${e(ref.label)}</a>` : `${e(ref.label)} · ${say(ui.noLink, lang)}`}</li>`).join('')}</ol>`
}

/** The chapter page body for one language. `base` is the relative path to the site root. */
export function chapterBody(chapterId, lang, base = './') {
  const chapter = chapterData(chapterId)
  const meta = chapterMeta(chapterId)
  const opener = textOf(chapter.opener, lang)
  const sections = chapter.sections.map((section) => ({ section, ...textOf(section, lang) }))
  const toc = sections.map(({ section, t }) => `<li><a href="#${section.id}">${e(t.title)}</a></li>`).join('')
  const review = say(ui.review, lang)
  return `<article class="chapter" lang="${lang}" data-chapter="${chapterId}">
  <header class="chapter-head">
    <p class="eyebrow">${meta.n ? say(ui.chapter, lang) + ' ' + meta.n : say(ui.interlude, lang)}</p>
    <h1>${e(meta.title[lang])}</h1>
    <p class="chapter-standfirst">${e(meta.standfirst[lang])}</p>
    ${chapterId === 'contests' ? `<p>${contestWords.summary[lang]}</p><div class="actions">
      <a class="button primary" href="#your-contest">${contestWords.rules[lang]}</a>
      <a class="button secondary" href="${base + publicPath('contest-scorecard', lang)}">${contestWords.sheet[lang]}</a>
      <a class="text-link" href="#records">${contestWords.records[lang]}</a></div>` : ''}
    <p class="lede chapter-intro"${opener.lang !== lang ? ` lang="${opener.lang}"` : ''}>${inline(opener.t.intro, opener.lang, chapter)}</p>
    ${photoBlock(openerPhoto(chapterId, chapter.opener.photo), lang, base)}
    ${chapter.opener.figure ? figureBlock(chapter.opener.figure, opener.t.caption, opener.lang, chapter) : ''}
    <aside class="chapter-box chapter-grownups"><h2>${say(ui.grownUps, lang)}</h2><p>${inline(opener.t.grownUps, opener.lang, chapter)}</p></aside>
    <nav class="chapter-toc" aria-labelledby="toc-${chapterId}"><h2 id="toc-${chapterId}">${say(ui.contents, lang)}</h2><ol>${toc}</ol></nav>
  </header>
  ${sections.map(({ section, lang: l, t }) => `<section class="chapter-section chapter-${section.kind}" id="${section.id}" aria-labelledby="${section.id}-title"${l !== lang ? ` lang="${l}"` : ''}>
    <h2 id="${section.id}-title">${sectionNumber(chapterId, section) ? `<span class="chapter-section-no">${sectionNumber(chapterId, section)}</span> ` : ''}${e(t.title)}</h2>
    ${sectionBody(section, t, l, chapter, base)}
  </section>`).join('\n  ')}
  <footer class="chapter-foot">
    <h2>${say(ui.sources, lang)}</h2>
    ${referencesList(chapter, lang)}
    <p class="chapter-small">${say(ui.asOf, lang)} ${formatDate(chapter.asOf, lang)}.${review && chapter.review[lang] === 'needs-native-review' ? ' ' + review : ''}</p>
  </footer>
</article>`
}
