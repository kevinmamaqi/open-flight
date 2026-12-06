import localizedCopy from "../../assets/copy/book/plates/B3.json?v=11667e821c10" with { type: "json" }
// Plate B3, Old World swallowtail. Spanish uses «macaón» throughout. Spanish and Russian
// need a native read before release.
import { butterflyData } from '../figures/butterfly-data.js?v=11667e821c10'
import { butterflyFlight, butterflyGlance, butterflyReferences, w } from './B-shared.js?v=11667e821c10'

const ar = model => butterflyData[model].aspect_ratio.toFixed(1)
const arEs = model => ar(model).replace('.', ',')
const flight = butterflyFlight('swallowtail')
const extra = w(
  `Aspect ratio, a measure of how long and slim a wing is, is span squared divided by wing area. The model gives ${ar('swallowtail')} here, against ${ar('monarch')} for the monarch and ${ar('morpho')} for the morpho. A higher aspect ratio means less induced drag, the drag from the swirls at the wingtips, for the same lift. At these low speeds and sizes, friction drag from air rubbing on the paper is also large, so the advantage may be small. Compare the three on the same paper.`,
  `El alargamiento, una medida de lo larga y estrecha que es un ala, es la envergadura al cuadrado dividida por el área del ala. El modelo da ${arEs('swallowtail')} aquí, frente a ${arEs('monarch')} en la monarca y ${arEs('morpho')} en el morfo. Más alargamiento significa menos resistencia inducida, la que causan los remolinos de las puntas, para la misma sustentación. A estas velocidades y tamaños, el rozamiento del aire con el papel también pesa mucho, así que la ventaja puede ser pequeña. Compara las tres en el mismo papel.`,
  `Удлинение — мера того, насколько крыло длинное и узкое: квадрат размаха, делённый на площадь крыла. Модель даёт здесь ${arEs('swallowtail')}, против ${arEs('monarch')} у монарха и ${arEs('morpho')} у морфо. Чем больше удлинение, тем меньше индуктивное сопротивление — от вихрей на концах крыла — при той же подъёмной силе. Но при таких скоростях и размерах велико и трение воздуха о бумагу, так что выигрыш может быть небольшим. Сравните все три модели на одной бумаге.`,
)
for (const lang of ['en', 'es', 'ru']) flight[lang].grownUps.push(extra[lang])

export default {
  id: 'B3', model: 'swallowtail',
  glance: butterflyGlance('swallowtail'),
  howItFlies: flight,
  why: localizedCopy["plate.why"],
  tryThis: localizedCopy["plate.tryThis"],
  references: [
    { label: 'Kizhi Museum Reserve, Swallowtail', url: 'https://site.kizhi.karelia.ru/nature/babochki/74', note: localizedCopy["plate.references.0.note"] },
    ...butterflyReferences,
  ],
}
