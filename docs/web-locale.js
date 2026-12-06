// Interactive worktables keep using the paper and saved-file locales they support.
// Localized HTML sets its display language separately.
import labels from './assets/copy/web-interface.json?v=b38fc8f0b44e' with { type: 'json' }

export const webLocale = typeof document === 'undefined' ? undefined : document.documentElement.dataset.webLocale

let dictionary
let materials
if (webLocale) {
  const url = new URL('./assets/copy/web/' + webLocale + '.json', import.meta.url)
  url.search = new URL(import.meta.url).search
  const manifest = document.documentElement.dataset.printManifest
  const [response, downloads] = await Promise.all([
    fetch(url), manifest && fetch(manifest).catch(() => undefined),
  ])
  if (response.ok) dictionary = await response.json()
  if (downloads?.ok) materials = await downloads.json()
}

export const printLocale = materials && webLocale
export const printDictionary = printLocale && dictionary

export function localizedPrintURL(path) {
  if (!materials) return path
  const url = new URL(path, document.baseURI)
  const file = url.origin === location.origin && materials.links[url.pathname]
  return file ? file + url.search + url.hash : path
}

export const localizedPrintSize = path => materials?.sizes?.[localizedPrintURL(path)]

export function webText(text) {
  if (!dictionary || typeof text !== 'string') return text
  const key = text.trim()
  return key && Object.hasOwn(dictionary, key) ? text.replace(key, () => dictionary[key]) : text
}

export function webCount(count, noun) {
  const category = new Intl.PluralRules(webLocale).select(count)
  const unit = labels[noun + (category === 'one' ? 'One' : 'Many')][webLocale]
  const space = webLocale === 'ja' || webLocale === 'zh-Hans' ? '' : ' '
  return new Intl.NumberFormat(webLocale).format(count) + space + unit
}

if (webLocale && dictionary) {
  const prefix = '/' + webLocale.toLowerCase()
  const paths = new Set(JSON.parse(document.getElementById('web-locale-paths').textContent))
  const handled = new WeakMap()
  const attributes = ['aria-label', 'aria-description', 'title', 'alt', 'placeholder']
  const ignored = 'script,style,pre,code,kbd,math,[translate="no"],[contenteditable],[lang]:not(html)'
  const link = node => {
    if (!node.matches('a[href]:not([hreflang])')) return
    const url = new URL(node.getAttribute('href'), document.baseURI)
    if (url.origin !== location.origin) return
    const print = materials?.links[url.pathname]
    if (print && print !== url.pathname) {
      node.href = print + url.search + url.hash
      return
    }
    const path = paths.has(url.pathname) ? url.pathname : url.pathname.replace(/\/index\.html$/, '/')
    if (!paths.has(path)) return
    if (url.searchParams.get('lang') === 'en') url.searchParams.delete('lang')
    node.href = prefix + path + url.search + url.hash
  }
  const translateNode = node => {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement?.closest(ignored)) return
      if (handled.get(node) === node.data) return
      const value = webText(node.data)
      handled.set(node, value)
      if (value !== node.data) node.data = value
      return
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.closest(ignored)) return
    for (const attr of attributes) {
      const original = node.getAttribute(attr)
      const value = webText(original)
      if (value !== original) node.setAttribute(attr, value)
    }
    link(node)
  }
  const translateTree = node => {
    translateNode(node)
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT)
    for (let item = walker.nextNode(); item; item = walker.nextNode()) translateNode(item)
  }
  translateTree(document.body)
  new MutationObserver(changes => {
    for (const change of changes) {
      if (change.type === 'childList') change.addedNodes.forEach(translateTree)
      else translateNode(change.target)
    }
  }).observe(document.body, {
    subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: [...attributes, 'href'],
  })
  const title = document.querySelector('title')
  if (title) {
    const updateTitle = () => {
      const localized = webText(document.title)
      if (localized !== document.title) document.title = localized
    }
    updateTitle()
    new MutationObserver(updateTitle).observe(title, { childList:true, characterData:true, subtree:true })
  }

}

const picker = typeof document === 'undefined' ? null : document.querySelector('.locale-picker')
if (picker) {
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false
      picker.querySelector('summary').focus()
    }
  })
  picker.addEventListener('focusout', event => {
    if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false
  })
  document.addEventListener('click', event => {
    if (!picker.contains(event.target)) picker.open = false
  })
}
