

const systems={
 sony:{name:'Sony',body:['FX3 / FX3A','c35'],mount:'E',lenses:[['FE 90mm F2.8 Macro G OSS','l50'],['FE 35mm F1.8','l37'],['FE 24–105mm F4 G OSS','l13'],['FE 24–70mm F2.8 GM II','l11'],['FE 50mm F1.8','l43']]},
 canon:{name:'Canon',body:['EOS C50','cesc918'],mount:'RF',lenses:[['RF 100mm F2.8 L Macro IS USM','rf508'],['RF 35mm F1.4 L VCM','rf540'],['RF 24–105mm F4 L IS USM','rf471'],['RF 24–70mm F2.8 L IS USM','rf485'],['RF 50mm F1.8 STM','rf498']]},
 fujifilm:{name:'Fujifilm',body:['X-H2S','x-h2s'],mount:'X',lenses:[['XF 80mm F2.8 R LM OIS WR Macro','xf80mmf28-r-lm-ois-wr-macro'],['XF 23mm F1.4 R LM WR','xf23mmf14-r-lm-wr'],['XF 18–120mm F4 LM PZ WR','xf18-120mmf4-lm-pz-wr'],['XF 16–55mm F2.8 R LM WR II','xf16-55mmf28-r-lm-wr-ii'],['XF 33mm F1.4 R LM WR','xf33mmf14-r-lm-wr']]}
}
const setups=[
 ['Commercial','glass','Put an amber bottle against a dark sweep. Change the reflection before moving the light.','ဘူးပေါ်က အလင်းပြန်တဲ့ အစင်းကို ကျဉ်းချင်ရင် diffusion ရဲ့ အစွန်းကို အမည်းကတ်နဲ့ ကာကြည့်ပါ။','Macro working distance gives the lights room. Check the product fits before committing to a tight lens.','Strip light, diffusion frame and black flags|Trace the shape of the glass while keeping the label clear.','Tripod and geared head|Lock the label on axis for repeatable passes.','Close microphone and recorder|Capture the cap click separately in a quiet room.','Short slider, focus rail and client monitor|Repeat a slow move, mark near and far focus and judge the label at full size.','Bottle silhouette|Logo in focus|Cap detail|Clean pack shot'],
 ['Short film','north','Block a two-person exchange. Let one character move closer before cutting to a tighter frame.','မျက်လုံးအကြည့်နဲ့ အဝင်အထွက် လမ်းကြောင်းတွေကို wide shot ထဲမှာ အရင်သတ်မှတ်ပါ။','A moderate wide prime can hold both faces in one frame. Move in for the reaction.','Large soft key, practical lamp and black bounce|Give the room a believable source and keep shape on the shadow side.','Fluid head and tripod|Repeat pans between marks without losing the eyeline.','Boom, directional mic, headphones and field recorder|Keep the microphone close above the frame. Record room tone.','Follow focus, matte box, timecode units and wireless video|Share focus marks and synchronize sound after setting a common frame rate.','Master two-shot|Matching singles|Listening reaction|Room tone'],
 ['Documentary','horizon','Follow one action to completion before collecting detail shots.','လုပ်ဆောင်ချက်တစ်ခု ပြီးဆုံးတဲ့အထိ အရင်ရိုက်ပြီးမှ လက်နဲ့ မျက်နှာအသေးစိတ်တွေ ထပ်ယူပါ။','A wide-to-tele zoom covers an unpredictable subject without frequent lens changes.','Portable daylight LED and folding bounce|Fill the eyes while retaining the direction of window light.','Monopod and variable ND|Stay mobile and test for uneven polarization at the widest end.','Wireless lav, compact shotgun and headphones|Isolate the speaker and record a second perspective of the room.','Shoulder support and separate sound recorder|Distribute weight and give a sound recordist independent levels.','Location wide|Action in real time|Hands at work|Interview and ambience'],
 ['Music video','forge','Build one performance angle around the chorus and return to it on every take.','သီချင်းတစ်ပုဒ်လုံးကို wide shot နဲ့ အရင်ယူပြီး chorus မှာ အနီးကပ်ပုံတွေ ထပ်ဖြည့်ပါ။','A fast zoom makes it easy to reframe between full-body choreography and a portrait.','RGB tube, soft key and grid|Separate the background color from skin. Test the actual dimmer settings for flicker.','Balanced stabilizer or handheld cage|Follow body movement. Check the rig payload and clearance first.','Playback speaker and scratch mic|Record a clear count-in for sync and use the original music master in post.','Wireless focus, playback monitor and dolly|Repeat camera marks on the beat while a focus puller tracks the artist.','Whole performance|Chorus movement|Instrument insert|Clean plate'],
 ['Solo creator','night','Set one seated mark and test the frame in both vertical and wide crops.','အရင်ဆုံး နေရာမှတ်ထားပြီး မျက်လုံး focus နဲ့ အသံကို ခဏစမ်းရိုက်ကြည့်ပါ။','A normal prime keeps the face prominent. Check the room depth and leave space for gestures.','Small softbox and white card|Keep the setup quick to reset and match between episodes.','Tripod and flip-out screen|Lock the composition and test face tracking before the take.','Lavalier and headphones|Record ten seconds to check clothing rustle and plosives.','Teleprompter and larger monitor|Keep scripted lines and eye contact consistent across pickups.','Direct address|Hand demonstration|Cutaway|Closing line']
]
const safe=x=>String(x??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]))
const read=(id,def)=>{try{return JSON.parse(localStorage.getItem('ca-'+id))??def}catch{return def}}
const save=(id,v)=>{try{localStorage.setItem('ca-'+id,JSON.stringify(v));return true}catch{return false}}
const sel=(label,key,options,v)=>`<label>${label}<select data-share="${key}" id="${key}">${options.map(([k,n])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${n}</option>`).join('')}</select></label>`
function download(rows,title){
 const csv=rows.map(row=>row.map(v=>`"${String(v).replace(/^[\s]*[=+@-]/,x=>"'"+x).replaceAll('"','""')}"`).join(',')).join('\r\n')
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}))
 link.download=title+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1500)
}
function gear(area){
 const q=new URLSearchParams(location.search)
 area.innerHTML=`<h2>Production gear</h2><p class="lead">Build a kit for a specific shoot. These example systems use native lenses. Check the selected recording mode, media and power requirements before renting.</p>
 <div class="fields thirds">${sel('Production','shoot',setups.map((s,i)=>[i,s[0]]),q.get('shoot'))}${sel('Camera system','brand',Object.entries(systems).map(([k,s])=>[k,s.name]),q.get('brand'))}${sel('Crew','scale',[[0,'Lean kit'],[1,'With crew']],q.get('scale'))}</div><div id="kit"></div>`
 const kit=area.querySelector('#kit')
 function render(){
  const {brand,shoot,scale}=Object.fromEntries([...area.querySelectorAll('select')].map(e=>[e.id,e.value]))
  const sys=systems[brand],s=setups[+shoot],link=([name,id])=>`<a href="./${brand}/?model=${id}" target="_blank" rel="noopener">${name}</a>`
  const key=`kit-${brand}-${shoot}-${scale}`,checks=new Set(read(key,[]))
  const rows=[['Camera',sys.name+' '+link(sys.body),`${sys.mount} mount · ${sys.name} example body. Pack charged batteries, tested cards and a reader.`],['Lens',link(sys.lenses[shoot]),s[4]],...s.slice(5,8+Number(scale)).map((r,i)=>[['Lighting','Grip & motion','Sound','Crew additions'][i],...r.split('|')]),['Media','Two verified copies','Allow for audio and retakes. Verify both copies before reusing any cards.']]
  kit.innerHTML=`<img class="plate" src="./field/${s[1]}.webp" alt="${s[0]} setup inspiration"><h3>${s[2]}</h3><p lang="my">${s[3]}</p>
  <div class="check-top"><b>Pack list</b><output></output></div>
  <div class="kitlist">${rows.map(([group,title,why],i)=>`<div><input type="checkbox" aria-label="Pack ${group}" ${checks.has(i)?'checked':''}><div><small>${group}</small><strong>${title}</strong><p>${why}</p></div></div>`).join('')}</div>
  <div class="chips"><button class="pill" id="kitcsv">Export kit CSV</button><a href="#lab/rig" class="pill">3D rig</a><a class="pill" href="#toolkit/palette">Color palette</a></div>
  <h3>Suggested coverage</h3><ol>${s[9].split('|').map(x=>`<li>${x}</li>`).join('')}</ol>
  <a class="pill primary" href="?shoot=${shoot}#filmmaking/plan">Open shot planner</a>`
  const update=()=>kit.querySelector('output').textContent=`${checks.size} of ${rows.length} packed`
  kit.querySelectorAll('input').forEach((e,i)=>e.onchange=()=>{if(e.checked)checks.add(i);else checks.delete(i);save(key,[...checks]);update()});update()
  kit.querySelector('#kitcsv').onclick=()=>download([['Production','System','Group','Equipment','Use','Packed'],...rows.map(([k,t,w],i)=>[s[0],sys.name,k,t.replace(/<[^>]+>/g,''),w,checks.has(i)?'Yes':'No'])],sys.name+'-'+s[0])
 }
 area.querySelectorAll('select').forEach(s=>s.onchange=render);render()
}
function planner(area){
 const preset=setups[Number(new URLSearchParams(location.search).get('shoot'))]||setups[0]
 const data=read('planner',{name:'',when:'',where:'',crew:'',shots:[]})
 area.innerHTML=`<h2>Shot list & call sheet</h2><p class="lead">Plan coverage and mark takes as you go. Your notes stay in this browser. A shared link opens the planner without your private details.</p>
 <div id="sheet" class="fields">${[['name','Production'],['when','Call time & date'],['where','Location'],['crew','Crew & contacts']].map(([id,label])=>`<label>${label}<input id="job-${id}" value="${safe(data[id])}" maxlength="240"></label>`).join('')}</div>
 <div class="chips"><button class="pill" id="addScene">Add shot</button><button class="pill" id="preset">Append ${preset[0].toLowerCase()} shots</button></div>
 <div id="shots"></div><div class="chips"><button class="pill primary" id="csv">Export CSV</button><button class="pill" id="print">Print</button><span id="state" role="status"></span></div>`
 const $=s=>area.querySelector(s),labels=['Shot','Lens / movement','Light / sound','Take notes']
 function persist(){const ok=save('planner',data);$('#state').textContent=(ok?'Saved here':'Storage unavailable')+' · '+data.shots.filter(s=>s.done).length+'/'+data.shots.length+' complete'}
 function render(){
   $('#shots').innerHTML=data.shots.map(({fields,done},i)=>`<section class="shot"><div class="check-top"><label><input aria-label="Mark shot complete" type="checkbox" ${done?'checked':''}> Shot ${i+1}</label><button data-delete="${i}">Remove</button></div><div class="fields">${fields.map((v,j)=>`<label>${labels[j]}<textarea rows="2" maxlength="750">${safe(v)}</textarea></label>`).join('')}</div></section>`).join('')
   area.querySelectorAll('.shot').forEach((s,i)=>{
     s.querySelector('input').onchange=e=>{data.shots[i].done=e.target.checked;persist()}
     s.querySelectorAll('textarea').forEach((t,j)=>t.oninput=()=>{data.shots[i].fields[j]=t.value;persist()})
     s.querySelector('button').onclick=()=>{if(data.shots[i].fields.some(Boolean)&&!confirm('Remove this shot?'))return;data.shots.splice(i,1);render()}
   })
   persist()
 }
 const add=name=>data.shots.push({fields:[name,'','',''],done:false})
 $('#addScene').onclick=()=>{add('');render();$('.shot:last-child textarea').focus()}
 $('#preset').onclick=()=>{if(data.shots.length===1&&!data.shots[0].fields.some(Boolean))data.shots=[];preset[9].split('|').forEach(add);render()}
 $('#csv').onclick=()=>download([['Production','Call','Location','Crew'],[data.name,data.when,data.where,data.crew],[],['No.',...labels,'Done'],...data.shots.map((x,i)=>[i+1,...x.fields,x.done?'Yes':'No'])],'camera-atlas-shots')
 $('#print').onclick=()=>window.print()
 area.querySelectorAll('#sheet input').forEach(i=>i.oninput=()=>{data[i.id.slice(4)]=i.value;persist()})
 if(!data.shots.length)add('')
 render()
}

export { gear,planner };
