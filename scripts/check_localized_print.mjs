import assert from 'node:assert/strict'
import { existsSync, mkdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { PDFDocument, PDFName } from 'pdf-lib'
import { chromium } from 'playwright-core'
import { localePath, webLocales } from './localize_site.mjs'

const root = resolve(process.argv[2] ?? 'dist/site')
const { onRequest } = await import(pathToFileURL(join(root, 'functions/_maker-runtime/handler.js')).href)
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
async function maker(operation, input) {
  const response = await onRequest({ request: new Request(`${origin}/api/maker/v1/${operation}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
  }) })
  const result = await response.json()
  assert.equal(response.status, 200, JSON.stringify(result))
  return result
}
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

    const models = await maker('find_models', { language: locale })
    assert.equal(models.length, 14)
    const flyer = await maker('make_flyer', { model: 'A4', language: locale, keel_mm: 19, paper: 'US_LETTER', palette: ['#17385d', '#c6973e', '#70acc1'] })
    assert.equal(flyer.recipe.language, locale)
    for (const [file, text] of [['print.html', `<html lang="${locale}"`], ['back.svg', `xml:lang="${locale}"`], ['guide.html', `<html lang="${locale}"`]]) {
      const response = await onRequest({ request: new Request(flyer.files[file]) })
      assert.equal(response.status, 200, `${locale}: ${file}`)
      assert.ok((await response.text()).includes(text), `${locale}: ${file}`)
    }
    const fixed = await maker('make_flyer', { model: 'B1', language: locale, paper: 'US_LETTER' })
    assert.ok(new URL(fixed.files.pdf).pathname.startsWith(`/downloads/${slug}/`), locale)
    const fold = await maker('get_fold', { recipe: flyer.recipe, step: 2 })
    assert.ok(fold.action)
    assert.equal((await onRequest({ request: new Request(fold.diagram) })).status, 200)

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
    await page.goto(`${origin}/${slug}/book.html#${new URLSearchParams({ m: 'tupolev-tu144,monarch-k3', paper: 'a4', edge: 'whole', a: 'monarch:twilight', activities: 'ring', pilot })}`)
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

    await page.goto(`${origin}/${slug}/planes.html?model=boeing-747&paper=US_LETTER&edge=whole&keel=19&tips=7&livery=festival`)
    const design = await page.evaluate(() => openflight.call('openflight_get_model', { model: 'A1' }))
    assert.equal(typeof design.name, 'string', locale)
    assert.ok(design.printable.A4.includes(`/downloads/${slug}/`), locale)
    for (const [format, mark] of [['svg', `xml:lang="${locale}"`], ['guide', `<html lang="${locale}"`]]) {
      const file = await page.evaluate(format => openflight.call('openflight_plane_export', { format, deliver: 'return' }), format)
      assert.ok(file.text?.includes(mark), `${locale}: ${format}: ${file.error ?? 'missing language'}`)
    }
    for (const [kind, selector, dimensions] of [
      ['airplane', '.pdf:visible', [215.9, 279.4]], ['butterfly', '#download', [279.4, 215.9]],
    ]) {
      if (kind === 'butterfly') await page.goto(`${origin}/${slug}/costa.html?species=morpho&paper=US_LETTER&span=178&colors=twilight`)
      const received = page.waitForEvent('download', { timeout: 90_000 })
      await page.locator(selector).first().click()
      const file = await received
      assert.ok(file.suggestedFilename().endsWith(`-${locale}.pdf`))
      const sheet = await PDFDocument.load(await Bun.file(await file.path()).arrayBuffer())
      assert.equal(sheet.catalog.get(PDFName.of('Lang')).decodeText(), locale)
      const { width, height } = sheet.getPage(0).getSize()
      assert.ok(Math.abs(width * 25.4 / 72 - dimensions[0]) < 0.001)
      assert.ok(Math.abs(height * 25.4 / 72 - dimensions[1]) < 0.001)
      if (proofs) await file.saveAs(join(proofs, `${kind}-${locale}.pdf`))
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    }
    assert.deepEqual(failures, [], locale)
    console.log(`${locale}: sample, kit, custom set, map, custom book, lab exports and maker API passed`)
  }
  for (const locale of ['es', 'ru']) {
    for (const route of ['agents/', 'agents/example/guide.html', 'agents/example/print.html']) {
      const response = await page.goto(`${origin}/${locale}/${route}`)
      assert.equal(response.status(), 200)
      assert.equal(await page.locator('html').getAttribute('lang'), locale)
      if (route === 'agents/') assert.ok(await page.locator(`a[href^="/downloads/${locale}/"][href$=".zip"]`).count())
    }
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
