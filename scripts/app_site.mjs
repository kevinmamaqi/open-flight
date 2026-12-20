import { twoFlights, lessons } from './two_flights.mjs'
// Build the companion from the same public model records and print sheets as the workshop.
// Set each listing only after the store confirms its public URL.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'
// Public descriptions of the twelve guides, checked against the mobile catalogue.
const guides = [
  {
    "id": "A4",
    "name": "The quiet fold",
    "question": "Can one crease quiet a flutter?"
  },
  {
    "id": "A4",
    "name": "Change hands",
    "question": "Can your other hand follow the same path?"
  },
  {
    "id": "A1",
    "name": "Hold it here",
    "question": "Does it matter where your fingers go?"
  },
  {
    "id": "A1",
    "name": "Rocking wings",
    "question": "Can you calm a wobbly glide?"
  },
  {
    "id": "A2",
    "name": "A tiny nod",
    "question": "Does a little nod change the glide?"
  },
  {
    "id": "A2",
    "name": "A curled corner",
    "question": "Can the front of a wing steer?"
  },
  {
    "id": "A3",
    "name": "Two little fins",
    "question": "Do the little fins help you fly straight?"
  },
  {
    "id": "A3",
    "name": "A small lean",
    "question": "Can a tilted start change where you land?"
  },
  {
    "id": "B1",
    "name": "The soft push",
    "question": "How slowly can a monarch set off?"
  },
  {
    "id": "B1",
    "name": "Two tiny tabs",
    "question": "Can you change where the nose points in the air?"
  },
  {
    "id": "B2",
    "name": "Back to level",
    "question": "Can a blue morpho straighten itself?"
  },
  {
    "id": "B3",
    "name": "Turn at the tail",
    "question": "Can one tab turn a swallowtail?"
  }
]
const listing = { apple: null, google: null }
const ids = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3']
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"','&quot;')
const domain = 'https://openflight.design'
const languages = {en: 'Open Flight app', es: 'La app de Open Flight', ru: 'Приложение Open Flight', 'pt-br': 'Aplicativo Open Flight', 'zh-hans': 'Open Flight 应用', de: 'Open Flight App', fr: 'Appli Open Flight', it: 'App Open Flight', ja:'Open Flight アプリ', tr:'Open Flight uygulaması'}
const style = `
@font-face{font-family:Flight;src:url(/assets/fonts/OpenFlightText-Regular.woff2)}@font-face{font-family:Flight;src:url(/assets/fonts/OpenFlightText-Bold.woff2);font-weight:700}@font-face{font-family:Display;src:url(/assets/fonts/Unbounded.woff2);font-weight:400 900}
*{box-sizing:border-box}html{scroll-padding-top:22px}body{margin:0;background:#fbf8f2;color:#1b2834;font:18px/1.53 Flight,system-ui,sans-serif}
a{color:#154c79;text-underline-offset:4px}a:hover{text-decoration-thickness:2px}a:focus-visible,summary:focus-visible{outline:3px solid #185a9a;outline-offset:4px}
header,footer,.wrap{width:min(1100px,91vw);margin:auto}header,footer,nav,.actions{display:flex;align-items:center;gap:12px 24px;flex-wrap:wrap}
header,footer{padding:23px 0;justify-content:space-between;font-size:16px}header{border-bottom:1px solid #d5cdbd}header img{display:block;width:178px}nav a{text-decoration:none;font-weight:bold}
.hero{display:grid;grid-template-columns:1fr .95fr;align-items:center;gap:5%;padding:58px 0 42px}.hero p{max-width:45ch}
h1,h2,h3{font-family:Display,system-ui,sans-serif;line-height:1.13;letter-spacing:-.045em;text-wrap:balance;margin:0 0 20px}
h1{font-size:clamp(35px,5vw,63px)}h2{font-size:clamp(26px,3vw,39px)}h3{font-size:18px;margin:12px 0}
.kicker{font-size:14px;color:#a93e20;font-weight:700;letter-spacing:.1em;text-transform:uppercase;margin:0 0 14px}
.board{background-color:#edf4f9;background-image:linear-gradient(#dbe8f3 1px,transparent 1px),linear-gradient(90deg,#dbe8f3 1px,transparent 1px);background-size:22px 22px;position:relative;overflow:hidden;border-radius:14px}
.cover{aspect-ratio:1.34}.cover img,.cover svg{position:absolute}.cover img{width:93%;top:18%;left:5%;height:66%;object-fit:contain;filter:drop-shadow(0 11px 1px #18394c20)}.cover svg{width:100%;height:100%}.cover span{position:absolute;bottom:12px;left:18px;font-size:15px;font-weight:bold;color:#174e7a}
.button{background:#b54225;color:white;display:inline-block;text-decoration:none;padding:13px 22px;border-radius:10px;font-weight:700}.button:hover{background:#913013}
.actions{margin:22px 0}.fine{color:#455566;font-size:16px}
section{padding:42px 0;border-top:1px solid #d5cdbd}section>p,article p{max-width:67ch}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(224px,100%),1fr));gap:22px 18px}.grid a{display:block}.grid .board{height:140px;display:grid;place-items:center}
.grid img{width:92%;height:128px;object-fit:contain}.grid article{border-radius:14px;padding:8px}.grid article:target{outline:3px solid #b54225}
#free{align-items:start}#free li{margin:14px 0}#free summary{color:#184d7a;cursor:pointer;font-weight:700;min-height:48px;padding:12px 0}#free>div:last-child{padding:21px 24px;border:1px solid #c8dbe8;border-radius:16px;background:#f0f6fa}#free strong{font-weight:700}
.grid h3{letter-spacing:-.02em}.grid h3 a{color:inherit;text-decoration:none}.grid h3 a:hover{text-decoration:underline}
.lab{display:grid;grid-template-columns:1fr 1fr;gap:30px}.test{background:#163d63;color:white;border-radius:15px;padding:25px}.test p{display:flex;gap:16px}.test b{font:700 23px Display;color:#fed09c}.test a{color:white}
details{border-top:1px solid #c9c4b8;padding:14px 0}summary{cursor:pointer;color:#154c79;font-weight:700}
.copy{max-width:740px;padding:52px 0}.copy h2{margin:35px 0 12px;font-size:25px}.copy li{margin:12px 0}
footer{border-top:1px solid #d5cdbd;padding:25px 0 44px}footer p{margin:0}
@media(max-width:740px){body{font-size:17px}.hero,.lab{grid-template-columns:1fr;gap:16px}.hero{padding:28px 0}.cover{aspect-ratio:2.1;grid-row:1}.cover span{font-size:12px;bottom:6px;left:10px}.hero h1{max-width:16ch}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 6px}.grid .board{height:105px}.grid img{height:98px}.grid h3{font-size:15px}.grid article{padding:5px}.grid a{font-size:15px}.actions{gap:15px}.button{text-align:center}header,nav,footer{gap:10px 15px}header{padding:17px 0}section{padding:30px 0}header img{width:154px}}
`
const html = (path,title,description,content) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Open Flight</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${domain}${path}"><link rel="icon" href="/assets/brand/favicon.svg">
<meta property="og:image" content="${domain}/assets/brand/social-en.png"><meta property="og:title" content="${esc(title)} · Open Flight">
<link rel="stylesheet" href="/app/workshop.css"></head><body>
<header><a href="/"><img src="/assets/brand/logo.svg" alt="Open Flight" width="178" height="43"></a><nav aria-label="Workshop"><a href="/print/">Print &amp; Play</a><a href="/teachers/">For teachers</a><a href="/app/">The app</a><a href="/app/support/">Help</a></nav></header>
<main class="wrap">${content}</main><footer><p>Open Flight · BUSCO TECH SLU</p><nav aria-label="App information"><a href="/app/">The app</a><a href="/app/support/">Support</a><a href="/app/privacy/">App privacy</a><a href="/contact/">Contact</a></nav></footer></body></html>\n`
const help = `<article class="copy"><p class="kicker">Open Flight · App support</p><h1>Help with a flight</h1>
<p>For help, email <a href="mailto:hello@openflight.design">hello@openflight.design</a>. Include your device type, the model you picked and where you got stuck. Leave out children’s names, photos and videos, passwords and payment details.</p>
<h2>How do I start?</h2><p>Tap Fold Delta Comet to begin with a plain sheet. Fly once from waist height and once from shoulder height. Mark the first touch each time. You can also <a href="/two-flights/">try it in your browser</a>. For another design, tap Play and pick a model.</p>
<h2>My sheet looks too small</h2><p>Choose the size loaded in the printer. Print at actual size (100%) and check the scale on the sheet with a ruler. Use plain paper for a plane if you prefer. Ask an adult to handle scoring, cutting and the clip for a butterfly.</p>
<h2>Where are the photos?</h2><p>Choose Play → History. Tap the saved item to replay or delete it. If the camera is unavailable, you can still log a flight. To change permission, open the device settings for Open Flight.</p>
<h2>Can I recover a purchase?</h2><p>Flight Lab is an optional one-time purchase in the store edition. Sign in to the store that processed the order with the same account. Connect to the internet, then choose Play → Menu → Restore purchases. If approval is pending, wait for the store to confirm it. Do not buy again. Apple and Google handle their own payments and refunds.</p>
<h2>Can I move my notebook?</h2><p>Flights and saved media stay on this device. Restoring Flight Lab does not restore notebook entries. Read the <a href="/app/privacy/">app privacy policy</a> before deleting the app.</p>
<h2>What can I do with a class?</h2><p>Choose Teach a class, then Start the class plan for a 15-minute lesson with one sheet per pair. You can also compare two planes or fly one butterfly from two heights. The <a href="/teachers/">teacher page</a> has materials for further activities.</p></article>`
const privacy = `<article class="copy"><p class="kicker">BUSCO TECH SLU · 20 December 2026</p><h1>Open Flight app privacy</h1>
<p>This policy covers the Open Flight mobile app for iPhone, iPad and Android. Families and classes can use it without an Open Flight account. There are no ads or tracking services in the app.</p>
<h2>What the app saves</h2><p>The app stores model choices, designs, dates, folds, observations, optional measurements and settings on the device. Anyone who can open the app on that device can see History. Open Flight does not send these records to us or sync them between devices.</p>
<h2>Photos and short videos</h2><p>Only a camera action needs access to the rear camera. The device may ask for permission. Keep faces, names and identifying details out of the picture. The app does not request access to the microphone, photo library, location or contacts. Videos are silent and last up to ten seconds.</p><p>Review the temporary capture, then discard it or save it in the app’s private folder. You can keep a picture even if you leave before logging the flight. There is no media upload or sharing feature. You can turn off camera permission in device settings.</p>
<h2>Class activities</h2><p>Class comparisons have no names and clear when you leave the results. The separate desk activity keeps anonymous counts until you choose Clear the count.</p>
<h2>How to delete data</h2><p>Tap a saved memory to delete it. To remove the family flights, photos, clips and paused folds, choose Play → Menu → Settings → Erase notebook and confirm. This keeps preferences, separate class counts and purchases. Deleting the app can remove local records.</p>
<h2>Printing and purchases</h2><p>Printing sends the chosen sheets to your print service. Saving the book uses the destination you choose. Neither includes History. In the store edition Apple or Google processes purchases under its own terms. The app requests the current price and purchase status and keeps a local access record. We do not receive card details through the app.</p>
<h2>Contact</h2><p>Parents and educators can reach BUSCO TECH SLU at <a href="mailto:hello@openflight.design">hello@openflight.design</a> about privacy, deletion or <a href="/app/support/">app support</a>. Please leave out identifying details about children.</p></article>`

export function buildCompanion(root) {
  const put = (file,body) => {
    mkdirSync(join(root,file,'..'),{recursive:true})
    writeFileSync(join(root,file),body)
  }
  const get = file => readFileSync(join(root,file),'utf8')
  const requireFile = path => assert.ok(existsSync(join(root,path)),path)
  const models = JSON.parse(get('api/v1/models.json')).models
  const shared = ids.map(id=>{
    const model = models.find(m=>m.id===id)
    assert(model && /^[a-z0-9-]+$/.test(model.slug))
    const path = '/' + model.chapter + '/' + model.slug + '/'
    assert.equal(domain+path,model.page.en)
    const image = id.startsWith('A') ? '/assets/flash/'+id+'.webp' : '/assets/viewer/'+model.slug+'-natural.webp'
    requireFile(path+'index.html')
    requireFile(image)
    return {id, name:model.name.en, path, image, open:'openflight://model/'+id}
  })
  const stores = []
  if(listing.apple) {
    assert.match(listing.apple,/^https:\/\/apps\.apple\.com\/app\/id[0-9]+$/)
    stores.push('<a class="button" href="'+listing.apple+'">Download on the App Store</a>')
  }
  if(listing.google) {
    assert.equal(listing.google,'https://play.google.com/store/apps/details?id=design.openflight.notebook')
    stores.push('<a class="button" href="'+listing.google+'">Get it on Google Play</a>')
  }
  const catalog={version:1,language:'en',listings:listing,models:shared,lessons:lessons(),lab:{product:'flight_lab_01',experiments:guides.length,type:'one-time',guides,freeActivity:'/two-flights/'},support:domain+'/app/support/',privacy:domain+'/app/privacy/'}
  put('api/v1/app.json',JSON.stringify(catalog,null,2)+'\n')
  put('app/workshop.css',style)
  put('app/support/index.html',html('/app/support/','App support','Get help with folding, printing, camera access, the notebook and restoring Flight Lab.',help))
  put('app/privacy/index.html',html('/app/privacy/','App privacy','How Open Flight handles your notebook, photos and class activities on iPhone, iPad and Android.',privacy))
  assert.equal(guides.length,12)
  assert(guides.every(g=>ids.includes(g.id)))
  const cards = shared.map(m=>`<article id="${m.id}"><a tabindex="-1" aria-hidden="true" class="board" href="${m.path}"><img width="220" height="128" src="${m.image}" alt=""></a>
    <h3><a href="${m.path}">${esc(m.name)}</a></h3><a href="${m.path}">Fold on the web →</a>
    <details><summary>Have the app?</summary><a href="${m.open}">Open ${esc(m.name)} in the app</a></details></article>`).join('')
  put('app/index.html',html('/app/','Fold and fly together','Explore seven paper flyers and try a free flight experiment with one sheet of paper. Meet the Open Flight app for families and educators.',`
    <div class="hero"><div><p class="kicker">Ages 5–12 · Fold with an adult</p><h1>Play here<br>for free</h1>
    <p>Fold a dart together. Can it go farther without a harder push? Let one person launch and the other mark where it lands.</p>
    <div class="actions">${stores.join('')}<a class="${stores.length?'':'button'}" href="/two-flights/">Try Two heights free →</a><a href="#free">What’s free?</a></div>
    <p class="fine">${stores.length?'The English app works offline after installation.':'The English app for iPhone and Android is in private testing. Start here with plain paper, without an account or a printer.'}</p></div>
    <div class="board cover"><svg viewBox="0 0 480 360" aria-hidden="true"><path d="M-50 234 Q65 302 82 227 T170 180 Q320 20 550 63" fill="none" stroke="#b54225" stroke-dasharray="9 6" stroke-width="2"/></svg><img src="/assets/flash/A4.webp" alt="Delta Comet, a narrow paper dart with red and gold wings"><span>Delta Comet</span></div></div>
    <section id="try" class="lab"><div><p class="kicker">Free experiment · Two heights</p><h2>Which goes farther?</h2>
    <p>Start with plain paper or print a design. Fold one Delta Comet. Pick a clear lane and a starting line. Point to where you think the plane will land.</p>
    <p class="actions"><a class="button" href="/two-flights/">Fold Delta Comet →</a></p>
    <p class="fine">Print at 100% · <a href="/assets/flash/A4-A4-en.pdf">A4 PDF</a> · <a href="/assets/flash/A4-US_LETTER-en.pdf">US Letter PDF</a></p></div>
    <div class="test"><p><b>A</b> Launch from waist height. Give it a gentle push with the nose level.</p>
    <p><b>B</b> Keep the same plane, thrower and push. Start at shoulder height this time.</p>
    <p>Mark the first touch, ignoring slides. Try three pairs, then swap jobs.</p>
    <details><summary>Why might height matter?</summary><p>A higher start gives the plane more room to glide. A dive can use that height quickly. If landings overlap, say the difference was hard to see.</p></details></div></section>
    <section class="lab" id="free"><div><p class="kicker">Free to keep playing</p>
    <h2>One sheet is enough</h2><p>Fold Delta Comet, fly twice and compare the landings. Repeat as often as you like. All 17 web designs and the teaching guides stay free for families and classrooms.</p>
    <p>The English app includes seven models, Two heights, History and the class tools for free. Print a butterfly with an adult or start with a plain sheet.</p>
    <a class="button" href="/two-flights/">Fold Delta Comet free →</a></div>
    <div><p class="kicker">For adults · Optional Flight Lab</p><h2>What can we try next?</h2>
    <p>12 more experiments, ready to try together. Each gives you a question, one change and something to watch.</p>
    <p><strong>The quiet fold · Delta Comet</strong><br>Ease the centre crease open a little. Fly once. Press it shut and repeat with the same gentle push. Which flight fluttered less? If neither fluttered, say so.</p>
    <details><summary>See all 12 experiments</summary><ol>${guides.map(g=>'<li><strong>'+esc(g.name)+' · '+esc(shared.find(m=>m.id===g.id).name)+'</strong><br>'+esc(g.question)+'</li>').join('')}</ol><p>Four activities need printed butterfly sheets, scissors and a paper clip. Ask an adult to help.</p></details>
    <p>${stores.length?'See the price in the app before confirming.':'The planned price in Spain is <strong>€5.99 once</strong>. Purchases are not available yet.'}</p>
    <p class="fine">No subscription. Restore with the same store account. The printed book is separate.</p></div></section>
    <section id="models"><p class="kicker">On paper and on screen</p><h2>Pick a flyer</h2><p>Choose a design to print or fold here. Testers with the app installed can open the same model on their phone. An adult should help with scissors, scoring and the clip for a butterfly.</p><div class="grid">${cards}</div></section>
    <section class="lab"><div><p class="kicker">In the app</p><h2>Play or teach a class</h2><p>Follow the folds, tilt a wing on screen, then try it for real. Save a flight, time or silent clip in your device notebook. Classroom comparisons stay separate.</p>
    <a href="/teachers/">Explore the free teaching materials →</a></div>
    <div><p class="kicker">The Shape of Flight</p><h2>Take it to the table</h2><p>The printed book is in preparation and cannot yet be ordered. The current proof contains 14 designs. Three additional experimental planes are on the web.</p><a href="/flight-book/">Read a free sample →</a></div></section>`))
  // Connect the model pages, the print desk and teacher tools back to the companion.
  for (const [lang,label] of Object.entries(languages)) {
    const dir = lang==='en'?'':lang+'/'
    const home = ['es','ru'].includes(lang)?lang+'.html':dir+'index.html'
    if(!existsSync(join(root,home))) continue
    const entries = [[home,''],[dir+'teachers/index.html',''],[dir+'print/index.html','#models']]
    if (['en','es','ru'].includes(lang)) for (const m of shared) entries.push([dir+m.path.slice(1)+'index.html','#'+m.id])
    for(const [file,hash] of entries) {
      const current=get(file).replace(/<a data-mobile-link[^>]*>[^<]*<\/a>/g,'')
      const target = `<a data-mobile-link href="/app/${hash}">${label}${lang==='en'?'':' (EN)'}</a>`
      const next = current.replace(/(<footer\b[^>]*>[\s\S]*?<\/a>)/,'$1'+target)
      assert(next.includes('data-mobile-link'),file)
      put(file,next)
    }
  }
  twoFlights(root)
  console.log('Mobile companion, privacy, help and '+shared.length+' linked models ready')
}
if (import.meta.main) buildCompanion(process.argv[2] || 'dist/site')
