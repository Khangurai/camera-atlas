'use strict';

const links={
ff:["Sony Full-frame Cameras","https://electronics.sony.com/imaging/interchangeable-lens-cameras/c/full-frame"],
alpha:["Sony Alpha E-mount support","https://www.sony.com/electronics/support/interchangeable-lens-cameras-e-mount-body"],
a7:["Sony ILCE-7 family support","https://www.sony.com/electronics/support/e-mount-body-ilce-7-series"],
apsc:["Sony APS-C cameras","https://electronics.sony.com/imaging/interchangeable-lens-cameras/c/aps-c"],
a7v:["Sony α7 V","https://electronics.sony.com/imaging/interchangeable-lens-cameras/all-interchangeable-lens-cameras/p/ilce7m5-b"],
a7r:["Sony α7R VI","https://electronics.sony.com/imaging/interchangeable-lens-cameras/all-interchangeable-lens-cameras/p/ilce7rm6b"],
cinema:["Sony Cinema Line","https://electronics.sony.com/cinema-line"],
fx5:["Sony FX5","https://electronics.sony.com/imaging/cinema-line-cameras/all-cinema-line-cameras/p/ilmefx5b"],
fx2:["Sony FX2","https://electronics.sony.com/imaging/interchangeable-lens-cameras/all-interchangeable-lens-cameras/p/ilmefx2b"],
compact:["Sony Vlog & Compact Cameras","https://electronics.sony.com/imaging/c/compact-cameras"],
rx:["Sony RX family support","https://www.sony.com/electronics/support/compact-cameras-dsc-rx-series"],
rx10:["Sony RX10 V","https://electronics.sony.com/imaging/compact-cameras/all-vlog-compact-cameras/p/dscrx10m5b"],
rx1:["Sony RX1R III","https://www.sony.com/en/SonyInfo/design/gallery/RX1RIII/"],
legacy:["Sony A-mount family support","https://www.sony.com/electronics/support/interchangeable-lens-cameras-a-mount-body"],
cyber:["Sony compact camera family support","https://www.sony.com/electronics/support/digital-cameras-compact-cameras"],
handy:["Sony Handycam","https://electronics.sony.com/imaging/c/camcorders"],
pro:["Sony Professional Camcorders","https://www.sony.com/electronics/support/professional-cameras-professional-camcorders"],
compat:["Sony lens compatibility","https://www.sony.com/electronics/support/e-mount-body-nex-3-series/articles/00268906"]
};
const catalogue=[
["Alpha Full-frame","E-mount","ဓာတ်ပုံနဲ့ Video အတွက် Full-frame mirrorless system။","#9ee8c5",[
["α1 · Flagship","Resolution + speed + video အားလုံးပေါင်းထားတဲ့ professional flagship","Full-frame","E-mount","ff",[
["α1","2021","50.1 MP","8K 30p / 4K 120p","High-end hybrid; အမြန်ရိုက်ကူးမှုနဲ့ detail နှစ်မျိုးလုံး။"],
["α1 II","2024","50.1 MP","8K 30p / 4K 120p","Flagship hybrid; AI subject recognition၊ sports၊ wildlife၊ commercial.",1]]],
["α9 · Speed","Sports, action, wildlife — burst speed ကို ဦးစားပေး","Full-frame","E-mount","ff",[
["α9","2017","24.2 MP","4K 30p","Stacked sensor sports camera."],["α9 II","2019","24.2 MP","4K 30p","Sports/news workflow."],["α9 III","2023","24.6 MP","4K 120p","Global shutter၊ blackout-free 120 fps burst; အလွန်မြန်တဲ့ subject.",1]]],
["α7 · Hybrid","Photo / video မျှတ — general purpose main line","Full-frame","E-mount","a7",[
["α7","2013","24.3 MP","1080p","ပထမမျိုးဆက် full-frame E-mount hybrid။"],["α7 II","2014","24.3 MP","1080p","IBIS ထည့်သွင်းလာသော မျိုးဆက်။"],["α7 III","2018","24.2 MP","4K 30p","Classic all-rounder၊ used market တွင် အသုံးများ။"],["α7 IV","2021","33 MP","4K 60p (crop)","Higher-resolution hybrid၊ 10-bit video."],["α7 V","2025","33 MP","4K 120p (crop)","Partially stacked sensor; full-frame 4K 60p, 30fps electronic burst.",1,"a7v"]]],
["α7R · Resolution","Product photography, landscape, portraits, cropping","Full-frame","E-mount","a7",[
["α7R","2013","36.4 MP","1080p","High-resolution first generation."],["α7R II","2015","42.4 MP","4K 30p","Back-illuminated high-res sensor."],["α7R III / IIIA","2017 / 2021","42.4 MP","4K 30p","Detail + speed; A variant display revision."],["α7R IV / IVA","2019 / 2021","61 MP","4K 30p","Large files; detail-focused stills."],["α7R V","2022","61 MP","8K 24p","AI AF; landscape and commercial photography."],["α7R VI","2026","66.8 MP","8K 30p / 4K 120p","Fully stacked high-resolution sensor; up to 30fps electronic burst.",1,"a7r"]]],
["α7S · Sensitivity","Low light နှင့် video ကို ဦးစားပေး","Full-frame","E-mount","a7",[
["α7S","2014","12.2 MP","4K external","Low-light specialist; external 4K output."],["α7S II","2015","12.2 MP","4K 30p","Internal 4K recording."],["α7S III","2020","12.1 MP","4K 120p","Video-focused၊ low light နှင့် shallow depth of field.",1]]],
["α7C · Compact","Travel & everyday full-frame compact body","Full-frame","E-mount","a7",[
["α7C","2020","24.2 MP","4K 30p","Compact full-frame hybrid."],["α7C II","2023","33 MP","4K 60p (crop)","Travel၊ daily photo/video; second generation.",1],["α7CR","2023","61 MP","4K 60p","Compact high-resolution stills; C + R concept.",1]]]
]],
["Alpha APS-C","E-mount","ပိုပေါ့ပါးတဲ့ lens system၊ travel၊ entry level နှင့် hybrid။","#a9cdfd",[
["NEX · Origins","Sony E-mount ၏အစောပိုင်း APS-C mirrorless family","APS-C","E-mount","alpha",[
["NEX-3 / C3 / F3 / 3N","2010–2013","14–16 MP","Varies","Compact beginner line."],["NEX-5 / 5N / 5R / 5T","2010–2013","14–16 MP","Varies","Advanced compact mirrorless."],["NEX-6 / NEX-7","2011–2012","16–24 MP","1080p","Enthusiast EVF bodies."]]],
["α3000 / α5000","Entry-level E-mount","APS-C","E-mount","alpha",[
["α3000 / α3500","2013–2014","20 MP","1080p","DSLR-style E-mount entry bodies (market-specific)."],["α5000 / α5100","2014","20 / 24 MP","1080p","Compact viewfinder-free mirrorless."]]],
["α6000 · Compact hybrid","Beginner မှ enthusiast အထိ; 6x00 နံပါတ်တွေဟာ တစ်ခုတည်းသော generation order မဟုတ်","APS-C","E-mount","apsc",[
["α6000","2014","24.3 MP","1080p","Popular entry hybrid with EVF."],["α6300","2016","24.2 MP","4K 30p","Early internal 4K APS-C."],["α6500","2016","24.2 MP","4K 30p","IBIS-equipped older enthusiast model."],["α6100","2019","24.2 MP","4K 30p","Entry-level with improved AF.",1],["α6400","2019","24.2 MP","4K 30p","Mid-range photo/video, no IBIS.",1],["α6600","2019","24.2 MP","4K 30p","IBIS and larger battery."],["α6700","2023","26 MP","4K 120p (crop)","Modern hybrid; AI AF, IBIS, 10-bit video.",1]]]
]],
["Cinema Line","Video production","Short films၊ advertising၊ documentary မှ ရုပ်ရှင်ကြီးတွေအထိ။","#f5b684",[
["FX · Compact cinema","E-mount cinema bodies (video controls and active cooling)","Mixed","E-mount","cinema",[
["FX30","2022","Super 35 / 20.1 MP video","4K 120p (crop)","Entry cinema body; advertising, music video, narrative.",1],["FX3 / FX3A","2021 / 2025","FF / 10.2 MP video","4K 120p","Compact full-frame cinema, low light; A is hardware refresh.",1],["FX2","2025","FF / 33 MP stills","4K 60p (S35)","Cinema-stills crossover with tilting EVF.",1,"fx2"],["FX5","2026","FF / 5K stacked","5K X-OCN open gate","Open gate X-OCN; new stacked sensor. 5K120/4K240 future firmware not counted.",1,"fx5"]]],
["FX · Professional field","Pro production connectors / ND / ergonomic rigs","Full-frame","E-mount","cinema",[
["FX6","2020","10.2 MP video","4K 120p","Documentary and event cinema; variable electronic ND.",1],["FX9","2019","6K sensor","4K recording","Shoulder/field production; 6K oversampling, professional connectivity.",1]]],
["High-end cinema","Feature film, drama, VFX, production teams","Full-frame","PL / E (model-dependent)","cinema",[
["VENICE","2017","6K sensor","6K","Digital motion-picture camera system."],["VENICE 2","2021","8.6K / 6K sensor options","8K-class","High-end production, internal X-OCN.",1],["BURANO","2023","8.6K sensor","8K-class","Compact high-end cinema, stabilisation and variable ND.",1]]],
["FR7 · Remote cinema","Robotic pan/tilt/zoom studio production","Full-frame","E-mount","cinema",[
["FR7","2022","10.2 MP video","4K 120p","Remote-controlled PTZ cinema camera for live/studio workflows.",1]]]
]],
["ZV Creator","Vlogging & social","Solo creators, TikTok, YouTube, streaming — compact controls and vlogging features။","#d5bcff",[
["ZV-E · Interchangeable lenses","Creator-focused mirrorless bodies","Mixed","E-mount","apsc",[
["ZV-E10","2021","APS-C / 24.2 MP","4K 30p","Budget interchangeable-lens creator camera."],["ZV-E10 II","2024","APS-C / 26 MP","4K 60p","10-bit 4:2:2; upgrades for creators, no IBIS.",1],["ZV-E1","2023","Full-frame / 12.1 MP","4K 120p (upgrade)","Low light, AI framing, video-first full-frame.",1]]],
["ZV-1 · Fixed lens","Pocket vlogging — lens ပြောင်းစရာမလို","1-inch","Fixed lens","compact",[
["ZV-1","2020","20.1 MP","4K 30p","24–70mm equivalent zoom, pocket vlogger."],["ZV-1F","2022","20.1 MP","4K 30p","20mm equivalent fixed wide lens; simple talking-head.",1],["ZV-1 II","2023","20.1 MP","4K 30p","18–50mm equivalent zoom; wider selfie framing.",1]]]
]],
["Cyber-shot / RX","Fixed-lens cameras","Lens ပါပြီးသား၊ pocket compact မှ superzoom၊ premium street cameras အထိ။","#e8dc8e",[
["RX1 · Full-frame compact","Premium fixed prime photography","Full-frame","Fixed 35mm","rx",[
["RX1 / RX1R","2012–2013","24.3 MP","1080p","First premium FF fixed 35mm family."],["RX1R II","2015","42.4 MP","1080p","High resolution FF compact."],["RX1R III","2025","61 MP","4K 30p","35mm F2 fixed prime; premium street / travel stills.",1,"rx1"]]],
["RX100 · Pocket zoom","Premium pocket travel camera","1-inch","Fixed zoom","rx",[
["RX100 I / II","2012–2013","20 MP","1080p","Early pocket 1-inch cameras."],["RX100 III / IV","2014–2015","20 MP","1080p / 4K","Fast short zoom; IV adds 4K."],["RX100 V / VA","2016 / 2018","20 MP","4K 30p","Fast phase detection AF and burst."],["RX100 VI","2018","20.1 MP","4K 30p","Longer 24–200mm equivalent zoom."],["RX100 VII","2019","20.1 MP","4K 30p","Fast AF and 24–200mm eq. zoom; pocket travel.",1]]],
["RX10 · Bridge / superzoom","All-in-one wildlife / sports / travel zoom","1-inch","Fixed zoom","rx",[
["RX10 I / II","2013–2015","20 MP","1080p / 4K","24–200mm eq. zoom."],["RX10 III / IV","2016–2017","20 MP","4K 30p","24–600mm eq. superzoom; IV fast AF."],["RX10 V","2026","20.1 MP","4K","24–600mm eq. F2.4–4, AI AF, up to 30fps electronic burst.",1,"rx10"]]],
["RX0 · Rugged mini","Tiny multi-camera/action-style special-purpose camera","1-inch","Fixed wide","rx",[
["RX0","2017","15.3 MP","4K external","Rugged mini-camera."],["RX0 II","2019","15.3 MP","4K 30p","Rugged tiny 1-inch compact, internal 4K.",1]]],
["DSC · Classic Cyber-shot","Older consumer point-and-shoot families (representative)","Varies","Fixed lens","cyber",[
["DSC-W / WX","2000s–2010s","Varies","Varies","Everyday pocket cameras; WX premium compact."],["DSC-H / HX","2000s–2010s","Varies","Varies","Compact long zoom / bridge family."],["DSC-T / TX / TF","2000s–2010s","Varies","Varies","Slim stylish and rugged compact models."],["DSC-F / G / J / L / M / N / P / R / S / U / V","1990s–2010s","Varies","Varies","Additional historical Cyber-shot series."],["DSC-QX","2013–2014","Varies","Varies","Lens-style camera modules for smartphones."]]]
]],
["Other / Legacy","A-mount, camcorders & specialist","DSLR/SLT, consumer camcorders, action cameras and broadcast equipment။","#b6bec4",[
["Alpha A-mount · DSLR / SLT","E-mount မတိုင်မီ interchangeable-lens system","APS-C / FF","A-mount","legacy",[
["α100 / α200 / α300 / α350","2006–2008","Varies","Stills","Early Sony DSLR families."],["α230 / α330 / α380 / α450 / α500 / α550 / α580","2009–2010","Varies","Varies","Later entry and enthusiast DSLRs."],["α700 / α850 / α900","2007–2009","Varies","Stills","Enthusiast and full-frame DSLRs."],["α33 / α35 / α37 / α55 / α57 / α58 / α65 / α68","2010–2015","Varies","Varies","Translucent-mirror SLT families."],["α77 / α77 II","2011–2014","24 MP","1080p","APS-C enthusiast SLT."],["α99 / α99 II","2012–2016","24 / 42 MP","1080p / 4K","Full-frame flagship SLT."]]],
["Handycam · Consumer video","Long recording, integrated zoom, easy family / event video","Varies","Fixed zoom","handy",[
["HDR-CX series (CX405)","2010s","Small sensor","1080p","Entry-level HD Handycam.",1],["FDR-AX series (AX43A / AX53)","2010s–2020s","Small sensor","4K","Consumer 4K camcorder; stabilised optical zoom.",1],["FDR-AX100 / AX700","2014–2017","1-inch","4K","Prosumer camcorder for events and documentary."]]],
["Action Cam","Legacy POV & action video","Small sensor","Fixed wide","cyber",[
["HDR-AS series (AS15 / AS50 / AS300)","2010s","Varies","HD","Compact action POV camera family."],["FDR-X1000V / X3000","2015–2016","Varies","4K","Legacy 4K Action Cam line."]]],
["Professional broadcast","News, stage, live and studio — many specialist variants","Varies","Varies","pro",[
["HXR-NX / PXW-Z series","2010s–2020s","Varies","HD / 4K","Professional fixed-lens camcorders; e.g. NX800, Z200, Z90, Z280.",1],["PXW-FS / PMW-F series","2010s","Super 35 (many models)","Varies","Earlier professional cinema/field cameras; FS5, FS7, F5, F55."],["HDC / HXC / BRC / SRG series","Various","Varies","HD / 4K / higher","Studio broadcast and PTZ systems (family overview).",1]]]
]]
];
const models=[]; catalogue.forEach(([family,system,desc,color,groups])=>groups.forEach(([group,why,sensor,mount,src,items])=>items.forEach(([name,year,mp,video,description,lead=0,override])=>models.push({id:models.length,family,system,group,why,sensor: sensor==="Mixed"?(mp.startsWith("FF")||mp.startsWith("Full-frame")?"Full-frame":mp.startsWith("Super")?"Super 35":"APS-C"):sensor,mount,name,year,mp,video,description,lead:!!lead,src:override||src,color}))));

const useCases=[["Beauty / product photography","α7R VI · α7R V","Fine texture, packaging detail and cropping."],["R&P TikTok / commercial reels","α7 V · α6700 · ZV-E10 II","Hybrid shooting, AF, interchangeable lenses."],["Night / low-light video","FX3 · α7S III · ZV-E1","Video-first full-frame bodies; lens aperture still matters."],["Astrophotography / star trails","α7R V / VI · α7 V · α6700","RAW stills, tripod, wide fast lens and interval capture."],["Wildlife / sports","α9 III · α1 II · RX10 V","Fast action; RX10 V is fixed-lens superzoom."],["Film / documentary","FX30 · FX3 · FX5 · FX6","Cinema workflow and video controls; choose by production needs."]];

const lensLabel=(key,value)=>key==="mount"?value==="FE"?"FE · Full-frame E-mount":value==="E"?"E · APS-C E-mount":"A-mount · Legacy DSLR / SLT":key==="tier"?value==="GM"?"G Master":value==="G"?"G Lens":value:value;

const useNotes={"mount": {"FE": "Full-frame E-mount နဲ့ လူပုံ၊ မင်္ဂလာပွဲနဲ့ ကြော်ငြာ ရိုက်ဖို့။ APS-C E-mount ပေါ်မှာလည်း သုံးနိုင်ပြီး မြင်ကွင်း ပိုကျဉ်းသွားမယ်။", "E": "APS-C E-mount နဲ့ ခရီးသွား vlog၊ နေ့စဉ်ဘဝနဲ့ စားပွဲပေါ်က ပစ္စည်းတွေ ရိုက်ဖို့။", "A": "Sony A-mount DSLR နဲ့ SLT တွေမှာ ပွဲမှတ်တမ်း၊ လူပုံနဲ့ အားကစား ရိုက်ဖို့။ E-mount မှာ သုံးရင် ကိုက်ညီတဲ့ adapter လိုပါတယ်။"}, "tier": {"GM": "မင်္ဂလာပွဲနဲ့ ကြော်ငြာမှာ 24–70mm F2.8 GM နဲ့ ဘောင်အမြန်ပြောင်းနိုင်တယ်။ အလှပြင်မော်ဒယ်ရဲ့ မျက်နှာကို နောက်ခံကနေ ခွဲပြချင်ရင် 85mm F1.4 GM ကို စမ်းပါ။", "G": "Showroom tour အတွက် PZ 16–35mm F4 G၊ serum အစက်နဲ့ ဘူးပေါ်က အသေးစိတ်အတွက် 90mm F2.8 Macro G၊ ငှက်ရိုက်ဖို့ 200–600mm G ကို ကြည့်ပါ။", "ZEISS": "လမ်းပေါ်က နေ့စဉ်ဘဝနဲ့ ပတ်ဝန်းကျင်ကို တွဲရိုက်ဖို့ FE 35mm F2.8 ZA၊ ဆိုင်ထဲမှာ လူပုံနဲ့ ပစ္စည်းပုံရိုက်ဖို့ FE 55mm F1.8 ZA ကို စမ်းပါ။", "Standard": "ခရီးနဲ့ မိသားစုမှတ်တမ်းအတွက် FE 28–60mm၊ နောက်ခံဝါးတဲ့ လူပုံအတွက် FE 50mm F1.8၊ APS-C vlog အတွက် E PZ 16–50mm ကို စမ်းပါ။"}, "type": {"Zoom": "ပွဲတစ်ပွဲမှာ အဖွဲ့လိုက်ပုံနဲ့ လူတစ်ယောက်ချင်းပုံကို နေရာမရွှေ့ဘဲ ပြောင်းရိုက်ဖို့။", "Prime": "ဘောင်အကျယ် တစ်မျိုးတည်းထားပြီး လူပုံ၊ အလှကုန်ကြော်ငြာနဲ့ အင်တာဗျူး ရိုက်ဖို့။ အလင်းနည်းရင် aperture ကျယ်တဲ့ မော်ဒယ်ကို ရွေးပါ။", "Converter": "အဝေးက ငှက်နဲ့ အားကစားသမားကို ပိုကြီးစေဖို့ ကိုက်ညီတဲ့ telephoto lens နဲ့သာ တွဲသုံးပါ။ အလင်းဝင်အား လျော့ပါမယ်။"}, "range": {"Wide": "လမ်းဘေးဈေးသည်နဲ့ ဆိုင်ခန်းကို တစ်ဘောင်တည်းထည့်ဖို့၊ ခရီးသွား vlog မှာ ပတ်ဝန်းကျင်ပါ ပြဖို့။", "Fisheye": "Skateboard လှုပ်ရှားမှု၊ တေးဗီဒီယိုနဲ့ ဖန်တီးမှုပုံတွေမှာ အစွန်းတွေကို တမင်ကွေးပြချင်တဲ့အခါ သုံးပါ။", "Telephoto": "စင်ပေါ်က ဖျော်ဖြေသူကို ပရိသတ်ကြားကနေ ရိုက်ဖို့နဲ့ နောက်ခံရှုပ်တဲ့နေရာမှာ လူတစ်ယောက်ကို သီးသန့်ဘောင်ချဖို့။", "Ultra-wide": "အခန်းကျဉ်းထဲက showroom တစ်ခုလုံး၊ တောင်တန်းနဲ့ ညကောင်းကင်ကို ကျယ်ကျယ်ရိုက်ဖို့။ လူပါရင် ဘောင်အစွန်းကနေ ခွာထားပါ။", "Super-telephoto": "ကွင်းဘေးကနေ ဘောလုံးသမားကို အနီးကပ်ပုံရဖို့၊ ငှက်တွေကို အဝေးကနေ စောင့်ရိုက်ဖို့။ လှုပ်ရှားမှုကို ဖမ်းဖို့ shutter speed မြှင့်ပါ။", "Macro": "Serum အစက်၊ နှုတ်ခမ်းနီထိပ်နဲ့ ဘူးပေါ်က စာလုံးသေးတွေကို အနီးကပ်ပြဖို့။ အလင်းကို ဘေးတိုက်ပေးပြီး မျက်နှာပြင်အနုအကြမ်းကို ဖော်ပြပါ။", "Superzoom": "ခရီးသွားရင်း ရှုခင်းကျယ်ကနေ အဝေးက ဘုရားစေတီအထိ lens တစ်လုံးတည်းနဲ့ အမြန်ပြောင်းရိုက်ဖို့။", "Standard": "လူပုံ၊ စကားပြောဗီဒီယိုနဲ့ စားပွဲပေါ်က အလှကုန်ပုံတွေကို သဘာဝကျတဲ့ ဘောင်အကျယ်နဲ့ ရိုက်ဖို့။", "Cinema": "ဖျော်ဖြေပွဲ၊ အားကစားနဲ့ မှတ်တမ်းရုပ်ရှင်မှာ ရိုက်နေစဉ် အနီးအဝေးကို servo နဲ့ ချောချောမွေ့မွေ့ ပြောင်းဖို့။", "Accessory": "အဝေးက ငှက်နဲ့ အားကစားသမားကို ပိုကြီးစေဖို့ ကိုက်ညီတဲ့ telephoto lens နဲ့သာ တွဲသုံးပါ။ အလင်းဝင်အား လျော့ပါမယ်။"}};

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

const yearOf=m=>String(m.year||lensYear(m));

function compareRows(k){
 return k==='c'?[['Introduced',m=>m.year],['Family',m=>m.family],['Series',m=>m.group],['Sensor',m=>m.sensor],['Resolution',m=>m.mp],['Video',m=>m.video],['Lens system',m=>m.mount],['Use',m=>m.description],['Series purpose',m=>m.why]]:
 [['Introduced',lensYear],['Coverage',m=>lensLabel('mount',m.mount)],['Series',m=>lensLabel('tier',m.tier)],['Type',m=>m.type],['Focal length',m=>m.name.match(/[0-9.-]+mm/)?.[0]||m.name.split(' ')[0]],['Max aperture',m=>m.name.match(/F[0-9.-]+/)?.[0]||'—'],['Category',m=>m.range],['Use',m=>m.description],['ရိုက်ကူးပုံ',m=>useNotes.range[m.range]]];
}
