import localizedCopy from "../../assets/copy/book/plates/F1.json?v=7724033ed62a" with { type: "json" }
// Plate F1, Ring glider (NASA/JPL classroom design). Spanish and Russian need a native read.
import { objectData } from '../figures/object-data.js?v=7724033ed62a'

const w = (en, es, ru) => ({ en, es, ru })
const r = objectData.ring.letter
const [d0, d1] = r.diameter_mm.map(Math.round), back = Math.round(r.balance_from_front_mm), share = Math.round(r.rim_paper_share * 100)

export default {
  id: 'F1', model: 'ring',
  glance: [
    { label: localizedCopy["plate.glance.0.label"], value: localizedCopy["plate.glance.0.value"], state: null },
    { label: localizedCopy["plate.glance.1.label"], value: localizedCopy["plate.glance.1.value"], state: null },
    { label: localizedCopy["plate.glance.2.label"], value: w(`about ${d0}–${d1} mm on Letter`, `unos ${d0}–${d1} mm con Carta`, `около ${d0}–${d1} мм на Letter`), state: 'estimate' },
    { label: localizedCopy["plate.glance.3.label"], value: w(`about ${back} mm behind the front edge`, `a unos ${back} mm del borde delantero`, `около ${back} мм от передней кромки`), state: 'estimate' },
    { label: localizedCopy["plate.glance.4.label"], value: localizedCopy["plate.glance.4.value"], state: 'not-yet-measured' },
  ],
  howItFlies: {
    en: { lead: 'The ring glider is a wing bent into a loop. The rolled rim makes the front heavier, and the paper behind it steers like the feathers of a shuttlecock.',
      body: ['The rolled rim at the front is the thickest part, so the ring balances near the front. The paper trailing behind works like the feathers of a badminton shuttlecock: if the nose tips up, down or sideways, the air pushes on the tail and lines it up again.',
        'As it flies a little nose-up, the top and bottom of the ring push air down, and the air pushes the ring up. The sides act like fins and keep it straight.'],
      grownUps: [`Folded on its diagonal, a US Letter sheet makes a rim about ${Math.round(r.diagonal_mm)} mm long with the two peaks ${Math.round(r.peaks_mm[0])} and ${Math.round(r.peaks_mm[1])} mm along it. Rolled into a ring about ${d0}–${d1} mm across, the peaks sit about ${r.peak_separation_deg}° apart and trail up to ${Math.round(r.skirt_at_peaks_mm)} mm behind the rim. Two 13 mm rim folds hold about ${share}% of the paper; our estimate puts the balance point about ${back} mm behind the front edge. These are geometry estimates, not measurements.`,
        'The paper ring is stable in pitch and yaw because the air force on its long tail acts behind its balance point, like an arrow’s fletching. A perfectly round ring has no preferred roll angle; the two peaks break that symmetry. For the same span and lift, a closed wing can have less induced drag than a single flat wing (Prandtl, 1924), but it adds surface and friction drag, which matters a lot at paper-glider speeds.'] },
    es: { lead: 'El planeador de anillo es un ala doblada en forma de aro. El borde enrollado hace más pesado el frente, y el papel de detrás lo guía como las plumas de un volante de bádminton.',
      body: ['El borde enrollado del frente es la parte más gruesa, así que el anillo se equilibra cerca del frente. El papel de detrás funciona como las plumas de un volante de bádminton: si el morro se inclina hacia arriba, hacia abajo o de lado, el aire empuja la cola y lo vuelve a alinear.',
        'Como vuela con el morro un poco hacia arriba, la parte de arriba y la de abajo del anillo empujan el aire hacia abajo, y el aire empuja el anillo hacia arriba. Los lados hacen de aletas y lo mantienen recto.'],
      grownUps: [`Doblada por la diagonal, una hoja Carta da un borde de unos ${Math.round(r.diagonal_mm)} mm con los dos picos a ${Math.round(r.peaks_mm[0])} y ${Math.round(r.peaks_mm[1])} mm. Enrollada en un anillo de unos ${d0}–${d1} mm, los picos quedan a unos ${r.peak_separation_deg}° y se extienden hasta ${Math.round(r.skirt_at_peaks_mm)} mm detrás del borde. Dos pliegues de 13 mm reúnen cerca del ${share} % del papel; estimamos el equilibrio a unos ${back} mm del borde delantero. Son estimaciones geométricas, no medidas.`,
        'El anillo de papel es estable en cabeceo y guiñada porque la fuerza del aire sobre su cola larga actúa detrás del punto de equilibrio, como las plumas de una flecha. Un anillo perfectamente redondo no tiene un ángulo de alabeo preferido; los dos picos rompen esa simetría. Con la misma envergadura y sustentación, un ala cerrada puede tener menos resistencia inducida que un ala plana (Prandtl, 1924), pero añade superficie y rozamiento, algo que pesa mucho a la velocidad de un planeador de papel.'] },
    ru: { lead: 'Кольцеплан — это крыло, свёрнутое в кольцо. Свёрнутый обод утяжеляет перёд, а бумага позади направляет полёт, как перья волана.',
      body: ['Свёрнутый обод впереди — самая толстая часть, поэтому кольцо балансирует ближе к переду. Бумага позади работает как перья волана для бадминтона: если нос отклонится вверх, вниз или вбок, воздух надавит на хвост и вернёт кольцо на курс.',
        'Кольцо летит, чуть задрав нос, поэтому его верх и низ отбрасывают воздух вниз, а воздух толкает кольцо вверх. Боковые стороны работают как кили и держат его прямо.'],
      grownUps: [`Сложенный по диагонали лист US Letter даёт обод длиной около ${Math.round(r.diagonal_mm)} мм, на котором два выступа находятся в ${Math.round(r.peaks_mm[0])} и ${Math.round(r.peaks_mm[1])} мм. В кольце диаметром около ${d0}–${d1} мм выступы расположены примерно в ${r.peak_separation_deg}° друг от друга и уходят назад до ${Math.round(r.skirt_at_peaks_mm)} мм за обод. В двух сгибах обода по 13 мм около ${share} % бумаги; по нашей оценке, точка равновесия примерно в ${back} мм от передней кромки. Это геометрические оценки, а не измерения.`,
        'Бумажное кольцо устойчиво по тангажу и рысканию, потому что сила воздуха на длинном хвосте приложена позади точки равновесия, как у оперения стрелы. У идеально круглого кольца нет предпочтительного угла крена; два выступа нарушают эту симметрию. При том же размахе и подъёмной силе замкнутое крыло может иметь меньшее индуктивное сопротивление, чем одно плоское (Прандтль, 1924), но у него больше поверхность и трение, а на скоростях бумажного планёра это важно.'] },
  },
  why: localizedCopy["plate.why"],
  tryThis: localizedCopy["plate.tryThis"],
  references: [
    { label: 'NASA/JPL Education, Make a paper glider (ring wing)', url: 'https://www.jpl.nasa.gov/edu/resources/project/make-a-paper-glider/', note: localizedCopy["plate.references.0.note"] },
    { label: 'NASA/JPL Education, The Ring Wing Glider (lesson)', url: 'https://www.jpl.nasa.gov/edu/resources/lesson-plan/the-ring-wing-glider/', note: localizedCopy["plate.references.1.note"] },
    { label: 'Of Wings and Things (1990), a teachers’ guide (ERIC ED360170)', url: 'https://files.eric.ed.gov/fulltext/ED360170.pdf', note: localizedCopy["plate.references.2.note"] },
    { label: 'Prandtl, L. (1924). Induced drag of multiplanes. NACA TN 182', url: 'https://ntrs.nasa.gov/citations/19930080964', note: localizedCopy["plate.references.3.note"] },
    { label: 'Wagner (2021). Theoretical and experimental investigation into the flight of an X-Zylo. arXiv:2102.02647', url: 'https://arxiv.org/abs/2102.02647', note: localizedCopy["plate.references.4.note"] },
  ],
}
