import localizedCopy from "./assets/copy/workshops.json?v=ce7d156b2efd" with { type: "json" }
// Four ready-to-run workshops for teachers, librarians, museum educators and club leaders.
// Each has a printable guide (host sheet, team log, talk and follow-up) at /teachers/<slug>/.
// Timings, group sizes and preparation are planning figures: no session has been observed yet.
import { plateById } from './book/catalog.js?v=ce7d156b2efd'
import { specimenPath } from './model-appearance.js?v=ce7d156b2efd'
import { singlePath } from './print-and-play.js?v=ce7d156b2efd'
import { escapeHtml as e, publicPath, siteLabels } from './site-navigation.js?v=ce7d156b2efd'
import { creditLine } from './design-license.js?v=ce7d156b2efd'

const link = (href, label, cls = '') => `<a href="${e(href)}"${cls ? ' class="' + cls + '"' : ''}>${e(label)}</a>`

export const workshopWords = {
  guide: localizedCopy["workshopWords.guide"],
  print: localizedCopy["workshopWords.print"],
  printHint: localizedCopy["workshopWords.printHint"],
  build: localizedCopy["workshopWords.build"],
  steps: localizedCopy["workshopWords.steps"],
  ages: localizedCopy["workshopWords.ages"],
  time: localizedCopy["workshopWords.time"],
  group: localizedCopy["workshopWords.group"],
  room: localizedCopy["workshopWords.room"],
  printNeed: localizedCopy["workshopWords.printNeed"],
  prep: localizedCopy["workshopWords.prep"],
  plan: localizedCopy["workshopWords.plan"],
  host: localizedCopy["workshopWords.host"],
  before: localizedCopy["workshopWords.before"],
  need: localizedCopy["workshopWords.need"],
  run: localizedCopy["workshopWords.run"],
  minutes: localizedCopy["workshopWords.minutes"],
  happens: localizedCopy["workshopWords.happens"],
  moment: localizedCopy["workshopWords.moment"],
  ask: localizedCopy["workshopWords.ask"],
  log: localizedCopy["workshopWords.log"],
  team: localizedCopy["workshopWords.team"],
  ourQuestion: localizedCopy["workshopWords.ourQuestion"],
  predict: localizedCopy["workshopWords.predict"],
  keep: localizedCopy["workshopWords.keep"],
  unclear: localizedCopy["workshopWords.unclear"],
  claim: localizedCopy["workshopWords.claim"],
  claimLines: [
    localizedCopy["workshopWords.claimLines.0"],
    localizedCopy["workshopWords.claimLines.1"],
    localizedCopy["workshopWords.claimLines.2"],
  ],
  draw: localizedCopy["workshopWords.draw"],
  talk: localizedCopy["workshopWords.talk"],
  sample: localizedCopy["workshopWords.sample"],
  sampleNote: localizedCopy["workshopWords.sampleNote"],
  exit: localizedCopy["workshopWords.exit"],
  exitLines: [
    localizedCopy["workshopWords.exitLines.0"],
    localizedCopy["workshopWords.exitLines.1"],
    localizedCopy["workshopWords.exitLines.2"],
  ],
  later: localizedCopy["workshopWords.later"],
  laterNote: localizedCopy["workshopWords.laterNote"],
  adapt: localizedCopy["workshopWords.adapt"],
  further: localizedCopy["workshopWords.further"],
  credit: localizedCopy["workshopWords.credit"],
  creditText: localizedCopy["workshopWords.creditText"],
  feedback: localizedCopy["workshopWords.feedback"],
  back: localizedCopy["workshopWords.back"],
}

// The three questions an adult can ask without looking down (EEF primary science: explain thinking, work scientifically).
export const hostQuestions = [
  localizedCopy["hostQuestions.0"],
  localizedCopy["hostQuestions.1"],
  localizedCopy["hostQuestions.2"],
]

const common = {
  adaptYoung: localizedCopy["common.adaptYoung"],
  adaptOlder: localizedCopy["common.adaptOlder"],
  adaptAccess: localizedCopy["common.adaptAccess"],
  adaptLanguage: localizedCopy["common.adaptLanguage"],
}

export const workshops = [
  {
    slug: 'spin-detectives', plate: 'F2',
    name: localizedCopy["workshops.spin-detectives.name"],
    model: localizedCopy["workshops.spin-detectives.model"],
    question: localizedCopy["workshops.spin-detectives.question"],
    choose: localizedCopy["workshops.spin-detectives.choose"],
    title: localizedCopy["workshops.spin-detectives.title"],
    description: localizedCopy["workshops.spin-detectives.description"],
    facts: {
      ages: localizedCopy["workshops.spin-detectives.facts.ages"],
      time: localizedCopy["workshops.spin-detectives.facts.time"],
      group: localizedCopy["workshops.spin-detectives.facts.group"],
      room: localizedCopy["workshops.spin-detectives.facts.room"],
      print: localizedCopy["workshops.spin-detectives.facts.print"],
      prep: localizedCopy["workshops.spin-detectives.facts.prep"],
    },
    need: [
      localizedCopy["workshops.spin-detectives.need.0"],
      localizedCopy["workshops.spin-detectives.need.1"],
      localizedCopy["workshops.spin-detectives.need.2"],
      localizedCopy["workshops.spin-detectives.need.3"],
      localizedCopy["workshops.spin-detectives.need.4"],
    ],
    before: [
      localizedCopy["workshops.spin-detectives.before.0"],
      localizedCopy["workshops.spin-detectives.before.1"],
      localizedCopy["workshops.spin-detectives.before.2"],
      localizedCopy["workshops.spin-detectives.before.3"],
    ],
    run: [
      ['0–4', localizedCopy["workshops.spin-detectives.run.0.1"]],
      ['4–8', localizedCopy["workshops.spin-detectives.run.1.1"]],
      ['8–15', localizedCopy["workshops.spin-detectives.run.2.1"]],
      ['15–29', localizedCopy["workshops.spin-detectives.run.3.1"]],
      ['29–35', localizedCopy["workshops.spin-detectives.run.4.1"]],
      ['35–42', localizedCopy["workshops.spin-detectives.run.5.1"]],
      ['42–45', localizedCopy["workshops.spin-detectives.run.6.1"]],
    ],
    moment: localizedCopy["workshops.spin-detectives.moment"],
    capacity: localizedCopy["workshops.spin-detectives.capacity"],
    settings: [localizedCopy["workshops.spin-detectives.settings.0"], localizedCopy["workshops.spin-detectives.settings.1"]],
    cell: localizedCopy["workshops.spin-detectives.cell"],
    predictions: [localizedCopy["workshops.spin-detectives.predictions.0"], localizedCopy["workshops.spin-detectives.predictions.1"], localizedCopy["workshops.spin-detectives.predictions.2"]],
    keep: [localizedCopy["workshops.spin-detectives.keep.0"], localizedCopy["workshops.spin-detectives.keep.1"], localizedCopy["workshops.spin-detectives.keep.2"], localizedCopy["workshops.spin-detectives.keep.3"]],
    sample: localizedCopy["workshops.spin-detectives.sample"],
    later: localizedCopy["workshops.spin-detectives.later"],
    adapt: [localizedCopy["workshops.spin-detectives.adapt.0"]],
    further: [
      localizedCopy["workshops.spin-detectives.further.0"],
      localizedCopy["workshops.spin-detectives.further.1"],
    ],
  },
  {
    slug: 'comet-lane', plate: 'A4',
    name: localizedCopy["workshops.comet-lane.name"],
    model: localizedCopy["workshops.comet-lane.model"],
    question: localizedCopy["workshops.comet-lane.question"],
    choose: localizedCopy["workshops.comet-lane.choose"],
    title: localizedCopy["workshops.comet-lane.title"],
    description: localizedCopy["workshops.comet-lane.description"],
    facts: {
      ages: localizedCopy["workshops.comet-lane.facts.ages"],
      time: localizedCopy["workshops.comet-lane.facts.time"],
      group: localizedCopy["workshops.comet-lane.facts.group"],
      room: localizedCopy["workshops.comet-lane.facts.room"],
      print: localizedCopy["workshops.comet-lane.facts.print"],
      prep: localizedCopy["workshops.comet-lane.facts.prep"],
    },
    need: [
      localizedCopy["workshops.comet-lane.need.0"],
      localizedCopy["workshops.comet-lane.need.1"],
      localizedCopy["workshops.comet-lane.need.2"],
      localizedCopy["workshops.comet-lane.need.3"],
      localizedCopy["workshops.comet-lane.need.4"],
    ],
    before: [
      localizedCopy["workshops.comet-lane.before.0"],
      localizedCopy["workshops.comet-lane.before.1"],
      localizedCopy["workshops.comet-lane.before.2"],
    ],
    run: [
      ['0–4', localizedCopy["workshops.comet-lane.run.0.1"]],
      ['4–18', localizedCopy["workshops.comet-lane.run.1.1"]],
      ['18–21', localizedCopy["workshops.comet-lane.run.2.1"]],
      ['21–34', localizedCopy["workshops.comet-lane.run.3.1"]],
      ['34–40', localizedCopy["workshops.comet-lane.run.4.1"]],
      ['40–45', localizedCopy["workshops.comet-lane.run.5.1"]],
    ],
    moment: localizedCopy["workshops.comet-lane.moment"],
    capacity: localizedCopy["workshops.comet-lane.capacity"],
    settings: [localizedCopy["workshops.comet-lane.settings.0"], localizedCopy["workshops.comet-lane.settings.1"]],
    cell: localizedCopy["workshops.comet-lane.cell"],
    predictions: [localizedCopy["workshops.comet-lane.predictions.0"], localizedCopy["workshops.comet-lane.predictions.1"], localizedCopy["workshops.comet-lane.predictions.2"]],
    keep: [localizedCopy["workshops.comet-lane.keep.0"], localizedCopy["workshops.comet-lane.keep.1"], localizedCopy["workshops.comet-lane.keep.2"], localizedCopy["workshops.comet-lane.keep.3"]],
    sample: localizedCopy["workshops.comet-lane.sample"],
    later: localizedCopy["workshops.comet-lane.later"],
    adapt: [localizedCopy["workshops.comet-lane.adapt.0"]],
    further: [
      localizedCopy["workshops.comet-lane.further.0"],
      localizedCopy["workshops.comet-lane.further.1"],
    ],
  },
  {
    slug: 'ring-lane', plate: 'F1',
    name: localizedCopy["workshops.ring-lane.name"],
    model: localizedCopy["workshops.ring-lane.model"],
    question: localizedCopy["workshops.ring-lane.question"],
    choose: localizedCopy["workshops.ring-lane.choose"],
    title: localizedCopy["workshops.ring-lane.title"],
    description: localizedCopy["workshops.ring-lane.description"],
    facts: {
      ages: localizedCopy["workshops.ring-lane.facts.ages"],
      time: localizedCopy["workshops.ring-lane.facts.time"],
      group: localizedCopy["workshops.ring-lane.facts.group"],
      room: localizedCopy["workshops.ring-lane.facts.room"],
      print: localizedCopy["workshops.ring-lane.facts.print"],
      prep: localizedCopy["workshops.ring-lane.facts.prep"],
    },
    need: [
      localizedCopy["workshops.ring-lane.need.0"],
      localizedCopy["workshops.ring-lane.need.1"],
      localizedCopy["workshops.ring-lane.need.2"],
      localizedCopy["workshops.ring-lane.need.3"],
    ],
    before: [
      localizedCopy["workshops.ring-lane.before.0"],
      localizedCopy["workshops.ring-lane.before.1"],
      localizedCopy["workshops.ring-lane.before.2"],
    ],
    run: [
      ['0–3', localizedCopy["workshops.ring-lane.run.0.1"]],
      ['3–10', localizedCopy["workshops.ring-lane.run.1.1"]],
      ['10–16', localizedCopy["workshops.ring-lane.run.2.1"]],
      ['16–22', localizedCopy["workshops.ring-lane.run.3.1"]],
      ['22–27', localizedCopy["workshops.ring-lane.run.4.1"]],
      ['27–30', localizedCopy["workshops.ring-lane.run.5.1"]],
    ],
    moment: localizedCopy["workshops.ring-lane.moment"],
    capacity: localizedCopy["workshops.ring-lane.capacity"],
    settings: [localizedCopy["workshops.ring-lane.settings.0"], localizedCopy["workshops.ring-lane.settings.1"]],
    cell: localizedCopy["workshops.ring-lane.cell"],
    predictions: [localizedCopy["workshops.ring-lane.predictions.0"], localizedCopy["workshops.ring-lane.predictions.1"], localizedCopy["workshops.ring-lane.predictions.2"]],
    keep: [localizedCopy["workshops.ring-lane.keep.0"], localizedCopy["workshops.ring-lane.keep.1"], localizedCopy["workshops.ring-lane.keep.2"], localizedCopy["workshops.ring-lane.keep.3"]],
    sample: localizedCopy["workshops.ring-lane.sample"],
    later: localizedCopy["workshops.ring-lane.later"],
    adapt: [localizedCopy["workshops.ring-lane.adapt.0"]],
    further: [
      localizedCopy["workshops.ring-lane.further.0"],
      localizedCopy["workshops.ring-lane.further.1"],
    ],
  },
  {
    slug: 'butterfly-turn', plate: 'B1',
    name: localizedCopy["workshops.butterfly-turn.name"],
    model: localizedCopy["workshops.butterfly-turn.model"],
    question: localizedCopy["workshops.butterfly-turn.question"],
    choose: localizedCopy["workshops.butterfly-turn.choose"],
    title: localizedCopy["workshops.butterfly-turn.title"],
    description: localizedCopy["workshops.butterfly-turn.description"],
    facts: {
      ages: localizedCopy["workshops.butterfly-turn.facts.ages"],
      time: localizedCopy["workshops.butterfly-turn.facts.time"],
      group: localizedCopy["workshops.butterfly-turn.facts.group"],
      room: localizedCopy["workshops.butterfly-turn.facts.room"],
      print: localizedCopy["workshops.butterfly-turn.facts.print"],
      prep: localizedCopy["workshops.butterfly-turn.facts.prep"],
    },
    need: [
      localizedCopy["workshops.butterfly-turn.need.0"],
      localizedCopy["workshops.butterfly-turn.need.1"],
      localizedCopy["workshops.butterfly-turn.need.2"],
      localizedCopy["workshops.butterfly-turn.need.3"],
      localizedCopy["workshops.butterfly-turn.need.4"],
    ],
    before: [
      localizedCopy["workshops.butterfly-turn.before.0"],
      localizedCopy["workshops.butterfly-turn.before.1"],
      localizedCopy["workshops.butterfly-turn.before.2"],
    ],
    run: [
      ['0–5', localizedCopy["workshops.butterfly-turn.run.0.1"]],
      ['5–30', localizedCopy["workshops.butterfly-turn.run.1.1"]],
      ['30–34', localizedCopy["workshops.butterfly-turn.run.2.1"]],
      ['34–50', localizedCopy["workshops.butterfly-turn.run.3.1"]],
      ['50–56', localizedCopy["workshops.butterfly-turn.run.4.1"]],
      ['56–60', localizedCopy["workshops.butterfly-turn.run.5.1"]],
    ],
    moment: localizedCopy["workshops.butterfly-turn.moment"],
    capacity: localizedCopy["workshops.butterfly-turn.capacity"],
    settings: [localizedCopy["workshops.butterfly-turn.settings.0"], localizedCopy["workshops.butterfly-turn.settings.1"]],
    cell: localizedCopy["workshops.butterfly-turn.cell"],
    predictions: [localizedCopy["workshops.butterfly-turn.predictions.0"], localizedCopy["workshops.butterfly-turn.predictions.1"], localizedCopy["workshops.butterfly-turn.predictions.2"]],
    keep: [localizedCopy["workshops.butterfly-turn.keep.0"], localizedCopy["workshops.butterfly-turn.keep.1"], localizedCopy["workshops.butterfly-turn.keep.2"], localizedCopy["workshops.butterfly-turn.keep.3"]],
    sample: localizedCopy["workshops.butterfly-turn.sample"],
    later: localizedCopy["workshops.butterfly-turn.later"],
    adapt: [localizedCopy["workshops.butterfly-turn.adapt.0"]],
    further: [
      localizedCopy["workshops.butterfly-turn.further.0"],
      localizedCopy["workshops.butterfly-turn.further.1"],
    ],
  },
]

export const workshopRoutes = workshops.map(item => 'teachers/' + item.slug)
export const workshopFor = route => workshops.find(item => 'teachers/' + item.slug === route)

const paperLabel = (paper, lang) => paper === 'A4' ? 'A4' : lang === 'es' ? 'Carta' : 'US Letter'
const buildLinks = (item, lang, base) => `<span class="workshop-pdfs"><span>${e(workshopWords.build[lang])}</span>${
  ['A4', 'US_LETTER'].map(paper => link(base + singlePath(item.plate, paper, lang), paperLabel(paper, lang) + ' PDF', 'button secondary')).join('')}</span>`
const factRows = (item, lang, keys = ['ages', 'time', 'group', 'room', 'print', 'prep']) =>
  keys.map(key => `<div><dt>${e(workshopWords[key === 'print' ? 'printNeed' : key][lang])}</dt><dd>${e(item.facts[key][lang])}</dd></div>`).join('')

/** A workshop card on the teacher page. The id keeps the model anchors that model pages link to. */
export function workshopCard(item, lang, base) {
  const plate = plateById(item.plate)
  return `<article class="teacher-packet workshop-card panel" id="${plate.model}"><img src="${base}${specimenPath(plate.model)}" alt="" width="140" height="100">
    <p class="eyebrow">${plate.id} ${e(item.model[lang])} · ${e(item.facts.time[lang])}</p><h3>${e(item.name[lang])}</h3><p><strong>${e(item.question[lang])}</strong></p>
    <p class="workshop-chips"><span class="chip">${e(item.facts.ages[lang])}</span><span class="chip">${e(item.facts.group[lang])}</span></p>
    <dl class="workshop-rows">${factRows(item, lang, ['room', 'print', 'prep'])}</dl>
    <div class="workshop-card-actions">${link(base + publicPath('teachers/' + item.slug, lang), workshopWords.guide[lang] + ' →', 'button primary')}${buildLinks(item, lang, base)}</div></article>`
}

/** The printable guide: host sheet, team log, talk and follow-up. */
export function workshopBody(item, lang, base) {
  const t = key => workshopWords[key][lang]
  const plate = plateById(item.plate)
  const list = (items, tag = 'ul', cls = '') => `<${tag}${cls ? ' class="' + cls + '"' : ''}>${items.map(x => '<li>' + e(x[lang]) + '</li>').join('')}</${tag}>`
  const trials = [1, 2, 3, 4, 5]
  return `<header class="product-hero workshop-hero"><div><p class="eyebrow">${e(t('guide'))} · ${plate.id} ${e(item.model[lang])}</p><h1>${e(item.name[lang])}</h1>
    <p class="lede">${e(item.question[lang])}</p>
    <div class="actions"><button type="button" class="button primary" data-print-page hidden>${e(t('print'))}</button>${buildLinks(item, lang, base)}</div>
    <p class="workshop-print-hint">${e(t('printHint'))}</p>
    <p class="workshop-links">${link(base + publicPath(plate.chapter + '/' + plate.model, lang), t('steps'), 'text-link')} · ${link(base + publicPath('teachers', lang), t('back'), 'text-link')}</p></div>
    <figure class="workshop-hero-art"><img src="${base}${specimenPath(plate.model)}" alt="" width="280" height="200"></figure>
    <div class="workshop-hero-facts"><dl class="workshop-facts">${factRows(item, lang)}</dl><p class="workshop-plan-note">${e(t('plan'))}</p></div></header>
  <section class="workshop-sheet" aria-labelledby="host-title"><h2 id="host-title" class="sheet-title"><span class="sheet-number">1</span> ${e(t('host'))}</h2>
    <div class="workshop-columns"><div><h3>${e(t('before'))}</h3>${list(item.before, 'ol')}</div><div><h3>${e(t('need'))}</h3>${list(item.need)}</div></div>
    <h3>${e(t('run'))}</h3>
    <table class="workshop-run"><thead><tr><th scope="col">${e(t('minutes'))}</th><th scope="col">${e(t('happens'))}</th></tr></thead>
      <tbody>${item.run.map(([min, text]) => `<tr><th scope="row">${min}</th><td>${e(text[lang])}</td></tr>`).join('')}</tbody></table>
    <p>${e(item.capacity[lang])}</p>
    <div class="workshop-columns"><div><h3>${e(t('moment'))}</h3><p>${e(item.moment[lang])}</p></div>
      <div><h3>${e(t('ask'))}</h3>${list(hostQuestions, 'ol', 'host-questions')}</div></div></section>
  <section class="workshop-sheet workshop-log" aria-labelledby="log-title"><h2 id="log-title" class="sheet-title"><span class="sheet-number">2</span> ${e(t('log'))}</h2>
    <p class="write-line">${e(t('team'))}:</p>
    <p><strong>${e(t('ourQuestion'))}:</strong> ${e(item.question[lang])}</p>
    <p><strong>${e(t('predict'))}:</strong></p><ul class="choice-row">${item.predictions.map(x => '<li>' + e(x[lang]) + '</li>').join('')}</ul>
    <p><strong>${e(t('keep'))}:</strong></p><ul class="tick-row">${item.keep.map(x => '<li>' + e(x[lang]) + '</li>').join('')}</ul>
    <table class="workshop-tally"><thead><tr><th scope="col"></th>${trials.map(n => `<th scope="col">${n}</th>`).join('')}</tr></thead>
      <tbody>${item.settings.map(row => `<tr><th scope="row">${e(row[lang])}</th>${trials.map(() => `<td aria-label="${e(item.cell[lang])}"></td>`).join('')}</tr>`).join('')}</tbody>
      <caption>${e(item.cell[lang])} · ${e(t('unclear'))}</caption></table>
    <p><strong>${e(t('claim'))}:</strong></p>${workshopWords.claimLines.map(x => `<p class="write-line">${e(x[lang])}</p>`).join('')}
    <div class="draw-box"><p>${e(t('draw'))}</p></div></section>
  <section class="workshop-sheet" aria-labelledby="talk-title"><h2 id="talk-title" class="sheet-title"><span class="sheet-number">3</span> ${e(t('talk'))}</h2>
    <div class="workshop-columns"><div><h3>${e(t('sample'))}</h3><blockquote class="workshop-sample"><p>${e(item.sample[lang])}</p></blockquote><p class="workshop-plan-note">${e(t('sampleNote'))}</p></div>
      <div><h3>${e(t('later'))}</h3><p class="workshop-later">${e(item.later[lang])}</p><p class="workshop-plan-note">${e(t('laterNote'))}</p></div></div>
    <div class="workshop-columns"><div><h3>${e(t('adapt'))}</h3>${list([...item.adapt, common.adaptYoung, common.adaptOlder, common.adaptAccess, common.adaptLanguage])}</div>
      <div><h3>${e(t('further'))}</h3>${list(item.further)}</div></div>
    <h3>${e(t('exit'))}</h3><div class="exit-tickets">${[1, 2].map(() => `<div class="exit-ticket">${workshopWords.exitLines.map(x => `<p class="write-line">${e(x[lang])}</p>`).join('')}</div>`).join('')}</div>
    <h3>${e(t('credit'))}</h3><p>${e(creditLine(plate.model, lang))}</p><p>${e(t('creditText'))} ${link(base + publicPath('use', lang), siteLabels.use[lang], 'text-link')}</p>
    <p>${link(base + publicPath('contact', lang) + '?topic=school', t('feedback') + ' →', 'text-link')}</p></section>`
}
