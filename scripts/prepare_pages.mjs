// Cloudflare Pages serves a file such as book.html at /book. GitHub Pages
// needs a directory alias for that same URL. Publish the real page on Cloudflare.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const source = resolve(process.argv[2] ?? '.')
const output = resolve(process.argv[3] ?? join(source, '.pages-output'))
if (output === source || !['index.html', 'book.html', 'library', 'trials'].every(name => existsSync(join(source, name))))
  throw new Error('Run against the published workshop directory and choose a separate output.')
const aliases = ['book', 'classroom', 'motor', 'planes', 'studio']
mkdirSync(output, {recursive: true})
// Drop only each alias's index.html stub. A directory such as book/ also holds the book's
// JavaScript modules (catalog.js, content.js, ...), which every page imports.
for (const entry of readdirSync(source, {withFileTypes: true})) {
  // Functions are bundled by Pages from <root>/functions and must not be served as files.
  // .well-known holds the API catalog for agents; other dot files are build leftovers.
  if ((entry.name.startsWith('.') && entry.name !== '.well-known') || entry.name === 'functions') continue
  const alias = entry.isDirectory() && aliases.includes(entry.name)
  if (alias && readdirSync(join(source, entry.name)).every(name => name === 'index.html')) continue
  cpSync(join(source, entry.name), join(output, entry.name), {
    recursive: true,
    filter: path => !(alias && path === join(source, entry.name, 'index.html')),
  })
}
const redirects = aliases.map(name => '/' + name + '/ /' + name + ' 301')
writeFileSync(join(output, '_redirects'), redirects.join('\n') + '\n')
// This is a multi-page workshop. Missing patterns should return an HTTP 404, with a way back in
// each language: the home page, Print & Play and the contents.
writeFileSync(join(output, '404.html'), `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found · Open Flight</title><meta name="robots" content="noindex">
<link rel="icon" href="/assets/brand/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/system.css"><link rel="stylesheet" href="/product.css">
<header class="mast"><div class="mast-in"><a class="wordmark" href="/"><img src="/assets/brand/logo.svg" width="245" height="59" alt="Open Flight"></a></div></header>
<main class="wrap product-page"><section class="product-hero product-hero-text"><div>
<p class="eyebrow">404</p>
<h1>This page flew off course.</h1>
<p class="lede">The address may be old or mistyped. Every model and chapter is still here.</p>
<p class="actions"><a class="button primary" href="/">Open Flight</a> <a class="text-link" href="/print/">Print &amp; Play</a> <a class="text-link" href="/#contents">Contents</a></p>
</div></section>
<div><p lang="es">Esta página se ha salido de su ruta. <a href="/es">Open Flight en español</a> · <a href="/es/print/">Imprime y vuela</a></p>
<p lang="ru">Эта страница сбилась с курса. <a href="/ru">Open Flight на русском</a> · <a href="/ru/print/">Распечатать и запустить</a></p></div>
</main></html>\n`)
