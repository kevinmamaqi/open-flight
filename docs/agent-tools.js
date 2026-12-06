// Browser tools for agents. Every page offers the catalog tools; the labs and model pages add their
// own, bound to the same functions as their buttons. Each tool is offered in two ways:
//
// - window.openflight, for any browser automation:
//     await openflight.call('openflight_list_models', { family: 'airplane' })
// - WebMCP (document.modelContext.registerTool), an experimental Chrome API, when the browser has it.
//
// Arguments are checked against the tool's schema here, because browsers do not validate them.
// A problem comes back as { error } with the allowed values, never as a thrown exception.
import { siteTools, toolLocales, toolSpecs } from './agent-tool-specs.js?v=b38fc8f0b44e'

const siteRoot = typeof document === 'undefined' ? null : new URL('./', import.meta.url)
const registry = new Map()

/** The page language, or English. */
export const pageLanguage = () => {
  const lang = typeof document === 'undefined' ? 'en' : document.documentElement.lang
  return toolLocales.includes(lang) ? lang : 'en'
}

/**
 * Check arguments against the small JSON Schema subset the tool specs use. Whole numbers given as
 * strings are accepted. Returns { args } or { error }.
 */
export function checkArguments(schema, input) {
  if (input === undefined || input === null) input = {}
  if (typeof input !== 'object' || Array.isArray(input)) return { error: 'Pass the arguments as a JSON object.' }
  const properties = schema.properties ?? {}
  const args = {}
  for (const [key, raw] of Object.entries(input)) {
    const rule = properties[key]
    if (!rule) {
      if (schema.additionalProperties === false)
        return { error: 'Unknown argument ' + key + '. Allowed: ' + (Object.keys(properties).join(', ') || 'none') + '.' }
      continue
    }
    if (raw === undefined || raw === null) continue
    let value = raw
    if (rule.type === 'integer' && typeof value === 'string' && /^-?\d+$/.test(value.trim())) value = Number(value)
    if (rule.type === 'integer' && !Number.isInteger(value)) return { error: key + ' must be a whole number.' }
    if (rule.type === 'string' && typeof value !== 'string') return { error: key + ' must be a string.' }
    if (rule.enum && !rule.enum.includes(value)) return { error: key + ' must be one of: ' + rule.enum.join(', ') + '.' }
    if (rule.minimum !== undefined && value < rule.minimum) return { error: key + ' must be at least ' + rule.minimum + '.' }
    if (rule.maximum !== undefined && value > rule.maximum) return { error: key + ' must be at most ' + rule.maximum + '.' }
    if (rule.multipleOf && value % rule.multipleOf !== 0) return { error: key + ' must be a multiple of ' + rule.multipleOf + '.' }
    args[key] = value
  }
  for (const key of schema.required ?? []) if (args[key] === undefined) return { error: 'Missing ' + key + '.' }
  return { args }
}

/** Select the requested translation in each language map in the catalog. */
export function localize(value, lang) {
  if (Array.isArray(value)) return value.map(item => localize(item, lang))
  if (!value || typeof value !== 'object') return value
  const keys = Object.keys(value)
  if (['en', 'es', 'ru'].every(key => Object.hasOwn(value, key)) && keys.every(key => toolLocales.includes(key)))
    return localize(Object.hasOwn(value, lang) ? value[lang] : value.en, lang)
  return Object.fromEntries(keys.map(key => [key, localize(value[key], lang)]))
}

async function run(name, input) {
  const tool = registry.get(name)
  if (!tool) return { error: 'This page has no tool ' + name + '. Available: ' + [...registry.keys()].join(', ') + '.' }
  const checked = checkArguments(tool.spec.inputSchema, input)
  if (checked.error) return checked
  try {
    return await tool.execute(checked.args)
  } catch (error) {
    return { error: String(error?.message ?? error) }
  }
}

const describe = name => {
  const { description, inputSchema, annotations } = registry.get(name).spec
  return { name, description, inputSchema, annotations: annotations ?? {} }
}

function offerToWebMCP(name) {
  const context = document.modelContext ?? navigator.modelContext
  if (typeof context?.registerTool !== 'function') return
  try {
    const { description, inputSchema, annotations } = registry.get(name).spec
    const pending = context.registerTool({ name, description, inputSchema, annotations: annotations ?? {}, execute: input => run(name, input) })
    pending?.catch?.(() => {})
  } catch {
    /* The API is experimental; window.openflight still works. */
  }
}

/** Offer tools on this page. `bindings` maps a tool name from agent-tool-specs.js to its function. */
export function exposeTools(bindings) {
  if (typeof document === 'undefined') return
  for (const [name, execute] of Object.entries(bindings)) {
    if (!toolSpecs[name]) throw new Error('Describe ' + name + ' in agent-tool-specs.js first')
    if (registry.has(name)) continue
    registry.set(name, { spec: toolSpecs[name], execute })
    offerToWebMCP(name)
  }
  document.documentElement.dataset.agentTools = [...registry.keys()].join(' ')
  window.dispatchEvent(new CustomEvent('openflight:tools', { detail: { tools: [...registry.keys()] } }))
}

/** A file made in the browser: saved like the page button does, or returned for the agent. */
export function deliverFile(content, type, filename, deliver = 'download') {
  const blob = content instanceof Blob ? content : new Blob([content], { type })
  if (deliver === 'return' && typeof content === 'string') return { filename, type, bytes: blob.size, text: content }
  const url = URL.createObjectURL(blob)
  if (deliver === 'return') {
    setTimeout(() => URL.revokeObjectURL(url), 600_000)
    return { filename, type, bytes: blob.size, url, note: 'A blob URL that works in this tab for ten minutes.' }
  }
  const link = Object.assign(document.createElement('a'), { href: url, download: filename })
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
  return { filename, type, bytes: blob.size, delivered: 'download' }
}

const loaded = new Map()
/** Read a file of the public catalog, relative to the site root. */
export function catalogFile(path) {
  if (!loaded.has(path))
    loaded.set(path, fetch(new URL(path, siteRoot)).then(response => {
      if (!response.ok) throw new Error('The design catalog is not available here (' + response.status + ' for ' + path + ').')
      return response.json()
    }).catch(error => {
      loaded.delete(path)
      throw error
    }))
  return loaded.get(path)
}

/** Find a design by plate ID or slug in the catalog list. */
export async function findModel(value) {
  const { models } = await catalogFile('api/v1/models.json')
  const wanted = String(value).trim().toLowerCase()
  const found = models.find(item => item.id.toLowerCase() === wanted || item.slug === wanted)
  if (!found) throw new Error('No design ' + value + '. Use a plate ID (' + models.map(item => item.id).join(', ') + ') or a slug.')
  return found
}

const site = {
  openflight_list_models: async ({ family, lang = pageLanguage() }) => {
    const { models, license } = await catalogFile('api/v1/models.json')
    return localize({ models: models.filter(item => !family || item.family === family), license }, lang)
  },
  openflight_get_model: async ({ model, lang = pageLanguage() }) => {
    const found = await findModel(model)
    return localize(await catalogFile('api/v1/models/' + found.slug + '.json'), lang)
  },
  openflight_credit_line: async ({ model, lang = pageLanguage(), format = 'text' }) => {
    const found = await findModel(model)
    const detail = await catalogFile('api/v1/models/' + found.slug + '.json')
    const credit = localize(format === 'html' ? detail.creditHtml : detail.credit, lang)
    return { model: found.id, credit, license: detail.licenseTerms.short, licenseUrl: detail.licenseTerms.url, howToCredit: new URL((lang === 'en' ? '' : lang.toLowerCase() + '/') + 'use/', siteRoot).href }
  },
}

/** Called once per page by atlas-nav.js. */
export function exposeSiteTools() {
  if (typeof window === 'undefined' || window.openflight) return
  window.openflight = Object.freeze({
    version: 1,
    catalog: new URL('api/v1/index.json', siteRoot).href,
    guide: new URL('llms.txt', siteRoot).href,
    tools: () => [...registry.keys()].map(describe),
    call: (name, args) => run(name, args),
  })
  exposeTools(Object.fromEntries(Object.keys(siteTools).map(name => [name, site[name]])))
}
