import { sha256 } from '../geometry/butterfly.ts'
import {
  makePlane, planeGuide, planePdf, planeSource, planeSvg,
  type PlaneLocale, type PlaneOptions,
} from '../planes/index.ts'
import { invalid } from './contracts.ts'
import { localizePlanePrint, type LabPrintLocale } from '../../apps/editor/assets/lab-print.js'
import { loadLabLocalization } from '../print-export/lab-localization.ts'

export type PlaneOutput = 'plan' | 'guide' | 'svg' | 'pdf' | 'source_json'

export function airplanePlan(settings: PlaneOptions, locale: PlaneLocale | LabPrintLocale = 'en', format: PlaneOutput = 'plan') {
  const localization = loadLabLocalization(locale, format === 'pdf')
  // The schema allows the widest range of any model; each model's own range is checked here.
  let plan
  try {
    plan = makePlane(settings, localization ? 'en' : locale as PlaneLocale)
  } catch (error) {
    if (error instanceof RangeError) throw invalid(error.message)
    throw error
  }
  if (localization) plan = localizePlanePrint(plan, localization)
  const formats = {
    plan: { mime: 'application/json', render: () => JSON.stringify({ ...plan, locale }) },
    guide: { mime: 'text/html', render: () => planeGuide(plan, localization) },
    svg: { mime: 'image/svg+xml', render: () => planeSvg(plan, localization) },
    pdf: { mime: 'application/pdf', render: () => planePdf(plan, localization) },
    source_json: { mime: 'application/json', render: () => planeSource(plan) },
  }
  const { mime, render } = formats[format]
  const bytes = Buffer.from(render())
  const encoding = format === 'pdf' ? 'base64' : 'utf8'
  return {
    settings: plan.source,
    locale,
    evidence_state: 'concept',
    field: plan.field,
    output: {
      format,
      media_type: mime,
      encoding,
      byte_length: bytes.length,
      sha256: sha256(bytes),
      content: bytes.toString(encoding),
    },
  }
}
