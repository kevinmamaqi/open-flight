export const labPrintLocales = ['pt-BR', 'zh-Hans', 'de', 'fr', 'it', 'ja', 'tr']

export const labPrintFont = (locale) => locale === 'ja' ? 'assets/fonts/NotoSansJP-Print.ttf'
  : locale === 'zh-Hans' ? 'assets/fonts/NotoSansSC-Print.ttf' : undefined

export function setLabPdfLanguage(doc, locale) {
  if (!labPrintLocales.includes(locale)) throw new Error('Unknown lab PDF locale')
  doc.internal.events.subscribe('putCatalog', () => doc.internal.write(`/Lang (${locale})`))
}

export function labPrintTranslation(locale, copy) {
  const numbers = new Intl.NumberFormat(locale, { useGrouping: false, maximumFractionDigits: 2 })
  const translate = (text) => {
    const key = text.trim()
    if (!Object.hasOwn(copy, key)) throw new Error('Missing lab print copy for ' + locale + ': ' + key)
    return text.replace(key, () => copy[key])
  }
  return { locale, translate, number: (value) => numbers.format(value) }
}

export function localizePlanePrint(plan, { translate, number }) {
  const reference = ({ label, ...rest }) => ({ ...rest, label: translate(label) })
  return {
    ...plan,
    name: translate(plan.name), inspiration: translate(plan.inspiration),
    history: translate(plan.history), experiment: translate(plan.experiment),
    ...(plan.launch ? { launch: translate(plan.launch), rights: translate(plan.rights) } : {}),
    reference: reference(plan.reference),
    field: {
      ...plan.field,
      landmark: translate(plan.field.landmark), look: translate(plan.field.look),
      fold: translate(plan.field.fold), finish: translate(plan.field.finish),
      museum: reference(plan.field.museum),
    },
    steps: plan.steps.map((step) => {
      const measures = []
      const template = step.instruction.replace(/\b(\d+(?:\.\d+)?)\s+mm\b/g, (_, value) => {
        measures.push(number(Number(value)))
        return '{' + measures.length + '} mm'
      })
      return {
        ...step,
        title: translate(step.title),
        instruction: translate(template).replace(/\{(\d+)\}/g, (_, key) => measures[Number(key) - 1]),
      }
    }),
  }
}

export function localizedPrintLines(doc, value, width, locale) {
  if (!labPrintFont(locale)) return doc.splitTextToSize(value, width)
  const segmenter = new Intl.Segmenter(locale, { granularity: 'word' })
  const lines = []
  let line = ''
  for (const { segment } of segmenter.segment(value)) {
    const next = line + segment
    if (line && doc.getTextWidth(next) > width && !/^[、。，．！？：；）】」』]/u.test(segment)) {
      lines.push(line.trimEnd())
      line = segment.trimStart()
    } else line = next
  }
  if (line) lines.push(line.trimEnd())
  return lines
}
