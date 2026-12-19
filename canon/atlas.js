'use strict';

const order={c:['EOS R','EOS DSLR','EOS M','PowerShot & IXUS','Cinema EOS','Camcorders','Film cameras','Movie cameras','Video archive'],l:['RF','RF-S','EF','EF-S','EF-M','Cinema lenses','Extenders','New FD','FD','FL','Canon R','S series','Special lenses']};
const feature='dslr910 ml917 dslr913 dslr901 dslr906 dslr907 r8ii r6v dslr915 dslr905 dslr899 dslr902 dslr908 dslr894 dslr895 dslr880 dslr890 dslr877 dslr849 dslr887 dslr853 dslr891 dslr866 dslr828 dslr897 dcc914 dcc884 cesc918 cesc900 cesc911 rf485 rf486 rf498 rf508 rf484 rf482 rf471 rf473 rf497 rf14 rf551 rf544 rf554 rfpz rffish rf510 rf514 rf515 rf529'.split(' ');
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[^a-z0-9\u1000-\u109f]+/g,'');
const idSort=(a,b)=>a.n.localeCompare(b.n,'en',{numeric:true});
const newer=(a,b)=>(b.y||0)-(a.y||0)||idSort(a,b);
for(const o of DB){
 const rank=feature.indexOf(o.id);
 o.rank=rank<0?200+order[o.ln?'l':'c'].indexOf(o.g):rank;
 let alias=o.n.replace(/Mark III\b/gi,'3').replace(/Mark II\b/gi,'2').replace(/Mark IV\b/gi,'4');
 o.key=[o.n,alias,alias.replace(/(\d)(\d)$/,'$1 mk$2'),...(o.a||[]),o.g,o.s,o.m,o.f,o.p,o.v,o.ty,o.fo,o.ap,o.l,...o.u,o.d].filter(Boolean).map(norm).join(' ');
}
const catalog={c:DB.filter(x=>!x.ln),l:DB.filter(x=>x.ln)};
Object.values(catalog).forEach(r=>r.sort((a,b)=>a.rank-b.rank||newer(a,b)));

const lensFamilies={"RF": "EOS R စနစ်နဲ့ ကြော်ငြာ၊ မင်္ဂလာပွဲ၊ လူပုံနဲ့ အားကစား ရိုက်ဖို့။ ရိုက်မယ့်အကွာအဝေးအလိုက် အောက်မှာ ရွေးပါ။", "RF-S": "APS-C EOS R ကိုယ်ထည်နဲ့ ခရီးသွားပုံ၊ ဆိုင်တွင်း vlog နဲ့ နေ့စဉ်ဗီဒီယို ရိုက်ဖို့။", "EF": "EOS ဖလင်ကင်မရာနဲ့ DSLR တွေမှာ စတူဒီယိုလူပုံ၊ ပွဲမှတ်တမ်းနဲ့ တောရိုင်းတိရစ္ဆာန် ရိုက်ဖို့။", "EF-S": "ကိုက်ညီတဲ့ APS-C DSLR နဲ့ အခန်းတွင်းပုံ၊ ခရီးမှတ်တမ်းနဲ့ ကုန်ပစ္စည်းအနီးကပ်ပုံ ရိုက်ဖို့။", "EF-M": "EOS M နဲ့ မြို့တွင်းလမ်းလျှောက်ရင်း ဓာတ်ပုံ၊ စားသောက်ဆိုင် review နဲ့ vlog ရိုက်ဖို့။", "Cinema lenses": "ရုပ်ရှင်၊ ကြော်ငြာနဲ့ ပွဲမှတ်တမ်းမှာ focus နဲ့ ဘောင်အကျယ်ကို ရိုက်ချက်အလိုက် ထိန်းချုပ်ဖို့။", "Extenders": "အဝေးက ငှက်နဲ့ အားကစားသမားကို ဘောင်ထဲ ပိုကြီးစေဖို့။ ကိုက်ညီတဲ့ lens နဲ့သာ တွဲသုံးရပြီး အလင်းဝင်အား လျော့ပါမယ်။", "New FD": "ဖလင် SLR နဲ့ လူပုံ၊ လမ်းမြင်ကွင်းနဲ့ ခရီးမှတ်တမ်းတွေကို ကိုယ်တိုင် focus ချိန်ပြီး ရိုက်ဖို့။", "FD": "ဖလင်ကင်မရာနဲ့ နေ့စဉ်ဘဝ၊ ရှုခင်းနဲ့ အဆောက်အအုံပုံ ရိုက်ဖို့။ ဗီဒီယိုမှာ adapter သုံးမယ်ဆိုရင် mount ကို စစ်ပါ။", "FL": "ဖလင် SLR အဟောင်းနဲ့ ငြိမ်နေတဲ့ ပစ္စည်း၊ ရှုခင်းနဲ့ လူပုံတွေကို အချိန်ယူပြီး focus ချိန်ရိုက်ဖို့။", "Canon R": "အစောပိုင်း Canon SLR တွေနဲ့ ရှုခင်း၊ လမ်းပေါ်ကဘဝနဲ့ အဝေးကမြင်ကွင်း ရိုက်ဖို့။ ဒီ R mount ဟာ ယနေ့ EOS R ရဲ့ RF mount နဲ့ ကွဲပါတယ်။", "S series": "သက်ဆိုင်ရာ rangefinder ဖလင်ကင်မရာနဲ့ မြို့ပြလမ်းမြင်ကွင်း၊ အဆောက်အအုံနဲ့ လူပုံ ရိုက်ဖို့။", "Special lenses": "အလွန်သေးတဲ့ အရာတွေကို ချဲ့ရိုက်ဖို့နဲ့ သီးသန့်ဖလင်ကင်မရာစနစ်တွေမှာ သုံးဖို့။ မတပ်ခင် မော်ဒယ်ကို စစ်ပါ။"}, lensCases={"Ultra-wide": "အခန်းကျဉ်းထဲက showroom တစ်ခုလုံး၊ တောင်တန်းနဲ့ ညကောင်းကင်ကို ကျယ်ကျယ်ရိုက်ဖို့။ လူပါရင် ဘောင်အစွန်းကနေ ခွာထားပါ။", "Wide angle": "လမ်းဘေးဈေးသည်နဲ့ ဆိုင်ခန်းကို တစ်ဘောင်တည်းထည့်ဖို့၊ ခရီးသွား vlog မှာ ပတ်ဝန်းကျင်ပါ ပြဖို့။", "Standard prime": "ကော်ဖီဆိုင်မှာ လူပုံ၊ စားပွဲပေါ်က အလှကုန်နဲ့ အစားအသောက် ရိုက်ဖို့။ ဘောင်အကျယ်ပြောင်းချင်ရင် ကင်မရာကို ရှေ့နောက်ရွှေ့ပါ။", "Standard zoom": "ဆိုင်ဖွင့်ပွဲမှာ အဖွဲ့လိုက်ပုံကနေ ဖဲကြိုးဖြတ်တဲ့ လက်အထိ lens မလဲဘဲ ဘောင်ပြောင်းရိုက်ဖို့။", "Telephoto": "စင်ပေါ်က ဖျော်ဖြေသူကို ပရိသတ်ကြားကနေ ရိုက်ဖို့နဲ့ နောက်ခံရှုပ်တဲ့နေရာမှာ လူတစ်ယောက်ကို သီးသန့်ဘောင်ချဖို့။", "Super telephoto": "ကွင်းဘေးကနေ ဘောလုံးသမားကို အနီးကပ်ပုံရဖို့၊ ငှက်တွေကို အဝေးကနေ စောင့်ရိုက်ဖို့။ လှုပ်ရှားမှုကို ဖမ်းဖို့ shutter speed မြှင့်ပါ။", "Macro": "Serum အစက်၊ နှုတ်ခမ်းနီထိပ်နဲ့ ဘူးပေါ်က စာလုံးသေးတွေကို အနီးကပ်ပြဖို့။ အလင်းကို ဘေးတိုက်ပေးပြီး မျက်နှာပြင်အနုအကြမ်းကို ဖော်ပြပါ။", "All-in-one zoom": "ခရီးသွားရင်း ရှုခင်းကျယ်ကနေ အဝေးက ဘုရားစေတီအထိ lens တစ်လုံးတည်းနဲ့ အမြန်ပြောင်းရိုက်ဖို့။", "Fisheye": "Skateboard လှုပ်ရှားမှု၊ တေးဗီဒီယိုနဲ့ ဖန်တီးမှုပုံတွေမှာ အစွန်းတွေကို တမင်ကွေးပြချင်တဲ့အခါ သုံးပါ။", "VR / Spatial": "ခရီးစဉ်နဲ့ showroom ခရီးတိုကို အနက်အကွာအဝေး ခံစားရတဲ့ ဗီဒီယိုအဖြစ် ရိုက်ဖို့။ ကင်မရာနဲ့ တည်းဖြတ် software ကိုက်ညီမှု စစ်ပါ။", "Tilt-shift": "အဆောက်အအုံပုံမှာ ဒေါင်လိုက်မျဉ်းတွေ တည့်စေဖို့ shift ကို သုံးပါ။ စားပွဲပေါ်က ကုန်ပစ္စည်းတန်းတစ်လျှောက် ဆုံချက်ပြင်ကို tilt နဲ့ ချိန်ပါ။", "CINE-SERVO": "ဖျော်ဖြေပွဲ၊ အားကစားနဲ့ မှတ်တမ်းရုပ်ရှင်မှာ ရိုက်နေစဉ် အနီးအဝေးကို servo နဲ့ ချောချောမွေ့မွေ့ ပြောင်းဖို့။", "Cinema primes": "ဇာတ်လမ်းတိုနဲ့ ကြော်ငြာမှာ ရိုက်ချက်တစ်ခုစီအတွက် ကင်မရာနေရာကို ကြိုရွေးပြီး သရုပ်ဆောင်နဲ့ နောက်ခံကြား focus ပြောင်းဖို့။", "Cinema zooms": "အင်တာဗျူးနဲ့ ရိုက်ချိန်ကန့်သတ်ထားတဲ့ ကြော်ငြာမှာ ကင်မရာမရွှေ့ဘဲ ရိုက်ချက်အကျယ်ကို အမြန်ပြောင်းဖို့။", "T80 autofocus": "Canon T80 နဲ့ မိသားစုအမှတ်တရပုံတွေ ရိုက်ရင်း အစောပိုင်း autofocus စနစ်ကို စမ်းသုံးဖို့။", "Special macro": "ပိုးမွှားမျက်လုံး၊ ပန်းဝတ်မှုန်နဲ့ အထည်အမျှင်တွေကို ချဲ့ရိုက်ဖို့။ သက်ဆိုင်ရာ bellows နဲ့ အလင်းပေးစနစ်ကို ပြင်ဆင်ပါ။", "EX lenses": "ကိုက်ညီတဲ့ EX ဖလင်ကင်မရာမှာ ရှေ့ lens အပိုင်းလဲပြီး လမ်းမြင်ကွင်းကနေ လူပုံအထိ ပြောင်းရိုက်ဖို့။", "Special purpose": "သီးသန့်စနစ်နဲ့ မှတ်တမ်းပုံရိုက်ဖို့။ E50mm ရဲ့ တပ်ဆင်ပုံနဲ့ သက်ဆိုင်ရာကင်မရာကို မူရင်းစာမျက်နှာမှာ စစ်ပါ။", "RF extenders": "RF စနစ်အတွက် ကိုက်ညီတဲ့ telephoto lens နဲ့ တွဲပြီး အဝေးက အရာကို ချဲ့ရိုက်ဖို့။ 1.4× ဆိုရင် အလင်း ၁ ဆင့်၊ 2× ဆိုရင် ၂ ဆင့် လျော့မယ်။", "EF extenders": "EF စနစ်အတွက် ကိုက်ညီတဲ့ telephoto lens နဲ့ တွဲပြီး အဝေးက အရာကို ချဲ့ရိုက်ဖို့။ 1.4× ဆိုရင် အလင်း ၁ ဆင့်၊ 2× ဆိုရင် ၂ ဆင့် လျော့မယ်။", "FD extenders": "FD စနစ်အတွက် ကိုက်ညီတဲ့ telephoto lens နဲ့ တွဲပြီး အဝေးက အရာကို ချဲ့ရိုက်ဖို့။ 1.4× ဆိုရင် အလင်း ၁ ဆင့်၊ 2× ဆိုရင် ၂ ဆင့် လျော့မယ်။", "FL extenders": "FL စနစ်အတွက် ကိုက်ညီတဲ့ telephoto lens နဲ့ တွဲပြီး အဝေးက အရာကို ချဲ့ရိုက်ဖို့။ 1.4× ဆိုရင် အလင်း ၁ ဆင့်၊ 2× ဆိုရင် ၂ ဆင့် လျော့မယ်။"};

function info(o){
 const a={'Year':o.y,'Family':o.g,'Series':o.s,'Type':o.ty,'Mount':o.m,...(o.ln?{'Focal length':o.fo,'Max. aperture':o.ap,'Lens class':o.l}:{'Format':o.f,'Resolution / sensor':o.p,'Video mode':o.v}),...o.t};
 if(o.fo&&['RF-S','EF-S','EF-M','RF','EF'].includes(o.m)&&!['VR / Spatial','Fisheye'].includes(o.s))a['On APS-C (35 mm eq.)']=o.fo.replace(/[\d.]+/g,v=>Math.round(Number(v)*16)/10);
 return Object.fromEntries(Object.entries(a).filter(([k,v])=>v))
}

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

function sources(link){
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
 return '<section class="prose"><h3>Canon Camera &amp; Lens Atlas</h3><p>၂၀၂၆ ဒီဇင်ဘာ ၁၈ ရက်အထိ စစ်ဆေးထားတဲ့ Canon Camera Museum နဲ့ Canon Asia မှတ်တမ်းတွေကို အခြေခံထားပါတယ်။ ကင်မရာ ၉၁၃ မှတ်တမ်း၊ lens ၅၄၃ မှတ်တမ်းနဲ့ extender ၁၃ မှတ်တမ်း ပါပါတယ်။</p><p>Canon က တစ်မျက်နှာတည်းမှာ စုပြထားတဲ့ မော်ဒယ်ခွဲနဲ့ ဒေသအလိုက် အမည်ကွဲတွေကို တစ်ခုတည်းအဖြစ် ရေတွက်ထားပါတယ်။ ရှေ့ပြေးပုံစံ၊ ဖလင်ခေတ်နဲ့ ထုတ်လုပ်မှုရပ်ထားတဲ့ ပစ္စည်းတွေလည်း ပါပါတယ်။ နိုင်ငံတိုင်းက အရောင်ကွဲ၊ kit နဲ့ လက်ရှိအရောင်းစာရင်း အကုန်မပါဝင်ပါ။</p><p>မော်ဒယ်အချို့မှာ မျိုးဆက်တစ်ခုလုံးရဲ့ အသုံးဝင်ပုံကို မြန်မာလို ရှင်းပြထားပါတယ်။ Use case က ရိုက်ကူးမှုအတွက် အကြံပြုချက်ဖြစ်ပါတယ်။ အချက်အလက် မရတဲ့နေရာမှာ “—” ပြထားပါတယ်။ ပုံထဲမှာ တပ်ထားတဲ့ lens က kit ထဲမှာ ပါမယ်လို့ မဆိုလိုပါ။</p><h3>References &amp; photography</h3><ul>'+sources.map(([t,u])=>'<li>'+link(u,t)+'</li>').join('')+'</ul><p class="small">Independent educational reference. Product images and trademarks belong to Canon and their respective owners. Individual records link to the original Canon pages. '+link('./font-license.txt','Noto Sans Myanmar license')+'</p></section>'
}
