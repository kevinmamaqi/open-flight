// Page galleries. Each image is a figure whose link opens the original file, so the page
// works without JavaScript and for agents. With JavaScript, atlas-nav.js loads lightbox.js
// on pages that have [data-gallery] links, and a click opens the image in a dialog instead.
//
// One source for each fact: alt text and gallery words live in assets/copy/gallery.json
// (English, Spanish, Russian; the seven added editions translate the rendered English through
// assets/copy/web). Intrinsic sizes come from assets/gallery-sizes.json
// (bun scripts/build_gallery_sizes.mjs). Captions, credits and licences come from the data that
// already owns them: book/photos.js, model-origins.js, design-license.js and the SVG notices.
import copy from './assets/copy/gallery.json' with { type: 'json' }
import sizes from './assets/gallery-sizes.json' with { type: 'json' }
import { workshopHome } from './assets/workshop-address.js'
import { publicPath } from './site-navigation.js'

const e = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const formats = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml' }

/** A gallery word or alt text in one of the three source languages. */
export const galleryText = (key, lang) => {
  const entry = copy[key]
  if (!entry?.en) throw new RangeError('No gallery copy for ' + key)
  return entry[lang] ?? entry.en
}

/** [width, height] of a gallery image, from the recorded sizes. */
export function gallerySize(path) {
  const size = sizes[path]
  if (!size) throw new RangeError(`No recorded size for ${path}: run bun scripts/build_gallery_sizes.mjs`)
  return size
}

/** The Open Flight terms page, for book pages and drawings that stay © Open Flight. */
export const termsUrl = lang => workshopHome + publicPath('use', lang)

/** "Book pages © Open Flight · Terms of use" or "Drawing © Open Flight · Terms of use". */
export function ownCredit(kind, lang, base) {
  return `<span class="gallery-credit"><span>${e(galleryText('credit.' + kind, lang))}</span> · <a href="${e(base + publicPath('use', lang))}">${e(galleryText('credit.terms', lang))}</a></span>`
}

/** The same credit as structured data. */
export const flightCreator = { '@type': 'Organization', name: 'Open Flight' }
export const ownRights = (kind, lang) => ({
  credit: galleryText('credit.' + kind, lang),
  creator: flightCreator,
  copyright: '© Open Flight',
  license: termsUrl(lang),
  acquire: termsUrl(lang),
})

/**
 * One gallery image.
 *   path         file from the site root, e.g. assets/book/preview/toc.webp
 *   group        images with the same group page through together in the lightbox
 *   alt          alternative text in the page language (plain text)
 *   caption      inner HTML of the figcaption, already escaped: caption, credit and licence
 *   rights       structured data in plain text: { caption, credit, creator, copyright, license, acquire }
 *   figureClass, figureAttrs, imgAttrs   the figure's existing classes and attributes
 */
export function galleryFigure(image, base, lang) {
  const [width, height] = gallerySize(image.path)
  const src = e(base + image.path)
  const classes = ['gallery-figure', image.figureClass].filter(Boolean).join(' ')
  return `<figure class="${classes}"${image.figureAttrs ?? ''}><a class="gallery-link" href="${src}" data-gallery="${e(image.group)}">` +
    `<img src="${src}" alt="${e(image.alt)}" width="${width}" height="${height}"${image.imgAttrs ?? ' loading="lazy" decoding="async"'}></a>` +
    `<figcaption>${image.caption}</figcaption></figure>${imageObject(image, lang)}`
}

/** schema.org ImageObject for one gallery image. */
export function imageObject(image, lang) {
  const [width, height] = gallerySize(image.path)
  const rights = image.rights ?? {}
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl: workshopHome + image.path,
    encodingFormat: formats[image.path.split('.').pop()],
    width,
    height,
    description: image.alt,
    caption: rights.caption,
    creditText: rights.credit,
    creator: rights.creator,
    copyrightNotice: rights.copyright,
    license: rights.license,
    acquireLicensePage: rights.acquire,
    inLanguage: lang,
  }
  for (const key of Object.keys(data)) if (data[key] === undefined || data[key] === '') delete data[key]
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`
}

/**
 * The lightbox's controls and words, rendered once per page that has a gallery. A <template>
 * stays inert and out of the reading order until lightbox.js clones it. The words are plain
 * text so the seven added editions translate them like any other static copy.
 */
export function galleryDialog(lang) {
  const t = key => e(galleryText(key, lang))
  const icon = path => `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  return `<template id="gallery-ui"><dialog class="lightbox" aria-label="${t('ui.viewer')}">
  <div class="lightbox-stage" data-lightbox-stage><img class="lightbox-image" alt="" draggable="false" data-lightbox-image>
    <p class="lightbox-status" data-lightbox-status hidden></p></div>
  <button type="button" class="lightbox-nav lightbox-prev" aria-label="${t('ui.previous')}" data-lightbox-prev>${icon('M15 5l-7 7 7 7')}</button>
  <button type="button" class="lightbox-nav lightbox-next" aria-label="${t('ui.next')}" data-lightbox-next>${icon('M9 5l7 7-7 7')}</button>
  <div class="lightbox-bar">
    <p class="lightbox-count" aria-hidden="true" data-lightbox-count></p>
    <p class="sr-only" aria-live="polite" data-lightbox-position></p>
    <button type="button" class="lightbox-tool" aria-label="${t('ui.zoomIn')}" aria-pressed="false" data-lightbox-zoom>${icon('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4M8 11h6M11 8v6')}</button>
    <a class="lightbox-tool lightbox-original" target="_blank" rel="noopener" data-lightbox-original>${icon('M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5')}<span>${t('ui.original')}</span></a>
    <button type="button" class="lightbox-tool" aria-label="${t('ui.close')}" data-lightbox-close>${icon('M6 6l12 12M18 6L6 18')}</button>
  </div>
  <div class="lightbox-caption" data-lightbox-caption></div>
  <div hidden><span data-word="counter">${t('ui.counter')}</span><span data-word="zoom-out">${t('ui.zoomOut')}</span><span data-word="loading">${t('ui.loading')}</span><span data-word="error">${t('ui.error')}</span></div>
</dialog></template>`
}
