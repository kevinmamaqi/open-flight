import { labPrintFont, labPrintLocales, labPrintTranslation } from './assets/lab-print.js?v=7724033ed62a'

export const labExportLocale = typeof document === 'undefined' ? undefined
  : labPrintLocales.find((locale) => locale === document.documentElement.dataset.webLocale)

let pending, font
export function loadLabPrint() {
  if (!labExportLocale) return Promise.resolve(undefined)
  pending ??= load(`assets/copy/lab-print/${labExportLocale}.json`).then((response) => response.json())
    .then((copy) => ({ ...labPrintTranslation(labExportLocale, copy), loadFont }))
    .catch((error) => { pending = undefined; throw error })
  return pending
}

async function load(path) {
  const url = new URL(path, import.meta.url)
  url.search = new URL(import.meta.url).search
  const response = await fetch(url)
  if (!response.ok) throw new Error('Unable to load print resource ' + path)
  return response
}

async function loadFont() {
  const path = labPrintFont(labExportLocale)
  if (!path) return undefined
  font ??= load(path).then(async (response) => {
    const bytes = new Uint8Array(await response.arrayBuffer())
    const chunks = []
    for (let i = 0; i < bytes.length; i += 16384) chunks.push(String.fromCharCode(...bytes.subarray(i, i + 16384)))
    return btoa(chunks.join(''))
  }).catch((error) => { font = undefined; throw error })
  return font
}

export async function browserK3Pdf(api, plan) {
  const [localization, printFont] = await Promise.all([loadLabPrint(), loadFont(), api.prepareFoldedPdf()])
  return api.k3Pdf(plan, localization && { ...localization, font: printFont })
}
