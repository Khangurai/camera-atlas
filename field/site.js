import {premiere} from './premiere.js'
import {chapters,lesson} from './stories.js'
import {tools,calculator} from './tools.js'
import {labs,lab} from './lab.js'
import {gear,planner} from './production.js'

const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],reader=$('#reader')
const pages={technology:'Technology',filmmaking:'Filmmaking',lab:'Visual Lab',toolkit:'Toolkit',cinema:'Cinema'}
const slugs=['sony','canon','fujifilm'],brands=['Sony','Canon','Fujifilm']
const clean=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const basic=s=>String(s??'').toLowerCase().replace(/α|alpha\s*/g,'a').replace(/[^a-z0-9\u1000-\u109f]+/g,'')
const menu=$('#links'),modal=$('#search'),lookup=$('#lookup'),hits=$('#hits')
const narrow=matchMedia('(max-width:900px)')
function collapse(open=false){menu.classList.toggle('open',open);$('#mobile').setAttribute('aria-expanded',open)}
$('#mobile').onclick=()=>collapse(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#mobile'))collapse()})
narrow.onchange=()=>collapse()
all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
for(const d of [modal,$('#reel')])d.addEventListener('click',e=>{
  if(e.target!==d)return
  const r=d.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
})
const sticky=()=>$('#mast').classList.toggle('solid',scrollY>25)
window.addEventListener('scroll',sticky,{passive:true})
sticky()
let index=[],directory,loaded=false
function buildIndex(){
 index=brands.map((b,i)=>[b+' Atlas','Cameras & lenses','./'+slugs[i]+'/','ကင်မရာ မှန်ဘီလူး'])
 for(const [page,title] of Object.entries(pages)){
   index.push([title,'Section','#'+page])
   for(const [slug,label,,terms] of entries(page))index.push([label,title,`#${page}/${slug}`,terms||''])
 }
 if(directory)directory.forEach((group,j)=>group.forEach(([id,n,k,y])=>index.push([n,brands[j]+(k?' lens':' camera'),`./${slugs[j]}/?model=${encodeURIComponent(id)}`,y])))
}
function results(){
 const q=basic(lookup.value)
 const matches=q?index.map(([label,cat,link,keys])=>{
    const a=basic(label),brand=basic(cat.split(' ')[0]),b=brand+a
    const exactAlias=label.includes(' / ')&&label.split(' / ').some(part=>basic(part)===q||brand+basic(part)===q)
    const rank=a===q?8:b===q||exactAlias?7:a.startsWith(q)?6:b.startsWith(q)?5:a.includes(q)?4:basic(cat+label+keys).includes(q)||basic(label+cat).includes(q)?3:basic(keys).includes(q)?2:0
    return [rank,label,cat,link]
 }).filter(z=>z[0]).sort((a,b)=>b[0]-a[0]):index.filter(x=>['Cameras & lenses','Section'].includes(x[1])).map(x=>[0,...x])
 hits.innerHTML=matches.length?matches.slice(0,80).map(([,label,cat,link])=>`<a class="hit" href="${link}" ${link.startsWith('./')?'target="_blank" rel="noopener"':''}><span>${clean(label)}</span><small>${clean(cat)}</small></a>`).join('')+(matches.length>80?'<p>Showing 80 results. Add a model name or year to narrow the list.</p>':''):`<p>${loaded?'No matches. Try “FX3”, “open gate” or “palette”.':'Searching models…'}</p>`
}
$('#find').onclick=()=>{
 collapse();lookup.value='';buildIndex();results();modal.showModal();lookup.focus();modal.scrollTop=0
 if(!directory)fetch('./field/index.json').then(r=>r.json()).then(d=>{directory=d;buildIndex()}).catch(()=>{}).finally(()=>{loaded=true;results()})
}
lookup.oninput=results
lookup.onkeydown=e=>{if(e.key==='Enter')hits.querySelector('a')?.click()}
hits.onclick=e=>{if(e.target.closest('a'))modal.close()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')collapse()
 if((e.key==='/'||(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey)))&&!$('dialog[open]')&&!e.target.closest('textarea,select,input,[contenteditable]')){e.preventDefault();$('#find').click()}
})
function entries(page){
 if(page==='toolkit')return tools.map(({id,name,group,keys})=>[id,name,group,keys])
 if(page==='lab')return labs
 if(page==='filmmaking')return [['gear','Production gear','Production','kit commercial short film documentary camera lenses accessories microphone rig'],['plan','Shot list & call sheet','Production','shot planner checklist storyboard csv']].concat(chapters[page].map(c=>[c[0],c[1],c[2],c.slice(3).join(' ')]))
 return chapters[page].map(c=>[c[0],c[1],c[2],c.slice(3).join(' ')])
}
let teardown,previous='',filter=''
const initial=document.title
function panels(page,slug){
 const list=entries(page)
 const item=list.find(row=>row[0]===slug)||list[0]
 slug=item[0]
 const link=x=>`#${page}/${x[0]}`
 if(page!==previous){filter='';previous=page}
 let groups=new Map()
 for(const x of list){if(!groups.has(x[2]))groups.set(x[2],[]);groups.get(x[2]).push(x)}
 const long=list.length>10
 const sideScroll=$('.chapters')?.scrollTop||0
 const go=list[(list.indexOf(item)+1)%list.length]
 const actionTitle=page==='toolkit'?'Find a tool':'Filter topics'
 document.title=item[1]+' · Camera Atlas'
 reader.innerHTML=`<div class="subhead"><h1>${pages[page]}</h1><div class="head-actions"><button class="pill" id="share">Share link</button></div></div>
 <div class="workspace"><aside class="catalog"><button class="fold" aria-expanded="false">${long?'Browse '+(page==='toolkit'?'tools':'chapters'):'Browse '+pages[page]}<span>＋</span></button>
 <div class="catalog-inner">${long?`<input type="search" id="filter" aria-label="${actionTitle}" placeholder="${actionTitle}" value="${clean(filter)}">`:''}
 <nav class="chapters" aria-label="${pages[page]} chapters">${[...groups].map(([name,rows])=>`<section>${name?`<h3>${name}</h3>`:''}${rows.map(x=>`<a href="${link(x)}" ${x===item?'aria-current="page"':''}>${x[1]}</a>`).join('')}</section>`).join('')}<p id="zero" hidden>No matches</p></nav>
 </div></aside>
 <article><div id="content"></div><div class="continue"><a href="${link(go)}">Up next <strong>${go[1]}</strong></a><button id="top">Back to top</button></div></article></div>`
 const side=$('.chapters'),current=side.querySelector('[aria-current]')
 $('.fold').onclick=e=>{const open=$('.catalog').classList.toggle('expanded');e.currentTarget.setAttribute('aria-expanded',open);$('.fold span').textContent=open?'−':'＋';if(open)side.scrollTop=current.offsetTop-side.offsetTop-30}
 const inp=$('#filter')
 if(inp){
   function apply(){
     filter=inp.value
     const rows=all('.chapters a')
     rows.forEach((a,i)=>a.hidden=!basic(a.textContent+' '+list[i][2]+' '+(page==='toolkit'?list[i][3]:'')).includes(basic(filter)))
     all('.chapters section').forEach(s=>s.hidden=!s.querySelector('a:not([hidden])'))
     $('#zero').hidden=rows.some(a=>!a.hidden)
   }
   inp.oninput=apply;apply()
   if(current.hidden){inp.value='';apply()}
 }
 side.scrollTop=sideScroll
 if(current.offsetTop+current.offsetHeight-side.scrollTop>side.clientHeight||current.offsetTop<side.scrollTop)side.scrollTop=current.offsetTop-90
 $('#share').onclick=async e=>{
   const u=new URL(location.pathname,location.origin);u.hash=link(item)
   $('#content').querySelectorAll('[data-share]').forEach(el=>u.searchParams.set(el.dataset.share,el.value))
   const b=e.currentTarget
   try{await navigator.clipboard.writeText(u.href);b.textContent='Link copied';setTimeout(()=>b.textContent='Share link',1800)}
   catch{window.prompt('Copy link',u.href)}
 }
 $('#top').onclick=()=>scrollTo(0,0)
 const area=$('#content')
 if(page==='toolkit')teardown=calculator(area,slug)
 else if(page==='lab')teardown=lab(area,slug)
 else if(slug==='gear')gear(area)
 else if(slug==='plan')planner(area)
 else lesson(area,page,slug)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)window.Motion?.animate(area,{opacity:[.3,1],transform:['translateY(9px)','translateY(0px)']},{duration:.28})
}
let before=''
function route(){
 if(teardown)teardown()
 teardown=null;collapse()
 let [page,slug]=location.hash.slice(1).split('/')
 if(!Object.hasOwn(pages,page)&&page!=='atlas')page='home'
 const isHome=['home','atlas'].includes(page)
 document.body.classList.toggle('on-set',isHome);$('#home').hidden=!isHome;reader.hidden=isHome
 all('#links a').forEach(a=>{if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 if(isHome){
   reader.replaceChildren();document.title=initial
   if(page==='atlas')$('#atlas').scrollIntoView({behavior:before==='home'&&!reducedMotion()?'smooth':'instant'})
   else scrollTo(0,0)
 }else{panels(page,slug);scrollTo(0,0);reader.focus({preventScroll:true})}
 sticky();before=page
}
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
 if(location.search||location.hash===a.hash||['#atlas','#home'].includes(a.hash)){
   e.preventDefault()
   if(location.search||location.hash!==a.hash)history.pushState(null,'',location.pathname+a.hash)
   route()
 }
})
history.scrollRestoration='manual'
window.addEventListener('hashchange',route)
route()
premiere()
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./offline.js').catch(()=>{})

