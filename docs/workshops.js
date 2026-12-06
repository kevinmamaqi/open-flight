// Four ready-to-run workshops for teachers, librarians, museum educators and club leaders.
// Each has a printable guide (host sheet, team log, talk and follow-up) at /teachers/<slug>/.
// Timings, group sizes and preparation are planning figures: no session has been observed yet.
import { plateById } from './book/catalog.js?v=428ef7cb414b'
import { specimenPath } from './model-appearance.js?v=428ef7cb414b'
import { singlePath } from './print-and-play.js?v=428ef7cb414b'
import { escapeHtml as e, publicPath, siteLabels } from './site-navigation.js?v=428ef7cb414b'
import { creditLine } from './design-license.js?v=428ef7cb414b'

const w = (en, es, ru) => ({ en, es, ru })
const link = (href, label, cls = '') => `<a href="${e(href)}"${cls ? ' class="' + cls + '"' : ''}>${e(label)}</a>`

export const workshopWords = {
  guide: w('Workshop guide', 'Guía del taller', 'Сценарий занятия'),
  print: w('Print this guide', 'Imprimir esta guía', 'Распечатать сценарий'),
  printHint: w('It prints as a host sheet, a team log on its own page (copy one per team) and a talk and follow-up page.', 'Se imprime como hoja para quien dirige, registro del equipo en su propia página (una copia por equipo) y una página de conversación y repaso.', 'Печатается как лист ведущего, журнал команды на отдельной странице (по копии на команду) и страница для обсуждения и повторения.'),
  build: w('Build sheet', 'Plantilla', 'Шаблон'),
  steps: w('Illustrated steps', 'Pasos ilustrados', 'Пошаговая инструкция'),
  ages: w('Ages', 'Edad', 'Возраст'),
  time: w('Time', 'Duración', 'Время'),
  group: w('Group', 'Grupo', 'Группа'),
  room: w('Space', 'Espacio', 'Место'),
  printNeed: w('Printing', 'Impresión', 'Печать'),
  prep: w('First-time prep', 'Preparación la primera vez', 'Подготовка в первый раз'),
  plan: w('Planning figures, not yet timed in a class.', 'Cifras de planificación, aún sin cronometrar en un aula.', 'Ориентировочные цифры: в классе ещё не проверялись.'),
  host: w('Host sheet', 'Hoja para quien dirige', 'Лист ведущего'),
  before: w('Before the day', 'Antes del día', 'Заранее'),
  need: w('You need', 'Necesitas', 'Понадобится'),
  run: w('The session, minute by minute', 'La sesión, minuto a minuto', 'Занятие по минутам'),
  minutes: w('Minutes', 'Minutos', 'Минуты'),
  happens: w('What happens', 'Qué ocurre', 'Что происходит'),
  moment: w('The moment everyone watches', 'El momento que todos miran', 'Момент, за которым следят все'),
  ask: w('Three questions to ask, again and again', 'Tres preguntas para repetir una y otra vez', 'Три вопроса, которые стоит повторять'),
  log: w('Team log', 'Registro del equipo', 'Журнал команды'),
  team: w('Team', 'Equipo', 'Команда'),
  ourQuestion: w('Our question', 'Nuestra pregunta', 'Наш вопрос'),
  predict: w('We predict (circle one)', 'Predecimos (rodead una)', 'Наш прогноз (обведите)'),
  keep: w('We keep the same (tick each one)', 'Mantenemos igual (marcad cada una)', 'Оставляем одинаковым (отметьте)'),
  unclear: w('Write ? for an unclear try. Keep every try, even the odd ones.', 'Escribid ? si un intento no está claro. Guardad todos los intentos, también los raros.', 'Пишите ?, если попытка неясна. Записывайте все попытки, даже странные.'),
  claim: w('What we found', 'Lo que descubrimos', 'Что мы выяснили'),
  claimLines: [
    w('We think …', 'Creemos que …', 'Мы думаем, что …'),
    w('Because these tries show …', 'Porque estos intentos muestran …', 'Потому что эти попытки показывают …'),
    w('One try that does not fit: …', 'Un intento que no encaja: …', 'Попытка, которая не вписывается: …'),
  ],
  draw: w('Draw what you saw: the path, the turns or where it landed.', 'Dibujad lo que visteis: el recorrido, las vueltas o dónde cayó.', 'Нарисуйте, что вы видели: путь, обороты или место посадки.'),
  talk: w('Talk and follow-up', 'Conversación y repaso', 'Обсуждение и повторение'),
  sample: w('What a strong answer can sound like', 'Cómo puede sonar una buena respuesta', 'Как может звучать сильный ответ'),
  sampleNote: w('An invented example to show the shape of an answer. It is not an Open Flight result: your class may find something else.',
    'Ejemplo inventado para mostrar la forma de una respuesta. No es un resultado de Open Flight: tu clase puede encontrar otra cosa.',
    'Придуманный пример, показывающий форму ответа. Это не результат Open Flight: у вашего класса может получиться иначе.'),
  exit: w('Exit ticket (cut into strips)', 'Tarjeta de salida (recortad en tiras)', 'Карточка на выходе (разрежьте на полоски)'),
  exitLines: [
    w('One thing we kept the same:', 'Una cosa que mantuvimos igual:', 'Что мы оставили одинаковым:'),
    w('One thing we watched or counted:', 'Una cosa que observamos o contamos:', 'Что мы наблюдали или считали:'),
    w('Next time I would try:', 'La próxima vez probaría:', 'В следующий раз я бы попробовал(а):'),
  ],
  later: w('Three to seven days later (two minutes)', 'De tres a siete días después (dos minutos)', 'Через три–семь дней (две минуты)'),
  laterNote: w('Read it aloud without the sheet. Can the class repair the test? Recalling an idea after a gap helps it last.',
    'Leedlo en voz alta sin la ficha. ¿Sabe la clase arreglar la prueba? Recordar una idea pasado un tiempo ayuda a fijarla.',
    'Прочитайте вслух без листа. Сможет ли класс исправить опыт? Вспомнить идею через несколько дней — значит лучше её запомнить.'),
  adapt: w('Adapt it', 'Adáptalo', 'Как адаптировать'),
  further: w('Go further', 'Para ir más allá', 'Что дальше'),
  credit: w('Credit when you share or adapt', 'Créditos al compartir o adaptar', 'Указание авторства'),
  creditText: w('Free to print and run at a school, club, library, museum or free event. Charging for the workshop? Write to us first.',
    'Puedes imprimirlo y usarlo gratis en una escuela, club, biblioteca, museo o actividad gratuita. ¿Vas a cobrar por el taller? Escríbenos antes.',
    'Можно бесплатно печатать и проводить в школе, кружке, библиотеке, музее или на бесплатном мероприятии. Если занятие платное, сначала напишите нам.'),
  feedback: w('Ran it? Tell us the first step where someone needed help', 'Lo habéis hecho? Cuéntanos el primer paso en el que alguien necesitó ayuda', 'Провели занятие? Напишите, на каком шаге впервые понадобилась помощь'),
  back: w('All workshops', 'Todos los talleres', 'Все занятия'),
}

// The three questions an adult can ask without looking down (EEF primary science: explain thinking, work scientifically).
export const hostQuestions = [
  w('What did you notice?', '¿Qué habéis notado?', 'Что вы заметили?'),
  w('What will you keep the same?', '¿Qué vais a mantener igual?', 'Что вы оставите одинаковым?'),
  w('Which try makes you think that?', '¿Qué intento os hace pensarlo?', 'Какая попытка заставляет так думать?'),
]

const common = {
  adaptYoung: w('Ages 5–7: an adult does the cutting and fiddly folds; the child points to predict, calls what happened and places the markers.',
    'De 5 a 7 años: un adulto recorta y hace los pliegues difíciles; el niño señala su predicción, dice lo que ha pasado y coloca las marcas.',
    '5–7 лет: взрослый вырезает и делает сложные сгибы; ребёнок показывает прогноз пальцем, говорит, что произошло, и раскладывает метки.'),
  adaptOlder: w('Ages 11–14: run ten tries per setting, draw a dot plot of every try and discuss the spread, not just the best.',
    'De 11 a 14 años: haced diez intentos por ajuste, dibujad un diagrama de puntos con todos y comentad la dispersión, no solo el mejor.',
    '11–14 лет: по десять попыток на вариант, точечная диаграмма всех попыток и обсуждение разброса, а не только лучшего результата.'),
  adaptAccess: w('Every child can own a decision: choose the change, judge the try, or keep the record. Pre-cut parts and seated roles keep everyone in the experiment.',
    'Cada niño puede tener una decisión propia: elegir el cambio, juzgar el intento o llevar el registro. Las piezas ya recortadas y los puestos sentados mantienen a todos dentro del experimento.',
    'У каждого ребёнка может быть своё решение: выбрать изменение, оценить попытку или вести запись. Заранее вырезанные детали и роли сидя позволяют участвовать всем.'),
  adaptLanguage: w('New to the language? Predict by pointing and record with tally marks or drawings. The guide prints in English, Spanish and Russian.',
    '¿Aún aprendiendo el idioma? Se puede predecir señalando y anotar con palotes o dibujos. La guía se imprime en inglés, español y ruso.',
    'Ещё осваиваете язык? Прогноз можно показать пальцем, а результаты записывать чёрточками или рисунками. Сценарий есть на английском, испанском и русском.'),
}

export const workshops = [
  {
    slug: 'spin-detectives', plate: 'F2',
    name: w('Spin Detectives', 'Detectives del giro', 'Детективы вращения'),
    model: w('Maple Spinner', 'Semilla giratoria', 'Кленовая крылатка'),
    question: w('Does moving the clip change how many full turns a falling paper seed makes?', '¿Cambia el número de vueltas completas de una semilla de papel si mueves el clip?', 'Меняется ли число полных оборотов бумажной крылатки, если передвинуть скрепку?'),
    choose: w('45 min in a classroom', '45 min en el aula', '45 минут в классе'),
    title: w('Maple seed spinner lesson plan: a 45-minute fair test for ages 8–12', 'Semilla de arce de papel: plan de clase de 45 minutos con prueba justa, de 8 a 12 años', 'Кленовая крылатка: план урока на 45 минут с честным опытом, 8–12 лет'),
    description: w('A ready-to-run science workshop: cut a paper maple seed, move one clip and count full turns. Host sheet, timed plan, team log and follow-up card. Free A4 and US Letter.',
      'Un taller de ciencia listo para usar: recorta una semilla de arce de papel, mueve un clip y cuenta las vueltas. Hoja para el docente, plan cronometrado, registro y tarjeta de repaso. Gratis en A4 y Carta.',
      'Готовое занятие: вырежьте бумажную крылатку, передвиньте скрепку и считайте полные обороты. Лист ведущего, план по минутам, журнал команды и карточка для повторения. Бесплатно, A4 и US Letter.'),
    facts: {
      ages: w('8–12 (5–7 with an adult cutting)', '8–12 (5–7 si un adulto recorta)', '8–12 (5–7, если вырезает взрослый)'),
      time: w('45 min', '45 min', '45 мин'),
      group: w('Up to 24, in trios', 'Hasta 24, en tríos', 'До 24, тройками'),
      room: w('Classroom with two clear drop spots', 'Aula con dos puntos de caída despejados', 'Класс с двумя свободными местами для сброса'),
      print: w('One two-page packet per trio', 'Una ficha de dos páginas por trío', 'Один комплект из двух страниц на тройку'),
      prep: w('About 15 min: print, measure, cut and drop one yourself', 'Unos 15 min: imprimir, medir, recortar y probar una', 'Около 15 мин: распечатать, измерить, вырезать и сбросить одну самим'),
    },
    need: [
      w('Packets, printed single-sided at 100%', 'Fichas impresas a una cara al 100 %', 'Комплекты, напечатанные с одной стороны в масштабе 100%'),
      w('One small metal paper clip per team, plus two spares', 'Un clip metálico pequeño por equipo y dos de repuesto', 'По маленькой металлической скрепке на команду и две запасные'),
      w('Scissors and a pencil per team', 'Tijeras y un lápiz por equipo', 'Ножницы и карандаш на команду'),
      w('Masking tape to mark the drop height on a wall or door frame', 'Cinta de pintor para marcar la altura de caída en una pared o marco', 'Малярный скотч, чтобы отметить высоту сброса на стене или косяке'),
      w('A ready-made spinner for the opening', 'Una semilla ya montada para empezar', 'Готовая крылатка для начала'),
    ],
    before: [
      w('Print one packet and measure the 50 mm line. If it is off, fix the printer scale before copying.', 'Imprime una ficha y mide la línea de 50 mm. Si no coincide, corrige la escala antes de copiar.', 'Распечатайте один комплект и измерьте линию 50 мм. Если не совпадает, исправьте масштаб до тиража.'),
      w('Cut a wing, fit the clip at A and drop it from at least 1.5 m. Then try B. You will know what a full turn looks like.', 'Recorta un ala, pon el clip en A y suéltala desde al menos 1,5 m. Luego prueba B. Así sabrás cómo es una vuelta completa.', 'Вырежьте крыло, наденьте скрепку на A и отпустите с высоты не меньше 1,5 м. Затем попробуйте B. Так вы увидите, что такое полный оборот.'),
      w('Mark one drop height with tape at each drop spot. Only someone standing on the floor releases, never from a chair.', 'Marca con cinta una altura de caída en cada punto. Suelta siempre alguien de pie en el suelo, nunca subido a una silla.', 'Отметьте высоту скотчем у каждого места сброса. Отпускает тот, кто стоит на полу, а не на стуле.'),
      w('Pre-cut a few wings for anyone who needs them.', 'Ten algunas alas ya recortadas para quien las necesite.', 'Вырежьте заранее несколько крыльев для тех, кому это нужно.'),
    ],
    run: [
      ['0–4', w('Drop the ready-made spinner without a word. Children trace its path in the air with a finger. Ask: what did you notice?', 'Suelta la semilla ya montada sin decir nada. Los niños trazan su camino en el aire con el dedo. Pregunta: ¿qué habéis notado?', 'Молча отпустите готовую крылатку. Дети пальцем повторяют её путь в воздухе. Спросите: что вы заметили?')],
      ['4–8', w('Show clip positions A and B. Agree together what counts as one full turn, zero and unclear. Each team circles a prediction.', 'Enseña las posiciones A y B del clip. Acordad qué cuenta como una vuelta completa, como cero y como dudoso. Cada equipo rodea su predicción.', 'Покажите положения скрепки A и B. Договоритесь, что считать полным оборотом, нулём и неясной попыткой. Каждая команда обводит прогноз.')],
      ['8–15', w('Trios cut one wing, curl the dotted edge slightly and fit the clip at A. Pre-cut wings for anyone who needs one.', 'Los tríos recortan un ala, curvan un poco el borde de puntos y ponen el clip en A. Hay alas ya recortadas para quien las necesite.', 'Тройки вырезают крыло, слегка изгибают край с точками и надевают скрепку на A. Для тех, кому нужно, есть готовые крылья.')],
      ['15–29', w('Five drops at A, then five at B. Same wing, curl, height and releaser. One drops, one counts, one records, then swap.', 'Cinco caídas en A y cinco en B. Misma ala, curvatura, altura y persona que suelta. Una suelta, otra cuenta, otra anota; luego rotan.', 'Пять сбросов с A, затем пять с B. То же крыло, изгиб, высота и тот же, кто отпускает. Один отпускает, другой считает, третий записывает, потом меняются.')],
      ['29–35', w('Compare the two rows. Which setting usually gave more turns? Could the unclear tries change the answer?', 'Comparad las dos filas. ¿Con qué ajuste hubo más vueltas casi siempre? ¿Podrían los intentos dudosos cambiar la respuesta?', 'Сравните две строки. При каком положении оборотов обычно больше? Могут ли неясные попытки изменить ответ?')],
      ['35–42', w('Two teams with different results share. Everyone else asks: which try makes you think that?', 'Comparten dos equipos con resultados distintos. El resto pregunta: ¿qué intento os hace pensarlo?', 'Рассказывают две команды с разными результатами. Остальные спрашивают: какая попытка заставляет так думать?')],
      ['42–45', w('Exit ticket. Collect the clips.', 'Tarjeta de salida. Recoge los clips.', 'Карточки на выходе. Соберите скрепки.')],
    ],
    moment: w('The instant the falling wing completes its first full turn. Children can show a turn with a finger, predict it, spot it and argue about whether it happened.',
      'El instante en que el ala completa su primera vuelta. Los niños pueden mostrar una vuelta con el dedo, predecirla, verla y discutir si ha ocurrido.',
      'Миг, когда падающее крыло делает первый полный оборот. Его можно показать пальцем, предсказать, заметить и спорить, был ли он.'),
    capacity: w('Short of tall helpers? Run class drops: one adult drops one wing ten times while every team counts. Comparing eight teams’ counts of the same drops is a lesson in itself.',
      '¿Faltan adultos altos? Haced caídas de clase: un adulto suelta una sola ala diez veces y todos los equipos cuentan. Comparar lo que cuentan ocho equipos en las mismas caídas ya es una lección.',
      'Не хватает высоких помощников? Проведите общие сбросы: один взрослый десять раз отпускает одно крыло, а все команды считают. Сравнить подсчёты восьми команд для одних и тех же сбросов — уже отдельный урок.'),
    settings: [w('A · clip at A', 'A · clip en A', 'A · скрепка на A'), w('B · clip at B', 'B · clip en B', 'B · скрепка на B')],
    cell: w('full turns', 'vueltas', 'обороты'),
    predictions: [w('More turns at A', 'Más vueltas en A', 'Больше на A'), w('More turns at B', 'Más vueltas en B', 'Больше на B'), w('About the same', 'Más o menos igual', 'Примерно одинаково')],
    keep: [w('the same wing', 'la misma ala', 'то же крыло'), w('the same curl', 'la misma curvatura', 'тот же изгиб'), w('the same drop height', 'la misma altura', 'та же высота'), w('the same releaser', 'la misma persona suelta', 'тот же, кто отпускает')],
    sample: w('“At B we usually counted more turns. Two drops at A matched B, and one hit the table, so we marked it ?. We think the clip position matters, and we would do five more drops to be sure.”',
      '«En B solemos contar más vueltas. Dos caídas en A igualaron a B y una chocó con la mesa, así que la marcamos con ?. Creemos que la posición del clip importa y haríamos cinco caídas más para estar seguros.»',
      '«На B мы обычно насчитывали больше оборотов. Два сброса на A совпали с B, а один задел стол, поэтому мы поставили ?. Мы думаем, что положение скрепки важно, и сделали бы ещё пять сбросов, чтобы убедиться.»'),
    later: w('Leo moved the clip and also dropped the wing from higher up. It spun more. Can he say the clip did it? What should he try next?',
      'Leo movió el clip y además soltó el ala desde más alto. Giró más. ¿Puede decir que fue el clip? ¿Qué debería probar ahora?',
      'Лёва передвинул скрепку и заодно отпустил крыло выше. Оно сделало больше оборотов. Можно ли сказать, что дело в скрепке? Что ему попробовать?'),
    adapt: [w('One tall adult only? Use class drops (see above).', '¿Solo un adulto alto? Haced caídas de clase (ver arriba).', 'Только один высокий взрослый? Проведите общие сбросы (см. выше).')],
    further: [
      w('Drop a real maple or sycamore seed next to the paper one. What is the same?', 'Soltad una semilla de arce de verdad junto a la de papel. ¿Qué tienen en común?', 'Отпустите настоящую крылатку клёна рядом с бумажной. Что общего?'),
      w('Change the drop height instead, keeping the clip fixed.', 'Cambiad la altura y dejad el clip fijo.', 'Измените высоту, а скрепку оставьте на месте.'),
    ],
  },
  {
    slug: 'comet-lane', plate: 'A4',
    name: w('Comet Lane', 'Pista del cometa', 'Дорожка кометы'),
    model: w('Delta Comet', 'Cometa delta', 'Дельта-комета'),
    question: w('Does bending up the back edges by 2 mm move where a paper dart lands?', '¿Cambia dónde aterriza un avión de papel si levantas 2 mm los bordes traseros?', 'Изменится ли место посадки бумажного самолёта, если подогнуть задние кромки на 2 мм?'),
    choose: w('45 min with a hall or corridor', '45 min con pasillo o gimnasio', '45 минут с коридором или залом'),
    title: w('Paper airplane fair test lesson plan: a 45-minute Delta Comet workshop', 'Plan de clase con aviones de papel: prueba justa de 45 minutos con el Cometa delta', 'План урока с бумажным самолётом: честный опыт на 45 минут с «Дельта-кометой»'),
    description: w('Fold a classic delta dart, change one small thing and mark where it lands. Timed plan, team log, sample answer and Kitty Hawk finale. Free A4 and US Letter.',
      'Pliega un avión delta clásico, cambia un detalle y marca dónde aterriza. Plan cronometrado, registro, respuesta de ejemplo y final Kitty Hawk. Gratis en A4 y Carta.',
      'Сложите классический дельта-самолёт, измените одну мелочь и отметьте место посадки. План по минутам, журнал, пример ответа и финал «Китти-Хок». Бесплатно, A4 и US Letter.'),
    facts: {
      ages: w('8–12', '8–12', '8–12'),
      time: w('45 min', '45 min', '45 мин'),
      group: w('Up to 24, in pairs, three lanes', 'Hasta 24, por parejas, tres pistas', 'До 24, парами, три дорожки'),
      room: w('Hall, gym or corridor with a clear lane', 'Gimnasio, sala o pasillo con una pista despejada', 'Зал, спортзал или коридор со свободной дорожкой'),
      print: w('One two-page packet per pair', 'Una ficha de dos páginas por pareja', 'Один комплект из двух страниц на пару'),
      prep: w('About 20 min: print, measure, fold and fly one yourself', 'Unos 20 min: imprimir, medir, plegar y lanzar uno', 'Около 20 мин: распечатать, измерить, сложить и запустить один самим'),
    },
    need: [
      w('Packets, printed single-sided at 100%', 'Fichas impresas a una cara al 100 %', 'Комплекты, напечатанные с одной стороны в масштабе 100%'),
      w('Scissors and a pencil per pair', 'Tijeras y un lápiz por pareja', 'Ножницы и карандаш на пару'),
      w('Masking tape for three launch lines', 'Cinta de pintor para tres líneas de lanzamiento', 'Малярный скотч для трёх линий запуска'),
      w('Ten small paper slips per pair, numbered A1–A5 and B1–B5', 'Diez papelitos por pareja, numerados A1–A5 y B1–B5', 'По десять бумажек на пару с номерами A1–A5 и B1–B5'),
      w('A ready-made Delta Comet for the opening', 'Un Cometa delta ya plegado para empezar', 'Готовая «Дельта-комета» для начала'),
    ],
    before: [
      w('Print one packet and measure the 50 mm line before copying.', 'Imprime una ficha y mide la línea de 50 mm antes de copiar.', 'Распечатайте один комплект и измерьте линию 50 мм до тиража.'),
      w('Fold one dart and fly five gentle, level throws. Then bend up 15 mm of each back edge near the body by about 2 mm and fly five more.', 'Pliega un avión y haz cinco lanzamientos suaves y horizontales. Luego levanta unos 2 mm un tramo de 15 mm de cada borde trasero junto al fuselaje y lanza cinco más.', 'Сложите самолёт и сделайте пять мягких горизонтальных запусков. Затем подогните вверх примерно на 2 мм участок 15 мм каждой задней кромки у корпуса и запустите ещё пять раз.'),
      w('Tape three launch lines. Keep the landing area clear of bags and chairs, and everyone behind the line.', 'Pega tres líneas de lanzamiento. Despeja la zona de aterrizaje de mochilas y sillas, y que todos estén detrás de la línea.', 'Наклейте три линии запуска. Уберите из зоны посадки рюкзаки и стулья; все стоят за линией.'),
    ],
    run: [
      ['0–4', w('Hold up the ready-made dart. Everyone points to where it will first touch the floor. Throw it. Who was close?', 'Muestra el avión ya plegado. Todos señalan dónde tocará el suelo por primera vez. Lánzalo. ¿Quién se acercó?', 'Покажите готовый самолёт. Все показывают, где он впервые коснётся пола. Запустите. Кто угадал?')],
      ['4–18', w('Pairs cut the border and fold one dart together, following the steps. Help at the step most pairs reach first.', 'Las parejas recortan el borde y pliegan un avión juntos siguiendo los pasos. Ayuda en el paso al que llegan primero la mayoría.', 'Пары обрезают край и вместе складывают самолёт по шагам. Помогите на шаге, до которого большинство дойдёт первым.')],
      ['18–21', w('Agree the rules: same line, same launcher, a gentle, level push. A is flat edges, B is edges bent up. Each pair predicts.', 'Acordad las reglas: misma línea, misma persona, impulso suave y horizontal. A son bordes planos, B bordes levantados. Cada pareja predice.', 'Договоритесь о правилах: та же линия, тот же запускающий, мягкий горизонтальный толчок. A — ровные кромки, B — подогнутые. Каждая пара делает прогноз.')],
      ['21–34', w('Alternate A and B until each has five flights. The partner drops a numbered slip where the dart first touched the floor. Slips and wall hits count too.', 'Alternad A y B hasta hacer cinco vuelos de cada uno. La pareja deja un papelito numerado donde el avión tocó el suelo por primera vez. Los resbalones y choques también cuentan.', 'Чередуйте A и B, пока у каждого не будет пяти полётов. Напарник кладёт бумажку с номером туда, где самолёт впервые коснулся пола. Срывы и удары о стену тоже записываются.')],
      ['34–40', w('Stand behind the line and look at the slips. Do the B slips sit closer, farther, or among the A slips? Which slip is hardest to explain?', 'Desde detrás de la línea, mirad los papelitos. ¿Los B quedan más cerca, más lejos o mezclados con los A? ¿Cuál es el más difícil de explicar?', 'Встаньте за линию и посмотрите на бумажки. Где B: ближе, дальше или вперемешку с A? Какую бумажку труднее всего объяснить?')],
      ['40–45', w('Two pairs share. Exit ticket. Optional finale: the Kitty Hawk challenge.', 'Comparten dos parejas. Tarjeta de salida. Final opcional: el reto Kitty Hawk.', 'Рассказывают две пары. Карточки на выходе. По желанию финал: задание «Китти-Хок».')],
    ],
    moment: w('Turning round at the line to look at ten slips on the floor. The pattern, or the lack of one, is visible to everyone at once.',
      'Darse la vuelta en la línea y ver diez papelitos en el suelo. El patrón, o su ausencia, se ve de golpe.',
      'Обернуться у линии и увидеть на полу десять бумажек. Закономерность или её отсутствие видны всем сразу.'),
    capacity: w('Each lane serves about four pairs taking turns. With one lane, pairs can fly in rounds while the others fold.',
      'Cada pista sirve para unas cuatro parejas por turnos. Con una sola pista, las parejas vuelan por rondas mientras las demás pliegan.',
      'Одна дорожка — примерно на четыре пары по очереди. Если дорожка одна, пары летают по кругу, пока другие складывают.'),
    settings: [w('A · flat edges', 'A · bordes planos', 'A · ровные кромки'), w('B · edges bent up', 'B · bordes levantados', 'B · подогнутые кромки')],
    cell: w('steps or cm from the line', 'pasos o cm desde la línea', 'шаги или см от линии'),
    predictions: [w('B lands farther', 'B llega más lejos', 'B дальше'), w('B lands closer', 'B se queda más cerca', 'B ближе'), w('No clear change', 'Sin cambio claro', 'Без явной разницы')],
    keep: [w('the same dart', 'el mismo avión', 'тот же самолёт'), w('the same launcher', 'la misma persona lanza', 'тот же запускающий'), w('the same line', 'la misma línea', 'та же линия'), w('a gentle, level push', 'impulso suave y horizontal', 'мягкий горизонтальный толчок')],
    sample: w('“Most B slips landed in a bunch behind most A slips. B3 slipped off the launch and went sideways, so we kept it but marked it. We think the bent edges changed the flight, but A2 and B4 landed side by side, so it is not every time.”',
      '«La mayoría de los papelitos B quedaron juntos por detrás de la mayoría de los A. B3 se escapó al lanzarlo y se fue de lado; lo guardamos, pero marcado. Creemos que los bordes levantados cambiaron el vuelo, aunque A2 y B4 cayeron juntos, así que no pasa siempre.»',
      '«Большинство бумажек B легли кучкой позади большинства A. B3 сорвался при запуске и ушёл вбок — мы его оставили, но пометили. Мы думаем, что подогнутые кромки изменили полёт, но A2 и B4 упали рядом, так что не каждый раз.»'),
    later: w('Maya bent the back edges and also threw harder. Her dart went farther. What should she change about her test?',
      'Maya levantó los bordes y además lanzó más fuerte. Su avión llegó más lejos. ¿Qué debería cambiar en su prueba?',
      'Маша подогнула кромки и заодно бросила сильнее. Самолёт улетел дальше. Что ей нужно изменить в опыте?'),
    adapt: [w('Short of floor space? Mark landings left, ahead or right instead of distance.', '¿Poco espacio? Marcad si cae a la izquierda, delante o a la derecha en vez de la distancia.', 'Мало места? Отмечайте «влево, прямо, вправо» вместо расстояния.')],
    further: [
      w('Kitty Hawk challenge: add up every pair’s best throw. How many paper pilots cover Orville Wright’s 37 m first flight of 17 December 1903?', 'Reto Kitty Hawk: sumad el mejor lanzamiento de cada pareja. ¿Cuántos pilotos de papel cubren los 37 m del primer vuelo de Orville Wright, el 17 de diciembre de 1903?', 'Задание «Китти-Хок»: сложите лучшие броски всех пар. Сколько бумажных пилотов покроют 37 м первого полёта Орвилла Райта 17 декабря 1903 года?'),
      w('Try the same test with a whole-sheet dart that needs no scissors.', 'Repetid la prueba con un avión de hoja entera, sin tijeras.', 'Повторите опыт с самолётом из целого листа, без ножниц.'),
    ],
  },
  {
    slug: 'ring-lane', plate: 'F1',
    name: w('Can a Ring Fly?', '¿Puede volar un anillo?', 'Может ли кольцо летать?'),
    model: w('Ring glider', 'Planeador de anillo', 'Кольцеплан'),
    question: w('Does a smaller paper ring glide farther?', '¿Llega más lejos un anillo de papel más pequeño?', 'Полетит ли бумажное кольцо дальше, если сделать его меньше?'),
    choose: w('30 min, no printer, drop-in', '30 min, sin impresora, de paso', '30 минут, без принтера, можно подходить'),
    title: w('Paper ring glider activity: a 30-minute workshop with no printer', 'Planeador de anillo de papel: taller de 30 minutos sin impresora', 'Кольцеплан из бумаги: занятие на 30 минут без принтера'),
    description: w('Turn one plain sheet into a ring that glides, then test whether a smaller ring flies farther. Drop-in friendly for libraries, clubs and families. Timed plan and team log.',
      'Convierte una hoja normal en un anillo que planea y comprueba si uno más pequeño llega más lejos. Ideal para bibliotecas, clubes y familias. Plan cronometrado y registro.',
      'Превратите обычный лист в кольцо, которое планирует, и проверьте, летит ли меньшее кольцо дальше. Подходит для библиотек, кружков и семей. План по минутам и журнал.'),
    facts: {
      ages: w('7–12, families together', '7–12, en familia', '7–12, вместе с семьёй'),
      time: w('30 min', '30 min', '30 мин'),
      group: w('8 per lane, in pairs', '8 por pista, por parejas', '8 человек на дорожку, парами'),
      room: w('A clear lane; families can join at any time', 'Una pista despejada; las familias pueden sumarse en cualquier momento', 'Свободная дорожка; семьи могут присоединиться в любой момент'),
      print: w('None: plain paper', 'Ninguna: papel normal', 'Не нужна: обычная бумага'),
      prep: w('About 10 min: fold and fly two rings yourself', 'Unos 10 min: plegar y lanzar dos anillos', 'Около 10 мин: сложить и запустить два кольца самим'),
    },
    need: [
      w('Two plain A4 or US Letter sheets per pair', 'Dos hojas normales A4 o Carta por pareja', 'Два чистых листа A4 или US Letter на пару'),
      w('A ruler and a pencil per pair', 'Una regla y un lápiz por pareja', 'Линейка и карандаш на пару'),
      w('Scrap paper squares to mark landings; tape is optional', 'Cuadraditos de papel para marcar los aterrizajes; cinta opcional', 'Квадратики бумаги для отметок посадки; скотч по желанию'),
      w('Three ready-made rings on the table for anyone arriving late', 'Tres anillos ya hechos en la mesa para quien llegue tarde', 'Три готовых кольца на столе для опоздавших'),
    ],
    before: [
      w('Fold two rings, one tucked in farther than the other. Measure each opening across in mm.', 'Pliega dos anillos, uno con los extremos más metidos que el otro. Mide cada abertura en mm.', 'Сложите два кольца, одно с концом, вставленным глубже. Измерьте поперёк каждое отверстие в мм.'),
      w('Find your launch spot and practise the swing: arm back, up, and let go gently beside your ear.', 'Busca el punto de lanzamiento y practica el gesto: brazo atrás, arriba y soltar suave junto a la oreja.', 'Выберите место запуска и отработайте движение: рука назад, вверх и мягко отпустить у уха.'),
      w('Leave the ready-made rings on the table so a family arriving halfway can fly first and fold second.', 'Deja los anillos hechos en la mesa: una familia que llegue a mitad puede volar primero y plegar después.', 'Оставьте готовые кольца на столе: пришедшая позже семья сначала запустит, а потом сложит своё.'),
    ],
    run: [
      ['0–3', w('Hold up a ring. “Will a loop of paper fly?” Everyone points where it will land. Toss it.', 'Muestra un anillo. «¿Volará un aro de papel?» Todos señalan dónde caerá. Lánzalo.', 'Покажите кольцо: «Полетит ли бумажная петля?» Все показывают, где оно упадёт. Запустите.')],
      ['3–10', w('Pairs fold: diagonal, two narrow folds along the long edge, then bend it into a ring. Measure across the opening.', 'Las parejas pliegan: diagonal, dos pliegues estrechos en el borde largo y luego lo curvan en anillo. Miden la abertura.', 'Пары складывают: по диагонали, два узких сгиба по длинному краю, затем сворачивают кольцо. Измеряют отверстие.')],
      ['10–16', w('Five level tosses from the same spot. Mark each first landing with a paper square.', 'Cinco lanzamientos horizontales desde el mismo sitio. Marcad cada primer aterrizaje con un cuadradito.', 'Пять горизонтальных бросков с одного места. Отмечайте место первого касания квадратиком.')],
      ['16–22', w('Tuck the ends in farther, measure again and repeat five tosses with new markers.', 'Meted más los extremos, medid otra vez y repetid cinco lanzamientos con nuevas marcas.', 'Вставьте конец глубже, снова измерьте и повторите пять бросков с новыми отметками.')],
      ['22–27', w('Compare the two sets of markers. Which ring usually went farther in this room?', 'Comparad los dos grupos de marcas. ¿Qué anillo llegó más lejos casi siempre en esta sala?', 'Сравните две группы отметок. Какое кольцо обычно летело дальше в этой комнате?')],
      ['27–30', w('Share. Take one ring home: try a third size there.', 'Compartid. Llevaos un anillo a casa y probad allí un tercer tamaño.', 'Расскажите о результатах. Возьмите кольцо домой и попробуйте третий размер.')],
    ],
    moment: w('The first toss: a ring that glides surprises nearly everyone who expects a paper plane.',
      'El primer lanzamiento: un anillo que planea sorprende a casi todos los que esperan un avión de papel.',
      'Первый запуск: планирующее кольцо удивляет почти всех, кто ждал бумажный самолёт.'),
    capacity: w('Drop-in: there is no shared start. Each pair runs its own two sets, so a new pair can begin whenever a launch spot is free.',
      'Formato abierto: no hay un inicio común. Cada pareja hace sus dos tandas, así que otra puede empezar en cuanto quede libre un punto de lanzamiento.',
      'Свободный формат: общего начала нет. Каждая пара проводит свои две серии, поэтому новая пара начинает, как только освободится место запуска.'),
    settings: [w('Ring 1 · opening ___ mm', 'Anillo 1 · abertura ___ mm', 'Кольцо 1 · отверстие ___ мм'), w('Ring 2 · opening ___ mm', 'Anillo 2 · abertura ___ mm', 'Кольцо 2 · отверстие ___ мм')],
    cell: w('steps from the spot', 'pasos desde el punto', 'шаги от места'),
    predictions: [w('Smaller ring farther', 'El pequeño, más lejos', 'Маленькое дальше'), w('Bigger ring farther', 'El grande, más lejos', 'Большое дальше'), w('About the same', 'Más o menos igual', 'Примерно одинаково')],
    keep: [w('the same sheet', 'la misma hoja', 'тот же лист'), w('the same spot', 'el mismo sitio', 'то же место'), w('the same thrower', 'la misma persona lanza', 'тот же бросающий'), w('a level toss', 'lanzamiento horizontal', 'горизонтальный бросок')],
    sample: w('“Our smaller ring was 85 mm across. Its markers were mostly beyond the bigger ring’s, but one dived early. Tucking the ends in also made the seam stiffer, so we are not sure which change did it.”',
      '«Nuestro anillo pequeño medía 85 mm. Sus marcas quedaron casi todas más allá de las del grande, pero una cayó en picado pronto. Al meter los extremos la unión también quedó más rígida, así que no sabemos qué cambio lo causó.»',
      '«Наше маленькое кольцо было 85 мм. Его отметки почти все легли дальше, чем у большого, но одно рано спикировало. Когда мы вставили конец глубже, стык стал жёстче, так что мы не уверены, какое изменение сработало.»'),
    later: w('Alex made a smaller ring from a new sheet of thicker paper. It flew farther. Which change made the difference? How could Alex find out?',
      'Álex hizo un anillo más pequeño con una hoja nueva de papel más grueso. Llegó más lejos. ¿Qué cambio fue? ¿Cómo podría averiguarlo?',
      'Саша сделал кольцо поменьше из нового, более плотного листа. Оно улетело дальше. Какое изменение сработало? Как это выяснить?'),
    adapt: [w('Families: the adult measures, the child throws and places the markers, then swap.', 'En familia: el adulto mide, el niño lanza y coloca las marcas; luego se cambian.', 'Семьи: взрослый измеряет, ребёнок бросает и кладёт отметки, потом меняются.')],
    further: [
      w('Make a third ring, even smaller. Is there a size that stops flying?', 'Haced un tercer anillo aún más pequeño. ¿Hay un tamaño que ya no vuela?', 'Сделайте третье кольцо, ещё меньше. Есть ли размер, при котором оно перестаёт летать?'),
      w('Read how NASA/JPL’s paper glider inspired this one.', 'Leed cómo el planeador de NASA/JPL inspiró este.', 'Прочитайте, как этот планёр связан с бумажным планёром NASA/JPL.'),
    ],
  },
  {
    slug: 'butterfly-turn', plate: 'B1',
    name: w('Can a Butterfly Turn?', '¿Puede girar una mariposa?', 'Может ли бабочка повернуть?'),
    model: w('Monarch', 'Monarca', 'Монарх'),
    question: w('Can raising one small back tab make a paper butterfly turn?', '¿Puede girar una mariposa de papel si levantas una pequeña pestaña trasera?', 'Повернёт ли бумажная бабочка, если поднять одну маленькую заднюю пластинку?'),
    choose: w('60 min, art and science', '60 min, arte y ciencia', '60 минут, искусство и наука'),
    title: w('Paper butterfly glider workshop: a 60-minute art and science lesson', 'Taller de mariposas de papel que planean: 60 minutos de arte y ciencia', 'Бумажная бабочка-планер: занятие на 60 минут об искусстве и науке'),
    description: w('Cut, fold and colour a monarch butterfly glider, then test whether raising one tab makes it turn. Host sheet, timed plan, landing map and follow-up. Free A4 and US Letter.',
      'Recorta, pliega y colorea una mariposa monarca planeadora y comprueba si gira al levantar una pestaña. Hoja para el docente, plan cronometrado, mapa de aterrizajes y repaso. Gratis en A4 y Carta.',
      'Вырежьте, сложите и раскрасьте бабочку-монарха и проверьте, повернёт ли она, если поднять одну пластинку. Лист ведущего, план по минутам, карта посадок и повторение. Бесплатно, A4 и US Letter.'),
    facts: {
      ages: w('9–12 (younger with an adult)', '9–12 (más pequeños con un adulto)', '9–12 (младше со взрослым)'),
      time: w('60 min', '60 min', '60 мин'),
      group: w('12, in pairs, two lanes', '12, por parejas, dos pistas', '12, парами, две дорожки'),
      room: w('Tables for building and two clear lanes', 'Mesas para montar y dos pistas despejadas', 'Столы для сборки и две свободные дорожки'),
      print: w('One packet per pair, on 120 g/m² paper', 'Una ficha por pareja, en papel de 120 g/m²', 'Один комплект на пару, на бумаге 120 г/м²'),
      prep: w('About 30 min: print on card-weight paper, build and glide one yourself', 'Unos 30 min: imprimir en papel grueso, montar y hacer planear una', 'Около 30 мин: напечатать на плотной бумаге, собрать и запустить одну самим'),
    },
    need: [
      w('Packets printed at 100% on 120 g/m² paper', 'Fichas impresas al 100 % en papel de 120 g/m²', 'Комплекты, напечатанные в масштабе 100% на бумаге 120 г/м²'),
      w('One 33 mm metal clip per pair, plus spares', 'Un clip metálico de 33 mm por pareja y de repuesto', 'По металлической скрепке 33 мм на пару и запасные'),
      w('Scissors, a ruler, an empty ballpoint for scoring and a glue stick per pair', 'Tijeras, regla, un bolígrafo sin tinta para marcar los pliegues y pegamento de barra por pareja', 'Ножницы, линейка, пустая шариковая ручка для продавливания сгибов и клей-карандаш на пару'),
      w('Ten small slips per pair, numbered 1–5 twice', 'Diez papelitos por pareja, numerados dos veces del 1 al 5', 'По десять бумажек на пару, дважды с номерами 1–5'),
      w('A finished butterfly for the opening', 'Una mariposa terminada para empezar', 'Готовая бабочка для начала'),
    ],
    before: [
      w('Print one packet on 120 g/m² paper and measure the 50 mm line.', 'Imprime una ficha en papel de 120 g/m² y mide la línea de 50 mm.', 'Распечатайте один комплект на бумаге 120 г/м² и измерьте линию 50 мм.'),
      w('Build one butterfly and glide it ten times: five with both back tabs flat, five with the left tab raised a little.', 'Monta una mariposa y hazla planear diez veces: cinco con las dos pestañas planas y cinco con la izquierda un poco levantada.', 'Соберите бабочку и запустите десять раз: пять с ровными задними пластинками и пять с чуть поднятой левой.'),
      w('Decide who makes the small tab cuts. An adult can do them for younger builders.', 'Decide quién hace los cortes pequeños de las pestañas. Un adulto puede hacerlos para los más pequeños.', 'Решите, кто делает маленькие надрезы пластинок. Для младших их может сделать взрослый.'),
    ],
    run: [
      ['0–5', w('Glide the finished butterfly. Everyone points where it will land.', 'Haz planear la mariposa terminada. Todos señalan dónde aterrizará.', 'Запустите готовую бабочку. Все показывают, где она приземлится.')],
      ['5–30', w('Pairs cut, score, fold and glue, then fit the clip at the marked nose. Colour while the glue sets.', 'Las parejas recortan, marcan, pliegan y pegan, y ponen el clip en la marca del morro. Colorean mientras seca el pegamento.', 'Пары вырезают, продавливают сгибы, складывают и клеят, затем надевают скрепку на отметку у носа. Пока сохнет клей, раскрашивают.')],
      ['30–34', w('Rules: same launch line, same direction, a gentle, level release. Both tabs flat first. Predict where the landings will go.', 'Reglas: misma línea, misma dirección, lanzamiento suave y horizontal. Primero las dos pestañas planas. Predecid dónde caerán.', 'Правила: та же линия, то же направление, мягкий горизонтальный запуск. Сначала обе пластинки ровные. Сделайте прогноз, куда будут посадки.')],
      ['34–50', w('Five flights with both tabs flat, then raise only the left back tab a little and fly five more. Mark each first landing with a numbered slip.', 'Cinco vuelos con las dos pestañas planas; luego levantad solo la pestaña trasera izquierda un poco y haced cinco más. Marcad cada aterrizaje con un papelito numerado.', 'Пять полётов с ровными пластинками, затем чуть поднимите только левую заднюю и сделайте ещё пять. Каждую посадку отметьте бумажкой с номером.')],
      ['50–56', w('From the line, look at the slips. Did the raised-tab landings shift to one side? Which landing is hardest to explain?', 'Desde la línea, mirad los papelitos. ¿Se desplazaron a un lado los aterrizajes con la pestaña levantada? ¿Cuál cuesta más explicar?', 'Посмотрите на бумажки от линии. Сместились ли посадки с поднятой пластинкой в сторону? Какую труднее всего объяснить?')],
      ['56–60', w('Share, exit ticket, and the butterflies go home.', 'Compartid, tarjeta de salida y las mariposas se van a casa.', 'Обсуждение, карточки на выходе, бабочки отправляются домой.')],
    ],
    moment: w('The first flight with the tab raised: does it curve? Everyone predicted, so everyone watches.',
      'El primer vuelo con la pestaña levantada: ¿se curva? Todos han predicho, así que todos miran.',
      'Первый полёт с поднятой пластинкой: свернёт ли? Все сделали прогноз, поэтому все смотрят.'),
    capacity: w('Two lanes let three pairs share each. The build takes the most time: start the flights on time even if a few pairs fly a classmate’s butterfly.',
      'Con dos pistas, tres parejas comparten cada una. El montaje es lo que más tiempo lleva: empezad los vuelos a su hora aunque alguna pareja use la mariposa de otra.',
      'На каждой из двух дорожек — по три пары. Дольше всего сборка: начинайте полёты вовремя, даже если кто-то запустит бабочку одноклассников.'),
    settings: [w('Both tabs flat', 'Pestañas planas', 'Пластинки ровные'), w('Left tab raised', 'Izquierda levantada', 'Левая поднята')],
    cell: w('L, ahead or R', 'izq., delante o der.', 'Л, прямо или П'),
    predictions: [w('Turns left', 'Gira a la izquierda', 'Влево'), w('Turns right', 'Gira a la derecha', 'Вправо'), w('No clear change', 'Sin cambio claro', 'Без явной разницы')],
    keep: [w('the same butterfly', 'la misma mariposa', 'та же бабочка'), w('the same clip', 'el mismo clip', 'та же скрепка'), w('the same line and direction', 'la misma línea y dirección', 'та же линия и направление'), w('a gentle, level release', 'lanzamiento suave y horizontal', 'мягкий горизонтальный запуск')],
    sample: w('“With both tabs flat our slips were spread across the middle. With the left tab up, four of five landed to one side. Flight 3 hit a chair, so we did not count where it stopped. We think the tab makes it turn, and we want to try the right tab next.”',
      '«Con las dos pestañas planas, los papelitos quedaron repartidos por el centro. Con la izquierda levantada, cuatro de cinco cayeron hacia un lado. El vuelo 3 chocó con una silla y no contamos dónde paró. Creemos que la pestaña la hace girar y queremos probar la derecha.»',
      '«С ровными пластинками бумажки легли по центру. С поднятой левой четыре из пяти упали в одну сторону. Полёт 3 задел стул, и место остановки мы не считали. Мы думаем, что пластинка поворачивает бабочку, и хотим попробовать правую.»'),
    later: w('Ana raised the left tab and also launched from a different spot. Her butterfly landed to the left. What would you ask her to keep the same?',
      'Ana levantó la pestaña izquierda y además lanzó desde otro sitio. Su mariposa cayó a la izquierda. ¿Qué le pedirías que mantuviera igual?',
      'Аня подняла левую пластинку и заодно запускала с другого места. Бабочка упала влево. Что ты попросишь её оставить одинаковым?'),
    adapt: [w('Short on time? Build in an art lesson, test in the next.', '¿Poco tiempo? Montad en clase de plástica y probad en la siguiente.', 'Мало времени? Соберите на уроке рисования, а проверьте на следующем.')],
    further: [
      w('Raise the right tab instead. Does the turn mirror?', 'Levantad la pestaña derecha. ¿El giro es el contrario?', 'Поднимите правую пластинку. Поворот станет зеркальным?'),
      w('Compare the paper monarch with photographs of the real one in the butterfly chapter.', 'Comparad la monarca de papel con las fotos de la real en el capítulo de mariposas.', 'Сравните бумажного монарха с фотографиями настоящего в главе о бабочках.'),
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
