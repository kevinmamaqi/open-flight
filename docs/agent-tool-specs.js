// The tools a browser agent can call on openflight.design, described once. The pages bind each
// tool to the same functions their buttons and controls use (agent-tools.js registers them with
// WebMCP where the browser offers it and always as window.openflight). The build reads this file
// for llms.txt, llms-full.txt and /api/v1/index.json, so the published list matches the pages.
import { motifs } from './assets/planes/flash-art.js?v=308b50cdb340'
import { labPrintLocales } from './assets/lab-print.js?v=308b50cdb340'
export const toolLocales = ['en', 'es', 'ru', ...labPrintLocales]
const paper = { type: 'string', enum: ['A4', 'US_LETTER'], description: 'Paper size. Print at 100% (actual size).' }
const lang = { type: 'string', enum: toolLocales, description: 'Language of the returned text. Defaults to the page language.' }
const model = {
  type: 'string',
  description: 'A design: its plate ID (A1–A8, B1–B3, F1–F3) or its slug (for example tupolev-tu144, monarch, ring).',
}
const deliver = {
  type: 'string', enum: ['download', 'return'],
  description: 'download saves the file in the browser like the page button; return gives the text or a temporary blob URL.',
}
const object = (properties = {}, required = []) => ({ type: 'object', properties, required, additionalProperties: false })

/** Tools on every page of the site. They read the public design catalog under /api/v1/. */
export const siteTools = {
  openflight_list_models: {
    description: 'List the fourteen Open Flight paper models (airplanes, butterflies and flying objects) with their pages, printable PDFs, labs and credit lines.',
    inputSchema: object({ family: { type: 'string', enum: ['airplane', 'butterfly', 'object'], description: 'Only this family.' }, lang }),
    annotations: { readOnlyHint: true },
  },
  openflight_get_model: {
    description: 'Get one design: materials, build steps, launch and trim notes, the experiment to try, lab parameters with their ranges, printable files, licence and credit line.',
    inputSchema: object({ model, lang }, ['model']),
    annotations: { readOnlyHint: true },
  },
  openflight_credit_line: {
    description: 'The credit line to use when sharing or adapting a design (licence CC BY-NC 4.0: non-commercial use with credit to Open Flight).',
    inputSchema: object({ model, lang, format: { type: 'string', enum: ['text', 'html'], description: 'Plain text for print and video, or HTML with links.' } }, ['model']),
    annotations: { readOnlyHint: true },
  },
}

/** Tools on a model page such as /airplanes/tupolev-tu144/. */
export const plateTools = {
  openflight_page_get_design: {
    description: 'Read the design shown on this page: its colours and paper size, the printable PDF link, the build steps and the credit line.',
    inputSchema: object(),
    annotations: { readOnlyHint: true },
  },
  openflight_page_set_options: {
    description: 'Choose the colours and paper size on this page, exactly as the colour buttons and paper menu do. Returns the updated print link.',
    inputSchema: object({
      colors: { type: 'string', description: 'A colour scheme ID from openflight_page_get_design (colorOptions).' },
      paper,
      pattern: { type: 'string', enum: motifs, description: 'Airplanes only. Selects Flash.' },
      inks: { type: 'array', minItems: 4, maxItems: 4, items: { type: 'string', pattern: '^#[a-fA-F0-9]{6}$' }, description: 'Four Flash colours in #RRGGBB, from dark base to highlight.' },
    }),
  },
  openflight_page_print: {
    description: 'Get the printable PDF with the chosen colours and paper. Default colours use the published PDF; other colours are drawn in the browser.',
    inputSchema: object({ deliver }),
  },
}

/** Tools in the airplane lab (planes.html). */
export const planeTools = {
  openflight_plane_get_design: {
    description: 'Read the airplane open in the lab: model, paper, sheet edge, keel depth and wingtip fold in mm, livery, the allowed ranges for this model, the current fold step and a link that reopens this exact design.',
    inputSchema: object(),
    annotations: { readOnlyHint: true },
  },
  openflight_plane_set_design: {
    description: 'Change the airplane through the same controls a person uses. Choosing another model resets keel and wingtips to that model’s defaults unless you pass them. Values outside the model’s range are refused with the allowed range.',
    inputSchema: object({
      model,
      paper,
      edge: { type: 'string', enum: ['cut', 'whole'], description: 'cut prints a border 7 mm inside the sheet to cut along; whole folds the entire sheet with no cutting.' },
      keel: { type: 'integer', minimum: 0, maximum: 40, description: 'Keel (body) depth in mm. Each model has its own range, see openflight_plane_get_design.' },
      tips: { type: 'integer', minimum: 0, maximum: 40, description: 'Wingtip fold or fin height in mm. Each model has its own range.' },
      livery: { type: 'string', enum: ['heritage', 'festival', 'pencil', 'airshow'], description: 'Printed colour scheme.' },
      view: { type: 'string', enum: ['guide', 'fold', 'flight'], description: 'Fold diagrams, 3D folds or the flight path.' },
    }),
  },
  openflight_plane_get_steps: {
    description: 'The fold steps for the airplane in the lab, in the page language.',
    inputSchema: object(),
    annotations: { readOnlyHint: true },
  },
  openflight_plane_go_to_step: {
    description: 'Show one fold step in the lab’s guide (1 is the first step).',
    inputSchema: object({ step: { type: 'integer', minimum: 1, maximum: 40 } }, ['step']),
  },
  openflight_plane_export: {
    description: 'Export the airplane in the lab as the build PDF, the cut-and-fold SVG, the illustrated HTML guide or the settings file that reopens it (format open-flight-plane).',
    inputSchema: object({ format: { type: 'string', enum: ['pdf', 'svg', 'guide', 'settings'] }, deliver }, ['format']),
  },
}

/** Tools in the butterfly lab (costa.html). */
export const butterflyTools = {
  openflight_butterfly_get_design: {
    description: 'Read the dart butterfly open in the lab: species, finished wingspan in mm, colours, paper, the model’s balance estimates and a link that reopens this exact design.',
    inputSchema: object(),
    annotations: { readOnlyHint: true },
  },
  openflight_butterfly_set_design: {
    description: 'Change the butterfly through the lab’s controls. The wingspan is 150–180 mm in steps of 2.',
    inputSchema: object({
      species: { type: 'string', enum: ['monarch', 'morpho', 'swallowtail'] },
      span: { type: 'integer', minimum: 150, maximum: 180, multipleOf: 2, description: 'Finished wingspan in mm.' },
      colors: { type: 'string', description: 'A colour scheme ID from openflight_butterfly_get_design (colorOptions).' },
      paper,
    }),
  },
  openflight_butterfly_export: {
    description: 'Make the three-page PDF (cut sheet, its back and the build steps) for the butterfly in the lab.',
    inputSchema: object({ deliver }),
  },
}

export const pageTools = { site: siteTools, plate: plateTools, planes: planeTools, costa: butterflyTools }
export const toolSpecs = Object.assign({}, ...Object.values(pageTools))
