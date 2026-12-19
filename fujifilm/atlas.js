'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',compare:'<rect x="3" y="5" width="7" height="14" rx="1.5"/><rect x="14" y="5" width="7" height="14" rx="1.5"/>',gallery:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',tree:'<rect x="3" y="3" width="6" height="5" rx="1"/><path d="M6 8v11h7M6 11h7"/><rect x="13" y="9" width="8" height="4" rx="1"/><rect x="13" y="17" width="8" height="4" rx="1"/>',table:'<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 9h18M3 14.5h18M10 9v11"/>',timeline:'<circle cx="5" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M5 7v10M11 5h10M11 12h7M11 19h10"/>',plus:'<path d="M5 12h14M12 5v14"/>',check:'<path d="m5 12 4 4L19 6"/>',chev:'<path d="m9 6 6 6-6 6"/>',unfold:'<path d="m7 8 5-5 5 5M7 16l5 5 5-5"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>'};
function icon(n,w=18){return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[n]+'</svg>'}
$$('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon,i.dataset.icon==='search'?22:18));
const order={c:['X-T','X-Pro / X-E','X-H / X-S','X-M / X-A','X100','X Compact','GFX'],l:['XF','XC','GF','MKX']},label={};
const feature='x-t6 x100vi x-pro3 x-e5 x-h2s gfx100rf x-t5 x-m5 x-s20 x-hf1 gfx-eterna-55 gfx100-ii xf35mmf14-r xf33mmf14-r-lm-wr xf56mmf12-r-wr xf16-55mmf28-r-lm-wr-ii xf23mmf28-r-wr gf55mmf17-r-wr'.split(' ');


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
 o.key=[o.n,alias,alias.replace(/(\d)(\d)$/,'$1 mk$2'),...(o.a||[]),o.g,o.s,o.m,o.f,o.p,o.v,o.ty,o.fo,o.ap,o.l,...Object.values(o.t),...o.u,o.d].filter(Boolean).map(norm).join(' ');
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
 $('#hero').src=l?'./lenses.webp':'./photos/gfx100-ii.webp';$('#hero').alt=l?'Fujifilm XF33mm F1.4':'Fujifilm GFX100 II';$('#hero').title=l?$('#hero').alt:'Fujifilm GFX100 II';$('#hero').className='coverimg'+(l?' lenses':'');
 $('#heading').textContent=l?'Lens':'Camera';
 $('#period').textContent=Math.min(...all().map(o=>o.y).filter(Boolean))+' – '+Math.max(...all().map(o=>o.y).filter(Boolean));
 $('#total').textContent=all().length+' RECORDS';
 $('#intro').textContent=l?'Lens တွေကို mount၊ အကွာအဝေးနဲ့ အသုံးပြုပုံအလိုက် ရှာကြည့်ပါ။':'Fujifilm ကင်မရာတွေကို မျိုးဆက်နဲ့ အသုံးပြုပုံအလိုက် ရှာကြည့်ပါ။';
 field.placeholder=l?'Search lenses, e.g. XF 35mm, 16-55, Macro':'Search cameras, e.g. X-T5, X100VI, ETERNA';
 field.setAttribute('aria-label',l?'Search lenses':'Search cameras');updateCount();
}
function options(arr,selected=''){return arr.map(a=>'<option value="'+esc(a)+'" '+(a===selected?'selected':'')+'>'+esc(a)+'</option>').join('')}
function pick(field,title,arr){return '<select aria-label="'+title+'" data-filter="'+field+'" class="'+(filters[field]?'active':'')+'"><option value="">'+title+'</option>'+options(arr,filters[field])+'</select>'}
function filterBar(){
 const u=unique(all().flatMap(o=>o.u)).sort();
 const mounts=unique(all().map(o=>o.m));
let first=isLens()?pick('ty','Lens type',['Prime','Zoom','Macro','Tilt-shift','Cinema','Teleconverter']):pick('f','Sensor',unique(all().map(x=>x.f)));
$('#filters').innerHTML=first+pick('m','Mount',mounts)+pick('u','Use case',u);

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
 const q=field.value.trim().toLowerCase().replace(/\bfujifilm\b/g,'').trim(), words=q.split(/\s+/).map(norm).filter(Boolean);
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
const familyUse={
'X-T':'ရှုခင်း၊ ခရီးသွားနဲ့ လူပုံရိုက်ဖို့',
'X-Pro / X-E':'လမ်းပေါ်က ဘဝနဲ့ နေ့စဉ်အခိုက်အတန့်တွေကို မှတ်တမ်းတင်ဖို့',
'X-H / X-S':'ပွဲအခမ်းအနား၊ လှုပ်ရှားမှုနဲ့ ဗီဒီယိုရိုက်ဖို့',
'X-M / X-A':'နေ့စဉ်သုံး၊ ခရီးတိုနဲ့ လူမှုကွန်ရက်အတွက် ပုံရိုက်ဖို့',
'X100':'Lens တစ်လုံးတည်းနဲ့ လမ်းလျှောက်ရင်း ရိုက်ဖို့',
'X Compact':'ကင်မရာအပိုပစ္စည်း မသယ်ချင်တဲ့ ခရီးတွေအတွက်',
GFX:'စတူဒီယိုကြော်ငြာ၊ ပုံကြီးထုတ်မယ့် ရှုခင်းနဲ့ ရုပ်ရှင်အတွက်',
XF:'X mount နဲ့ လမ်းပေါ်က လူပုံကနေ အဝေးက တောရိုင်းတိရစ္ဆာန်အထိ ရိုက်ဖို့',
XC:'X mount နဲ့ နေ့စဉ်သုံး၊ မိသားစုနဲ့ ခရီးသွားပုံရိုက်ဖို့',
GF:'GFX နဲ့ ကုန်ပစ္စည်း၊ ဖက်ရှင်နဲ့ ဗိသုကာပုံရိုက်ဖို့',
MKX:'X mount နဲ့ ဇာတ်လမ်းတို၊ ကြော်ငြာနဲ့ မှတ်တမ်းရုပ်ရှင်ရိုက်ဖို့'
};
const seriesUse={
'X-T1 – X-T6':'ရှုခင်း၊ ခရီးသွားမှတ်တမ်းနဲ့ portrait ရိုက်ရင်း အလင်းအမှောင်ကို dial တွေနဲ့ ကိုယ်တိုင်ချိန်ချင်သူအတွက် သင့်တော်တယ်။',
'X-T10 – X-T50':'တစ်နေ့လုံး လမ်းလျှောက်ရတဲ့ မြို့တွင်းခရီးမှာ ကင်မရာကို ပေါ့ပေါ့ပါးပါး သယ်ပြီး လူပုံနဲ့ လမ်းမြင်ကွင်းတွေ ရိုက်ဖို့ ကောင်းတယ်။',
'X-T100 / X-T200':'ဓာတ်ပုံစလေ့လာရင်း မိသားစုအမှတ်တရ၊ ကော်ဖီဆိုင်နဲ့ ခရီးသွားပုံတွေ ရိုက်ဖို့ သင့်တော်တယ်။',
'X-Pro':'ဈေးထဲ၊ လမ်းဆုံနဲ့ လူစည်ကားတဲ့ပွဲတွေမှာ optical viewfinder ကနေ ဘောင်အပြင်ကိုပါ မြင်ရလို့ လူဝင်လာမယ့်အချိန်ကို ကြိုစောင့်ရိုက်နိုင်တယ်။',
'X-E':'မြို့ဟောင်းလမ်းကြား၊ ဆိုင်ခန်းနဲ့ နေ့စဉ်ဘဝကို မှတ်တမ်းတင်ဖို့ သင့်တော်တယ်။ ခရီးသွားရင် သေးငယ်တဲ့ prime lens နဲ့ တွဲသုံးကြည့်ပါ။',
'X-H':'ပွဲနဲ့ ကြော်ငြာရိုက်ကူးရေးအတွက် သင့်တော်တယ်။ အားကစားနဲ့ ငှက်ပျံတာကို ဖမ်းချင်ရင် X-H2S၊ ကုန်ပစ္စည်းအသေးစိတ်ကို ဖြတ်ယူချင်ရင် X-H2 ကို ကြည့်ပါ။',
'X-S':'တစ်ယောက်တည်း vlog ရိုက်တာ၊ စားပွဲပေါ်မှာ ပစ္စည်းစမ်းပြတာနဲ့ စကားပြောဗီဒီယိုတွေအတွက် လှည့်ကြည့်နိုင်တဲ့ မျက်နှာပြင်က အသုံးဝင်တယ်။',
'X-M':'X-M1 က နေ့စဉ်ဓာတ်ပုံနဲ့ ခရီးမှတ်တမ်းအတွက် ကောင်းတယ်။ X-M5 က Reel၊ TikTok နဲ့ လမ်းလျှောက်ရင်းပြောတဲ့ vlog တွေအတွက် သင့်တော်တယ်။',
'X-A':'သူငယ်ချင်းတွေနဲ့ အပြင်ထွက်တဲ့အခါ လူပုံ၊ အစားအသောက်နဲ့ ဆိုင်အပြင်အဆင်တွေ ရိုက်ဖို့ လွယ်ကူတယ်။',
'X100 series':'35mm နဲ့ မြင်ကွင်းဆင်တူလို့ လမ်းဘေးဈေးသည်နဲ့ သူ့ဆိုင်ခန်းကို တစ်ဘောင်တည်းမှာ ဖော်ပြချင်တဲ့အခါ သုံးကြည့်ပါ။',
'X half':'ဒေါင်လိုက်ခရီးမှတ်တမ်းနဲ့ ဓာတ်ပုံနှစ်ပုံတွဲ ဇာတ်လမ်းလေးတွေအတွက် ကောင်းတယ်။ ဆိုင်အပြင်ပုံနဲ့ ဆိုင်ထဲက အသေးစိတ်ပုံကို တွဲရိုက်ကြည့်ပါ။',
Compact:'လမ်းမြင်ကွင်းကျယ်အတွက် X70 သို့မဟုတ် XF10၊ ခရီးမှာ အနီးအဝေးပြောင်းရိုက်ဖို့ X10၊ X20 သို့မဟုတ် X30 ကို ရွေးကြည့်ပါ။',
'GFX Cinema':'ဇာတ်ကား၊ တေးဗီဒီယိုနဲ့ ကြော်ငြာရိုက်ကွင်းမှာ အလင်း၊ focus နဲ့ ကင်မရာလှုပ်ရှားမှုကို ကြိုတင်စီစဉ်ပြီး ရိုက်ဖို့ သင့်တော်တယ်။',
'GFX 100':'အလှကုန်ဘူးပေါ်က စာလုံး၊ အဝတ်အထည်ရဲ့ အမျှင်နဲ့ ရှုခင်းအသေးစိတ်တွေကို ပုံကြီးထုတ်ပြချင်တဲ့အခါ သုံးပါ။',
'GFX 50':'စတူဒီယိုမှာ အလင်းချိန်ပြီး ရိုက်တဲ့ လူပုံ၊ လက်ဝတ်ရတနာနဲ့ ငြိမ်နေတဲ့ ကုန်ပစ္စည်းပုံတွေအတွက် သင့်တော်တယ်။',
'GFX RF':'မြင်ကွင်းကျယ် fixed lens နဲ့ မြို့ပြအဆောက်အအုံ၊ လမ်းမနဲ့ ပတ်ဝန်းကျင်ပါဝင်တဲ့ ခရီးသွားပုံတွေ ရိုက်ဖို့ ကောင်းတယ်။',
'Wide angle':'နေရာကျဉ်းတဲ့ showroom ထဲမှာ ဆိုင်အပြင်အဆင်တစ်ခုလုံးကို ပြချင်တဲ့အခါနဲ့ တောင်တန်းရှုခင်းကျယ် ရိုက်တဲ့အခါ သုံးပါ။',
Standard:'ကော်ဖီဆိုင်ထဲက လူပုံ၊ စားပွဲပေါ်က skincare ဘူးနဲ့ နေ့စဉ်ဘဝကို သဘာဝကျကျ ရိုက်ဖို့ ကောင်းတယ်။',
'Standard zoom':'ပွဲတစ်ပွဲမှာ နေရာတစ်ခုလုံးနဲ့ လူတစ်ယောက်ချင်းကို lens မလဲဘဲ အလှည့်ကျရိုက်ဖို့ ကောင်းတယ်။',
Telephoto:'စင်ပေါ်က ဖျော်ဖြေသူကို အဝေးကနေ ရိုက်တာနဲ့ နောက်ခံရှုပ်တဲ့နေရာမှာ လူပုံကို သီးသန့်ပေါ်လွင်စေဖို့ သုံးပါ။',
'Super telephoto':'ကွင်းဘေးကနေ အားကစားသမားကို ရိုက်တာ၊ အဝေးက ငှက်နဲ့ တောရိုင်းတိရစ္ဆာန်တွေကို ရိုက်တာအတွက် သင့်တော်တယ်။',
Macro:'နှုတ်ခမ်းနီထိပ်၊ serum အစက်နဲ့ အသားအရည်ပေါ်က texture လို အသေးစိတ်တွေကို အနီးကပ်ပြဖို့ သုံးပါ။',
Cinema:'ဇာတ်လမ်းနဲ့ ကြော်ငြာထဲမှာ လူတစ်ယောက်ကနေ နောက်တစ်ယောက်ဆီ focus တဖြည်းဖြည်း ပြောင်းပြတဲ့အခါ သုံးကြည့်ပါ။',
'Tilt-shift':'အဆောက်အအုံရဲ့ ဒေါင်လိုက်မျဉ်းတွေ တည့်စေဖို့ shift ကို သုံးပါ။ စားပွဲပေါ်က ပစ္စည်းတန်းတစ်လျှောက် ကြည်လင်စေဖို့ tilt ကို ချိန်ပါ။',
Converter:'ငှက်နဲ့ အားကစားသမားကို ပိုနီးသလို ရိုက်ချင်တဲ့အခါ သုံးပါ။ ကိုက်ညီတဲ့ telephoto lens နဲ့သာ တွဲသုံးနိုင်ပြီး အလင်းဝင်အား လျော့မယ်။'
};
function useLabel(title,description){return '<span class="useLabel">'+esc(title)+'<span lang="my">'+esc(description)+'</span></span>'}
function tree(){
 const ids=unique(items.map(o=>o.g));
 return ids.map((g,i)=>{
  const arr=items.filter(o=>o.g===g),sub=unique(arr.map(o=>o.s));
  return '<details class="treebox" '+(!i||ids.length<=3?'open':'')+'><summary>'+icon('chev')+useLabel(g,familyUse[g])+'<small>'+arr.length+'</small></summary>'+sub.map((s,j)=>{
   const match=arr.filter(o=>o.s===s);
   return '<details data-series="'+esc(g+'|'+s)+'" '+((!j&&!i)||items.length<=18?'open':'')+'><summary>'+icon('chev',16)+useLabel(s,seriesUse[s])+'<small>'+match.length+'</small></summary><div class="leaves"></div></details>'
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

 return Object.fromEntries(Object.entries(a).filter(([k,v])=>v))
}
function detail(o){
 let selected=both().includes(o.id);
 let content='<div class="focus"><div class="photo">'+photo(o)+'<small>© Fujifilm · '+(o.y||'Year unknown')+'</small></div><div><div class="crumb">'+esc(o.g+'  /  '+o.s)+'</div><h3>'+esc(o.n)+'</h3>'+(o.a?'<p class="small">'+esc(o.a.join(' · '))+'</p>':'')+'<p lang="my">'+esc(o.d)+'</p><div class="tags">'+o.u.map(z=>'<span>'+esc(z)+'</span>').join('')+'</div></div></div>';
 content+='<dl class="specs">'+Object.entries(info(o)).map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>';
 if(o.v&&o.v!=='Stills only')content+='<div class="small">Video mode တစ်မျိုးကို နမူနာပြထားပါတယ်။ Frame rate၊ crop နဲ့ codec က ရွေးထားတဲ့ recording mode အလိုက် ကွာနိုင်ပါတယ်။</div>';
 if(o.s==='VR / Spatial'||o.ty==='Extender'||o.g.includes('Cinema'))content+='<p class="small">အတိအကျ ကိုက်ညီမှုကို မော်ဒယ်ခွဲ၊ mount နဲ့ firmware အလိုက် မူရင်းစာမျက်နှာမှာ စစ်ပါ။</p>';
 content+='<div class="actions">'+(both().length>=3&&!selected?btn('compare','','Manage comparison','action'):btn('detail-add',o.id,icon(selected?'check':'plus',17)+(selected?'Remove from compare':'Add to compare'),'action'))+btn('mount',o.id,'Mount guide','outline')+link(o.url,'Fujifilm reference')+(o.pdf?link(o.pdf,'Specification link'):'')+'</div>';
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
let cameraChoice='x-t5',lensChoice='xf33mmf14-r-lm-wr';
function compatibility(c,l){
if(c.m==='Fixed')return ['no','Built-in lens',c.n+' မှာ lens အသေပါလို့ ဖြုတ်လဲလို့ မရပါဘူး။'];
if(c.m!==l.m)return ['no','Different mounts',c.m+' mount ကိုယ်ထည်မှာ '+l.m+' mount lens ကို တိုက်ရိုက်တပ်လို့ မရပါဘူး။'];
if(l.ty==='Teleconverter')return ['warn','Requires a compatible lens','Mount တူပေမယ့် teleconverter ကို သီးသန့်သုံးလို့ မရပါဘူး။ တွဲသုံးမယ့် lens မော်ဒယ်ကို အောက်က link မှာ စစ်ပါ။'];
return ['yes','Direct fit · '+l.m+' mount','တိုက်ရိုက်တပ်နိုင်ပါတယ်။ '+(l.g==='MKX'||l.s==='Tilt-shift'?'Manual focus သုံးပါ။':'AF၊ stabilization နဲ့ အခြားလုပ်ဆောင်ချက်တွေကို firmware အလိုက် ပြန်စစ်ပါ။')]
}



















function verdict(){
 const c=lookup.get(cameraChoice),l=lookup.get(lensChoice);
 const [cls,title,desc]=compatibility(c,l);
 $('#verdict').innerHTML='<strong class="'+cls+'">'+esc(title)+'</strong><p>'+esc(desc)+'</p>'+link(c.url,'Camera specs')+' &nbsp; · &nbsp; '+link(l.url,'Lens specs')
}
function mount(o){
 if(!cameraChoice)cameraChoice='x-t5';if(!lensChoice)lensChoice='xf33mmf14-r-lm-wr';
 if(o){if(o.ln)lensChoice=o.id;else cameraChoice=o.id}
 let body='<div class="prose"><div class="matcher"><div class="twin"><label>Camera<select id="mountC">'+chooseRows(catalog.c,cameraChoice,'Choose a camera')+'</select></label><label>Lens<select id="mountL">'+chooseRows(catalog.l,lensChoice,'Choose a lens')+'</select></label></div><div id="verdict" role="status"></div></div>';
body+='<h3>X mount</h3><p>X Series lens လဲနိုင်တဲ့ ကင်မရာတွေမှာ XF၊ XC နဲ့ MKX ကို သုံးပါ။ 23mm တပ်ရင် full-frame 35mm ဝန်းကျင်နဲ့ မြင်ကွင်းဆင်တူပါတယ်။</p><h3>G mount</h3><p>GFX lens လဲနိုင်တဲ့ body တွေမှာ GF ကို သုံးပါ။ 63mm က full-frame 50mm ဝန်းကျင်နဲ့ တူပါတယ်။ Video crop နဲ့ aspect ratio အလိုက် မြင်ကွင်း ပြောင်းနိုင်ပါတယ်။</p><h3>Lens codes</h3><p>R · Aperture ring<br>LM · Linear motor<br>OIS · Optical image stabilization<br>WR · Weather resistant<br>PZ · Power zoom<br>T/S · Tilt and shift<br>TC · Teleconverter</p></div>';




 dialog('Mount guide',body,'mount');verdict()
}

function sources(){dialog('Sources & coverage','<section class="prose"><h3>Fujifilm X Series & GFX</h3><p>၂၀၁၁ မှ ၂၀၂၆ အတွင်း မိတ်ဆက်ခဲ့တဲ့ ရွေးချယ်ထားသော digital camera ၆၁ မျိုးနဲ့ lens၊ teleconverter ၇၃ မျိုး ပါဝင်ပါတယ်။ FinePix စီးရီးတစ်ခုလုံး၊ Instax၊ film camera နဲ့ third-party lens တွေ မပါပါဘူး။</p><p>နှစ်ကို မိတ်ဆက်ချိန် သို့မဟုတ် စတင်ရောင်းချချိန်အလိုက် ဖော်ပြထားပါတယ်။ Firmware အလိုက် film simulation စာရင်း ပြောင်းနိုင်ပါတယ်။ အသုံးပြုပုံတွေက အကြံပြုချက်တွေ ဖြစ်ပါတယ်။</p><p>Product images and technical references © FUJIFILM. Independent guide.</p>'+['cameras','lenses','cameras/x100vi','lenses/xf33mmf14-r-lm-wr'].map((z,i)=>link('https://www.fujifilm-x.com/global/products/'+z+'/', ['Camera index','Lens index','Camera cover · X100VI','Lens cover · XF33mm'][i])).join('<br>')+'</section>','sources')}
function film(){dialog('Film looks','<section class="prose"><p>JPEG သို့မဟုတ် simulation ထည့်ပြီး ရိုက်မယ့် video အတွက် စမ်းကြည့်နိုင်တဲ့ setting တွေပါ။ ကိုယ့်မော်ဒယ်မှာ ပါတဲ့ mode ကို ရွေးပါ။</p>'+[
['Classic Chrome','သဘာဝအလင်းနဲ့ လမ်းပေါ်က လူနေမှုဘဝကို ရိုက်ဖို့ အရောင်ငြိမ်တဲ့ look ပါ။ နေ့ခင်းမှာ Daylight WB၊ Highlight −1၊ Color −1 နဲ့ စမ်းပါ။','#b69c72'],
['Classic Neg.','အရိပ်နက်နက်နဲ့ အရောင်ကွဲတဲ့ ခေတ်ဟောင်းပုံစံအတွက် ညနေစောင်းမှာ ရိုက်ကြည့်ပါ။ Grain Weak၊ Highlight −1 နဲ့ စပြီး မျက်နှာပေါ် အရိပ်မကျအောင် နေရာရွှေ့ပါ။','#a3b695'],
['ETERNA / Cinema','Short film နဲ့ ခရီးသွားဗီဒီယိုတွေအတွက် contrast ပျော့ပါတယ်။ 25p၊ 1/50s နဲ့ စပြီး အခန်းထဲက အလင်းအလိုက် WB ကို ပုံသေထားပါ။ နေပြင်းရင် ND filter သုံးပါ။','#db996a'],
['Nostalgic Neg.','ပူနွေးတဲ့ နေရောင်ကို အသားပေးချင်ရင် နောက်ဘက်က နေဝင်အလင်းနဲ့ ရိုက်ပါ။ Highlight −1 နဲ့ စပြီး အဖြူထည်ပေါ်က အသေးစိတ် ကျန်မကျန် စစ်ပါ။','#eed097'],
['ACROS','အဖြူအမည်း portrait မှာ ပြတင်းပေါက်အလင်းကို ဘေးတိုက်သုံးပါ။ Shadow +1 နဲ့ မျက်နှာအချိုးကို ပေါ်လွင်စေပြီး အရိပ်နက်လွန်းရင် 0 ပြန်ထားပါ။','#ccc']
].map(([h,v,c])=>'<h3 style="border-left:5px solid '+c+';padding-left:12px">'+h+'</h3><p>'+v+'</p>').join('')+'</section>','film')}













function csv(){
 if(!items.length)return;
 const keys=unique(items.flatMap(o=>Object.keys(info(o))));
 const data=[['Model','Other names',...keys,'Use cases','Description (Myanmar)','Fujifilm reference','Specification link'],...items.map(o=>{
  const a=info(o);return [o.n,(o.a||[]).join(' / '),...keys.map(k=>a[k]),o.u.join(', '),o.d,o.url,o.pdf]
 })];
 const raw=data.map(r=>r.map(x=>{let s=String(x??'');if(/^[=+@\-\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}).join(',')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',raw],{type:'text/csv;charset=utf-8;'}));
 a.download='Fujifilm-'+(isLens()?'Lenses':'Cameras')+'-'+items.length+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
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
 switch(op){case 'film':film();break;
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
modal.addEventListener('close',()=>{dialogType='';$('#body').innerHTML='';if(!cameraChoice)cameraChoice='x-t5';if(!lensChoice)lensChoice='xf33mmf14-r-lm-wr'});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
updateHero();filterBar();render();