// Page galleries: images stay plain links to their files, carry size, alt, caption, credit and
// licence, and the lightbox words exist in all ten languages.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { renderProduct } from '../apps/editor/site-pages.js'
import { webLocales } from '../apps/editor/site-navigation.js'
import { licenseUrls } from '../apps/editor/book/photos.js'
import copy from '../apps/editor/assets/copy/gallery.json' with { type: 'json' }
import sizes from '../apps/editor/assets/gallery-sizes.json' with { type: 'json' }
import { gallerySizes } from '../scripts/build_gallery_sizes.mjs'

const root = new URL('../', import.meta.url)
const entries = Object.entries(copy).filter(([key]) => !key.startsWith('_'))
const figures = html => [...html.matchAll(/<figure class="gallery-figure[^"]*"[^>]*>([\s\S]*?)<\/figure>(<script type="application\/ld\+json">([^<]+)<\/script>)?/g)]
  .map(([, inner, , json]) => ({ inner, data: json && JSON.parse(json) }))

test('recorded image sizes match the files', () => {
  assert.deepEqual(sizes, gallerySizes())
})

test('gallery words exist in all ten languages', () => {
  for (const [key, value] of entries) for (const lang of ['en', 'es', 'ru']) assert.ok(value[lang], `${key} ${lang}`)
  for (const locale of webLocales) {
    const dictionary = JSON.parse(readFileSync(new URL(`apps/editor/assets/copy/web/${locale}.json`, root), 'utf8'))
    for (const [key, value] of entries) assert.ok(dictionary[value.en], `${locale}: ${key}`)
    assert.ok(dictionary['Image {n} of {total}'].includes('{n}') && dictionary['Image {n} of {total}'].includes('{total}'), locale)
  }
})

test('gallery copy claims no flight, test or measurement', () => {
  for (const [key, value] of entries) for (const text of Object.values(value))
    assert.doesNotMatch(text, /\b(?:flew|flown|tested|measured|proven)\b/i, key)
})

test('the book preview opens in the gallery and keeps its link to the file', () => {
  for (const lang of ['en', 'es', 'ru']) {
    const html = renderProduct('flight-book', lang)
    const pages = figures(html)
    assert.equal(pages.length, 9, lang)
    assert.ok(html.includes('<template id="gallery-ui">'), lang)
    // No preview link opens a raw file outside the gallery.
    assert.equal([...html.matchAll(/<a [^>]*href="[^"]+\.webp"[^>]*>/g)].filter(([a]) => !a.includes('data-gallery')).length, 0, lang)
    for (const { inner, data } of pages) {
      const [, href, src, alt, width, height] = inner.match(/<a class="gallery-link" href="([^"]+)" data-gallery="book-look"><img src="([^"]+)" alt="([^"]+)" width="(\d+)" height="(\d+)"/)
      assert.equal(href, src)
      assert.ok(alt.length > 40, `${lang} alt is descriptive: ${alt}`)
      assert.deepEqual([+width, +height], sizes[href.replace(/^(\.\.\/)+/, '')])
      assert.match(inner, /<figcaption><span class="gallery-caption">[^<]+<\/span> <span class="gallery-credit">/)
      assert.equal(data['@type'], 'ImageObject')
      assert.ok(data.contentUrl.startsWith('https://openflight.design/assets/book/preview/'))
      assert.deepEqual(data.creator, { '@type': 'Organization', name: 'Open Flight' })
      assert.equal(data.copyrightNotice, '© Open Flight')
      assert.ok(data.acquireLicensePage.endsWith(lang === 'en' ? '/use/' : `/${lang}/use/`), data.acquireLicensePage)
      assert.equal(data.inLanguage, lang)
    }
  }
})

test('chapter photographs carry their credit and licence', () => {
  for (const route of ['nature', 'space', 'flying-objects/paper-balloons']) {
    const photos = figures(renderProduct(route, 'en'))
    assert.ok(photos.length > 3, route)
    for (const { inner, data } of photos) {
      assert.match(inner, /<img src="[^"]+" alt="[^"]+" width="\d+" height="\d+"/, route)
      assert.match(inner, /<a class="credit" href="https:\/\/[^"]+"/, route)
      assert.ok(Object.values(licenseUrls).includes(data.license), `${route}: ${data.license}`)
      if (data.license === licenseUrls['Public domain']) {
        assert.equal(data.creator, undefined)
        assert.equal(data.copyrightNotice, 'Public domain')
      } else {
        assert.ok(data.creator.name && data.creditText.includes(data.creator.name))
        if (data.creator.name === 'SpaceX') assert.equal(data.creator['@type'], 'Organization')
      }
      assert.ok(data.creditText && data.caption && data.acquireLicensePage.startsWith('https://'), route)
    }
  }
})

test('model pages show their picture with credit and licence', () => {
  const plane = figures(renderProduct('airplanes/boeing-747', 'en'))[1]
  assert.match(plane.inner, /alt="Boeing 747-121"/)
  assert.match(plane.inner, /Drawing © Open Flight/)
  const ring = figures(renderProduct('flying-objects/ring', 'en'))[0]
  assert.match(ring.inner, /Open Flight, after the ring glider activity by NASA\/JPL Education\. openflight\.design\/flying-objects\/ring\/ · CC BY-NC 4\.0/)
  assert.equal(ring.data.license, 'https://creativecommons.org/licenses/by-nc/4.0/')
  const butterfly = figures(renderProduct('butterflies/monarch', 'es'))[0]
  assert.deepEqual(butterfly.data.creator, { '@type': 'Person', name: 'JamesDeMers' })
  assert.equal(butterfly.data.copyrightNotice, 'CC0 1.0 Universal')
  assert.equal(butterfly.data.license, licenseUrls.CC0)
})

test('A1–A4 show a credited photograph of the real aircraft before the drawing; A5–A8 keep the drawing', () => {
  const photos = {
    'boeing-747': ['Boeing 747', 'Steve001', 'Pixabay Content License'],
    'douglas-dc3': ['Douglas DC-3', 'TitusStaunton', 'Pixabay Content License'],
    'ilyushin-il62': ['Ilyushin Il-62', 'Leremin', 'CC BY-SA 4.0'],
    'tupolev-tu144': ['Tupolev Tu-144', 'Nik Oak', 'Pexels License'],
  }
  for (const [model, [name, author, license]] of Object.entries(photos)) for (const lang of ['en', 'es', 'ru']) {
    const html = renderProduct('airplanes/' + model, lang)
    const why = html.slice(html.indexOf('plate-why-grid'))
    const [photo, drawing] = figures(why)
    assert.match(photo.inner, new RegExp(`href="(?:\\.\\./)+assets/origins/${model}\\.webp" data-gallery="plate"`), `${model} ${lang}`)
    assert.match(drawing.inner, new RegExp(`href="(?:\\.\\./)+assets/planes/field/${model}\\.svg" data-gallery="plate"`), `${model} ${lang}`)
    assert.match(photo.inner, new RegExp(`<span translate="no">${name}</span> · `), `${model} ${lang} keeps the type name in English`)
    assert.match(photo.inner, new RegExp(`translate="no">${author}</a> · <a rel="license" href="https://[^"]+" lang="en">${license}</a>`))
    assert.equal(photo.data.license, licenseUrls[license])
    assert.equal(photo.data.creditText, `${author} · ${license}`)
    assert.deepEqual(photo.data.creator, { '@type': 'Person', name: author })
    assert.equal(photo.data.copyrightNotice, author)
    assert.equal(photo.data.description, copy['alt.photo.' + model][lang])
    assert.ok(photo.data.acquireLicensePage.startsWith('https://'), model)
    assert.ok(why.indexOf('plate-origin-stack') < why.indexOf('<h3>'), `${model} ${lang}: both pictures share the first column`)
  }
  for (const model of ['red-dart', 'shaheen-shin', 'crescent-boomerang', 'sky-king']) {
    const html = renderProduct('airplanes/' + model, 'en')
    const pictures = figures(html.slice(html.indexOf('plate-why-grid'), html.indexOf('</section>', html.indexOf('plate-why-grid'))))
    assert.equal(pictures.length, 1, model)
    assert.match(pictures[0].inner, /Drawing © Open Flight/, model)
  }
})

test('pages without pictures do not load the gallery', () => {
  for (const route of ['contact', 'use', 'teachers']) assert.ok(!renderProduct(route, 'en').includes('gallery-ui'), route)
})

test('the lightbox stays small', () => {
  const size = name => statSync(new URL('apps/editor/' + name, root)).size
  assert.ok(size('lightbox.js') < 9000, 'lightbox.js ' + size('lightbox.js'))
  assert.ok(size('lightbox.css') < 5000, 'lightbox.css ' + size('lightbox.css'))
})
