// /use/: how people, groups and agents may use the fourteen designs, and how to credit them.
// The licence (CC BY-NC 4.0) and its scope come from design-license.js.
import { creditHtml, creditLine, designLicense, licenseScope } from './design-license.js?v=7724033ed62a'
import { escapeHtml as e, publicPath } from './site-navigation.js?v=7724033ed62a'
import orgCopy from './assets/copy/organizations.json?v=7724033ed62a' with { type: 'json' }

const w = (en, es, ru) => ({ en, es, ru })
const example = 'tupolev-tu144'
const recordExample = 'red-dart'

export const useWords = {
  title: w('Use our designs', 'Usa nuestros diseños', 'Используйте наши модели'),
  description: w(
    'The fourteen Open Flight paper models are free to print, share, adapt and translate for non-commercial use, with credit to Open Flight. Licence CC BY-NC 4.0.',
    'Los catorce modelos de papel de Open Flight se pueden imprimir, compartir, adaptar y traducir gratis para usos no comerciales, citando a Open Flight. Licencia CC BY-NC 4.0.',
    'Четырнадцать бумажных моделей Open Flight можно бесплатно печатать, распространять, изменять и переводить для некоммерческих целей с указанием Open Flight. Лицензия CC BY-NC 4.0.',
  ),
  canTitle: w('You can', 'Puedes', 'Можно'),
  can: [
    w('Print and copy the sheets for your home, school, club, library or a free event.', 'Imprimir y copiar las hojas para tu casa, tu escuela, un club, una biblioteca o un evento gratuito.', 'Печатать и копировать листы для дома, школы, кружка, библиотеки или бесплатного мероприятия.'),
    w('Adapt a design: change its colours, size or folds, and share your version.', 'Adaptar un diseño: cambiar sus colores, su tamaño o sus pliegues, y compartir tu versión.', 'Изменять модель — цвета, размер, сгибы — и делиться своим вариантом.'),
    w('Translate the sheets and steps into another language.', 'Traducir las hojas y los pasos a otro idioma.', 'Переводить листы и шаги сборки на другие языки.'),
    w('Use a design in a non-commercial lesson, video, website, exhibition or research project.', 'Usar un diseño en una clase, un vídeo, una web, una exposición o un proyecto de investigación no comerciales.', 'Использовать модель в некоммерческом уроке, видео, на сайте, в выставке или исследовании.'),
    w('Let your own AI agent explore, change and print a design for you (see below).', 'Pedir a tu propio agente de IA que explore, cambie e imprima un diseño por ti (más abajo).', 'Поручить своему ИИ-агенту изучить, изменить и распечатать модель (см. ниже).'),
  ],
  askTitle: w('Ask us first', 'Pregúntanos antes', 'Сначала спросите нас'),
  ask: [
    w('Selling printed sheets, kits or products made from the designs.', 'Vender hojas impresas, kits o productos hechos con los diseños.', 'Продажа распечатанных листов, наборов или изделий по нашим моделям.'),
    w('Using a design in a commercial book, magazine, course, app or advertisement.', 'Usar un diseño en un libro, una revista, un curso, una app o un anuncio comerciales.', 'Использование модели в коммерческой книге, журнале, курсе, приложении или рекламе.'),
    w('Workshops or events run for profit.', 'Talleres o eventos con ánimo de lucro.', 'Мастер-классы и мероприятия, которые проводятся ради прибыли.'),
  ],
  askNote: w('Not sure whether your use counts as commercial? Write to us and tell us what you have in mind.', '¿No sabes si tu uso es comercial? Escríbenos y cuéntanos qué quieres hacer.', 'Не уверены, коммерческое ли у вас использование? Напишите нам и расскажите, что задумали.'),
  write: w('Write to us', 'Escríbenos', 'Написать нам'),
  creditTitle: w('How to credit', 'Cómo citarnos', 'Как указать авторство'),
  creditIntro: w(
    'Every model page has a credit line to copy. It names the design, Open Flight, the original designer when there is one, a link and the licence.',
    'Cada página de modelo tiene un texto de atribución para copiar. Nombra el diseño, a Open Flight, al autor original cuando lo hay, un enlace y la licencia.',
    'На странице каждой модели есть готовая строка для копирования. В ней названы модель, Open Flight, автор оригинала, если он есть, ссылка и лицензия.',
  ),
  onPaper: w('On a printed sheet, poster or slide', 'En una hoja impresa, un cartel o una diapositiva', 'На листе, плакате или слайде'),
  online: w('On a website or in a post', 'En una web o una publicación', 'На сайте или в публикации'),
  video: w('In a video', 'En un vídeo', 'В видео'),
  videoText: w(
    'Show or say the model’s name and “by Open Flight, openflight.design”, and put the full credit line in the description.',
    'Muestra o di el nombre del modelo y «de Open Flight, openflight.design», y pon el texto de atribución completo en la descripción.',
    'Покажите или назовите модель и скажите «Open Flight, openflight.design», а полную строку поставьте в описание.',
  ),
  adapted: w('If you changed it', 'Si lo has cambiado', 'Если вы её изменили'),
  adaptedText: w(
    'Say what you changed: “Adapted from …”, then the credit line, then your changes. Do not suggest that Open Flight made or endorses your version.',
    'Indica qué has cambiado: «Adaptado de…», después el texto de atribución y luego tus cambios. No des a entender que Open Flight ha hecho o respalda tu versión.',
    'Укажите, что вы изменили: «Адаптация модели…», затем строку с авторством и ваши изменения. Не создавайте впечатления, что ваш вариант сделан или одобрен Open Flight.',
  ),
  adaptedExample: w(
    'Adapted from Delta Comet (A4) by Open Flight. openflight.design/airplanes/tupolev-tu144/ · CC BY-NC 4.0. Changes: longer wings, our own colours.',
    'Adaptado de «Cometa delta» (A4), de Open Flight. openflight.design/es/airplanes/tupolev-tu144/ · CC BY-NC 4.0. Cambios: alas más largas, colores propios.',
    'Адаптация модели «Дельта-комета» (A4), Open Flight. openflight.design/ru/airplanes/tupolev-tu144/ · CC BY-NC 4.0. Изменения: удлинённые крылья, свои цвета.',
  ),
  coversTitle: w('What the licence covers', 'Qué cubre la licencia', 'Что покрывает лицензия'),
  recordTitle: w('Designs based on someone else’s plane', 'Diseños basados en el avión de otra persona', 'Модели по мотивам чужих самолётов'),
  recordText: w(
    'Needle, Sky Raft, Homecoming and Snub Nose are Open Flight’s versions of record planes, and the three flying objects follow published activities. The licence covers Open Flight’s drawings, steps and art. Credit the original too: the credit line already does.',
    'Aguja, Balsa del cielo, Regreso y Nariz chata son versiones de Open Flight de aviones de récord, y los tres objetos voladores siguen actividades publicadas. La licencia cubre los dibujos, los pasos y las ilustraciones de Open Flight. Cita también el original: el texto de atribución ya lo hace.',
    '«Игла», «Небесный плот», «Возвращение» и «Курносик» — версии Open Flight рекордных самолётов, а три летающих предмета сделаны по опубликованным занятиям. Лицензия покрывает схемы, шаги и рисунки Open Flight. Указывайте и оригинал — в строке с авторством он уже есть.',
  ),
  agentsTitle: w('For agents, apps and developers', 'Para agentes, apps y desarrolladores', 'Для агентов, приложений и разработчиков'),
  agentsText: w(
    'Every design is described in a free JSON catalog: its build steps, lab settings with their ranges, printable PDFs and credit line, in English, Spanish and Russian. No account or key is needed.',
    'Cada diseño está descrito en un catálogo JSON gratuito: sus pasos de montaje, los ajustes del laboratorio con sus rangos, los PDF para imprimir y el texto de atribución, en inglés, español y ruso. No hace falta cuenta ni clave.',
    'Каждая модель описана в бесплатном JSON-каталоге: шаги сборки, настройки лаборатории с допустимыми значениями, PDF для печати и строка с авторством — на английском, испанском и русском. Без регистрации и ключей.',
  ),
  agentsBrowser: w(
    'In a browser, agents can call the same tools as the page controls: window.openflight, or WebMCP where the browser supports it. A link can open any lab with an exact design.',
    'En el navegador, los agentes pueden usar las mismas herramientas que los controles de la página: window.openflight o WebMCP, si el navegador lo admite. Un enlace puede abrir cualquier laboratorio con un diseño exacto.',
    'В браузере агенты могут вызывать те же инструменты, что и элементы управления страницы: window.openflight или WebMCP, если браузер его поддерживает. Ссылка может открыть любую лабораторию с точной моделью.',
  ),
  guide: w('Guide for agents (llms.txt)', 'Guía para agentes (llms.txt)', 'Руководство для агентов (llms.txt)'),
  catalog: w('Design catalog (JSON)', 'Catálogo de diseños (JSON)', 'Каталог моделей (JSON)'),
  openapi: w('Catalog description (OpenAPI)', 'Descripción del catálogo (OpenAPI)', 'Описание каталога (OpenAPI)'),
  source: w('Source code and local agent tools', 'Código fuente y herramientas locales para agentes', 'Исходный код и локальные инструменты для агентов'),
  legal: w('Read the licence', 'Lee la licencia', 'Текст лицензии'),
  evidence: w(
    'No Open Flight design has a recorded test flight yet. When you share one, keep its numbers labelled as estimates.',
    'Ningún diseño de Open Flight tiene todavía un vuelo de prueba registrado. Si compartes uno, mantén sus cifras marcadas como estimaciones.',
    'Ни у одной модели Open Flight пока нет записанного испытательного полёта. Делясь моделью, оставляйте пометку, что её числа — оценки.',
  ),
}

export function useBody(lang, base) {
  const t = key => useWords[key][lang]
  const list = items => '<ul class="need-list">' + items.map(item => '<li>' + e(item[lang]) + '</li>').join('') + '</ul>'
  const link = (href, label, cls = 'text-link') => `<a class="${cls}" href="${e(href)}">${e(label)}</a>`
  return `<section class="product-hero product-hero-text"><div>
    <h1>${t('title')}</h1>
    <p class="lede">${e(licenseScope.summary[lang])}</p>
    <p>${link(designLicense.url, designLicense.name + ' (' + designLicense.short + ') ↗')}</p></div></section>
  <section class="product-sections">
    <div><h2>${t('canTitle')}</h2>${list(useWords.can)}</div>
    <div><h2>${t('askTitle')}</h2>${list(useWords.ask)}<p>${e(t('askNote'))}</p>
      <p>${link(base + publicPath('contact', lang) + '?topic=other', t('write') + ' →')}</p>
      <p>${e(orgCopy['use.licensing'][lang])} ${link(base + publicPath('organizations/licensing', lang), orgCopy['licensing.title'][lang] + ' →')}</p></div>
  </section>
  <section class="use-credit" aria-labelledby="credit-title">
    <h2 id="credit-title">${t('creditTitle')}</h2>
    <p>${e(t('creditIntro'))}</p>
    <dl class="credit-examples">
      <div><dt>${t('onPaper')}</dt><dd><p class="credit-text">${e(creditLine(example, lang))}</p><p class="credit-text">${e(creditLine(recordExample, lang))}</p></dd></div>
      <div><dt>${t('online')}</dt><dd><p class="credit-text">${creditHtml(example, lang, e)}</p><pre class="credit-code"><code>${e(creditHtml(example, lang, e))}</code></pre></dd></div>
      <div><dt>${t('video')}</dt><dd><p>${e(t('videoText'))}</p></dd></div>
      <div><dt>${t('adapted')}</dt><dd><p>${e(t('adaptedText'))}</p><p class="credit-text">${e(t('adaptedExample'))}</p></dd></div>
    </dl>
  </section>
  <section class="product-sections">
    <div><h2>${t('coversTitle')}</h2><p>${e(licenseScope.covers[lang])}</p><p>${e(licenseScope.excludes[lang])}</p>
      <p>${link(designLicense.legalcode, t('legal') + ' ↗')}</p></div>
    <div><h2>${t('recordTitle')}</h2><p>${e(t('recordText'))}</p><p class="hint">${e(t('evidence'))}</p></div>
  </section>
  <section class="use-agents panel" aria-labelledby="agents-title">
    <h2 id="agents-title">${t('agentsTitle')}</h2>
    <p>${e(t('agentsText'))}</p>
    <p>${e(t('agentsBrowser'))}</p>
    <ul class="plate-links">
      <li>${link(base + 'llms.txt', t('guide'))}</li>
      <li>${link(base + 'api/v1/models.json', t('catalog'))}</li>
      <li>${link(base + 'api/v1/openapi.json', t('openapi'))}</li>
      <li>${link('https://github.com/kevinmamaqi/open-flight#run-it-yourself', t('source') + ' ↗')}</li>
    </ul>
  </section>`
}
