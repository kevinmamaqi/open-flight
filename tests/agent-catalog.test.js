// The public design catalog, the credit line and the browser tools for agents.
import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import Ajv2020 from 'ajv/dist/2020.js'
import { plates } from '../apps/editor/book/catalog.js'
import { basedOn, creditHtml, creditLine, designLicense } from '../apps/editor/design-license.js'
import { checkArguments, localize } from '../apps/editor/agent-tools.js'
import { pageTools, toolSpecs } from '../apps/editor/agent-tool-specs.js'
import { plateMarkup, plateSteps } from '../apps/editor/plate.js'
import { renderProduct } from '../apps/editor/site-pages.js'
import { agentCatalog, buildAgentApi } from '../scripts/build_agent_api.mjs'

const domain = 'https://openflight.design/'
const langs = ['en', 'es', 'ru']

test('every design has a credit line with title, author, source and licence in all three languages', () => {
  for (const { id, model } of plates)
    for (const lang of langs) {
      const line = creditLine(model, lang)
      assert.ok(line.includes('(' + id + ')') && line.includes('Open Flight') && line.endsWith('· CC BY-NC 4.0'), line)
      assert.ok(line.includes('openflight.design/' + (lang === 'en' ? '' : lang + '/')), line)
      assert.match(creditHtml(model, lang), /rel="license" href="https:\/\/creativecommons\.org\/licenses\/by-nc\/4\.0\/"/)
    }
})

test('record planes and flying objects credit the original as well as Open Flight', () => {
  assert.match(creditLine('red-dart'), /Red Dart by Lazar Krstić/)
  assert.match(creditLine('sky-king', 'es'), /Sky King de Takuo Toda/)
  assert.match(creditLine('crescent-boomerang'), /flown by Seunghoon Lee/)
  assert.match(creditLine('ring'), /NASA\/JPL/)
  assert.match(creditLine('tandem', 'ru'), /Уильямса/)
  for (const model of ['boeing-747', 'tupolev-tu144', 'monarch', 'morpho', 'swallowtail']) assert.equal(basedOn(model, 'en'), null)
})

test('model pages show the licence, the credit line and the design data link', () => {
  const html = plateMarkup('tupolev-tu144', 'es', '../../../')
  assert.match(html, /id="use"/)
  assert.ok(html.includes(creditLine('tupolev-tu144', 'es')))
  assert.match(html, /rel="license" href="https:\/\/creativecommons\.org\/licenses\/by-nc\/4\.0\/"/)
  assert.match(html, /api\/v1\/models\/tupolev-tu144\.json/)
  assert.match(html, /data-copy-credit hidden/, 'the copy button needs JavaScript, so it starts hidden')
})

test('model pages describe the design as schema.org HowTo with licence and steps', () => {
  for (const lang of langs) {
    const html = renderProduct('airplanes/red-dart', lang)
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m => JSON.parse(m[1]))
    const howTo = blocks.find(block => block['@type'] === 'HowTo')
    assert.ok(howTo, 'HowTo block')
    assert.equal(howTo.license, designLicense.url)
    assert.equal(howTo.creditText, creditLine('red-dart', lang))
    assert.equal(howTo.step.length, plateSteps('red-dart', lang).length)
    assert.equal(howTo.isBasedOn['@type'], 'CreativeWork')
    assert.match(html, /<link rel="license"/)
    assert.match(html, /<link rel="alternate" type="application\/json"[^>]+models\/red-dart\.json/)
  }
  assert.ok(!renderProduct('teachers', 'en').includes('"HowTo"'), 'only model pages are HowTo')
})

test('the use page exists in three languages and links the catalog for agents', () => {
  for (const lang of langs) {
    const html = renderProduct('use', lang)
    assert.match(html, /CC BY-NC 4\.0/)
    assert.match(html, /llms\.txt/)
    assert.match(html, /api\/v1\/models\.json/)
    assert.ok(html.includes(creditLine('tupolev-tu144', lang)))
  }
})

test('the catalog matches its own OpenAPI schemas', () => {
  const { models, details, openapi, index } = agentCatalog(domain)
  assert.equal(models.length, 14)
  const ajv = new Ajv2020({ strict: false, validateFormats: false })
  for (const [name, schema] of Object.entries(openapi.components.schemas)) ajv.addSchema(schema, '#/components/schemas/' + name)
  const check = (name, value) => {
    const validate = ajv.getSchema('#/components/schemas/' + name)
    assert.ok(validate(value), name + ': ' + JSON.stringify(validate.errors?.slice(0, 3)))
  }
  check('ModelList', { license: {}, models })
  for (const item of details) check('Model', item)
  check('Index', index)
  assert.deepEqual(openapi.paths['/api/v1/models/{slug}.json'].get.parameters[0].schema.enum, plates.map(p => p.model))
})

test('lab parameters in the catalog follow each model’s real ranges', () => {
  const { details } = agentCatalog(domain)
  const get = slug => details.find(item => item.slug === slug)
  const keel = get('red-dart').labDetails.parameters.find(p => p.name === 'keel')
  assert.deepEqual([keel.minimum, keel.maximum], [8, 16])
  assert.deepEqual(get('red-dart').labDetails.parameters.find(p => p.name === 'tips').maximum, 0)
  const span = get('morpho').labDetails.parameters.find(p => p.name === 'span')
  assert.deepEqual([span.minimum, span.maximum, span.multipleOf, span.default], [150, 180, 2, 176])
  assert.equal(get('ring').labDetails, null)
  assert.deepEqual(get('ring').pageParameters.parameters.find(p => p.name === 'colors').enum, ['field', 'sunset', 'indigo'])
  assert.match(get('tupolev-tu144').lab.en, /planes\.html\?lang=en&model=tupolev-tu144$/)
  for (const item of details) assert.ok(item.facts.en.every(row => row.evidence === null || typeof row.evidence === 'string'))
})

test('the catalog writes llms.txt, the API files and CORS headers', () => {
  const out = mkdtempSync(join(tmpdir(), 'open-flight-catalog-'))
  try {
    buildAgentApi(out, { domain, verify: false })
    const llms = readFileSync(join(out, 'llms.txt'), 'utf8')
    for (const plate of plates) assert.ok(llms.includes('[' + plate.id + ' '), plate.id)
    for (const name of Object.keys(toolSpecs)) assert.ok(llms.includes(name), name)
    assert.match(llms, /CC BY-NC 4\.0/)
    // Agents learn the commercial status of every design and how to ask, without crawling the pages.
    assert.match(llms, /A5, A6, A7, A8 are not available/)
    assert.match(llms, /F1, F2, F3 can be licensed only after a source check/)
    for (const topic of ['sponsor', 'academy', 'licence', 'unit', 'pilot', 'publishing']) assert.ok(llms.includes('`' + topic + '`'), topic)
    const { organizations } = JSON.parse(readFileSync(join(out, 'api/v1/index.json'), 'utf8'))
    assert.equal(organizations.contact.en, domain + 'contact/')
    for (const topic of ['sponsor', 'academy', 'licence', 'unit', 'pilot', 'publishing']) assert.ok(organizations.topics[topic], topic)
    const full = readFileSync(join(out, 'llms-full.txt'), 'utf8')
    assert.equal(full.match(/^## [ABF]\d /gm).length, 14)
    const catalog = JSON.parse(readFileSync(join(out, '.well-known/api-catalog'), 'utf8'))
    assert.equal(catalog.linkset[1]['service-desc'][0].href, domain + 'api/v1/openapi.json')
    assert.match(readFileSync(join(out, '_headers'), 'utf8'), /\/api\/v1\/\*\n {2}Access-Control-Allow-Origin: \*/)
    assert.equal(JSON.parse(readFileSync(join(out, 'api/v1/models/monarch.json'), 'utf8')).id, 'B1')
  } finally {
    rmSync(out, { recursive: true, force: true })
  }
})

test('tool arguments are checked before a page sees them', () => {
  const schema = toolSpecs.openflight_plane_set_design.inputSchema
  assert.deepEqual(checkArguments(schema, { keel: '18', paper: 'A4' }), { args: { keel: 18, paper: 'A4' } })
  assert.match(checkArguments(schema, { paper: 'A3' }).error, /one of: A4, US_LETTER/)
  assert.match(checkArguments(schema, { wings: 3 }).error, /Unknown argument wings/)
  assert.match(checkArguments(schema, { keel: 1.5 }).error, /whole number/)
  assert.match(checkArguments(toolSpecs.openflight_butterfly_set_design.inputSchema, { span: 171 }).error, /multiple of 2/)
  assert.match(checkArguments(toolSpecs.openflight_get_model.inputSchema, {}).error, /Missing model/)
  assert.deepEqual(checkArguments(toolSpecs.openflight_plane_get_design.inputSchema, undefined), { args: {} })
  assert.match(checkArguments(schema, [1]).error, /JSON object/)
})

test('every tool is described once, with a closed object schema', () => {
  const names = Object.values(pageTools).flatMap(Object.keys)
  assert.equal(new Set(names).size, names.length)
  for (const [name, spec] of Object.entries(toolSpecs)) {
    assert.match(name, /^openflight_[a-z_]+$/)
    assert.ok(spec.description.length > 40, name)
    assert.equal(spec.inputSchema.type, 'object')
    assert.equal(spec.inputSchema.additionalProperties, false, name)
  }
})

test('localize answers in one language and leaves other objects alone', () => {
  assert.deepEqual(localize({ name: { en: 'Needle', es: 'Aguja', ru: 'Игла' }, printable: { A4: { en: 'a', es: 'b', ru: 'c' } }, id: 'A5' }, 'es'),
    { name: 'Aguja', printable: { A4: 'b' }, id: 'A5' })
  assert.deepEqual(localize({ en: 1, es: 2 }, 'es'), { en: 1, es: 2 })
})
