const get=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu=get('#menu'),nav=get('nav')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function highlight(){
let i=all('section').filter(s=>s.getBoundingClientRect().top<=125).length-1
if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)i=all("section").length-1
all('nav a').forEach((a,j)=>a.classList.toggle('active',j===Math.max(0,i)))
}
addEventListener('scroll',highlight,{passive:true})
addEventListener('resize',highlight)
let role='all'
const year=get('#year'),topic=get('#topic'),buttons=all('.filters button')
function render(){
 const cn=document.documentElement.lang==='zh'
 let count=0
 buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.role===role))
 all('.paper').forEach(p=>{
  const d=p.dataset
  p.hidden=!(d.roles.split(' ').includes(role)&&(!year.value||year.value===d.year)&&(!topic.value||topic.value===d.topic))
  if(!p.hidden)count++
 })
 all('.period').forEach(g=>g.hidden=!g.querySelector('.paper:not([hidden])'))
 get('#count').textContent=cn?count+' 篇':count+(count===1?' paper':' papers')
 get('#empty').hidden=count!==0
 highlight()
}
all('option[data-cn]').forEach(o=>o.dataset.en=o.textContent)
get('#lang').onclick=()=>{
 const lang=document.documentElement.lang=document.documentElement.lang==='en'?'zh':'en'
 all('option[data-cn]').forEach(o=>o.textContent=lang==='zh'?o.dataset.cn:o.dataset.en)
 render()
}
buttons.forEach(b=>b.onclick=()=>{role=b.dataset.role;render()})
year.onchange=topic.onchange=render
get('#reset').onclick=()=>{year.value=topic.value='';buttons[0].click()}
render()

const clips=all('#demos video')
clips.forEach(v=>v.addEventListener('play',()=>clips.forEach(x=>{if(x!==v)x.pause()})))
all('.topics button').forEach(b=>b.onclick=()=>{
 clips.forEach(v=>v.pause())
 all('.topics button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 all('.gallery figure').forEach(f=>f.hidden=f.dataset.group!==b.dataset.group)
 highlight()
})

const feature=get('#cleaning'), jumps=all('.chapters button')
jumps.forEach(b=>b.onclick=()=>{
 feature.currentTime=Number(b.dataset.start)
 feature.play().catch(()=>feature.focus())
 if(innerWidth<=650)feature.scrollIntoView({block:'center'})
})
feature.addEventListener('timeupdate',()=>{
 const active=jumps.filter(b=>Number(b.dataset.start)<=feature.currentTime).pop()
 jumps.forEach(b=>b.setAttribute('aria-current',b===active))
})
