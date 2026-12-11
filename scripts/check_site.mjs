// Verify the generated site before it can trigger a production build.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { workshopHome } from '../apps/editor/assets/workshop-address.js'
import { languageAlternates, sitemapRoutes } from '../apps/editor/site-pages.js'
import { publicPath, siteLocales } from '../apps/editor/site-navigation.js'
import { balloonGuidePath, balloonRoute } from '../apps/editor/book/chapters/paper-balloons.js'
import { workshopRoutes } from '../apps/editor/workshops.js'
import { organizationRoutes, printableRoutes } from '../apps/editor/organizations.js'
import { localePath, sourcePages, webLocales } from './localize_site.mjs'
import { assertNoPlaceholders, findPlaceholders } from './placeholders.mjs'

const args = process.argv.slice(2)
const output = resolve(args.find(arg => !arg.startsWith('--')) ?? 'dist/site')
// A review build may show undecided commercial terms; the release check (public CI) refuses them.
if (args.includes('--release')) assertNoPlaceholders(output)
const placeholders = findPlaceholders(output).length
const sitemap = readFileSync(join(output, 'sitemap.xml'), 'utf8')
assert.match(readFileSync(join(output, 'robots.txt'), 'utf8'), /^Sitemap: https:\/\/openflight\.design\/sitemap\.xml$/m)
const agentGuide = readFileSync(join(output, 'llms.txt'), 'utf8')
assert.match(agentGuide, /^# Open Flight$/m)
assert.ok(agentGuide.includes(workshopHome + 'print/manifest.json'))
const mapModule = readFileSync(join(output, 'model-map.js'), 'utf8')
assert.match(mapModule, /['"]\.\/assets\/copy\/model-map\.json\?v=[a-f0-9]{12}['"] with \{ type: ['"]json['"] \}/)
assert.ok(existsSync(join(output, 'assets/copy/model-map.json')))
const titles = new Set()
const descriptions = new Set()
// Print & Play pages are written by scripts/build_print_and_play.mjs.
const routes = ['home', ...sitemapRoutes, 'print']
const indexed = [...sitemap.matchAll(/<url><loc>([^<]+)<\/loc>(.*?)<\/url>/g)]
const webRelease = existsSync(join(output, 'assets/copy/web'))
assert.equal(indexed.length, routes.length * (siteLocales.length + (webRelease ? webLocales.length : 0)))
const sitemapEntries = new Map(indexed.map(([, url, alternates]) => [url, alternates]))

function checkLocalResource(path, canonical, product) {
  const url = new URL(path, canonical)
  if (url.origin !== new URL(workshopHome).origin) return
  let relative = decodeURIComponent(url.pathname.slice(1))
  if (!relative || relative.endsWith('/')) relative += 'index.html'
  if (relative === 'es' || relative === 'ru') relative += '.html'
  const file = join(output, relative)
  assert.ok(existsSync(file) && statSync(file).isFile(), `${canonical} references missing ${relative}`)
  if (product && url.pathname === new URL(canonical).pathname && url.hash)
    assert.ok(url.hash === '#main' || ids.has(decodeURIComponent(url.hash.slice(1))), `${canonical} links to a missing anchor ${url.hash}`)
}
let ids = new Set()
for (const [, href] of agentGuide.matchAll(/\]\((https?:\/\/[^)]+)\)/g))
  checkLocalResource(href, workshopHome, false)

for (const route of routes) {
  for (const lang of siteLocales) {
    const path = publicPath(route, lang)
    const file = route === 'home' && lang !== 'en' ? path + '.html' : path + 'index.html'
    const document = readFileSync(join(output, file), 'utf8')
    const canonical = workshopHome + path
    const got = { alternates: {}, headings: 0, menu: 0, resources: [], crumbs: 0, externalScripts: 0 }
    new HTMLRewriter()
      .on('html', { element: el => { got.lang = el.getAttribute('lang') } })
      .on('title', { text: part => { got.title = (got.title ?? '') + part.text } })
      .on('meta[name=description]', { element: el => { got.description = el.getAttribute('content') } })
      .on('meta[name=robots]', { element: el => { got.robots = el.getAttribute('content') } })
      .on('link[rel=canonical]', { element: el => { got.canonical = el.getAttribute('href') } })
      .on('link[rel=alternate][hreflang]', { element: el => { got.alternates[el.getAttribute('hreflang')] = el.getAttribute('href') } })
      .on('link[rel=alternate][type="text/plain"]', { element: el => { got.agentGuide = el.getAttribute('href') } })
      .on('main h1', { element: () => { got.headings++ } })
      .on('.mast .workshop-menu a', { element: () => { got.menu++ } })
      .on('.breadcrumbs li[aria-current=page]', { element: () => { got.crumbs++ } })
      .on('a[href], link[rel=stylesheet]', { element: el => { got.resources.push(el.getAttribute('href')) } })
      .on('img[src], script[src]', { element: el => {
        got.resources.push(el.getAttribute('src'))
        if (el.tagName === 'script') got.externalScripts++
      } })
      .transform(document)
    assert.equal(got.lang, lang, canonical)
    assert.equal(got.canonical, canonical)
    assert.equal(got.headings, 1, canonical)
    assert.ok(got.menu >= 8, canonical + ' is missing the prerendered menu')
    assert.ok(got.description?.length > 30 && !descriptions.has(got.description), canonical + ' needs a distinct description')
    assert.ok(got.title?.includes('Open Flight') && !titles.has(got.title), canonical + ' needs a distinct title')
    assert.ok(!got.robots?.includes('noindex'), canonical)
    descriptions.add(got.description)
    titles.add(got.title)
    const extra = webRelease ? webLocales.map(locale => [locale, workshopHome + localePath(locale) + '/' +
      (route === 'home' ? '' : route + '/')]) : []
    assert.deepEqual(got.alternates, Object.fromEntries([...languageAlternates(route), ...extra]), canonical)
    if (route === 'home') assert.equal(got.agentGuide, workshopHome + 'llms.txt', canonical)
    if (route === 'home' || route === 'flying-objects')
      assert.ok(got.resources.some(href => href.endsWith(publicPath(balloonRoute, lang))), canonical + ' needs the paper balloon link')
    assert.ok(sitemapEntries.has(canonical), canonical + ' is missing from the sitemap')
    for (const [locale, href] of [...languageAlternates(route), ...extra])
      assert.ok(sitemapEntries.get(canonical).includes(`hreflang="${locale}" href="${href}"`), canonical)
    if (route !== 'home' && route !== 'print') {
      // Every page loads the navigation script; a plate adds its own.
      const isPlate = route.includes('/') && route !== balloonRoute && !workshopRoutes.includes(route) && !organizationRoutes.includes(route)
      assert.equal(got.externalScripts, (webRelease ? 1 : 0) +
        (route === 'contact' ? 3 : isPlate || route === 'contest-scorecard' || workshopRoutes.includes(route) || printableRoutes.includes(route) ? 2 : 1), canonical + ' unexpected script count')
      if (workshopRoutes.includes(route)) {
        assert.ok(document.includes('data-print-page') && document.includes('workshop-tally'), canonical + ' needs the printable team log')
        assert.ok(got.resources.some(href => href.includes('print/singles/')), canonical + ' needs its build sheet')
      }
      if (route === 'teachers') {
        for (const route of workshopRoutes)
          assert.ok(got.resources.some(href => new URL(href, canonical).href === workshopHome + publicPath(route, lang)), canonical + ' missing ' + route)
        for (const id of ['A4', 'F2', 'F1', 'B1']) for (const paper of ['a4', 'letter'])
          assert.ok(got.resources.some(href => href.endsWith(`print/singles/${id}-${paper}-${lang}.pdf`)), canonical + ' missing classroom packet')
      }
      if (route === 'contact') assert.match(document, /class="cf-turnstile"[^>]+data-size="compact"/, canonical)
      if (route === 'contest-scorecard') {
        assert.ok(document.includes('data-print-scorecard') && document.includes('chapter-log'), canonical)
        assert.ok(got.resources.some(href => new URL(href, canonical).href === workshopHome + publicPath('contests', lang) + '#your-contest'), canonical)
      }
      if (route === 'contests')
        assert.ok(got.resources.some(href => new URL(href, canonical).href === workshopHome + publicPath('contest-scorecard', lang)), canonical)
      if (isPlate) {
        assert.ok(document.includes('data-plate-page=') && document.includes('plate-page.js'), canonical)
        assert.ok(got.resources.some(path=>path.includes('.pdf')), canonical+' needs a printable fallback')
      }
      if (route === balloonRoute) {
        assert.equal([...document.matchAll(/class="step-number"/g)].length, 6, canonical + ' must show all folding steps')
        for (const paper of ['A4', 'US_LETTER'])
          assert.ok(got.resources.some(path => path.endsWith(balloonGuidePath(paper, lang))), canonical + ' needs its localized printable')
      }
      assert.equal(got.crumbs, 1, canonical)
      const json = document.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1]
      const trail = JSON.parse(json)
      assert.equal(trail['@type'], 'BreadcrumbList')
      assert.equal(trail.itemListElement.at(-1)?.item, canonical)
      assert.ok(trail.itemListElement.every((item, index) => item.position === index + 1 && sitemapEntries.has(item.item)), canonical)
    }
    ids = new Set([...document.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]))
    for (const resource of got.resources) checkLocalResource(resource, canonical, route !== 'home')
  }
}
if (webRelease) {
  for (const locale of webLocales) {
    const prefix = localePath(locale) + '/'
    for (const file of sourcePages(output)) {
      const path = file.replace(/(^|\/)index\.html$/, '$1')
      const canonical = workshopHome + prefix + path
      const html = readFileSync(join(output, prefix + file), 'utf8')
      assert.match(html, new RegExp(`<html[^>]+lang="${locale}"`), canonical)
      assert.ok(!html.includes('>undefined<'), canonical + ' contains unresolved copy')
      if (sitemapEntries.has(canonical)) {
        assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`), canonical)
        const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)]
        assert.equal(alternates.length, siteLocales.length + webLocales.length + 1, canonical)
        for (const [, code, href] of alternates) {
          assert.ok(sitemapEntries.get(canonical).includes(`hreflang="${code}" href="${href}"`), canonical)
          assert.ok(sitemapEntries.has(href), canonical + ' alternate missing from sitemap ' + href)
        }
      }
      const links = new HTMLRewriter().on('a[href],form[action]', { element(el) {
        const link = el.getAttribute(el.tagName === 'form' ? 'action' : 'href')
        if (link && (link.startsWith('/' + prefix) || link.startsWith('/print/') || link.startsWith('/library/')))
          checkLocalResource(link.replaceAll('&amp;', '&'), canonical, false)
      } })
      links.transform(html)
    }
  }
}
// The design catalog for agents and apps (scripts/build_agent_api.mjs): parseable, licensed,
// credited, and linking only to files in this build.
const readJson = path => JSON.parse(readFileSync(join(output, path), 'utf8'))
const { models } = readJson('api/v1/models.json')
const { files: printFiles } = readJson('print/manifest.json')
assert.equal(models.length, 14)
for (const id of ['A4', 'F2']) for (const paper of ['a4', 'letter']) for (const lang of siteLocales)
  assert.equal(printFiles[`singles/${id}-${paper}-${lang}.pdf`]?.pages, 2, 'The classroom packet needs a build sheet and a guide')
assert.ok(agentGuide.includes(workshopHome + 'api/v1/models.json'), 'llms.txt must point at the design catalog')
for (const item of models) {
  const detail = readJson('api/v1/models/' + item.slug + '.json')
  assert.equal(detail.license, 'CC-BY-NC-4.0', item.slug)
  for (const lang of siteLocales) {
    assert.ok(detail.credit[lang].includes('Open Flight') && detail.credit[lang].includes('CC BY-NC 4.0'), item.slug + ' credit ' + lang)
    if (item.slug === 'samara') for (const paper of ['A4', 'US_LETTER'])
      assert.equal(detail.printable[paper][lang], detail.printAndPlay.single[paper][lang], 'Maple Spinner should default to the single-model packet')
    for (const url of [detail.page[lang], detail.printable.A4[lang], detail.printable.US_LETTER[lang], detail.printAndPlay.single.A4[lang], detail.image])
      checkLocalResource(url, workshopHome, false)
  }
  const page = readFileSync(join(output, publicPath(item.chapter + '/' + item.slug, 'en') + 'index.html'), 'utf8')
  assert.ok(page.includes('"@type":"HowTo"') && page.includes('rel="license"') && page.includes('data-credit-text'), item.slug + ' needs its licence and credit')
}
for (const path of ['api/v1/index.json', 'api/v1/openapi.json', '.well-known/api-catalog']) readJson(path)
assert.match(readFileSync(join(output, '_headers'), 'utf8'), /\/api\/v1\/\*\n\s+Access-Control-Allow-Origin: \*/)
assert.match(readFileSync(join(output, 'llms-full.txt'), 'utf8'), /^## A1 /m)
console.log(`${sitemapEntries.size} localised indexable pages have matching metadata, crawlable navigation and valid release links; the design catalog lists ${models.length} licensed designs`)
if (placeholders) console.log(`Review build: ${placeholders} commercial placeholders remain. The release check (--release) will refuse this site until Kevin decides them.`)
