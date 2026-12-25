// Browser check of the book page, home band and pre-order message: bun scripts/check_book_page.mjs <site> | --live
import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { join } from 'node:path'
import { offer } from './book_page.mjs'
const live = process.argv.includes('--live'), root = process.argv[2] || 'dist/site', shots = process.env.W
const server = live ? null : Bun.serve({ port: 0, hostname: '127.0.0.1', async fetch(req) {
  const p = decodeURIComponent(new URL(req.url).pathname)
  if (p.includes('..')) return new Response('', { status: 400 })
  for (const f of p.endsWith('/') ? [p + 'index.html'] : [p, p + '.html']) if (await Bun.file(join(root, f)).exists()) return new Response(Bun.file(join(root, f)))
  return new Response('', { status: 404 })
} })
const base = live ? 'https://openflight.design' : server.url.origin
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
const bad = []
await Promise.all(Object.keys(offer.copy).map(async lang => {
  const dir = lang === 'en' ? '/' : '/' + lang.toLowerCase() + '/', home = ['es', 'ru'].includes(lang) ? '/' + lang : dir
  const p = await browser.newPage({ reducedMotion: 'reduce' })
  p.on('pageerror', e => bad.push([lang, e.message]))
  p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base)) bad.push([r.status(), r.url()]) })
  for (const [name, url] of [['book', dir + 'flight-book/'], ['home', home]]) for (const width of [320, 390, 768, 1280]) {
    await p.setViewportSize({ width, height: 900 })
    await p.goto(base + url, { waitUntil: 'domcontentloaded' })
    await p.evaluate(async () => { for (const i of document.querySelectorAll('img[src*="book-offer"]')) { i.loading = 'eager'; await i.decode() } await document.fonts.ready })
    const [sw, h1] = await p.evaluate(() => [document.documentElement.scrollWidth, document.querySelectorAll('h1').length])
    if (sw > width + 1 || h1 !== 1) bad.push([url, width, sw, h1])
    if (shots && (width === 1280 || width === 390) && ['en', 'ru', 'de', 'ja'].includes(lang)) {
      if (name === 'home') await p.locator('#book').screenshot({ path: `${shots}/${lang}-home-${width}.png` })
      else await p.screenshot({ path: `${shots}/${lang}-book-${width}.png`, fullPage: true })
    }
  }
  await p.goto(base + dir + 'flight-book/')
  assert.equal(await p.locator('.look-inside li').count(), 9)
  await p.locator('.gallery-link').first().click()
  await p.waitForFunction(() => document.querySelector('dialog.lightbox')?.open)
  await p.keyboard.press('Escape')
  const own = await p.evaluate(() => [...document.querySelectorAll('main img[src*="book-offer"]')].map(i => i.getAttribute('src')))
  assert(own.length === 10 && own.every(s => s.endsWith(`-${lang.toLowerCase()}.webp`)), lang + ' shows another edition')
  const pdf = await p.request.get(base + await p.locator('.product-hero a[href$=".pdf"]').getAttribute('href'))
  assert(pdf.ok())
  await p.locator('.product-hero .tf-go').first().click()
  if (!offer.payment) {
    await p.waitForURL('**/contact/?topic=copy', { waitUntil: 'domcontentloaded' })
    await p.waitForFunction(() => document.querySelector('#contact-message').value.length > 20)
    const [topic, message] = await p.evaluate(() => [document.querySelector('#contact-topic').value, document.querySelector('#contact-message').value])
    assert.equal(topic, 'copy'); assert(message.split('\n').length === 4 && /24[.,]90/.test(message), message)
  }
  await p.close()
}))
await browser.close(); server?.stop(true)
assert.deepEqual(bad, [])
console.log('Book page: 10 languages, 4 widths, gallery, sample and pre-order form pass')
