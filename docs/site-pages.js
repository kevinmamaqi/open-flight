import { book, chapterById, chapterLabel, chapters, plateFor, plates } from './book/catalog.js?v=f39f4f7ab4d8'
import { fieldModel } from './atlas-guide.js?v=f39f4f7ab4d8'
import { specimenPath } from './model-appearance.js?v=f39f4f7ab4d8'
import { workshopHome } from './assets/workshop-address.js?v=f39f4f7ab4d8'
import { defaultPrintPath, plateMarkup, plateSteps } from './plate.js?v=f39f4f7ab4d8'
import { chapterBody as writtenChapter, contestScorecard, contestWords } from './book/render-chapter.js?v=f39f4f7ab4d8'
import { singlePath } from './print-and-play.js?v=f39f4f7ab4d8'
import { balloonArt, balloonRoute, balloonText } from './book/chapters/paper-balloons.js?v=f39f4f7ab4d8'
import { balloonBody } from './book/render-paper-balloons.js?v=f39f4f7ab4d8'
import { breadcrumbs, escapeHtml as e, navHref, pageLabel, publicPath, siteFooter, siteHeader, siteLabels, siteLocales } from './site-navigation.js?v=f39f4f7ab4d8'
import { readingTogether } from './site-home.js?v=f39f4f7ab4d8'
import { useBody, useWords } from './use-page.js?v=f39f4f7ab4d8'
import { basedOn, creditLine, designLicense, designPage } from './design-license.js?v=f39f4f7ab4d8'
import { specimenPath as specimen } from './model-appearance.js?v=f39f4f7ab4d8'
import { plateContent } from './book/content.js?v=f39f4f7ab4d8'

const w = (en, es, ru) => ({ en, es, ru })

// Search titles name what a reader looks for; the page H1 keeps the book's chapter name.
const chapterSearchTitles = {
  'how-it-flies': w('How paper airplanes fly: lift, weight, balance and drag', 'Cómo vuela un avión de papel: sustentación, peso, equilibrio y resistencia', 'Как летает бумажный самолёт: подъёмная сила, вес, балансировка и сопротивление'),
  nature: w('How nature flies: seeds, insects, birds and bats', 'Cómo vuela la naturaleza: semillas, insectos, aves y murciélagos', 'Как летает природа: семена, насекомые, птицы и летучие мыши'),
  airplanes: w('Printable paper airplanes: eight models to build and fly', 'Aviones de papel para imprimir: ocho modelos para montar y volar', 'Бумажные самолёты для печати: восемь моделей для сборки и запуска'),
  butterflies: w('Paper butterfly gliders: three to cut, fold and fly', 'Mariposas de papel que planean: tres para recortar, plegar y volar', 'Бумажные бабочки-планеры: три модели, чтобы вырезать, сложить и запустить'),
  'flying-objects': w('Paper ring glider, maple seed spinner and tandem glider', 'Planeador de anillo, semilla de arce giratoria y planeador tándem de papel', 'Бумажные кольцеплан, кленовая крылатка и планёр-тандем'),
  history: w('History of flight for kids: from kites to the Wright brothers', 'Historia del vuelo para niños: de las cometas a los hermanos Wright', 'История полёта для детей: от воздушных змеев до братьев Райт'),
  space: w('Flight beyond the sky: the Space Shuttle glide and flying on Mars', 'Volar más allá del cielo: el planeo del transbordador y el vuelo en Marte', 'Полёт за пределами неба: планирование шаттла и полёты на Марсе'),
  experiments: w('Paper flight science experiments for kids: the flight lab', 'Experimentos de vuelo con papel para niños: el laboratorio de vuelo', 'Опыты с бумажными моделями для детей: лётная лаборатория'),
}
const modelSearchNoun = {
  airplanes: w('printable paper airplane', 'avión de papel para imprimir', 'бумажный самолёт для печати'),
  butterflies: w('printable paper butterfly glider', 'mariposa de papel planeadora para imprimir', 'бумажная бабочка-планер для печати'),
  ring: w('printable paper ring airplane', 'avión de anillo de papel para imprimir', 'бумажный кольцевой самолётик для печати'),
  tandem: w('printable two-wing paper glider', 'planeador de papel de dos alas para imprimir', 'двукрылый бумажный планёр для печати'),
}
const modelPrintLine = w('Free pattern and illustrated steps for A4 or US Letter.', 'Plantilla gratuita y pasos ilustrados en A4 o Carta.', 'Бесплатный шаблон и пошаговые рисунки для A4 или US Letter.')
// The two classroom experiments get titles that name the experiment, not only the object.
const modelSearchPages = {
  'tupolev-tu144': {
    title: w('Delta Comet paper airplane: printable template and experiment', 'Cometa delta, avión de papel: plantilla para imprimir y experimento', 'Дельта-комета, бумажный самолёт: шаблон для печати и опыт'),
    description: w('Print, cut and fold a classic delta dart, then test one change: do raised back edges move where it lands? Free A4 and US Letter packet for ages 8–12.',
      'Imprime, recorta y pliega un clásico avión en flecha y prueba un cambio: ¿aterriza en otro sitio si levantas los bordes traseros? Ficha gratuita en A4 y Carta para 8 a 12 años.',
      'Распечатайте, вырежьте и сложите классический бумажный дротик и проверьте одно изменение: меняется ли место посадки, если подогнуть задние кромки? Бесплатный комплект A4 и US Letter для 8–12 лет.'),
  },
  samara: {
    title: w('Maple seed paper helicopter: printable spinner experiment', 'Helicóptero de papel con forma de semilla de arce: experimento para imprimir', 'Бумажная кленовая крылатка-вертолётик: опыт для печати'),
    description: w('Cut one curved wing, add a paper clip and drop it from the same height. Does moving the clip change the turns? Free A4 and US Letter packet for ages 8–12.',
      'Recorta un ala curva, pon un clip y suéltala siempre desde la misma altura. ¿Cambian las vueltas si mueves el clip? Ficha gratuita en A4 y Carta para 8 a 12 años.',
      'Вырежьте одно изогнутое крыло, наденьте скрепку и отпускайте с одной высоты. Меняется ли число оборотов, если передвинуть скрепку? Бесплатный комплект A4 и US Letter для 8–12 лет.'),
  },
}
const copy = {
  print: w('Print & Play', 'Imprime y vuela', 'Распечатать и запустить'),
  printChapter: w(
    'Print one design from this chapter, or a set of up to three. One PDF, ready for A4 or US Letter.',
    'Imprime un modelo de este capítulo o un juego de hasta tres. Un solo PDF, listo para A4 o Carta.',
    'Распечатайте одну модель из этой главы или набор до трёх. Один PDF для A4 или US Letter.',
  ),
  plates: w('Plates', 'Láminas', 'Таблицы'),
  chapter: w('Chapter', 'Capítulo', 'Глава'),
  previous: w('Previous chapter', 'Capítulo anterior', 'Предыдущая глава'),
  next: w('Next chapter', 'Capítulo siguiente', 'Следующая глава'),
  contents: w('Contents', 'Índice', 'Содержание'),
}

// The opening paragraphs of the three design chapters.
const chapterIntros = {
  airplanes: [
    w('Each airplane folds from one rectangular sheet. The folds decide where the paper’s weight sits and how the wings meet the air.',
      'Cada avión se pliega a partir de una hoja rectangular. Los pliegues deciden dónde queda el peso del papel y cómo encuentran las alas el aire.',
      'Каждый самолёт складывается из одного прямоугольного листа. Сгибы решают, где окажется вес бумаги и как крылья встретят воздух.'),
    w('Upper Deck and Prairie Skipper are built to glide slowly, Tailwind to fly straight and steady, and Delta Comet is the classic dart. None has a recorded test flight yet: each plate says what to expect and what to try.',
      'Dos pisos y Planeador de la pradera están hechos para planear despacio, Viento de cola para volar recto y estable, y Cometa delta es el dardo clásico. Ninguno tiene todavía un vuelo de prueba registrado: cada lámina dice qué esperar y qué probar.',
      '«Две палубы» и «Луговой планёр» созданы для медленного планирования, «Попутный ветер» — для ровного прямого полёта, а «Дельта-комета» — классический дротик. Ни у одного пока нет записанного испытательного полёта: на каждой таблице сказано, чего ожидать и что попробовать.'),
    w('Four more are Open Flight’s versions of record and championship planes: Needle after the Red Dart, Sky Raft after the Shaheen Shin, Homecoming after the Crescent Boomerang and Snub Nose after the Sky King. Each plate names the original, its designer and its record, and explains why it flies.',
      'Otros cuatro son versiones de Open Flight de aviones de récord y de campeonato: Aguja, basado en el Red Dart; Balsa del cielo, en el Shaheen Shin; Regreso, en el Crescent Boomerang, y Nariz chata, en el Sky King. Cada lámina nombra el original, a su autor y su récord, y explica por qué vuela.',
      'Ещё четыре — версии Open Flight рекордных и чемпионских самолётов: «Игла» по мотивам Red Dart, «Небесный плот» — Shaheen Shin, «Возвращение» — Crescent Boomerang и «Курносик» — Sky King. На каждой таблице названы оригинал, его автор и рекорд и объяснено, почему модель летает.'),
  ],
  butterflies: [
    w('Real butterflies flap, twist and glide. A paper butterfly can only glide, so it must balance like a flying wing.',
      'Las mariposas de verdad aletean, se retuercen y planean. Una mariposa de papel solo puede planear, así que tiene que equilibrarse como un ala volante.',
      'Настоящие бабочки машут крыльями, изгибают их и планируют. Бумажная бабочка может только планировать, поэтому она должна балансировать, как летающее крыло.'),
    w('Build one, balance it on the dots and tell us how it flies.',
      'Construye uno, equilíbralo sobre los puntos y cuéntanos cómo vuela.',
      'Соберите один, уравновесьте его на точках и расскажите, как он летает.'),
  ],
  'flying-objects': [
    w('Three classic experiments: a ring that flies like a shuttlecock, a seed that spins as it falls, and a two-winged glider from a 1918 book.',
      'Tres experimentos clásicos: un anillo que vuela como un volante de bádminton, una semilla que gira al caer y un planeador de dos alas de un libro de 1918.',
      'Три классических опыта: кольцо, которое летит как волан, семя, которое вращается при падении, и двукрылый планёр из книги 1918 года.'),
    w('Then fold a paper balloon from one square and find out why balloons rise.',
      'Después, dobla un globo de papel con un cuadrado y descubre por qué se elevan los globos.',
      'А потом сложите бумажный шар из одного квадрата и узнайте, почему воздушные шары поднимаются.'),
  ],
}

const products = {
  designs: { redirect: true },
  use: { description: useWords.description },
  contact: {
    description: w(
      'Write to Open Flight: publishers, schools, museums, press and anyone with a flight to report.',
      'Escribe a Open Flight: editoriales, escuelas, museos, prensa y cualquiera que quiera contarnos un vuelo.',
      'Напишите Open Flight: издательства, школы, музеи, пресса и все, кто хочет рассказать о полёте.',
    ),
  },
  'flight-book': {
    description: w(
      'The printed edition of The Shape of Flight: its chapters, format and status. Every model in it can already be printed free at home or in class.',
      'La edición impresa de La forma del vuelo: sus capítulos, formato y estado. Todos sus modelos ya se pueden imprimir gratis en casa o en el aula.',
      'Печатное издание книги «Форма полёта»: главы, формат и состояние работы. Все модели из неё уже можно бесплатно распечатать дома или в классе.',
    ),
  },
  'contest-scorecard': {},
  teachers: {
    description: w(
      'Choose a paper airplane or a spinning maple seed for ages 8–12. Print the pattern and guide, then help pairs change one thing and compare what they observe.',
      'Elige un avión de papel o una semilla de arce giratoria para niños de 8 a 12 años. Imprime la plantilla y la guía para que, por parejas, cambien una sola cosa y comparen lo observado.',
      'Выберите бумажный самолёт или крылатку клёна для детей 8–12 лет. Распечатайте шаблон и инструкцию: дети в парах изменят одно условие и сравнят результаты.',
    ),
    links: [
      [w('Calculate classroom copies', 'Calcula las copias para la clase', 'Рассчитать копии для класса'), lang => navHref('classroom', lang, '')],
      [w('Printable butterfly lesson', 'Ficha de la mariposa', 'Задание с бабочкой для печати'), lang => 'library/family-lesson-' + lang + '.html'],
      [copy.print, lang => publicPath('print', lang)],
    ],
  },
  'motor-lab': {
    image: 'assets/motor/saddle-illustration.svg', tool: 'motor',
    action: w('Open the motor workbench', 'Abre el banco de motores', 'Открыть стенд для мотора'),
    description: w(
      'Explore a removable motor mount and a button-to-LED bench experiment with someone who has worked with electronics before. The workbench contains the fit drawing, firmware and trial log. Powered flight is untested.',
      'Explora, con alguien que ya haya trabajado con electrónica, un soporte de motor desmontable y una prueba de banco con pulsador y LED. Consulta el plano, el firmware y el registro de ensayos. El vuelo con motor sigue sin probarse.',
      'Вместе с тем, кто уже работал с электроникой, изучите съёмное крепление мотора и опыт с кнопкой и светодиодом. На стенде есть чертёж, прошивка и журнал испытаний. Полёт с мотором ещё не проверен.',
    ),
    links: [
      [w('Print the mount drawing (A4)', 'Imprime el plano del soporte (A4)', 'Распечатать чертёж крепления (A4)'), () => 'assets/motor/OF-M0-r1-A4.pdf'],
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
  ...plates.map(plate => plate.chapter + '/' + plate.model),
  balloonRoute,
]
/** Routes that belong in the sitemap: redirects are left out. */
export const sitemapRoutes = productRoutes.filter(route => !products[route]?.redirect)

const absolute = (route, lang) => workshopHome + publicPath(route, lang)
const ogLocale = { en: 'en_US', es: 'es_ES', ru: 'ru_RU' }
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
  const model = fieldModel(plate.model, lang)
  return `<li><a class="plate-card panel" href="${e(base + publicPath(plate.chapter + '/' + plate.model, lang))}">
    <span class="plate-card-art stage-grid"><img src="${base}${e(specimenPath(plate.model))}" alt="" loading="lazy" decoding="async"></span>
    <span class="plate-card-copy"><small>${plate.id}</small><strong>${e(model.name)}</strong>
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
    <ol class="plate-list">${chapter.plates.map(id => plateCard(plates.find(plate => plate.id === id), lang, base)).join('')}${activityCard}</ol></section>
  <aside class="chapter-print panel"><div><h2>${copy.print[lang]}</h2><p>${copy.printChapter[lang]}</p></div>
    ${link(base + publicPath('print', lang), copy.print[lang], 'button primary')}</aside>
  ${chapterPager(chapter, lang, base)}`
}

const bookWords = {
  status: w('The book · in preparation', 'El libro · en preparación', 'Книга · готовится'),
  read: w('Read the free web edition', 'Lee la edición digital gratuita', 'Читать бесплатное веб-издание'),
  inside: w('Inside the printed edition', 'Dentro de la edición impresa', 'Внутри печатного издания'),
  subtitle: w('Make it fly, find out why', 'Hazlo volar, descubre por qué', 'Запустите лист и узнайте, почему он летит'),
  printedChapters: [
    w('Fold it and let go', 'Dóblalo y suéltalo', 'Сложите и отпустите'),
    w('What changed the flight?', '¿Qué cambió el vuelo?', 'Что изменило полёт?'),
    w('Make a wing into a ring', 'Convierte un ala en un anillo', 'Сверните крыло в кольцо'),
    w('Make something that falls slowly', 'Haz algo que caiga despacio', 'Сделайте то, что падает медленно'),
    w('Give a glider a butterfly’s shape', 'Dale a un planeador forma de mariposa', 'Планёр в форме бабочки'),
    w('Run a fair flight test', 'Haz una prueba de vuelo justa', 'Проведите честное лётное испытание'),
    w('Design a better flyer for your room', 'Diseña un mejor modelo volador para tu habitación', 'Придумайте лучшую модель для своей комнаты'),
  ],
  insideNote: w(
    'Chapters 1 to 5 each start with something to make: a plain-paper dart, a ring, a maple spinner and a paper butterfly. You fly it, read what happened, change one thing and fly it again. Chapters 6 and 7 use what you made. An annex gives all fourteen models a page of their own. The longer chapters on nature, history, space and contests stay in the free web edition.',
    'Los capítulos 1 a 5 empiezan con algo que construir: un dardo de papel normal, un anillo, una semilla de arce giratoria y una mariposa de papel. Lo lanzas, lees lo que pasó, cambias una cosa y lo vuelves a lanzar. Los capítulos 6 y 7 usan lo que has construido. Un anexo dedica una página a cada uno de los catorce modelos. Los capítulos más largos sobre naturaleza, historia, espacio y concursos siguen en la edición digital gratuita.',
    'Главы 1–5 начинаются с того, что нужно сделать: дротик из обычного листа, кольцо, кленовую крылатку и бумажную бабочку. Вы запускаете модель, разбираете, что произошло, меняете одну деталь и запускаете снова. Главы 6 и 7 работают с тем, что вы сделали. В приложении у каждой из четырнадцати моделей своя страница. Длинные главы о природе, истории, космосе и соревнованиях остаются в бесплатном веб-издании.',
  ),
  annex: w('Annex: every model, A1–A8, B1–B3 and F1–F3', 'Anexo: todos los modelos, A1–A8, B1–B3 y F1–F3', 'Приложение: все модели, A1–A8, B1–B3 и F1–F3'),
  edition: w('The edition', 'La edición', 'Издание'),
  facts: [
    [w('Format', 'Formato', 'Формат'), w('210 × 279 mm. It also prints at 100% on A4 and US Letter.', '210 × 279 mm. También se imprime al 100 % en A4 y Carta.', '210 × 279 мм. Печатается в масштабе 100% на A4 и US Letter.')],
    [w('Pages', 'Páginas', 'Страницы'), w('136 in the current proof, sewn binding planned. The final extent is set with the publisher.', '136 en la maqueta actual, con encuadernación cosida prevista. La extensión final se decide con la editorial.', '136 в текущей вёрстке, планируется шитый переплёт. Окончательный объём определяется вместе с издательством.')],
    [w('Reader', 'Lectores', 'Читатели'), w('Written for ages 8 to 12 reading on their own. Younger children build with a helper, and adults go deeper.', 'Pensado para niños y niñas de 8 a 12 años que leen solos. Los más pequeños construyen con ayuda y los adultos profundizan.', 'Для детей 8–12 лет, которые читают сами. Младшие собирают модели со взрослым, а взрослые узнают больше.')],
    [w('Languages', 'Idiomas', 'Языки'), w('English, Spanish and Russian. The Spanish and Russian texts are drafts awaiting a native-speaker review.', 'Inglés, español y ruso. Los textos en español y ruso son borradores pendientes de revisión por hablantes nativos.', 'Английский, испанский и русский. Испанский и русский тексты — черновики, их ещё проверят носители языка.')],
    [w('Status', 'Estado', 'Статус'), w('The English manuscript and layout are complete. Flight tests, family and classroom trials and photography come next.', 'El manuscrito y la maquetación en inglés están terminados. Ahora siguen las pruebas de vuelo, las pruebas con familias y en el aula, y las fotografías.', 'Рукопись и вёрстка на английском готовы. Дальше — лётные испытания, проверка в семьях и классах и фотосъёмка.')],
    [w('Rights', 'Derechos', 'Права'), w('© Open Flight. The web edition is free to read and print at home and in class. The fourteen model designs are CC BY-NC 4.0: free for non-commercial use with credit. Rights in the printed edition, its new material and its translations are available to license.', '© Open Flight. La edición digital se puede leer e imprimir gratis en casa y en el aula. Los catorce diseños de modelos tienen licencia CC BY-NC 4.0: libres para usos no comerciales citando la fuente. Los derechos de la edición impresa, de su material nuevo y de sus traducciones están disponibles para licenciar.', '© Open Flight. Веб-издание можно бесплатно читать и печатать дома и в классе. Четырнадцать моделей распространяются по лицензии CC BY-NC 4.0: свободно для некоммерческого использования с указанием авторства. Права на печатное издание, его новые материалы и переводы свободны.')],
  ],
  write: w('Write to us →', 'Escríbenos →', 'Написать нам →'),
  partners: w(
    'We are looking for a publishing partner for the printed edition, starting with Spanish, and for schools, museums and makers who want to test it.',
    'Buscamos una editorial para la edición impresa, empezando por la edición en español, y escuelas, museos y makers que quieran probarla.',
    'Мы ищем издательство для печатного издания, начиная с испанского, а также школы, музеи и мейкеров, готовых его испытать.',
  ),
  honest: w(
    'Every design in the book will be built, flown and photographed before the book is printed. Until then, each plate says which numbers are estimates.',
    'Cada modelo del libro se construirá, se volará y se fotografiará antes de imprimir el libro. Hasta entonces, cada lámina indica qué números son estimaciones.',
    'Перед печатью каждую модель из книги соберут, испытают в полёте и сфотографируют. А пока на каждой таблице отмечено, какие числа являются оценками.',
  ),
  now: w('Print & Play now', 'Imprime y vuela ya', 'Печатайте и запускайте уже сейчас'),
  nowText: w(
    'Every model in the book can already be printed free at home or in class.',
    'Todos los modelos del libro ya se pueden imprimir gratis en casa o en el aula.',
    'Все модели из книги уже можно бесплатно распечатать дома или в классе.',
  ),
  look: w('Look inside', 'Echa un vistazo', 'Заглянуть внутрь'),
  lookNote: w('Pages from an earlier preview of the web edition, in English. Photographs from Pixabay; drawings from the printable geometry.', 'Páginas de una vista previa anterior de la edición digital, en inglés. Fotografías de Pixabay; dibujos a partir de la geometría imprimible.', 'Страницы раннего пробного выпуска веб-издания на английском. Фотографии с Pixabay; рисунки построены по геометрии шаблонов.'),
  booklet: w('Download the complete family booklet (A4 PDF)', 'Descarga el cuadernillo familiar completo (PDF A4)', 'Скачать полный семейный буклет (PDF A4)'),
}

// Publishers and press: what is ready today and the two ways to write.
const partnerWords = {
  title: w('For publishers and press', 'Para editoriales y prensa', 'Издательствам и прессе'),
  ready: [
    w('English manuscript and layout complete', 'Manuscrito y maquetación en inglés terminados', 'Рукопись и вёрстка на английском готовы'),
    w('Free web edition in English, Spanish and Russian', 'Edición web gratuita en inglés, español y ruso', 'Бесплатное веб-издание на английском, испанском и русском'),
    w('Fourteen printable models, each with a 3D view and a step-by-step guide', 'Catorce modelos imprimibles, cada uno con vista en 3D y guía paso a paso', 'Четырнадцать моделей для печати, у каждой 3D-вид и пошаговая инструкция'),
    w('Rights in the printed edition and its translations available to license', 'Derechos de la edición impresa y de sus traducciones disponibles para licenciar', 'Права на печатное издание и переводы свободны'),
  ],
  publishing: w('Write about publishing', 'Escríbenos sobre la edición', 'Написать нам об издании'),
  press: w('Press enquiries', 'Consultas de prensa', 'Запрос для прессы'),
}

function partnerBand(lang, base) {
  const contact = topic => base + publicPath('contact', lang) + '?topic=' + topic
  return `<section class="partner-band" aria-labelledby="partner-title">
    <div><h2 id="partner-title">${partnerWords.title[lang]}</h2><p>${e(bookWords.partners[lang])}</p>
      <div class="actions">${link(contact('publishing'), partnerWords.publishing[lang], 'button secondary')}${link(contact('press'), partnerWords.press[lang], 'button secondary')}</div></div>
    <ul class="ready-list">${partnerWords.ready.map(item => '<li>' + e(item[lang]) + '</li>').join('')}</ul>
  </section>`
}

// Preview pages of the book, named for people who cannot see them.
const lookInside = [
  ['toc', w('Contents page', 'Página del índice', 'Страница содержания')],
  ['nature', w('Nature chapter opening', 'Inicio del capítulo de naturaleza', 'Начало главы о природе')],
  ['nature-insects', w('Nature chapter: flying insects', 'Capítulo de naturaleza: insectos voladores', 'Глава о природе: летающие насекомые')],
  ['game-spot-the-trim', w('Game: spot the trim', 'Juego: encuentra el ajuste', 'Игра: найди регулировку')],
  ['plate-A1', w('Plate A1, a paper glider', 'Lámina A1, un planeador de papel', 'Таблица A1, бумажный планёр')],
  ['history-timeline', w('History chapter: timeline of flight', 'Capítulo de historia: cronología del vuelo', 'Глава об истории: хронология полёта')],
  ['space', w('Space chapter', 'Capítulo del espacio', 'Глава о космосе')],
  ['contests-records', w('Contests and records chapter', 'Capítulo de concursos y récords', 'Глава о соревнованиях и рекордах')],
  ['index', w('Index page', 'Página del índice alfabético', 'Страница алфавитного указателя')],
]

function bookBody(lang, base) {
  const t = key => bookWords[key][lang]
  return `<section class="product-hero">
    <div><p class="eyebrow">${t('status')}</p><h1>${e(book.title[lang])}</h1>
      <p class="plate-lineage">${e(t('subtitle'))}</p>
      <p class="lede">${e(book.promise[lang])}</p>
      ${link(base + publicPath('home', lang) + '#contents', t('read'), 'button primary')}</div>
    <div class="product-art book-cover-art"><img src="${base}assets/book/preview/cover.webp" alt="${e(book.title[lang])}" decoding="async"></div>
  </section>
  ${partnerBand(lang, base)}
  <section class="book-look" aria-labelledby="look-title"><h2 id="look-title">${t('look')}</h2><p class="hint">${t('lookNote')}</p>
    <ol class="look-inside">${lookInside.map(([id, label]) => `<li><a href="${base}assets/book/preview/${id}.webp"><img src="${base}assets/book/preview/${id}.webp" alt="${e(label[lang])}" loading="lazy" decoding="async"></a></li>`).join('')}</ol></section>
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
  title: w('Contact', 'Contacto', 'Контакты'),
  lede: w(
    'Publishers, teachers, museums, press, or a flight you want to tell us about: write here and Kevin, who makes Open Flight, will answer.',
    'Editoriales, docentes, museos, prensa o un vuelo que quieras contarnos: escribe aquí y te responderá Kevin, que hace Open Flight.',
    'Издательства, учителя, музеи, пресса или полёт, о котором хочется рассказать: напишите здесь, и вам ответит Кевин, автор Open Flight.',
  ),
  name: w('Your name', 'Tu nombre', 'Ваше имя'),
  email: w('Your email', 'Tu correo', 'Ваш email'),
  organisation: w('Organisation (optional)', 'Organización (opcional)', 'Организация (необязательно)'),
  topic: w('About', 'Tema', 'Тема'),
  topics: [
    ['publishing', w('Publishing the book', 'Publicar el libro', 'Издание книги')],
    ['school', w('A school or classroom', 'Una escuela o un aula', 'Школа или класс')],
    ['museum', w('A museum or science centre', 'Un museo o centro de ciencia', 'Музей или научный центр')],
    ['press', w('Press', 'Prensa', 'Пресса')],
    ['flight', w('How a model flew', 'Cómo voló un modelo', 'Как летала модель')],
    ['other', w('Something else', 'Otra cosa', 'Другое')],
  ],
  message: w('Message', 'Mensaje', 'Сообщение'),
  messageHint: w('At least a few words (10 characters).', 'Al menos unas palabras (10 caracteres).', 'Хотя бы несколько слов (10 символов).'),
  nameError: w('Add your name.', 'Añade tu nombre.', 'Укажите имя.'),
  emailError: w('Add an email address we can reply to, such as name@example.com.', 'Añade un correo al que podamos responder, como nombre@ejemplo.com.', 'Укажите email для ответа, например name@example.com.'),
  messageError: w('Write a message of at least 10 characters.', 'Escribe un mensaje de al menos 10 caracteres.', 'Напишите сообщение не короче 10 символов.'),
  send: w('Send', 'Enviar', 'Отправить'),
  sending: w('Sending…', 'Enviando…', 'Отправляем…'),
  sent: w('Thank you. Your message is on its way, and the reply will come to the email you gave.', 'Gracias. Tu mensaje está en camino y la respuesta llegará al correo que has indicado.', 'Спасибо. Сообщение отправлено, ответ придёт на указанный email.'),
  invalid: w('Please add your name, a valid email and a message of at least a few words.', 'Añade tu nombre, un correo válido y un mensaje de al menos unas palabras.', 'Укажите имя, правильный email и сообщение хотя бы из нескольких слов.'),
  failed: w('The message could not be sent. Please try again in a few minutes.', 'No se ha podido enviar el mensaje. Inténtalo de nuevo dentro de unos minutos.', 'Сообщение не отправилось. Попробуйте ещё раз через несколько минут.'),
  challenge: w('Please complete the check above the Send button, then send again.', 'Completa la verificación encima del botón Enviar y vuelve a enviar.', 'Пройдите проверку над кнопкой «Отправить» и отправьте ещё раз.'),
  kids: w('Children: please ask a grown-up to write for you. No names or photos of children are needed.', 'Niños y niñas: pedid a una persona adulta que escriba por vosotros. No hacen falta nombres ni fotos de menores.', 'Дети, попросите взрослого написать за вас. Имена и фото детей не нужны.'),
  privacy: w('Your name, email and message are used only to reply to you. They are delivered by email through Cloudflare and are not stored on this site or shared. Cloudflare Turnstile checks that a person is sending the form.', 'Tu nombre, correo y mensaje solo se usan para responderte. Se entregan por correo electrónico a través de Cloudflare y no se guardan en esta web ni se comparten. Cloudflare Turnstile comprueba que el formulario lo envía una persona.', 'Имя, email и сообщение используются только для ответа вам. Они доставляются по почте через Cloudflare, не хранятся на сайте и никому не передаются. Cloudflare Turnstile проверяет, что форму отправляет человек.'),
}

function contactBody(lang, base) {
  const t = (key, fallback) => contactWords[key]?.[lang] ?? fallback
  // Each required field has its own error, linked to it and shown only when that field is wrong.
  const field = (id, label, input, hint = '') => `<p class="contact-field"><label class="form-label" for="contact-${id}">${e(label)}</label>${hint ? `<span class="hint" id="contact-${id}-hint">${e(hint)}</span>` : ''}${input}${t(id + 'Error', null) ? `<span class="field-error" id="contact-${id}-error" hidden>${e(t(id + 'Error'))}</span>` : ''}</p>`
  return `<section class="product-hero product-hero-text"><div>
    <h1>${e(t('title'))}</h1><p class="lede">${e(t('lede'))}</p></div></section>
  <form class="contact-form panel" id="contact-form" method="post" action="/api/contact" lang="${lang}" novalidate
    data-sending="${e(t('sending'))}" data-sent="${e(t('sent'))}" data-invalid="${e(t('invalid'))}" data-failed="${e(t('failed'))}" data-challenge="${e(t('challenge'))}">
    <input type="hidden" name="lang" value="${lang}">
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
  title: w('Paper flight activities for teachers', 'Actividades de vuelo en papel para docentes', 'Бумажные модели для опытов в классе'),
  searchTitle: w('Paper airplane and maple seed experiments for teachers, ages 8–12', 'Experimentos con aviones de papel y semillas de arce para docentes, de 8 a 12 años', 'Опыты с бумажными самолётами и крылатками для учителей, 8–12 лет'),
  setup: w('Start with one model per pair. Print the two-page PDF single-sided at 100%. Measure the 50 mm line before making copies. Each pair needs scissors, a ruler and a pencil.',
    'Empieza con un modelo por pareja. Imprime el PDF de dos páginas a una cara, al 100 %. Mide la línea de 50 mm antes de hacer copias. Cada pareja necesita tijeras, regla y lápiz.',
    'Начните с одной модели на пару. Распечатайте две страницы PDF на отдельных листах в масштабе 100%. Перед тиражированием измерьте линию 50 мм. Каждой паре нужны ножницы, линейка и карандаш.'),
  choose: w('Choose an experiment for your space', 'Elige un experimento para tu espacio', 'Выберите опыт под своё помещение'),
  guide: w('Illustrated steps', 'Pasos ilustrados', 'Пошаговая инструкция'),
  packets: [
    { model: 'tupolev-tu144', room: w('Clear throwing lane', 'Zona de lanzamiento despejada', 'Свободная полоса для запуска'),
      question: w('Do raised back edges change where the dart lands?', '¿Dónde aterriza el avión si levantas los bordes traseros?', 'Изменится ли место посадки, если подогнуть задние кромки?'),
      run: w('One person launches; the other marks the first floor contact. Keep everyone behind the line. Compare flat edges (A) with a 15 mm section bent up about 2 mm on each side near the body (B). Alternate A and B, five flights each. Use the same line, launcher and gentle, level push; note slips and wall hits too.',
        'Una persona lanza y la otra marca el primer contacto con el suelo. Todos detrás de la línea. En A, deja los bordes planos; en B, levanta unos 2 mm un tramo de 15 mm de cada borde junto al fuselaje. Alterna A y B hasta hacer cinco vuelos de cada tipo. Misma persona, línea e impulso suave y horizontal. Anota también los resbalones y choques.',
        'Один запускает, другой отмечает первое касание пола. Все стоят за линией. В варианте A кромки ровные; в B подогните их вверх примерно на 2 мм на участках по 15 мм рядом с корпусом. Чередуйте A и B: по пять запусков с одной линии, одной рукой, с одинаковым мягким горизонтальным толчком. Отмечайте и срывы, и удары о стену.') },
    { model: 'samara', room: w('Table and clear drop zone', 'Mesa y zona de caída despejada', 'Стол и свободное место для падения'),
      question: w('Which clip position gives more complete turns?', '¿Con qué posición del clip da más vueltas completas?', 'В каком положении скрепки получится больше полных оборотов?'),
      run: w('Cut one curved wing and add one small metal paper clip. An adult standing on the floor releases it without pushing from the same height (at least 1.5 m). Observers stand to the side. Count turns for five drops at A, then five at B. Move only the clip; keep the curl fixed and record zeros.',
        'Recorta un ala curva y pon un clip metálico pequeño. Un adulto de pie en el suelo la suelta sin empujar, siempre desde la misma altura (al menos 1,5 m). El grupo observa de lado. Cuenta las vueltas de cinco caídas con el clip en A y cinco en B. Mueve solo el clip; conserva la curvatura y anota los ceros.',
        'Вырежьте одно изогнутое крыло и наденьте маленькую металлическую скрепку. Взрослый, стоя на полу, отпускает модель без толчка с одной высоты (не менее 1,5 м). Дети наблюдают сбоку. Считайте обороты при пяти падениях со скрепкой в точке A, затем при пяти в точке B. Не меняйте изгиб крыла; записывайте и нули.') },
  ],
  plan: w('Before you predict', 'Antes de predecir', 'До прогноза'),
  prompts: [
    w('What will we change? What must stay the same?', '¿Qué cambiaremos? ¿Qué debe mantenerse igual?', 'Что мы изменим? Что должно остаться одинаковым?'),
    w('What will we measure? Now predict what will happen.', '¿Qué mediremos? Ahora sí: ¿qué creéis que ocurrirá?', 'Что будем измерять? А теперь предположите, что произойдёт.'),
    w('Keep every result. Which marks or counts support your explanation? Older learners can graph every attempt, not just the best.', 'Conservad todos los resultados. ¿Qué marcas o recuentos apoyan vuestra explicación? Los mayores pueden representar cada intento, no solo el mejor.', 'Запишите все результаты. Какие отметки или числа подтверждают ваше объяснение? Старшие могут построить график всех попыток, а не только лучшей.'),
  ],
  agesTitle: w('By age', 'Por edades', 'По возрасту'),
  modelsTitle: w('After your first experiment', 'Después del primer experimento', 'После первого опыта'),
  modelsLede: w('When the class has run one test, try a ring wing or a butterfly glider next. Keep one design for the whole class, so every team runs the same test.',
    'Cuando la clase haya hecho una prueba, probad después un anillo o una mariposa planeadora. Usad un solo modelo para toda la clase, para que todos los equipos hagan la misma prueba.',
    'Когда класс проведёт первый опыт, попробуйте кольцевое крыло или бабочку-планер. Берите одну модель на весь класс, чтобы все команды проводили одинаковый опыт.'),
  buildTime: w('Build', 'Montaje', 'Сборка'),
  estimate: w('estimate', 'estimación', 'оценка'),
  listed: w('Where to find it', 'Dónde aparece', 'Где о нём пишут'),
  listedText: w('The Maple Spinner is listed in the <a href="https://scitechinstitute.org/k12/listing/353477/">SciTech Institute K–12 STEM resource directory</a> and in the <a href="https://creativebrainsgrowhere.org/educational-activities-hub/plants-and-trees-activities/">Creative Brains Grow Here plants and trees activities</a>.',
    'La semilla giratoria aparece en el <a href="https://scitechinstitute.org/k12/listing/353477/">directorio de recursos STEM K–12 de SciTech Institute</a> y en las <a href="https://creativebrainsgrowhere.org/educational-activities-hub/plants-and-trees-activities/">actividades de plantas y árboles de Creative Brains Grow Here</a> (en inglés).',
    'Кленовая крылатка есть в <a href="https://scitechinstitute.org/k12/listing/353477/">каталоге STEM-ресурсов K–12 SciTech Institute</a> и в <a href="https://creativebrainsgrowhere.org/educational-activities-hub/plants-and-trees-activities/">занятиях о растениях и деревьях Creative Brains Grow Here</a> (на английском).'),
  kittyTitle: w('Kitty Hawk challenge', 'Reto Kitty Hawk', 'Задание «Китти-Хок»'),
  kittyText: w('On 17 December 1903, Orville Wright’s first powered flight lasted about 12 seconds and covered about 37 m. After the Delta Comet test, add up every pair’s best throw. How many paper pilots does it take to cover Kitty Hawk?',
    'El 17 de diciembre de 1903, el primer vuelo con motor de Orville Wright duró unos 12 segundos y recorrió unos 37 m. Después de la prueba del Cometa delta, sumad el mejor lanzamiento de cada pareja. ¿Cuántos pilotos de papel hacen falta para cubrir Kitty Hawk?',
    '17 декабря 1903 года первый полёт Орвилла Райта на самолёте с мотором длился около 12 секунд, и самолёт пролетел около 37 м. После опыта с «Дельта-кометой» сложите лучшие броски всех пар. Сколько бумажных пилотов нужно, чтобы покрыть расстояние Китти-Хок?'),
  kittyLink: w('Read about the first flights', 'Lee sobre los primeros vuelos', 'Прочитать о первых полётах'),
  models: ['F1', 'B1'],
  printTitle: w('Print for the class', 'Imprime para la clase', 'Печать для класса'),
  printText: w('Every sheet is free to print and copy for your class. Print at 100% and check the 50 mm line before you copy a stack.',
    'Todas las hojas se pueden imprimir y copiar gratis para tu clase. Imprime al 100 % y comprueba la línea de 50 mm antes de hacer todas las copias.',
    'Все листы можно бесплатно печатать и копировать для класса. Печатайте в масштабе 100% и проверьте линию 50 мм, прежде чем делать много копий.'),
  report: w('Send a teaching note', 'Envía una observación docente', 'Отправить отзыв о задании'),
  invite: w('Try the sheet yourself first. Which numbered step would you show rather than read aloud? Reply to your invitation or send Kevin the model and step. No class booking, names or photos of children needed.',
    'Prueba primero la ficha por tu cuenta. ¿Qué paso numerado mostrarías en vez de leerlo en voz alta? Responde a la invitación o indica a Kevin el modelo y el paso. No hace falta reservar una clase ni enviar nombres o fotos de menores.',
    'Сначала попробуйте сами. Какой шаг вы бы показали, а не прочитали вслух? Ответьте на приглашение или напишите Кевину название модели и номер шага. Записывать класс, присылать имена или фотографии детей не нужно.'),
}

function teachersBody(lang, base) {
  const t = key => teacherWords[key][lang]
  const chapterLink = id => link(base + publicPath(id, lang), pageLabel(id, lang), 'button secondary')
  return `<header class="product-hero product-hero-text"><div><p class="eyebrow">${siteLabels.teachers[lang]} · 8–12</p><h1>${t('title')}</h1><p class="lede">${products.teachers.description[lang]}</p></div></header>
  <section aria-labelledby="packet-title"><h2 id="packet-title">${t('choose')}</h2><p>${t('setup')}</p>
    <div class="teacher-packets">${teacherWords.packets.map(({ model, room, question, run }) => {
      const plate = plateFor(model)
      const name = fieldModel(model, lang).name
      const time = plateContent(plate.id)?.glance?.find(row => row.label.en === 'Build time')
      return `<article class="teacher-packet panel" id="${model}"><img src="${base}${specimenPath(model)}" alt="" width="140" height="100">
        <p class="eyebrow">${plate.id} · ${room[lang]}</p><h3>${e(name)}</h3><p><strong>${question[lang]}</strong></p>${time ? `<p class="teacher-time">${t('buildTime')}: ${e(time.value[lang])} (${t('estimate')})</p>` : ''}<p>${run[lang]}</p>
        <div class="actions">${['A4','US_LETTER'].map(paper => link(base + singlePath(plate.id, paper, lang), (paper === 'A4' ? 'A4' : lang === 'es' ? 'Carta' : 'US Letter') + ' PDF', 'button secondary')).join('')}</div>
        ${link(base + publicPath(plate.chapter + '/' + model, lang), t('guide'), 'text-link')}</article>`
    }).join('')}</div>
    <p class="teacher-listed"><strong>${t('listed')}.</strong> ${t('listedText')}</p></section>
  <section class="product-sections">
    <div><h2>${t('plan')}</h2><ul class="need-list">${teacherWords.prompts.map(item => '<li>' + e(item[lang]) + '</li>').join('')}</ul>
      <h3 id="kitty-hawk">${t('kittyTitle')}</h3><p>${t('kittyText')}</p><p>${link(base + publicPath('history', lang) + '#wrights', t('kittyLink'), 'text-link')}</p></div>
    <div><h2>${t('agesTitle')}</h2><dl class="plate-glance age-bands">${readingTogether.map(([label, text]) => '<div><dt>' + e(label[lang]) + '</dt><dd>' + e(text[lang]) + '</dd></div>').join('')}</dl></div>
  </section>
  <section class="first-models" aria-labelledby="models-title"><h2 id="models-title">${t('modelsTitle')}</h2><p>${t('modelsLede')}</p>
    <ol class="plate-list">${teacherWords.models.map(id => plateCard(plates.find(plate => plate.id === id), lang, base)).join('')}</ol></section>
  <section class="teacher-print panel" aria-labelledby="print-title"><h2 id="print-title">${t('printTitle')}</h2><p>${t('printText')}</p>
    <div class="actions">${products.teachers.links.map(([label, path]) => link(base + path(lang), label[lang], 'button secondary')).join('')}${chapterLink('experiments')}${chapterLink('contests')}</div>
    <p>${t('invite')}</p><p>${link(base + publicPath('contact', lang) + '?topic=school', t('report') + ' →', 'text-link')}</p>
    ${link(base + publicPath('use', lang), siteLabels.use[lang], 'text-link')}</section>`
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

export function renderProduct(route, lang, assetKey = '') {
  if (!productRoutes.includes(route) || !siteLocales.includes(lang)) throw new RangeError('Unknown workshop page')
  const [category, model] = route.split('/')
  const base = '../'.repeat(route.split('/').length + (lang === 'en' ? 0 : 1))
  if (products[route]?.redirect) return redirectPage(lang, base)
  const chapter = chapterById(category)
  const plate = model ? plateFor(model) : null
  const trail = [{ label: siteLabels.home[lang], route: 'home' }]
  let title, description, body, styles = ['product.css'], script = null
  if (route === balloonRoute) {
    const t = balloonText[lang]
    trail.push({ label: chapterLabel(chapter, lang), route: category }, { label: t.title, route })
    title = w('Origami paper balloon instructions: A4 & US Letter PDF', 'Globo de papel de origami: instrucciones en PDF A4 y Carta', 'Бумажный шар оригами: инструкция в PDF для A4 и US Letter')[lang] + ' · Open Flight'
    description = w('Fold a paper balloon from a square in six illustrated steps. Print the free folding guide for A4 or US Letter and check each fold as you go.',
      'Haz un globo de papel a partir de un cuadrado en seis pasos ilustrados. Imprime la guía gratuita en A4 o Carta y comprueba cada pliegue.',
      'Сложите из квадрата бумажный шар за шесть шагов с рисунками. Распечатайте бесплатную инструкцию на A4 или US Letter и проверяйте каждый сгиб.')[lang]
    body = balloonBody(lang, base) + balloonPager(lang, base)
    styles = ['product.css', 'plate.css', 'chapter.css']
  } else if (plate) {
    const field = fieldModel(model, lang)
    trail.push({ label: chapterLabel(chapter, lang), route: category }, { label: plate.id + ' ' + field.name, route })
    const search = modelSearchPages[model]
    // Keep the source aircraft or record plane ("after the Boeing 747") in the title: readers search for it.
    const after = plate.lineage[lang].match(/(?:\bafter|inspirado en|basado en|по мотивам) .+$/)?.[0] ?? ''
    title = (search ? search.title[lang] : field.name + ': ' + (modelSearchNoun[model] ?? modelSearchNoun[category])[lang] + (after ? ' ' + after : '')) + ' · Open Flight'
    description = search ? search.description[lang] : plate.lineage[lang] + '. ' + modelPrintLine[lang] + ' ' + plate.kind[lang] + '.'
    body = plateMarkup(model, lang, base)
    styles = ['product.css', 'plate.css']
    script = 'plate-page.js'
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
  <footer class="site-footer wrap">${siteFooter(lang, base)}</footer>
</body></html>`.replace(/[ \t]+$/gm, '')
}

