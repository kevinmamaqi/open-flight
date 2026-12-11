import localizedCopy from "./assets/copy/site-navigation.json?v=7724033ed62a" with { type: "json" }
import { appendix, chapterLabel, chapters } from './book/catalog.js?v=7724033ed62a'

export const siteLocales = ['en', 'es', 'ru']
// The seven languages translated from the English pages at build time (scripts/localize_site.mjs).
export const webLocales = ['pt-BR', 'zh-Hans', 'de', 'fr', 'it', 'ja', 'tr']
export const languageNames = { en: 'English', es: 'Español', ru: 'Русский', 'pt-BR': 'Português (Brasil)', 'zh-Hans': '简体中文',
  de: 'Deutsch', fr: 'Français', it: 'Italiano', ja: '日本語', tr: 'Türkçe' }
const chapter = id => chapters.find(item => item.id === id)

export const siteLabels = {
  // The site is the book's free web edition. The root is the brand, not "Workshop".
  home: localizedCopy["siteLabels.home"],
  contents: localizedCopy["siteLabels.contents"],
  print: appendix.find(item => item.id === 'print').title,
  printShort: localizedCopy["siteLabels.printShort"],
  'flight-book': localizedCopy["siteLabels.flight-book"],
  teachers: localizedCopy["siteLabels.teachers"],
  organizations: localizedCopy["siteLabels.organizations"],
  evidence: localizedCopy["siteLabels.evidence"],
  availableIn: localizedCopy["siteLabels.availableIn"],
  contact: localizedCopy["siteLabels.contact"],
  // Reserving the printed book: no payment and no stored list, one email when it can be ordered.
  reserve: localizedCopy["siteLabels.reserve"],
  reserveNote: localizedCopy["siteLabels.reserveNote"],
  use: localizedCopy["siteLabels.use"],
  'how-it-flies': chapter('how-it-flies').title,
  airplanes: chapter('airplanes').title,
  butterflies: chapter('butterflies').title,
  'flying-objects': chapter('flying-objects').title,
  contests: chapter('contests').title,
  experiments: chapter('experiments').title,
  'motor-lab': appendix.find(item => item.id === 'motor-lab').title,
  references: localizedCopy["siteLabels.references"],
  // Labs and tools, linked from the plates and chapters rather than the header.
  designs: localizedCopy["siteLabels.designs"],
  studio: localizedCopy["siteLabels.studio"],
  keel: localizedCopy["siteLabels.keel"],
  costa: localizedCopy["siteLabels.costa"],
  planes: localizedCopy["siteLabels.planes"],
  book: localizedCopy["siteLabels.book"],
  classroom: localizedCopy["siteLabels.classroom"],
  'flight-objects': localizedCopy["siteLabels.flight-objects"],
  motor: localizedCopy["siteLabels.motor"],
  compare: localizedCopy["siteLabels.compare"],
  circuit: localizedCopy["siteLabels.circuit"],
  next: localizedCopy["siteLabels.next"],
  library: localizedCopy["siteLabels.library"],
  menu: localizedCopy["siteLabels.menu"],
  chapters: localizedCopy["siteLabels.chapters"],
  more: localizedCopy["siteLabels.more"],
  primary: localizedCopy["siteLabels.primary"],
  language: localizedCopy["siteLabels.language"],
  breadcrumb: localizedCopy["siteLabels.breadcrumb"],
  skip: localizedCopy["siteLabels.skip"],
  footer: localizedCopy["siteLabels.footer"],
  source: localizedCopy["siteLabels.source"],
  feedback: localizedCopy["siteLabels.feedback"],
}

// Every tool and lab belongs to a chapter or an appendix page.
const toolParents = {
  studio: 'butterflies', keel: 'butterflies', costa: 'butterflies',
  planes: 'airplanes', 'flight-objects': 'flying-objects',
  compare: 'experiments', circuit: 'experiments',
  book: 'print', classroom: 'teachers', motor: 'motor-lab', next: 'motor-lab',
}
const chapterRoutes = ['how-it-flies', 'nature', 'airplanes', 'butterflies', 'flying-objects', 'history', 'space', 'contests', 'experiments']
const languages = localizedCopy["languages"]
const primary = ['print', 'teachers', 'flight-book']
const menuMore = ['print', 'flight-book', 'teachers', 'organizations', 'use', 'references', 'motor-lab', 'contact']

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
)

export function publicPath(route, lang) {
  if (route === 'home') return lang === 'en' ? '' : lang
  return (lang === 'en' ? '' : lang + '/') + route + '/'
}

/** The label a reader sees for a page: chapters carry their number. */
export function pageLabel(id, lang) {
  const item = chapter(id)
  return item && chapterRoutes.includes(id) ? chapterLabel(item, lang) : siteLabels[id][lang]
}

export function navHref(id, lang, base) {
  const home = base + (lang === 'en' ? '' : lang + '.html')
  if (id === 'home') return home
  if (id === 'contents' || id === 'designs') return home + '#contents'
  if (id === 'library') return base + publicPath('print', lang)
  if (id === 'circuit') return base + 'planes.html?view=flight&lang=' + lang
  if (Object.hasOwn(toolParents, id) || id === 'references')
    return base + id + '.html?lang=' + lang
  return base + publicPath(id, lang)
}

function navLink(id, lang, base, selected, label = pageLabel(id, lang)) {
  return '<a href="' + escapeHtml(navHref(id, lang, base)) + '"' +
    (id === selected ? ' aria-current="page"' : '') + '>' + escapeHtml(label) + '</a>'
}

export function navigationLinks(lang, base, page) {
  const current = toolParents[page] ?? page
  return {
    primary: primary.map(id => navLink(id, lang, base, current, id === 'print' ? siteLabels.printShort[lang] : undefined)).join(''),
    menu: '<p class="menu-group">' + siteLabels.chapters[lang] + '</p>' +
      chapterRoutes.map(id => navLink(id, lang, base, current)).join('') +
      '<p class="menu-group">' + siteLabels.more[lang] + '</p>' +
      menuMore.map(id => navLink(id, lang, base, current)).join(''),
  }
}

export function siteHeader(page, lang, base = './', route = null) {
  const links = navigationLinks(lang, base, page)
  const selector = siteLocales.map(locale => {
    const href = route ? base + publicPath(route, locale)
      : page === 'home' ? navHref('home', locale, base) : '?lang=' + locale
    // The accessible name starts with the visible code, so voice users can say "RU" (WCAG 2.5.3).
    return `<a id="${locale}" lang="${locale}" hreflang="${locale}" href="${href}"${locale === lang ? ' aria-current="true"' : ''}>${locale.toUpperCase()}<span class="sr-only"> · ${languages[locale]}</span></a>`
  }).join('')
  return `<div class="mast-in">
    <a class="wordmark" href="${navHref('home', lang, base)}"${page === 'home' ? ' aria-current="page"' : ''}><img src="${base}assets/brand/logo.svg" width="245" height="59" alt="Open Flight"></a>
    <nav class="primary-links" aria-label="${siteLabels.primary[lang]}">${links.primary}</nav>
    <details class="workshop-menu"><summary><span>${siteLabels.menu[lang]}</span></summary>
      <nav class="workshop-links" aria-label="${siteLabels.menu[lang]}">${links.menu}</nav>
    </details>
    <nav class="lang" aria-label="${siteLabels.language[lang]}">${selector}</nav>
  </div>`
}

/** Breadcrumb items for a tool page: Open Flight › chapter or appendix page › tool. */
export function toolTrail(page, lang, base = './') {
  const parent = toolParents[page]
  return [
    { label: siteLabels.home[lang], href: navHref('home', lang, base) },
    ...(parent ? [{ label: pageLabel(parent, lang), href: navHref(parent, lang, base) }] : []),
    { label: pageLabel(page, lang) },
  ]
}

/**
 * The same page in all ten languages. The links carry `lang` and `hreflang`, so the translated
 * editions keep the native names and the addresses as written here.
 */
export function availableIn(route, lang) {
  const href = code => '/' + (siteLocales.includes(code) ? publicPath(route, code) : code.toLowerCase() + '/' + publicPath(route, 'en'))
  return `<nav class="available-in" aria-labelledby="available-in"><p id="available-in">${escapeHtml(siteLabels.availableIn[lang])}</p>` +
    `<ul>${Object.entries(languageNames).map(([code, name]) => `<li><a lang="${code}" hreflang="${code}" href="${href(code)}">${name}</a></li>`).join('')}</ul></nav>`
}

export function breadcrumbs(items, lang) {
  return '<nav class="breadcrumbs wrap" aria-label="' + siteLabels.breadcrumb[lang] + '"><ol>' +
    items.map(({ label, href }) => href
      ? '<li><a href="' + escapeHtml(href) + '">' + escapeHtml(label) + '</a></li>'
      : '<li aria-current="page">' + escapeHtml(label) + '</li>',
    ).join('') + '</ol></nav>'
}

export function siteFooter(lang, base = './') {
  const repository = 'https://github.com/kevinmamaqi/open-flight'
  const link = (href, label) => '<a href="' + escapeHtml(href) + '">' + escapeHtml(label) + '</a>'
  return '<a class="wordmark" href="' + escapeHtml(navHref('home', lang, base)) + '"><img src="' + base +
    'assets/brand/logo.svg" width="245" height="59" alt="Open Flight"></a>' +
    '<span>' + siteLabels.footer[lang] + '</span>' +
    link(navHref('print', lang, base), siteLabels.print[lang]) +
    link(navHref('flight-book', lang, base), siteLabels['flight-book'][lang]) +
    link(navHref('teachers', lang, base), siteLabels.teachers[lang]) +
    link(navHref('organizations', lang, base), siteLabels.organizations[lang]) +
    link(navHref('evidence', lang, base), siteLabels.evidence[lang]) +
    link(navHref('use', lang, base), siteLabels.use[lang]) +
    // Spanish and Russian have their own agent pages; translated editions rewrite /agents/ to theirs.
    link(lang === 'en' ? '/agents/' : '/' + lang + '/agents/', {en:'Make with your AI',es:'Crea con tu IA',ru:'Создайте с ИИ'}[lang]) +
    link(navHref('references', lang, base), siteLabels.references[lang]) +
    link(navHref('contact', lang, base), siteLabels.contact[lang]) +
    link(repository, siteLabels.source[lang] + ' ↗') +
    link(repository + '/issues/new?template=flight-report.yml', siteLabels.feedback[lang] + ' ↗')
}
