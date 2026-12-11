// One name per model in each translated edition: the web pages, the lab PDFs and the print packs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import glossary from '../apps/editor/assets/copy/web/glossary.json' with { type: 'json' }
import { webLocales } from '../apps/editor/site-navigation.js'

const root = new URL('../', import.meta.url)
const folders = ['apps/editor/assets/copy/web/', 'apps/editor/assets/copy/lab-print/', 'content/print/copy/', 'content/print/kit-copy/']
const dictionaries = locale => folders.map(folder => folder + locale + '.json').filter(path => existsSync(new URL(path, root)))
  .map(path => [path, Object.entries(JSON.parse(readFileSync(new URL(path, root), 'utf8'))).filter(([, value]) => typeof value === 'string')])
const airplanes = Object.keys(glossary.terms).filter(name => Object.values(glossary.terms[name]).every(value => value === name))
const named = name => new RegExp('(?<![\\w-])' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\w-])')
const exempt = new Set(glossary.exceptions ?? [])

test('each model name has its canonical translation', () => {
  for (const locale of webLocales) {
    const web = JSON.parse(readFileSync(new URL(`apps/editor/assets/copy/web/${locale}.json`, root), 'utf8'))
    for (const [name, names] of Object.entries(glossary.terms)) assert.equal(web[name], names[locale], `${locale}: ${name}`)
  }
})

test('airplane names stay in English inside every translation', () => {
  for (const locale of webLocales) for (const [path, entries] of dictionaries(locale)) for (const name of airplanes)
    for (const [key, value] of entries) if (named(name).test(key) && !exempt.has(key)) assert.ok(value.includes(name), `${path}: "${key}" → "${value}"`)
})

test('Chinese and Japanese use one name for each butterfly and flying object', () => {
  for (const locale of ['zh-Hans', 'ja']) for (const [path, entries] of dictionaries(locale))
    for (const [name, names] of Object.entries(glossary.terms)) if (!airplanes.includes(name))
      for (const [key, value] of entries) if (named(name).test(key) && !exempt.has(key)) assert.ok(value.includes(names[locale]), `${path}: "${key}" → "${value}"`)
})

test('retired variants appear nowhere', () => {
  for (const [locale, variants] of Object.entries(glossary.variants)) for (const [path, entries] of dictionaries(locale))
    for (const variant of Object.keys(variants)) for (const [key, value] of entries) assert.ok(!value.includes(variant), `${path}: "${key}" uses ${variant}`)
})
