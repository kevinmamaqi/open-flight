import { buildPlane } from './core.js?v=308b50cdb340'

const local = (en, es, ru) => ({ en, es, ru })
const trials = {
  X1: {
    name: 'Kestrel',
    keel: 16,
    tips: 10,
    landmark: local('Flat nose', 'Morro plano', 'Плоский нос'),
    opening({ add, cornerTitle, cornerText, shoulders, c, t, horizontal }) {
      add(cornerTitle, cornerText, shoulders(c, 0, c))
      add(
        t('Flatten the nose', 'Загните нос', 'Aplana el morro'),
        t(
          'Bring the tip down to the centre line, 84 mm below the point. Press across line 3. Check that the two slopes match.',
          'Загните нос к себе на 84 мм вдоль средней линии. Прижмите сгиб 3. Проверьте симметрию краёв.',
          'Baja la punta 84 mm por el doblez central. Marca la línea 3. Comprueba que los lados queden iguales.',
        ),
        [horizontal(42, 0, 'cap')],
      )
    },
  },
  X2: {
    name: 'Manta',
    keel: 12,
    tips: 12,
    landmark: local('Three rolls', 'Tres vueltas', 'Три подгиба'),
    opening({ add, horizontal, t }) {
      for (let i = 1; i <= 3; i++)
        add(
          t('Roll the front edge', 'Подогните передний край', 'Dobla el borde delantero') + ' · ' + i + '/3',
          t(
            'Fold the top 15 mm towards you across the full width. Keep both ends level. Press the band flat.',
            'Загните верхние 15 мм к себе по всей ширине. Выровняйте концы полосы и прижмите её.',
            'Dobla los 15 mm de arriba hacia ti a lo ancho de la hoja. Alinea los extremos y aplana la tira.',
          ),
          [horizontal(15 * i, 0, 'roll-' + i)],
        )
    },
  },
  X3: {
    name: 'Volt',
    keel: 22,
    tips: 0,
    landmark: local('Twin shoulders', 'Dos hombros', 'Два плеча'),
    opening({ add, shoulders, horizontal, t, c }) {
      add(
        t('Make a band', 'Сделайте подгиб', 'Forma una tira'),
        t(
          'Bring the top edge down 40 mm. Press along line 2. Check the band is 20 mm deep.',
          'Опустите верхний край на 40 мм. Прижмите сгиб 2. Ширина полосы должна быть 20 мм.',
          'Baja el borde superior 40 mm. Marca la línea 2. La tira debe medir 20 mm de ancho.',
        ),
        [horizontal(20, 0, 'band')],
      )
      add(
        t('Sweep the corners', 'Загните углы', 'Pliega las esquinas'),
        t(
          'Fold both top corners inward on the long diagonals marked 3. Leave a flat bridge 32 mm wide across the nose.',
          'Загните верхние углы внутрь по длинным диагоналям 3. На носу оставьте прямой край шириной 32 мм.',
          'Dobla las dos esquinas superiores hacia dentro por las diagonales 3. Deja un borde recto de 32 mm en el morro.',
        ),
        shoulders(c - 16, 20, 155),
      )
    },
  },
}

// Web-only plates. Keep stable print identifiers and the printed edition's order.
export const experiments = Object.entries(trials).map(([id, trial]) => ({
  id,
  chapter: 'airplanes',
  name: trial.name,
  model: trial.name.toLowerCase(),
  lineage: trial.landmark,
  kind: local('Experimental fold · Untested', 'Pliegue experimental · Sin probar', 'Опытная модель · Без испытаний'),
}))

export function experimentalPlane(id, paper, locale) {
  const { name, keel, tips, landmark, opening } = trials[id]
  const title = local(name, name, name)
  const experiment = local(
    'Try five launches. Where does the nose first touch the floor?',
    'Haz cinco lanzamientos. ¿Dónde toca el suelo el morro por primera vez?',
    'Сделайте пять запусков. Где нос впервые коснётся пола?',
  )
  const note = experiments.find(plate => plate.id === id).kind
  const check = local(
    'Look from the tail. Are the wings level?',
    'Mira desde la cola. ¿Están las alas al mismo nivel?',
    'Посмотрите с хвоста. Крылья на одном уровне?',
  )
  const plan = buildPlane(
    {
      model_id: name.toLowerCase(),
      code: id,
      keel_mm: keel,
      winglet_mm: tips,
      opening,
      name: title,
      inspiration: note,
      character: landmark,
      history: note,
      experiment,
      reference: { label: 'Open Flight', url: 'https://openflight.design/#flash' },
      field: { step: id === 'X2' ? 3 : 2, variant: name, landmark, look: check, fold: check, finish: note },
    },
    { paper },
    locale,
  )
  return { ...plan, experimental: true }
}
