import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { escapeHtml as e } from '../apps/editor/site-navigation.js'
import { plates } from '../apps/editor/book/catalog.js'
import { commercialRights, commercialStatus } from '../apps/editor/design-license.js'
import { evidenceCounts, organizationRoutes } from '../apps/editor/organizations.js'
import { productRoutes, renderProduct } from '../apps/editor/site-pages.js'
import { placeholderPattern } from '../scripts/placeholders.mjs'
import orgCopy from '../apps/editor/assets/copy/organizations.json' with { type: 'json' }

const records = ['A5', 'A6', 'A7', 'A8'].map(id => plates.find(plate => plate.id === id).model)

test('every design has exactly one commercial status, and the record planes are not available', () => {
  const listed = Object.values(commercialRights).flat()
  assert.deepEqual([...listed].sort(), plates.map(plate => plate.model).sort())
  assert.equal(new Set(listed).size, listed.length)
  for (const model of records) assert.equal(commercialStatus(model), 'not-available')
})

test('record-plane pages state credit and permission and offer no commercial route', () => {
  for (const lang of ['en', 'es', 'ru']) for (const model of records) {
    const html = renderProduct('airplanes/' + model, lang)
    assert.match(html, /class="record-status"/, model + ' ' + lang)
    assert.ok(!html.includes('organizations/licensing/'), model + ' ' + lang + ' links to licensing')
    assert.ok(!html.includes('?topic=other'), model + ' ' + lang)
  }
  // An available design asks through the licensing page.
  assert.ok(renderProduct('airplanes/tupolev-tu144', 'en').includes('organizations/licensing/'))
})

test('the licensing page lists record planes only as not available', () => {
  for (const lang of ['en', 'es', 'ru']) {
    const html = renderProduct('organizations/licensing', lang)
    const group = status => html.match(new RegExp(`data-commercial="${status}">([\\s\\S]*?)</div>`))[1]
    for (const model of records) {
      assert.ok(group('not-available').includes('/' + model + '/'), model)
      for (const status of ['available', 'after-source-check']) assert.ok(!group(status).includes('/' + model + '/'), model + ' in ' + status)
    }
    assert.ok(html.includes({ en: 'A watermarked sample is not permission to print.', es: 'Una muestra con marca de agua no es un permiso para imprimir.', ru: 'Образец с водяным знаком — не разрешение на печать.' }[lang]))
  }
})

test('each offer states its price in euros and no placeholder remains', () => {
  // Prices are the decision register defaults Kevin approved on 11 Dec 2026 (P1–P4, T1).
  for (const lang of ['en', 'es', 'ru']) for (const route of organizationRoutes) {
    const html = renderProduct(route, lang).replace(/<script[\s\S]*?<\/script>/g, '')
    assert.equal((html.match(placeholderPattern) ?? []).length, 0, route + ' ' + lang)
    if (!['organizations', 'evidence'].includes(route)) assert.match(html, /€\s?\d|\d\s?€/, route + ' ' + lang)
    assert.doesNotMatch(html, /[$£]\s?\d|\d\s?(?:USD|GBP)\b/, route + ' ' + lang)
  }
})

test('every contact link names a topic the form offers', () => {
  const offered = new Set([...renderProduct('contact', 'en').matchAll(/<option value="([^"]+)"/g)].map(match => match[1]))
  for (const topic of ['sponsor', 'academy', 'licence', 'unit', 'pilot', 'publishing']) assert.ok(offered.has(topic), topic)
  for (const route of productRoutes) for (const [, topic] of renderProduct(route, 'en').matchAll(/contact\/\?topic=([\w-]+)/g))
    assert.ok(offered.has(topic), route + ' links to unknown topic ' + topic)
})

test('the evidence page counts only reviewed real observations', () => {
  const session = { record_type: 'session_observation', evidence_kind: 'structured_group_observation', status: 'completed', is_example: false, review: { decision: 'accepted' } }
  const flight = { record_type: 'flight_test', evidence_kind: 'physical', status: 'completed', is_example: false, review: { decision: 'accepted' } }
  assert.deepEqual(evidenceCounts([
    session, flight,
    { ...session, is_example: true, evidence_kind: 'synthetic' },
    { ...session, review: { decision: 'pending' } },
    { ...session, status: 'planned' },
    { ...flight, evidence_kind: 'simulation' },
  ]), { sessions: 1, flights: 1 })
  assert.match(renderProduct('evidence', 'en'), /data-evidence-sessions="0"[\s\S]*No group session has been observed yet/)
  assert.match(renderProduct('evidence', 'en', '', { sessions: 2, flights: 0 }), /data-evidence-sessions="2"/)
})

test('paid sessions say F1 and F2 wait for a source check until both are cleared', () => {
  assert.notEqual(commercialStatus('ring'), 'available')
  for (const lang of ['en', 'es', 'ru']) {
    for (const route of ['organizations/academies', 'organizations/classroom-unit']) {
      assert.ok(renderProduct(route, lang).includes(orgCopy['org.sourceCheck'][lang]), route + ' ' + lang)
    }
  }
})

test('plate pages link the A4 and US Letter PDFs side by side, without JavaScript', () => {
  for (const lang of ['en', 'es', 'ru']) {
    const links = renderProduct('airplanes/tupolev-tu144', lang).match(/<p class="plate-paper-links">[\s\S]*?<\/p>/)?.[0] ?? ''
    assert.match(links, /-A4[^"]*\.pdf"/, lang)
    assert.match(links, /-(?:US_LETTER|Letter|letter)[^"]*\.pdf"/, lang)
  }
})

test('the pilot is an offer: who, what the host receives, what it needs, the cost and how to start', () => {
  for (const lang of ['en', 'es', 'ru']) {
    const html = renderProduct('evidence', lang)
    const facts = html.match(/aria-labelledby="pilot-offer-title">([\s\S]*?)<\/section>/)[1]
    for (const key of ['org.who', 'org.receive', 'org.needs', 'org.cost', 'org.start', 'pilot.who', 'pilot.cost', 'pilot.start'])
      assert.ok(facts.includes(orgCopy[key][lang]), key + ' ' + lang)
  }
})

test('Spanish and Russian pages link their own agent page', () => {
  for (const lang of ['es', 'ru']) assert.ok(renderProduct('organizations', lang).includes(`href="/${lang}/agents/"`), lang)
  assert.ok(renderProduct('organizations', 'en').includes('href="/agents/"'))
})

test('the branded-kit page shows fictional brands in the gallery, with credit and image data', () => {
  for (const lang of ['en', 'es', 'ru']) {
    const html = renderProduct('organizations/branded-kits', lang)
    const figures = [...html.matchAll(/<figure class="gallery-figure kit-figure">([\s\S]*?)<\/figure><script type="application\/ld\+json">([^<]+)<\/script>/g)]
    assert.equal(figures.length, 6, lang)
    assert.ok(html.includes('<template id="gallery-ui">'), lang)
    for (const [, inner, json] of figures) {
      assert.match(inner, /<a class="gallery-link" href="(?:\.\.\/)+assets\/branded-kits\/[\w-]+\.webp" data-gallery="branded-kits"><img [^>]*alt="[^"]{40,}" width="\d+" height="\d+" loading="lazy"/, lang)
      const data = JSON.parse(json)
      assert.equal(data['@type'], 'ImageObject')
      assert.ok([orgCopy['kits.credit.brand'][lang], orgCopy['kits.credit.placeholder'][lang]].includes(data.creditText), lang)
      assert.ok(inner.includes(data.creditText), lang)
      assert.ok(data.acquireLicensePage.includes('/organizations/licensing/'), lang)
    }
    assert.ok(html.includes(orgCopy['kits.galleryNote'][lang]), lang + ' says the brands are fictional')
  }
})

test('the branded-kit video loads nothing until it plays and never autoplays by itself', () => {
  const html = renderProduct('organizations/branded-kits', 'en')
  const video = html.match(/<video[^>]*>/)[0]
  for (const attr of ['controls', 'muted', 'loop', 'playsinline', 'preload="none"', 'data-motion-autoplay', 'poster="']) assert.ok(video.includes(attr), attr)
  assert.doesNotMatch(video, /\sautoplay/)
  assert.match(html, /<source src="[^"]+\.webm" type="video\/webm"><source src="[^"]+\.mp4" type="video\/mp4">/)
  const nav = readFileSync(new URL('../apps/editor/atlas-nav.js', import.meta.url), 'utf8')
  assert.match(nav, /prefers-reduced-motion: reduce/)
})

test('the branded-kit page uses the offer prices, asks through licence and sponsor, and stays honest', () => {
  for (const lang of ['en', 'es', 'ru']) {
    const html = renderProduct('organizations/branded-kits', lang)
    for (const key of ['terms.licensing.price', 'terms.sponsors.price']) assert.ok(html.includes(orgCopy[key][lang]), key + ' ' + lang)
    assert.match(html, /contact\/\?topic=licence/)
    assert.match(html, /contact\/\?topic=sponsor/)
    for (const key of ['kits.honest.0', 'kits.honest.1', 'kits.honest.2', 'kits.honest.3', 'kits.science']) assert.ok(html.includes(e(orgCopy[key][lang])), key + ' ' + lang)
  }
  // Visible words only: the alt text describes the render, the page copy makes no claim about sheet faces.
  const text = renderProduct('organizations/branded-kits', 'en').replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ')
  // Which face of the sheet becomes the wing tops is unsettled until a physical fold; say nothing about it.
  assert.doesNotMatch(text, /wing tops?|underside|double-sided|page 2/i)
  assert.doesNotMatch(text, /\b(?:flew|tested|measured|proven)\b/i)
  for (const lang of ['en', 'es', 'ru']) for (const route of ['organizations', 'organizations/licensing', 'organizations/sponsors'])
    assert.match(renderProduct(route, lang), /href="[./]*(?:es\/|ru\/)?organizations\/branded-kits\/"/, route + ' ' + lang + ' links to the branded-kit page')
})
