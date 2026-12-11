// Undecided commercial terms show in review builds and block a release.
import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { assertNoPlaceholders, findPlaceholders } from '../scripts/placeholders.mjs'

test('a release refuses a site that still holds commercial placeholders', () => {
  const site = mkdtempSync(join(tmpdir(), 'of-placeholders-'))
  try {
    mkdirSync(join(site, 'organizations'))
    writeFileSync(join(site, 'organizations/index.html'), '<dd><span translate="no">[PRICE: sponsor package, Kevin]</span></dd>')
    writeFileSync(join(site, 'llms.txt'), 'Licence: [TERM: academy licence duration, Kevin] · [DECISION: beneficiary, Kevin]')
    writeFileSync(join(site, 'sheet.pdf'), '[PRICE: binary files are not read]')
    assert.deepEqual(findPlaceholders(site).map(item => item.text).sort(),
      ['[DECISION: beneficiary, Kevin]', '[PRICE: sponsor package, Kevin]', '[TERM: academy licence duration, Kevin]'])
    assert.throws(() => assertNoPlaceholders(site), /3 unresolved commercial placeholders/)
  } finally {
    rmSync(site, { recursive: true, force: true })
  }
})

test('ordinary brackets are not placeholders', () => {
  const site = mkdtempSync(join(tmpdir(), 'of-clean-'))
  try {
    writeFileSync(join(site, 'index.html'), '<p>[A4] and [price on request] and [PRICE] are ordinary text.</p>')
    assertNoPlaceholders(site)
  } finally {
    rmSync(site, { recursive: true, force: true })
  }
})
