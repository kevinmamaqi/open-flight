// The cover turns through the book's plates and its title block names the plate shown.
// Without this script it shows plate A4 and every model is listed.
const cover = document.querySelector('[data-cover]')
if (cover) {
  const { index: start, plates } = JSON.parse(cover.querySelector('[data-cover-plates]').textContent)
  let index = start
  const field = name => cover.querySelector('[data-cover-' + name + ']')
  const show = () => {
    const plate = plates[index]
    // When a supporting model takes centre stage, exchange it for the dart.
    for (const [selector, id] of [['.study-butterfly', 'B1'], ['.study-glider', 'A2']]) {
      cover.querySelector(selector).src = plate.id === id ? plates[start].src : plates.find(p => p.id === id).src
    }
    field('image').src = plate.src
    field('image').alt = plate.name
    field('link').href = plate.href
    field('id').textContent = plate.id
    field('name').textContent = plate.name
    field('count').textContent = String(index + 1)
    field('lineage').textContent = plate.lineage
  }
  cover.addEventListener('click', event => {
    const button = event.target.closest('[data-cover-step]')
    if (!button) return
    index = (index + Number(button.dataset.coverStep) + plates.length) % plates.length
    show()
    // Say which plate is now on the cover; the title block changed without moving focus.
    const plate = plates[index]
    field('status').textContent = plate.id + ' ' + plate.name + ' · ' + (index + 1) + ' / ' + plates.length
  })
}

// The fleet can be narrowed to one family: airplanes, butterflies or flying objects.
const fleet = document.querySelector('[data-fleet]')
const filter = fleet?.querySelector('[data-fleet-filter]')
if (filter) {
  filter.hidden = false
  filter.addEventListener('click', event => {
    const chosen = event.target.closest('button[data-family]')
    if (!chosen) return
    for (const button of filter.querySelectorAll('button[data-family]'))
      button.setAttribute('aria-pressed', String(button === chosen))
    const family = chosen.dataset.family
    for (const item of fleet.querySelectorAll('[data-fleet-item]'))
      item.hidden = family !== 'all' && item.dataset.fleetItem !== family
  })
}

// Links to the former workshop home keep working: its anchors now live elsewhere.
const moved = { library: 'print/', designs: '#fleet', 'flying-objects': 'flying-objects/', 'family-book': 'flight-book/', learn: '#one-sheet' }
const target = moved[location.hash.slice(1)]
if (target) {
  const lang = document.documentElement.lang
  const prefix = document.documentElement.dataset.webLocale ? '/' + lang.toLowerCase() + '/'
    : lang === 'en' ? './' : './' + lang + '/'
  if (target.startsWith('#')) location.replace(target)
  else location.replace(prefix + target)
}
