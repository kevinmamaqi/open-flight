export const planeCredits = {
  creator: 'Open Flight contributors',
  geometry: {
    name: 'CERN-OHL-W-2.0',
    url: 'https://spdx.org/licenses/CERN-OHL-W-2.0.html',
  },
  // The sheets, diagrams and art are CC BY-NC 4.0 (30 November 2026): free for non-commercial use
  // with credit. The link explains how to credit them.
  artwork: {
    name: '© Open Flight · CC BY-NC 4.0',
    url: 'https://openflight.design/use/',
  },
  url: 'https://openflight.design/references',
}
// A record plane is Open Flight's version of someone else's fold. The original and its designer are
// credited first, and the fold line links to the tutorial the sequence was reconstructed from.
export function creditText(locale, plan, translate) {
  const t = (en, ru, es) => translate ? translate(en) : ({ en, ru, es })[locale]
  const designer = plan?.designer?.[locale]
  const author = translate && designer === 'Designer not established' ? translate(designer) : designer
  return {
    creator: designer
      ? t('Original: ', 'Оригинал: ', 'Original: ') + plan.original + ' · ' + author
      : t('© Open Flight contributors', '© Авторы Open Flight', '© Colaboradores de Open Flight'),
    geometry: designer
      ? t('Folds derived from the original', 'Сгибы по оригинальной модели', 'Dobleces derivados del original')
      : t('Geometry', 'Конструкция', 'Geometría') + ' · ' + planeCredits.geometry.name,
    artwork:
      (designer
        ? t('Diagrams and lessons', 'Схемы и уроки', 'Esquemas y lecciones')
        : t('Art and lessons', 'Рисунки и уроки', 'Ilustraciones y lecciones')) +
      ' · ' +
      planeCredits.artwork.name,
    credits: planeCredits.url.replace('https://', ''),
  }
}
/** Where each credit line links. */
export function creditLinks(plan) {
  return {
    geometry: plan?.designer ? plan.reference.url : planeCredits.geometry.url,
    artwork: planeCredits.artwork.url,
    credits: planeCredits.url,
  }
}
