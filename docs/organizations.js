// Pages for organisations: a hub, three offers, the classroom unit and the evidence page. Each
// offer says who it is for, what they receive, what it needs, what it costs and how to start.
// Prices and terms live in organizations.json (terms.*), translated like any other copy. An undecided one is a
// visible PRICE, TERM or DECISION placeholder in square brackets; `bun scripts/check_site.mjs --release` refuses it.
import copy from './assets/copy/organizations.json?v=7724033ed62a' with { type: 'json' }
import { escapeHtml as e, publicPath, siteLabels } from './site-navigation.js?v=7724033ed62a'
import { commercialRights } from './design-license.js?v=7724033ed62a'
import { plateFor } from './book/catalog.js?v=7724033ed62a'
import { fieldModel } from './atlas-guide.js?v=7724033ed62a'
import { workshops } from './workshops.js?v=7724033ed62a'

export const organizationRoutes = ['organizations', 'organizations/sponsors', 'organizations/academies',
  'organizations/licensing', 'organizations/classroom-unit', 'evidence']
/** The pages with a print button: every offer and the pilot sheets. */
export const printableRoutes = organizationRoutes.filter(route => route !== 'organizations')

const c = (key, lang) => {
  if (!copy[key]) throw new RangeError('No organisation copy ' + key)
  return copy[key][lang]
}
const list = (prefix, lang) => Object.keys(copy).filter(key => key.startsWith(prefix + '.')).map(key => copy[key][lang])
// A price or term in its own span, so the web dictionaries translate it apart from its label.
// Only a placeholder is marked translate="no": it stays visible, untranslated, until it is decided.
const term = (key, lang) => {
  const text = c(key, lang)
  return `<span${/^\[(?:PRICE|TERM|DECISION):/.test(text) ? ' class="placeholder" translate="no"' : ''}>${e(text)}</span>`
}
const link = (href, label, cls) => `<a class="${cls}" href="${e(href)}">${e(label)}</a>`
const contact = (topic, lang, base) => base + publicPath('contact', lang) + '?topic=' + topic

// Counted only from reviewed real records; the build passes the counts in (scripts/build_site.mjs).
export function evidenceCounts(records) {
  const reviewed = record => record.status === 'completed' && record.is_example === false && record.review?.decision === 'accepted'
  return {
    sessions: records.filter(r => r.record_type === 'session_observation' && r.evidence_kind === 'structured_group_observation' && reviewed(r)).length,
    flights: records.filter(r => r.record_type === 'flight_test' && r.evidence_kind === 'physical' && reviewed(r)).length,
  }
}

const offers = {
  'organizations/sponsors': {
    key: 'sponsors', topic: 'sponsor',
    cost: lang => term('terms.sponsors.price', lang),
  },
  'organizations/academies': {
    key: 'academies', topic: 'academy',
    cost: lang => term('terms.academies.price', lang) +
      `<br>${e(c('academies.term', lang))}: ${term('terms.academies.term', lang)}`,
  },
  'organizations/licensing': {
    key: 'licensing', topic: 'licence',
    cost: lang => term('terms.licensing.price', lang),
  },
  'organizations/classroom-unit': {
    key: 'unit', topic: 'unit',
    cost: lang => `${e(c('unit.teacher', lang))}: ${term('terms.unit.teacher', lang)}` +
      `<br>${e(c('unit.school', lang))}: ${term('terms.unit.school', lang)}`,
  },
}

// The pilot is an offer too: free for the host, so its cost is a fixed word, not a term to decide.
const pilot = { key: 'pilot', cost: lang => e(c('pilot.cost', lang)) }

function facts(offer, lang) {
  const k = offer.key
  const items = values => `<ul class="need-list">${values.map(text => '<li>' + e(text) + '</li>').join('')}</ul>`
  return `<dl class="plate-glance offer-facts">
      <div><dt>${c('org.who', lang)}</dt><dd>${e(c(k + '.who', lang))}</dd></div>
      <div><dt>${c('org.receive', lang)}</dt><dd>${items(list(k + '.receive', lang))}</dd></div>
      <div><dt>${c('org.needs', lang)}</dt><dd>${items(list(k + '.needs', lang))}</dd></div>
      <div><dt>${c('org.cost', lang)}</dt><dd>${offer.cost(lang)}</dd></div>
      <div><dt>${c('org.start', lang)}</dt><dd>${e(c(k + '.start', lang))}</dd></div>
    </dl>`
}

function hero(eyebrow, title, lede, action) {
  return `<header class="product-hero product-hero-text"><div><p class="eyebrow">${e(eyebrow)}</p><h1>${e(title)}</h1>
    <p class="lede">${e(lede)}</p>${action ? `<div class="actions">${action}</div>` : ''}</div></header>`
}

const printButton = label => `<div class="actions"><button type="button" class="button secondary" data-print-page hidden>${e(label)}</button></div>`

function licensingCatalog(lang, base) {
  const item = model => {
    const plate = plateFor(model)
    return `<li><a href="${e(base + publicPath(plate.chapter + '/' + model, lang))}">${plate.id} ${e(fieldModel(model, lang).name)}</a></li>`
  }
  const group = (status, title, note) => `<div class="licence-group" data-commercial="${status}"><h3>${e(c(title, lang))}</h3><p>${e(c(note, lang))}</p>
      <ul class="ready-list">${commercialRights[status].map(item).join('')}</ul></div>`
  return `<section aria-labelledby="catalog-title"><h2 id="catalog-title">${c('licensing.catalogTitle', lang)}</h2>
    <div class="org-grid">${group('available', 'licensing.available', 'licensing.availableNote')}${group('after-source-check', 'licensing.conditional', 'licensing.conditionalNote')}${group('not-available', 'licensing.unavailable', 'licensing.unavailableNote')}</div>
    <p>${e(c('licensing.traditional', lang).replace('{model}', 'A4 ' + fieldModel('tupolev-tu144', lang).name))}</p>
    <p>${e(c('licensing.marks', lang))}</p>
    <p class="licence-warning"><strong>${e(c('licensing.watermark', lang))}</strong></p></section>
  <section aria-labelledby="covers-title"><h2 id="covers-title">${c('licensing.coversTitle', lang)}</h2>
    <ul class="ready-list licence-fields">${list('licensing.covers', lang).map(text => '<li>' + e(text) + '</li>').join('')}</ul>
    <p>${e(c('licensing.free', lang))} ${link(base + publicPath('use', lang), siteLabels.use[lang] + ' →', 'text-link')}</p></section>`
}

// Two of the four sessions follow NASA activities whose terms are unconfirmed; the note goes once both are cleared.
const sourceCheck = route => ['organizations/academies', 'organizations/classroom-unit'].includes(route) &&
  ['ring', 'samara'].some(model => !commercialRights.available.includes(model))

function offerBody(route, lang, base) {
  const offer = offers[route]
  const k = offer.key
  const extra = route === 'organizations/licensing' ? licensingCatalog(lang, base)
    : route === 'organizations/academies' ? `<section aria-labelledby="why-title"><h2 id="why-title">${c('academies.whyTitle', lang)}</h2><p>${e(c('academies.why', lang))}</p></section>`
    : route === 'organizations/classroom-unit' ? `<section><p>${e(c('unit.free', lang))} ${link(base + publicPath('teachers', lang), c('unit.freeLink', lang) + ' →', 'text-link')}</p></section>`
    : ''
  return hero(siteLabels.organizations[lang], c(k + '.title', lang), c(k + '.lede', lang),
    link(contact(offer.topic, lang, base), c(k + '.action', lang), 'button primary')) +
    `<section class="offer-sheet" aria-labelledby="offer-title"><h2 id="offer-title">${c('org.offer', lang)}</h2>
    ${facts(offer, lang)}
    ${copy[k + '.honest'] ? `<p class="hint">${e(c(k + '.honest', lang))}</p>` : ''}
    ${sourceCheck(route) ? `<p class="hint">${e(c('org.sourceCheck', lang))}</p>` : ''}</section>
  ${extra}
  <section class="teacher-orgs panel" aria-labelledby="free-title"><h2 id="free-title">${c('org.freeTitle', lang)}</h2><p>${e(c('org.free', lang))}</p></section>
  ${printButton(c('org.print', lang))}`
}

function hubBody(lang, base) {
  const card = (href, title, text) => `<li><h2>${link(href, title, 'text-link')}</h2><p>${e(text)}</p></li>`
  const page = route => base + publicPath(route, lang)
  return hero(siteLabels.organizations[lang], c('hub.title', lang), c('hub.lede', lang), '') +
    `<ul class="org-doors">
      ${card(page('organizations/sponsors'), c('sponsors.title', lang), c('hub.sponsors', lang))}
      ${card(page('organizations/academies'), c('academies.title', lang), c('hub.academies', lang))}
      ${card(page('organizations/licensing'), c('licensing.title', lang), c('hub.licensing', lang))}
      ${card(page('organizations/classroom-unit'), c('unit.title', lang), c('hub.unit', lang))}
      ${card(page('flight-book'), c('hub.bookTitle', lang), c('hub.book', lang))}
      ${card(page('evidence'), c('hub.pilotTitle', lang), c('hub.pilot', lang))}
    </ul>
  <section class="teacher-orgs panel" aria-labelledby="free-title"><h2 id="free-title">${c('org.freeTitle', lang)}</h2><p>${e(c('org.free', lang))}</p></section>
  <p class="actions">${link(contact('other', lang, base), c('org.write', lang), 'button primary')}</p>
  <p class="hint">${e(c('hub.unsure', lang))}</p>`
}

function evidenceBody(lang, base, counts) {
  const line = label => `<p class="write-line">${e(label)}:</p>`
  const workshopNames = workshops.map(item => '<span>' + e(item.name[lang]) + '</span>').join(' · ')
  return hero(siteLabels.evidence[lang], c('evidence.title', lang), c('evidence.lede', lang),
    link(contact('pilot', lang, base), c('evidence.action', lang), 'button primary')) +
  `<section aria-labelledby="counts-title"><h2 id="counts-title" class="sr-only">${c('evidence.title', lang)}</h2>
    <dl class="plate-glance evidence-counts" data-evidence-sessions="${counts.sessions}">
      <div><dt>${c('evidence.sessions', lang)}</dt><dd>${counts.sessions}</dd></div>
      <div><dt>${c('evidence.flights', lang)}</dt><dd>${counts.flights}</dd></div>
    </dl>
    <p><strong>${e(c(counts.sessions ? 'evidence.some' : 'evidence.none', lang))}</strong></p></section>
  <section aria-labelledby="pilot-offer-title"><h2 id="pilot-offer-title">${c('org.offer', lang)}</h2>
    ${facts(pilot, lang)}</section>
  <section aria-labelledby="kinds-title"><h2 id="kinds-title">${c('evidence.kindsTitle', lang)}</h2>
    <dl class="plate-glance age-bands">${[0, 1, 2].map(i => `<div><dt>${e(c(`evidence.kinds.${i}.0`, lang))}</dt><dd>${e(c(`evidence.kinds.${i}.1`, lang))}</dd></div>`).join('')}</dl></section>
  <section class="workshop-sheet" aria-labelledby="pilot-title"><h2 id="pilot-title" class="sheet-title"><span class="sheet-number">1</span> ${c('evidence.pilotTitle', lang)}</h2>
    <ol class="host-questions">${list('evidence.steps', lang).map(text => '<li>' + e(text) + '</li>').join('')}</ol>
    <p>${e(c('evidence.time', lang))}</p>
    <p>${link(base + publicPath('teachers', lang), c('unit.freeLink', lang) + ' →', 'text-link')} <span class="hint">${workshopNames}</span></p>
    <p class="hint">${e(c('evidence.privacy', lang))}</p></section>
  <section class="workshop-sheet workshop-log" aria-labelledby="sheet-title"><h2 id="sheet-title" class="sheet-title"><span class="sheet-number">2</span> ${c('evidence.sheetTitle', lang)}</h2>
    <p>${e(c('evidence.sheetIntro', lang))}</p>
    ${list('evidence.fields', lang).map(line).join('')}
    <p class="hint">${e(c('evidence.settings', lang))}</p>
    <h3>${c('evidence.quoteTitle', lang)}</h3>
    <p class="write-line"></p><p class="write-line"></p>
    <p class="write-line">${e(c('evidence.quoteConsent', lang))}</p></section>
  ${printButton(c('evidence.printSheets', lang))}`
}

/** Title, description, breadcrumb trail and body for one organisation page. */
export function organizationPage(route, lang, base, counts = { sessions: 0, flights: 0 }) {
  if (route === 'evidence') return {
    title: c('evidence.searchTitle', lang), description: c('evidence.description', lang),
    trail: [{ label: siteLabels.evidence[lang], route }], body: evidenceBody(lang, base, counts),
  }
  if (route === 'organizations') return {
    title: c('hub.searchTitle', lang), description: c('hub.description', lang),
    trail: [{ label: siteLabels.organizations[lang], route }], body: hubBody(lang, base),
  }
  const k = offers[route].key
  return {
    title: c(k + '.searchTitle', lang), description: c(k + '.description', lang),
    trail: [{ label: siteLabels.organizations[lang], route: 'organizations' }, { label: c(k + '.short', lang), route }],
    body: offerBody(route, lang, base),
  }
}
