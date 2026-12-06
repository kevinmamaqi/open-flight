// The paper balloon lesson in Flying objects. It uses the written chapters' layout
// (render-chapter.js: opener photograph, contents, sections, boxes, sources) and the
// plates' build steps (plate.js), so it reads as part of the same book.
import { escapeHtml as e, inline, photoBlock, referencesList, ui } from './render-chapter.js?v=f39f4f7ab4d8'
import { chapterById } from './catalog.js?v=f39f4f7ab4d8'
import { balloonPhotos, balloonReferences, balloonReview, balloonText, balloonGuidePath } from './chapters/paper-balloons.js?v=f39f4f7ab4d8'
import { balloonFigure } from './figures/paper-balloons.js?v=f39f4f7ab4d8'
import { plateWords } from '../plate-words.js?v=f39f4f7ab4d8'

export function balloonBody(lang, base) {
  const t = balloonText[lang]
  const article = balloonReferences(lang)
  const chapter = chapterById('flying-objects')
  const chapterHref = base + (lang === 'en' ? '' : lang + '/') + chapter.route + '/'
  const paragraph = (text, cls = '') => `<p${cls ? ` class="${cls}"` : ''}>${inline(text, lang, article)}</p>`
  const paragraphs = texts => texts.map(text => paragraph(text)).join('')
  const photo = id => photoBlock(id, lang, base)
  const figure = (id, caption) => `<figure class="chapter-figure">
    <div class="chapter-figure-frame stage-grid" tabindex="0" role="region" aria-label="${e(caption)}">${balloonFigure(id, lang)}</div><figcaption>${e(caption)}</figcaption>
  </figure>`
  const tryBox = (title, body) => `<aside class="chapter-box chapter-try"><h3>${e(ui.tryIt[lang])}${title ? ': ' + e(title) : ''}</h3>${body}</aside>`
  const safety = text => `<p class="chapter-safety"><strong>${e(ui.safety[lang])}:</strong> ${e(text)}</p>`

  const fold = `<p class="lesson-materials"><strong>${e(t.need)}.</strong> ${inline(t.foldIntro, lang, article)}</p>
      <ol class="plate-steps">${t.steps.map((step, index, all) => `<li>
        <div class="step-picture" aria-hidden="true">${balloonFigure(step.fig, lang)}</div>
        <div><span class="step-number">${e(plateWords.step[lang])} ${index + 1} / ${all.length}</span>
        <h3>${e(step.title)}</h3><p>${e(step.do)}</p><p class="step-check"><strong>${e(t.check)}.</strong> ${e(step.check)}</p></div>
      </li>`).join('')}</ol>
      ${paragraph(t.helper)}${safety(t.future.handling)}
      <div class="chapter-print panel" id="print-guide" aria-labelledby="print-guide-title">
        <div><h3 id="print-guide-title">${e(t.print)}</h3><p>${e(t.actualSize)}</p></div>
        <div class="actions">${[['A4', 'A4'], ['US_LETTER', lang === 'es' ? 'Carta' : 'US Letter']].map(([paper, label]) =>
          `<a class="button secondary" href="${base}${balloonGuidePath(paper, lang)}">${e(label)} PDF</a>`).join('')}</div>
      </div>`
  const buoyancy = photo(balloonPhotos.buoyancy) + paragraph(t.science.lead, 'chapter-lead') + figure('balloon-forces', t.science.caption) +
    paragraphs(t.science.paragraphs) + tryBox('', paragraph(t.science.question))
  const compare = figure('balloon-rims', t.experiment.caption) +
    tryBox(t.experiment.activity, `<ol>${t.experiment.steps.map(step => `<li>${e(step)}</li>`).join('')}</ol>${paragraph(t.experiment.explain)}`)
  const history = paragraph(t.history.intro, 'chapter-lead') + figure('balloon-forms', t.history.caption) +
    paragraphs(t.history.origins) + photo(balloonPhotos.history) +
    `<h3>${e(t.history.traditions)}</h3>
      <ul class="balloon-traditions">${t.history.places.map(({ title, paragraphs: notes }, index) =>
        `<li><h4>${e(title)}</h4>${photo(balloonPhotos.places[index])}${paragraphs(notes)}</li>`).join('')}</ul>` +
    safety(t.history.safety) + tryBox('', paragraph(t.history.question))
  const today = photo(balloonPhotos.today) +
    t.future.profiles.map(({ title, paragraphs: notes }) => `<h3>${e(title)}</h3>${paragraphs(notes)}`).join('') +
    tryBox(t.future.activity, paragraph(t.future.project))

  const sections = [
    ['fold', t.foldTitle, fold],
    ['buoyancy', t.science.title, buoyancy],
    ['compare', t.experiment.title, compare],
    ['history', t.history.title, history],
    ['today', t.future.title, today],
  ]
  const review = balloonReview[lang] === 'needs-native-review' ? ' ' + ui.review[lang] : ''
  return `<article class="chapter balloon-lesson" lang="${lang}" data-chapter="paper-balloons">
  <header class="chapter-head">
    <p class="eyebrow">${e(t.name)} · <a href="${e(chapterHref)}">${e(ui.chapter[lang])} ${chapter.n}</a></p>
    <h1>${e(t.title)}</h1>
    <p class="chapter-standfirst">${e(t.description)}</p>
    <p class="plate-badges"><span class="chip">${e(t.kind)}</span></p>
    <div class="actions"><a class="button primary" href="#fold">${e(t.start)}</a>
      ${[['A4','A4'], ['US_LETTER',lang === 'es' ? 'Carta' : 'US Letter']].map(([paper, label]) =>
        `<a class="button secondary" href="${base}${balloonGuidePath(paper, lang)}">${e(label)} PDF</a>`).join('')}</div>
    ${photo(balloonPhotos.opener)}
    <nav class="chapter-toc" aria-labelledby="toc-paper-balloons"><h2 id="toc-paper-balloons">${e(t.contents)}</h2>
      <ol>${sections.map(([id, title]) => `<li><a href="#${id}">${e(title)}</a></li>`).join('')}</ol></nav>
  </header>
  ${sections.map(([id, title, body]) => `<section class="chapter-section" id="${id}" aria-labelledby="${id}-title">
    <h2 id="${id}-title">${e(title)}</h2>
    ${body}
  </section>`).join('\n  ')}
  <footer class="chapter-foot" id="sources">
    <h2>${e(ui.sources[lang])}</h2>
    ${referencesList(article, lang)}
    <p class="chapter-small">${e(t.rights)} ${e(t.photoRights)}${e(review)}</p>
  </footer>
</article>`
}
