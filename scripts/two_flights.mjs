// The same one-sheet activity powers home, class, print and the free introduction.
import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'
import { fileURLToPath } from 'node:url'
const source = fileURLToPath(new URL('../apps/editor/assets/two-flights',import.meta.url))
const copy = JSON.parse(readFileSync(join(source,'activity.json'),'utf8'))
const safe = t => String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const asset = '/assets/two-flights/'
const img = (file,alt='') => `<img src="${asset}${file}.png" alt="${safe(alt)}">`
const sheet = '<link rel="stylesheet" href="/assets/two-flights/flight.css">'
const cover = `<div class="tf-art" aria-hidden="true"><svg viewBox="0 0 640 420" fill="none"><path d="M-25 352C143 410 196 292 122 281S78 416 312 275S507 141 680 152" stroke="#b83f24" stroke-width="2.6" stroke-dasharray="9 8"/><circle cx="123" cy="281" r="6" fill="#b83f24"/></svg><img width="720" height="450" src="/assets/flash/A4.webp" alt="" fetchpriority="high"><b>Delta Comet</b></div>`
const route = lang => lang==='en'?'':lang.toLowerCase()+'/'
const link = (href,label,primary=false) => `<a class="${primary?'tf-go':'tf-text'}" href="${href}">${label}<span aria-hidden="true"> →</span></a>`
const sample = c => asset+'two-heights-'+c.lang.toLowerCase()+'.pdf'
function activity(c,m,home,dir){
 const {lang,model}=c
 const folds=m.steps[lang]
 const print=dir+'two-flights/'
 const chapters=folds.map(({title,action},i)=>`<article class="tf-step" id="fold-${i+1}" tabindex="-1">
 <div class="tf-drawing">${img('fold-'+(i+1),title)}</div><div><div class="tf-num">${model} &nbsp; / &nbsp; 0${i+1} &nbsp;—&nbsp; 06</div>
 <h2>${safe(title)}</h2><p>${safe(i===0?c.first:action)}</p>
 <div class="tf-actions">${link(i<5?'#fold-'+(i+2):'#launch',i<5?c.next:c.fly,true)}${i?link('#fold-'+i,c.back):''}</div></div></article>`).join('')
 const arms=(id,j)=>`<article id="${id}" class="tf-step tf-launch" tabindex="-1"><div class="tf-drawing">${img(j?'Shoulder':'Waist',j?c.high:c.low)}</div><div><div class="tf-num">${c.test} &nbsp; / &nbsp; <span data-pass>${j?2:1}</span> / 2</div><h2>${j?c.shoulder:c.waist}</h2><p>${j?c.throw2:c.throw1}</p><p class="tf-safety">${c.safety}</p><div class="tf-actions"><a class="tf-go" href="${j?'#compare':'#higher'}" data-land>${c.landed} <span aria-hidden="true">→</span></a></div></div></article>`
 const result=(id,answer)=>`<article class="tf-result" id="${id}" tabindex="-1"><div class="tf-num">${c.test} · ${model}</div><h2>${answer}</h2><p>${id==='close'?c.tie:c.outcome+' · '+answer}</p><h3>${c.why}</h3><p>${c.explain}</p><div class="tf-actions"><a class="tf-go" href="#launch" data-replay>${c.again} →</a>${link(home+'#fleet',c.more)}</div></article>`
 return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <title>${model} · ${c.test} · Open Flight</title><link rel="canonical" href="https://openflight.design${print}"><meta name="description" content="${safe(c.question+' '+c.paper)}">
 ${Object.keys(copy).map(k=>`<link rel="alternate" hreflang="${k}" href="https://openflight.design/${route(k)}two-flights/">`).join('')}
 <link rel="icon" href="/assets/brand/favicon.svg">${sheet}<script defer src="${asset}guide.js"></script></head>
 <body class="tf-page"><header><a href="${home}"><img width="159" height="38" alt="Open Flight" src="/assets/brand/logo.svg"></a><a href="#class">${c.teacher}</a></header>
 <main><h1>${model} · ${c.test}</h1>
 <section class="tf-plan" id="class" tabindex="-1"><div class="tf-num">${c.teacher} / ${c.meta}</div><h2>${c.question}</h2><p>${c.plan}</p><p>${c.safety}</p><strong>${c.reflect}</strong>
 <div class="tf-actions">${link('#fold-1',c.show,true)}${link(sample(c),'PDF · A4')}</div></section>
 <div class="tf-spread"><div class="tf-print"><b>Open Flight &nbsp; / &nbsp; 1</b><h2>${model}</h2><p>${c.paper}</p></div><div class="tf-folds">${chapters}</div></div>
 <div class="tf-spread"><div class="tf-print"><b>Open Flight &nbsp; / &nbsp; 2</b><h2>${c.test}</h2><p>${c.question}</p></div>
 <div class="tf-launches">${arms('launch',0)}${arms('higher',1)}</div>
 <section class="tf-result" id="compare" tabindex="-1"><div class="tf-num">${model} · ${c.test}</div><h2>${c.compare}</h2>
 <div class="tf-choices"><a href="#waist">${img('Waist')}${c.low}</a><a href="#shoulder">${img('Shoulder')}${c.high}</a><a href="#close"><span aria-hidden="true">≈</span>${c.same}</a></div><p>${c.reflect}</p></section>
 <div class="tf-print"><p>${c.explain}</p><p>${c.plan}</p></div></div>
 ${result('waist',c.low)}${result('shoulder',c.high)}${result('close',c.same)}</main>
 <footer>${link('#fold-1',c.fold)}${link(home+'#fleet',c.more)}${link(sample(c),'PDF · A4')}<button data-print hidden>A4 / US Letter ⎙</button></footer></body></html>`
}
export const lessons=()=>Object.fromEntries(Object.keys(copy).map(lang=>[
 lang,{guide:'/'+route(lang)+'two-flights/',classPlan:'/'+route(lang)+'two-flights/#class',a4:sample({lang})}
]))
export function twoFlights(root) {
 const file = p=>join(root,p), read=p=>readFileSync(file(p),'utf8'), write=(p,t)=>writeFileSync(file(p),t)
 const model=JSON.parse(read('api/v1/models/tupolev-tu144.json'))
 cpSync(source,file(asset),{recursive:true})
 for(const [lang,t] of Object.entries(copy)){
  const c={...t,lang,model:model.name[lang]}
  const dir='/'+route(lang), page=dir+'two-flights/'
  const home=['es','ru'].includes(lang)?'/'+lang+'.html':dir
  const homeFile=home.endsWith('/')?home+'index.html':home
  mkdirSync(file(page),{recursive:true})
  write(page+'index.html',activity(c,model,home,dir))
  const edit=(path,fn)=>{
   let src=read(path)
   if(src.includes('data-first-flight'))return
   let result=fn(src).replace('</head>',sheet+'\n<meta name="application-name" content="Open Flight" data-first-flight></head>')
   assert.equal((result.match(/<h1\b/g)||[]).length,1,path)
   assert(result.includes('tf-'),path)
   write(path,result.replace(/^[ \t]+$/gm,""))
  }
  if(lang==='en')edit('/organizations/index.html',src=>src.replace(/<header class="product-hero product-hero-text">[\s\S]*?<\/ul>/,`<header class="product-hero product-hero-text"><div class="tf-class"><p class="eyebrow">For partners</p><h1>Bring a paper flight to families</h1><p class="lede">Start with <a href="/two-flights/">Two heights</a>. Then tell us who will fold, where they will fly and what you want to make.</p></div></header>
   <ul class="org-doors"><li><h2>Airlines</h2><p>A paper plane in your colours, with one short activity. Share the route, print run and where families will use it.</p><a href="/organizations/branded-kits/">See a sample kit →</a></li>
   <li><h2>Publishers</h2><p>Review sample pages and the rights sheet for The Shape of Flight. Tell us your territory and language.</p><a href="/contact/?topic=publishing">Request sample pages →</a></li>
   <li><h2>Print partners</h2><p>Test an activity pack at actual size. Tell us your paper sizes, stock and proofing options.</p><a href="/organizations/licensing/">Review licensing →</a></li>
   <li><h2>Schools</h2><p>Run the free lesson with one sheet per pair. Tell us the age group, room and time available if you need a longer workshop.</p><a href="/two-flights/#class">Try a classroom activity →</a></li></ul>
   <p><a href="/organizations/sponsors/">Fund a session</a> · <a href="/organizations/academies/">Run an academy</a> · <a href="/organizations/classroom-unit/">Classroom unit</a> · <a href="/evidence/">Pilot information</a></p>`).replace('The 14 models,','The 17 web models,'))
  edit(homeFile,src=>{
    const languages=src.match(/<nav class="available-in"[\s\S]*?<\/nav>/)?.[0]||''
    const hero=`<section class="tf-home" aria-labelledby="book-title"><div class="tf-intro"><div class="tf-num">${c.meta}</div>
    <h1 id="book-title">${c.a}<br><em>${c.b}</em></h1>
    <p class="tf-question">${c.question}</p><p class="tf-muted">${c.paper}</p>
    <div class="tf-actions">${link(page,c.fold,true)}${link(page+'#class',c.teacher)}</div>
    <div class="tf-aux"><a href="#fleet">${c.more}</a><a href="/app/#free" hreflang="en">${c.free}${lang==='en'?'':' (EN)'}</a></div>
    </div>${cover.replace('Delta Comet',c.model)}</section>`
    let s=src.replace(/<section class="hero stage-grid"[^>]*>[\s\S]*?<\/section>/,hero)
      .replace(/<section class="start wrap"[\s\S]*?<\/section>/,'<div id="start"></div>')
      .replace(/<div class="book-band-copy">[\s\S]*?<figure class="spreads">/,`<div class="book-band-copy"><h2 id="book-band-title">${src.match(/<h1 id="book-title">([\s\S]*?)<\/h1>/)[1]}</h2><p>${c.status}</p>${link(sample(c),c.sample+' · PDF',true)}${languages}</div><figure class="spreads">`)
      .replace(/<small>([ABFX]\d)<\/small>/g,(_,id)=>id[0]==='X'?'<small>'+c.trial+'</small>':'')
      .replace('id="fleet"','id="fleet"').replace('<section class="fleet wrap"', '<div id="flash"></div><section class="fleet wrap"')
      .replace(/(<a class="fleet-card" href="[^"]*)airplanes\/tupolev-tu144\/"/,'<a class="fleet-card" href="'+page+'"')
    if(lang==='en')s=s.replace(/<title>.*?<\/title>/,'<title>Fold a paper plane together · Open Flight</title>').replace('17 models, one sheet each','17 free flyers').replace('Each model has a printable pattern and illustrated steps. You can also learn to fold a paper balloon.','The 14 book designs plus three untested planes. Try a plain-paper plane or cut out a butterfly with an adult.')
    return s
  })
  edit(dir+'teachers/index.html',src=>src.replace(/<header class="product-hero product-hero-text">[\s\S]*?(?=<nav class="available-in"|<\/div><\/header>)/,`<header class="product-hero product-hero-text"><div class="tf-class"><p class="eyebrow">${c.teacher} · ${c.meta}</p><h1>${c.test}</h1><h2>${c.question}</h2><p class="lede">${c.plan}</p><div class="tf-actions">${link(page,c.show,true)}${link(sample(c),'PDF · A4')}</div>`).replace(/<title>[^<]+<\/title>/,`<title>${c.teacher} · ${c.test} · Open Flight</title>`))
  edit(dir+'flight-book/index.html',src=>src.replace(/<div class="actions"><a href="[^"]*topic=copy"[\s\S]*?<\/div>\s*<p class="hint">[\s\S]*?<\/p>/,`<p class="tf-muted">${c.status}</p><div class="tf-actions">${link(sample(c),c.sample+' · PDF',true)}${link(page,c.fold)}</div>`)
  .replace(/<section class="partner-band"[\s\S]*?<\/section>/,'').replace(/8–12/g,'5–12'))
  edit(dir+'airplanes/tupolev-tu144/index.html',src=>src.replace(/<h1>.*?<\/h1>/,`<h1>${c.model}</h1><p class="tf-muted">${c.question}</p><div class="tf-actions">${link(page,c.fold,true)}</div>`))
 }
}
