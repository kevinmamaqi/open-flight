// Original Open Flight diagrams for the traditional origami fold and its physics.
import { color } from '../../assets/brand/tokens.js?v=f7519c58c361'
import { lineStyle } from '../../assets/brand/print.js?v=f7519c58c361'

const strokes = { ink: color.text, mut: color.textMuted, acc: color.diagramArrow }
const w = (en, es, ru) => ({ en, es, ru })
const say = (x, lang) => (typeof x === 'string' ? x : x[lang] ?? x.en)
const n = (v) => Math.round(v * 100) / 100

// ---------- primitives (user units are millimetres at the printed size) ----------
const svg = (wmm, hmm, body, title = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wmm} ${hmm}" role="img">${title ? `<title>${title}</title>` : ''}${body}</svg>`
const P = (d, cls = 'ink', wd = 0.5, extra = '') => `<path d="${d}" class="${cls}" fill="none" stroke="${strokes[cls]}" stroke-width="${wd}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`
const L = (pts, cls, wd, extra) => P('M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L'), cls, wd, extra)
const T = (x, y, s, { anchor = 'middle', size = 3.6, cls = 'tx', weight } = {}) =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" class="${cls}" fill="${color.text}" font-size="${size}"${weight ? ` font-weight="${weight}"` : ''}>${s}</text>`
const dash = { valley: lineStyle.valley.dash.join(' '), mountain: lineStyle.mountain.dash.join(' '), guide: (lineStyle.guide.dash ?? [0.6, 1]).join(' ') }
/** An arrow from a to b with an open head. */
function arrow([x0, y0], [x1, y1], cls = 'acc', wd = 0.6, head = 2.4) {
  const a = Math.atan2(y1 - y0, x1 - x0)
  const h = (s) => [x1 - head * Math.cos(a + s), y1 - head * Math.sin(a + s)]
  return L([[x0, y0], [x1, y1]], cls, wd) + L([h(0.45), [x1, y1], h(-0.45)], cls, wd)
}
/** A curved arrow through a control point. */
function curve([x0, y0], [cx, cy], [x1, y1], cls = 'acc', wd = 0.6, dashed = '') {
  const a = Math.atan2(y1 - cy, x1 - cx)
  const h = (s) => [x1 - 2.4 * Math.cos(a + s), y1 - 2.4 * Math.sin(a + s)]
  return P(`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`, cls, wd, dashed ? ` stroke-dasharray="${dashed}"` : '') + L([h(0.45), [x1, y1], h(-0.45)], cls, wd)
}

const foldLine = (d, kind = 'valley') => P(d, 'mut', 0.5, ` stroke-dasharray="${dash[kind]}"`)
const foldPanel = (body) => svg(120, 29.2, `<g transform="scale(0.81)">${body}</g>`)
const paperShape = (d) => `<path d="${d}" fill="${color.surfaceSelected}" stroke="${color.text}" stroke-width="0.5" stroke-linejoin="round"/>`
const foldedBalloon = 'M65 3L78 13V23L65 33L52 23V13Z'
const inflatedBalloon = 'M51 30L45 16L52 6L68 2L82 9L86 22L76 32L62 34Z'
const waterbombFigures = {
  'waterbomb-crease': () => foldPanel(
    paperShape('M25 4H53V32H25Z M95 4H123V32H95Z') +
    foldLine('M25 4L53 32M53 4L25 32') + foldLine('M95 18H123M109 4V32') +
    curve([63, 21], [74, 6], [85, 21]),
  ),
  'waterbomb-collapse': () => foldPanel(
    paperShape('M24 4H54V32H24Z M110 4L88 32H132Z') +
    foldLine('M24 4L54 32M54 4L24 32') + foldLine('M24 18H54', 'mountain') +
    arrow([16, 18], [34, 18]) + arrow([62, 18], [44, 18]) + arrow([69, 18], [83, 18], 'ink'),
  ),
  'waterbomb-corners': () => foldPanel(
    paperShape('M39 4L11 32H67Z M109 4L123 18L109 32L95 18Z') +
    foldLine('M25 18L39 32M53 18L39 32') +
    curve([14, 30], [13, 14], [35, 7]) + curve([64, 30], [65, 14], [43, 7]) +
    arrow([68, 18], [83, 18], 'ink') + P('M109 4V32'),
  ),
  'waterbomb-pockets': () => foldPanel(
    paperShape('M39 4L62 18L39 32L16 18Z M109 4L121 12V24L109 32L97 24V12Z') +
    foldLine('M27.5 11V25M50.5 11V25') + P('M39 4V32M109 4V32M97 12L109 18L121 12') +
    arrow([18, 18], [37, 18]) + arrow([60, 18], [41, 18]) + arrow([67, 18], [84, 18], 'ink'),
  ),
  'waterbomb-tuck': () => foldPanel(
    `<g transform="translate(-26 0)">${paperShape(foldedBalloon)}${P('M65 3V33M52 13L65 18L78 13')}${foldLine('M56 11L65 13L74 11')}` +
    curve([62, 6], [47, 8], [59, 17]) + curve([68, 6], [83, 8], [71, 17]) + '</g>' +
    arrow([64, 18], [85, 18], 'ink') +
    `<g transform="translate(44 0)">${paperShape(foldedBalloon)}${P('M65 18V33M52 13L65 18L78 13')}${foldLine('M54 15L65 21L76 15', 'guide')}</g>`,
  ),
  'waterbomb-inflate': () => foldPanel(
    `<g transform="translate(-26 -2)">${paperShape(foldedBalloon)}${P('M65 18V33M52 13L65 18L78 13')}` +
    P('M63 30Q65 26 67 30Z', 'ink') + arrow([65, 37], [65, 31], 'acc', 0.55, 1.5) + '</g>' +
    arrow([61, 18], [78, 18], 'ink') +
    `<g transform="translate(43 0)">${paperShape(inflatedBalloon)}${P('M45 16L62 21L82 9M62 21V34M68 2L62 21')}</g>`,
  ),
}

const figures = {
  ...waterbombFigures,
  // Both forces act on the balloon, as in the four-forces figure of How flight works:
  // buoyancy leaves the top of the envelope, weight leaves the basket. Buoyancy is drawn longer, so it rises.
  'balloon-forces': (lang) => svg(150, 98,
    paperShape('M72 72C65 60 49 56 49 41C49 22 101 22 101 41C101 56 85 60 78 72Z') +
    P('M72 72L70 77H80L78 72') +
    T(75, 47, say(w('Warmer air', 'Aire más cálido', 'Более тёплый воздух'), lang), { size: 4.1 }) +
    arrow([75, 27], [75, 3], 'acc', 0.8) + arrow([75, 78], [75, 95], 'ink', 0.8) +
    T(80, 11, say(w('Buoyancy', 'Empuje', 'Выталкивающая сила'), lang), { anchor: 'start', size: 4.3, weight: 700 }) +
    T(80, 92, say(w('Weight', 'Peso', 'Вес'), lang), { anchor: 'start', size: 4.3, weight: 700 }),
    say(w('Buoyancy points up. Weight points down.', 'El empuje va hacia arriba. El peso, hacia abajo.', 'Выталкивающая сила направлена вверх, вес вниз.'), lang),
  ),
  'balloon-rims': (lang) => svg(148, 65,
    `<circle cx="40" cy="28" r="21.65" fill="${color.surfaceSelected}" stroke="${color.text}" stroke-width="0.5"/>` +
    paperShape('M92 11H126V45H92Z') +
    T(40, 59, say(w('Round rim', 'Borde redondo', 'Круглый край'), lang), { size: 4.3 }) +
    T(109, 59, say(w('Square rim', 'Borde cuadrado', 'Квадратный край'), lang), { size: 4.3 }),
    say(w('A circle and square with the same perimeter', 'Un círculo y un cuadrado con el mismo perímetro', 'Круг и квадрат с одинаковым периметром'), lang),
  ),
  'balloon-forms': () => svg(150, 65,
    paperShape('M15 49L9 31L13 12H38L42 31L36 49Z M72 49L67 38C50 23 56 7 75 7C94 7 100 23 83 38L78 49Z M125 5L144 25L125 54L106 25Z') +
    P('M25 12V49M13 12L20 49M38 12L31 49M75 7C60 16 68 34 73 49M75 7C90 16 82 34 77 49M106 25H144M125 5L133 25L125 54M125 5L117 25L125 54'),
  ),
}

export const balloonFigure = (id, lang = 'en') => figures[id](lang)
