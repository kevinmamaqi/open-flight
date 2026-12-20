// The link still plays an ordinary movie when scripting or dialogs are unavailable.
import { cpSync, writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const dir = '/assets/launch-film/'
const originals = fileURLToPath(new URL('../apps/editor' + dir, import.meta.url))
const activities = JSON.parse(readFileSync(new URL('../apps/editor/assets/two-flights/activity.json', import.meta.url)))
const labels = {
  en: ['Watch the film', 'Close', 'AI animation', 'A glider turns into a butterfly and lands in the Open Flight app.', 'Children laugh', 'Wind and paper folds', 'Music rises and settles'],
  es: ['Ver el vídeo', 'Cerrar', 'Animación con IA', 'Un planeador se transforma en mariposa y aterriza en la app de Open Flight.', 'Risas de niños', 'Viento y pliegues de papel', 'La música sube y se suaviza'],
  ru: ['Смотреть ролик', 'Закрыть', 'Анимация с ИИ', 'Планер превращается в бабочку и приземляется в приложении Open Flight.', 'Детский смех', 'Ветер и шорох бумаги', 'Музыка нарастает и стихает'],
  'pt-BR': ['Ver o vídeo', 'Fechar', 'Animação com IA', 'Um planador vira uma borboleta e pousa no aplicativo Open Flight.', 'Risadas de crianças', 'Vento e dobras de papel', 'A música cresce e se acalma'],
  de: ['Film ansehen', 'Schließen', 'KI-Animation', 'Ein Gleiter wird zum Schmetterling und landet in der Open Flight App.', 'Kinder lachen', 'Wind und Papierknistern', 'Die Musik wird lauter und klingt aus'],
  fr: ['Voir le film', 'Fermer', 'Animation par IA', 'Un planeur devient un papillon et atterrit dans l’appli Open Flight.', 'Rires d’enfants', 'Vent et froissement de papier', 'La musique monte puis s’apaise'],
  it: ['Guarda il video', 'Chiudi', 'Animazione con IA', 'Un aliante diventa una farfalla e atterra nell’app Open Flight.', 'Risate di bambini', 'Vento e pieghe della carta', 'La musica sale e si placa'],
  'zh-Hans': ['观看短片', '关闭', 'AI 动画', '一架纸滑翔机变成蝴蝶，最后降落在 Open Flight 应用中。', '孩子们的笑声', '风声和折纸声', '音乐渐强，随后平缓'],
  ja: ['動画を見る', '閉じる', 'AIアニメーション', '紙飛行機がチョウに変身し、Open Flight アプリに着陸します。', '子どもたちの笑い声', '風と紙を折る音', '音楽が盛り上がり、静かになる'],
  tr: ['Filmi izle', 'Kapat', 'Yapay zekâ animasyonu', 'Bir planör kelebeğe dönüşür ve Open Flight uygulamasına iner.', 'Çocuk kahkahaları', 'Rüzgâr ve kâğıt katlama sesleri', 'Müzik yükselip hafifler'],
}

export const filmHead = `<link rel="stylesheet" href="${dir}film.css"><script defer src="${dir}play.js"></script>`

export function film(lang) {
  const [watch, close, credit, description] = labels[lang]
  const activity = (lang === 'en' ? '/' : '/' + lang.toLowerCase() + '/') + 'two-flights/'
  const fold = activities[lang].fold.replaceAll('&','&amp;').replaceAll('<','&lt;')
  return `<div id="film" class="of-film">
    <a class="of-watch" href="${dir}wide.mp4">
      <picture><source media="(max-width: 700px) and (orientation: portrait)" srcset="${dir}tall.jpg">
        <img src="${dir}wide.jpg" alt="" width="1280" height="720" fetchpriority="high"></picture>
      <span class="of-play">${watch} <span>0:19</span></span>
    </a>
    <dialog aria-label="Open Flight">
      <div class="of-bar"><span>Open Flight · ${credit}</span><button type="button" aria-label="${close}" autofocus>×</button></div>
      <video playsinline controls preload="none" aria-label="${description}" data-portrait="${dir}tall.mp4">
        <track kind="captions" srclang="${lang}" label="${lang}" src="${dir}${lang.toLowerCase()}.vtt">
      </video>
      <div class="of-after"><a href="${activity}">${fold} →</a></div>
    </dialog>
  </div>`
}

export function publishFilm(root) {
  const dest = join(root, dir)
  cpSync(originals, dest, {recursive: true})
  for (const [lang, words] of Object.entries(labels)) {
    const [, , , , laugh, wind, music] = words
    writeFileSync(join(dest, lang.toLowerCase() + '.vtt'), `WEBVTT

00:00.000 --> 00:02.950
[${laugh}]

00:03.600 --> 00:05.200
[${wind}]

00:06.700 --> 00:08.100
[${wind}]

00:09.700 --> 00:11.100
[${wind}]

00:12.600 --> 00:14.000
[${wind}]

00:14.300 --> 00:16.900
[${music}]
`)
  }
  return { landscape: dir + 'wide.mp4', portrait: dir + 'tall.mp4', durationSeconds: 19.433,
    captions: Object.fromEntries(Object.keys(labels).map(lang => [lang, dir + lang.toLowerCase() + '.vtt'])) }
}
