import test from 'node:test'
import assert from 'node:assert/strict'
import { flashIds, flashPlane } from '../scripts/flash-planes.mjs'
import { planeSpecimen, planeSvg, planeBackSvg } from '../apps/editor/assets/planes/drawing.js'
import { area } from '../apps/editor/assets/planes/geometry.js'
import { renderProduct } from '../apps/editor/site-pages.js'
import { plates } from '../apps/editor/book/catalog.js'
import { renderHome } from '../apps/editor/site-home.js'

test('the three test folds conserve paper and have distinct wing outlines on both stocks', () => {
  for (const paper of ['A4', 'US_LETTER']) {
    const outlines = new Set()
    for (const id of ['X1', 'X2', 'X3']) {
      const plan = flashPlane(id, paper)
      const { width_mm: w, height_mm: h } = plan.dimensions
      const covered = plan.stockPanels.reduce((sum, p) => sum + Math.abs(area(p.polygon)), 0)
      assert.ok(Math.abs(covered - w * h) < 0.01, id + ' paper area')
      assert.ok(
        plan.stockOutline.every(([x, y]) => x >= -0.01 && x <= w + 0.01 && y >= -0.01 && y <= h + 0.01),
      )
      outlines.add(JSON.stringify(plan.stockOutline))
      assert.ok(plan.steps.every((s) => s.title && s.instruction))
    }
    assert.equal(outlines.size, 3)
  }
})

test('flash prints and previews share the two faces, with no change to the book plate count', () => {
  assert.equal(flashIds.length, 11)
  for (const id of flashIds) {
    const plan = flashPlane(id)
    // On A1–A4 the reverse face forms the upper wing. Check both faces
    // carry colour behind the nose, beyond the reverse-only detailing.
    for (const patches of [plan.decals, plan.reverseArt]) {
      assert.ok(patches.some((p) => p.points.every(([, y]) => y > plan.dimensions.height_mm * 0.8)))
    }
    const preview = planeSpecimen(plan)
    assert.doesNotMatch(preview, /NaN|Infinity|undefined/)
    for (const [art, svg] of [
      [plan.decals, planeSvg(plan)],
      [plan.reverseArt, planeBackSvg(plan)],
    ]) {
      const colors = new Set(art.map((p) => p.fill))
      assert.ok(colors.size >= 4)
      for (const color of colors) assert.ok(svg.includes(color))
      assert.ok([...colors].some((c) => preview.includes(c)))
    }
  }
  for (const lang of ['en', 'es', 'ru']) {
    const html = renderHome(lang)
    const data = JSON.parse(html.match(/data-cover-plates>(.*?)<\/script>/)[1])
    assert.equal(plates.length, 14)
    assert.equal(data.plates.length, 17)
    assert.equal(html.match(/data-fleet-item=/g).length, 17)
    assert.equal(html.match(/data-fleet-item="airplanes"/g).length, 11)
    for (const [index, slug] of ['kestrel', 'manta', 'volt'].entries()) {
      const id = 'X' + (index + 1)
      const route = 'airplanes/' + slug
      const item = data.plates.find((p) => p.id === id)
      assert.ok(item.href.includes(route))
      assert.ok(html.includes('href="' + item.href + '"'))
      const detail = renderProduct(route, lang)
      assert.ok(detail.includes('data-plate-id="' + id + '"'))
      assert.match(detail, /data-pattern/)
      assert.match(detail, /class="plate-pager"/)
      if (slug === 'manta') {
        assert.match(detail, /airplanes\/kestrel\//)
        assert.match(detail, /airplanes\/volt\//)
      }
      assert.match(detail, /class="plate-steps"/)
      assert.doesNotMatch(detail, /data-add-print/)
      for (const paper of ['A4', 'US_LETTER'])
        assert.ok(detail.includes('flash/' + id + '-' + paper + '-' + lang + '.pdf'))
    }
    assert.equal(data.plates[data.index].id, 'A4')
    assert.ok(html.indexOf('id="flash"') < html.indexOf('id="fleet"'))
    assert.ok(html.indexOf('id="fleet"') < html.indexOf('class="how wrap"'))
    for (const id of flashIds) {
      for (const paper of ['A4', 'US_LETTER'])
        assert.ok(html.includes('flash/' + id + '-' + paper + '-' + lang + '.pdf'))
    }
  }
})

test('Flash URLs select valid colours and shapes and safely ignore invalid input', async () => {
  const { flashSettings, paintFlash } = await import('../apps/editor/assets/planes/flash-art.js')
  const { makePlane } = await import('../apps/editor/assets/planes/core.js')
  const original = flashSettings('A4')
  assert.deepEqual(flashSettings('A4', new URLSearchParams('pattern=bad&inks=red')), original)
  const settings = flashSettings('A4', new URLSearchParams('pattern=orbit&inks=203042599470b16946dbc67a'))
  assert.equal(settings.motif, 'orbit')
  assert.equal(settings.inks[1], '#599470')
  const base = makePlane({ model_id: 'tupolev-tu144' })
  const edited = paintFlash(base, settings)
  for (const draw of [planeSpecimen, planeSvg, planeBackSvg]) {
    assert.ok(draw(edited).includes('#599470'))
    assert.notEqual(draw(edited), draw(paintFlash(base, original)))
  }
  assert.deepEqual(edited.creases, base.creases)
})
