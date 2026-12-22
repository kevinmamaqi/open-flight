import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { productRoutes } from '../apps/editor/site-pages.js'
import { workshopHome } from '../apps/editor/assets/workshop-address.js'
import { escapeHtml as escape, languageNames, webLocales } from '../apps/editor/site-navigation.js'
import labels from '../apps/editor/assets/copy/web-interface.json' with { type: 'json' }

export { webLocales }
export const localePath = locale => locale.toLowerCase()
const existingLocales = ['en', 'es', 'ru']
const openGraphLocales = { es:'es_ES', ru:'ru_RU', 'pt-BR':'pt_BR', 'zh-Hans':'zh_CN', de:'de_DE', fr:'fr_FR', it:'it_IT', ja:'ja_JP', tr:'tr_TR' }
const domain = new URL(workshopHome).origin
const langPrefix = locale => locale === 'en' ? '' : '/' + localePath(locale)
const pageUrl = file => '/' + file.replace(/(^|\/)index\.html$/, '$1')

const entities = { amp: '&', lt: '<', gt: '>', apos: "'", quot: '"', nbsp: '\u00a0' }
const unescape = text => text.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|apos|quot|nbsp);/gi, (whole, entity) => {
  if (entity[0] !== '#') return entities[entity.toLowerCase()]
  const code = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1))
  return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole
})
const words = text => /\p{L}/u.test(text) && !/^(?:[\w.+-]+@\S+|https?:\/\/\S+|[\w./-]+\.(?:png|svg|html|json|pdf)|Open Flight)$/u.test(text)
const plain = ['alt', 'aria-label', 'aria-description', 'title', 'placeholder', 'data-sending', 'data-sent',
  'data-invalid', 'data-failed', 'data-challenge', 'data-copy-message']
const metadata = new Set(['description', 'og:title', 'og:description', 'twitter:title', 'twitter:description'])

/** Reuse the same text walk for the translator's input and the release build. */
export function transformCopy(html, translate) {
  html = html.replace(/(<noscript(?:\s[^>]*)?>)([\s\S]*?)(<\/noscript>)/gi,
    (_, open, contents, close) => open + transformCopy(contents, translate) + close)
  let excluded = 0
  const rw = new HTMLRewriter()
  rw.on('script,style,noscript,pre,code,kbd,math,[translate="no"],[lang]:not(html)', {
    element(el) {
      excluded++
      el.onEndTag(() => excluded--)
    },
  })
  rw.on('*', {
    element(el) {
      if (excluded) return
      const attributes = el.tagName === 'meta' && metadata.has(el.getAttribute('name') ?? el.getAttribute('property'))
        ? ['content']
        : plain
      for (const attr of attributes) {
        const value = el.getAttribute(attr)
        if (value && words(value.trim())) el.setAttribute(attr, translate(value.trim()))
      }
    },
  })
  rw.onDocument({
    text(node) {
      if (excluded || !node.text.trim()) return
      const original = unescape(node.text)
      const text = original.trim()
      if (!words(text)) return
      const value = translate(text)
      if (value !== text) node.replace(original.replace(text, () => value))
    },
  })
  return rw.transform(html)
}

export function sourcePages(out) {
  const tools = readdirSync(out).filter(name => name.endsWith('.html') && !['es.html', 'ru.html', '404.html', 'print.html', 'index.html'].includes(name))
  return [...new Set([
    'index.html', ...productRoutes.map(route => route + '/index.html'), 'print/index.html',
    'agents/index.html', 'agents/example/guide.html', 'agents/example/print.html', 'library/family-lesson-en.html',
    ...tools,
  ])]
}

export function collectCopy(out, catalog) {
  const copy = new Map()
  for (const file of sourcePages(out)) {
    transformCopy(readFileSync(join(out, file), 'utf8'), text => {
      if (!copy.has(text)) copy.set(text, file)
      return text
    })
  }
  function collect(value, file) {
    if (typeof value === 'string') {
      if (words(value.trim()) && !copy.has(value.trim())) copy.set(value.trim(), file)
    } else if (value && typeof value === 'object') {
      Object.values(value).forEach(item => collect(item, file))
    }
  }
  for (const file of readdirSync(catalog, { recursive: true }).filter(name => name.endsWith('.json') && !name.startsWith('web/'))) {
    for (const value of Object.values(JSON.parse(readFileSync(join(catalog, file), 'utf8')))) {
      collect(value.en, file)
    }
  }
  return Array.from(copy, ([text, context]) => ({ text, context }))
}

function selector(locale, urls) {
  const code = locale === 'zh-Hans' ? 'ZH' : locale.toUpperCase()
  const links = Object.entries(urls).map(([code, url]) =>
    `<a id="${code}" lang="${code}" hreflang="${code}" href="${escape(url)}"${code === locale ? ' aria-current="true"' : ''}>${languageNames[code]}</a>`).join('')
  return `<details class="locale-picker"><summary aria-label="${code} · ${labels.language[locale]}">${code}</summary><nav class="lang" aria-label="${labels.language[locale]}">${links}</nav></details>`
}

function urlsFor(source, indexed) {
  const home = source === '/'
  const urls = { en: source }
  for (const locale of existingLocales.slice(1)) {
    if (home) urls[locale] = '/' + locale
    else if (indexed || source === '/designs/' || source.startsWith('/agents/')) urls[locale] = '/' + locale + source
    else if (source.endsWith('.html') && !source.startsWith('/agents/')) urls[locale] = source.startsWith('/library/')
      ? source.replace('-en.html', '-' + locale + '.html')
      : source + '?lang=' + locale
  }
  for (const locale of webLocales) urls[locale] = langPrefix(locale) + source
  return urls
}

function localHref(href, base, paths, locale, downloads) {
  if (!href || /^(?:data:|mailto:|tel:|javascript:)/i.test(href)) return href
  const url = new URL(href, domain + base)
  if (url.origin !== domain) return href
  if (downloads?.links[url.pathname]) return downloads.links[url.pathname] + url.search + url.hash
  const file = url.pathname.endsWith('/index.html') ? url.pathname.slice(0, -10) : url.pathname
  const path = paths.has(file) ? file : paths.has(file + '/') ? file + '/' : null
  if (path && !url.searchParams.has('previous')) {
    if (url.searchParams.get('lang') === 'en') url.searchParams.delete('lang')
    const destination = path === '/' && existingLocales.includes(locale) ? langPrefix(locale) : langPrefix(locale) + path
    return destination + url.search + url.hash
  }
  return url.pathname + url.search + url.hash
}

function decorate(html, { locale, source, paths, urls, indexed, translate, assetKey, downloads }) {
  const localized = Boolean(translate)
  const canonical = urls[locale].split('?')[0]
  const alternates = Object.entries(urls).map(([code, href]) =>
    `<link rel="alternate" hreflang="${code}" href="${domain + href}">`).join('') +
    `<link rel="alternate" hreflang="x-default" href="${domain + source}">`
  const commonHead = `<link rel="stylesheet" href="/web-locale.css${assetKey}"><script type="module" src="/web-locale.js${assetKey}"></script>` +
    (indexed ? alternates : '')
  const localeHead = localized
    ? `<base href="${source}"><script type="application/json" id="web-locale-paths">${JSON.stringify([...paths])}</script>` +
      (indexed ? `<link rel="canonical" href="${domain + canonical}">` : '')
    : ''
  let headAdded = false
  const rw = new HTMLRewriter()
    .on('title', { element(el) {
      if (headAdded) return
      headAdded = true
      el.after(localeHead + commonHead, { html:true })
    } })
    .on('link[rel="alternate"][hreflang]', { element(el) { if (indexed) el.remove() } })
    .on('.mast .lang', { element(el) { el.replace(selector(locale, urls), { html:true }) } })
  if (source === '/') rw.on('[data-language-count]', { element(el) { el.setInnerContent(labels.languageCount[locale]) } })
  if (source === '/agents/') rw.on('header', { element(el) {
    el.append(selector(locale, urls), { html:true })
  } })
  const render = () => rw.transform(html).replace(/^[ \t]+$/gm, '')
  if (!localized) return render()

  rw.on('html', { element(el) {
    el.setAttribute('lang', locale)
    el.setAttribute('data-web-locale', locale)
    if (downloads) el.setAttribute('data-print-manifest', `/downloads/${localePath(locale)}/manifest.json`)
  } })
    .on('link[rel="canonical"]', { element(el) { el.remove() } })
    .on('meta[property="og:url"]', { element(el) { el.setAttribute('content', domain + canonical) } })
    .on('meta[property="og:locale"]', { element(el) { el.setAttribute('content', openGraphLocales[locale]) } })
    .on('meta[property="og:locale:alternate"]', { element(el) { el.remove() } })
    // The contact form's human check speaks the page's language; Turnstile takes a region, not a script, for Chinese.
    .on('.cf-turnstile[data-language]', { element(el) { el.setAttribute('data-language', locale === 'zh-Hans' ? 'zh-CN' : locale) } })
    .on('meta[http-equiv="refresh"]', { element(el) {
      const content = el.getAttribute('content')
      if (content) el.setAttribute('content', content.replace(/(url\s*=\s*)(.*)$/i,
        (_, prefix, href) => prefix + localHref(href, source, paths, locale)))
    } })
    .on('a[href],form[action]', { element(el) {
      if (el.hasAttribute('hreflang')) return
      const attr = el.tagName === 'form' ? 'action' : 'href'
      el.setAttribute(attr, localHref(el.getAttribute(attr), source, paths, locale, downloads))
    } })
    .on('[data-base]', { element(el) { el.setAttribute('data-base', new URL(el.getAttribute('data-base'), domain + source).pathname) } })
    .on('script[type="application/ld+json"], script[data-cover-plates]', { text(node) {
      if (!node.text.trim()) return
      const data = JSON.parse(node.text)
      // Image captions and credits repeat visible copy; a "name · feature" caption is translated part by part.
      const label = text => {
        const whole = translate(text)
        return whole !== text || !text.includes(' · ') ? whole : text.split(' · ').map(part => words(part) ? translate(part) : part).join(' · ')
      }
      const visit = value => {
        if (!value || typeof value !== 'object') return
        for (const [key, child] of Object.entries(value)) {
          if (typeof child === 'string') {
            if (['name','lineage','headline','description','text'].includes(key) && words(child.trim())) value[key] = translate(child.trim())
            if (['caption','creditText'].includes(key) && words(child.trim())) value[key] = label(child.trim())
            if (['href','url','item','license','acquireLicensePage'].includes(key)) {
              const href = localHref(child, source, paths, locale, downloads)
              value[key] = child.startsWith(domain) && href.startsWith('/') ? domain + href : href
            }
            if (key === 'inLanguage') value[key] = locale
          } else if (key !== 'creator') visit(child) // Preserve credited names across locales.
        }
      }
      visit(data)
      node.replace(JSON.stringify(data).replaceAll('<', '\\u003c'), { html:true })
    } })
  if (!downloads && (/href="[^"]+\.pdf(?:[#"?])/.test(html) || source === '/print/' || source === '/book.html')) {
    rw.on('main', { element(el) { el.prepend(`<p class="web-pdf-language">${escape(labels.pdfLanguage[locale])}</p>`, { html:true }) } })
  }
  if (downloads) {
    const lesson = source.startsWith('/teachers/') && source !== '/teachers/' ? 'workshops/' + source.split('/')[2]
      : source === '/contest-scorecard/' ? 'classroom/contest-scorecard'
      : source === '/library/family-lesson-en.html' ? 'classroom/family-lesson' : null
    const links = lesson ? ['A4', 'Letter'].map(paper => {
      const file = downloads.lessons[`${lesson}-${paper}-${locale}.pdf`]
      return file ? `<a class="text-link" href="${escape(file)}">${escape(translate('Download PDF'))} · ${paper === 'Letter' ? 'US Letter' : paper}</a>` : ''
    }).filter(Boolean) : []
    if (source === '/print/') links.push(`<a class="text-link" href="/downloads/${localePath(locale)}/">${escape(translate('Printable materials'))}</a>`)
    if (links.length) rw.on('main', { element(el) { el.append(`<div class="actions">${links.join(' ')}</div>`, { html:true }) } })
  }
  return render()
}

export function publishLocalized(out, assetKey) {
  const folder = join(out, 'assets/copy/web')
  if (!existsSync(folder)) return
  const sitemap = join(out, 'sitemap.xml')
  const sitemapSource = readFileSync(sitemap, 'utf8')
  const indexed = new Set([...sitemapSource.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => new URL(url).pathname).filter(path => !/^\/(?:es|ru)(?:\/|$)/.test(path)))
  const files = sourcePages(out).filter(file => !file.includes('/404'))
  const paths = new Set(files.map(pageUrl))
  const write = (file, html) => {
    mkdirSync(dirname(join(out, file)), { recursive:true })
    writeFileSync(join(out, file), html)
  }
  const sources = files.map(file => {
    const source = pageUrl(file)
    return { file, source, indexed: indexed.has(source), urls: urlsFor(source, indexed.has(source)),
      html: readFileSync(join(out, file), 'utf8'), paths, assetKey }
  })
  for (const info of sources) {
    for (const locale of existingLocales) {
      if (!info.urls[locale] || info.urls[locale].includes('?')) continue
      const file = locale === 'en' ? info.file
        : info.source === '/' ? locale + '.html'
        : info.urls[locale].replace(/^\//, '') + (info.urls[locale].endsWith('/') ? 'index.html' : '')
      if (!existsSync(join(out, file))) continue
      write(file, decorate(readFileSync(join(out, file), 'utf8'), { ...info, locale }))
    }
  }
  const agentPaths = new Set([...paths].filter(path => path.startsWith('/agents/') || ['/', '/references/', '/use/'].includes(path)))
  for (const locale of [...webLocales, 'es', 'ru']) {
    const dictionary = JSON.parse(readFileSync(join(folder, locale + '.json'), 'utf8'))
    const manifest = join(out, 'downloads', localePath(locale), 'manifest.json')
    const downloads = existsSync(manifest) ? JSON.parse(readFileSync(manifest, 'utf8')) : undefined
    const agentOnly = existingLocales.includes(locale)
    for (const info of sources) {
      if (agentOnly && !info.source.startsWith('/agents/')) continue
      const missing = new Set()
      const translate = (text, required = false) => {
        if (Object.hasOwn(dictionary, text)) return dictionary[text]
        if (required) missing.add(text)
        return text
      }
      const html = transformCopy(info.html, text => translate(text, true))
      if (missing.size) throw Error(`${locale} ${info.file}: ${missing.size} missing translation entries. First: ${[...missing][0]}`)
      write(localePath(locale) + '/' + info.file, decorate(html, { ...info, locale, translate, downloads, paths: agentOnly ? agentPaths : paths }))
    }
    if (agentOnly) continue
    const home = langPrefix(locale) + '/'
    const title = labels.notFound[locale]
    write(localePath(locale) + '/404.html', `<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${title} · Open Flight</title><link rel="stylesheet" href="/tokens.css${assetKey}"><link rel="stylesheet" href="/system.css${assetKey}"><main class="wrap"><h1>${title}</h1><p><a href="${home}">Open Flight</a></p></main></html>\n`)
  }
  const kept = [...sitemapSource.matchAll(/<url><loc>([^<]+)<\/loc>.*?<\/url>/g)]
  const newSitemap = sources.filter(info => info.indexed).flatMap(({ source, urls }) => {
    const alternates = { ...urls, 'x-default': source }
    return Object.values(urls).map(href => '<url><loc>' + domain + href + '</loc>' +
      Object.entries(alternates).map(([code, path]) => `<xhtml:link rel="alternate" hreflang="${code}" href="${domain + path}"/>`).join('') + '</url>')
  })
  if (newSitemap.length !== kept.length / existingLocales.length * Object.keys(languageNames).length)
    throw Error('Localized sitemap does not cover the current indexable routes')
  writeFileSync(sitemap, sitemapSource.slice(0, sitemapSource.indexOf('<url>')) + newSitemap.join('\n') + '\n</urlset>\n')
}

if (import.meta.main) {
  const [site, catalog, output] = process.argv.slice(2)
  const entries = collectCopy(site, catalog)
  writeFileSync(output, JSON.stringify(entries, null, 2) + '\n')
  console.log(entries.length + ' unique public strings from ' + sourcePages(site).length + ' pages and the copy catalog')
}
