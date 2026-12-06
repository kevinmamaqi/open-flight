// The home page is the book's cover and front door. It shows the book, how a sheet becomes a
// flight, where each reader starts (families, teachers, publishers and press, the curious), every
// model, and the chapters. Chapter 1, "One sheet", is set on the page itself. The header comes
// from site-navigation.js at build time.
import { appendix, book, chapterLabel, chapters, plates } from './book/catalog.js?v=099cc88ee9fc'
import { balloonArt, balloonRoute, balloonText } from './book/chapters/paper-balloons.js?v=099cc88ee9fc'
import { openerPhoto } from './book/render-chapter.js?v=099cc88ee9fc'
import { photoCredit, photoFor, photoPath } from './book/photos.js?v=099cc88ee9fc'
import { fieldModel } from './atlas-guide.js?v=099cc88ee9fc'
import { specimenPath } from './model-appearance.js?v=099cc88ee9fc'
import { readySetById } from './print-and-play.js?v=099cc88ee9fc'
import { workshopHome } from './assets/workshop-address.js?v=099cc88ee9fc'
import { escapeHtml as e, publicPath, siteFooter, siteLabels, siteLocales } from './site-navigation.js?v=099cc88ee9fc'

const w = (en, es, ru) => ({ en, es, ru })
const copy = {
  // Cover
  start: w('Print your first three flyers', 'Imprime tus tres primeros modelos', 'Распечатайте первые три модели'),
  facts: [
    w('14 flyers, one sheet each', '14 modelos, una hoja cada uno', '14 моделей, каждая из одного листа'),
    w('Free to print on A4 or US Letter', 'Gratis para imprimir en A4 o Carta', 'Бесплатная печать на A4 или US Letter'),
    w('Ages 5 to 95, no account', 'De 5 a 95 años, sin cuenta', 'От 5 до 95 лет, без регистрации'),
    w('English · Español · Русский', 'English · Español · Русский', 'English · Español · Русский'),
  ],
  printHelp: w('A butterfly, an airplane and a ring in one free PDF. You need scissors and two paper clips.',
    'Una mariposa, un avión y un anillo en un solo PDF gratuito. Necesitas tijeras y dos clips.',
    'Бабочка, самолёт и кольцо в одном бесплатном PDF. Понадобятся ножницы и две скрепки.'),
  project: w('Project', 'Proyecto', 'Проект'),
  plate: w('Plate', 'Lámina', 'Таблица'),
  sheet: w('Sheet', 'Hoja', 'Лист'),
  edition: w('Edition', 'Edición', 'Издание'),
  webEdition: w('Free web edition', 'Edición web gratuita', 'Бесплатное веб-издание'),
  previous: w('Previous plate', 'Lámina anterior', 'Предыдущая таблица'),
  next: w('Next plate', 'Lámina siguiente', 'Следующая таблица'),
  // From sheet to flight
  howTitle: w('From one sheet to a flight', 'De una hoja a un vuelo', 'От листа до полёта'),
  how: [
    [w('Print', 'Imprime', 'Распечатайте'),
      w('Print a sheet at 100% on A4 or US Letter. A 50 mm line on the page checks the scale.',
        'Imprime una hoja al 100 % en A4 o Carta. Una línea de 50 mm en la página sirve para comprobar la escala.',
        'Распечатайте лист в масштабе 100% на A4 или US Letter. Линия длиной 50 мм на странице поможет проверить масштаб.')],
    [w('Fold', 'Pliega', 'Сложите'),
      w('Follow the numbered steps. Fold on the dashed lines and cut only on the solid ones.',
        'Sigue los pasos numerados. Pliega por las líneas discontinuas y recorta solo por las continuas.',
        'Следуйте пронумерованным шагам. Сгибайте по пунктирным линиям, режьте только по сплошным.')],
    [w('Fly', 'Lanza', 'Запустите'),
      w('With a dart, mark the first touch of the floor. With the maple seed, count full turns as it falls.',
        'Con un dardo, marca el primer contacto con el suelo. Con la semilla de arce, cuenta las vueltas completas durante la caída.',
        'Для дротика отмечайте первое касание пола. У крылатки клёна считайте полные обороты при падении.')],
    [w('Change one thing', 'Cambia una cosa', 'Измените что-то одно'),
      w('Bend the dart’s back edges or move the maple seed’s clip. Try five times with each setting. What changed?',
        'Dobla los bordes traseros del dardo o cambia de sitio el clip de la semilla. Haz cinco intentos con cada ajuste. ¿Qué ha cambiado?',
        'Подогните задние кромки дротика или переставьте скрепку на крылатке. Сделайте по пять попыток с каждой настройкой. Что изменилось?')],
  ],
  // Where to start
  startTitle: w('Where to start', 'Por dónde empezar', 'С чего начать'),
  families: w('Families', 'Familias', 'Семьи'),
  familiesTitle: w('Make one this afternoon', 'Haz uno esta tarde', 'Сделайте модель сегодня же'),
  familiesText: w('Print the First flight set: a butterfly, an airplane and a ring. You need scissors and two paper clips.',
    'Imprime el juego Primer vuelo: una mariposa, un avión y un anillo. Necesitas tijeras y dos clips.',
    'Распечатайте набор «Первый полёт»: бабочку, самолёт и кольцо. Понадобятся ножницы и две скрепки.'),
  familiesAction: w('Print the First flight set', 'Imprime el juego Primer vuelo', 'Распечатать набор «Первый полёт»'),
  teachersTitle: w('A fair test for the whole class', 'Una prueba justa para toda la clase', 'Честный опыт для всего класса'),
  teachers: w('Have a clear lane? Compare where a dart lands. Have a table and a safe drop zone? Count a maple seed’s turns. Get the pattern and guide for either experiment.',
    '¿Tienes una zona de lanzamiento? Compara dónde aterriza un dardo. ¿Una mesa y espacio para dejar caer una semilla de arce? Cuenta sus vueltas. Descarga la plantilla y la guía de cada experimento.',
    'Есть свободная полоса? Сравните места посадки дротика. Есть стол и место для падения? Посчитайте обороты крылатки. Для каждого опыта есть шаблон и инструкция.'),
  teachersAction: w('Choose a classroom activity', 'Elige una actividad para clase', 'Выбрать опыт для класса'),
  publishers: w('Publishers and press', 'Editoriales y prensa', 'Издательства и пресса'),
  publishersTitle: w('A book looking for its publisher', 'Un libro que busca editorial', 'Книга ищет издателя'),
  publishersText: w('{title} is being prepared as a printed book for readers aged 8 to 12, in English, Spanish and Russian. Rights in the printed edition and its translations are available.',
    '{title} se está preparando como libro impreso para lectores de 8 a 12 años, en inglés, español y ruso. Los derechos de la edición impresa y de sus traducciones están disponibles.',
    '{title} готовится к печати: это книга для читателей 8–12 лет на английском, испанском и русском. Права на печатное издание и переводы свободны.'),
  curious: w('Curious minds', 'Mentes curiosas', 'Любознательным'),
  curiousTitle: w('Why does paper fly?', '¿Por qué vuela el papel?', 'Почему бумага летает?'),
  curiousText: w('Start with lift, weight, balance and drag, then follow flight through nature, history and space.',
    'Empieza por la sustentación, el peso, el equilibrio y la resistencia, y sigue el vuelo por la naturaleza, la historia y el espacio.',
    'Начните с подъёмной силы, веса, балансировки и сопротивления, а затем проследите полёт в природе, истории и космосе.'),
  // The fleet
  fleetTitle: w('Fourteen flyers, one sheet each', 'Catorce modelos, una hoja cada uno', 'Четырнадцать моделей, каждая из одного листа'),
  fleetText: w('Explore 14 flying models, each with a printable pattern and illustrated steps, plus a separate paper balloon lesson.',
    'Explora 14 modelos voladores con plantillas para imprimir y pasos ilustrados, más una lección aparte para plegar un globo de papel.',
    'Здесь 14 летающих моделей с шаблонами и пошаговыми рисунками, а также отдельный урок о бумажном шаре.'),
  show: w('Show', 'Mostrar', 'Показать'),
  all: w('All', 'Todos', 'Все'),
  // Contents
  contentsLede: w('Ten chapters, free to read: from how flight works to flying on Mars.',
    'Diez capítulos gratuitos: desde cómo funciona el vuelo hasta volar en Marte.',
    'Десять бесплатных глав: от того, как устроен полёт, до полётов на Марсе.'),
  soon: w('In preparation', 'En preparación', 'Готовится'),
  appendix: w('Appendix', 'Apéndice', 'Приложение'),
  photos: w('Chapter photographs', 'Fotografías de los capítulos', 'Фотографии глав'),
  // Chapter 1
  oneSheet: [
    w('Every flyer in this book starts as one sheet of paper. Fold it, launch it, then change one thing and launch it again. That is the whole method, and it works at the kitchen table and in a classroom.',
      'Cada modelo de este libro empieza siendo una hoja de papel. Plégala, lánzala, cambia una sola cosa y vuelve a lanzarla. Ese es todo el método, y funciona en la mesa de la cocina y en el aula.',
      'Каждая модель в этой книге начинается с одного листа бумаги. Сложите его, запустите, измените что-то одно и запустите снова. В этом весь метод, и он работает и на кухонном столе, и в классе.'),
    w('We say what we know and what we don’t. Numbers marked “estimate” come from the geometry. Tell us how yours fly.',
      'Te contamos lo que sabemos y lo que no. Los números marcados como «estimación» salen de la geometría. Cuéntanos cómo vuelan los tuyos.',
      'Мы говорим, что знаем и чего не знаем. Числа с пометкой «оценка» получены из геометрии. Расскажите, как летают ваши.'),
  ],
  report: w('Tell us how yours flew', 'Cuéntanos cómo voló el tuyo', 'Расскажите, как летала ваша модель'),
  together: [
    [w('Ages 5–7 · make it together', 'De 5 a 7 años · en compañía', '5–7 лет · делаем вместе'),
      w('Choose a design and its colors. Two pairs of hands make the tricky folds and cuts easier. Point to where you think it will land.',
        'Elige un modelo y sus colores. Con dos pares de manos, los pliegues y cortes difíciles salen mejor. Señala dónde crees que aterrizará.',
        'Выберите модель и её окраску. Вдвоём сложные сгибы и надрезы получаются легче. Покажите, где, по-вашему, она приземлится.')],
    [w('Ages 8–12 · run a flight test', 'De 8 a 12 años · una prueba de vuelo', '8–12 лет · лётное испытание'),
      w('Mark where five flights land. Change one fold and fly five more from the same spot. What changed?',
        'Marca dónde aterriza en cinco vuelos. Cambia un pliegue y haz otros cinco desde el mismo sitio. ¿Qué ha cambiado?',
        'Отметьте, куда модель приземлится в пяти полётах. Измените один сгиб и сделайте ещё пять запусков с того же места. Что изменилось?')],
    [w('Any age · go deeper', 'Cualquier edad · más a fondo', 'Любой возраст · копнём глубже'),
      w('Open “Go deeper” on each plate: the real physics, the numbers and where they come from. Then ask what the next flight could tell you, and let the builder choose the next change.',
        'Abre «Más a fondo» en cada lámina: la física de verdad, los números y de dónde salen. Después pregunta qué podría enseñaros el próximo vuelo y deja que quien construye elija el siguiente cambio.',
        'Откройте раздел «Копнём глубже» на каждой таблице: настоящая физика, цифры и откуда они взялись. Потом спросите, что может показать следующий полёт, и дайте конструктору выбрать следующее изменение.')],
  ],
  // The printed book
  bookEyebrow: w('The printed edition · in preparation', 'La edición impresa · en preparación', 'Печатное издание · готовится'),
  bookTitle: w('On its way to print', 'Camino de la imprenta', 'На пути к печати'),
  bookText: w('The Shape of Flight is becoming a printed book for readers aged 8 to 12: every model, every experiment and the science behind them in one place to keep. The current proof has 136 pages with seven chapters, an annex with every model and a section on paper balloons. Reserve a copy and we will write to you once, when it can be ordered.',
    'La forma del vuelo será un libro impreso para lectores de 8 a 12 años: todos los modelos, todos los experimentos y la ciencia que los explica, juntos en un libro para conservar. La maqueta actual tiene 136 páginas con siete capítulos, un anexo con todos los modelos y una sección sobre globos de papel. Reserva un ejemplar y te escribiremos una vez, cuando se pueda pedir.',
    '«Форма полёта» станет печатной книгой для читателей 8–12 лет: все модели, все опыты и наука о них в одной книге, которую можно хранить. В текущей вёрстке 136 страниц, семь глав, приложение со всеми моделями и раздел о бумажных шарах. Забронируйте экземпляр, и мы напишем вам один раз, когда книгу можно будет заказать.'),
  bookFacts: [
    [w('Pages in the proof', 'Páginas en la maqueta', 'Страниц в вёрстке'), '136'],
    [w('Reader ages', 'Edad lectora', 'Возраст читателей'), '8–12'],
    [w('Models', 'Modelos', 'Моделей'), '14'],
    [w('Languages', 'Idiomas', 'Языки'), 'EN · ES · RU'],
  ],
  bookAction: w('About the book', 'Sobre el libro', 'О книге'),
  bookWrite: w('Write to us about the book', 'Escríbenos sobre el libro', 'Написать нам о книге'),
  spreads: w('Pages from an earlier English preview.', 'Páginas de una vista previa anterior en inglés.', 'Страницы раннего пробного выпуска на английском.'),
}
const ogLocale = { en: 'en_US', es: 'es_ES', ru: 'ru_RU' }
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

function cover(lang) {
  const items = plates.map(plate => ({
    id: plate.id,
    name: fieldModel(plate.model, lang).name,
    lineage: plate.lineage[lang],
    src: './' + specimenPath(plate.model),
    href: plateHref(plate, lang),
  }))
  const index = Math.max(0, items.findIndex(item => item.id === 'B1'))
  const first = items[index]
  const row = (label, value, data) => `<div><dt>${e(label)}</dt><dd${data ? ' ' + data : ''}>${value}</dd></div>`
  return `<figure class="book-stage" data-cover>
      <div class="book-object">
        <div class="book-face">
          <p class="book-face-brand" aria-hidden="true">Open Flight · ${e(book.collection[lang])}</p>
          <p class="book-face-title" aria-hidden="true">${titleStack(lang)}</p>
          <p class="book-face-sub" aria-hidden="true">${e(book.subtitle[lang])}</p>
          <a class="book-face-art" href="${first.href}" data-cover-link><img src="${first.src}" alt="${e(first.name)}" width="440" height="245" fetchpriority="high" data-cover-image></a>
          <dl class="title-block">
            ${row(copy.project[lang], e(book.title[lang]))}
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
    door(copy.curious[lang], copy.curiousTitle[lang], e(copy.curiousText[lang]),
      [['./' + publicPath('how-it-flies', lang), chapterLabel(chapters[1], lang)]]),
  ].join('')
}

function fleet(lang) {
  const card = (family, href, art, id, name, lineage, kind) => `<li data-fleet-item="${family}"><a class="fleet-card" href="${href}">
      <span class="fleet-art stage-grid"><img src="./${art}" alt="" loading="lazy" decoding="async"></span>
      <span class="fleet-copy"><small>${e(id)}</small><strong>${e(name)}</strong><span>${e(lineage)}</span><span class="chip">${e(kind)}</span></span></a></li>`
  const cards = plates.map(plate => card(familyOf[plate.chapter], plateHref(plate, lang), specimenPath(plate.model),
    plate.id, fieldModel(plate.model, lang).name, plate.lineage[lang], plate.kind[lang]))
  const t = balloonText[lang]
  cards.push(card('flying-objects', './' + publicPath(balloonRoute, lang), balloonArt, t.name, t.title, t.description, t.kind))
  const families = chapters.filter(chapter => familyOf[chapter.id])
  const count = id => cards.filter(markup => markup.includes(`data-fleet-item="${id}"`)).length
  const filter = `<div class="fleet-filter" data-fleet-filter hidden><span class="fleet-filter-label">${copy.show[lang]}</span>
      <div class="segmented" role="group" aria-label="${copy.show[lang]}">
        <button type="button" aria-pressed="true" data-family="all">${copy.all[lang]} <span>${cards.length}</span></button>
        ${families.map(chapter => `<button type="button" aria-pressed="false" data-family="${chapter.id}">${e(chapter.title[lang])} <span>${count(chapter.id)}</span></button>`).join('')}
      </div></div>`
  return filter + `<ol class="fleet-list">${cards.join('')}</ol>`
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
  <meta name="description" content="${e(book.promise[lang])}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" type="text/plain" title="Open Flight agent guide" href="${workshopHome}llms.txt">
  ${siteLocales.map(locale => `<link rel="alternate" hreflang="${locale}" href="${workshopHome + publicPath('home', locale)}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${workshopHome}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Open Flight">
  <meta property="og:title" content="${e(title)}">
  <meta property="og:description" content="${e(book.promise[lang])}">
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
          <p class="lede">${e(book.promise[lang])}</p>
          <div class="actions"><a class="button primary" href="${firstSet}">${copy.start[lang]}</a></div>
          <p class="hint">${copy.printHelp[lang]}</p>
          <p><a class="text-link" href="${reserve}">${siteLabels.reserve[lang]} →</a></p>
          <ul class="hero-facts">${copy.facts.map(fact => '<li>' + e(fact[lang]) + '</li>').join('')}</ul>
        </div>
        ${cover(lang)}
      </div>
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
    <section class="fleet wrap" id="fleet" aria-labelledby="fleet-title" data-fleet>
      <div class="section-head"><h2 id="fleet-title">${copy.fleetTitle[lang]}</h2><p class="lede">${copy.fleetText[lang]}</p></div>
      ${fleet(lang)}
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
