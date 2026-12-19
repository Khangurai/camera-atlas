'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',compare:'<rect x="3" y="5" width="7" height="14" rx="1.5"/><rect x="14" y="5" width="7" height="14" rx="1.5"/>',gallery:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',tree:'<rect x="3" y="3" width="6" height="5" rx="1"/><path d="M6 8v11h7M6 11h7"/><rect x="13" y="9" width="8" height="4" rx="1"/><rect x="13" y="17" width="8" height="4" rx="1"/>',table:'<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 9h18M3 14.5h18M10 9v11"/>',timeline:'<circle cx="5" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M5 7v10M11 5h10M11 12h7M11 19h10"/>',plus:'<path d="M5 12h14M12 5v14"/>',check:'<path d="m5 12 4 4L19 6"/>',chev:'<path d="m9 6 6 6-6 6"/>',unfold:'<path d="m7 8 5-5 5 5M7 16l5 5 5-5"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>'};
function icon(n,w=18){return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[n]+'</svg>'}
$$('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon,i.dataset.icon==='search'?22:18));
const order={c:['EOS R','EOS DSLR','EOS M','PowerShot & IXUS','Cinema EOS','Camcorders','Film cameras','Movie cameras','Video archive'],l:['RF','RF-S','EF','EF-S','EF-M','Cinema lenses','Extenders','New FD','FD','FL','Canon R','S series','Special lenses']};
const label={'EOS R':'EOS R','EOS DSLR':'EOS DSLR','EOS M':'EOS M',RF:'RF', 'RF-S':'RF-S',EF:'EF','EF-S':'EF-S','EF-M':'EF-M','Canon R':'Canon R (SLR)'};
const feature='dslr910 ml917 dslr913 dslr901 dslr906 dslr907 r8ii r6v dslr915 dslr905 dslr899 dslr902 dslr908 dslr894 dslr895 dslr880 dslr890 dslr877 dslr849 dslr887 dslr853 dslr891 dslr866 dslr828 dslr897 dcc914 dcc884 cesc918 cesc900 cesc911 rf485 rf486 rf498 rf508 rf484 rf482 rf471 rf473 rf497 rf14 rf551 rf544 rf554 rfpz rffish rf510 rf514 rf515 rf529'.split(' ');
const lookup=new Map(DB.map(x=>[x.id,x]));
const unique=a=>[...new Set(a.filter(Boolean))];
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[^a-z0-9\u1000-\u109f]+/g,'');
const idSort=(a,b)=>a.n.localeCompare(b.n,'en',{numeric:true});
const newer=(a,b)=>(b.y||0)-(a.y||0)||idSort(a,b);
const older=(a,b)=>(a.y||3000)-(b.y||3000)||idSort(a,b);
for(const o of DB){
 const rank=feature.indexOf(o.id);
 o.rank=rank<0?200+order[o.ln?'l':'c'].indexOf(o.g):rank;
 let alias=o.n.replace(/Mark III\b/gi,'3').replace(/Mark II\b/gi,'2').replace(/Mark IV\b/gi,'4');
 o.key=[o.n,alias,alias.replace(/(\d)(\d)$/,'$1 mk$2'),...(o.a||[]),o.g,o.s,o.m,o.f,o.p,o.v,o.ty,o.fo,o.ap,o.l,...o.u,o.d].filter(Boolean).map(norm).join(' ');
}
const catalog={c:DB.filter(x=>!x.ln),l:DB.filter(x=>x.ln)};
Object.values(catalog).forEach(r=>r.sort((a,b)=>a.rank-b.rank||newer(a,b)));
let mode='c',view='Gallery',group='',series='',filters={},lim=24,items=[],unfold=new Set(),sort='featured',dialogType='',toastID;
const saved={c:[],l:[]}, field=$('#query'),modal=$('#modal');
const isLens=()=>mode==='l', all=()=>catalog[mode], both=()=>saved[mode], allName=()=>isLens()?'All lenses':'All cameras';
const views=['Gallery','Tree','Table','Timeline'];
const btn=(op,key,content,cls='',params='')=>'<button class="'+cls+'" data-do="'+op+'" data-key="'+esc(key)+'" '+params+'>'+content+'</button>';
function showNotice(t){clearTimeout(toastID);$('#snack').textContent=t;toastID=setTimeout(()=>$('#snack').textContent='',2800)}
function updateHero(){
 const l=isLens();
 $$('#tabs button[data-key]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===mode));
 $('#hero').src=l?'./lenses.jpg':'./photos/dslr913.webp';$('#hero').alt=l?'Canon RF lenses':'Canon EOS R1';$('#hero').title=l?$('#hero').alt:'Canon EOS R1';$('#hero').className='coverimg'+(l?' lenses':'');
 $('#heading').textContent=l?'Lens':'Camera';
 $('#period').textContent=Math.min(...all().map(o=>o.y).filter(Boolean))+' – '+Math.max(...all().map(o=>o.y).filter(Boolean));
 $('#total').textContent=all().length+' RECORDS';
 $('#intro').textContent=l?'Lens တွေကို mount၊ အကွာအဝေးနဲ့ အသုံးပြုပုံအလိုက် ရှာကြည့်ပါ။':'Canon ကင်မရာတွေကို မျိုးဆက်နဲ့ အသုံးပြုပုံအလိုက် ရှာကြည့်ပါ။';
 field.placeholder=l?'Search lenses, e.g. RF 50mm, 24-70, Macro':'Search cameras, e.g. R5, 800D, G7 X';
 field.setAttribute('aria-label',l?'Search lenses':'Search cameras');updateCount();
}
function options(arr,selected=''){return arr.map(a=>'<option value="'+esc(a)+'" '+(a===selected?'selected':'')+'>'+esc(a)+'</option>').join('')}
function pick(field,title,arr){return '<select aria-label="'+title+'" data-filter="'+field+'" class="'+(filters[field]?'active':'')+'"><option value="">'+title+'</option>'+options(arr,filters[field])+'</select>'}
function filterBar(){
 const u=unique(all().flatMap(o=>o.u)).sort();
 const mounts=unique(all().map(o=>o.m));
 let first=isLens()?pick('ty','Lens type',['Prime','Zoom','L series','Macro','Tilt-shift','Fisheye','VR / Spatial','Extender']):pick('f','Sensor',['Full-frame','APS-C','APS-H','Super 35','1.4-type','1-type','1/2.3-type','Film']);
 $('#filters').innerHTML=first+pick('m','Mount',unique(['RF',isLens()?'RF-S':'','EF','EF-S','EF-M',...mounts.filter(m=>!['EF / EF-S','RF / PL','EF / PL','FD / AC'].includes(m)).sort()]))+pick('u','Use case',u);
 $('#sort').value=sort;
}
function families(){
 let out='<div class="group '+(!group?'sel':'')+'">'+btn('group','',icon('gallery',18)+'<span>'+allName()+'</span><small>'+all().length+'</small>','choose')+'</div>';
 order[mode].forEach((g,i)=>{
  const a=all().filter(o=>o.g===g),open=unfold.has(g);
  if(g===(isLens()?'New FD':'Film cameras'))out+='<div class="gbreak"></div>';
  out+='<div class="group '+(group===g&&!series?'sel':'')+'">'+btn('expand',g,icon('chev',16),'toggle','aria-expanded="'+open+'" aria-label="Toggle '+esc(g)+'"')+btn('group',g,'<span>'+esc(label[g]||g)+'</span><small>'+a.length+'</small>','choose')+'</div>';
  if(open)out+='<div class="subarea">'+unique(a.map(o=>o.s)).map(s=>btn('series',g+'|'+s,esc(s)+'<small>'+a.filter(o=>o.s===s).length+'</small>','sub '+(g===group&&s===series?'sel':''))).join('')+'</div>'
 });
 return out;
}
function fillFamily(){
 $('#branch').innerHTML=families();
 if(dialogType==='families')$('#mobFamilies').innerHTML=families();
 $('#expand').title=unfold.size===order[mode].length?'Collapse all families':'Expand all families';$('#expand').setAttribute('aria-label',$('#expand').title);
}
function filter(){
 const q=field.value.trim().toLowerCase().replace(/\bcanon\b/g,'').trim(), words=q.split(/\s+/).map(norm).filter(Boolean);
 items=all().filter(o=>(!group||o.g===group)&&(!series||o.s===series)&&(!words.length||o.key.includes(norm(q))||words.every(w=>o.key.includes(w)))&&Object.entries(filters).every(([k,z])=>!z||(k==='u'?o.u.includes(z):k==='ty'?[o.ty,o.s,o.l].includes(z):k==='m'?o.m.split(' / ').includes(z):k==='f'&&z==='Film'?o.ty==='Film'||o.ty==='Cine film':o[k]===z)));
 if(sort!=='featured')items.sort(({new:newer,old:older,az:idSort})[sort]);
 if(view==='Timeline')items.sort(sort==='old'?older:newer);
}
function meta(o){
 return (o.ln?[o.ty,o.s==='All-in-one zoom'?'All-in-one':o.s.replace(/ (prime|zoom)$/i,''),o.l]:[o.f||o.ty,o.p&&o.p!==o.f?o.p:null,o.v&&o.v!=='Stills only'?(o.v.startsWith('Full HD')?'Full HD':o.v.split(' ')[0]):!o.p?o.s:null]).filter(Boolean).join(' · ')
}
function photo(o){return '<img loading="lazy" decoding="async" alt="'+esc(o.n)+'" src="./photos/'+o.id+'.webp">'}
function addButton(o){
 let yes=both().includes(o.id),title=(yes?'Remove from comparison':'Add to comparison')+' · '+o.n;
 return btn('add',o.id,icon(yes?'check':'plus',18),'add'+(yes?' on':''),'title="'+esc(title)+'" aria-label="'+esc(title)+'" aria-pressed="'+yes+'"')
}
function card(o){
 return '<article class="card '+(both().includes(o.id)?'picked':'')+'">'+btn('detail',o.id,'<span class="pic">'+photo(o)+'<span class="year">'+(o.y||'—')+'</span></span><span class="info"><strong>'+esc(o.n)+'</strong><span class="meta">'+esc(meta(o))+'</span></span>','show')+addButton(o)+'</article>'
}
function item(o){return btn('detail',o.id,photo(o)+'<span>'+esc(o.n)+'</span>','item')}
function row(o){return '<div class="row"><small>'+(o.y||'—')+'</small>'+item(o)+'<span class="meta">'+esc(meta(o))+'</span>'+addButton(o)+'</div>'}
function table(){
 const heads=isLens()?['Model','Year','Mount','Type','Focal length','Aperture','Compare']:['Model','Year','Mount','Sensor / Format','Resolution','Video','Compare'];
 return '<div class="scroll"><table><thead><tr>'+heads.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+items.slice(0,lim).map(o=>'<tr><td>'+item(o)+'</td>'+[o.y,o.m,...(isLens()?[o.ty,o.fo,o.ap]:[o.f||o.ty,o.p,o.v])].map(v=>'<td>'+esc(v||'—')+'</td>').join('')+'<td>'+addButton(o)+'</td></tr>').join('')+'</tbody></table></div>'
}
const lensFamilies={"RF": "EOS R စနစ်နဲ့ ကြော်ငြာ၊ မင်္ဂလာပွဲ၊ လူပုံနဲ့ အားကစား ရိုက်ဖို့။ ရိုက်မယ့်အကွာအဝေးအလိုက် အောက်မှာ ရွေးပါ။", "RF-S": "APS-C EOS R ကိုယ်ထည်နဲ့ ခရီးသွားပုံ၊ ဆိုင်တွင်း vlog နဲ့ နေ့စဉ်ဗီဒီယို ရိုက်ဖို့။", "EF": "EOS ဖလင်ကင်မရာနဲ့ DSLR တွေမှာ စတူဒီယိုလူပုံ၊ ပွဲမှတ်တမ်းနဲ့ တောရိုင်းတိရစ္ဆာန် ရိုက်ဖို့။", "EF-S": "ကိုက်ညီတဲ့ APS-C DSLR နဲ့ အခန်းတွင်းပုံ၊ ခရီးမှတ်တမ်းနဲ့ ကုန်ပစ္စည်းအနီးကပ်ပုံ ရိုက်ဖို့။", "EF-M": "EOS M နဲ့ မြို့တွင်းလမ်းလျှောက်ရင်း ဓာတ်ပုံ၊ စားသောက်ဆိုင် review နဲ့ vlog ရိုက်ဖို့။", "Cinema lenses": "ရုပ်ရှင်၊ ကြော်ငြာနဲ့ ပွဲမှတ်တမ်းမှာ focus နဲ့ ဘောင်အကျယ်ကို ရိုက်ချက်အလိုက် ထိန်းချုပ်ဖို့။", "Extenders": "အဝေးက ငှက်နဲ့ အားကစားသမားကို ဘောင်ထဲ ပိုကြီးစေဖို့။ ကိုက်ညီတဲ့ lens နဲ့သာ တွဲသုံးရပြီး အလင်းဝင်အား လျော့ပါမယ်။", "New FD": "ဖလင် SLR နဲ့ လူပုံ၊ လမ်းမြင်ကွင်းနဲ့ ခရီးမှတ်တမ်းတွေကို ကိုယ်တိုင် focus ချိန်ပြီး ရိုက်ဖို့။", "FD": "ဖလင်ကင်မရာနဲ့ နေ့စဉ်ဘဝ၊ ရှုခင်းနဲ့ အဆောက်အအုံပုံ ရိုက်ဖို့။ ဗီဒီယိုမှာ adapter သုံးမယ်ဆိုရင် mount ကို စစ်ပါ။", "FL": "ဖလင် SLR အဟောင်းနဲ့ ငြိမ်နေတဲ့ ပစ္စည်း၊ ရှုခင်းနဲ့ လူပုံတွေကို အချိန်ယူပြီး focus ချိန်ရိုက်ဖို့။", "Canon R": "အစောပိုင်း Canon SLR တွေနဲ့ ရှုခင်း၊ လမ်းပေါ်ကဘဝနဲ့ အဝေးကမြင်ကွင်း ရိုက်ဖို့။ ဒီ R mount ဟာ ယနေ့ EOS R ရဲ့ RF mount နဲ့ ကွဲပါတယ်။", "S series": "သက်ဆိုင်ရာ rangefinder ဖလင်ကင်မရာနဲ့ မြို့ပြလမ်းမြင်ကွင်း၊ အဆောက်အအုံနဲ့ လူပုံ ရိုက်ဖို့။", "Special lenses": "အလွန်သေးတဲ့ အရာတွေကို ချဲ့ရိုက်ဖို့နဲ့ သီးသန့်ဖလင်ကင်မရာစနစ်တွေမှာ သုံးဖို့။ မတပ်ခင် မော်ဒယ်ကို စစ်ပါ။"}, lensCases={"Ultra-wide": "အခန်းကျဉ်းထဲက showroom တစ်ခုလုံး၊ တောင်တန်းနဲ့ ညကောင်းကင်ကို ကျယ်ကျယ်ရိုက်ဖို့။ လူပါရင် ဘောင်အစွန်းကနေ ခွာထားပါ။", "Wide angle": "လမ်းဘေးဈေးသည်နဲ့ ဆိုင်ခန်းကို တစ်ဘောင်တည်းထည့်ဖို့၊ ခရီးသွား vlog မှာ ပတ်ဝန်းကျင်ပါ ပြဖို့။", "Standard prime": "ကော်ဖီဆိုင်မှာ လူပုံ၊ စားပွဲပေါ်က အလှကုန်နဲ့ အစားအသောက် ရိုက်ဖို့။ ဘောင်အကျယ်ပြောင်းချင်ရင် ကင်မရာကို ရှေ့နောက်ရွှေ့ပါ။", "Standard zoom": "ဆိုင်ဖွင့်ပွဲမှာ အဖွဲ့လိုက်ပုံကနေ ဖဲကြိုးဖြတ်တဲ့ လက်အထိ lens မလဲဘဲ ဘောင်ပြောင်းရိုက်ဖို့။", "Telephoto": "စင်ပေါ်က ဖျော်ဖြေသူကို ပရိသတ်ကြားကနေ ရိုက်ဖို့နဲ့ နောက်ခံရှုပ်တဲ့နေရာမှာ လူတစ်ယောက်ကို သီးသန့်ဘောင်ချဖို့။", "Super telephoto": "ကွင်းဘေးကနေ ဘောလုံးသမားကို အနီးကပ်ပုံရဖို့၊ ငှက်တွေကို အဝေးကနေ စောင့်ရိုက်ဖို့။ လှုပ်ရှားမှုကို ဖမ်းဖို့ shutter speed မြှင့်ပါ။", "Macro": "Serum အစက်၊ နှုတ်ခမ်းနီထိပ်နဲ့ ဘူးပေါ်က စာလုံးသေးတွေကို အနီးကပ်ပြဖို့။ အလင်းကို ဘေးတိုက်ပေးပြီး မျက်နှာပြင်အနုအကြမ်းကို ဖော်ပြပါ။", "All-in-one zoom": "ခရီးသွားရင်း ရှုခင်းကျယ်ကနေ အဝေးက ဘုရားစေတီအထိ lens တစ်လုံးတည်းနဲ့ အမြန်ပြောင်းရိုက်ဖို့။", "Fisheye": "Skateboard လှုပ်ရှားမှု၊ တေးဗီဒီယိုနဲ့ ဖန်တီးမှုပုံတွေမှာ အစွန်းတွေကို တမင်ကွေးပြချင်တဲ့အခါ သုံးပါ။", "VR / Spatial": "ခရီးစဉ်နဲ့ showroom ခရီးတိုကို အနက်အကွာအဝေး ခံစားရတဲ့ ဗီဒီယိုအဖြစ် ရိုက်ဖို့။ ကင်မရာနဲ့ တည်းဖြတ် software ကိုက်ညီမှု စစ်ပါ။", "Tilt-shift": "အဆောက်အအုံပုံမှာ ဒေါင်လိုက်မျဉ်းတွေ တည့်စေဖို့ shift ကို သုံးပါ။ စားပွဲပေါ်က ကုန်ပစ္စည်းတန်းတစ်လျှောက် ဆုံချက်ပြင်ကို tilt နဲ့ ချိန်ပါ။", "CINE-SERVO": "ဖျော်ဖြေပွဲ၊ အားကစားနဲ့ မှတ်တမ်းရုပ်ရှင်မှာ ရိုက်နေစဉ် အနီးအဝေးကို servo နဲ့ ချောချောမွေ့မွေ့ ပြောင်းဖို့။", "Cinema primes": "ဇာတ်လမ်းတိုနဲ့ ကြော်ငြာမှာ ရိုက်ချက်တစ်ခုစီအတွက် ကင်မရာနေရာကို ကြိုရွေးပြီး သရုပ်ဆောင်နဲ့ နောက်ခံကြား focus ပြောင်းဖို့။", "Cinema zooms": "အင်တာဗျူးနဲ့ ရိုက်ချိန်ကန့်သတ်ထားတဲ့ ကြော်ငြာမှာ ကင်မရာမရွှေ့ဘဲ ရိုက်ချက်အကျယ်ကို အမြန်ပြောင်းဖို့။", "T80 autofocus": "Canon T80 နဲ့ မိသားစုအမှတ်တရပုံတွေ ရိုက်ရင်း အစောပိုင်း autofocus စနစ်ကို စမ်းသုံးဖို့။", "Special macro": "ပိုးမွှားမျက်လုံး၊ ပန်းဝတ်မှုန်နဲ့ အထည်အမျှင်တွေကို ချဲ့ရိုက်ဖို့။ သက်ဆိုင်ရာ bellows နဲ့ အလင်းပေးစနစ်ကို ပြင်ဆင်ပါ။", "EX lenses": "ကိုက်ညီတဲ့ EX ဖလင်ကင်မရာမှာ ရှေ့ lens အပိုင်းလဲပြီး လမ်းမြင်ကွင်းကနေ လူပုံအထိ ပြောင်းရိုက်ဖို့။", "Special purpose": "သီးသန့်စနစ်နဲ့ မှတ်တမ်းပုံရိုက်ဖို့။ E50mm ရဲ့ တပ်ဆင်ပုံနဲ့ သက်ဆိုင်ရာကင်မရာကို မူရင်းစာမျက်နှာမှာ စစ်ပါ။", "RF extenders": "RF စနစ်အတွက် ကိုက်ညီတဲ့ telephoto lens နဲ့ တွဲပြီး အဝေးက အရာကို ချဲ့ရိုက်ဖို့။ 1.4× ဆိုရင် အလင်း ၁ ဆင့်၊ 2× ဆိုရင် ၂ ဆင့် လျော့မယ်။", "EF extenders": "EF စနစ်အတွက် ကိုက်ညီတဲ့ telephoto lens နဲ့ တွဲပြီး အဝေးက အရာကို ချဲ့ရိုက်ဖို့။ 1.4× ဆိုရင် အလင်း ၁ ဆင့်၊ 2× ဆိုရင် ၂ ဆင့် လျော့မယ်။", "FD extenders": "FD စနစ်အတွက် ကိုက်ညီတဲ့ telephoto lens နဲ့ တွဲပြီး အဝေးက အရာကို ချဲ့ရိုက်ဖို့။ 1.4× ဆိုရင် အလင်း ၁ ဆင့်၊ 2× ဆိုရင် ၂ ဆင့် လျော့မယ်။", "FL extenders": "FL စနစ်အတွက် ကိုက်ညီတဲ့ telephoto lens နဲ့ တွဲပြီး အဝေးက အရာကို ချဲ့ရိုက်ဖို့။ 1.4× ဆိုရင် အလင်း ၁ ဆင့်၊ 2× ဆိုရင် ၂ ဆင့် လျော့မယ်။"};
function guide(title,desc){return isLens()?'<span class="guide">'+esc(title)+'<span lang="my">'+esc(desc)+'</span></span>':esc(title)}
function tree(){
 const ids=unique(items.map(o=>o.g));
 return ids.map((g,i)=>{
  const arr=items.filter(o=>o.g===g),sub=unique(arr.map(o=>o.s));
  return '<details class="treebox" '+(!i||ids.length<=3?'open':'')+'><summary>'+icon('chev')+guide(label[g]||g,lensFamilies[g])+'<small>'+arr.length+'</small></summary>'+sub.map((s,j)=>{
   const match=arr.filter(o=>o.s===s);
   return '<details data-series="'+esc(g+'|'+s)+'" '+((!j&&!i)||items.length<=18?'open':'')+'><summary>'+icon('chev',16)+guide(s,lensCases[s])+'<small>'+match.length+'</small></summary><div class="leaves"></div></details>'
  }).join('')+'</details>'
 }).join('')
}
function leaves(el){
 if(el&&el.dataset.series&&!el.querySelector('.leaves').childElementCount){
  const [g,s]=el.dataset.series.split('|');
  el.querySelector('.leaves').innerHTML=items.filter(o=>o.s===s&&o.g===g).map(row).join('')
 }
}
document.addEventListener('toggle',e=>{if(e.target.open&&e.target.dataset.series)leaves(e.target)},true);
function timeline(){
 let last='init',html='';
 for(const o of items.slice(0,lim)){
  if(o.y!==last){if(html)html+='</section>';html+='<section class="era"><h3>'+(o.y||'Year unknown')+'</h3>';last=o.y}
  html+=row(o)
 }
 return '<div class="timeline">'+html+'</section></div>'
}
function render(reset=true){
 if(reset)lim=24;
 filter();fillFamily();
 $('#views').innerHTML=views.map(v=>btn('view',v,icon(v.toLowerCase(),17)+v,'','aria-pressed="'+(view===v)+'"')).join('');
 $('#groupName').textContent=series||group||allName();$('#size').textContent=items.length;
 $('#active').innerHTML=(series||group||Object.values(filters).some(Boolean)||field.value)?'<span>'+esc([group,series,...Object.values(filters),field.value?'“'+field.value+'”':''].filter(Boolean).join(' · '))+'</span>'+btn('reset','','Clear all','textbtn'):'';
 $('#export').disabled=!items.length;
 $('#results').innerHTML=!items.length?'<div class="empty">'+icon('search',32)+'<h3>No matches</h3><p>အခြားမော်ဒယ်အမည်နဲ့ ရှာကြည့်ပါ။ ရွေးထားတဲ့ စစ်ထုတ်မှုတွေကိုလည်း ရှင်းနိုင်ပါတယ်။</p>'+btn('reset','','Clear filters','action')+'</div>':view==='Gallery'?'<div class="cards">'+items.slice(0,lim).map(card).join('')+'</div>':view==='Table'?table():view==='Timeline'?timeline():tree();
 if(view==='Tree')$$('details[open][data-series]').forEach(leaves);
 $('#more').innerHTML=items.length&&view!=='Tree'?'<p>'+Math.min(lim,items.length)+' of '+items.length+' records</p>'+(lim<items.length?btn('more','','Show more','outline'):''):'';
}
function clear(){filters={};group='';series='';field.value='';unfold.clear();filterBar();render()}
function updateCount(){$('#count').textContent=both().length;$('#count').classList.toggle('on',!!both().length)}
function changeMode(m){
 if(mode===m)return;
 mode=m;sort=view==='Timeline'?'new':'featured';updateHero();clear();window.scrollTo(0,0)
}

function dialog(title,content,type,narrow=false){
 dialogType=type;
 modal.classList.toggle('narrow',narrow);
 $('#body').innerHTML='<div class="toolbar"><h2 id="dialogName">'+esc(title)+'</h2>'+btn('close','',icon('close',21),'close','aria-label="Close dialog"')+'</div>'+content;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function link(url,title){return '<a href="'+esc(url)+'" rel="noreferrer" target="_blank">'+esc(title)+'</a>'}
function info(o){
 const a={'Year':o.y,'Family':o.g,'Series':o.s,'Type':o.ty,'Mount':o.m,...(o.ln?{'Focal length':o.fo,'Max. aperture':o.ap,'Lens class':o.l}:{'Format':o.f,'Resolution / sensor':o.p,'Video mode':o.v}),...o.t};
 if(o.fo&&['RF-S','EF-S','EF-M','RF','EF'].includes(o.m)&&!['VR / Spatial','Fisheye'].includes(o.s))a['On APS-C (35 mm eq.)']=o.fo.replace(/[\d.]+/g,v=>Math.round(Number(v)*16)/10);
 return Object.fromEntries(Object.entries(a).filter(([k,v])=>v))
}
function detail(o){
 let selected=both().includes(o.id);
 let content='<div class="focus"><div class="photo">'+photo(o)+'<small>© Canon · '+(o.y||'Year unknown')+'</small></div><div><div class="crumb">'+esc(o.g+'  /  '+o.s)+'</div><h3>'+esc(o.n)+'</h3>'+(o.a?'<p class="small">'+esc(o.a.join(' · '))+'</p>':'')+'<p lang="my">'+esc(o.d)+'</p><div class="tags">'+o.u.map(z=>'<span>'+esc(z)+'</span>').join('')+'</div></div></div>';
 content+='<dl class="specs">'+Object.entries(info(o)).map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>';
 if(o.v&&o.v!=='Stills only')content+='<div class="small">Video mode တစ်မျိုးကို နမူနာပြထားပါတယ်။ Frame rate၊ crop နဲ့ codec က ရွေးထားတဲ့ recording mode အလိုက် ကွာနိုင်ပါတယ်။</div>';
 if(o.s==='VR / Spatial'||o.ty==='Extender'||o.g.includes('Cinema'))content+='<p class="small">အတိအကျ ကိုက်ညီမှုကို မော်ဒယ်ခွဲ၊ mount နဲ့ firmware အလိုက် မူရင်းစာမျက်နှာမှာ စစ်ပါ။</p>';
 content+='<div class="actions">'+(both().length>=3&&!selected?btn('compare','','Manage comparison','action'):btn('detail-add',o.id,icon(selected?'check':'plus',17)+(selected?'Remove from compare':'Add to compare'),'action'))+btn('mount',o.id,'Mount guide','outline')+link(o.url,'Canon reference')+(o.pdf?link(o.pdf,'Specifications PDF'):'')+'</div>';
 dialog(o.ln?'Lens details':'Camera details',content,'detail')
}
function chooseRows(list,sel,empty){return '<option value="">'+esc(empty)+'</option>'+list.map(o=>'<option value="'+o.id+'" '+(o.id===sel?'selected':'')+'>'+esc(o.n+(o.y?' · '+o.y:''))+'</option>').join('')}
function compare(){
 const arr=both().map(k=>lookup.get(k)),spec=arr.map(info);
 let out='';
 if(!arr.length)out+='<div class="empty">'+icon('compare',36)+'<h3>ရွေးချယ်ပြီး နှိုင်းယှဉ်ပါ</h3><p>ပုံပေါ်က + ကိုနှိပ်ပြီး '+(isLens()?'lens':'ကင်မရာ')+' သုံးခုအထိ ထည့်နိုင်ပါတယ်။ အောက်ကစာရင်းကနေလည်း ရွေးလို့ရပါတယ်။</p></div>';
 else{
  out='<div class="scroll"><table class="comp"><tbody><tr><th>Model</th>'+arr.map(o=>'<td>'+item(o)+'<br>'+btn('remove',o.id,'Remove','textbtn')+'</td>').join('')+'</tr>';
  out+=unique(spec.flatMap(a=>Object.keys(a))).map(k=>'<tr><th>'+esc(k)+'</th>'+spec.map(a=>'<td>'+esc(a[k]||'—')+'</td>').join('')+'</tr>').join('')+'<tr><th>Use cases</th>'+arr.map(o=>'<td>'+esc(o.u.join(', '))+'</td>').join('')+'</tr><tr><th>Overview</th>'+arr.map(o=>'<td>'+esc(o.d)+'</td>').join('')+'</tr></tbody></table></div>'
 }
 if(arr.length<3){
  const candidates=unique([...items,...all()]).filter(o=>!both().includes(o.id));
  out+='<select id="addPick" class="pick" aria-label="Add model to comparison">'+chooseRows(candidates,'',isLens()?'Add a lens…':'Add a camera…')+'</select>';
 }
 out+='<div class="actions">'+btn('close','','Continue browsing','outline')+(arr.length?btn('removeAll','','Clear comparison','textbtn'):'')+'</div>';
 dialog((isLens()?'Compare lenses':'Compare cameras')+' · '+arr.length+' / 3',out,'compare')
}
function toggle(key){
 const idx=both().indexOf(key);
 if(idx===-1&&both().length===3){compare();return false}
 if(idx>=0)both().splice(idx,1);else both().push(key);
 updateCount();
 $$('button[data-do="add"]').filter(b=>b.dataset.key===key).forEach(b=>{
  const el=b.closest('.card');if(el)el.classList.toggle('picked',idx<0);
  b.outerHTML=addButton(lookup.get(key))
 });
 return true
}
let cameraChoice='dslr910',lensChoice='rf485';
function compatibility(c,l){
 const note=['warn','Check the exact model','ဒီအမျိုးအစားမှာ mount တူရုံနဲ့ မလုံလောက်ပါ။ မော်ဒယ်ခွဲ၊ lens coverage၊ adapter နဲ့ firmware ကို Canon ရဲ့ လမ်းညွှန်မှာ အရင်စစ်ပါ။'];
 const no=['no','Incompatible','ဒီကင်မရာနဲ့ lens ကို Canon ရဲ့ ပုံမှန် mount စနစ်နဲ့ တွဲသုံးလို့မရပါ။'];
 if(c.m==='Fixed lens')return ['no','Built-in lens','Lens အသေပါတဲ့ ကင်မရာပါ။ ဖြုတ်လဲလို့ မရပါ။'];
 if(!['EOS R','EOS M','EOS DSLR'].includes(c.g)||!['RF','RF-S','EF','EF-S','EF-M'].includes(l.g)||l.s==='VR / Spatial')return note;
 const small=['RF-S','EF-S','EF-M'].includes(l.m);
 let adapt='',crop=false,equiv='';
 if(c.g==='EOS R'){
  if(l.m==='EF-M')return no;
  if(l.m==='EF'||l.m==='EF-S')adapt='EF-EOS R';
  crop=small&&c.f==='Full-frame'
 }else if(c.g==='EOS M'){
  if(l.m==='EF'||l.m==='EF-S')adapt='EF-EOS M';
  else if(l.m!=='EF-M')return no
 }else if(!c.m.split(' / ').includes(l.m))return no;
 if(l.fo&&(crop||c.f==='APS-C')&&l.s!=='Fisheye')equiv=' မြင်ကွင်းက full-frame ပေါ်က '+l.fo.replace(/[\d.]+/g,v=>Math.round(Number(v)*16)/10)+' နဲ့ ခန့်မှန်းခြေ ညီပါတယ်။';
 let desc=adapt?'Canon Mount Adapter '+adapt+' ကြားခံတပ်ဖို့ လိုပါတယ်။':'ကြားခံ adapter မလိုဘဲ တိုက်ရိုက် တပ်နိုင်ပါတယ်။';
 if(crop)desc+=' 1.6× crop နဲ့ ရိုက်ရမှာဖြစ်လို့ ပုံရဲ့ pixel အရေအတွက် လျော့ပါမယ်။';
 return [adapt||crop?'warn':'fit',(adapt?'Adapter · '+adapt:'Direct fit')+(crop?' + 1.6× crop':''),desc+equiv]
}
function verdict(){
 const c=lookup.get(cameraChoice),l=lookup.get(lensChoice);
 const [cls,title,desc]=compatibility(c,l);
 $('#verdict').innerHTML='<strong class="'+cls+'">'+esc(title)+'</strong><p>'+esc(desc)+'</p>'+link(c.url,'Camera specs')+' &nbsp; · &nbsp; '+link(l.url,'Lens specs')
}
function mount(o){
 if(!cameraChoice)cameraChoice='dslr910';if(!lensChoice)lensChoice='rf485';
 if(o){if(o.ln)lensChoice=o.id;else cameraChoice=o.id}
 let body='<div class="prose"><div class="matcher"><div class="twin"><label>Camera<select id="mountC">'+chooseRows(catalog.c,cameraChoice,'Choose a camera')+'</select></label><label>Lens<select id="mountL">'+chooseRows(catalog.l,lensChoice,'Choose a lens')+'</select></label></div><div id="verdict" role="status"></div></div>';
 body+='<h3>Mount compatibility</h3><p>EOS R၊ EOS M နဲ့ EOS DSLR ကိုယ်ထည်တွေမှာ အဓိက lens စနစ် ၅ မျိုးကို ဘယ်လိုတပ်သုံးနိုင်သလဲ ကြည့်ပါ။</p>';
 const matrix=[['Body','RF','RF-S','EF','EF-S','EF-M'],['EOS R · Full-frame','Direct','Crop','Adapter R','Adapter R + crop','No'],['EOS R · APS-C','Direct','Direct','Adapter R','Adapter R','No'],['EOS M','No','No','Adapter M','Adapter M','Direct'],['DSLR · EF only','No','No','Direct','No','No'],['DSLR · EF / EF-S','No','No','Direct','Direct','No']];
 body+='<div class="scroll"><table>'+matrix.map((r,i)=>'<tr>'+r.map((t,j)=>!i||!j?'<th>'+t+'</th>':'<td class="'+(t==='Direct'?'fit':t==='No'?'no':'warn')+'">'+t+'</td>').join('')+'</tr>').join('')+'</table></div>';
 body+='<p><b>Adapter R</b> က EF-EOS R ဖြစ်ပြီး <b>Adapter M</b> က EF-EOS M ဖြစ်ပါတယ်။ <b>Crop</b> ဆိုရင် full-frame sensor ရဲ့ အလယ်ပိုင်းကိုပဲ အသုံးပြုပါတယ်။ EOS D30၊ D60 နဲ့ 10D တို့က APS-C ဖြစ်ပေမဲ့ EF-S တပ်လို့မရပါ။</p><p><b>1.6×</b> ဆိုတာ မြင်ကွင်းအကျယ်ကို နှိုင်းယှဉ်တာပါ။ ဥပမာ APS-C ပေါ်က 50mm lens ဟာ full-frame ပေါ်က 80mm လောက် မြင်ရပါမယ်။ Lens ရဲ့ focal length ကိုယ်တိုင်က မပြောင်းပါဘူး။</p>';
 body+='<h3>Lens အမည်ဖတ်နည်း</h3><p><b>RF 24-70mm f/2.8L IS USM</b> မှာ RF က mount၊ 24–70mm က zoom အကွာအဝေး၊ f/2.8 က အကျယ်ဆုံး အလင်းဝင်ပေါက် ဖြစ်ပါတယ်။ L က Canon ရဲ့ အဆင့်မြင့် lens စီးရီး၊ IS က အတုန်အခါ လျှော့ပေးတဲ့စနစ်၊ USM က focus မော်တာ အမျိုးအစားပါ။</p><p><b>Prime</b> က focal length တစ်ခုတည်းရှိပြီး <b>Zoom</b> က အဝေးအနီး ပြောင်းနိုင်တယ်။ <b>Macro</b> က အနီးကပ်အသေးစိတ်ရိုက်ဖို့ သုံးတယ်။ Macro တိုင်း 1× အထိ ချဲ့လို့မရပါ။</p><p class="small">ဒီဇယားက အဓိက mount တွေ တပ်ဆင်နိုင်မှုအတွက်ပါ။ Cinema၊ VR၊ extender၊ ဖလင်နဲ့ အထူး lens တွေမှာ မော်ဒယ်အလိုက် ထပ်စစ်ပါ။ ဗီဒီယို mode အလိုက် crop ထပ်ရှိနိုင်ပါတယ်။</p>'+btn('sources','','Canon references','textbtn')+'</div>';
 dialog('Mount guide',body,'mount');verdict()
}

function sources(){
 const sources=[
 ['Canon Camera Museum · Cameras','https://global.canon/en/c-museum/camera.html?s=dslr'],
 ['Canon Camera Museum · Lenses','https://global.canon/en/c-museum/lens.html?s=rf'],
 ['Canon Asia · Interchangeable-lens cameras','https://asia.canon/en/consumer/products/search?category=photography&subCategory=interchangeable-lens-cameras'],
 ['Canon Asia · RF lenses','https://asia.canon/en/consumer/products/search?category=photography&subCategory=rf-lenses'],
 ['Canon · Aspect ratio and cropping','https://cam.start.canon/en/C017/manual/html/UG-03_Shooting-1_0040.html'],
 ['Canon · EF and EF-S lens compatibility','https://asia.canon/en/support/8201603000'],
 ['Canon UK · How to read a lens name','https://www.canon.co.uk/store/buying-guides/how-to-read-canon-lens/'],
 ['Canon · The World of Cinema Lenses','https://files.canon-europe.com/files/webcontent/rf-lens-world/cinemalens/index.html'],
 ['Canon SNAPSHOT · EOS R cover photo','https://snapshot.canon-asia.com/article/eng/8-eos-r-focusing-features-we-cant-wait-to-try'],
 ['Canon SNAPSHOT · RF family cover photo','https://snapshot.asia.canon/my/en/article/lens-review-taking-a-walk-with-the-rf15-30mm-f45-63-is-stm']];
 dialog('Sources & coverage','<section class="prose"><h3>Canon Camera &amp; Lens Atlas</h3><p>၂၀၂၆ ဒီဇင်ဘာ ၁၈ ရက်အထိ စစ်ဆေးထားတဲ့ Canon Camera Museum နဲ့ Canon Asia မှတ်တမ်းတွေကို အခြေခံထားပါတယ်။ ကင်မရာ ၉၁၃ မှတ်တမ်း၊ lens ၅၄၃ မှတ်တမ်းနဲ့ extender ၁၃ မှတ်တမ်း ပါပါတယ်။</p><p>Canon က တစ်မျက်နှာတည်းမှာ စုပြထားတဲ့ မော်ဒယ်ခွဲနဲ့ ဒေသအလိုက် အမည်ကွဲတွေကို တစ်ခုတည်းအဖြစ် ရေတွက်ထားပါတယ်။ ရှေ့ပြေးပုံစံ၊ ဖလင်ခေတ်နဲ့ ထုတ်လုပ်မှုရပ်ထားတဲ့ ပစ္စည်းတွေလည်း ပါပါတယ်။ နိုင်ငံတိုင်းက အရောင်ကွဲ၊ kit နဲ့ လက်ရှိအရောင်းစာရင်း အကုန်မပါဝင်ပါ။</p><p>မော်ဒယ်အချို့မှာ မျိုးဆက်တစ်ခုလုံးရဲ့ အသုံးဝင်ပုံကို မြန်မာလို ရှင်းပြထားပါတယ်။ Use case က ရိုက်ကူးမှုအတွက် အကြံပြုချက်ဖြစ်ပါတယ်။ အချက်အလက် မရတဲ့နေရာမှာ “—” ပြထားပါတယ်။ ပုံထဲမှာ တပ်ထားတဲ့ lens က kit ထဲမှာ ပါမယ်လို့ မဆိုလိုပါ။</p><h3>References &amp; photography</h3><ul>'+sources.map(([t,u])=>'<li>'+link(u,t)+'</li>').join('')+'</ul><p class="small">Independent educational reference. Product images and trademarks belong to Canon and their respective owners. Individual records link to the original Canon pages. '+link('./font-license.txt','Noto Sans Myanmar license')+'</p></section>','sources',true)
}
function csv(){
 if(!items.length)return;
 const keys=unique(items.flatMap(o=>Object.keys(info(o))));
 const data=[['Model','Other names',...keys,'Use cases','Description (Myanmar)','Canon reference','Specifications PDF'],...items.map(o=>{
  const a=info(o);return [o.n,(o.a||[]).join(' / '),...keys.map(k=>a[k]),o.u.join(', '),o.d,o.url,o.pdf]
 })];
 const raw=data.map(r=>r.map(x=>{let s=String(x??'');if(/^[=+@\-\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}).join(',')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',raw],{type:'text/csv;charset=utf-8;'}));
 a.download='Canon-'+(isLens()?'Lenses':'Cameras')+'-'+items.length+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
}
function selectFamily(g,s){
 group=g;series=s;if(g)unfold.add(g);
 if(modal.open)modal.close();
 render();if($('#library').getBoundingClientRect().top<0)$('#library').scrollIntoView()
}
function openFamilies(){dialog('Families','<div id="mobFamilies">'+families()+'</div>','families',true)}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-do]');if(!b||b.disabled)return;
 const {do:op,key}=b.dataset;
 switch(op){
 case 'mode':changeMode(key);break;
 case 'home':changeMode('c');if(view==='Timeline')$('#views button').click();view='Gallery';sort='featured';clear();window.scrollTo(0,0);break;
 case 'top':window.scrollTo(0,0);break;
 case 'families':openFamilies();break;
 case 'compare':compare();break;
 case 'expand':if(unfold.has(key))unfold.delete(key);else unfold.add(key);fillFamily();break;
 case 'toggleAll':unfold=unfold.size===order[mode].length?new Set():new Set(order[mode]);fillFamily();break;
 case 'series':selectFamily(...key.split('|'));break;
 case 'group':selectFamily(key,'');break;
 case 'mount':mount(lookup.get(key));break;
 case 'detail':detail(lookup.get(key));break;
 case 'sources':sources();break;
 case 'close':modal.close();break;
 case 'more':lim+=36;render(false);break;
 case 'view':
  view=key;
  if(view==='Timeline'&&!['new','old'].includes(sort))sort='new';
  if(view!=='Timeline'&&$('#sort').options.length===2)sort='featured';
  $('#sort').innerHTML=(view==='Timeline'?'':'<option value="featured">Featured</option>')+'<option value="new">Newest first</option><option value="old">Oldest first</option>'+(view==='Timeline'?'':'<option value="az">Name A–Z</option>');
  $('#sort').value=sort;render();break;
 case 'reset':clear();break;
 case 'export':csv();break;
 case 'add':if(toggle(key))showNotice(both().includes(key)?'Added to comparison · '+both().length+' / 3':'Removed from comparison');break;
 case 'detail-add':if(toggle(key))compare();break;
 case 'remove':toggle(key);compare();break;
 case 'removeAll':both().slice().forEach(toggle);compare();break;
 }
});
document.addEventListener('change',e=>{
 const target=e.target,val=target.value;
 if(target.dataset.filter){filters[target.dataset.filter]=val;target.classList.toggle('active',!!val);render()}
 if(target.id==='sort'){sort=val;render()}
 if(target.id==='addPick'&&val){toggle(val);compare()}
 if(target.id==='mountC'||target.id==='mountL'){
  if(target.id==='mountC')cameraChoice=val;else lensChoice=val;
  if(cameraChoice&&lensChoice)verdict();else $('#verdict').innerHTML='<p>ကင်မရာနဲ့ lens တစ်ခုစီ ရွေးပါ။</p>'
 }
});
field.addEventListener('input',()=>render());
document.addEventListener('keydown',e=>{if(!modal.open&&e.key==='/'&&document.activeElement!==field&&!e.metaKey&&!e.ctrlKey){e.preventDefault();field.focus()}});
modal.addEventListener('close',()=>{dialogType='';$('#body').innerHTML='';if(!cameraChoice)cameraChoice='dslr910';if(!lensChoice)lensChoice='rf485'});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
updateHero();filterBar();render();
