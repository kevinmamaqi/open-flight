import { readFileSync } from 'node:fs'
import { labPrintFont, labPrintLocales, labPrintTranslation, type LabPrintLocale, type LabPrintLocalization } from '../../apps/editor/assets/lab-print.js'

const copies = new Map<LabPrintLocale, LabPrintLocalization>()
const fonts = new Map<LabPrintLocale, string>()

export function loadLabLocalization(locale: string, withFont = false): LabPrintLocalization | undefined {
  const tag = labPrintLocales.find((value) => value === locale)
  if (!tag) return undefined
  const root = new URL('../../apps/editor/', import.meta.url)
  if (!copies.has(tag)) {
    const copy = JSON.parse(readFileSync(new URL('assets/copy/lab-print/' + tag + '.json', root), 'utf8'))
    copies.set(tag, labPrintTranslation(tag, copy))
  }
  const localization = copies.get(tag)!
  const path = labPrintFont(tag)
  if (!path || !withFont) return localization
  if (!fonts.has(tag)) fonts.set(tag, readFileSync(new URL(path, root)).toString('base64'))
  return { ...localization, font: fonts.get(tag) }
}
