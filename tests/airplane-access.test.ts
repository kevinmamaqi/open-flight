import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { makePlane, planeCatalog, planeGuide, planePdf, planeSource, planeSvg } from '../packages/planes/index.ts'
import { Fault } from '../packages/product-core/contracts.ts'
import { Workspace } from '../packages/product-core/workspace.ts'
import { PDFDocument, PDFName } from 'pdf-lib'

test('read-only airplane settings round-trip, reproduce the chosen outputs and leave no workspace records', t => {
  const directory = mkdtempSync(join(tmpdir(), 'open-flight-plane-access-'))
  const workspace = new Workspace(directory, true)
  t.after(() => {
    workspace.close()
    rmSync(directory, { recursive: true })
  })
  const countRecords = () => ['heads', 'revisions', 'artifacts', 'jobs', 'receipts'].map(
    table => workspace.db.prepare('SELECT COUNT(*) AS n FROM ' + table).get()!.n,
  )
  const before = countRecords()
  const catalog = workspace.call('listAirplanes')
  assert.equal(catalog.items.length, planeCatalog.length)
  for (const model of catalog.items) {
    const baseline = workspace.call('planAirplane', { settings: { model_id: model.model_id }, output: 'source_json' })
    const source = JSON.parse(baseline.output.content)
    assert.deepEqual(source, baseline.settings)
    assert.equal(source.keel_mm, model.keel_mm)
    assert.equal(source.winglet_mm, model.winglet_mm)
    assert.equal(source.paper, 'A4')
    assert.equal(source.livery, 'heritage')
    // The deepest body and the flattest tips each model allows.
    const settings = { ...source, paper: 'US_LETTER', keel_mm: (model.keel_range ?? [12, 28])[1], winglet_mm: (model.winglet_range ?? [0, 12])[0], livery: 'pencil' }
    const plan = makePlane(settings, 'ru')
    const expected = {
      plan: JSON.stringify(plan), guide: planeGuide(plan), svg: planeSvg(plan),
      pdf: planePdf(plan), source_json: planeSource(plan),
    }
    for (const [format, content] of Object.entries(expected)) {
      const result = workspace.call('planAirplane', { settings, locale: 'ru', output: format })
      assert.equal(result.evidence_state, 'concept')
      assert.deepEqual(result.settings, settings)
      assert.deepEqual(Buffer.from(result.output.content, result.output.encoding), Buffer.from(content))
    }
  }
  const badSettings = [
    { model_id: 'unknown' }, { model_id: 'boeing-747', keel_mm: 12.5 },
    { model_id: 'boeing-747', winglet_mm: 13 }, { model_id: 'boeing-747', revision: 'future' },
    { model_id: 'boeing-747', custom_fold: 10 },
    // A record plane keeps its own range: the Needle has no fins.
    { model_id: 'red-dart', winglet_mm: 4 }, { model_id: 'sky-king', keel_mm: 28 },
  ]
  for (const settings of badSettings) {
    assert.throws(() => workspace.call('planAirplane', { settings }),
      (error: unknown) => error instanceof Fault && error.body.code === 'invalid_input')
  }
  assert.deepEqual(countRecords(), before)
})

test('agent plans export localized text without changing settings or the K3 estimate', async (t) => {
  const directory = mkdtempSync(join(tmpdir(), 'open-flight-localized-access-'))
  const workspace = new Workspace(directory, true)
  t.after(() => {
    workspace.close()
    rmSync(directory, { recursive: true })
  })
  const settings = { model_id: 'boeing-747', paper: 'US_LETTER', keel_mm: 19, winglet_mm: 7 }
  const localized = workspace.call('planAirplane', { settings, locale: 'de', output: 'plan' })
  const original = workspace.call('planAirplane', { settings, output: 'plan' })
  assert.deepEqual(localized.settings, original.settings)
  const plan = JSON.parse(localized.output.content)
  assert.equal(plan.locale, 'de')
  assert.ok(plan.steps.some((step: { instruction: string }) => step.instruction.includes('19 mm')))
  assert.notDeepEqual(plan.steps.map((step: { title: string }) => step.title), JSON.parse(original.output.content).steps.map((step: { title: string }) => step.title))
  const butterfly = { species: 'morpho', span_mm: 178, appearance_id: 'twilight' }
  const result = workspace.call('planDartButterfly', { settings: butterfly, locale: 'zh-Hans', output: 'pdf' })
  assert.deepEqual(result.estimate, workspace.call('planDartButterfly', { settings: butterfly }).estimate)
  const pdf = await PDFDocument.load(Buffer.from(result.output.content, 'base64'))
  assert.equal(String(pdf.catalog.get(PDFName.of('Lang'))), '(zh-Hans)')
  assert.equal(pdf.getPageCount(), 3)
})
