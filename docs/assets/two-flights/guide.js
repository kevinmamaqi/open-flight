// Hashes keep back/forward and shared links usable. No measurements or user data leave this page.
const steps = [...document.querySelectorAll('.tf-step, .tf-plan, .tf-result')]
const start = steps.find(s=>s.id==='fold-1')
const flights = ['launch','higher'].map(id=>document.getElementById(id))
function show(focus) {
 const [key,mode] = location.hash.slice(1).split('~')
 const current = steps.find(s=>s.id===key) || start
 const reverse = mode==='reverse'
 const order = reverse ? [...flights].reverse() : flights
 order.forEach((s,i)=>{
   s.querySelector('[data-pass]').textContent=String(i+1)
   s.querySelector('[data-land]').href='#'+(i ? 'compare' : order[1].id)+(reverse?'~reverse':'')
 })
 for(const a of document.querySelectorAll('.tf-choices a'))a.setAttribute('href',a.hash.split('~')[0]+(reverse?'~reverse':''))
 for(const a of document.querySelectorAll('[data-replay]'))a.href=reverse?'#launch':'#higher~reverse'
 for(const s of steps){s.hidden=s!==current;s.toggleAttribute('data-current',s===current)}
 if(focus)current.focus({preventScroll:true})
 scrollTo(0,0)
}
for (const b of document.querySelectorAll('[data-print]')){
 b.hidden=false
 b.addEventListener('click',()=>window.print())
}
window.addEventListener('hashchange',()=>show(true))
show(false)
