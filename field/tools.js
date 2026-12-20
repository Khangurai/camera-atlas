
const tools=[]
let group
function tool(id,name,keys,fields,calc,note,link=''){
 tools.push({group,id,name,keys,fields,calc,note,link})
}
const num=(v,d=2)=>v===Infinity?'∞':Number(v.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d})
const dur=s=>{
 if(s<60)return num(s,3)+' s'
 const r=Math.round(s)
 return [Math.floor(r/3600),Math.floor(r/60)%60,r%60].map(x=>String(x).padStart(2,'0')).join(':')
}
const gb=n=>num(n,3)+' GB',deg=n=>num(n,2)+'°'
const seconds=['Exposure · s',20,.00001,86400],shots=['Frames',720,1,1e8,1]
const length=['Shoot duration · min',60,.001,525600],gap=['Start interval · s',5,.01,86400],fps=['Playback fps',24,.1,1000],file=['Photo · MB',30,.001,5000]
group=''
tool('trail','Star trails','astrophotography starlapse star arc ကြယ်',[seconds,['Gap after shot · s',1,0],shots],([e,g,n])=>({'Sequence length':dur(n*e+(n-1)*g),'Sky rotation':deg((n*e+(n-1)*g)*360/86164.09),'Exposure duty':num(n*e/(n*e+(n-1)*g)*100)+'%'}),'Rotation around a celestial pole. Apparent trail length also depends on declination, framing and lens.')
tool('timelapse','Timelapse','interval time lapse photo storage ကြယ်',[length,gap,fps,file,['Exposure · s',1,.00001,86400]],([t,i,p,b,e])=>{
 const n=Math.floor(t*60/i+1e-9)
 return {'Total shots':num(n,0),'Final clip':dur(n/p),'Card space':gb(n*b/1000),'Write window':e>=i?'Shorten exposure':dur(i-e)}
},'Counts complete intervals. Some cameras fire one extra frame at the start. Leave enough time to write each file.','filmmaking/astro')
tool('palette','Color palette','color picker colours photo image upload hex extract အရောင်')
function calculator(area,id){
 if(id==='palette')return palette(area)
 const def=tools.find(t=>t.id===id),q=new URLSearchParams(location.search)
 const special=x=>typeof x[2]==='string'
 const valid=(x,v)=>special(x)?(x[2]==='date'?/^\d{4}-\d{2}-\d{2}$/:/^\d{2}:\d{2}$/).test(v):v!==null&&v!==''&&Number.isFinite(+v)&&+v>=x[2]&&+v<=(x[3]??1e9)&&(!x[4]||Number.isInteger(+v))
 const ids=def.fields.map((x,i)=>id+i)
 area.innerHTML=`<h2>${def.name}</h2><div class="fields calculator">${def.fields.map((x,i)=>`<label>${x[0]}<input type="${special(x)?x[2]:'number'}" ${special(x)?'':`min="${x[2]}" max="${x[3]??1e9}" step="${x[4]??'any'}" inputmode="decimal"`} data-share="${ids[i]}" required></label>`).join('')}</div>
 <div class="chips"><button class="pill" id="reset">Reset values</button></div><div class="outputs" aria-live="polite"></div>
 <p class="note">${def.note}</p>${def.link?`<a class="related" href="#${def.link}">Open related guide</a>`:''}`
 const fields=[...area.querySelectorAll('input')],out=area.querySelector('.outputs')
 function update(){
   const args=fields.map((el,i)=>special(def.fields[i])?el.value:el.valueAsNumber)
   let invalid=fields.findIndex((el,i)=>!el.validity.valid||!valid(def.fields[i],el.value))
   fields.forEach((f,i)=>f.setAttribute('aria-invalid',i===invalid))
   if(invalid>=0){out.textContent=fields[invalid].validationMessage||'Check '+def.fields[invalid][0];return}
   const answer=def.calc(args)
   if(!answer){out.textContent='Check the combination of values against the notes below.';return}
   out.innerHTML=Object.entries(answer).map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('')
 }
 fields.forEach((e,i)=>{const v=q.get(ids[i]);e.value=valid(def.fields[i],v)?v:def.fields[i][1];e.oninput=update})
 area.querySelector('#reset').onclick=()=>{fields.forEach((e,i)=>e.value=def.fields[i][1]);update()}
 update()
}

export { tools,calculator };

function extract(data,count){
 const pixels=[]
 for(let i=0;i<data.length;i+=4)if(data[i+3]>=128)pixels.push([data[i],data[i+1],data[i+2]])
 if(!pixels.length)return []
 const diff=(a,b)=> (a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2
 const mean=list=>list.reduce((a,p)=>[a[0]+p[0],a[1]+p[1],a[2]+p[2]],[0,0,0]).map(x=>x/list.length)
 // Split the highest-variance cluster along its most variable channel.
 let groups=[pixels]
 while(groups.length<count){
  let best=0,axis,index,cut
  groups.forEach((list,i)=>{
   const center=mean(list)
   for(let k=0;k<3;k++){
    const v=list.reduce((s,p)=>s+(p[k]-center[k])**2,0)
    if(v>best){best=v;axis=k;index=i;cut=center[k]}
   }
  })
  if(!best)break
  const list=groups[index]
  groups.splice(index,1,list.filter(p=>p[axis]<=cut),list.filter(p=>p[axis]>cut))
 }
 for(let i=0;i<6;i++){
  const centers=groups.map(mean)
  groups=centers.map(()=>[])
  for(const p of pixels){
   let nearest=0
   for(let n=1;n<centers.length;n++)if(diff(p,centers[n])<diff(p,centers[nearest]))nearest=n
   groups[nearest].push(p)
  }
  groups=groups.filter(g=>g.length)
 }
 return groups.sort((a,b)=>b.length-a.length).map(g=>{
  const center=mean(g),rgb=g.reduce((a,p)=>diff(p,center)<diff(a,center)?p:a)
  return '#'+rgb.map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()
 })
}
function palette(area){
 area.innerHTML=`<h2>Color palette</h2><p class="lead">Drop a photo or film still here. Select a color to copy its HEX code.</p>
 <div class="palbar"><div role="group" aria-label="Palette size"><button class="pill" aria-pressed="false" data-count="4">4 colors</button> <button class="pill" aria-pressed="true" data-count="5">5 colors</button></div><button id="sample" class="pill">Try sample</button></div>
 <input hidden type="file" accept="image/*" id="photoFile">
 <button id="photoDrop"><img hidden alt="Palette source"><span>Choose image</span></button>
 <div id="swatches"></div><p id="feedback" role="status"></p>
 <p class="note" lang="my">ပုံကို ဆွဲထည့်ပါ၊ ဒါမှမဟုတ် နှိပ်ပြီး ရွေးပါ။ အရောင်ကုဒ်ကို ကူးဖို့ အရောင်ပေါ် နှိပ်ပါ။ ပုံကို ဒီစက်ထဲမှာပဲ အသုံးပြုပါတယ်။</p>`
 const $=s=>area.querySelector(s),drop=$('#photoDrop'),input=$('#photoFile'),image=$('img'),out=$('#swatches'),status=$('#feedback')
 const options=area.querySelectorAll('[data-count]')
 let data,count=5,url='',seq=0
 function render(){
  if(!data)return
  out.replaceChildren()
  const colors=extract(data,count)
  status.textContent=!colors.length?'No opaque pixels found. Choose another image.':colors.length<count?'Only '+colors.length+' distinct colors found.':''
  for(const hex of colors){
   const b=document.createElement('button')
   b.setAttribute('aria-label','Copy '+hex)
   b.innerHTML=`<i style="background:${hex}"></i><span>${hex}</span>`
   b.onclick=async()=>{try{await navigator.clipboard.writeText(hex);status.textContent='Copied '+hex}catch{window.prompt('Copy HEX',hex)}}
   out.append(b)
  }
 }
 options.forEach(b=>b.onclick=()=>{
  count=+b.dataset.count
  options.forEach(o=>o.setAttribute('aria-pressed',o===b))
  render()
 })
 async function load(file){
  const id=++seq
  if(file&&(!file.type.startsWith('image/')||file.type==='image/svg+xml')){status.textContent='Choose a photo such as JPEG, PNG or WebP.';return}
  const src=file?URL.createObjectURL(file):'./field/horizon.webp'
  status.textContent='Reading image…'
  try{
   const img=new Image()
   img.src=src
   await img.decode()
   if(id!==seq)return
   const canvas=document.createElement('canvas'),scale=Math.min(1,220/Math.max(img.naturalWidth,img.naturalHeight))
   canvas.width=Math.max(1,Math.round(img.naturalWidth*scale))
   canvas.height=Math.max(1,Math.round(img.naturalHeight*scale))
   const ctx=canvas.getContext('2d')
   ctx.drawImage(img,0,0,canvas.width,canvas.height)
   data=ctx.getImageData(0,0,canvas.width,canvas.height).data
   if(url)URL.revokeObjectURL(url)
   url=file?src:''
   image.src=src;image.hidden=false
   $('#photoDrop span').textContent='Change image'
   render()
  }catch{if(id===seq)status.textContent='Cannot read that image. Try a JPEG, PNG or WebP.'}
  finally{if(file&&url!==src)URL.revokeObjectURL(src)}
 }
 $('#sample').onclick=()=>load()
 drop.onclick=()=>input.click()
 input.onchange=()=>{if(input.files[0])load(input.files[0]);input.value=''}
 drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')}
 drop.ondragleave=()=>drop.classList.remove('over')
 drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');if(e.dataTransfer.files[0])load(e.dataTransfer.files[0])}
 return ()=>{seq++;if(url)URL.revokeObjectURL(url)}
}

