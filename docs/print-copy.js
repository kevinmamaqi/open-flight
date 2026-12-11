import localizedCopy from "./assets/copy/print-copy.json?v=7724033ed62a" with { type: "json" }
// Words on the Print & Play page, in English, Spanish and Russian.
// Short sentences, no exclamation marks. Spanish uses tú; Russian uses вы.
// Spanish and Russian need a native read before release.
import { appendix } from './book/catalog.js?v=7724033ed62a'


export const printName = appendix.find(item => item.id === 'print').title

export const printCopy = {
  title: printName,
  documentTitle: localizedCopy["printCopy.documentTitle"],
  description: localizedCopy["printCopy.description"],
  lead: localizedCopy["printCopy.lead"],
  sets: localizedCopy["printCopy.sets"],
  own: localizedCopy["printCopy.own"],
  ownHint: localizedCopy["printCopy.ownHint"],
  selected: localizedCopy["printCopy.selected"],
  pickSet: localizedCopy["printCopy.pickSet"],
  pageOne: localizedCopy["printCopy.pageOne"],
  pageMany: localizedCopy["printCopy.pageMany"],
  pageMany5: localizedCopy["printCopy.pageMany5"],
  designOne: localizedCopy["printCopy.designOne"],
  designMany: localizedCopy["printCopy.designMany"],
  designMany5: localizedCopy["printCopy.designMany5"],
  tools: {
    scissors: localizedCopy["printCopy.tools.scissors"],
    clips: localizedCopy["printCopy.tools.clips"],
    clip: localizedCopy["printCopy.tools.clip"],
    paper: localizedCopy["printCopy.tools.paper"],
  },
  chosen: localizedCopy["printCopy.chosen"],
  empty: localizedCopy["printCopy.empty"],
  about: localizedCopy["printCopy.about"],
  paper: localizedCopy["printCopy.paper"],
  paperNames: { A4: localizedCopy["printCopy.paperNames.A4"], US_LETTER: localizedCopy["printCopy.paperNames.US_LETTER"] },
  get: localizedCopy["printCopy.get"],
  clear: localizedCopy["printCopy.clear"],
  busy: localizedCopy["printCopy.busy"],
  ready: localizedCopy["printCopy.ready"],
  failed: localizedCopy["printCopy.failed"],
  replaced: (added, dropped, lang) => ({
    en: `${added} replaced ${dropped}. Three designs at most.`,
    es: `${added} reemplaza a ${dropped}. Máximo tres modelos.`,
    ru: `${added} заменяет ${dropped}. Не больше трёх моделей.`,
  })[lang],
  afterTitle: localizedCopy["printCopy.afterTitle"],
  afterBooklet: localizedCopy["printCopy.afterBooklet"],
  booklet: localizedCopy["printCopy.booklet"],
  reminder: localizedCopy["printCopy.reminder"],
  untested: localizedCopy["printCopy.untested"],
  noscript: localizedCopy["printCopy.noscript"],
  crumb: printName,
  footerBook: localizedCopy["printCopy.footerBook"],
}

/** "1 page", "2 pages", "5 страниц": the right plural form of a count. */
export function counted(count, lang, one, many, many5 = many) {
  const rule = new Intl.PluralRules(lang).select(count)
  const word = rule === 'one' ? one : lang === 'ru' && rule !== 'few' ? many5 : many
  return count + ' ' + word[lang]
}
