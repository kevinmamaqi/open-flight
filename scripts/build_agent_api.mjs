// The public design catalog for agents, apps and scripts, written into the built site:
//
//   api/v1/index.json           where everything is, the licence, the labs and the browser tools
//   api/v1/models.json          the fourteen designs, with pages, printables, labs and credit lines
//   api/v1/models/<slug>.json   one design: steps, launch and trim, lab parameters, facts, sources
//   api/v1/openapi.json         an OpenAPI 3.1 description of these static files
//   .well-known/api-catalog     RFC 9727 API catalog that points at the above
//   llms.txt, llms-full.txt     a guide for language models, and the whole catalog as text
//   _headers                    CORS for the catalog, so apps on other sites can read it
//
// Everything comes from the modules that render the pages, so the catalog cannot drift from the
// site. The build fails if a file the catalog links to is missing.
import { workshops } from '../apps/editor/workshops.js'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { book, plateFor, plates } from '../apps/editor/book/catalog.js'
import { fieldModel } from '../apps/editor/atlas-guide.js'
import { liveries, makePlane, planeCatalog, sheetEdges, sheetSizes } from '../apps/editor/assets/planes/core.js'
import { appearanceChoices, specimenPath } from '../apps/editor/model-appearance.js'
import { plateContent } from '../apps/editor/book/content.js'
import { flightNoteLabels, flightNotesFor } from '../apps/editor/book/flight-notes.js'
import { defaultPrintPath, plateSteps } from '../apps/editor/plate.js'
import { selectionHash, singlePath } from '../apps/editor/print-and-play.js'
import { publicPath, siteLocales } from '../apps/editor/site-navigation.js'
import { contactTopics } from '../apps/editor/site-pages.js'
import { localePath, webLocales } from './localize_site.mjs'
import { basedOn, commercialRights, commercialStatus, creditHtml, creditLine, designLicense, licenseScope } from '../apps/editor/design-license.js'
import { pageTools } from '../apps/editor/agent-tool-specs.js'
import { balloonRoute } from '../apps/editor/book/chapters/paper-balloons.js'
import { k3DefaultSpan, k3SpanRange } from '../packages/folded-butterfly/k3-dart.ts'

const w = (en, es, ru) => ({ en, es, ru })
const L = fn => Object.fromEntries(siteLocales.map(lang => [lang, fn(lang)]))
const papers = Object.keys(sheetSizes)
const repository = 'https://github.com/kevinmamaqi/open-flight'

export const catalogEvidence = w(
  'No Open Flight design has a recorded test flight yet. Performance figures are model estimates. Build it, launch it and record what happens before you describe how it flies.',
  'Ningún diseño de Open Flight tiene todavía un vuelo de prueba registrado. Las cifras de rendimiento son estimaciones del modelo. Constrúyelo, lánzalo y anota lo que pasa antes de describir cómo vuela.',
  'Ни у одной модели Open Flight пока нет записанного испытательного полёта. Лётные характеристики — оценки модели. Соберите её, запустите и запишите результат, прежде чем описывать, как она летает.',
)

const paperParameter = { name: 'paper', type: 'string', enum: papers, default: 'A4', description: 'Paper size. Print at 100% (actual size); the 50 mm line on the sheet should measure 50 mm.' }
const langParameter = { name: 'lang', type: 'string', enum: siteLocales, default: 'en', description: 'Language of the page, steps and printed sheet.' }

function airplaneLab(model, domain) {
  const entry = planeCatalog.find(item => item.model_id === model)
  const plan = makePlane({ model_id: model }, 'en')
  const [keelMin, keelMax] = entry.keel_range ?? [12, 28]
  const [tipsMin, tipsMax] = entry.winglet_range ?? [0, 12]
  return {
    name: 'Airplane lab',
    url: L(lang => domain + 'planes.html?' + new URLSearchParams({ lang, model })),
    urlTemplate: domain + 'planes.html?model=' + model + '{&lang,paper,edge,keel,tips,livery,view}',
    parameters: [
      langParameter,
      paperParameter,
      { name: 'edge', type: 'string', enum: sheetEdges, default: plan.edge, description: 'cut prints a border 7 mm inside the sheet to cut along; whole folds the entire sheet with no cutting.' },
      { name: 'keel', type: 'integer', unit: 'mm', minimum: keelMin, maximum: keelMax, default: plan.keel_mm, description: 'Keel (body) depth. A deeper keel leaves less paper in each wing.' },
      { name: 'tips', type: 'integer', unit: 'mm', minimum: tipsMin, maximum: tipsMax, default: plan.winglet_mm, description: tipsMax ? 'Wingtip fold or fin height.' : 'This design has no wingtip fold; only 0 is allowed.' },
      { name: 'livery', type: 'string', enum: liveries, default: plan.livery, description: 'Printed colour scheme.', labels: L(lang => Object.fromEntries(appearanceChoices(model, lang).map(c => [c.id, c.label]))) },
      { name: 'view', type: 'string', enum: ['guide', 'fold', 'flight'], default: 'guide', description: 'Fold diagrams, 3D folds or the flight path.' },
    ],
    exports: ['Build PDF', 'Cut-and-fold SVG', 'Illustrated HTML guide', 'Settings JSON (format open-flight-plane)'],
    tools: Object.keys(pageTools.planes),
  }
}

function butterflyLab(model, domain) {
  return {
    name: 'Butterfly lab',
    url: L(lang => domain + 'costa.html?' + new URLSearchParams({ lang, species: model })),
    urlTemplate: domain + 'costa.html?species=' + model + '{&lang,span,colors,paper}',
    parameters: [
      langParameter,
      { name: 'span', type: 'integer', unit: 'mm', minimum: k3SpanRange.minimum, maximum: k3SpanRange.maximum, multipleOf: k3SpanRange.step, default: k3DefaultSpan[model], description: 'Finished wingspan.' },
      { name: 'colors', type: 'string', enum: appearanceChoices(model + '-k3', 'en').map(c => c.id), default: appearanceChoices(model + '-k3', 'en')[0].id, description: 'Wing colours.', labels: L(lang => Object.fromEntries(appearanceChoices(model + '-k3', lang).map(c => [c.id, c.label]))) },
      paperParameter,
    ],
    exports: ['Three-page PDF: cut sheet, its back for double-sided printing, build steps'],
    tools: Object.keys(pageTools.costa),
  }
}

function summary(plate, domain) {
  const { model } = plate
  const family = fieldModel(model).family
  const absolute = path => domain + path
  const origin = basedOn(model, 'en')
  return {
    id: plate.id,
    slug: model,
    family,
    chapter: plate.chapter,
    name: L(lang => fieldModel(model, lang).name),
    summary: plate.lineage,
    flight: plate.kind,
    provenance: plate.evidence,
    basedOn: origin ? L(lang => basedOn(model, lang)) : null,
    page: L(lang => domain + publicPath(plate.chapter + '/' + model, lang)),
    detail: domain + 'api/v1/models/' + model + '.json',
    image: absolute(specimenPath(model)),
    printable: Object.fromEntries(papers.map(paper => [paper, L(lang => absolute(defaultPrintPath(model, paper, lang)))])),
    lab: family === 'airplane' ? airplaneLab(model, domain).url : family === 'butterfly' ? butterflyLab(model, domain).url : null,
    license: designLicense.spdx,
    credit: L(lang => creditLine(model, lang)),
    // Free non-commercial use covers every design; this says whether a commercial licence can be asked for.
    commercialLicensing: commercialStatus(model),
  }
}

function detail(plate, domain) {
  const { model } = plate
  const base = summary(plate, domain)
  const content = plateContent(plate.id)
  const field = lang => fieldModel(model, lang)
  const colors = appearanceChoices(model, 'en')
  return {
    ...base,
    materials: L(lang => field(lang).materials),
    steps: L(lang => plateSteps(model, lang).map((step, i) => ({ step: i + 1, ...step }))),
    launch: L(lang => flightNotesFor(model, lang).launch),
    trim: L(lang => ({ rows: flightNotesFor(model, lang).trim, note: flightNoteLabels.trimNote[lang] })),
    howItFlies: L(lang => content?.howItFlies?.[lang] ?? { lead: field(lang).shape }),
    tryThis: L(lang => content?.tryThis?.[lang] ?? { question: field(lang).experiment }),
    why: L(lang => content?.why?.[lang] ?? null),
    facts: L(lang => (content?.glance ?? []).map(row => ({ label: row.label[lang], value: row.value[lang], evidence: row.state ?? null }))),
    references: (content?.references ?? []).map(ref => ({ label: ref.label, url: ref.url, ...(ref.note && { note: ref.note }) })),
    pageParameters: {
      urlTemplate: L(lang => base.page[lang] + '{?colors,paper}'),
      parameters: [
        ...(colors.length > 1 ? [{ name: 'colors', type: 'string', enum: colors.map(c => c.id), default: colors[0].id, description: 'Colour scheme for the picture and the printed sheet. Default colours print the published PDF; others are drawn in the browser.', labels: L(lang => Object.fromEntries(appearanceChoices(model, lang).map(c => [c.id, c.label]))) }] : []),
        paperParameter,
      ],
      tools: Object.keys(pageTools.plate),
    },
    labDetails: base.family === 'airplane' ? airplaneLab(model, domain) : base.family === 'butterfly' ? butterflyLab(model, domain) : null,
    printAndPlay: {
      page: L(lang => domain + publicPath('print', lang) + selectionHash({ plates: [plate.id], paper: 'A4' })),
      single: Object.fromEntries(papers.map(paper => [paper, L(lang => domain + singlePath(plate.id, paper, lang))])),
    },
    licenseTerms: { ...designLicense, scope: licenseScope.covers, summary: licenseScope.summary },
    creditHtml: L(lang => creditHtml(model, lang, escape)),
    evidence: catalogEvidence,
  }
}

const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const toolList = group => Object.entries(pageTools[group]).map(([name, spec]) => ({ name, description: spec.description, inputSchema: spec.inputSchema, ...(spec.annotations && { annotations: spec.annotations }) }))

function index(domain) {
  return {
    name: 'Open Flight design catalog',
    version: 1,
    description: 'Fourteen paper models that fly, each from one sheet: eight airplanes, three butterflies and three flying objects. Free to print. Designs licensed CC BY-NC 4.0.',
    site: domain,
    book: { title: book.title, collection: book.collection, subtitle: book.subtitle },
    languages: siteLocales,
    models: domain + 'api/v1/models.json',
    model: domain + 'api/v1/models/{slug}.json',
    openapi: domain + 'api/v1/openapi.json',
    guide: domain + 'llms.txt',
    fullText: domain + 'llms-full.txt',
    printManifest: domain + 'print/manifest.json',
    sitemap: domain + 'sitemap.xml',
    license: { ...designLicense, covers: licenseScope.covers, excludes: licenseScope.excludes, summary: licenseScope.summary, howToCredit: L(lang => domain + publicPath('use', lang)) },
    labs: [
      { id: 'planes', name: 'Airplane lab', url: domain + 'planes.html', families: ['airplane'], note: 'Change paper, sheet edge, keel depth, wingtips and livery; export PDF, SVG, guide or settings. Parameters per design are in each model file (labDetails).' },
      { id: 'costa', name: 'Butterfly lab', url: domain + 'costa.html', families: ['butterfly'], note: 'Change species, wingspan, colours and paper; export the three-page PDF.' },
      { id: 'print', name: 'Print & Play', url: L(lang => domain + publicPath('print', lang)), note: 'Combine up to three designs in one PDF. #add=A1 adds a plate; #m=…&paper=a4 opens a selection.' },
    ],
    browserTools: {
      how: 'Every page offers its tools on window.openflight (await openflight.call(name, args); openflight.tools() lists them) and, where the browser supports WebMCP, through document.modelContext. Tools return JSON; a problem comes back as { error } with the allowed values.',
      everyPage: toolList('site'),
      modelPages: toolList('plate'),
      airplaneLab: toolList('planes'),
      butterflyLab: toolList('costa'),
    },
    localAgent: {
      note: 'For revisions, forks and durable export jobs, run the local HTTP API or the MCP server (stdio) from the source. No account is needed.',
      source: repository + '#run-it-yourself',
      openapi: repository + '/blob/main/api/openapi.json',
      mcpTools: repository + '/blob/main/api/mcp-tools.json',
    },
    evidence: catalogEvidence,
    organizations: {
      page: L(lang => domain + publicPath('organizations', lang)),
      licensing: L(lang => domain + publicPath('organizations/licensing', lang)),
      evidence: L(lang => domain + publicPath('evidence', lang)),
      contact: L(lang => domain + publicPath('contact', lang)),
      topics: contactTopics,
      note: 'Paid options for organisations: sponsorship, an academy licence, design licensing, the classroom unit and the book. The designs stay free for non-commercial use. Only designs whose commercialLicensing is "available" (or "after-source-check", once confirmed) can be licensed; record planes are "not-available". To ask, open the contact page with ?topic= and one of the topics keys, such as ?topic=licence. Never send children\'s names or photos.',
    },
  }
}

/** The OpenAPI document for the static catalog. Its schemas also check the build (tests/agent-catalog.test.js). */
export function catalogOpenApi(domain, locales = siteLocales) {
  const localized = { type: 'object', required: siteLocales, properties: Object.fromEntries(locales.map(lang => [lang, {}])) }
  const parameter = {
    type: 'object', required: ['name', 'type', 'default', 'description'],
    properties: {
      name: { type: 'string' }, type: { enum: ['string', 'integer'] }, enum: { type: 'array' }, minimum: { type: 'integer' },
      maximum: { type: 'integer' }, multipleOf: { type: 'integer' }, unit: { type: 'string' }, default: {}, description: { type: 'string' }, labels: localized,
    },
  }
  const json = ref => ({ content: { 'application/json': { schema: { $ref: '#/components/schemas/' + ref } } } })
  return {
    openapi: '3.1.1',
    info: {
      title: 'Open Flight design catalog',
      version: '1',
      summary: 'Static JSON describing the Open Flight paper models. Read-only, no account or key.',
      description: 'GET only. Localized fields are keyed by language tag. The index lists the built languages. Designs are licensed CC BY-NC 4.0: credit Open Flight with each model\'s credit line and do not use them commercially without permission. For editing with revisions and durable export jobs, run the local API from the source repository.',
      license: { name: designLicense.name, identifier: designLicense.spdx },
    },
    servers: [{ url: domain.replace(/\/$/, '') }],
    externalDocs: { url: domain + 'llms.txt', description: 'Guide for agents' },
    paths: {
      '/api/v1/index.json': { get: { operationId: 'getCatalogIndex', summary: 'Where everything is: models, labs, browser tools, licence', responses: { 200: { description: 'Catalog index', ...json('Index') } } } },
      '/api/v1/models.json': { get: { operationId: 'listModels', summary: 'All fourteen designs', responses: { 200: { description: 'Design list', ...json('ModelList') } } } },
      '/api/v1/models/{slug}.json': {
        get: {
          operationId: 'getModel', summary: 'One design with steps, lab parameters and printables',
          parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string', enum: plates.map(plate => plate.model) } }],
          responses: { 200: { description: 'Design', ...json('Model') }, 404: { description: 'No such design' } },
        },
      },
      '/print/manifest.json': { get: { operationId: 'getPrintManifest', summary: 'Every Print & Play PDF with its size in bytes and pages', responses: { 200: { description: 'Print manifest', content: { 'application/json': { schema: { type: 'object' } } } } } } },
    },
    components: {
      schemas: {
        Localized: localized,
        Parameter: parameter,
        ModelSummary: {
          type: 'object',
          required: ['id', 'slug', 'family', 'chapter', 'name', 'summary', 'page', 'detail', 'image', 'printable', 'license', 'credit', 'commercialLicensing'],
          properties: {
            id: { type: 'string', pattern: '^[ABF][1-9]$' }, slug: { type: 'string' }, family: { enum: ['airplane', 'butterfly', 'object'] },
            chapter: { type: 'string' }, name: localized, summary: localized, flight: localized, provenance: localized,
            basedOn: { oneOf: [{ type: 'null' }, localized] }, page: localized, detail: { type: 'string', format: 'uri' },
            image: { type: 'string', format: 'uri' }, printable: { type: 'object', required: papers, properties: Object.fromEntries(papers.map(p => [p, localized])) },
            lab: { oneOf: [{ type: 'null' }, localized] }, license: { const: designLicense.spdx }, credit: localized,
            commercialLicensing: { enum: Object.keys(commercialRights) },
          },
        },
        ModelList: {
          type: 'object', required: ['license', 'models'],
          properties: { license: { type: 'object' }, evidence: localized, models: { type: 'array', minItems: plates.length, maxItems: plates.length, items: { $ref: '#/components/schemas/ModelSummary' } } },
        },
        Model: {
          allOf: [{ $ref: '#/components/schemas/ModelSummary' }],
          type: 'object',
          required: ['materials', 'steps', 'launch', 'trim', 'pageParameters', 'printAndPlay', 'licenseTerms', 'creditHtml', 'evidence'],
          properties: {
            licenseTerms: { type: 'object', required: ['spdx', 'url', 'legalcode'], properties: { spdx: { const: designLicense.spdx }, url: { const: designLicense.url } } },
            creditHtml: localized,
            steps: localized, materials: localized, launch: localized, trim: localized,
            pageParameters: { type: 'object', required: ['urlTemplate', 'parameters'], properties: { parameters: { type: 'array', items: { $ref: '#/components/schemas/Parameter' } } } },
            labDetails: { oneOf: [{ type: 'null' }, { type: 'object', required: ['name', 'url', 'urlTemplate', 'parameters'], properties: { parameters: { type: 'array', items: { $ref: '#/components/schemas/Parameter' } } } }] },
            evidence: localized,
          },
        },
        Index: { type: 'object', required: ['models', 'model', 'license', 'labs', 'browserTools'] },
      },
    },
  }
}

/** Everything an agent needs to start, in one short page. */
function llms(domain, models, locales) {
  const line = item => `- [${item.id} ${item.name.en}](${item.page.en}): ${item.summary.en}. JSON: ${item.detail}`
  const families = [['airplane', 'Airplanes'], ['butterfly', 'Butterflies'], ['object', 'Flying objects']]
  const tools = group => Object.keys(pageTools[group]).map(name => '`' + name + '`').join(', ')
  return `# Open Flight

> ${book.title.en} (${book.collection.en}): fourteen paper models that fly, each from one sheet, with build steps, launch and trim notes and an experiment for each. Read and print in ${locales.map(lang => `[${lang}](${domain}${siteLocales.includes(lang) ? publicPath('home', lang) : localePath(lang) + '/'})`).join(', ')}. The designs are licensed CC BY-NC 4.0: use, adapt and translate them for non-commercial purposes and credit Open Flight with the model's credit line. Selling them or other commercial use needs permission.

Model pages and chapters are plain HTML that reads without JavaScript; the labs need it. Every design is also available as JSON, and the labs can be driven by URL or by browser tools.

## Start here

- [Design catalog index](${domain}api/v1/index.json): models, labs, browser tools, licence and how to credit.
- [All fourteen designs](${domain}api/v1/models.json): names, pages, printable PDFs, labs and credit lines by language tag.
- [OpenAPI for the catalog](${domain}api/v1/openapi.json): read-only static JSON, no account or key, CORS open.
- [Whole catalog as text](${domain}llms-full.txt): every design's steps, launch, trim and lab settings in English.
- [Use our designs](${domain}use/): what you may do, what needs permission, how to credit.

## Designs

${families.map(([family, title]) => '### ' + title + '\n\n' + models.filter(item => item.family === family).map(line).join('\n')).join('\n\n')}

Also: [The Art of Floating](${domain}${publicPath(balloonRoute, 'en')}), a paper balloon lesson with folding guides.

Classroom workshops (plain HTML and printable): ${workshops.map(item => `[${item.name.en}](${domain}${publicPath('teachers/' + item.slug, 'en')}) (${item.facts.time.en}, ${item.model.en})`).join(', ')}. Each has a timed plan, materials, a team log and a follow-up question. [All workshops](${domain}${publicPath('teachers', 'en')}).

## Change a design

- Model pages accept \`?colors=<id>&paper=A4|US_LETTER\`. The print button then gives the matching PDF.
- [Airplane lab](${domain}planes.html): \`planes.html?model=<slug>&lang=en|es|ru&paper=A4|US_LETTER&edge=cut|whole&keel=<mm>&tips=<mm>&livery=heritage|festival|pencil|airshow&view=guide|fold|flight\`. Keel and tip ranges differ per model: read \`labDetails.parameters\` in the model JSON.
- [Butterfly lab](${domain}costa.html): \`costa.html?species=monarch|morpho|swallowtail&lang=…&span=150–180 (even mm)&colors=<id>&paper=…\`.
- [Print & Play](${domain}print/): up to three designs in one PDF. \`/print/#add=A4\` adds a plate. Ready-made PDFs are listed in the [print manifest](${domain}print/manifest.json).

## Make a flyer with your assistant

Connect a Streamable HTTP client to \`${domain}mcp\`. [Setup, privacy and sample kit](${domain}agents/). For a local session, see the maker guide in the source repository.

## Browser tools

On every page, \`window.openflight\` lists and runs tools: \`await openflight.call('openflight_get_model', { model: 'A4' })\`. Browsers with WebMCP (\`document.modelContext\`) get the same tools. They call the same functions as the page's buttons, so what you change is what a person sees, and the page address updates to a link that reopens the design. Tools return JSON; a problem comes back as \`{ error }\` with the allowed values.

- Every page: ${tools('site')}
- Model pages: ${tools('plate')}
- Airplane lab: ${tools('planes')}
- Butterfly lab: ${tools('costa')}

## Credit and evidence

- Credit each design with its credit line, for example: ${creditLine('tupolev-tu144', 'en')}
- For a changed design, say "Adapted from" and list your changes. Do not imply that Open Flight endorses it.
- ${catalogEvidence.en}

## For organisations

- [Work with Open Flight](${domain}${publicPath('organizations', 'en')}): sponsorship, a licence for academies and camps, design licensing, the classroom unit and the book. Each offer says who it is for, what it includes, what it needs and how to ask. The designs stay free for non-commercial use.
- [License a design](${domain}${publicPath('organizations/licensing', 'en')}): which designs can be licensed commercially. ${commercialRights['not-available'].map(model => plateFor(model).id).join(', ')} are not available: their original designers' credit or permission is not settled. ${commercialRights['after-source-check'].map(model => plateFor(model).id).join(', ')} can be licensed only after a source check of the activity or book they follow. Each model's \`commercialLicensing\` field says the same.
- [Branded kits](${domain}${publicPath('organizations/branded-kits', 'en')}): concept renders of an A4 Delta Comet in a company's livery, shown with fictional example brands and a placeholder logo. Only A1–A4 can carry a brand; a printed sample is approved before any run. Ask with \`?topic=licence\` (own printing) or \`?topic=sponsor\` (school packs).
- [Ask us](${domain}${publicPath('contact', 'en')}): add \`?topic=\` with ${['sponsor', 'academy', 'licence', 'unit', 'pilot', 'publishing'].map(topic => '`' + topic + '`').join(', ')} to preselect the subject. Never send children's names or photos.
- [Evidence and pilots](${domain}${publicPath('evidence', 'en')}): observed group sessions, counted only from reviewed records, and how a school, library or museum can run a pilot of two or three classes.

## Run it yourself

- [Source and setup](${repository}#run-it-yourself): the local HTTP API and MCP server (stdio) add design revisions, forks and durable export jobs.
- [HTTP contract](${repository}/blob/main/api/openapi.json) · [MCP tool catalog](${repository}/blob/main/api/mcp-tools.json) · [Licences and credits](${repository}/blob/main/NOTICES.md)
`
}

/** The whole catalog in English, for models that read one file. */
function llmsFull(domain, details) {
  const parameters = list => list.map(p => `  - \`${p.name}\`: ${p.enum ? p.enum.join(' | ') : p.minimum + '–' + p.maximum + (p.unit ? ' ' + p.unit : '') + (p.multipleOf ? ', steps of ' + p.multipleOf : '')}; default ${p.default}. ${p.description}`).join('\n')
  const section = d => `## ${d.id} ${d.name.en}

${d.summary.en}. ${d.flight.en}.

- Page: ${d.page.en} (Spanish ${d.page.es}, Russian ${d.page.ru})
- JSON: ${d.detail}
- Print (A4): ${d.printable.A4.en} · US Letter: ${d.printable.US_LETTER.en}
- Credit: ${d.credit.en}
- You need: ${d.materials.en}

### Steps

${d.steps.en.map(s => `${s.step}. ${s.title ? s.title + '. ' : ''}${s.action}${s.check ? ' Check: ' + s.check : ''}`).join('\n')}

### Launch and trim

${d.launch.en}

${d.trim.en.rows.map(row => `- ${row.see}: ${row.fix}`).join('\n')}

${d.trim.en.note}

### Try this

${[d.tryThis.en.question, d.tryThis.en.prediction && 'Predict: ' + d.tryThis.en.prediction, ...(d.tryThis.en.steps ?? []).map(s => '- ' + s), d.tryThis.en.lookFor && 'Look for: ' + d.tryThis.en.lookFor].filter(Boolean).join('\n')}

### Change it

- Page: \`${d.pageParameters.urlTemplate.en}\`
${parameters(d.pageParameters.parameters)}
${d.labDetails ? `- ${d.labDetails.name}: \`${d.labDetails.urlTemplate}\`\n${parameters(d.labDetails.parameters)}` : ''}
`
  return `# Open Flight: the whole design catalog

> Every design in ${book.title.en} (${book.collection.en}), in English. Spanish and Russian are in the JSON (${domain}api/v1/models.json). Designs are CC BY-NC 4.0: non-commercial use with credit to Open Flight. ${catalogEvidence.en}

${details.map(section).join('\n')}`
}

const headers = `# Let apps and agents on other sites read the design catalog.
/api/v1/*
  Access-Control-Allow-Origin: *
  X-Content-Type-Options: nosniff
/print/manifest.json
  Access-Control-Allow-Origin: *
/llms.txt
  Access-Control-Allow-Origin: *
/llms-full.txt
  Access-Control-Allow-Origin: *
/.well-known/api-catalog
  Access-Control-Allow-Origin: *
  Content-Type: application/linkset+json
`

function checkLinks(out, domain, details) {
  const local = url => url.startsWith(domain) ? decodeURI(url.slice(domain.length).split(/[?#]/)[0]) : null
  for (const item of details) {
    const urls = [item.image, ...Object.values(item.page), ...Object.values(item.printable).flatMap(Object.values),
      ...Object.values(item.printAndPlay.single).flatMap(Object.values)]
    for (const url of urls) {
      const path = local(url)
      if (path !== null && !existsSync(join(out, path.endsWith('/') || path === '' ? path + 'index.html' : path)))
        throw new Error('The design catalog links to a missing file: ' + url)
    }
  }
}

/** The catalog's documents, without writing them. */
export function agentCatalog(domain) {
  return {
    index: index(domain),
    models: plates.map(plate => summary(plate, domain)),
    details: plates.map(plate => detail(plate, domain)),
    openapi: catalogOpenApi(domain),
  }
}

/**
 * Write the catalog into the built site at `out`. Call after Print & Play has been built: with
 * `verify` (the default) it fails if a file the catalog links to is missing.
 */
export function buildAgentApi(out, { domain, verify = true }) {
  const write = (path, value) => {
    mkdirSync(dirname(join(out, path)), { recursive: true })
    writeFileSync(join(out, path), typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n')
  }
  const translations = webLocales.flatMap(locale => {
    const slug = localePath(locale)
    const path = join(out, 'downloads', slug, 'manifest.json')
    if (!existsSync(path) || !existsSync(join(out, slug, 'index.html'))) return []
    const { links } = JSON.parse(readFileSync(path, 'utf8'))
    const dictionary = JSON.parse(readFileSync(join(out, 'assets/copy/web', locale + '.json'), 'utf8'))
    return [{ locale, slug, links, dictionary }]
  })
  function translate(value, { slug, links, dictionary }) {
    if (value.startsWith(domain)) {
      const url = new URL(value)
      if (links[url.pathname]) url.pathname = links[url.pathname]
      else if (existsSync(join(out, slug, url.pathname, url.pathname.endsWith('/') ? 'index.html' : ''))) {
        url.pathname = '/' + slug + url.pathname
        if (url.searchParams.get('lang') === 'en') url.searchParams.delete('lang')
      }
      return url.href
    }
    return Object.hasOwn(dictionary, value) ? dictionary[value] : value
  }
  const visit = (value, map) => {
    if (typeof value === 'string') return map(value)
    if (Array.isArray(value)) return value.map(item => visit(item, map))
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, visit(item, map)]))
    return value
  }
  function localize(value) {
    if (Array.isArray(value)) return value.map(localize)
    if (!value || typeof value !== 'object') return value
    if (siteLocales.every(lang => Object.hasOwn(value, lang))) return {
      ...value, ...Object.fromEntries(translations.map(item => [item.locale, visit(value.en, text => translate(text, item))])),
    }
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item)]))
  }
  const models = localize(plates.map(plate => summary(plate, domain)))
  const details = localize(plates.map(plate => detail(plate, domain)))
  const locales = [...siteLocales, ...translations.map(item => item.locale)]
  // Every file and page the catalog points to must exist in this build.
  if (verify) checkLinks(out, domain, details)
  write('api/v1/index.json', { ...localize(index(domain)), languages: locales })
  write('api/v1/models.json', localize({ license: { ...designLicense, summary: licenseScope.summary }, evidence: catalogEvidence, models }))
  for (const item of details) write('api/v1/models/' + item.slug + '.json', item)
  write('api/v1/openapi.json', catalogOpenApi(domain, locales))
  write('.well-known/api-catalog', {
    linkset: [
      { anchor: domain + '.well-known/api-catalog', item: [{ href: domain + 'api/v1/index.json' }] },
      {
        anchor: domain + 'api/v1/index.json',
        'service-desc': [{ href: domain + 'api/v1/openapi.json', type: 'application/vnd.oai.openapi+json' }],
        'service-doc': [{ href: domain + 'llms.txt', type: 'text/plain' }, { href: domain + 'use/', type: 'text/html' }],
        license: [{ href: designLicense.url }],
      },
    ],
  })
  write('llms.txt', llms(domain, models, locales))
  write('llms-full.txt', llmsFull(domain, details))
  const existing = existsSync(join(out, '_headers')) ? readFileSync(join(out, '_headers'), 'utf8') + '\n' : ''
  write('_headers', existing + headers)
  return { models: models.length }
}
