// The book page, the home band and the pre-order message, in ten languages.
// Runs last on a built site (app_site.mjs calls it), or alone: bun scripts/book_page.mjs <site>
// Prices and words: apps/editor/assets/book-offer/offer.json. While `payment` is null a pre-order is a
// message with no payment. To take money set `payment` to one Stripe Payment Link that asks for the language of the
// book, and publish /legal/. Each language is its own edition, with its own cover, pages, sample and ISBN.
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'
import { fileURLToPath } from 'node:url'
const source = fileURLToPath(new URL('../apps/editor/assets/book-offer', import.meta.url))
export const offer = JSON.parse(readFileSync(join(source, 'offer.json'), 'utf8'))
const domain = 'https://openflight.design'
const safe = t => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const plain = html => html.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '')
const asset = '/assets/book-offer/'
const route = lang => lang === 'en' ? '/' : '/' + lang.toLowerCase() + '/'
const money = (n, lang) => new Intl.NumberFormat(lang, { style: 'currency', currency: offer.currency }).format(n)
const arrow = '<span aria-hidden="true"> →</span>'
const go = (href, label) => `<a class="tf-go" href="${href}">${safe(label)}${arrow}</a>`
const text = (href, label) => `<a class="tf-text" href="${href}">${safe(label)}${arrow}</a>`
// Order in the gallery. `ch` takes the chapter's title, `cap` a caption of its own.
const spreads = [
  ['ch1', { ch: 0 }], ['nose', { cap: 1 }], ['glide', { cap: 2 }], ['ch3', { ch: 2 }], ['wings', { cap: 3 }], ['ch5', { ch: 4 }],
  ['climb', { cap: 0 }], ['moon', { ch: 6, credit: 'NASA/James B. Irwin' }], ['mars', { ch: 6, credit: 'NASA/JPL-Caltech/MSSS · COD Newsroom, CC BY 2.0' }],
]
const size = [1600, 1132]

function buy(lang, c) {
  const paid = offer.payment, links = go(paid || route(lang) + 'contact/?topic=copy', c.cta)
  return `<p class="bo-price"><strong>${money(offer.price, lang)}</strong> ${safe(c.priceNote.replace('{full}', money(offer.full, lang)))}</p>
      <div class="tf-actions">${links}${text(asset + `sample-${lang.toLowerCase()}.pdf`, c.sample + ' · PDF')}</div>
      <p class="tf-muted">${safe(paid ? c.paidNote : c.ctaNote)}</p>`
}

function figure([id, { ch, cap, credit }], c, lang, own, terms) {
  const l = lang.toLowerCase(), src = `${asset}${id}-${l}.webp`, label = ch === undefined ? c.caps[cap] : c.chapters[ch]
  const data = { '@context': 'https://schema.org', '@type': 'ImageObject', contentUrl: domain + src, encodingFormat: 'image/webp', width: size[0], height: size[1],
    description: label, caption: label, creditText: credit ? own + ' · ' + credit : own, copyrightNotice: '© Open Flight', license: domain + terms.href, acquireLicensePage: domain + terms.href,
    inLanguage: lang, creator: { '@type': 'Organization', name: 'Open Flight' } }
  return `<li><figure class="gallery-figure look-page"><a class="gallery-link" href="${src}" data-gallery="book-look"><img src="${src}" alt="${safe(label)}" width="${size[0]}" height="${size[1]}" loading="lazy" decoding="async"></a><figcaption><span class="gallery-caption">${safe(label)}</span> <span class="gallery-credit"><span>${safe(data.creditText)}</span> · <a href="${terms.href}">${terms.label}</a></span></figcaption></figure><script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script></li>`
}

export function bookPage(root) {
  const read = p => readFileSync(join(root, p), 'utf8'), write = (p, t) => writeFileSync(join(root, p), t)
  if (offer.payment) {
    assert.match(offer.payment, /^https:\/\/buy\.stripe\.com\/\w+$/, 'Payment needs a live Stripe link')
    assert(existsSync(join(root, 'legal/index.html')), 'Publish the seller’s legal notice before taking payment')
  }
  cpSync(source, join(root, asset), { recursive: true })
  const css = `<link rel="stylesheet" href="${asset}book-offer.css">`
  const swap = (s, re, to, what) => { assert(re.test(s), 'Not found: ' + what); return s.replace(re, () => to) }
  for (const [lang, c] of Object.entries(offer.copy)) {
    const dir = route(lang), l = lang.toLowerCase(), file = dir + 'flight-book/index.html'
    let s = read(file)
    const title = plain(s.match(/<h1>([\s\S]*?)<\/h1>/)[1]), available = s.match(/<nav class="available-in"[\s\S]*?<\/nav>/)[0]
    const credit = s.match(/<span class="gallery-credit"><span>([^<]*)<\/span> · <a href="[^"]*">([^<]*)<\/a>/)
    const own = credit[1].split(' · ')[0], terms = { href: dir + 'use/', label: credit[2] }
    const fold = dir + 'print/'
    s = swap(s, /<main[\s\S]*?<\/main>/, `<main id="main" class="wrap product-page">
  <section class="product-hero">
    <div><p class="eyebrow">${safe(c.eyebrow)}</p><h1>${title}</h1>
      <p class="plate-lineage">${safe(c.sub)}</p>
      <p class="lede">${safe(c.lede)}</p>
      ${buy(lang, c)}
      ${available}</div>
    <div class="product-art book-cover-art bo-cover"><img src="${asset}cover-${l}.webp" alt="${safe(title)}" width="900" height="1273" decoding="async"></div>
  </section>
  <section class="book-look" aria-labelledby="look-title"><h2 id="look-title">${safe(c.look)}</h2><p class="hint">${safe(c.lookNote)}</p>
    <ol class="look-inside bo-look">${spreads.map(x => figure(x, c, lang, own, terms)).join('')}</ol></section>
  <section class="book-inside" aria-labelledby="inside-title"><h2 id="inside-title">${safe(c.inside)}</h2>
    <ol class="book-chapters">${c.chapters.map((t, i) => `<li><span class="contents-number">${i + 1}</span><div><strong>${safe(t)}</strong></div></li>`).join('')}</ol></section>
  <section class="book-edition"><dl class="plate-glance">${c.facts.map(([k, v]) => `<div><dt>${safe(k)}</dt><dd>${safe(v)}</dd></div>`).join('')}</dl>
    ${buy(lang, c)}</section>
  <section class="book-now"><p>${safe(c.free)} ${text(fold, c.freeLink)}</p><p class="tf-muted">${safe(c.fleet)}</p></section>
</main>`, 'main')
    // Old page pictures leave the head data with the old main; describe the book itself instead.
    // ISBNs belong to one language and one binding each. Leave them null until the agency assigns them.
    const org = { '@type': 'Organization', name: 'Open Flight', url: domain + '/' }
    const editions = Object.entries(offer.copy).map(([code, { title: name }]) => ({ '@type': 'Book', name, inLanguage: code, bookFormat: 'https://schema.org/Paperback',
      numberOfPages: 96, image: `${domain}${asset}cover-${code.toLowerCase()}.webp`, ...(offer.isbn[code] ? { isbn: offer.isbn[code] } : {}),
      potentialAction: { '@type': 'ReadAction', target: `${domain}${asset}sample-${code.toLowerCase()}.pdf` } }))
    const book = { '@context': 'https://schema.org', '@type': 'Book', '@id': domain + '/flight-book/#book', name: c.title, inLanguage: lang, alternateName: editions.map(e => e.name).filter(n => n !== c.title), description: c.lede,
      image: `${domain}${asset}cover-${l}.webp`, author: org, publisher: org, copyrightHolder: org, copyrightYear: 2026, creativeWorkStatus: 'Forthcoming', typicalAgeRange: '8-12',
      audience: { '@type': 'PeopleAudience', suggestedMinAge: 8, suggestedMaxAge: 12 }, about: ['Paper airplanes', 'Flight', 'Science experiments'], url: domain + dir + 'flight-book/', workExample: editions }
    if (offer.payment) book.offers = { '@type': 'Offer', price: offer.price, priceCurrency: offer.currency, availability: 'https://schema.org/PreOrder', url: book.url }
    s = s.replace(/<script type="application\/ld\+json" data-book>[\s\S]*?<\/script>/, '').replaceAll(css, '')
      .replace('</head>', () => `<script type="application/ld+json" data-book>${JSON.stringify(book).replaceAll('<', '\\u003c')}</script>${css}</head>`)
    const meta = (name, value) => { s = swap(s, new RegExp(`(<meta (?:name|property)="${name}" content=")[^"]*"`), s.match(new RegExp(`<meta (?:name|property)="${name}" content="`))?.[0] + safe(value) + '"', name) }
    for (const n of ['description', 'og:description']) meta(n, c.band + ' ' + c.eyebrow + ', ' + money(offer.price, lang) + '.')
    meta('og:image', `${domain}${asset}share-${l}.jpg`)
    meta('og:image:alt', title)
    const extra = [['property', 'og:image:type', 'image/jpeg'], ['property', 'og:image:width', 1200], ['property', 'og:image:height', 630],
      ['name', 'twitter:title', title], ['name', 'twitter:description', c.band], ['name', 'twitter:image', `${domain}${asset}share-${l}.jpg`], ['name', 'twitter:image:alt', title]]
    s = s.replace(/<meta [^>]*data-book-meta>/g, '').replace('</head>', () => extra.map(([k, n, v]) => `<meta ${k}="${n}" content="${safe(v)}" data-book-meta>`).join('') + '</head>')
    const pageTitle = `${title} · ${c.eyebrow.split(' · ')[0]} · Open Flight`
    s = s.replace(/<title>[^<]*<\/title>/, () => `<title>${safe(pageTitle)}</title>`); meta('og:title', pageTitle)
    write(file, s)

    const home = ['es', 'ru'].includes(lang) ? '/' + lang + '.html' : dir + 'index.html'
    let h = read(home).replaceAll(css, '').replace('</head>', () => css + '</head>')
    const heading = h.match(/<h2 id="book-band-title">[\s\S]*?<\/h2>/)[0], langs = h.match(/<section class="book-band"[\s\S]*?(<nav class="available-in"[\s\S]*?<\/nav>)/)[1]
    h = swap(h, /<div class="book-band-copy">[\s\S]*?<\/figure>/, `<div class="book-band-copy">${heading}<p>${safe(c.band)}</p><p class="bo-price"><strong>${money(offer.price, lang)}</strong> ${safe(c.priceNote.replace('{full}', money(offer.full, lang)))}</p><div class="tf-actions">${go(dir + 'flight-book/', c.about)}${text(asset + `sample-${l}.pdf`, c.sample + ' · PDF')}</div>${langs}</div><figure class="spreads">
          <a class="spreads-pages" href="${dir}flight-book/" aria-label="${safe(c.about)}">${['ch1', 'wings', 'ch5'].map(id => `<img src="${asset}${id}-${l}.webp" alt="" width="1600" height="1132" loading="lazy" decoding="async">`).join('')}</a>
        </figure>`, 'home band')
    write(home, h)

    const contact = dir + 'contact/index.html'
    write(contact, swap(read(contact), /data-copy-message="[^"]*"/, `data-copy-message="${safe(c.message.replace('{price}', money(offer.price, lang))).replaceAll('\n', '&#10;')}"`, 'contact message'))
  }
  const entry = `- [The printed book, The Shape of Flight](${domain}/flight-book/): a 96-page illustrated A4 book for ages 8 to 12, in ten languages: ${Object.entries(offer.copy).map(([l, x]) => `${x.title} (${l})`).join(', ')}. Not printed yet. Pre-orders are requests at ${money(offer.price, 'en')} plus postage, with no payment now; ${money(offer.full, 'en')} after printing. Samples: ${domain}${asset}sample-<language>.pdf, for example ${domain}${asset}sample-en.pdf`
  const index = read('/llms.txt').replace(/^- \[The printed book, .*\n/m, '')
  write('/llms.txt', swap(index, /^- \[Work with Open Flight\]/m, entry + '\n- [Work with Open Flight]', 'llms.txt'))
  const app = '/app/index.html'
  write(app, read(app).replace('A picture book to fold along with. 96 pages, in English or Spanish.', offer.copy.en.band).replace(/The printed book is in preparation and cannot yet be ordered\.[^<]*<\/p><a href="\/flight-book\/">[^<]*<\/a>/,
    `${offer.copy.en.band} Pre-order it for ${money(offer.price, 'en')}.</p><a href="/flight-book/">${offer.copy.en.about} →</a>`))
  console.log('Book page, home band and pre-order message ready in ' + Object.keys(offer.copy).length + ' languages')
}
if (import.meta.main) bookPage(process.argv[2] || 'dist/site')
