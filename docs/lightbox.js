// The page gallery's lightbox. atlas-nav.js imports this module only on pages with
// [data-gallery] links (image-gallery.js renders them with a localized #gallery-ui template).
// Every link already opens its original file; a plain click opens the image in a modal
// <dialog> with the figure's caption, credit and licence instead.
// Keys: ← → Home End move, + − zoom, Esc closes, Tab stays inside, focus returns to the link.
// Touch: swipe to move, double-tap or the zoom button to enlarge, then drag to look around.
const template = document.getElementById('gallery-ui')
const sheet = Object.assign(document.createElement('link'), { rel: 'stylesheet' })
const sheetUrl = new URL('./lightbox.css', import.meta.url)
sheetUrl.search = new URL(import.meta.url).search
sheet.href = sheetUrl.href
const styled = new Promise(resolve => { sheet.onload = sheet.onerror = resolve })
document.head.append(sheet)

let dialog, ui, words, items = [], index = 0, trigger = null, zoomed = false, statusTimer
const number = value => new Intl.NumberFormat(document.documentElement.lang || undefined).format(value)

function build() {
  dialog = template.content.firstElementChild.cloneNode(true)
  const part = name => dialog.querySelector(`[data-lightbox-${name}]`)
  ui = Object.fromEntries(['stage', 'image', 'status', 'prev', 'next', 'count', 'position', 'zoom', 'original', 'close', 'caption'].map(name => [name, part(name)]))
  words = Object.fromEntries([...dialog.querySelectorAll('[data-word]')].map(el => [el.dataset.word, el.textContent]))
  words.zoomIn = ui.zoom.getAttribute('aria-label')
  document.body.append(dialog)
  ui.prev.addEventListener('click', () => show(index - 1))
  ui.next.addEventListener('click', () => show(index + 1))
  ui.close.addEventListener('click', () => dialog.close())
  ui.zoom.addEventListener('click', () => zoom(!zoomed))
  ui.image.addEventListener('load', loaded)
  ui.image.addEventListener('error', () => status('error'))
  ui.image.addEventListener('dblclick', event => zoom(!zoomed, event))
  dialog.addEventListener('keydown', keydown)
  dialog.addEventListener('close', () => {
    zoom(false)
    trigger?.focus()
  })
  addEventListener('resize', () => dialog.open && fit())
  pointerGestures()
}

function collect(group) {
  return [...document.querySelectorAll('a[data-gallery]')].filter(link => link.dataset.gallery === group).map(link => {
    const img = link.querySelector('img')
    return { link, href: link.href, alt: img?.alt ?? '', width: +img?.getAttribute('width') || 0, height: +img?.getAttribute('height') || 0,
      caption: link.closest('figure')?.querySelector('figcaption') }
  })
}

async function open(link) {
  if (!dialog) build()
  trigger = link
  items = collect(link.dataset.gallery)
  await styled
  dialog.showModal()
  show(items.findIndex(item => item.link === link))
  ui.close.focus()
}

function show(i) {
  index = (i + items.length) % items.length
  const item = items[index], several = items.length > 1
  zoom(false)
  status('loading')
  ui.image.alt = item.alt
  ui.image.width = item.width
  ui.image.height = item.height
  fit()
  ui.image.src = item.href
  if (ui.image.complete && ui.image.naturalWidth) loaded()
  ui.original.href = item.href
  ui.caption.replaceChildren(...[...(item.caption?.childNodes ?? [])].map(node => node.cloneNode(true)))
  ui.caption.lang = item.caption?.closest('[lang]')?.lang ?? '' // an English chapter caption stays marked English
  ui.prev.hidden = ui.next.hidden = ui.count.hidden = !several
  ui.count.textContent = number(index + 1) + ' / ' + number(items.length)
  ui.position.textContent = several ? words.counter.replace('{n}', number(index + 1)).replace('{total}', number(items.length)) : ''
}

function status(state) {
  clearTimeout(statusTimer)
  dialog.dataset.state = state
  ui.status.textContent = words[state] ?? ''
  // A cached image loads at once: show "Loading…" only when the wait is noticeable.
  ui.status.hidden = true
  if (state === 'error') ui.status.hidden = false
  if (state === 'loading') statusTimer = setTimeout(() => { ui.status.hidden = false }, 250)
}

function loaded() {
  status('ready')
  for (const step of [1, -1]) if (items.length > 1) new Image().src = items[(index + step + items.length) % items.length].href
}

// Fit the picture inside the stage, or enlarge it when zoomed. Sizes are set explicitly so a
// small vector drawing fills the screen and a raster is not blown up far beyond its pixels.
function fit(point) {
  const { width, height } = items[index] ?? {}
  if (!width || !height) return
  const box = ui.stage.getBoundingClientRect()
  const margin = 24 // keep a dark edge around the fitted picture, so a tap beside it closes the viewer
  const scale = Math.max(0.05, Math.min((box.width - margin) / width, (box.height - margin) / height))
  const vector = /\.svg(?:$|[?#])/.test(items[index].href)
  const zoomScale = vector ? scale * 2.5 : Math.max(Math.min(scale * 2.5, 1.5), scale * 1.5)
  const used = zoomed ? zoomScale : scale
  const before = { x: ui.stage.scrollLeft, y: ui.stage.scrollTop, w: ui.image.offsetWidth || 1 }
  ui.image.style.width = Math.round(width * used) + 'px'
  ui.image.style.height = Math.round(height * used) + 'px'
  if (!zoomed) return
  // Keep the point under the finger or cursor where it was; otherwise centre the picture.
  const ratio = ui.image.offsetWidth / before.w
  const px = point ? point.x - box.left : box.width / 2
  const py = point ? point.y - box.top : box.height / 2
  ui.stage.scrollLeft = point ? (before.x + px) * ratio - px : (ui.stage.scrollWidth - box.width) / 2
  ui.stage.scrollTop = point ? (before.y + py) * ratio - py : (ui.stage.scrollHeight - box.height) / 2
}

function zoom(on, event) {
  if (!dialog || zoomed === on) return
  zoomed = on
  dialog.toggleAttribute('data-zoomed', on)
  ui.zoom.setAttribute('aria-pressed', String(on))
  ui.zoom.setAttribute('aria-label', on ? words['zoom-out'] : words.zoomIn)
  fit(event && { x: event.clientX, y: event.clientY })
}

function keydown(event) {
  const moves = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: items.length - 1 }
  if (event.key in moves && items.length > 1 && !event.altKey && !event.metaKey && !event.ctrlKey) {
    event.preventDefault()
    show(moves[event.key])
  } else if (event.key === '+' || event.key === '=') zoom(true)
  else if (event.key === '-') zoom(false)
  else if (event.key === 'Tab') {
    const stops = [...dialog.querySelectorAll('button, a[href]')].filter(el => !el.hidden && el.getClientRects().length)
    const edge = event.shiftKey ? stops[0] : stops.at(-1)
    if (document.activeElement === edge || !dialog.contains(document.activeElement)) {
      event.preventDefault()
      ;(event.shiftKey ? stops.at(-1) : stops[0]).focus()
    }
  }
}

// Swipe left or right to move; when zoomed, drag with a mouse to pan (touch scrolls natively).
// A tap on the dark stage around the picture closes the viewer.
function pointerGestures() {
  let start = null
  ui.stage.addEventListener('pointerdown', event => {
    start = { x: event.clientX, y: event.clientY, left: ui.stage.scrollLeft, top: ui.stage.scrollTop, moved: false, type: event.pointerType }
    if (zoomed && event.pointerType === 'mouse') {
      ui.stage.setPointerCapture(event.pointerId)
      event.preventDefault()
    }
  })
  ui.stage.addEventListener('pointermove', event => {
    if (!start) return
    const dx = event.clientX - start.x, dy = event.clientY - start.y
    if (Math.abs(dx) + Math.abs(dy) > 6) start.moved = true
    if (zoomed && start.type === 'mouse') {
      ui.stage.scrollLeft = start.left - dx
      ui.stage.scrollTop = start.top - dy
    }
  })
  ui.stage.addEventListener('pointerup', event => {
    if (!start) return
    const dx = event.clientX - start.x, dy = event.clientY - start.y, gesture = start
    start = null
    if (!zoomed && gesture.type !== 'mouse' && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5 && items.length > 1) show(index + (dx < 0 ? 1 : -1))
    else if (!gesture.moved && event.target === ui.stage) dialog.close()
  })
  ui.stage.addEventListener('pointercancel', () => { start = null })
}

if (template) {
  for (const link of document.querySelectorAll('a[data-gallery]')) link.setAttribute('aria-haspopup', 'dialog')
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[data-gallery]')
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    open(link)
  })
}
