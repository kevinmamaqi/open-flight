import { collection, displayName, coverArt } from './web-collection.js?v=308b50cdb340'
import { experiments } from './assets/planes/experiments.js?v=308b50cdb340'
import localizedCopy from "./assets/copy/site-pages.json?v=308b50cdb340" with { type: "json" }
import { book, chapterById, chapterLabel, chapters, plateById, plateFor, plates } from './book/catalog.js?v=308b50cdb340'
import { fieldModel } from './atlas-guide.js?v=308b50cdb340'
import { specimenPath } from './model-appearance.js?v=308b50cdb340'
import { workshopHome } from './assets/workshop-address.js?v=308b50cdb340'
import { defaultPrintPath, plateMarkup, plateSteps } from './plate.js?v=308b50cdb340'
import { chapterBody as writtenChapter, contestScorecard, contestWords } from './book/render-chapter.js?v=308b50cdb340'
import { singlePath } from './print-and-play.js?v=308b50cdb340'
import { balloonArt, balloonRoute, balloonText } from './book/chapters/paper-balloons.js?v=308b50cdb340'
import { balloonBody } from './book/render-paper-balloons.js?v=308b50cdb340'
import { availableIn, breadcrumbs, escapeHtml as e, navHref, pageLabel, publicPath, siteFooter, siteHeader, siteLabels, siteLocales } from './site-navigation.js?v=308b50cdb340'
import { readingTogether } from './site-home.js?v=308b50cdb340'
import { useBody, useWords } from './use-page.js?v=308b50cdb340'
import { basedOn, creditLine, designLicense, designPage } from './design-license.js?v=308b50cdb340'
import { specimenPath as specimen } from './model-appearance.js?v=308b50cdb340'
import { workshopBody, workshopCard, workshopFor, workshopRoutes, workshops, workshopWords, hostQuestions } from './workshops.js?v=308b50cdb340'
import { organizationPage, organizationRoutes, printableRoutes } from './organizations.js?v=308b50cdb340'
import orgCopy from './assets/copy/organizations.json?v=308b50cdb340' with { type: 'json' }
import { galleryDialog, galleryFigure, galleryText, ownCredit, ownRights } from './image-gallery.js?v=308b50cdb340'

const w = (en, es, ru) => ({ en, es, ru })

// Search titles name what a reader looks for; the page H1 keeps the book's chapter name.
const chapterSearchTitles = {
  'how-it-flies': localizedCopy["chapterSearchTitles.how-it-flies"],
  nature: localizedCopy["chapterSearchTitles.nature"],
  airplanes: localizedCopy["chapterSearchTitles.airplanes"],
  butterflies: localizedCopy["chapterSearchTitles.butterflies"],
  'flying-objects': localizedCopy["chapterSearchTitles.flying-objects"],
  history: localizedCopy["chapterSearchTitles.history"],
  space: localizedCopy["chapterSearchTitles.space"],
  experiments: localizedCopy["chapterSearchTitles.experiments"],
}
const modelSearchNoun = {
  airplanes: localizedCopy["modelSearchNoun.airplanes"],
  butterflies: localizedCopy["modelSearchNoun.butterflies"],
  ring: localizedCopy["modelSearchNoun.ring"],
  tandem: localizedCopy["modelSearchNoun.tandem"],
}
const modelPrintLine = localizedCopy["modelPrintLine"]
// The two classroom experiments get titles that name the experiment, not only the object.
const modelSearchPages = {
  'tupolev-tu144': {
    title: localizedCopy["modelSearchPages.tupolev-tu144.title"],
    description: localizedCopy["modelSearchPages.tupolev-tu144.description"],
  },
  samara: {
    title: localizedCopy["modelSearchPages.samara.title"],
    description: localizedCopy["modelSearchPages.samara.description"],
  },
}
const copy = {
  print: localizedCopy["copy.print"],
  printChapter: localizedCopy["copy.printChapter"],
  plates: localizedCopy["copy.plates"],
  chapter: localizedCopy["copy.chapter"],
  previous: localizedCopy["copy.previous"],
  next: localizedCopy["copy.next"],
  contents: localizedCopy["copy.contents"],
}

// The opening paragraphs of the three design chapters.
const chapterIntros = {
  airplanes: [
    localizedCopy["chapterIntros.airplanes.0"],
    localizedCopy["chapterIntros.airplanes.1"],
    localizedCopy["chapterIntros.airplanes.2"],
  ],
  butterflies: [
    localizedCopy["chapterIntros.butterflies.0"],
    localizedCopy["chapterIntros.butterflies.1"],
  ],
  'flying-objects': [
    localizedCopy["chapterIntros.flying-objects.0"],
    localizedCopy["chapterIntros.flying-objects.1"],
  ],
}

const products = {
  designs: { redirect: true },
  use: { description: useWords.description },
  contact: {
    description: localizedCopy["products.contact.description"],
  },
  'flight-book': {
    description: localizedCopy["products.flight-book.description"],
  },
  'contest-scorecard': {},
  teachers: {
    description: localizedCopy["products.teachers.description"],
    links: [
      [localizedCopy["products.teachers.links.0.0"], lang => navHref('classroom', lang, '')],
      [localizedCopy["products.teachers.links.1.0"], lang => 'library/family-lesson-' + lang + '.html'],
      [copy.print, lang => publicPath('print', lang)],
    ],
  },
  'motor-lab': {
    image: 'assets/motor/saddle-illustration.svg', tool: 'motor',
    action: localizedCopy["products.motor-lab.action"],
    description: localizedCopy["products.motor-lab.description"],
    links: [
      [localizedCopy["products.motor-lab.links.0.0"], () => 'assets/motor/OF-M0-r1-A4.pdf'],
      [siteLabels.next, lang => 'next.html?lang=' + lang],
    ],
  },
}
const familyChapters = chapters.filter(chapter => chapter.family).map(chapter => chapter.id)
// Chapters written as text (How flight works, Contests and records, The flight lab).
const textChapters = chapters.filter(chapter => chapter.route && !chapter.family).map(chapter => chapter.id)
export const productRoutes = [
  ...Object.keys(products),
  ...familyChapters,
  ...textChapters,
  ...collection.map(plate => plate.chapter + '/' + plate.model),
  balloonRoute,
  ...workshopRoutes,
  ...organizationRoutes,
]
/** Routes that belong in the sitemap: redirects are left out. */
export const sitemapRoutes = productRoutes.filter(route => !products[route]?.redirect)

const absolute = (route, lang) => workshopHome + publicPath(route, lang)
const ogLocale = localizedCopy["ogLocale"]
const link = (href, label, cls = '') => `<a href="${e(href)}"${cls ? ' class="' + cls + '"' : ''}>${e(label)}</a>`

export function languageAlternates(route) {
  return [...siteLocales.map(lang => [lang, absolute(route, lang)]), ['x-default', absolute(route, 'en')]]
}

const jsonLd = data => `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`
const openFlight = { '@type': 'Organization', name: 'Open Flight', url: workshopHome }

// A model page as schema.org HowTo: its steps, what you need, its printable PDF, its licence and
// the credit line. Search engines and agents read the same terms the page shows.
function designData(model, lang, description) {
  const plate = plateFor(model)
  const field = fieldModel(model, lang)
  const origin = basedOn(model, lang)
  return {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: field.name, identifier: plate.id, description, inLanguage: lang, url: designPage(model, lang),
    image: workshopHome + specimen(model), isAccessibleForFree: true,
    creator: openFlight, copyrightHolder: openFlight,
    license: designLicense.url, creditText: creditLine(model, lang),
    acquireLicensePage: workshopHome + publicPath('use', lang),
    ...(origin && { isBasedOn: { '@type': 'CreativeWork', name: origin } }),
    supply: [{ '@type': 'HowToSupply', name: field.materials }],
    step: plateSteps(model, lang).map((step, i) => ({
      '@type': 'HowToStep', position: i + 1, ...(step.title && { name: step.title }), text: step.action,
    })),
    associatedMedia: ['A4', 'US_LETTER'].map(paper => ({
      '@type': 'MediaObject', name: field.name + ' · ' + paper.replace('_', ' '),
      contentUrl: workshopHome + defaultPrintPath(model, paper, lang).replace(/#.*$/, ''), encodingFormat: 'application/pdf',
    })),
    subjectOf: {
      '@type': 'Dataset', name: field.name + ' · Open Flight', creator: openFlight, license: designLicense.url,
      description: field.name + ': ' + w('design data, materials, build steps and printable files.', 'datos del modelo, materiales, pasos de montaje y archivos imprimibles.', 'данные модели, материалы, шаги сборки и файлы для печати.')[lang],
      encodingFormat: 'application/json', url: workshopHome + 'api/v1/models/' + model + '.json',
    },
  }
}

function head(route, lang, title, description, trail, extra = []) {
  const itemListElement = trail.map(({ label, route }, index) => ({
    '@type': 'ListItem', position: index + 1, name: label, item: absolute(route, lang),
  }))
  const structured = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement }
  const model = route.includes('/') && plateFor(route.split('/')[1]) ? route.split('/')[1] : null
  return `<title>${e(title)}</title>
  <meta name="description" content="${e(description)}">
  <link rel="canonical" href="${absolute(route, lang)}">
  ${languageAlternates(route).map(([locale, href]) => `<link rel="alternate" hreflang="${locale}" href="${href}">`).join('\n  ')}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Open Flight">
  <meta property="og:locale" content="${ogLocale[lang]}">
  ${siteLocales.filter(locale => locale !== lang).map(locale => `<meta property="og:locale:alternate" content="${ogLocale[locale]}">`).join('\n  ')}
  <meta property="og:title" content="${e(title)}">
  <meta property="og:description" content="${e(description)}">
  <meta property="og:url" content="${absolute(route, lang)}">
  <meta property="og:image" content="${workshopHome + 'assets/brand/social-' + lang + '.png'}">
  <meta property="og:image:alt" content="Open Flight">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="alternate" type="application/json" title="Open Flight design catalog" href="${workshopHome}api/v1/${model ? 'models/' + model : 'models'}.json">
  ${model ? `<link rel="license" href="${designLicense.url}">` : ''}
  ${[structured, ...(model ? [designData(model, lang, description)] : []), ...extra].map(jsonLd).join('\n  ')}`
}

function plateCard(plate, lang, base) {
  return `<li><a class="plate-card panel" href="${e(base + publicPath(plate.chapter + '/' + plate.model, lang))}">
    <span class="plate-card-art stage-grid"><img src="${base}${e(coverArt(plate))}" alt="" loading="lazy" decoding="async"></span>
    <span class="plate-card-copy"><small>${plate.id}</small><strong>${e(displayName(plate, lang))}</strong>
    <span>${e(plate.lineage[lang])}</span>
    <span class="plate-badges"><span class="chip">${e(plate.kind[lang])}</span></span></span>
  </a></li>`
}

function balloonCard(lang, base) {
  const t = balloonText[lang]
  return `<li><a class="plate-card panel" href="${base}${publicPath(balloonRoute, lang)}">
    <span class="plate-card-art stage-grid"><img src="${base}${balloonArt}" alt="" loading="lazy" decoding="async"></span>
    <span class="plate-card-copy"><small>${e(t.name)}</small><strong>${e(t.title)}</strong>
    <span>${e(t.description)}</span>
    <span class="plate-badges"><span class="chip">${e(t.kind)}</span></span></span>
  </a></li>`
}

// The balloon lesson follows the chapter's last plate and leads on to the next chapter.
function balloonPager(lang, base) {
  const objects = chapterById('flying-objects')
  const last = plates.find(plate => plate.id === objects.plates.at(-1))
  const routed = chapters.filter(item => item.route)
  const next = routed[routed.findIndex(item => item.id === objects.id) + 1]
  return `<nav class="plate-pager" aria-label="${copy.contents[lang]}">
    <a href="${e(base + publicPath(last.chapter + '/' + last.model, lang))}"><small>${last.id}</small> ${e(fieldModel(last.model, lang).name)}</a>
    ${next ? `<a href="${e(base + publicPath(next.route, lang))}"><small>${copy.next[lang]}</small> ${e(chapterLabel(next, lang))}</a>` : '<span></span>'}</nav>`
}

function chapterPager(chapter, lang, base) {
  const routed = chapters.filter(item => item.route)
  const index = routed.findIndex(item => item.id === chapter.id)
  const side = (item, label) => item
    ? `<a href="${e(base + publicPath(item.route, lang))}"><small>${label}</small> ${e(chapterLabel(item, lang))}</a>` : '<span></span>'
  return `<nav class="plate-pager" aria-label="${copy.contents[lang]}">${side(routed[index - 1], copy.previous[lang])}${side(routed[index + 1], copy.next[lang])}</nav>`
}

function chapterBody(chapter, lang, base) {
  const activityCard = chapter.id === 'flying-objects' ? balloonCard(lang, base) : ''
  return `<header class="chapter-head">
    <p class="eyebrow">${copy.chapter[lang]} ${chapter.n}</p>
    <h1>${e(chapter.title[lang])}</h1>
    <p class="lede">${e(chapter.standfirst[lang])}</p>
    ${(chapterIntros[chapter.id] ?? []).map(p => '<p>' + e(p[lang]) + '</p>').join('')}
  </header>
  <section aria-labelledby="plates-title"><h2 id="plates-title" class="sr-only">${copy.plates[lang]}</h2>
    <ol class="plate-list">${collection.filter(p => p.chapter === chapter.id).map(p => plateCard(p, lang, base)).join('')}${activityCard}</ol></section>
  <aside class="chapter-print panel"><div><h2>${copy.print[lang]}</h2><p>${copy.printChapter[lang]}</p></div>
    ${link(base + publicPath('print', lang), copy.print[lang], 'button primary')}</aside>
  ${chapterPager(chapter, lang, base)}`
}

const bookWords = {
  status: localizedCopy["bookWords.status"],
  read: localizedCopy["bookWords.read"],
  inside: localizedCopy["bookWords.inside"],
  subtitle: localizedCopy["bookWords.subtitle"],
  printedChapters: [
    localizedCopy["bookWords.printedChapters.0"],
    localizedCopy["bookWords.printedChapters.1"],
    localizedCopy["bookWords.printedChapters.2"],
    localizedCopy["bookWords.printedChapters.3"],
    localizedCopy["bookWords.printedChapters.4"],
    localizedCopy["bookWords.printedChapters.5"],
    localizedCopy["bookWords.printedChapters.6"],
  ],
  insideNote: localizedCopy["bookWords.insideNote"],
  annex: localizedCopy["bookWords.annex"],
  edition: localizedCopy["bookWords.edition"],
  facts: [
    [localizedCopy["bookWords.facts.0.0"], localizedCopy["bookWords.facts.0.1"]],
    [localizedCopy["bookWords.facts.1.0"], localizedCopy["bookWords.facts.1.1"]],
    [localizedCopy["bookWords.facts.2.0"], localizedCopy["bookWords.facts.2.1"]],
    [localizedCopy["bookWords.facts.3.0"], localizedCopy["bookWords.facts.3.1"]],
    [localizedCopy["bookWords.facts.4.0"], localizedCopy["bookWords.facts.4.1"]],
    [localizedCopy["bookWords.facts.5.0"], localizedCopy["bookWords.facts.5.1"]],
  ],
  write: localizedCopy["bookWords.write"],
  partners: localizedCopy["bookWords.partners"],
  honest: localizedCopy["bookWords.honest"],
  now: localizedCopy["bookWords.now"],
  nowText: localizedCopy["bookWords.nowText"],
  look: localizedCopy["bookWords.look"],
  lookNote: localizedCopy["bookWords.lookNote"],
  booklet: localizedCopy["bookWords.booklet"],
}

// Publishers and press: what is ready today and the two ways to write.
const partnerWords = {
  title: localizedCopy["partnerWords.title"],
  ready: [
    localizedCopy["partnerWords.ready.0"],
    localizedCopy["partnerWords.ready.1"],
    localizedCopy["partnerWords.ready.2"],
    localizedCopy["partnerWords.ready.3"],
  ],
  publishing: localizedCopy["partnerWords.publishing"],
  press: localizedCopy["partnerWords.press"],
}

function partnerBand(lang, base) {
  const contact = topic => base + publicPath('contact', lang) + '?topic=' + topic
  return `<section class="partner-band" aria-labelledby="partner-title">
    <div><h2 id="partner-title">${partnerWords.title[lang]}</h2><p>${e(bookWords.partners[lang])}</p>
      <div class="actions">${link(contact('publishing'), partnerWords.publishing[lang], 'button secondary')}${link(contact('press'), partnerWords.press[lang], 'button secondary')}</div>
      <p>${link(contact('publishing'), orgCopy['book.publishers'][lang] + ' →', 'text-link')}</p></div>
    <ul class="ready-list">${partnerWords.ready.map(item => '<li>' + e(item[lang]) + '</li>').join('')}</ul>
  </section>`
}

// Preview pages of the book, named for people who cannot see them.
const lookInside = [
  ['toc', localizedCopy["lookInside.0.1"]],
  ['nature', localizedCopy["lookInside.1.1"]],
  ['nature-insects', localizedCopy["lookInside.2.1"]],
  ['game-spot-the-trim', localizedCopy["lookInside.3.1"]],
  ['plate-A1', localizedCopy["lookInside.4.1"]],
  ['history-timeline', localizedCopy["lookInside.5.1"]],
  ['space', localizedCopy["lookInside.6.1"]],
  ['contests-records', localizedCopy["lookInside.7.1"]],
  ['index', localizedCopy["lookInside.8.1"]],
]

function bookBody(lang, base) {
  const t = key => bookWords[key][lang]
  return `<section class="product-hero">
    <div><p class="eyebrow">${t('status')}</p><h1>${e(book.title[lang])}</h1>
      <p class="plate-lineage">${e(t('subtitle'))}</p>
      <p class="lede">${e(book.promise[lang])}</p>
      <div class="actions">${link(base + publicPath('contact', lang) + '?topic=copy', siteLabels.reserve[lang], 'button primary')}${link(base + publicPath('home', lang) + '#contents', t('read'), 'button secondary')}</div>
      <p class="hint">${e(siteLabels.reserveNote[lang])}</p>
      ${availableIn('flight-book', lang)}</div>
    <div class="product-art book-cover-art"><img src="${base}assets/book/preview/cover.webp" alt="${e(book.title[lang])}" decoding="async"></div>
  </section>
  ${partnerBand(lang, base)}
  <section class="book-look" aria-labelledby="look-title"><h2 id="look-title">${t('look')}</h2><p class="hint">${t('lookNote')}</p>
    <ol class="look-inside">${lookInside.map(([id, label]) => '<li>' + galleryFigure({
      path: `assets/book/preview/${id}.webp`, group: 'book-look', figureClass: 'look-page',
      alt: galleryText('alt.' + id, lang),
      caption: `<span class="gallery-caption">${e(label[lang])}</span> ${ownCredit('book', lang, base)}`,
      rights: { caption: label[lang], ...ownRights('book', lang) },
    }, base, lang) + '</li>').join('')}</ol></section>
  <section class="book-inside" aria-labelledby="inside-title"><h2 id="inside-title">${t('inside')}</h2>
    <p>${e(t('insideNote'))}</p>
    <ol class="book-chapters">${bookWords.printedChapters.map((title, i) => `<li><span class="contents-number">${i + 1}</span><div><strong>${e(title[lang])}</strong></div></li>`).join('')}<li><span class="contents-number">A</span><div><strong>${e(t('annex'))}</strong></div></li></ol>
    <p>${link(base + publicPath(balloonRoute, lang), balloonText[lang].book, 'text-link')}</p></section>
  <section class="book-edition" aria-labelledby="edition-title"><h2 id="edition-title">${t('edition')}</h2>
    <dl class="plate-glance">${bookWords.facts.map(([label, value]) => '<div><dt>' + e(label[lang]) + '</dt><dd>' + e(value[lang]) + '</dd></div>').join('')}</dl>
    <p>${t('honest')}</p></section>
  <section class="book-now" aria-labelledby="now-title"><h2 id="now-title">${t('now')}</h2><p>${t('nowText')}</p>
    <ul class="plate-links"><li>${link(base + publicPath('print', lang), copy.print[lang], 'text-link')}</li>
    <li>${link(base + navHref('book', lang, '').replace(/^\.?\//, ''), siteLabels.book[lang], 'text-link')}</li>
    <li>${link(base + 'assets/book/samples/flight-book-A4-' + lang + '.pdf', t('booklet'), 'text-link')}</li></ul></section>`
}

export const turnstileSiteKey = '0x4AAAAAAGVrVw0qrpjwgAtL'

const contactWords = {
  title: localizedCopy["contactWords.title"],
  lede: localizedCopy["contactWords.lede"],
  name: localizedCopy["contactWords.name"],
  email: localizedCopy["contactWords.email"],
  organisation: localizedCopy["contactWords.organisation"],
  topic: localizedCopy["contactWords.topic"],
  topics: [
    ['publishing', localizedCopy["contactWords.topics.0.1"]],
    ['copy', siteLabels.reserve],
    ...['sponsor', 'academy', 'licence', 'unit', 'pilot'].map(topic => [topic, orgCopy['contact.' + topic]]),
    ['school', localizedCopy["contactWords.topics.2.1"]],
    ['museum', localizedCopy["contactWords.topics.3.1"]],
    ['press', localizedCopy["contactWords.topics.4.1"]],
    ['flight', localizedCopy["contactWords.topics.5.1"]],
    ['other', localizedCopy["contactWords.topics.6.1"]],
  ],
  message: localizedCopy["contactWords.message"],
  // Filled in for contact/?topic=copy, so reserving takes only a name and an email.
  copyMessage: localizedCopy["contactWords.copyMessage"],
  messageHint: localizedCopy["contactWords.messageHint"],
  nameError: localizedCopy["contactWords.nameError"],
  emailError: localizedCopy["contactWords.emailError"],
  messageError: localizedCopy["contactWords.messageError"],
  send: localizedCopy["contactWords.send"],
  sending: localizedCopy["contactWords.sending"],
  sent: localizedCopy["contactWords.sent"],
  invalid: localizedCopy["contactWords.invalid"],
  failed: localizedCopy["contactWords.failed"],
  challenge: localizedCopy["contactWords.challenge"],
  kids: localizedCopy["contactWords.kids"],
  privacy: localizedCopy["contactWords.privacy"],
}
/** The contact form's topics, value → English label, for the agent catalog: `/contact/?topic=<value>` preselects one. */
export const contactTopics = Object.fromEntries(contactWords.topics.map(([value, label]) => [value, label.en]))

function contactBody(lang, base) {
  const t = (key, fallback) => contactWords[key]?.[lang] ?? fallback
  // Each required field has its own error, linked to it and shown only when that field is wrong.
  const field = (id, label, input, hint = '') => `<p class="contact-field"><label class="form-label" for="contact-${id}">${e(label)}</label>${hint ? `<span class="hint" id="contact-${id}-hint">${e(hint)}</span>` : ''}${input}${t(id + 'Error', null) ? `<span class="field-error" id="contact-${id}-error" hidden>${e(t(id + 'Error'))}</span>` : ''}</p>`
  return `<section class="product-hero product-hero-text"><div>
    <h1>${e(t('title'))}</h1><p class="lede">${e(t('lede'))}</p></div></section>
  <form class="contact-form panel" id="contact-form" method="post" action="/api/contact" novalidate
    data-sending="${e(t('sending'))}" data-sent="${e(t('sent'))}" data-invalid="${e(t('invalid'))}" data-failed="${e(t('failed'))}" data-challenge="${e(t('challenge'))}" data-copy-message="${e(t('copyMessage'))}">
    <input type="hidden" name="lang" value="${lang}" data-page-lang>
    <p class="contact-trap" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></p>
    ${field('name', t('name'), '<input id="contact-name" name="name" autocomplete="name" maxlength="120" required aria-describedby="contact-name-error">')}
    ${field('email', t('email'), '<input id="contact-email" name="email" type="email" autocomplete="email" maxlength="200" required aria-describedby="contact-email-error">')}
    ${field('organisation', t('organisation'), '<input id="contact-organisation" name="organisation" autocomplete="organization" maxlength="160">')}
    ${field('topic', t('topic'), '<select id="contact-topic" name="topic">' + contactWords.topics.map(([value, label]) => `<option value="${value}">${e(label[lang])}</option>`).join('') + '</select>')}
    ${field('message', t('message'), '<textarea id="contact-message" name="message" rows="8" minlength="10" maxlength="5000" required aria-describedby="contact-message-hint contact-message-error"></textarea>', t('messageHint'))}
    <div class="cf-turnstile" data-sitekey="${turnstileSiteKey}" data-language="${lang}" data-theme="light" data-size="compact"></div>
    <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
    <p class="hint">${e(t('kids'))}</p>
    <p class="hint">${e(t('privacy'))}</p>
    <p><button class="button primary" type="submit">${e(t('send'))}</button></p>
    <p class="contact-status" role="status" aria-live="polite"></p>
  </form>`
}

function productHero(route, lang, base) {
  const product = products[route]
  const image = typeof product.image === 'function' ? product.image(lang) : product.image
  const next = product.tool ? navHref(product.tool, lang, '') : null
  return `<section class="product-hero${image ? '' : ' product-hero-text'}"><div>
    <h1>${e(pageLabel(route, lang))}</h1><p class="lede">${e(product.description[lang])}</p>
    ${next ? link(base + next, product.action[lang], 'button primary') : ''}
  </div>${image ? `<div class="product-art"><img src="${base}${e(image)}" alt="" decoding="async"></div>` : ''}</section>`
}

function productBody(route, lang, base) {
  const product = products[route]
  return productHero(route, lang, base) +
    `<div class="actions">${product.links.map(([label, path]) => link(base + path(lang), label[lang], 'button secondary')).join('')}</div>`
}

const teacherWords = {
  title: localizedCopy["teacherWords.title"],
  searchTitle: localizedCopy["teacherWords.searchTitle"],
  chooseTitle: localizedCopy["teacherWords.chooseTitle"],
  chooseLede: localizedCopy["teacherWords.chooseLede"],
  setup: localizedCopy["teacherWords.setup"],
  askLede: localizedCopy["teacherWords.askLede"],
  whyTitle: localizedCopy["teacherWords.whyTitle"],
  principles: [
    [localizedCopy["teacherWords.principles.0.0"],
      localizedCopy["teacherWords.principles.0.1"],
      [['National Research Council (2009)', 'https://nap.nationalacademies.org/catalog/12190']]],
    [localizedCopy["teacherWords.principles.1.0"],
      localizedCopy["teacherWords.principles.1.1"],
      [['Lazonder & Harmsen (2016)', 'https://doi.org/10.3102/0034654315627366'], ['Klahr & Nigam (2004)', 'https://doi.org/10.1111/j.0956-7976.2004.00737.x']]],
    [localizedCopy["teacherWords.principles.2.0"],
      localizedCopy["teacherWords.principles.2.1"],
      [['CAST UDL Guidelines', 'https://udlguidelines.cast.org/']]],
    [localizedCopy["teacherWords.principles.3.0"],
      localizedCopy["teacherWords.principles.3.1"],
      [['EEF, Improving Primary Science (2023)', 'https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/primary-science-ks1-ks2']]],
    [localizedCopy["teacherWords.principles.4.0"],
      localizedCopy["teacherWords.principles.4.1"],
      [['Agarwal, Nunes & Blunt (2021)', 'https://doi.org/10.1007/s10648-021-09595-9']]],
  ],
  outcomesTitle: localizedCopy["teacherWords.outcomesTitle"],
  outcomes: [
    [localizedCopy["teacherWords.outcomes.0.0"], localizedCopy["teacherWords.outcomes.0.1"]],
    [localizedCopy["teacherWords.outcomes.1.0"], localizedCopy["teacherWords.outcomes.1.1"]],
    [localizedCopy["teacherWords.outcomes.2.0"], localizedCopy["teacherWords.outcomes.2.1"]],
    [localizedCopy["teacherWords.outcomes.3.0"], localizedCopy["teacherWords.outcomes.3.1"]],
  ],
  curriculumTitle: localizedCopy["teacherWords.curriculumTitle"],
  curriculum: [
    [localizedCopy["teacherWords.curriculum.0.0"], localizedCopy["teacherWords.curriculum.0.1"],
      'https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study'],
    [localizedCopy["teacherWords.curriculum.1.0"], localizedCopy["teacherWords.curriculum.1.1"],
      'https://www.boe.es/eli/es/rd/2022/03/01/157/con'],
    [localizedCopy["teacherWords.curriculum.2.0"], localizedCopy["teacherWords.curriculum.2.1"],
      'https://www.nextgenscience.org/pe/3-5-ets1-3-engineering-design'],
  ],
  orgTitle: localizedCopy["teacherWords.orgTitle"],
  orgItems: [
    localizedCopy["teacherWords.orgItems.0"],
    localizedCopy["teacherWords.orgItems.1"],
    localizedCopy["teacherWords.orgItems.2"],
  ],
  listingHint: localizedCopy["teacherWords.listingHint"],
  listingTitle: localizedCopy["teacherWords.listingTitle"],
  listing: localizedCopy["teacherWords.listing"],
  orgTerms: localizedCopy["teacherWords.orgTerms"],
  orgContact: localizedCopy["teacherWords.orgContact"],
  agesTitle: localizedCopy["teacherWords.agesTitle"],
  listed: localizedCopy["teacherWords.listed"],
  listedText: localizedCopy["teacherWords.listedText"],
  kittyTitle: localizedCopy["teacherWords.kittyTitle"],
  kittyText: localizedCopy["teacherWords.kittyText"],
  kittyLink: localizedCopy["teacherWords.kittyLink"],
  printTitle: localizedCopy["teacherWords.printTitle"],
  printText: localizedCopy["teacherWords.printText"],
  report: localizedCopy["teacherWords.report"],
  invite: localizedCopy["teacherWords.invite"],
}

function teachersBody(lang, base) {
  const t = key => teacherWords[key][lang]
  const chapterLink = id => link(base + publicPath(id, lang), pageLabel(id, lang), 'button secondary')
  const sources = items => items.map(([label, url]) => `<a href="${e(url)}">${e(label)}</a>`).join('')
  return `<header class="product-hero product-hero-text"><div><p class="eyebrow">${siteLabels.teachers[lang]} · 5–14</p><h1>${t('title')}</h1><p class="lede">${products.teachers.description[lang]}</p>${availableIn('teachers', lang)}</div></header>
  <section aria-labelledby="packet-title"><h2 id="packet-title">${t('chooseTitle')}</h2><p>${t('chooseLede')}</p>
    <ul class="workshop-chooser">${workshops.map(item => `<li><a href="#${plateById(item.plate).model}"><img src="${base}${specimen(plateById(item.plate).model)}" alt="" width="56" height="40"><span><strong>${e(item.choose[lang])}</strong> ${e(item.name[lang])}</span></a></li>`).join('')}</ul>
    <div class="teacher-packets">${workshops.map(item => workshopCard(item, lang, base)).join('')}</div>
    <p class="workshop-plan-note teacher-note">${t('setup')}</p>
    <p class="teacher-listed"><strong>${t('listed')}.</strong> ${t('listedText')}</p></section>
  <section class="product-sections">
    <div><h2>${workshopWords.ask[lang]}</h2><ol class="host-questions">${hostQuestions.map(item => '<li>' + e(item[lang]) + '</li>').join('')}</ol><p>${t('askLede')}</p>
      <aside class="kitty-hawk panel" aria-labelledby="kitty-hawk"><p class="eyebrow">17 · 12 · 1903</p><h3 id="kitty-hawk">${t('kittyTitle')}</h3><p>${t('kittyText')}</p><p>${link(base + publicPath('history', lang) + '#wrights', t('kittyLink'), 'text-link')}</p></aside></div>
    <div><h2>${t('outcomesTitle')}</h2><dl class="plate-glance age-bands">${teacherWords.outcomes.map(([label, text]) => '<div><dt>' + e(label[lang]) + '</dt><dd>' + e(text[lang]) + '</dd></div>').join('')}</dl></div>
  </section>
  <section aria-labelledby="why-title"><h2 id="why-title">${t('whyTitle')}</h2>
    <ol class="principles">${teacherWords.principles.map(([head, text, refs]) => `<li><h3>${e(head[lang])}</h3><p>${e(text[lang])}</p><p class="principle-sources">${sources(refs)}</p></li>`).join('')}</ol></section>
  <section class="product-sections">
    <div><h2>${t('curriculumTitle')}</h2><dl class="plate-glance age-bands">${teacherWords.curriculum.map(([label, text, url]) => `<div><dt><a href="${e(url)}">${e(label[lang])}</a></dt><dd>${e(text[lang])}</dd></div>`).join('')}</dl></div>
    <div><h2>${t('agesTitle')}</h2><dl class="plate-glance age-bands">${readingTogether.map(([label, text]) => '<div><dt>' + e(label[lang]) + '</dt><dd>' + e(text[lang]) + '</dd></div>').join('')}</dl></div>
  </section>
  <section class="teacher-orgs panel" id="organizations" aria-labelledby="org-title"><h2 id="org-title">${t('orgTitle')}</h2>
    <div class="org-grid"><ul class="need-list">${teacherWords.orgItems.map(item => '<li>' + e(item[lang]) + '</li>').join('')}</ul>
    <div><h3>${t('listingTitle')}</h3><blockquote class="workshop-sample listing-copy"><p>${t('listing')}</p></blockquote><p class="workshop-plan-note">${t('listingHint')}</p>
    <p>${t('orgTerms')}</p>
    <p class="org-links">${link(base + publicPath('contact', lang) + '?topic=museum', t('orgContact') + ' →', 'button secondary')}${link(base + publicPath('use', lang), siteLabels.use[lang], 'text-link')}${link(base + publicPath('organizations', lang), orgCopy['teachers.orgs'][lang] + ' →', 'text-link')}</p></div></div></section>
  <section class="teacher-print panel" aria-labelledby="print-title"><h2 id="print-title">${t('printTitle')}</h2><p>${t('printText')}</p>
    <div class="actions">${products.teachers.links.map(([label, path]) => link(base + path(lang), label[lang], 'button secondary')).join('')}${chapterLink('experiments')}${chapterLink('contests')}</div>
    <p>${t('invite')}</p><p>${link(base + publicPath('contact', lang) + '?topic=school', t('report') + ' →', 'text-link')}</p>
    <p>${link(base + publicPath('evidence', lang), orgCopy['hub.pilotTitle'][lang] + ' →', 'text-link')}</p></section>`
}

function redirectPage(lang, base) {
  const target = base + publicPath('home', lang) + '#contents'
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Open Flight</title>
  <meta name="robots" content="noindex">
  <link rel="canonical" href="${workshopHome + publicPath('home', lang)}">
  <meta http-equiv="refresh" content="0; url=${e(target)}">
</head>
<body><a href="${e(target)}">${siteLabels.contents[lang]}</a></body>
</html>`
}

export function renderProduct(route, lang, assetKey = '', evidence = { sessions: 0, flights: 0 }) {
  if (!productRoutes.includes(route) || !siteLocales.includes(lang)) throw new RangeError('Unknown workshop page')
  const [category, model] = route.split('/')
  const base = '../'.repeat(route.split('/').length + (lang === 'en' ? 0 : 1))
  if (products[route]?.redirect) return redirectPage(lang, base)
  const chapter = chapterById(category)
  const trial = experiments.find(p => p.model === model)
  const plate = trial ?? (model ? plateFor(model) : null)
  const trail = [{ label: siteLabels.home[lang], route: 'home' }]
  let title, description, body, styles = ['product.css'], script = null
  if (organizationRoutes.includes(route)) {
    const page = organizationPage(route, lang, base, evidence)
    trail.push(...page.trail)
    title = page.title + ' · Open Flight'
    description = page.description
    body = page.body
    styles = ['product.css', 'plate.css']
    if (printableRoutes.includes(route)) script = 'contest-print.js'
  } else if (route === balloonRoute) {
    const t = balloonText[lang]
    trail.push({ label: chapterLabel(chapter, lang), route: category }, { label: t.title, route })
    title = w('Origami paper balloon instructions: A4 & US Letter PDF', 'Globo de papel de origami: instrucciones en PDF A4 y Carta', 'Бумажный шар оригами: инструкция в PDF для A4 и US Letter')[lang] + ' · Open Flight'
    description = w('Fold a paper balloon from a square in six illustrated steps. Print the free folding guide for A4 or US Letter and check each fold as you go.',
      'Haz un globo de papel a partir de un cuadrado en seis pasos ilustrados. Imprime la guía gratuita en A4 o Carta y comprueba cada pliegue.',
      'Сложите из квадрата бумажный шар за шесть шагов с рисунками. Распечатайте бесплатную инструкцию на A4 или US Letter и проверяйте каждый сгиб.')[lang]
    body = balloonBody(lang, base) + balloonPager(lang, base)
    styles = ['product.css', 'plate.css', 'chapter.css']
  } else if (plate) {
    const field = trial ?? fieldModel(model, lang)
    trail.push({ label: chapterLabel(chapter, lang), route: category }, { label: plate.id + ' ' + field.name, route })
    const search = modelSearchPages[model]
    // Keep the source aircraft or record plane ("after the Boeing 747") in the title: readers search for it.
    const after = plate.lineage[lang].match(/(?:\bafter|inspirado en|basado en|по мотивам) .+$/)?.[0] ?? ''
    title = (search ? search.title[lang] : field.name + ': ' + (modelSearchNoun[model] ?? modelSearchNoun[category])[lang] + (after ? ' ' + after : '')) + ' · Open Flight'
    description = search ? search.description[lang] : plate.lineage[lang] + '. ' + modelPrintLine[lang] + ' ' + plate.kind[lang] + '.'
    if (trial) {
      title = trial.name + ' · Open Flight'
      description = trial.lineage[lang] + ' · ' + trial.kind[lang]
    }
    body = plateMarkup(model, lang, base)
    styles = ['product.css', 'plate.css']
    script = 'plate-page.js'
  } else if (workshopFor(route)) {
    const item = workshopFor(route)
    trail.push({ label: siteLabels.teachers[lang], route: 'teachers' }, { label: item.name[lang], route })
    title = item.title[lang] + ' · Open Flight'
    description = item.description[lang]
    body = workshopBody(item, lang, base)
    styles = ['product.css', 'plate.css']
    script = 'contest-print.js'
  } else if (route === 'contest-scorecard') {
    trail.push({ label: pageLabel('contests', lang), route: 'contests' }, { label: contestWords.sheet[lang], route })
    title = contestWords.sheet[lang] + ' · Open Flight'
    description = contestWords.sheetIntro[lang]
    body = contestScorecard(lang, base + publicPath('contests', lang))
    styles = ['product.css', 'chapter.css']
    script = 'contest-print.js'
  } else if (chapter && !chapter.family) {
    trail.push({ label: chapterLabel(chapter, lang), route })
    title = (chapterSearchTitles[route] ? chapterSearchTitles[route][lang] : chapterLabel(chapter, lang) + ' · ' + book.title[lang]) + ' · Open Flight'
    description = chapter.standfirst[lang] + ' ' + book.subtitle[lang] + '.'
    if (route === 'contests') {
      title = contestWords.title[lang] + ' · Open Flight'
      description = contestWords.summary[lang]
    }
    body = writtenChapter(chapter.id, lang, base) + chapterPager(chapter, lang, base)
    styles = ['product.css', 'plate.css', 'chapter.css']
  } else if (chapter) {
    trail.push({ label: chapterLabel(chapter, lang), route })
    title = (chapterSearchTitles[route] ? chapterSearchTitles[route][lang] : chapterLabel(chapter, lang) + ' · ' + book.title[lang]) + ' · Open Flight'
    description = chapter.standfirst[lang]
    body = chapterBody(chapter, lang, base)
    styles = ['product.css', 'plate.css']
  } else if (route === 'contact') {
    trail.push({ label: siteLabels.contact[lang], route })
    title = siteLabels.contact[lang] + ' · Open Flight'
    description = products.contact.description[lang]
    body = contactBody(lang, base)
    script = 'contact-page.js'
  } else if (route === 'use') {
    trail.push({ label: siteLabels.use[lang], route })
    title = useWords.title[lang] + ' · Open Flight'
    description = useWords.description[lang]
    body = useBody(lang, base)
    styles = ['product.css', 'plate.css']
  } else if (route === 'flight-book') {
    trail.push({ label: siteLabels['flight-book'][lang], route })
    title = book.title[lang] + ' · ' + book.subtitle[lang] + ' · Open Flight'
    description = products['flight-book'].description[lang]
    body = bookBody(lang, base)
    styles = ['product.css', 'plate.css']
  } else {
    trail.push({ label: pageLabel(route, lang), route })
    title = (route === 'teachers' ? teacherWords.searchTitle[lang] : pageLabel(route, lang)) + ' · Open Flight'
    description = products[route].description[lang]
    body = route === 'teachers' ? teachersBody(lang, base) : productBody(route, lang, base)
    if (route === 'teachers') styles = ['product.css', 'plate.css']
  }
  const crumbs = trail.map(({ label, route }, index) => index === trail.length - 1
    ? { label } : { label, href: navHref(route, lang, base) })
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${head(route, lang, title, description, trail)}
  ${script ? '<script type="module" src="' + base + script + assetKey + '"></script>' : ''}
  <script type="module" src="${base}atlas-nav.js${assetKey}"></script>
  <link rel="icon" href="${base}assets/brand/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${base}tokens.css${assetKey}">
  <link rel="stylesheet" href="${base}system.css${assetKey}">
  ${styles.map(name => '<link rel="stylesheet" href="' + base + name + assetKey + '">').join('\n  ')}
</head>
<body>
  <a class="skip-link" href="#main">${siteLabels.skip[lang]}</a>
  <header class="mast">${siteHeader(route, lang, base, route)}</header>
  ${breadcrumbs(crumbs, lang)}
  <main id="main" class="wrap product-page">
    ${body}
  </main>
  ${body.includes(' data-gallery="') ? galleryDialog(lang) : ''}
  <footer class="site-footer wrap">${siteFooter(lang, base)}</footer>
</body></html>`.replace(/[ \t]+$/gm, '')
}

