import { experiments, experimentalPlane } from './assets/planes/experiments.js?v=308b50cdb340'
import { flashSettings, motifs } from './assets/planes/flash-art.js?v=308b50cdb340'
import flashCopy from './assets/copy/flash.json?v=308b50cdb340' with { type: 'json' }
// A design page is a plate of the book: what it is, how to print it, how it
// flies, how to make, launch and trim it, why it exists and one experiment.
// Rendered at build time; plate-page.js adds colours, paper and figure controls.
import { zoomMarkup, zoomWords } from './viewer-zoom.js?v=308b50cdb340'
import { diagrams, instructions } from './assets/atlas/k3-lessons.js?v=308b50cdb340'
import { makePlane } from './assets/planes/core.js?v=308b50cdb340'
import { foldSvg } from './assets/planes/guide.js?v=308b50cdb340'
import { flightObjects } from './assets/objects/activities.js?v=308b50cdb340'
import { fieldModel, studioLink } from './atlas-guide.js?v=308b50cdb340'
import { collection, displayName } from './web-collection.js?v=308b50cdb340'
import { chapterById, plateFor } from './book/catalog.js?v=308b50cdb340'
import { flightNoteLabels, flightNotesFor } from './book/flight-notes.js?v=308b50cdb340'
import { plateContent, plateFigure } from './book/content.js?v=308b50cdb340'
import { sheetIdFor, sheetPath } from './family-sheets.js?v=308b50cdb340'
import { workshops } from './workshops.js?v=308b50cdb340'
import { appearanceChoices, specimenPath } from './model-appearance.js?v=308b50cdb340'
import { modelOrigin } from './model-origins.js?v=308b50cdb340'
import { escapeHtml as e, publicPath } from './site-navigation.js?v=308b50cdb340'
import { k3Facts } from './assets/atlas/k3-facts.js?v=308b50cdb340'
import { plateWords } from './plate-words.js?v=308b50cdb340'
import { balloonRoute, balloonText } from './book/chapters/paper-balloons.js?v=308b50cdb340'
import { commercialNote, creditLine, designLicense, licenseScope } from './design-license.js?v=308b50cdb340'
import { galleryFigure, galleryText, ownCredit, ownRights, termsUrl } from './image-gallery.js?v=308b50cdb340'
import { licenseUrls } from './book/photos.js?v=308b50cdb340'
import orgCopy from './assets/copy/organizations.json?v=308b50cdb340' with { type: 'json' }
import { singlePath } from './print-and-play.js?v=308b50cdb340'

export { plateWords }

const w = (en, es, ru) => ({ en, es, ru })
const t = (key, lang) => plateWords[key][lang]

export const familyOf = model => fieldModel(model).family
const objectActivity = (model, lang) => flightObjects(lang).activities.find(item => item.id === model)

/** The default print file for a design, relative to the site root. */
export function defaultPrintPath(model, paper, lang) {
  if (model === 'samara') return singlePath('F2', paper, lang)
  const activity = objectActivity(model, lang)
  if (activity) return flightObjects(lang).packets[paper] + '#page=' + activity.page
  return sheetPath(sheetIdFor(model), paper, lang)
}

function steps(model, lang) {
  const family = familyOf(model)
  if (family === 'butterfly')
    return instructions[lang].map((step, index) => ({ ...step, diagram: diagrams[model][index] }))
  if (family === 'airplane') {
    const plane = makePlane({ model_id: model }, lang)
    return plane.steps.map(step => ({ title: step.title, action: step.instruction, diagram: foldSvg(plane, step) }))
  }
  return objectActivity(model, lang).steps.map(action => ({ action }))
}

/** The build steps as text, as the page shows them, for the design catalog and agents. */
export const plateSteps = (model, lang) => steps(model, lang).map(({ title, action, check }) =>
  ({ ...(title && { title }), action, ...(check && { check }) }))

// The website shows design facts without testing-status labels: rows that only
// say nothing is recorded yet are left out, and "untested" endings are trimmed.
// The book and PDFs keep their evidence labels.
const untested = /untested|sin probar|не испытан/i
const plainValue = value => value.split(' · ').filter(part => !untested.test(part)).join(' · ')

function glanceRows(model, lang, content) {
  if (content?.glance?.length)
    return content.glance
      .filter(row => row.state !== 'not-yet-measured')
      .map(row => ({ label: row.label[lang], value: plainValue(row.value[lang]) }))
  const field = fieldModel(model, lang)
  const rows = [{ label: t('tools', lang), value: field.materials }]
  if (k3Facts[model]) rows.push({ label: t('span', lang), value: k3Facts[model].span + ' mm' })
  for (const setting of field.settings.slice(0, 2)) rows.push({ label: setting.label, value: setting.value + ' ' + setting.unit })
  return rows
}

const stateWords = {
  estimate: w('estimate', 'estimación', 'оценка'),
  'not-yet-measured': w('not yet measured', 'aún sin medir', 'ещё не измерено'),
  measured: w('measured', 'medido', 'измерено'),
  concept: w('concept', 'concepto', 'концепция'),
  render: w('render', 'render', 'рендер'),
  photograph: w('photograph', 'fotografía', 'фотография'),
}
export const evidenceChip = (state, lang) => state && stateWords[state]
  ? ' <span class="chip chip-evidence">' + e(stateWords[state][lang]) + '</span>' : ''

function figureBlock(model, lang, family) {
  const module = plateFigure(family)
  if (!module) return ''
  const controls = module.figureControls?.(model, lang) ?? []
  const svg = module.figure(model, lang)
  const text = module.figureText?.(model, lang) ?? ''
  const controlMarkup = controls.map(control => `<fieldset class="figure-control"><legend>${e(control.label)}</legend>
    <div class="segmented">${control.options.map((option, i) => `<button type="button" data-figure-control="${e(control.name)}" data-value="${e(String(option.value))}" aria-pressed="${i === 0}">${e(option.label)}</button>`).join('')}</div></fieldset>`).join('')
  return `<figure class="plate-figure stage-grid" data-plate-figure data-family="${family}">
      <div class="plate-figure-art" data-figure-art>${svg}</div>
      ${text ? '<figcaption class="sr-only" data-figure-text>' + e(text) + '</figcaption>' : ''}
    </figure>${controlMarkup ? '<div class="figure-controls">' + controlMarkup + '</div>' : ''}`
}

// The picture beside "Why it exists" opens in the page gallery (image-gallery.js).
function originFigure(model, lang, base, family, origin, activity) {
  const photo = origin?.illustration
  const figure = image => galleryFigure({ group: 'plate', figureClass: 'plate-origin', ...image }, base, lang)
  // An Open Flight drawing of the real aircraft or record plane, © Open Flight (the SVG's own notice).
  const drawing = () => {
    const { variant, landmark } = makePlane({ model_id: model }, lang).field
    return figure({
      path: `assets/planes/field/${model}.svg`, alt: variant,
      caption: `<span class="gallery-caption"><span translate="no">${e(variant)}</span> · <span>${e(landmark)}</span></span> ${ownCredit('drawing', lang, base)}`,
      rights: { caption: variant + ' · ' + landmark, ...ownRights('drawing', lang) },
    })
  }
  if (photo && family === 'airplane') {
    // A photograph of the real aircraft type first, then the drawing; both page through in the
    // lightbox. Origin credits read "author · licence". The type keeps its English name in every
    // language (translate="no", as in the drawing caption); the author is a name, not copy.
    const [author, license] = photo.credit.split(' · ')
    const name = modelOrigin(origin.id, 'en').model
    const licenseUrl = licenseUrls[license]
    return `<div class="plate-origin-stack">${figure({
      path: 'assets/origins/' + photo.file, alt: galleryText('alt.photo.' + origin.id, lang),
      caption: `<span class="gallery-caption"><span translate="no">${e(name)}</span> · <span>${e(photo.caption)}</span></span> ` +
        `<span class="gallery-credit"><a class="credit" href="${e(photo.url)}" rel="noopener" translate="no">${e(author)}</a> · <a rel="license" href="${e(licenseUrl)}" lang="en">${e(license)}</a></span>`,
      rights: { caption: name + ' · ' + photo.caption, credit: photo.credit, copyright: author, license: licenseUrl, acquire: photo.url },
    })}${drawing()}</div>`
  }
  if (photo) {
    // Field-guide credits read "author · licence".
    const [author, license] = photo.credit.split(' · ')
    return figure({
      path: `assets/${family === 'butterfly' ? 'field-guide/' : 'origins/'}${photo.file}`, alt: photo.caption,
      caption: `${e(photo.caption)} · <a href="${e(photo.url)}">${e(photo.credit)}</a>`,
      // CC0 and public-domain photographs have no copyright holder to name.
      rights: { caption: photo.caption, credit: photo.credit, copyright: /^(?:CC0|Public domain)$/.test(license) ? undefined : author, license: licenseUrls[license], acquire: photo.url },
    })
  }
  if (family === 'airplane') return drawing()
  if (!activity) return ''
  // The fold diagram or pattern is part of the design, so it carries the design's credit line,
  // which names the licence; its link is in "Use this design" below and in the structured data.
  return figure({
    path: activity.illustration, alt: galleryText('alt.' + model, lang),
    caption: `<span class="gallery-credit">${e(creditLine(model, lang))}</span>`,
    rights: { caption: fieldModel(model, lang).name, credit: creditLine(model, lang), copyright: '© Open Flight', license: designLicense.url, acquire: termsUrl(lang) },
  })
}

function whyBlock(model, lang, base, content) {
  const family = familyOf(model)
  const origin = modelOrigin(model, lang)
  const activity = objectActivity(model, lang)
  const art = originFigure(model, lang, base, family, origin, activity)
  const why = content?.why?.[lang]
  const title = why?.title ?? origin?.place ?? activity?.source.label ?? ''
  const body = why?.body ?? [origin?.story ?? activity?.physics ?? ''].filter(Boolean)
  const source = origin?.sources?.[0] ?? (activity ? { label: activity.source.label, url: activity.source.url } : null)
  return `<section class="plate-section plate-why" aria-labelledby="why-title">
    <h2 id="why-title">${t(family === 'butterfly' ? 'wild' : 'why', lang)}</h2>
    <div class="plate-why-grid">${art}<div>
      ${title ? '<h3>' + e(title) + '</h3>' : ''}${body.map(p => '<p>' + e(p) + '</p>').join('')}
      ${why?.borrows ? '<p class="plate-borrows">' + e(why.borrows) + '</p>' : ''}
      ${source ? '<p><a class="text-link" href="' + e(source.url) + '">' + e(source.label) + ' ↗</a></p>' : ''}
    </div></div>
  </section>`
}

function tryBlock(model, lang, base, content) {
  const field = fieldModel(model, lang)
  const trial = content?.tryThis?.[lang]
  const compare = base + 'compare.html?' + new URLSearchParams({ lang, left: model, right: model === 'morpho' ? 'monarch' : 'morpho' })
  const body = trial
    ? `<p class="plate-question">${e(trial.question)}</p>
      ${['samara', 'tupolev-tu144'].includes(model) ? `<p>${w('Before you predict: what will change, what will stay the same, and what will you count or mark?', 'Antes de predecir: ¿qué cambiará, qué mantendrás igual y qué contarás o marcarás?', 'До прогноза решите: что изменится, что останется неизменным и что вы будете считать или отмечать?')[lang]}</p>` : ''}
      <p><strong>${t('predict', lang)}</strong> ${e(trial.prediction)}</p>
      <ol class="plate-try-steps">${trial.steps.map(step => '<li>' + e(step) + '</li>').join('')}</ol>
      <p><strong>${t('look', lang)}.</strong> ${e(trial.lookFor)}</p>`
    : `<p class="plate-question">${e(field.experiment)}</p>`
  return `<section class="plate-section plate-try" aria-labelledby="try-title">
    <h2 id="try-title">${t('try', lang)}</h2>${body}
    <p><a class="text-link" href="${e(compare)}">${t('compare', lang)} ↗</a></p>
    ${['samara', 'tupolev-tu144'].includes(model) ? `<p><a class="text-link" href="${base}${publicPath('contact', lang)}?topic=school">${w('Which step needed a demonstration?', '¿Qué paso tuviste que demostrar?', 'Какой шаг пришлось показать?')[lang]}</a></p>` : ''}
  </section>`
}

function grownUpsBlock(model, lang, base, content) {
  const family = familyOf(model)
  const flies = content?.howItFlies?.[lang]
  const paragraphs = flies?.grownUps ?? []
  const lab = family === 'airplane' ? base + studioLink(model, lang).slice(2)
    : family === 'butterfly' ? base + 'costa.html?' + new URLSearchParams({ species: model, lang }) : null
  // The retired folds are history now: named here, no longer offered as builds.
  const earlier = family === 'butterfly' ? `<h3>${t('earlier', lang)}</h3><p>${t('earlierText', lang)}</p>` : ''
  const references = content?.references ?? []
  return `<details class="plate-section plate-grownups">
    <summary><h2>${t('grownUps', lang)}</h2></summary>
    ${paragraphs.map(p => '<p>' + e(p) + '</p>').join('')}
    ${lab ? '<p><a class="text-link" href="' + e(lab) + '">' + t('lab', lang) + ' ↗</a></p>' : ''}
    ${earlier}
    ${references.length ? '<h3>' + t('references', lang) + '</h3><ul class="plate-references">' + references.map(ref =>
      '<li><a href="' + e(ref.url) + '">' + e(ref.label) + '</a>' + (ref.note ? ' · ' + e(ref.note[lang]) : '') + '</li>').join('') + '</ul>' : ''}
  </details>`
}

// Use this design: the licence in one sentence, the credit line to copy, and where to read more.
// The copy button appears only with JavaScript; the line itself is plain selectable text.
function useBlock(model, lang, base) {
  const credit = creditLine(model, lang)
  const note = commercialNote(model, lang)
  return `<section class="plate-section plate-use" id="use" aria-labelledby="use-title">
    <h2 id="use-title">${t('use', lang)}</h2>
    <p>${e(note ? orgCopy['records.summary'][lang] : licenseScope.summary[lang])}</p>
    ${note ? `<p class="record-status"><strong>${e(orgCopy['records.statusTitle'][lang])}.</strong> ${e(note)}</p>` : ''}
    <div class="credit-box">
      <p class="credit-label" id="credit-label">${t('credit', lang)}</p>
      <p class="credit-text" data-credit-text aria-labelledby="credit-label">${e(credit)}</p>
      <p class="credit-actions"><button type="button" class="button secondary" data-copy-credit hidden>${t('copyCredit', lang)}</button>
        <span class="credit-status" data-copy-status role="status"></span></p>
    </div>
    <p class="hint">${t('changed', lang)}</p>
    <ul class="plate-links">
      <li><a class="text-link" href="${e(base + publicPath('use', lang))}">${t('howToCredit', lang)}</a></li>
      <li><a class="text-link" rel="license" href="${designLicense.url}" hreflang="${lang}">${designLicense.short} ↗</a></li>
      <li><a class="text-link" type="application/json" href="${e(base + 'api/v1/models/' + model + '.json')}">${t('data', lang)}</a></li>
      ${note ? '' : `<li><a class="text-link" href="${e(base + publicPath('organizations/licensing', lang))}">${t('commercial', lang)}</a></li>`}
    </ul>
  </section>`
}

/** The whole plate, without the page head, header or footer. */
export function plateMarkup(model, lang, base) {
  const trial = experiments.find(p => p.model === model)
  const plate = trial ?? plateFor(model)
  if (!plate) throw new RangeError('No plate for ' + model)
  const classWorkshop = workshops.find(item => item.plate === plate.id)
  const chapter = chapterById(plate.chapter)
  const family = trial ? 'airplane' : familyOf(model)
  const plan = trial && experimentalPlane(plate.id, 'A4', lang)
  const field = trial ? { name: trial.name } : fieldModel(model, lang)
  const content = trial ? null : plateContent(plate.id)
  const choices = trial ? [] : appearanceChoices(model, lang)
  const flash = family === 'airplane' && flashSettings(plate.id)
  if (flash) choices.unshift({ id: 'flash', label: 'Flash', colors: flash.inks })
  const [pattern, reset, ...names] = flashCopy[lang]
  const flight = content?.howItFlies?.[lang]
  const notes = trial ? null : flightNotesFor(model, lang)
  const index = collection.indexOf(plate)
  const previous = collection[index - 1]
  const next = collection[index + 1]
  const title = field.name
  const pager = item => item ? `<a href="${e(base + publicPath(item.chapter + '/' + item.model, lang))}"><small>${item.id}</small> ${e(displayName(item, lang))}</a>` : '<span></span>'
  // After the last flying object comes the chapter's paper balloon lesson.
  const lesson = !next && plate.chapter === 'flying-objects'
    ? `<a href="${e(base + publicPath(balloonRoute, lang))}"><small>${e(balloonText[lang].name)}</small> ${e(balloonText[lang].title)}</a>` : null
  const printFile = paper => base + (flash ? 'assets/flash/' + plate.id + '-' + paper + '-' + lang + '.pdf' : defaultPrintPath(model, paper, lang))
  const print = printFile('A4')
  const stage = `<article class="plate" data-plate-page="${e(model)}" data-plate-id="${plate.id}" data-family="${family}" data-base="${e(base)}">
  <header class="plate-head">
    <p class="eyebrow">${t('plate', lang)} ${plate.id} · <a href="${e(base + publicPath(chapter.route, lang))}">${t('chapter', lang)} ${chapter.n}</a></p>
    <h1>${e(title)}</h1>
    <p class="plate-lineage" id="plate-lineage">${e(plate.lineage[lang])}</p>
    <p class="plate-badges"><span class="chip">${e(plate.kind[lang])}</span></p>
    <a class="button primary plate-quick-print" data-print href="${e(print)}">${t('print', lang)}</a>
  </header>
  <div class="plate-hero">
    <figure class="plate-specimen stage-grid"><img class="plate-poster" src="${e(base + (flash ? 'assets/flash/' + plate.id + '.webp' : specimenPath(model)))}" alt="${e(title)}" fetchpriority="high"><div class="plate-model" data-plate-model hidden tabindex="0" role="group" aria-label="${e(title)} · ${t('turnLabel', lang)} ${e(zoomWords.hint[lang])}" aria-describedby="plate-lineage"></div><div class="plate-gizmo" data-gizmo hidden></div>${zoomMarkup(lang)}<span class="plate-turn-hint" aria-hidden="true" hidden><svg viewBox="0 0 24 24" width="18" height="18"><ellipse cx="12" cy="12" rx="9" ry="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M17.5 6.6l3 1.6-2.4 2.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('turn', lang)}</span></figure>
    <section class="plate-print panel" aria-label="${t('print', lang)}">
      ${choices.length > 1 ? `<fieldset class="model-palette"><legend>${t('colors', lang)}</legend><div class="paint-grid">${choices.map(({ id, label, colors }, i) => `<button type="button" data-paint="${e(id)}" ${id === 'flash' ? 'translate="no"' : ''} aria-pressed="${i === 0}"><span class="palette-chip" aria-hidden="true" style="background:linear-gradient(120deg,${colors[0]} 48%,${colors[1]} 48% 76%,${colors[2]} 76%)"></span>${e(label)}</button>`).join('')}</div></fieldset>` : ''}
      ${flash ? `<fieldset class="flash-tools" hidden>
        <legend>${pattern}</legend>
        <select data-pattern aria-label="${pattern}">${motifs.map((m,i) => `<option value="${m}"${m === flash.motif ? ' selected' : ''}>${names[i]}</option>`).join('')}</select>
        <div class="flash-inks">${flash.inks.map((color,i) => `<label><span class="sr-only"><span>${t('colors', lang)}</span> ${i+1}</span><input type="color" value="${color}" data-ink="${i}"></label>`).join('')}
          <button type="button" class="text-link" data-reset-flash>${reset}</button></div>
      </fieldset>` : ''}
      <label class="plate-paper">${t('paper', lang)}<select class="size"><option value="A4">A4</option><option value="US_LETTER">${t('letter', lang)}</option></select></label>
      <a class="button primary model-print" data-print href="${e(print)}">${t('print', lang)}</a>
      <p class="plate-paper-links"><span>${t('paper', lang)}</span>: <a class="text-link" href="${e(print)}">A4</a> · <a class="text-link" href="${e(printFile('US_LETTER'))}">${t('letter', lang)}</a></p>
      ${classWorkshop ? `<p><a class="text-link" href="${base}${publicPath('teachers/' + classWorkshop.slug, lang)}">${w('Classroom workshop guide', 'Guía del taller para clase', 'Сценарий занятия для класса')[lang]}: ${classWorkshop.name[lang]}</a></p>` : ''}
      <p class="print-reminder" data-print-reminder></p>
      ${trial ? '' : `<p class="plate-add"><a class="text-link" data-add-print href="${e(base + publicPath('print', lang) + '#add=' + plate.id)}">+ ${t('add', lang)}</a></p>`}
      <p class="plate-license"><a href="#use">${e(licenseScope.short[lang])} · ${designLicense.short}</a></p>
      <span class="stage-status" role="status"></span>
      ${trial ? '' : `<details class="plate-glance-box">
        <summary><h2 class="plate-panel-title">${t('glance', lang)}</h2></summary>
        <dl class="plate-glance">${glanceRows(model, lang, content).map(row => '<div><dt>' + e(row.label) + '</dt><dd>' + e(row.value) + '</dd></div>').join('')}</dl>
      </details>`}
    </section>
  </div>`
  const footer = `<nav class="plate-pager" aria-label="${t('plates', lang)}">${pager(previous)}${lesson ?? pager(next)}</nav>
</article>`
  if (trial) return stage + experimentalLesson(plan, lang, base) + footer
  return stage + `
  <section class="plate-section plate-flight" aria-labelledby="flight-title">
    <h2 id="flight-title">${t(model === 'samara' ? 'spins' : 'flies', lang)}</h2>
    <div class="plate-flight-grid">
      <div class="plate-flight-figure">${figureBlock(model, lang, family)}</div>
      <div class="plate-flight-copy">
        <p class="lede">${e(flight?.lead ?? field.shape)}</p>
        ${(flight?.body ?? []).map(p => '<p>' + e(p) + '</p>').join('')}
      </div>
    </div>
  </section>
  <section class="plate-section plate-make" aria-labelledby="make-title">
    <h2 id="make-title">${t('make', lang)}</h2>
    <p class="lesson-materials"><strong>${t('need', lang)}</strong> ${e(field.materials)}</p>
    <ol class="plate-steps">${steps(model, lang).map((step, i, all) => `<li>
      ${step.diagram ? '<div class="step-picture" aria-hidden="true">' + step.diagram + '</div>' : ''}
      <div><span class="step-number">${t('step', lang)} ${i + 1} / ${all.length}</span>
      ${step.title ? '<h3>' + e(step.title) + '</h3>' : ''}<p>${e(step.action)}</p>${step.check ? '<p class="step-check">' + e(step.check) + '</p>' : ''}</div>
    </li>`).join('')}</ol>
  </section>
  <section class="plate-section plate-launch" aria-labelledby="launch-title">
    <div class="plate-launch-copy"><h2 id="launch-title">${flightNoteLabels.launch[lang]}</h2><p>${e(notes.launch)}</p></div>
    <div class="plate-trim"><h2>${flightNoteLabels.trim[lang]}</h2>
      <table class="trim-table"><thead><tr><th scope="col">${flightNoteLabels.see[lang]}</th><th scope="col">${flightNoteLabels.fix[lang]}</th></tr></thead>
      <tbody>${notes.trim.map(row => '<tr><th scope="row">' + e(row.see) + '</th><td>' + e(row.fix) + '</td></tr>').join('')}</tbody></table>
      <p class="hint">${e(notes.note)}</p></div>
  </section>
  ${whyBlock(model, lang, base, content)}
  ${tryBlock(model, lang, base, content)}
  ${grownUpsBlock(model, lang, base, content)}
  ${useBlock(model, lang, base)}
  ${footer}`
}

function experimentalLesson(plan, lang, base) {
  return `<section class="plate-section plate-make" aria-labelledby="make-title">
    <h2 id="make-title">${t('make', lang)}</h2>
    <ol class="plate-steps">${plan.steps.map((step, i, all) => `<li>
      <div class="step-picture" aria-hidden="true">${foldSvg(plan, step)}</div>
      <div><span class="step-number">${t('step', lang)} ${i + 1} / ${all.length}</span>
      <h3>${e(step.title)}</h3><p>${e(step.instruction)}</p></div>
    </li>`).join('')}</ol>
  </section>
  <section class="plate-section"><h2>${flightNoteLabels.launch[lang]}</h2>
    <p>${e(plan.experiment)}</p>
  </section>
  <section id="use" class="plate-section">
    <p data-credit-text>${e(plan.name)} · Open Flight · ${designLicense.short}</p>
    <a class="text-link" href="${e(base + publicPath('use', lang))}">${t('howToCredit', lang)}</a>
  </section>`
}
