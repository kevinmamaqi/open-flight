import { collection, displayName, coverArt } from './web-collection.js?v=308b50cdb340'
import { experiments } from './assets/planes/experiments.js?v=308b50cdb340'
import { flashLinks } from './flash-links.js?v=308b50cdb340'
import localizedCopy from "./assets/copy/site-home.json?v=308b50cdb340" with { type: "json" }
// The home page is the book's cover and front door. It shows the book, how a sheet becomes a
// flight, where each reader starts (families, teachers, publishers and press, the curious), every
// model, and the chapters. Chapter 1, "One sheet", is set on the page itself. The header comes
// from site-navigation.js at build time.
import { appendix, book, chapterLabel, chapters, plates } from './book/catalog.js?v=308b50cdb340'
import { balloonRoute, balloonText } from './book/chapters/paper-balloons.js?v=308b50cdb340'
import { openerPhoto } from './book/render-chapter.js?v=308b50cdb340'
import { photoCredit, photoFor, photoPath } from './book/photos.js?v=308b50cdb340'
import { specimenPath } from './model-appearance.js?v=308b50cdb340'
import { readySetById } from './print-and-play.js?v=308b50cdb340'
import { workshopHome } from './assets/workshop-address.js?v=308b50cdb340'
import { availableIn, escapeHtml as e, publicPath, siteFooter, siteLabels, siteLocales } from './site-navigation.js?v=308b50cdb340'

const copy = {
  // Cover
  facts: [
    localizedCopy["copy.facts.0"],
    localizedCopy["copy.facts.1"],
    localizedCopy["copy.facts.2"],
    localizedCopy["copy.facts.3"],
  ],
  printHelp: localizedCopy["copy.printHelp"],
  project: localizedCopy["copy.project"],
  plate: localizedCopy["copy.plate"],
  sheet: localizedCopy["copy.sheet"],
  edition: localizedCopy["copy.edition"],
  webEdition: localizedCopy["copy.webEdition"],
  previous: localizedCopy["copy.previous"],
  next: localizedCopy["copy.next"],
  // From sheet to flight
  howTitle: localizedCopy["copy.howTitle"],
  how: [
    [localizedCopy["copy.how.0.0"],
      localizedCopy["copy.how.0.1"]],
    [localizedCopy["copy.how.1.0"],
      localizedCopy["copy.how.1.1"]],
    [localizedCopy["copy.how.2.0"],
      localizedCopy["copy.how.2.1"]],
    [localizedCopy["copy.how.3.0"],
      localizedCopy["copy.how.3.1"]],
  ],
  // Where to start
  startTitle: localizedCopy["copy.startTitle"],
  families: localizedCopy["copy.families"],
  familiesTitle: localizedCopy["copy.familiesTitle"],
  familiesText: localizedCopy["copy.familiesText"],
  familiesAction: localizedCopy["copy.familiesAction"],
  teachersTitle: localizedCopy["copy.teachersTitle"],
  teachers: localizedCopy["copy.teachers"],
  teachersAction: localizedCopy["copy.teachersAction"],
  publishers: localizedCopy["copy.publishers"],
  publishersTitle: localizedCopy["copy.publishersTitle"],
  publishersText: localizedCopy["copy.publishersText"],
  organizations: localizedCopy["copy.organizations"],
  organizationsTitle: localizedCopy["copy.organizationsTitle"],
  organizationsText: localizedCopy["copy.organizationsText"],
  organizationsAction: localizedCopy["copy.organizationsAction"],
  pilotAction: localizedCopy["copy.pilotAction"],
  curious: localizedCopy["copy.curious"],
  curiousTitle: localizedCopy["copy.curiousTitle"],
  curiousText: localizedCopy["copy.curiousText"],
  // The fleet
  fleetTitle: localizedCopy["copy.fleetTitle"],
  fleetText: localizedCopy["copy.fleetText"],
  show: localizedCopy["copy.show"],
  all: localizedCopy["copy.all"],
  // Contents
  contentsLede: localizedCopy["copy.contentsLede"],
  soon: localizedCopy["copy.soon"],
  appendix: localizedCopy["copy.appendix"],
  photos: localizedCopy["copy.photos"],
  // Chapter 1
  oneSheet: [
    localizedCopy["copy.oneSheet.0"],
    localizedCopy["copy.oneSheet.1"],
  ],
  report: localizedCopy["copy.report"],
  together: [
    [localizedCopy["copy.together.0.0"],
      localizedCopy["copy.together.0.1"]],
    [localizedCopy["copy.together.1.0"],
      localizedCopy["copy.together.1.1"]],
    [localizedCopy["copy.together.2.0"],
      localizedCopy["copy.together.2.1"]],
  ],
  // The printed book
  bookEyebrow: localizedCopy["copy.bookEyebrow"],
  bookTitle: localizedCopy["copy.bookTitle"],
  bookText: localizedCopy["copy.bookText"],
  bookFacts: [
    [localizedCopy["copy.bookFacts.0.0"], '136'],
    [localizedCopy["copy.bookFacts.1.0"], '8–12'],
    [localizedCopy["copy.bookFacts.2.0"], '14'],
    [localizedCopy["copy.bookFacts.3.0"], 'EN · ES · RU'],
  ],
  bookAction: localizedCopy["copy.bookAction"],
  bookWrite: localizedCopy["copy.bookWrite"],
  spreads: localizedCopy["copy.spreads"],
}
const ogLocale = localizedCopy["ogLocale"]
/** Reading together by age, shared with the teachers page: [label, advice] pairs. */
export const readingTogether = copy.together

/** What each contents card shows: the chapter's own opening photograph, or three of its plates. */
const chapterArt = {
  'one-sheet': { photo: 'folding-hands' },
  'how-it-flies': { photo: 'paper-plane-forest' },
  nature: { photo: 'maple-samara' },
  airplanes: { plates: ['A1', 'A4', 'A6'] },
  butterflies: { plates: ['B1', 'B2', 'B3'] },
  'flying-objects': { plates: ['F1', 'F2', 'F3'] },
  history: { photo: 'biplanes' },
  space: { photo: openerPhoto('space', 'dragon-over-earth') },
  contests: { photo: 'paper-plane-throw' },
  experiments: { photo: 'paper-plane' },
}

const familyOf = { airplanes: 'airplanes', butterflies: 'butterflies', 'flying-objects': 'flying-objects' }
const plateHref = (plate, lang) => './' + publicPath(plate.chapter + '/' + plate.model, lang)
const titleMarkup = lang => lang === 'ru' ? '«' + e(book.title[lang]) + '»' : '<i>' + e(book.title[lang]) + '</i>'
// The title as the covers set it: one line per entry in book.titleLines.
const titleStack = lang => book.titleLines[lang].map(e).join('<br>')

// Pictograms for the four steps, drawn in fold notation: a cut is solid, a fold dashed.
const pictograms = [
  `<svg viewBox="0 0 120 90" aria-hidden="true" focusable="false"><rect class="pg-sheet" x="32" y="6" width="56" height="74"/>
    <path class="pg-fold" d="M60 14 L44 58 M60 14 L76 58 M60 14 V66"/><path class="pg-cut" d="M44 72 H70 M44 68 V76 M70 68 V76"/></svg>`,
  `<svg viewBox="0 0 120 90" aria-hidden="true" focusable="false"><path class="pg-sheet" d="M28 10 H92 V82 H28 Z"/>
    <path class="pg-moving" d="M60 10 H92 V42 Z"/><path class="pg-fold" d="M60 10 L92 42"/>
    <path class="pg-arrow" d="M48 52 C40 36 50 22 64 22"/><path class="pg-arrow-head" d="M58 16 L66 22 L58 28"/></svg>`,
  `<svg viewBox="0 0 120 90" aria-hidden="true" focusable="false"><path class="pg-ground" d="M6 78 H114"/>
    <path class="pg-path" d="M12 34 C40 14 76 22 98 70"/><path class="pg-plane" d="M8 30 L26 34 L12 40 Z"/>
    <path class="pg-mark" d="M94 72 L102 80 M102 72 L94 80"/></svg>`,
  `<svg viewBox="0 0 120 90" aria-hidden="true" focusable="false"><path class="pg-ground" d="M6 78 H114"/>
    <path class="pg-path pg-a" d="M12 30 C34 14 58 24 70 74"/><path class="pg-path pg-b" d="M12 30 C44 10 84 20 104 74"/>
    <text class="pg-label pg-a" x="60" y="68">A</text><text class="pg-label pg-b" x="94" y="68">B</text></svg>`,
]


function prototypes(lang) {
  return `<div class="flash" id="flash">
    <p class="eyebrow">${localizedCopy['flash.title'][lang]} <span translate="no">· PDF ${lang.toUpperCase()}</span></p>
    <ul>${experiments.map(plate => {
      const { id, name } = plate
      return `<li><a href="${plateHref(plate, lang)}" translate="no">
        <img src="./assets/flash/${id}.webp" width="420" height="222" alt="">
        <strong>${name}</strong></a>
        ${flashLinks(id, lang)}</li>`
    }).join('')}</ul>
  </div>`
}

function cover(lang) {
  const items = collection.map(plate => ({
    id: plate.id,
    name: displayName(plate, lang),
    lineage: plate.lineage[lang],
    src: './' + coverArt(plate),
    href: plateHref(plate, lang),
  }))
  const index = Math.max(0, items.findIndex(item => item.id === 'A4'))
  const first = items[index]
  const butterfly = items.find(item => item.id === 'B1')
  const glider = items.find(item => item.id === 'A2')
  const row = (label, value, data) => `<div><dt>${e(label)}</dt><dd${data ? ' ' + data : ''}>${value}</dd></div>`
  return `<figure class="book-stage" data-cover>
      <div class="book-object">
        <div class="book-face">
          <p class="book-face-brand" aria-hidden="true">Open Flight · ${e(book.collection[lang])}</p>
          <p class="book-face-title" aria-hidden="true">${titleStack(lang)}</p>
          <p class="book-face-sub">${e(localizedCopy['cover.question'][lang])}</p>
          <div class="cover-study">
            <svg viewBox="0 0 360 245" aria-hidden="true" focusable="false"><path d="M-5 160 Q92 148 157 93 T360 23 M5 54 C192 2 300 180 189 200 S111 111 184 142 S279 255 364 194"/></svg>
            <img class="study-butterfly" src="${butterfly.src}" alt="" width="140" height="120">
            <img class="study-glider" src="${glider.src}" alt="" width="170" height="90">
          <a class="book-face-art" href="${first.href}" data-cover-link><img src="${first.src}" alt="${e(first.name)}" width="440" height="245" fetchpriority="high" data-cover-image></a>
          </div>
          <dl class="title-block">
            ${row(copy.plate[lang], `<span data-cover-id>${first.id}</span> <strong data-cover-name>${e(first.name)}</strong>`)}
            ${row(copy.sheet[lang], `<span data-cover-count>${index + 1}</span> / ${items.length}`)}
            ${row(copy.edition[lang], e(copy.webEdition[lang]))}
          </dl>
        </div>
      </div>
      <figcaption><i data-cover-lineage>${e(first.lineage)}</i>
        <span class="turn"><button type="button" data-cover-step="-1" aria-label="${copy.previous[lang]}">←</button><button type="button" data-cover-step="1" aria-label="${copy.next[lang]}">→</button></span>
        <span class="sr-only" role="status" data-cover-status></span></figcaption>
      <script type="application/json" data-cover-plates>${JSON.stringify({ index, plates: items }).replaceAll('<', '\\u003c')}</script>
    </figure>`
}

function doors(lang) {
  const first = readySetById('first-flight')
  const door = (who, title, text, links) => `<li class="door"><p class="eyebrow">${e(who)}</p><h3>${e(title)}</h3><p>${text}</p>
      <p class="door-links">${links.map(([href, label]) => `<a class="text-link" href="${href}">${e(label)} →</a>`).join('')}</p></li>`
  return [
    door(copy.families[lang], copy.familiesTitle[lang], e(copy.familiesText[lang]),
      [['./' + publicPath('print', lang) + '#set=' + first.id, copy.familiesAction[lang]]]),
    door(siteLabels.teachers[lang], copy.teachersTitle[lang], e(copy.teachers[lang]),
      [['./' + publicPath('teachers', lang), copy.teachersAction[lang]]]),
    door(copy.publishers[lang], copy.publishersTitle[lang], e(copy.publishersText[lang]).replace('{title}', titleMarkup(lang)),
      [['./' + publicPath('flight-book', lang), copy.bookAction[lang]], ['./' + publicPath('contact', lang) + '?topic=publishing', copy.bookWrite[lang]]]),
    door(copy.organizations[lang], copy.organizationsTitle[lang], e(copy.organizationsText[lang]),
      [['./' + publicPath('organizations', lang), copy.organizationsAction[lang]], ['./' + publicPath('evidence', lang), copy.pilotAction[lang]]]),
    door(copy.curious[lang], copy.curiousTitle[lang], e(copy.curiousText[lang]),
      [['./' + publicPath('how-it-flies', lang), chapterLabel(chapters[1], lang)]]),
  ].join('')
}

function fleet(lang) {
  const card = (family, href, art, id, name, lineage, kind) => `<li data-fleet-item="${family}"><a class="fleet-card" href="${href}">
      <span class="fleet-art stage-grid"><img src="./${art}" alt="" loading="lazy" decoding="async"></span>
      <span class="fleet-copy"><small>${e(id)}</small><strong>${e(name)}</strong><span>${e(lineage)}</span><span class="chip">${e(kind)}</span></span></a>
      ${family === 'airplanes' ? flashLinks(id, lang) : ''}</li>`
  const cards = collection.map(plate => card(familyOf[plate.chapter], plateHref(plate, lang), coverArt(plate),
    plate.id, displayName(plate, lang), plate.lineage[lang], plate.kind[lang]))
  const t = balloonText[lang]
  const lesson = `<p><a class="text-link" href="./${publicPath(balloonRoute, lang)}">${e(t.title)}<span aria-hidden="true"> →</span></a></p>`
  const families = chapters.filter(chapter => familyOf[chapter.id])
  const count = id => cards.filter(markup => markup.includes(`data-fleet-item="${id}"`)).length
  const filter = `<div class="fleet-filter" data-fleet-filter hidden><span class="fleet-filter-label">${copy.show[lang]}</span>
      <div class="segmented" role="group" aria-label="${copy.show[lang]}">
        <button type="button" aria-pressed="true" data-family="all">${copy.all[lang]} <span>${cards.length}</span></button>
        ${families.map(chapter => `<button type="button" aria-pressed="false" data-family="${chapter.id}">${e(chapter.title[lang])} <span>${count(chapter.id)}</span></button>`).join('')}
      </div></div>`
  return filter + `<ol class="fleet-list">${cards.join('')}</ol>` + lesson
}

function chapterVisual(chapter) {
  const art = chapterArt[chapter.id] ?? {}
  if (art.plates) return `<span class="chapter-card-art chapter-card-plates stage-grid">${art.plates.map(id => {
    const plate = plates.find(item => item.id === id)
    return `<img src="./${specimenPath(plate.model)}" alt="" loading="lazy" decoding="async">`
  }).join('')}</span>`
  if (art.photo && photoFor(art.photo)) return `<span class="chapter-card-art"><img src="./${photoPath(art.photo)}" alt="" loading="lazy" decoding="async"></span>`
  return '<span class="chapter-card-art stage-grid"></span>'
}

function contents(lang) {
  const cards = chapters.map(chapter => {
    const href = chapter.route ? './' + publicPath(chapter.route, lang) : chapter.id === 'one-sheet' ? '#one-sheet' : null
    const inner = `${chapterVisual(chapter)}<span class="chapter-card-copy"><span class="contents-number">${String(chapter.n).padStart(2, '0')}</span>
        <span class="chapter-card-title">${e(chapter.title[lang])}${chapter.status ? ' <span class="chip">' + copy.soon[lang] + '</span>' : ''}</span>
        <span class="chapter-card-text">${e(chapter.standfirst[lang])}</span></span>`
    return `<li id="chapter-${chapter.id}">${href ? `<a class="chapter-card" href="${href}">${inner}</a>` : `<div class="chapter-card">${inner}</div>`}</li>`
  })
  const back = appendix.map(item => {
    const href = item.id === 'references' ? './references.html?lang=' + lang : './' + publicPath(item.route, lang)
    return `<a class="text-link" href="${href}">${e(item.title[lang])}</a>`
  }).join('')
  const credited = [...new Set(Object.values(chapterArt).map(art => art.photo).filter(id => id && photoFor(id)))]
  // "Photo: joa70 · Pixabay" becomes "joa70 · Pixabay" under one label.
  const credits = credited.map(id => `<a href="${e(photoFor(id).url)}" rel="noopener">${e(photoCredit(id, lang).replace(/^[^:]+:\s*/, ''))}</a>`).join('; ')
  return `<ol class="chapter-grid">${cards.join('')}</ol>
    <p class="contents-appendix"><span class="eyebrow">${copy.appendix[lang]}</span>${back}</p>
    <p class="hint photo-credits">${copy.photos[lang]}: ${credits}</p>`
}

export function renderHome(lang) {
  if (!siteLocales.includes(lang)) throw new RangeError('Unknown language')
  const canonical = workshopHome + publicPath('home', lang)
  const title = book.title[lang] + ' · Open Flight'
  const spreads = ['toc', 'nature', 'plate-A1']
  // The two asks: print the First flight set now, and reserve the printed book.
  const firstSet = './' + publicPath('print', lang) + '#set=' + readySetById('first-flight').id
  const reserve = './' + publicPath('contact', lang) + '?topic=copy'
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#fbf9f4">
  <title>${e(title)}</title>
  <meta name="description" content="${e(localizedCopy['collection.promise'][lang])}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" type="text/plain" title="Open Flight agent guide" href="${workshopHome}llms.txt">
  ${siteLocales.map(locale => `<link rel="alternate" hreflang="${locale}" href="${workshopHome + publicPath('home', locale)}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${workshopHome}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Open Flight">
  <meta property="og:title" content="${e(title)}">
  <meta property="og:description" content="${e(localizedCopy['collection.promise'][lang])}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${ogLocale[lang]}">
  <meta property="og:image" content="${workshopHome}assets/brand/social-${lang}.png">
  <meta property="og:image:alt" content="Open Flight">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="./assets/brand/favicon.ico" sizes="32x32">
  <link rel="icon" href="./assets/brand/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="./assets/brand/apple-touch-icon.png">
  <link rel="manifest" href="./site.webmanifest">
  <link rel="preload" href="./assets/fonts/OpenFlightText-Regular.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="./tokens.css">
  <link rel="stylesheet" href="./system.css">
  <link rel="stylesheet" href="./home.css">
  <script type="module" src="./atlas-nav.js"></script>
  <script type="module" src="./home.js"></script>
</head>
<body>
  <a class="skip-link" href="#main" data-site-skip>${siteLabels.skip[lang]}</a>
  <header class="mast" data-site-page="home"></header>
  <main id="main">
    <section class="hero stage-grid" aria-labelledby="book-title">
      <svg class="hero-path" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M-20 594 C 380 598 560 560 690 380 S 860 70 1020 40"/></svg>
      <div class="hero-in wrap">
        <div class="hero-copy">
          <p class="eyebrow">Open Flight · ${e(book.collection[lang])}</p>
          <h1 id="book-title">${titleStack(lang)}</h1>
          ${prototypes(lang)}
          <p class="lede">${e(localizedCopy['collection.promise'][lang])}</p>
          <div class="actions"><a class="button primary" href="${firstSet}">${copy.familiesAction[lang]}</a><a class="text-link" href="#fleet">${chapters.find(c => c.id === 'airplanes').title[lang]} <span aria-hidden="true">↓</span></a></div>
          <p class="hint">${copy.printHelp[lang]}</p>
          <p><a class="text-link" href="${reserve}">${siteLabels.reserve[lang]} →</a></p>
          <ul class="hero-facts">${copy.facts.map((fact, index) => '<li' + (index === copy.facts.length - 1 ? ' data-language-count' : '') + '>' + e(fact[lang]) + '</li>').join('')}</ul>
          ${availableIn('home', lang)}
        </div>
        ${cover(lang)}
      </div>
    </section>
    <section class="fleet wrap" id="fleet" aria-labelledby="fleet-title" data-fleet>
      <div class="section-head"><h2 id="fleet-title">${copy.fleetTitle[lang]}</h2><p class="lede">${copy.fleetText[lang]}</p></div>
      ${fleet(lang)}
    </section>
    <section class="how wrap" aria-labelledby="how-title">
      <h2 id="how-title" class="sr-only">${copy.howTitle[lang]}</h2>
      <ol class="how-steps">${copy.how.map(([name, text], i) => `<li><span class="how-art">${pictograms[i]}</span>
        <span class="how-number">${i + 1}</span><h3>${e(name[lang])}</h3><p>${e(text[lang])}</p></li>`).join('')}</ol>
    </section>
    <section class="start wrap" id="start" aria-labelledby="start-title">
      <h2 id="start-title">${copy.startTitle[lang]}</h2>
      <ul class="doors">${doors(lang)}</ul>
    </section>
    <section class="book-band" id="book" aria-labelledby="book-band-title">
      <div class="book-band-in wrap">
        <div class="book-band-copy">
          <p class="eyebrow">${copy.bookEyebrow[lang]}</p>
          <h2 id="book-band-title">${copy.bookTitle[lang]}</h2>
          <p>${e(copy.bookText[lang])}</p>
          <dl class="book-facts">${copy.bookFacts.map(([label, value]) => `<div><dt>${e(label[lang])}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>
          <div class="actions"><a class="button primary" href="${reserve}">${siteLabels.reserve[lang]}</a>
            <a class="text-link" href="./${publicPath('flight-book', lang)}">${copy.bookAction[lang]} →</a></div>
          <p class="hint">${siteLabels.reserveNote[lang]}</p>
        </div>
        <figure class="spreads">
          <a class="spreads-pages" href="./${publicPath('flight-book', lang)}" aria-label="${copy.bookAction[lang]}">${spreads.map(id => `<img src="./assets/book/preview/${id}.webp" alt="" loading="lazy" decoding="async">`).join('')}</a>
          <figcaption class="hint">${copy.spreads[lang]}</figcaption>
        </figure>
      </div>
    </section>
    <section class="contents wrap" id="contents" aria-labelledby="contents-title">
      <div class="section-head"><h2 id="contents-title">${siteLabels.contents[lang]}</h2><p class="lede">${copy.contentsLede[lang]}</p></div>
      ${contents(lang)}
    </section>
    <section class="one-sheet wrap" id="one-sheet" aria-labelledby="one-sheet-title">
      <div><p class="eyebrow">${chapterLabel(chapters[0], lang)}</p>
        <h2 id="one-sheet-title">${e(chapters[0].title[lang])}</h2>
        ${copy.oneSheet.map(p => '<p>' + e(p[lang]) + '</p>').join('')}
        <a class="text-link" href="./${publicPath('contact', lang)}?topic=flight">${copy.report[lang]} →</a></div>
      <dl class="reading-together">${copy.together.map(([term, text]) => '<div><dt>' + e(term[lang]) + '</dt><dd>' + e(text[lang]) + '</dd></div>').join('')}</dl>
    </section>
  </main>
  <footer class="site-footer wrap">${siteFooter(lang, './')}</footer>
</body>
</html>
`
}
