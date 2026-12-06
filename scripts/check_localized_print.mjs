import assert from 'node:assert/strict'
import { existsSync, mkdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { PDFDocument, PDFName } from 'pdf-lib'
import { chromium } from 'playwright-core'
import { localePath, webLocales } from './localize_site.mjs'

const root = resolve(process.argv[2] ?? 'dist/site')
const proofs = process.env.OPEN_FLIGHT_PROOFS
if (proofs) mkdirSync(proofs, { recursive: true })
const server = Bun.serve({
  port: 0, hostname: '127.0.0.1',
  fetch(request) {
    let path = join(root, new URL(request.url).pathname)
    if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html')
    return existsSync(path) ? new Response(Bun.file(path)) : new Response('Missing', { status: 404 })
  },
})
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
const origin = server.url.origin
try {
  const page = await browser.newPage({ acceptDownloads: true, viewport: { width: 390, height: 844 } })
  await page.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort())
  const failures = []
  page.on('pageerror', error => failures.push(error.message))
  for (const locale of webLocales) {
    const slug = localePath(locale)
    const manifest = await Bun.file(join(root, 'downloads', slug, 'manifest.json')).json()
    assert.equal(manifest.locale, locale)
    for (const path of new Set([...Object.values(manifest.links), ...Object.values(manifest.lessons)]))
      assert.ok(existsSync(join(root, path)), `${locale}: ${path}`)

    await page.goto(`${origin}/${slug}/flight-book/`)
    assert.equal(await page.locator('html').getAttribute('lang'), locale)
    const sample = manifest.links['/assets/book/samples/flight-book-A4-en.pdf']
    assert.equal(await page.locator(`a[href="${sample}"]`).count(), 1)
    assert.equal(await page.locator('.web-pdf-language').count(), 0)
    assert.equal((await page.request.get(origin + sample)).status(), 200)
    const kit = manifest.links['/agents/example/kit.zip']
    await page.goto(`${origin}/${slug}/agents/`)
    assert.ok(await page.locator(`a[href="${kit}"]`).count())

    await page.goto(`${origin}/${slug}/print/#add=A4`)
    const added = page.locator('[data-plate="B2"]')
    if (await added.getAttribute('aria-pressed') !== 'true') await added.click()
    await page.locator('#paper').selectOption('US_LETTER')
    const receive = page.waitForEvent('download')
    await page.locator('#get').click()
    const download = await receive
    assert.ok(download.suggestedFilename().endsWith(`-${locale}.pdf`))
    const combined = await PDFDocument.load(await Bun.file(await download.path()).arrayBuffer())
    assert.equal(combined.catalog.get(PDFName.of('Lang')).decodeText(), locale)
    assert.ok(combined.getPageCount() >= 4)

    const pilot = locale === 'ja' ? '山田はな' : locale === 'zh-Hans' ? '李明' : ''
    await page.goto(`${origin}/${slug}/book.html#${new URLSearchParams({ m: 'tupolev-tu144,monarch-k3', paper: 'a4', activities: 'ring', pilot })}`)
    await page.locator('.history-panel > summary').click()
    const map = page.locator('.of-model-map')
    assert.equal(await map.locator('.of-model-map__pin').count(), 16)
    const list = map.locator('.of-model-map__list')
    if (await list.getAttribute('open') === null) await list.locator('summary').click()
    for (const object of ['ring', 'samara', 'tandem']) {
      await list.locator(`.of-model-map__option[data-story="${object}"]`).click()
      assert.equal(await map.locator(`.of-model-map__pin[data-story="${object}"]`).getAttribute('aria-pressed'), 'true')
    }
    const bookDownload = page.waitForEvent('download', { timeout: 90_000 })
    await page.locator('#download-book').click()
    const book = await bookDownload
    const pdf = await PDFDocument.load(await Bun.file(await book.path()).arrayBuffer())
    assert.equal(pdf.catalog.get(PDFName.of('Lang')).decodeText(), locale)
    assert.ok(pdf.getPageCount() >= 8)
    assert.ok(Math.abs(pdf.getPage(0).getWidth() - 595.28) < 1)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    if (proofs) await book.saveAs(join(proofs, `custom-book-${locale}.pdf`))
    assert.deepEqual(failures, [], locale)
    console.log(`${locale}: sample, kit, custom set, map and ${pdf.getPageCount()}-page custom book passed`)
  }
  const index = await Bun.file(join(root, 'api/v1/index.json')).json()
  assert.deepEqual(index.languages, ['en', 'es', 'ru', ...webLocales])
  await page.setViewportSize({ width: 1400, height: 900 })
  await page.goto(`${origin}/ja/book.html`)
  await page.locator('.history-panel > summary').click()
  for (const object of ['ring', 'samara', 'tandem']) {
    const pin = page.locator(`.of-model-map__pin[data-story="${object}"]`)
    await pin.click()
    assert.equal(await pin.getAttribute('aria-pressed'), 'true')
  }
} finally {
  await browser.close()
  server.stop(true)
}
