// Announcement years, indexed by the stable lens catalogue ID.
const yearList = [
  26,20,17,17,23,14,22,24,23,24,
  16,22,13,17,15,20,13,25,24,14,
  25,16,21,13,23,16,17,26,26,19,
  21,20,18,21,15,21,15,19,13,21,
  21,23,16,16,21,16,13,16,24,17,
  15,25,17,19,23,18,26,19,26,12,
  22,19,12,24,10,13,13,18,10,13,
  11,19,22,22,10,13,11,11,12,11,
  16,16,11,13,10,15,15,13,13,6,6,6
];
const lensYear = m=>2000+yearList[Number(m.id.slice(1))];
const keyOf=m=>typeof m.id==='number'?'c'+m.id:m.id;
const inventory=new Map([...models,...LENS_DATA].map(m=>[keyOf(m),m]));
const compareSet={c:[],l:[]};
const byDate={c:true,l:true};
const activeKind=()=>$('cameraPage').hidden?'l':'c';
const yearOf=m=>String(m.year||lensYear(m));
const headingFor=k=>k==='c'?'cameras':'lenses';
const caption=m=>m.year?[m.group,m.mp,m.video].join(' · '):[m.mount,m.tier,m.range].join(' · ');
const mark=k=>compareSet[k[0]].includes(k);
const pickButton=k=>'<button class="btn pick" data-pick="'+k+'" aria-pressed="'+mark(k)+'" aria-label="Compare '+esc(inventory.get(k).name)+'">'+(mark(k)?'✓ Added':'+ Compare')+'</button>';
function historyList(rows,k){
 const groups=new Map();
 for(const m of rows){
  const year=yearOf(m).match(/\d{4}/)?.[0]||'Other';
  if(!groups.has(year))groups.set(year,[]);
  groups.get(year).push(m);
 }
 const years=[...groups.keys()].sort((x,y)=>x==='Other'?1:y==='Other'?-1:byDate[k]?y-x:x-y);
 const label=k==='c'?'နှစ်အပိုင်းအခြားပါတဲ့ မော်ဒယ်အုပ်စုတွေကို ပထမနှစ်မှာ ပြထားပါတယ်။':'Lens မိတ်ဆက်နှစ်အလိုက် စီထားပါတယ်။ ဒေသအလိုက် စတင်ရောင်းချချိန် ကွာနိုင်ပါတယ်။';
 return '<div class="chronoTools"><span lang="my">'+label+'</span><select aria-label="Timeline order" data-order="'+k+'"><option value="new">Newest first</option><option value="old" '+(!byDate[k]?'selected':'')+'>Oldest first</option></select></div>'+
 years.map(y=>'<section class="yr"><h3>'+y+'<small>'+groups.get(y).length+' entries</small></h3><div>'+groups.get(y).map(m=>{
  const id=keyOf(m);
  return '<div class="yrRow"><button class="yrModel" '+(k==='c'?'data-id':'data-lens')+'="'+m.id+'">'+photo(id,m.name)+'<span><strong>'+esc(m.name)+'</strong><small>'+esc(yearOf(m))+' · '+esc(caption(m))+'</small>'+photoNote(id,m.name)+'</span></button>'+pickButton(id)+'</div>'
 }).join('')+'</div></section>').join('');
}
document.addEventListener('change',e=>{
 const k=e.target.dataset.order;
 if(!k)return;
 byDate[k]=e.target.value==='new';
 k==='c'?render():renderLens();
});
function syncCompare(){
 $('cmpN').textContent=compareSet[activeKind()].length;
 document.querySelectorAll('[data-pick]').forEach(b=>{
  const picked=mark(b.dataset.pick);
  b.textContent=picked?'✓ Added':'+ Compare';
  b.setAttribute('aria-pressed',picked);
 });
}
function compareRows(k){
 return k==='c'?[['Introduced',m=>m.year],['Family',m=>m.family],['Series',m=>m.group],['Sensor',m=>m.sensor],['Resolution',m=>m.mp],['Video',m=>m.video],['Lens system',m=>m.mount],['Use',m=>m.description],['Series purpose',m=>m.why]]:
 [['Introduced',lensYear],['Coverage',m=>lensLabel('mount',m.mount)],['Series',m=>lensLabel('tier',m.tier)],['Type',m=>m.type],['Focal length',m=>m.name.match(/[0-9.-]+mm/)?.[0]||m.name.split(' ')[0]],['Max aperture',m=>m.name.match(/F[0-9.-]+/)?.[0]||'—'],['Category',m=>m.range],['Use',m=>m.description],['ရိုက်ကူးပုံ',m=>useNotes.range[m.range]]];
}
function drawCompare(){
 const k=activeKind(), selected=compareSet[k], list=selected.map(id=>inventory.get(id));
 $('cmpTitle').textContent='Compare '+headingFor(k)+' · '+selected.length+'/3';
 const options=(k==='c'?models:LENS_DATA).filter(m=>!mark(keyOf(m))).sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true}));
 $('picker').innerHTML=(list.length<3?'<select id="addChoice" aria-label="Choose another model"><option value="">+ Choose '+(k==='c'?'a camera':'a lens')+'</option>'+options.map(m=>'<option value="'+keyOf(m)+'">'+esc(m.name)+'</option>').join('')+'</select>':'')+
 (list.length?'<button class="btn" id="clearCmp">Clear all</button>':'');
 $('cmpBody').innerHTML=(list.length<2?'<p lang="my">နှိုင်းယှဉ်ကြည့်ဖို့ '+(list.length?'နောက်ထပ် မော်ဒယ်တစ်ခု':'မော်ဒယ် ၂ ခု သို့မဟုတ် ၃ ခု')+' ရွေးပါ။</p>':'')+
 (list.length?'<div class="cmpScroll" tabindex="0"><table style="--cols:'+list.length+'"><thead><tr><th>Model</th>'+list.map(m=>'<th>'+photo(keyOf(m),m.name)+'<strong>'+esc(m.name)+'</strong>'+photoNote(keyOf(m),m.name)+'<button class="rm" data-pick="'+keyOf(m)+'" aria-label="Remove '+esc(m.name)+'">Remove</button></th>').join('')+'</tr></thead><tbody>'+compareRows(k).map(([label,fn])=>{
 const cells=list.map(fn);return '<tr class="'+(new Set(cells).size>1?'diff':'')+'"><th scope="row">'+label+'</th>'+cells.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>'
 }).join('')+'</tbody></table></div>':'');
 if($('addChoice'))$('addChoice').onchange=e=>{if(e.target.value)changeChoice(e.target.value)};
 if($('clearCmp'))$('clearCmp').onclick=()=>{selected.length=0;syncCompare();drawCompare()};
}
function openCompare(){
 $('details').close();drawCompare();
 if(!$('cmp').open)$('cmp').showModal();
}
function changeChoice(id){
 const selected=compareSet[id[0]];
 if(mark(id))selected.splice(selected.indexOf(id),1);
 else if(selected.length<3)selected.push(id);
 else {openCompare();$('limitNote').hidden=false;return}
 $('limitNote').hidden=true;syncCompare();if($('cmp').open)drawCompare();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-pick]');
 if(b)changeChoice(b.dataset.pick);
 if(e.target.closest('#camTab,#lensTab'))syncCompare();
 if(e.target.closest('[data-open-compare]'))openCompare();
});
$('closeCmp').onclick=()=>$('cmp').close();
$('cmp').onclose=()=>$('limitNote').hidden=true;
function detailTools(m){
 $('detail').querySelector('h2').insertAdjacentHTML('afterend','<div class="detailActions">'+pickButton(keyOf(m))+'<button class="btn" data-open-compare>View comparison</button></div>');
}
syncCompare();
if(location.hash==='#timeline')document.querySelector('[data-view=years]').click();
if(location.hash==='#lens-timeline'){showPage('lens');$('lensTimelineTab').click()}
