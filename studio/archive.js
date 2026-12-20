/* Studio is a view over the existing, per-brand catalogue. No other brand
   datasets or third-party frames are fetched during browsing. */
(() => {
 'use strict';
 const env=window.AtlasStudio, ai=window.AtlasFinder;
 if(!env || !ai) return;
 const slug=env.page, sony=slug==='sony', fuji=slug==='fujifilm';
 const brand=sony?'Sony':fuji?'Fujifilm':'Canon';
 const featureId=sony?'c0':fuji?'x-t6':'r8ii';
 const hero=document.querySelector('img[data-cutout]');
 const originalAlt=hero.alt;
 const viewer={
  "canon": {
    "brand": "canon",
    "id": "cd470005397c48ec8b68bb8a4609ecd1",
    "name": "Canon EOS RP",
    "author": "FaHaD_RaTuL",
    "source": "https://sketchfab.com/3d-models/canon-eos-rp-mirrorless-camera-3d-model-cd470005397c48ec8b68bb8a4609ecd1"
  },
  "sony": {
    "brand": "sony",
    "id": "257d4f000e664da880d70d3bcdce1c8c",
    "name": "Sony A7",
    "author": "john6ooth",
    "source": "https://sketchfab.com/3d-models/sony-a7-257d4f000e664da880d70d3bcdce1c8c"
  },
  "fuji": {
    "brand": "fuji",
    "id": "3137e2c26cab47538f7c3e75aa80af49",
    "name": "Fujifilm X-T3 with 18-55mm Lens",
    "author": "thelogicmatrix",
    "source": "https://sketchfab.com/3d-models/fujifilm-x-t3-with-18-55mm-lens-3137e2c26cab47538f7c3e75aa80af49"
  }
}[fuji?'fuji':slug];
 const viewerName=sony?'A7':fuji?'X-T3':'EOS RP';
 const compact=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/alpha\s*|α/g,'a')
    .replace(/[\u1040-\u1049]/g,c=>c.charCodeAt(0)-4160).replace(/[^a-z0-9\u1000-\u109f]/g,'');
 const html=v=>String(v??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
 const uniq=a=>Array.from(new Set(a.filter(Boolean)));
 const linksOut=(url,name)=>/^https:\/\//i.test(url)?`<a target="_blank" rel="noopener noreferrer" href="${html(url)}">${html(name)} ↗</a>`:'';
 const yearsOf=s=>{
   const a=Array.from(s.matchAll(/((?:19|20)\d{2})(s?)/g),m=>[+m[1],+m[1]+(m[2]?9:0)]);
   if(!a.length)return [];
   if(s.includes('/'))return a.map(x=>x[0]);
   const start=a[0][0],end=Math.min(a.at(-1)[1],2026);
   return Array.from({length:Math.max(1,end-start+1)},(_,i)=>start+i);
 };
 const cameraUses={
   'α1':['Product','Sports','Wildlife','Video'], 'α7':['Portrait','Events','Video'],
   'α7C':['Travel','Street'],'α7S':['Video'],'α6000':['Travel','Portrait'],
   'ZV-E':['Vlog','Video'],'ZV-1':['Vlog','Video'],'RX1':['Street','Travel'],
   'FX':['Video'],'High-end cinema':['Video'],'FR7':['Video'],'Handycam':['Video','Events'],
   'Professional broadcast':['Video','Events'],'DSC':['Travel'],'RX0':['Video','Sports']
 };
 function sonyTags(lens,raw,series,desc,purpose){
   if(lens&&series==='Accessory')return ['Accessory'];
   const base=lens?[]:(cameraUses[series.split(' · ')[0]]||[]);
   const record=ai.keywords(desc+' '+(purpose||'')+' '+series);
   if(!lens&&series.includes('cinema'))return ['Video'];
   const tags=uniq([...base,...record]);
   return tags.length?tags:['Archive'];
 }
 function adapt(raw,kind,rank) {
   const lens=kind==='l';
   const id=sony?keyOf(raw):raw.id;
   const name=sony?raw.name:raw.n;
   const year=String(sony?yearOf(raw):raw.y||'Undated');
   const years=yearsOf(year);
   const family=sony?(lens?raw.mount:raw.family):raw.g;
   const series=sony?(lens?raw.range:raw.group):raw.s;
   const sensor=sony?raw.sensor:raw.f;
   const mount=sony?raw.mount:raw.m;
   const type=sony?(lens?raw.type:raw.system):raw.ty;
   const desc=sony?raw.description:raw.d;
   const purpose=sony?(lens?useNotes.range[series]:raw.why):fuji?seriesUse[series]:lens?lensCases[series]:'';
   const familyNote=sony?(lens?useNotes.mount[family]:''):fuji?familyUse[family]:lens?lensFamilies[family]:'';
   const tags=sony?sonyTags(lens,raw,series,desc,purpose):uniq([...raw.u,...(raw.u.includes('Cinema')?['Video']:[])]);
   const specs=sony?Object.fromEntries(compareRows(kind).map(([key,fn])=>[key,fn(raw)])):info(raw);
   const primary=sony?(lens?raw.tier:raw.mp):(lens?raw.ap:raw.p);
   const short=uniq([lens?mount:sensor,primary,lens?type:mount]).join(' · ');
   const altNames=raw.a||[];
   const photo=sony?PHOTO_MAP[id]:null;
   const image=sony?photo?.local:'./photos/'+id+'.webp';
   const credit=photo?.name && compact(photo.name)!==compact(name)?photo.name:'';
   const aliases=uniq([name,name.replace(/^EOS /i,''),name.replace(/mark\s*/i,''),name.replace(/mark\s*/i,'mk'),...altNames].map(compact));
   const words=[brand,name,name.replace(/mark\s*/i,''),name.replace(/mark\s*/i,'mk'),...altNames,year,...years,family,series,sensor,mount,type,
     ...tags,desc,purpose,raw.key,...Object.values(specs)].filter(Boolean).map(compact).join(' ');
   return {id,name,year,years,date:years[0],family,series,sensor,mount,type,desc,purpose,familyNote,tags,specs,
    primary,short,altNames,image,credit,aliases,words,kind,rank,raw};
 }
 const db={c:(sony?models:catalog.c).map((x,i)=>adapt(x,'c',i)),
           l:(sony?LENS_DATA:catalog.l).map((x,i)=>adapt(x,'l',i))};
 const storage=k=>'studio-'+slug+'-'+k;
 const byId=new Map([...db.c,...db.l].map(x=>[x.id,x]));
 const loadSet=(key,kind)=>{
   try{
    const ids=JSON.parse(env.read(storage(key))||'[]');
    return new Set(ids.filter(id=>byId.has(id)&&(!kind||byId.get(id).kind===kind)).slice(0,kind?3:Infinity));
   }catch{return new Set()}
 };
 const savedIds=loadSet('saved');
 const compareIds={c:loadSet('compare-c','c'),l:loadSet('compare-l','l')};
 const fresh=()=>({q:'',family:'',series:'',year:'',mount:'',sensor:'',type:'',tag:'',saved:false,layout:'Gallery',order:'featured',limit:24});
 const state={c:fresh(),l:fresh()};
 let kind='c', s=state.c, results=[],difference=false,toastTimer;
 const names={c:'Cameras',l:'Lenses'};
 const formatName=k=>names[k].toLowerCase();
 const node=document.createElement('atlas-studio');
 node.dataset.brand=slug;
 node.hidden=true;
 const root=node.attachShadow({mode:'open'});
 const el=q=>root.querySelector(q);
 const els=q=>Array.from(root.querySelectorAll(q));
 const shapes={
  lens:'M6 4h12v16H6z M6 8h12M6 16h12M9 11v2M12 11v2M15 11v2',
  saved:'M6 3.5h12a1 1 0 0 1 1 1v16L12 16l-7 4.5v-16a1 1 0 0 1 1-1z',
  compare:'M3 5h7v14H3z M14 5h7v14h-7z',
  search:'M17.3 10a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 0 1 14.6 0ZM15.4 15.4l5.6 5.6',
  star:'M10 3c.8 5.8 2.4 7.8 8 9-5.6 1.2-7.2 3.2-8 9-.8-5.8-2.4-7.8-8-9 5.6-1.2 7.2-3.2 8-9ZM19 2v5m-2.5-2.5h5',
  cube:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  Gallery:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  Timeline:'M6 3v18 M11 5h10M11 12h7M11 19h10M4 5h4M4 12h4M4 19h4',
  Tree:'M9 3h6v5H9z M3 16h6v5H3z M15 16h6v5h-6z M12 8v4M6 16v-4h12v4',
  Table:'M3 4h18v16H3z M3 9h18M3 14h18M10 9v11',
  close:'M5 5l14 14M19 5 5 19',up:'M6 14l6-6 6 6',down:'M6 10l6 6 6-6',
  plus:'M5 12h14M12 5v14',check:'m4 12 5 5L20 6',
  right:'M4 12h16m-7-7 7 7-7 7',download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  sliders:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z'
 };
 const svg=(id,w=17)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${shapes[id]}"/></svg>`;
 const btn=(action,content,cls='',val='',attrs='')=>`<button type="button" data-act="${action}" data-val="${html(val)}" class="${cls}" ${attrs}>${content}</button>`;
 const opt=(val,text,selected)=>`<option value="${html(val)}" ${selected===val?'selected':''}>${html(text)}</option>`;
 const opts=(arr,value)=>arr.map(x=>opt(x,x,value)).join('');
 const style=document.createElement('link');
 style.rel='stylesheet';
 style.href=new URL('archive.css?v=beyond',document.currentScript.src).href;


 root.innerHTML=`<header><div class="wrap bar">
   <a class="brand" href="../" aria-label="Camera Atlas home"><img width="30" height="30" src="../media/aperture.svg" alt="">Camera Atlas</a>
   <nav aria-label="${brand} collection">
    ${btn('kind','Cameras','','c')+btn('kind','Lenses','','l')+btn('history','History')+btn('tools','Tools'+svg('down',14))}
   </nav>
   <div class="actions">${btn('saved',svg('saved',19)+'<span>Saved</span>','quiet','','aria-label="Saved models"')}
   ${btn('compare',svg('compare')+'Compare <b id="qty">0</b>','outline')}
   </div>
 </div></header>
 <main><section class="cover">
  <div class="wrap hero">
   <div class="copy">
    <div class="eyebrow" id="period"></div>
    <h1>${brand} <em id="title"></em></h1>
    <p lang="my" id="intro"></p>
    <div class="search">
      <label>${svg('search',20)}<input type="search" id="search" autocomplete="off"><kbd>/</kbd></label>
      ${btn('finder',svg('star',19)+'<span>AI Finder</span>','accent')}
    </div>
    <div class="set-links"><a href="../?brand=${slug}&amp;shoot=0#filmmaking/gear">Commercial kit</a><a href="../?brand=${slug}&amp;shoot=1#filmmaking/gear">Short film kit</a><a href="../#lab/rig">3D rig</a><a href="../#toolkit">Toolkit</a></div>
   </div>
   <div class="visual">
     <div class="halo"></div><div class="ticks"></div>
     <div class="product" id="hero-art"></div>
     <div class="legend">${btn('detail',html(originalAlt)+' '+svg('right',14),'hero-model',featureId)}
       ${btn('model',svg('cube',16)+'3D · '+viewerName,'viewer')}</div>
   </div>
  </div></section>
  <section class="wrap library" aria-label="Browse the collection">
   <div class="line">
     <div class="heading"><h2 id="collection"></h2><span id="count" role="status"></span></div>
     <div class="layouts" role="group" aria-label="Layout">${['Gallery','Timeline','Tree','Table'].map(x=>btn('layout',svg(x,16)+x,'',x)).join('')}</div>
   </div>
   <div class="filterline" id="filters"></div>
   <div id="filter-info"></div>
   <div id="list"></div><div id="more"></div>
  </section>
 </main>
 <footer class="wrap"><b>${brand} Atlas</b><a href="https://beacons.ai/therayxperience" target="_blank" rel="noopener noreferrer" aria-label="Design by rayXperience">rayXperience</a>${btn('mount','Mount guide')+btn('sources','Sources &amp; coverage')+btn('export',svg('download',15)+'CSV')+btn('top','Top '+svg('up',15))}</footer>
 <dialog aria-labelledby="dialog-title"><div class="dialog-head"><h2 id="dialog-title"></h2>
 ${btn('close',svg('close',20),'icon','','aria-label="Close" autofocus')}</div>
 <section id="panel"></section><div role="status" id="notice"></div></dialog>
 <div role="status" id="toast"></div>`;
 const modal=el('dialog'), panel=el('#panel'), field=el('#search');
 const activeIds=()=>compareIds[kind];
 const savedCount=()=>db[kind].filter(x=>savedIds.has(x.id)).length;
 const selected=(element,bool)=>element.setAttribute('aria-pressed',String(bool));
 const updateActions=()=>{
   el('#qty').textContent=activeIds().size;
   selected(el('[data-act=saved]'),s.saved);
   el('[data-act=saved] span').textContent='Saved'+(savedCount()?' '+savedCount():'');
   els('[data-act=save]').forEach(b=>{
     const on=savedIds.has(b.dataset.val);selected(b,on);
     b.title=on?'Remove bookmark':'Save model';
     b.setAttribute('aria-label',b.title+' · '+byId.get(b.dataset.val).name);
     if(b.firstElementChild?.nextElementSibling)b.lastElementChild.textContent=on?'Saved':'Save';
   });
   els('[data-act=pick]').forEach(b=>{
     const on=activeIds().has(b.dataset.val);selected(b,on);
     b.innerHTML=svg(on?'check':'plus',15)+(on?'Added':'Compare');
   });
 };
 function notify(msg){
   clearTimeout(toastTimer);
   const dest=modal.open?el('#notice'):el('#toast');
   dest.textContent=msg;
   toastTimer=setTimeout(()=>{dest.textContent=''},2500);
 }
 function resetLimit(){s.limit=s.layout==='Gallery'?24:48}
 // Interactive optical illustration. Calculate a nine-blade iris at each full stop.
 const stops=[1.4,2,2.8,4,5.6,8,11,16];
 let stopIndex=2;
 function drawIris(){
   const f=stops[stopIndex], r=50*stops[0]/f;
   const step=2*Math.PI/9;
   const point=(radius,a)=>[100+radius*Math.cos(a),100+radius*Math.sin(a)].map(n=>n.toFixed(3)).join(' ');
   const leaf=`M ${point(r,0)} L ${point(r,step)} Q ${point(46,step+.4)} ${point(70,step+1.01)} A 70 70 0 0 0 ${point(70,1.01)} Q ${point(46,.4)} ${point(r,0)}Z`;
   el('#iris-blades').innerHTML=Array.from({length:9},(_,i)=>`<path d="${leaf}" transform="rotate(${i*40+stopIndex*3} 100 100)" fill="url(#blade)" stroke="#05070a" stroke-width=".6"/>`).join('');
   el('#stop-label').textContent='ƒ/'+f;
   el('#stop').setAttribute('aria-valuetext','f/'+f+' · 1/'+(2**stopIndex)+' of maximum light');
   el('#light-value').textContent=stopIndex?'1/'+(2**stopIndex):'1×';
 }
 function optics(){
   const rings=Array.from({length:10},(_,i)=>`<circle cx="100" cy="100" r="${62+i*1.6}" stroke="${i%2?'#383a3f':'#080a0b'}" fill="none" stroke-width="1.4"/>`).join('');
   const layers=Array.from({length:13},(_,i)=>`<i style="transform:translateZ(-${i*2+1}px)"></i>`).join('');
   return `<div class="optics" role="img" aria-label="Interactive nine-blade aperture illustration">
     ${layers}
     <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
       <defs>
        <linearGradient id="edge" x2=".95" y2=".35"><stop stop-color="#b5b5b7"/><stop offset=".22" stop-color="#161719"/><stop offset=".54" stop-color="#666769"/><stop offset=".74" stop-color="#0a0a0c"/><stop offset="1" stop-color="#929497"/></linearGradient>
        <linearGradient id="blade" x2=".6" y2=".8"><stop stop-color="#676b72"/><stop offset=".6" stop-color="#292c33"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient>
        <radialGradient id="face" fx=".27" fy=".12"><stop stop-color="#43484d"/><stop offset=".72" stop-color="#16171b"/><stop offset="1" stop-color="#07080b"/></radialGradient>
        <radialGradient id="glass"><stop stop-color="#080c11"/><stop offset=".56" stop-color="#060c10"/><stop offset=".85" stop-color="#426259"/><stop offset="1" stop-color="#0d141a"/></radialGradient>
        <linearGradient id="coat" x2=".8" y2="1"><stop stop-color="currentColor" stop-opacity=".8"/><stop offset=".42" stop-color="currentColor" stop-opacity=".02"/><stop offset=".72" stop-color="#354a75" stop-opacity=".05"/><stop offset="1" stop-color="#8c6050" stop-opacity=".5"/></linearGradient>
        <clipPath id="pupil"><circle cx="100" cy="100" r="56"/></clipPath>
        <path id="arc" d="M 15 100 A 85 85 0 0 1 185 100"/><path id="lower" d="M 11 100 A 89 89 0 0 0 189 100"/>
       </defs>
       <circle cx="100" cy="100" r="98" fill="url(#face)" stroke="url(#edge)" stroke-width="2"/>
       <circle cx="100" cy="100" r="94.5" fill="none" stroke="#090b0e" stroke-width="2"/>
       <circle cx="100" cy="100" r="79" fill="#0b0d11" stroke="url(#edge)"/>
       ${rings}
       <g fill="#e9edeb" text-anchor="middle" font-family="Studio,sans-serif" font-weight="700" font-size="6" letter-spacing="1.5">
        <text><textPath href="#arc" startOffset="50%">CAMERA ATLAS</textPath></text>
        <text><textPath href="#lower" startOffset="50%">APERTURE  •  1.4 — 16</textPath></text>
       </g>
       <circle cx="13" cy="100" r="1.8" fill="currentColor"/><circle cx="187" cy="100" r="1.8" fill="currentColor"/>
       <circle cx="100" cy="100" r="59" fill="url(#glass)" stroke="url(#edge)"/>
       <g id="iris-blades" clip-path="url(#pupil)"></g>
       <circle cx="100" cy="100" r="56" fill="url(#coat)" stroke="#05080b" stroke-width="1.8"/>
       <ellipse cx="79" cy="65" rx="21" ry="5" fill="#dbedf3" opacity=".15" transform="rotate(-27 79 65)"/>
       <path d="M135 70Q164 112 117 144Q156 108 135 70" fill="currentColor" opacity=".28"/>
     </svg>
    </div>`;
 }
 function setVisual(){
    const lens=kind==='l';
    el('.visual').classList.toggle('lens-mode',lens);
    if(!el('#aperture')){
      el('#hero-art').insertAdjacentHTML('beforeend',optics());
      el('.visual').insertAdjacentHTML('beforeend',`<div id="aperture">
       <label for="stop">Aperture <b id="stop-label"></b></label>
       <input type="range" min="0" max="7" value="${stopIndex}" step="1" id="stop">
       <span>Light <b id="light-value"></b></span></div>`);
    }
    if(lens)drawIris();
 }
 function setHeading(){
   setVisual();
   const dates=db[kind].flatMap(x=>x.years);
   el('#period').innerHTML=`<i></i> ${Math.min(...dates)} — ${Math.max(...dates)}<span></span>${db[kind].length} records`;
   el('#title').textContent=formatName(kind);
   el('#intro').textContent=kind==='c'?'ကင်မရာတစ်လုံးချင်းစီရဲ့ ထွက်ရှိနှစ်၊ မျိုးဆက်နဲ့ အသုံးပြုပုံကို ကြည့်ပါ။':'မှန်ဘီလူးတွေကို ထွက်ရှိနှစ်၊ Mount နဲ့ ရိုက်ကူးချင်တဲ့ ပုံစံအလိုက် ရှာပါ။';
   field.placeholder=kind==='c'?`Search ${brand} · ${sony?'α7 IV, FX3':fuji?'X-T5, X100':'R5, 800D'}, 2024`:
      `Search ${brand} · ${sony?'FE, 24-70':fuji?'XF, 35mm':'RF, 50mm'}, macro`;
   if(matchMedia('(max-width:690px)').matches)field.placeholder=kind==='c'?'Model or year':'Lens or year';
   field.setAttribute('aria-label','Search '+brand+' '+formatName(kind));
   els('[data-act=kind]').forEach(b=>selected(b,b.dataset.val===kind));
   field.value=s.q;
 }
 const select=(key,label,arr)=>`<select data-filter="${key}" aria-label="${label}" class="${s[key]?'active':''}">${opt('',label,s[key])+opts(arr,s[key])}</select>`;
 function renderFilters(){
    const all=db[kind];
    const values=key=>uniq(all.map(x=>x[key]));
    const years=uniq(all.flatMap(x=>x.years.map(String))).sort().reverse();
    if(all.some(x=>!x.date)) years.push('Undated');
    const time=s.layout==='Timeline';
    const sorts=time?{new:'Newest first',old:'Oldest first'}:{featured:'Featured',new:'Newest first',old:'Oldest first',az:'Name A–Z'};
    el('#filters').innerHTML=select('family','All families',values('family'))+
      (s.family?select('series','All series',uniq(all.filter(x=>x.family===s.family).map(x=>x.series))):'')+
      select('year','All years',years)+select('mount','Mount',values('mount'))+
      (kind==='c'?select('sensor','Sensor',values('sensor')):select('type','Type',values('type')))+
      select('tag','Use',uniq(all.flatMap(x=>x.tags)).sort())+
      `<select class="sort" data-filter="order" aria-label="Order">${Object.entries(sorts).map(([k,v])=>opt(k,v,s.order)).join('')}</select>`;
 }
 function matches(x,query,byName) {
   if(s.saved&&!savedIds.has(x.id))return false;
   if(s.year && !(s.year==='Undated'?!x.date:x.years.includes(+s.year)))return false;
   if(s.tag&&!x.tags.includes(s.tag))return false;
   if(['family','series','sensor','type','mount'].some(k=>s[k]&&x[k]!==s[k]))return false;
   if(byName)return x.aliases.some(n=>n.includes(query));
   if(/^(19|20)\d{2}$/.test(query))return x.years.includes(+query);
   return !query || x.words.includes(query) || s.q.trim().split(/\s+/).every(word=>x.words.includes(compact(word)));
 }
 const compareNames=(a,b)=>a.name.localeCompare(b.name,'en',{numeric:true});
 function sortRows(a,b){
   if(s.order==='az')return compareNames(a,b);
   if(s.order==='old')return (a.date||Infinity)-(b.date||Infinity)||a.rank-b.rank;
   if(s.order==='new')return (b.date||0)-(a.date||0)||a.rank-b.rank;
   if(s.q){
    const priority=item=>compact(item.name)===compact(s.q)?0:compact(item.name).includes(compact(s.q))?1:2;
    return priority(a)-priority(b)||a.rank-b.rank;
   }
   return a.rank-b.rank;
 }
 const photo=x=>`<span class="shot">${x.image?`<img src="${html(x.image)}" loading="lazy" decoding="async" alt="${html(x.credit||x.name)}">`:'<span>Image unavailable</span>'}${x.credit?`<small title="${html(x.credit)}">Series photo</small>`:''}</span>`;
 const saveBtn=(x,withText=false)=>btn('save',svg('saved',17)+(withText?'<span>Save</span>':''),withText?'outline':'icon',x.id,'aria-label="Save model"');
 const pickBtn=x=>btn('pick',svg('plus',15)+'Compare','pick',x.id,'aria-label="Compare '+html(x.name)+'"');
 const description=x=>`<span class="desc" lang="my">${html(x.desc)}</span>`;
 const date=x=>`<span class="date">${html(x.year)}</span>`;
 function tile(x){
   return `<article class="tile">
     ${btn('detail',photo(x)+`<span class="caption">${date(x)}<strong>${html(x.name)}</strong>${description(x)}</span>`,'tile-body',x.id)}
     <div class="tile-foot"><span>${html(uniq([x.kind==='l'?x.mount:x.sensor,x.primary]).join(' · '))}</span>${pickBtn(x)}</div>
     ${saveBtn(x)}</article>`;
 }
 const row=x=>`<div class="row">
   ${btn('detail',photo(x)+`<span>${date(x)}<strong>${html(x.name)}</strong>${description(x)}</span>`,'entry',x.id)}
   <div class="row-actions">${saveBtn(x)+pickBtn(x)}</div></div>`;
 function table(a){
    const heads=kind==='c'?['Sensor','Resolution','Video']:['Type','Focal length','Aperture'];
    return `<div class="scroll"><table><thead><tr><th>Year</th><th>Model</th><th>Mount</th>${heads.map(k=>'<th>'+k+'</th>').join('')}<th></th></tr></thead><tbody>${a.map(x=>{
     const data=kind==='c'?[x.sensor,x.primary,x.raw.v||x.raw.video]:
      [x.type,x.specs['Focal length'],x.raw.ap||x.specs['Max aperture']];
     return `<tr><td>${date(x)}</td><td>${btn('detail',photo(x)+'<b>'+html(x.name)+'</b>','entry',x.id)}</td>${[x.mount,...data].map(t=>`<td>${html(t||'—')}</td>`).join('')}<td><div class="row-actions">${saveBtn(x)+pickBtn(x)}</div></td></tr>`;
    }).join('')}</tbody></table></div>`;
 }

 function grouped(arr,key){
   const groups=new Map();
   for(const x of arr){
     const group=key(x);
     if(!groups.has(group))groups.set(group,[]);
     groups.get(group).push(x);
   }
   return [...groups];
 }
 function timeline(arr){
   return grouped(arr,x=>x.date?String(x.date):'Undated').map(([year,batch])=>
     `<section class="timeline"><h3>${year}</h3><div class="strip">${batch.map(row).join('')}</div></section>`).join('');
 }
 let branches=[];
 function tree(arr){
   branches=[];
   return grouped(arr,x=>x.family).map(([family,rows],i)=>{
     const familyNote=rows[0].familyNote;
     return `<details class="family" ${i===0?'open':''}><summary>${svg('down')}<span><strong>${html(family)}</strong>${familyNote?`<small lang="my">${html(familyNote)}</small>`:''}</span><b>${rows.length}</b></summary>
       ${grouped(rows,x=>x.series).map(([title,list],j)=>{
          const ix=branches.push(list)-1;
          const use=list[0].purpose||uniq(list.flatMap(x=>x.tags)).slice(0,6).join(' · ');
          return `<details class="branch" data-branch="${ix}" ${i+j===0?'open':''}><summary>${svg('down',16)}<span>${html(title)}<small lang="my">${html(use)}</small></span><b>${list.length}</b></summary><div class="leaves"></div></details>`;
       }).join('')}</details>`;
   }).join('');
 }
 function reveal(branch){
    if(!branch?.open || branch.lastElementChild.childElementCount)return;
    branch.lastElementChild.innerHTML=branches[+branch.dataset.branch].map(row).join('');
    updateActions();
 }
 function render(filters=false){
   if(filters) renderFilters();
   const query=compact(s.q).replace(new RegExp('^'+slug),'');
   const byName=query&&/[a-z]/.test(query)&&/\d/.test(query)&&db[kind].some(x=>x.aliases.some(n=>n.includes(query)));
   results=db[kind].filter(x=>matches(x,query,byName)).sort(sortRows);
   const clips=results.slice(0,s.limit);
   const view=s.layout;
   el('#collection').textContent=(s.saved?'Saved':s.family||'All')+' '+formatName(kind);
   el('#count').textContent=results.length+' / '+db[kind].length;
   els('[data-act=layout]').forEach(b=>selected(b,b.dataset.val===view));
   const filtering=s.q||s.family||s.tag||s.year||s.mount||s.sensor||s.type||s.saved;
   el('#filter-info').innerHTML=filtering?btn('reset',svg('close',13)+'Clear filters','reset'):'';
   if(sony && kind==='c' && view==='Timeline')el('#filter-info').insertAdjacentHTML('beforeend','<p class="timeline-note" lang="my">နှစ်အပိုင်းအခြားပါတဲ့ မော်ဒယ်အုပ်စုတွေကို ပထမနှစ်အောက်မှာ စုထားပါတယ်။</p>');
   let output='';
   if(!results.length){
     const blank=s.saved&&!savedCount();
     output=`<div class="empty"><h3>${blank?'No bookmarks yet':'No matches'}</h3><p lang="my">${blank?'သိမ်းထားချင်တဲ့ မော်ဒယ်မှာ Bookmark ကို နှိပ်ပါ။':'ရှာဖွေတဲ့ စာလုံးကို ပြင်ကြည့်ပါ။ ဒါမှမဟုတ် ရွေးထားတဲ့ စစ်ထုတ်မှုတွေကို ဖယ်ကြည့်ပါ။'}</p>${btn('reset','Show all '+formatName(kind),'outline')}</div>`;
   }else if(view==='Gallery')output=`<div class="grid">${clips.map(tile).join('')}</div>`;
   else if(view==='Tree')output=tree(results);
   else if(view==='Timeline')output=timeline(clips);
   else output=table(clips);
   el('#list').innerHTML=output;
   if(view==='Tree')reveal(el('.branch'));
   el('#more').innerHTML=view!=='Tree'&&clips.length<results.length?btn('more',`Show more · ${clips.length} / ${results.length} ${svg('down')}`,'outline'):'';
   updateActions();
 }
 function show(title,content,cls=''){
   modal.className=cls;
   el('#dialog-title').textContent=title;
   el('#notice').textContent='';
   panel.innerHTML=content;
   if(!modal.open)modal.showModal();
   document.body.classList.add('locked');
   modal.scrollTop=0;
   el('[data-act=close]').focus({preventScroll:true});
   updateActions();
 }
 function detailView(x){
   const related=db[kind].filter(r=>r.series===x.series&&x.family===r.family&&r.date).sort((a,b)=>a.date-b.date);
   const older=related.filter(r=>r.date<x.date).pop();
   const newer=related.find(r=>r.date>x.date);
   const relative=(r,name)=>!r?'':btn('detail',`<small>${name} · ${html(r.year)}</small>${html(r.name)}`,'relative',r.id);
   const refs=sony?((links[x.raw.src]?linksOut(links[x.raw.src][1],links[x.raw.src][0]):'')+linksOut(PHOTO_MAP[x.id]?.page,'Image source')):
     linksOut(x.raw.url,brand+' reference')+linksOut(x.raw.pdf,'Specifications PDF');
   const entry=`<div class="focus">${photo(x)}
     <div>${date(x)}<p class="tiny">${html(x.family)} &nbsp; / &nbsp; ${html(x.series)}</p>
     <h3>${html(x.name)}</h3>${x.altNames.length?'<p>'+html(x.altNames.join(' · '))+'</p>':''}
     <p lang="my">${html(x.desc)}</p>${x.credit?`<p class="tiny">Representative photo · ${html(x.credit)}</p>`:''}</div></div>
    <div class="tools">${saveBtn(x,true)+pickBtn(x)+btn('mount','Mount guide','outline',x.id)+btn('lineage','Series timeline '+svg('right'),'outline',x.id)}</div>
    ${x.purpose?`<p class="usage" lang="my">${html(x.purpose)}</p>`:''}
    <div class="relatives">${relative(older,'Earlier in series')+relative(newer,'Later in series')}</div>
    <dl>${Object.entries(x.specs).filter(([k,v])=>v&&k!=='Use'&&v!==x.purpose).map(([k,v])=>`<div><dt>${html(k)}</dt><dd>${html(v)}</dd></div>`).join('')}</dl>
    ${kind==='c'?'<p class="tiny" lang="my">ဗီဒီယိုရိုက်ရာမှာ frame rate၊ crop နဲ့ codec တွေက ရွေးထားတဲ့ recording mode အလိုက် ကွာနိုင်ပါတယ်။</p>':''}
    <div class="links"><a href="../?brand=${slug}#filmmaking/gear">${brand} production kits</a><a href="../#lab/gate">Framing lab</a><a href="../#technology">Technology</a></div>
    <div class="links">${refs}${btn('sources','Sources &amp; coverage')}</div>`;
   show(brand+(kind==='c'?' camera':' lens'),entry,'details');
 }
 function compareView(){
    const chosen=[...activeIds()].map(id=>byId.get(id));
    const keys=uniq(chosen.flatMap(x=>Object.keys(x.specs))).filter(k=>!['Year','Introduced','Use'].includes(k));
    const rows=[['Introduced',x=>x.year],['Description',x=>x.desc],...keys.map(k=>[k,x=>x.specs[k]])];
    const compare=chosen.length?`<div class="scroll"><table class="compare"><thead><tr><th>${brand}</th>
      ${chosen.map(x=>`<th>${photo(x)}<strong>${html(x.name)}</strong>${btn('remove','Remove','remove',x.id)}</th>`).join('')}</tr></thead><tbody>${rows.map(([key,fn])=>{
        const values=chosen.map(x=>String(fn(x)||'—'));
        if(difference&&chosen.length>1&&new Set(values).size<2)return '';
        return `<tr><th>${html(key)}</th>${values.map(v=>`<td>${html(v)}</td>`).join('')}</tr>`;
      }).join('')}</tbody></table></div>`:'<p lang="my">နှိုင်းယှဉ်ချင်တဲ့ မော်ဒယ် ၂ ခု သို့မဟုတ် ၃ ခုကို ရွေးပါ။</p>';
    const dropdown=chosen.length>=3?'':`<select id="compare-add" aria-label="Add to comparison">${opt('','+ Add '+(kind==='c'?'a camera':'a lens'),'')+db[kind].filter(x=>!activeIds().has(x.id)).sort(compareNames).map(x=>opt(x.id,x.name+' · '+x.year)).join('')}</select>`;
    show('Compare '+formatName(kind)+' · '+chosen.length+'/3',`<div class="tools">${dropdown}${chosen.length>1?`<label><input type="checkbox" id="diff" ${difference?'checked':''}> Differences only</label>`:''}${chosen.length?btn('clear-compare','Clear','remove'):''}</div>${compare}`,'wide');
 }
 function storeSet(key,set){
    if(!env.write(storage(key),JSON.stringify([...set])))notify('Storage unavailable · changes last for this page only');
 }
 function pick(id){
   if(byId.get(id)?.kind!==kind)return;
   const ids=activeIds();
   if(ids.has(id))ids.delete(id);
   else if(ids.size<3)ids.add(id);
   else {notify('Up to 3 models · remove one in Compare');return}
   storeSet('compare-'+kind,ids);
   updateActions();
   if(modal.open&&modal.classList.contains('wide'))compareView();
 }
 function open3D(){
    show(viewer.name,`<iframe title="${html(viewer.name)} interactive 3D model" src="https://sketchfab.com/models/${viewer.id}/embed?autostart=1&amp;ui_hint=2" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe>
    <p lang="my">ဖိဆွဲပြီး လှည့်ကြည့်နိုင်ပါတယ်။ လက်နှစ်ချောင်းနဲ့ ချဲ့ကြည့်နိုင်ပါတယ်။</p>
    <div class="links">3D model by ${html(viewer.author)} · ${linksOut(viewer.source,'Open on Sketchfab')}</div>`,'viewer-panel');
 }

 function finder(){
   const available=uniq(db[kind].flatMap(x=>x.tags));
   const examples=['Portrait','Travel','Product','Video','Wildlife','Landscape','Vlog','Street','Sports','Macro','Astro','Events'].filter(k=>available.includes(k));
   show(brand+' AI Finder',`<p lang="my">ဘာရိုက်ချင်လဲ ရေးပါ။ ရွေးထားတဲ့ ${brand} ${kind==='c'?'ကင်မရာ':'မှန်ဘီလူး'} စာရင်းထဲက ကိုက်ညီတာတွေကို ရှာပေးပါမယ်။</p>
    <form id="finder-form"><input type="search" aria-label="What do you shoot?" id="intent" maxlength="160" placeholder="ခရီးသွားရင်း လူပုံရိုက်ချင်တယ်" required><button class="accent">${svg('star')} Find</button></form>
    <div class="tools topics">${examples.map(t=>btn('topic',t,'outline',t)).join('')}</div>
    <div id="matches" aria-live="polite"></div>
    <p class="tiny" lang="my">မြန်မာနဲ့ အင်္ဂလိပ် စကားလုံးတွေကို ဒီ browser ထဲမှာပဲ ခွဲခြားပြီး မော်ဒယ်တစ်ခုစီရဲ့ အသုံးပြုပုံနဲ့ တိုက်စစ်ပါတယ်။ အကြံပြုချက်တွေက လက်ရှိစစ်ထုတ်ထားတဲ့ စာရင်းပေါ် မူတည်ပါတယ်။</p>`);
   el('#intent').focus();
 }
 function suggest(text,explicit=false){
    const tags=explicit?[text]:ai.predict(text);
    const match=ai.rank(results,tags).slice(0,5);
    el('#matches').innerHTML=(tags.length?`<div class="tiny">${html(tags.join(' + '))} · ${results.length} ${brand} ${formatName(kind)}</div>`:'')+
      (match.length?match.map(({item:x,matches})=>btn('detail',photo(x)+`<span>${date(x)} <strong>${html(x.name)}</strong><small>${html(matches.join(' · '))}</small>${description(x)}</span>`,'entry suggestion',x.id)).join(''):
        '<p lang="my">ကိုက်ညီတာ မတွေ့ပါဘူး။ အပေါ်က ရိုက်ကူးပုံတစ်ခုကို ရွေးကြည့်ပါ။ လက်ရှိ filter တွေကိုလည်း စစ်ကြည့်ပါ။</p>');
 }
 function sonyFit(c,l){
   const verify=['warn','Check the exact model','ကိုယ်ထည်နဲ့ မှန်ဘီလူး မော်ဒယ်အတိအကျကို Sony လမ်းညွှန်မှာ စစ်ကြည့်ပါ။'];
   if(/^Fixed/.test(c.mount))return ['no','Built-in lens','ဒီကင်မရာမှာ မှန်ဘီလူးအသေ ပါဝင်ပါတယ်။'];
   if(l.type==='Converter'||l.series==='Accessory')return ['warn','Check the base lens','Converter ကို တွဲသုံးမယ့် မှန်ဘီလူးမော်ဒယ်နဲ့ပါ တိုက်စစ်ပါ။'];
   if(c.mount==='E-mount'){
     if(l.mount==='A')return ['warn','Adapter required','A-mount မှန်ဘီလူးအတွက် ကိုက်ညီတဲ့ LA-EA adapter လိုပါတယ်။ မော်ဒယ်အလိုက် autofocus ကွာနိုင်ပါတယ်။'];
     if(!['FE','E'].includes(l.mount))return verify;
     if(l.mount==='E'&&c.sensor==='Full-frame')return ['warn','E-mount · APS-C coverage','APS-C မှန်ဘီလူးကို တပ်နိုင်ပါတယ်။ Crop mode သုံးရင် ပုံရိပ်ရဲ့ pixel အရေအတွက် လျော့နိုင်ပါတယ်။'];
     return ['fit','Direct fit · E-mount',c.sensor==='APS-C'?'တိုက်ရိုက်တပ်နိုင်ပါတယ်။ Full-frame နဲ့ မြင်ကွင်းချင်းယှဉ်ရင် focal length ကို ၁.၅ နဲ့ မြှောက်တွက်ပါ။':'E-mount ကိုယ်ထည်မှာ တိုက်ရိုက် တပ်နိုင်ပါတယ်။'];
   }
   if(c.mount==='A-mount'){
     if(l.mount!=='A')return ['no','Different mounts','E-mount မှန်ဘီလူးကို A-mount ကင်မရာမှာ တိုက်ရိုက် တပ်လို့မရပါဘူး။'];
     return ['fit','A-mount','Mount တူပါတယ်။ Sensor coverage နဲ့ autofocus အတွက် မော်ဒယ်အတိအကျကို စစ်ပါ။'];
   }
   return verify;
 }
 function mountGuide(x){
   const options=k=>db[k].map(r=>opt(r.id,r.name+' · '+r.mount,x?.kind===k?x.id:db[k][0].id)).join('');
   show(brand+' mount guide',`<div class="mount"><label>Camera<select id="camera">${options('c')}</select></label><label>Lens<select id="lens">${options('l')}</select></label></div>
    <div id="pair"></div><p class="tiny" lang="my">မော်ဒယ်ခွဲ၊ adapter နဲ့ firmware ပေါ်မူတည်ပြီး အချို့လုပ်ဆောင်ချက်တွေ ကွာနိုင်ပါတယ်။ အတိအကျကို မူရင်းစာမျက်နှာမှာ စစ်ပါ။</p>`);
   checkMount();
 }
 function checkMount(){
   const c=byId.get(el('#camera').value),l=byId.get(el('#lens').value);
   const [cls,title,note]=sony?sonyFit(c,l):compatibility(c.raw,l.raw);
   const refs=sony?linksOut('https://www.sony.com/electronics/support/articles/00268240','Sony mounts')+linksOut('https://www.sony.com/electronics/support/e-mount-body-ilce-7-series/ilce-7cm2/articles/00268906','Lens coverage'):
     linksOut(c.raw.url,'Camera reference')+linksOut(l.raw.url,'Lens reference');
   el('#pair').innerHTML=`<div class="pair">${photo(c)+photo(l)}</div><h3 class="${cls}">${html(title)}</h3><p lang="my">${html(note)}</p><div class="links">${refs}</div>`;
 }
 function toolsView(){
    show(brand+' tools',`<div class="toolbox">${[
      ['finder','AI Finder','ရိုက်ကူးချင်တဲ့ ပုံစံအလိုက် ရှာပါ။'],
      ...(sony?[['guide',kind==='c'?'Sony field guide':'Lens names explained',kind==='c'?'ကင်မရာ အမျိုးအစားနဲ့ စီးရီးအလိုက် အသုံးပြုပုံကို ကြည့်ပါ။':'မှန်ဘီလူးအမည်မှာပါတဲ့ အတိုကောက်စာလုံးတွေရဲ့ အဓိပ္ပာယ်ကို ကြည့်ပါ။']]:[]),
      ['mount','Mount guide','ကိုယ်ထည်နဲ့ မှန်ဘီလူး တွဲသုံးလို့ရမရ စစ်ပါ။'],
      ['sensor','Sensor size','Sensor အရွယ်နဲ့ မြင်ကွင်းအကျယ်ကို ယှဉ်ကြည့်ပါ။'],
      ...(fuji?[['film','Film looks','Film simulation အလိုက် အရောင်စမ်းကြည့်ပါ။']]:[]),
      ['model','3D · '+viewer.name,'လှည့်ကြည့်ဖို့ Sketchfab မှာ ဖွင့်ပါ။'],
      ['export','Export CSV','လက်ရှိစာရင်းကို သိမ်းပါ။'],['sources','Sources & coverage','အချက်အလက်တွေရဲ့ မူရင်းရင်းမြစ်ကို ကြည့်ပါ။']
    ].map(([act,title,note])=>btn(act,`<span>${html(title)}<small lang="my">${note}</small></span>${svg('right')}`)).join('')}</div>`);
 }
 function sensors(){
    const sizes=[...(fuji?[['GFX',43.8,32.9,.79]]:[]),['35 mm reference',36,24,1],['APS-C',sony||fuji?23.5:22.3,sony||fuji?15.6:14.9,sony||fuji?1.5:1.6]];
    show('Sensor size',`<div class="sizes">${sizes.map(([label,w,h,factor])=>`<div><div class="sensor-art"><i style="width:${w/43.8*100}%;aspect-ratio:${w}/${h}"></i></div><b>${label}</b><small>≈ ${w} × ${h} mm</small><output data-factor="${factor}"></output></div>`).join('')}</div>
    <label class="focal">Focal length <b id="mm"></b><input type="range" id="focal" min="10" max="200" value="35"></label>
    <p lang="my">တူညီတဲ့နေရာက ရိုက်တဲ့အခါ မြင်ကွင်းအကျယ်ကို 35 mm full-frame နဲ့ နှိုင်းပြထားပါတယ်။ အရွယ်အစားတွေက အနီးစပ်ဆုံးပါ။ မှန်ဘီလူးရဲ့ မူလ focal length က မပြောင်းပါဘူး။</p>
    <div class="links">${linksOut(sony?'https://www.sony.com/electronics/support/articles/00268239':fuji?'https://www.fujifilm-x.com/en-gb/learning-centre/which-gfx-camera-body-is-right-for-you/':'https://downloads.canon.com/cpr/software/camera/eos_sys_bro1208.pdf#page=11',brand+' reference')}</div>`);
    focal();
 }
 function focal(){
    const f=+el('#focal').value;
    el('#mm').textContent=f+' mm';
    els('output[data-factor]').forEach(e=>e.textContent='≈ '+Math.round(f*Number(e.dataset.factor)*10)/10+' mm eq.');
 }
 function exportRows(){
   if(!results.length){notify('No records to export');return}
   const quote=v=>'"'+String(v??'').replace(/^[\s]*[=+@-]/,"'$&").replace(/"/g,'""')+'"';
   const records=[['Brand','Model','Year','Family','Series','Mount','Description','Series purpose','Use','Reference'],
    ...results.map(x=>[brand,x.name,x.year,x.family,x.series,x.mount,x.desc,x.purpose,x.tags.join(', '),x.raw.url||(sony?links[x.raw.src]?.[1]||PHOTO_MAP[x.id]?.page:'')])];
   const blob=new Blob(['\uFEFF'+records.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'});
   const a=document.createElement('a');
   a.href=URL.createObjectURL(blob); a.download=slug+'-'+formatName(kind)+'.csv';a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 }
 function sonyNotes(){
   return document.getElementById(kind==='c'?'camera-notes':'lens-notes').content;
 }
 function sourcesView(){
   if(!sony){
     const link=(url,title)=>`<a href="${html(url)}" target="_blank" rel="noopener noreferrer">${html(title)}</a>`;
     show('Sources & coverage',sources(link),'sources');
     return;
   }
   let contents=sonyNotes().querySelector('.source').innerHTML;
   if(kind==='c')contents+='<ul>'+Object.values(links).map(([label,url])=>'<li>'+linksOut(url,label)+'</li>').join('')+'</ul>';
   show('Sources & coverage',contents,'sources');
 }

 const browse=()=>el('.library').scrollIntoView({block:'start'});
 const toTop=()=>window.scrollTo({top:0,behavior:'instant'});
 root.addEventListener('click',e=>{
   const b=e.target.closest('[data-act]');
   if(!b)return;
   const act=b.dataset.act, id=b.dataset.val;
   const x=byId.get(id);
   if(act==='kind'){
     kind=id; s=state[id];setHeading();render(true);toTop();
   }else if(act==='layout'){
     s.layout=id;
     if(id==='Timeline'&&!['new','old'].includes(s.order))s.order='new';
     resetLimit();render(true);
   }else if(act==='reset'){
     const {layout,order}=s;
     Object.assign(s,fresh(),{layout,order});field.value='';resetLimit();render(true);
   }else if(act==='more'){
     s.limit+=48;render();
   }else if(act==='saved'){
     s.saved=!s.saved;resetLimit();render();browse();
   }else if(act==='save'&&x){
     if(savedIds.has(id))savedIds.delete(id);else savedIds.add(id);
     storeSet('saved',savedIds);
     if(s.saved)render();else updateActions();
   }else if(act==='pick'||act==='remove')pick(id);
   else if(act==='clear-compare'){
     activeIds().clear();storeSet('compare-'+kind,activeIds());compareView();
   }else if(act==='compare')compareView();
   else if(act==='close')modal.close();
   else if(act==='detail'&&x){
     if(kind!==x.kind){kind=x.kind;s=state[kind];setHeading();render(true)}
     detailView(x);
   }else if(act==='lineage'&&x){
     modal.close();Object.assign(s,fresh(),{layout:'Timeline',order:'old',family:x.family,series:x.series,limit:48});
     field.value=''; render(true);browse();
   }else if(act==='top')toTop();
   else if(act==='tools')toolsView();
   else if(act==='history')env.openHistory();
   else if(act==='model')open3D();
   else if(act==='film'&&fuji)show('Film looks',film(),'film');
   else if(act==='mount')mountGuide(x);
   else if(act==='sources')sourcesView();
   else if(act==='guide'&&sony){
      const cards=Array.from(sonyNotes().querySelectorAll('.helpgrid .help'),entry=>entry.innerHTML);
      if(kind==='c')cards.push(...useCases.map(([title,choice,note])=>
        `<h3>${html(title)}</h3><p><strong>${html(choice)}</strong></p><p>${html(note)}</p>`));
      show(kind==='c'?'Sony field guide':'Lens names explained',
        cards.map(card=>'<section class="helper">'+card+'</section>').join(''));
   }
   else if(act==='sensor')sensors();
   else if(act==='finder')finder();
   else if(act==='topic'){el('#intent').value=id;suggest(id,true)}
   else if(act==='export')exportRows();
 });
 root.addEventListener('submit',e=>{
   if(e.target.id==='finder-form'){e.preventDefault();suggest(el('#intent').value)}
 });
 root.addEventListener('input',e=>{
    if(e.target===field){s.q=field.value.trim();resetLimit();render()}
    if(e.target.id==='focal')focal();
    if(e.target.id==='stop'){stopIndex=Number(e.target.value);drawIris()}
 });
 root.addEventListener('change',e=>{
   const target=e.target, key=target.dataset.filter;
   if(key){
      s[key]=target.value;
      if(key==='family')s.series='';
      resetLimit();render(true);
      el('[data-filter="'+key+'"]')?.focus({preventScroll:true});
   }else if(target.id==='compare-add'&&target.value)pick(target.value);
   else if(target.id==='diff'){difference=target.checked;compareView()}
   else if(target.id==='camera'||target.id==='lens')checkMount();
 });
 root.addEventListener('toggle',e=>{if(e.target.matches('.branch'))reveal(e.target)},true);
 modal.addEventListener('close',()=>{
    panel.replaceChildren();document.body.classList.remove('locked');
    if(location.search.includes('model=')){
      const clean=new URL(location.href);clean.searchParams.delete('model');history.replaceState(null,'',clean)
    }
 });
 modal.addEventListener('click',e=>{
    if(e.target!==modal)return;
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)modal.close();
 });
 root.addEventListener('error',e=>{
   if(e.target.matches?.('.shot img'))e.target.parentElement.textContent='Image unavailable';
 },true);
 const target=byId.get(new URLSearchParams(location.search).get('model'));
 if(target){kind=target.kind;s=state[kind]}
 setHeading();
 render(true);
 style.addEventListener('load',()=>{
   el('#hero-art').append(hero);
   document.getElementById('archive-status').remove();
   env.light(el('.visual'));
   node.hidden=false;
   if(target)detailView(target);
   document.addEventListener('keydown',e=>{
     if(e.key!=='/'||e.metaKey||e.ctrlKey||e.altKey)return;
     if(!modal.open&&!document.querySelector('dialog[open]')&&root.activeElement!==field){
       e.preventDefault();field.focus();field.select();
     }
   },true);
 });
 root.prepend(style);
 document.body.prepend(node);
})();
