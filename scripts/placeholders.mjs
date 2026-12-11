import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'

// Commercial terms Kevin has not decided are written as visible placeholders, such as
// [PRICE: sponsor package, Kevin] or [TERM: academy licence duration, Kevin]. A review build may
// show them; a release must contain none.
export const placeholderPattern = /\[(?:PRICE|TERM|DECISION):[^\]\n]*\]/g

const text = new Set(['.html', '.json', '.txt', '.xml', '.md', '.js', '.mjs', '.css', '.svg', '.webmanifest', ''])

/** Every placeholder in the text files under `dir`, as { file, text }. */
export function findPlaceholders(dir) {
  const found = []
  for (const file of readdirSync(dir, { recursive: true })) {
    const path = join(dir, file)
    if (!text.has(extname(file)) || !statSync(path).isFile()) continue
    for (const [match] of readFileSync(path, 'utf8').matchAll(placeholderPattern)) found.push({ file, text: match })
  }
  return found
}

/** Throw when `dir` still holds placeholders: releases may not publish undecided terms. */
export function assertNoPlaceholders(dir) {
  const found = findPlaceholders(dir)
  if (found.length) throw Error(`${found.length} unresolved commercial placeholders block the release, first ${found[0].text} in ${found[0].file}. Kevin decides each term in the private decision register; replace every placeholder in the source copy and rebuild.`)
}
