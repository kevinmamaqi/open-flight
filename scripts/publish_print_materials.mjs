import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import masters from '../content/print/masters.json' with { type: 'json' }

const masterName = (path, locale) => locale === 'en' ? path : /-en(?=-|\.|$)/.test(path)
  ? path.replace(/-en(?=-|\.|$)/, '-' + locale)
  : path.replace(/\.pdf$/, '-' + locale + '.pdf')

export function publishPrintMaterials(out, packs) {
  const receipt = JSON.parse(readFileSync(join(packs, 'verification.json'), 'utf8'))
  const languages = ['en', 'es', 'ru', 'pt-BR', 'zh-Hans', 'de', 'fr', 'it', 'ja', 'tr']
  for (const locale of languages) {
    const { files } = receipt[locale]
    if (Object.keys(files).length !== 101) throw Error(`Incomplete print pack ${locale}`)
    const prefix = 'downloads/' + locale.toLowerCase() + '/'
    const delivered = new Map()
    const sizes = {}
    for (const [file, hash] of Object.entries(files)) {
      if (!/^(?:[\w-]+\/)*[\w.-]+\.(?:pdf|zip|html)$/.test(file)) throw Error('Unexpected public print path ' + file)
      const bytes = readFileSync(join(packs, locale, file))
      if (createHash('sha256').update(bytes).digest('hex') !== hash) throw Error('Changed print proof ' + file)
      if (bytes.length > 25 * 1024 * 1024) throw Error('Print file exceeds Pages asset limit ' + file)
      const path = file.endsWith('.pdf') && ['en', 'es', 'ru'].includes(locale) && existsSync(join(out, file))
        ? file : prefix + file
      delivered.set(file, '/' + path)
      sizes['/' + path] = path === file ? readFileSync(join(out, path)).length : bytes.length
      if (path === file || file === 'index.html') continue
      mkdirSync(dirname(join(out, path)), { recursive: true })
      writeFileSync(join(out, path), bytes)
    }
    const links = {}
    for (const { source } of masters.files) {
      const file = delivered.get(masterName(source, locale))
      if (!file) throw Error(`Missing ${source} in ${locale}`)
      for (const old of languages.slice(0, 3)) links['/' + masterName(source, old)] = file
    }
    links['/agents/example/kit.zip'] = delivered.get(`agent-example/delta-comet-kit-${locale}.zip`)
    const lessons = Object.fromEntries([...delivered].filter(([name]) => /^(?:classroom|workshops)\//.test(name)))
    const html = readFileSync(join(packs, locale, 'index.html'), 'utf8')
    writeFileSync(join(out, prefix, 'index.html'), html.replace(/href="([\w./-]+)"/g,
      (original, path) => delivered.has(path) ? `href="${delivered.get(path)}"` : original))
    writeFileSync(join(out, prefix, 'manifest.json'), JSON.stringify({ locale, links, lessons, sizes }, null, 2) + '\n')
  }
}
