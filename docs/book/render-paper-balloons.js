import { escapeHtml as e, inline, referencesList, ui } from './render-chapter.js?v=13599bfa9c99'
import { balloonArt, balloonGuidePath, balloonReferences, balloonText } from './chapters/paper-balloons.js?v=13599bfa9c99'
import { balloonFigure } from './figures/paper-balloons.js?v=13599bfa9c99'

export function balloonBody(lang, base) {
  const t = balloonText[lang]
  const article = balloonReferences(lang)
  const paragraph = text => `<p>${inline(text, lang, article)}</p>`
  const paragraphs = texts => texts.map(paragraph).join('')
  const profiles = items => items.map(({ title, paragraphs: notes }) => `<h3>${e(title)}</h3>${paragraphs(notes)}`).join('')
  const figure = (id, caption) => `<figure class="chapter-figure">
    <div class="chapter-figure-frame stage-grid">${balloonFigure(id, lang)}</div><figcaption>${e(caption)}</figcaption>
  </figure>`
  const section = (id, title, body) => `<section class="chapter-section" id="${id}" aria-labelledby="${id}-title">
    <h2 id="${id}-title">${e(title)}</h2>${body}
  </section>`
  return `<header class="product-hero">
    <div><p class="eyebrow">${e(t.name)}</p><h1>${e(t.title)}</h1><p class="lede">${e(t.description)}</p>
      <div class="actions"><a class="button primary" href="#fold">${e(t.start)}</a>
        <a class="text-link" href="#print-guide">${e(t.print)}</a></div>
    </div>
    <div class="product-art stage-grid"><img src="${base}${balloonArt}" alt="" width="320" height="240"></div>
  </header>
  <div class="chapter balloon-lesson">
    <nav class="chapter-toc panel" aria-label="${e(ui.contents[lang])}">
      <ul>${[['fold', t.foldTitle], ['buoyancy', t.science.title], ['compare', t.experiment.activity], ['history', t.history.title], ['today', t.future.title], ['sources', ui.sources[lang]]]
        .map(([id, title]) => `<li><a href="#${id}">${e(title)}</a></li>`).join('')}</ul>
    </nav>
    ${section('fold', t.foldTitle, `
      <p><strong>${e(t.need)}.</strong> ${inline(t.foldIntro, lang, article)}</p>
      <ol class="plate-steps">${t.steps.map((step, index) => `<li>
        <span class="step-number">${index + 1}</span><h3>${e(step.title)}</h3>
        <div class="step-picture" aria-hidden="true">${balloonFigure(step.fig, lang)}</div>
        <p>${e(step.do)}</p><p class="step-check"><strong>${e(t.check)}.</strong> ${e(step.check)}</p>
      </li>`).join('')}</ol>
      <p>${e(t.helper)} ${e(t.future.handling)}</p>
      <div class="chapter-print panel" id="print-guide" aria-labelledby="print-guide-title">
        <div><h3 id="print-guide-title">${e(t.print)}</h3><p>${e(t.actualSize)}</p></div>
        <div class="actions">${[['A4', 'A4'], ['US_LETTER', lang === 'es' ? 'Carta' : 'US Letter']].map(([paper, label]) =>
          `<a class="button secondary" href="${base}${balloonGuidePath(paper, lang)}">${e(label)} PDF</a>`).join('')}</div>
      </div>`)}
    ${section('buoyancy', t.science.title, paragraph(t.science.lead) + figure('balloon-forces', t.science.caption) +
      paragraphs(t.science.paragraphs) + `<aside class="chapter-box chapter-grownups"><h3>${e(ui.grownUps[lang])}</h3>${paragraph(t.science.question)}</aside>`)}
    ${section('compare', t.experiment.title, figure('balloon-rims', t.experiment.caption) +
      `<div class="chapter-box chapter-try"><h3>${e(t.experiment.activity)}</h3>
      <ol>${t.experiment.steps.map(step => `<li>${e(step)}</li>`).join('')}</ol>${paragraph(t.experiment.explain)}</div>`)}
    ${section('history', t.history.title, paragraph(t.history.intro) + figure('balloon-forms', t.history.caption) +
      paragraphs(t.history.origins) + `<h3>${e(t.history.traditions)}</h3>
      <dl class="balloon-traditions">${t.history.places.map(({ title, paragraphs: notes }) =>
        `<div><dt>${e(title)}</dt><dd>${paragraphs(notes)}</dd></div>`).join('')}</dl>${paragraph(t.history.question)}`)}
    ${section('today', t.future.title, profiles(t.future.profiles) +
      `<aside class="chapter-box chapter-try"><h3>${e(t.future.activity)}</h3>${paragraph(t.future.project)}</aside>`)}
    ${section('sources', ui.sources[lang], referencesList(article, lang) + paragraph(t.rights))}
  </div>`
}
