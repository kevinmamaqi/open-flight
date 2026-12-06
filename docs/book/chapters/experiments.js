import localizedCopy from "../../assets/copy/book/chapters/experiments.json?v=f622ac1bf4f9" with { type: "json" }
// Chapter 10 · The flight lab. One source for the chapter page (/experiments/) and the
// book (One Sheet; spreads in packages/one-sheet/flatplan.json). Same contract as how-it-flies.js.
//
// No experiment here has been run on this book's designs yet, so every `knownSoFar`
// starts with "Not yet measured". Logs are shown empty on purpose: a filled-in log is
// printed only when it comes from a real session, with its date and trial ID.
const chapter = {
  id: 'experiments',
  asOf: '2026-11-25',
  review: { en: 'editorial-draft', es: 'needs-native-review', ru: 'needs-native-review' },
  opener: {
    figure: 'fair-test',
    text: localizedCopy["chapter.opener.text"],
  },
  sections: [
    {
      id: 'fair-test',
      kind: 'method',
      figure: 'fair-test',
      text: localizedCopy["chapter.sections.fair-test.text"],
    },
    {
      id: 'flight-log',
      kind: 'method',
      figure: null,
      text: {
        en: {
          title: 'Keeping a flight log',
          lead: 'A flight log is a table with one row for each launch. It turns flights into results.',
          body: [
            'The Print & Play log, sheet L1, has the columns shown here. Before you launch, write the model, the date and your prediction. Then fill in one row for each launch.',
            'Measure the distance to the spot where the plane first touches the floor, not where it slides to. Mark the spot with a small piece of tape, measure it, then pick the tape up.',
            'Write what each flight did in a word or two: glided, dived, stalled, turned left, rolled. These words help you trim later.',
            'Note the conditions too: indoors or outdoors, the paper and any trim you made. If you change something, start a new block of rows.',
            'The log on this page is empty on purpose. We will print a filled-in log only when it comes from a real session, with its date and trial number.',
          ],
          log: {
            title: 'Flight log · sheet L1',
            fields: ['Model', 'Date', 'Where might it land?'],
            columns: ['Launch', 'First setup', 'One change'],
            rows: 5,
            after: ['What will you change?', 'What did you notice?'],
            notes: [
              'Write your prediction before the first launch.',
              'Measure to the first touch, in centimetres.',
              'Change one thing only, then launch five more.',
              'Keep every launch, including the strange ones.',
            ],
          },
          tryIt: {
            steps: [
              'Print sheet L1, or draw the table on paper.',
              'Fill in the model, the date and your prediction.',
              'Log five launches.',
            ],
          },
          grownUps: [
            'Keep every attempt, including the failures. Leaving out bad flights makes a design look better than it is.',
            'A log is useful to someone else only with its context: the design and its revision, the paper, the trim, the launch and the place.',
          ],
        },
        es: {
          title: 'Cómo llevar un diario de vuelo',
          lead: 'Un diario de vuelo es una tabla: una fila por lanzamiento. Convierte vuelos en resultados.',
          body: [
            'El diario de Print & Play, la hoja L1, tiene las columnas que ves aquí. Antes de lanzar, escribe el modelo, la fecha y tu predicción. Después rellena una fila por lanzamiento.',
            'Mide la distancia hasta donde el avión toca el suelo por primera vez, no hasta donde se desliza. Marca el punto con un trocito de cinta, mide y luego quita la cinta.',
            'Describe cada vuelo en una o dos palabras: planeó, picó, entró en pérdida, giró a la izquierda, se volcó. Te ayudarán a ajustar.',
            'Anota también las condiciones: dentro o fuera, el papel y cualquier ajuste que hiciste. Si cambias algo, empieza un nuevo bloque de filas.',
            'El diario de esta página está vacío a propósito. Solo imprimiremos uno relleno cuando venga de una sesión real, con su fecha y número de prueba.',
          ],
          log: {
            title: 'Diario de vuelo · hoja L1',
            fields: ['Modelo', 'Fecha', '¿Dónde podría aterrizar?'],
            columns: ['Lanzamiento', 'Primera configuración', 'Un cambio'],
            rows: 5,
            after: ['¿Qué vas a cambiar?', '¿Qué observaste?'],
            notes: [
              'Escribe tu predicción antes del primer lanzamiento.',
              'Mide hasta el primer toque, en centímetros.',
              'Cambia solo una cosa y lanza cinco más.',
              'Guarda todos los lanzamientos, también los raros.',
            ],
          },
          tryIt: {
            steps: [
              'Imprime la hoja L1 o dibuja la tabla en papel.',
              'Rellena el modelo, la fecha y tu predicción.',
              'Anota cinco lanzamientos.',
            ],
          },
          grownUps: [
            'Guarda todos los intentos, también los fallidos. Omitir los malos vuelos hace que un diseño parezca mejor de lo que es.',
            'Un diario solo sirve a otra persona con su contexto: el diseño y su revisión, el papel, el ajuste, el lanzamiento y el lugar.',
          ],
        },
        ru: {
          title: 'Как вести дневник полётов',
          lead: 'Дневник полётов — таблица, по строке на запуск. Он превращает полёты в результаты.',
          body: [
            'В дневнике Print & Play, лист L1, есть колонки, показанные здесь. Перед запуском запишите модель, дату и прогноз. Затем заполняйте по строке на каждый запуск.',
            'Измеряйте расстояние до места, где самолётик впервые коснулся пола, а не куда он доскользил. Отметьте место кусочком скотча, измерьте, потом снимите скотч.',
            'Опишите каждый полёт парой слов: планировал, пикировал, сорвался, ушёл влево, завалился. Эти слова потом помогут настроить модель.',
            'Запишите и условия: в помещении или на улице, бумагу и любую настройку. Если что-то меняете, начните новый блок строк.',
            'Дневник на этой странице пуст намеренно. Заполненный мы напечатаем, только если он из настоящего опыта, с датой и номером испытания.',
          ],
          log: {
            title: 'Дневник полётов · лист L1',
            fields: ['Модель', 'Дата', 'Куда может сесть модель?'],
            columns: ['Запуск', 'Исходная настройка', 'Одно изменение'],
            rows: 5,
            after: ['Что вы измените?', 'Что вы заметили?'],
            notes: [
              'Запишите прогноз до первого запуска.',
              'Измеряйте до первого касания, в сантиметрах.',
              'Измените только одно и запустите ещё пять.',
              'Записывайте каждый запуск, даже странный.',
            ],
          },
          tryIt: {
            steps: [
              'Распечатайте лист L1 или нарисуйте таблицу.',
              'Впишите модель, дату и прогноз.',
              'Запишите пять запусков.',
            ],
          },
          grownUps: [
            'Сохраняйте все попытки, включая неудачные. Если выбросить плохие полёты, модель покажется лучше, чем есть.',
            'Дневник полезен другим только с контекстом: модель и её версия, бумага, настройка, запуск и место.',
          ],
        },
      },
    },
    {
      id: 'clip',
      kind: 'experiment',
      figure: null,
      text: localizedCopy["chapter.sections.clip.text"],
    },
    {
      id: 'angle',
      kind: 'experiment',
      figure: null,
      text: localizedCopy["chapter.sections.angle.text"],
    },
    {
      id: 'dihedral',
      kind: 'experiment',
      figure: null,
      text: localizedCopy["chapter.sections.dihedral.text"],
    },
    {
      id: 'wing-area',
      kind: 'experiment',
      figure: null,
      text: localizedCopy["chapter.sections.wing-area.text"],
    },
    {
      id: 'paper',
      kind: 'experiment',
      figure: null,
      text: localizedCopy["chapter.sections.paper.text"],
    },
    {
      id: 'ring',
      kind: 'experiment',
      figure: null,
      text: localizedCopy["chapter.sections.ring.text"],
    },
    {
      id: 'height',
      kind: 'experiment',
      figure: null,
      text: localizedCopy["chapter.sections.height.text"],
    },
    {
      id: 'stopwatch',
      kind: 'experiment',
      figure: null,
      text: localizedCopy["chapter.sections.stopwatch.text"],
    },
    {
      id: 'tunnel',
      kind: 'experiment',
      figure: null,
      text: localizedCopy["chapter.sections.tunnel.text"],
    },
    {
      id: 'results',
      kind: 'method',
      figure: 'results',
      text: localizedCopy["chapter.sections.results.text"],
    },
  ],
  references: [
    { id: 'nihon-2017', label: 'Tokuhiro, Kawashima and Ohtake, “Measurement of aerodynamic characteristic of a model paper airplane” (in Japanese), Nihon University College of Science and Technology, proceedings of the 2017 academic lecture meeting, K3-57', url: 'https://www.cst.nihon-u.ac.jp/research/gakujutu/61/pdf/K3-57.pdf', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-time', label: 'Guinness World Records, “Longest time flying a paper aircraft”', url: 'https://www.guinnessworldrecords.com/world-records/longest-time-flying-a-paper-aircraft', reuse: 'cite', checked: '2026-11-25' },
    { id: 'nasa-tufts', label: 'NASA Glenn Research Center, “Flow Visualization”, Beginner’s Guide to Aeronautics (K-12 archive)', url: 'https://www.grc.nasa.gov/www/k-12/airplane/tunvis.html', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'jpl-ring', label: 'NASA Jet Propulsion Laboratory Education, “Make a Paper Glider”', url: 'https://www.jpl.nasa.gov/edu/resources/project/make-a-paper-glider/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
  ],
}

export default chapter
