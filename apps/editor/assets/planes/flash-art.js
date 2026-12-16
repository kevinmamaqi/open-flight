// Each half-sheet uses a 100 × 280 grid from spine to tip. Mirror only
// after drawing, so every panel and insignia meets its twin at the fold.
const schemes = {
  A1: ['#263959', '#376b9c', '#ce563d', '#edb846', 'race'],
  A2: ['#193f50', '#318d84', '#df7048', '#edcf86', 'feather'],
  A3: ['#443762', '#79629e', '#cc647a', '#8ccbc2', 'orbit'],
  A4: ['#393448', '#c64b39', '#df823e', '#f1c76b', 'bolt'],
  A5: ['#472f3b', '#b9414b', '#e08040', '#efce83', 'feather'],
  A6: ['#273d56', '#356fa0', '#79bbcc', '#c3cd70', 'circuit'],
  A7: ['#322e57', '#56589e', '#af649b', '#e7b655', 'orbit'],
  A8: ['#253848', '#32766e', '#9eb852', '#ecd58a', 'race'],
  X1: ['#2d3856', '#cf4e3a', '#e49d38', '#f6d583', 'race'],
  X2: ['#413453', '#745997', '#c6547a', '#75beb6', 'circuit'],
  X3: ['#193d57', '#326da2', '#62aec2', '#e9c85d', 'bolt'],
}
export const motifs = ['race', 'feather', 'orbit', 'bolt', 'circuit']

export function flashSettings(id, params = new URLSearchParams()) {
  const scheme = schemes[id]
  const motif = params.get('pattern')
  const inks = params.get('inks')
  return {
    motif: motifs.includes(motif) ? motif : scheme[4],
    inks: /^[a-f0-9]{24}$/i.test(inks) ? inks.match(/.{6}/g).map((hex) => '#' + hex) : scheme.slice(0, 4),
  }
}

export function paintFlash(plan, settings) {
  const decals = flashArt(settings, plan.dimensions)
  return {
    ...plan,
    colors: settings.inks.slice(0, 3),
    source: { ...plan.source, edition: 'flash-2', ...settings },
    decals,
    // Both sides carry the pattern. The extra nose detail is on the reverse.
    reverseArt: [...decals, ...flashArt(settings, plan.dimensions, true)],
  }
}

function flashArt({ inks, motif }, { width_mm: w, height_mm: h }, reverse = false) {
  const [ink, body, trim, light] = inks
  const white = '#fff8e9',
    half = []
  function patch(fill, ...points) {
    half.push({
      type: 'polygon',
      fill,
      sw: 0,
      stroke: 'none',
      points: points.map(([x, y]) => [(w * (100 - x)) / 200, (h * y) / 280]),
    })
  }
  function disk(x, y, r, fill, n = 24) {
    patch(
      fill,
      ...Array.from({ length: n }, (_, i) => [
        x + r * Math.cos((i * 2 * Math.PI) / n),
        y + r * Math.sin((i * 2 * Math.PI) / n),
      ]),
    )
  }
  function slash(x, y, end, depth, slope, color) {
    patch(color, [x, y], [end, y + slope], [end, y + slope + depth], [x, y + depth])
  }
  if (reverse) {
    patch(body, [0, 0], [100, 0], [100, 178], [0, 28])
    patch(ink, [0, 0], [100, 0], [100, 37], [0, 16])
    patch(trim, [0, 4], [100, 27], [100, 32], [0, 9])
    patch(light, [0, 13], [100, 36], [100, 38], [0, 15])
    patch(ink, [7, 20], [93, 60], [100, 135])
    patch(trim, [31, 38], [100, 83], [100, 102])
    for (let i = 0; i < 6; i++) slash(56 + i * 6, 39 + i * 1.6, 59 + i * 6, 10, 2, light)
    for (const [r, color] of [
      [11, white],
      [9, ink],
      [5, light],
    ])
      disk(74, 76, r, color, 8)
  } else {
    // Contrasting keel, swept wing, two pinstripes and a coloured tip.
    patch(ink, [0, 0], [24, 50], [30, 280], [0, 280])
    patch(body, [10, 15], [100, 143], [100, 280], [24, 280])
    patch(trim, [18, 33], [100, 105], [100, 165])
    patch(light, [23, 47], [100, 142], [100, 152])
    patch(ink, [16, 44], [44, 155], [30, 222])
    patch(ink, [23, 280], [100, 167], [100, 280])
    patch(trim, [28, 280], [100, 191], [100, 280])
    patch(body, [48, 280], [100, 215], [100, 280])
    patch(ink, [90, 0], [100, 0], [100, 280], [94, 280])
    slash(0, 254, 100, 6, -14, ink)
    slash(0, 262, 100, 2, -14, white)
    for (let i = 0; i < 5; i++) slash(6 + i * 4, 193, 8 + i * 4, 29, -5, light)
    if (motif === 'race') {
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 3; j++) {
          const x = 27 + i * 9
          slash(x, 142 + x * 0.43 + 9 * j, x + 9, 9, 3.87, (i + j) % 2 ? ink : white)
        }
      for (const [r, color] of [
        [17, ink],
        [15, white],
        [12, body],
      ])
        disk(53, 211, r, color)
      for (let i = 0; i < 5; i++) {
        const a = (i * 2 * Math.PI) / 5
        const pt = (t, r) => [53 + Math.sin(t) * r, 211 - Math.cos(t) * r]
        patch(light, pt(a, 11), pt(a + 0.63, 5), [53, 211], pt(a - 0.63, 5))
      }
    } else if (motif === 'bolt') {
      for (const [x, color] of [
        [25, ink],
        [30, light],
        [50, white],
      ]) {
        patch(color, [x, 80], [x + 36, 164], [x + 12, 164])
        patch(color, [x + 12, 164], [x + 36, 164], [x + 1, 192])
        patch(color, [x + 1, 192], [x + 18, 172], [x + 41, 248])
      }
    } else if (motif === 'feather') {
      for (let i = 0; i < 6; i++) {
        const y = 95 + i * 24
        patch(ink, [22, y], [89, y + 48], [46, y + 42])
        patch(i % 2 ? light : trim, [22, y], [89, y + 48], [47, y + 35])
        patch(white, [22, y], [51, y + 24], [40, y + 18])
      }
    } else if (motif === 'circuit') {
      for (let i = 0; i < 6; i++) {
        const x = 32 + i * 10,
          y = 105 + i * 14
        slash(x, y, x + 3, 245 - y, 0, ink)
        slash(x, y, x + 1, 244 - y, 0, light)
        for (const [r, color] of [
          [8, ink],
          [5, light],
          [3, body],
        ])
          disk(x + 1, y, r, color, 8)
      }
    } else {
      for (const [r, color] of [
        [32, ink],
        [27, light],
        [24, body],
        [20, ink],
        [15, trim],
        [11, light],
      ])
        disk(55, 174, r, color)
      patch(white, [10, 225], [55, 172], [99, 128], [65, 173])
      for (const [x, y] of [
        [33, 113],
        [77, 222],
        [36, 205],
        [86, 152],
        [49, 129],
        [60, 227],
      ]) {
        patch(light, [x - 7, y], [x, y - 2], [x + 7, y], [x, y + 2])
        patch(light, [x, y - 10], [x - 2, y], [x, y + 10], [x + 2, y])
      }
    }
  }
  return [...half, ...half.map((p) => ({ ...p, points: p.points.map(([x, y]) => [w - x, y]) }))]
}
