/* Small, explainable on-device intent classifier. Each line contains bilingual
   examples for one class. TF-IDF character n-grams let unsegmented Burmese
   phrases and short English queries share a label. No external requests. */
(() => {
  'use strict';
  if (!window.AtlasEdition?.studio) return;
  const examples = {
    Portrait:'portrait portraits headshot bokeh people model လူပုံ ပုံတူ နောက်ခံဝါး မော်ဒယ် မျက်နှာ',
    Travel:'travel trip hiking lightweight adventure compact everyday ခရီးသွား ခရီးဆောင် ပေါ့ပါး နေ့စဉ် မိသားစု',
    Video:'video movies filmmaking filmmaker cinematic cinema shorts reels commercial youtube ဗီဒီယို ဗီဒီယိုရိုက် ရုပ်ရှင် ကြော်ငြာ ဇာတ်လမ်းတို',
    Vlog:'vlog vlogging vloggers selfie creator youtube livestream content tiktok ဗလော့ ကိုယ်တိုင်ရိုက် ဆယ်လ်ဖီ',
    Wildlife:'wildlife nature birds birding animal safari တောရိုင်း တိရစ္ဆာန် ငှက် အဝေးက',
    Sports:'sports action speed football fast autofocus burst racetrack motion အားကစား ဘောလုံး လှုပ်ရှားမှု အမြန်',
    Landscape:'landscapes scenery landscape hiking nature mountains sunset ရှုခင်း တောင်တန်း နေဝင်ချိန် သဘာဝ',
    Product:'product products detail catalog studio cosmetics commercial food skincare ကုန်ပစ္စည်း အလှကုန် ထုတ်ကုန် ပစ္စည်း အစားအသောက် စတူဒီယို',
    Street:'street candid urban documentary city လမ်းပေါ် မြို့ပြ လမ်းဘေး မှတ်တမ်း',
    Events:'events wedding ceremony concert stage reception party မင်္ဂလာဆောင် မင်္ဂလာပွဲ ပွဲအခမ်းအနား ဂီတပွဲ',
    Astro:'astro star starlapse stars astrophotography milky way nightsky galaxy ကြယ်ပုံ ကြယ်ပွင့် ကြယ်စင် နဂါးငွေ့တန်း ညကောင်းကင်',
    Architecture:'architecture interior buildings realestate showroom ဗိသုကာ အဆောက်အအုံ အခန်း အိမ်တွင်း',
    Macro:'macro closeup insects flowers magnification အနီးကပ် ပိုးမွှား ပန်းပွင့်',
    Film:'analog analogue vintage film cameras 35mm film ဖလင် ကင်မရာအဟောင်း'
  };
  const tokenize = text => {
    const tokens = new Set();
    for (const word of text.toLowerCase().normalize('NFC').split(/[^\p{L}\p{M}0-9]+/u)) {
      if (!word) continue;
      tokens.add('#'+word);
      for (let i=0; i<=word.length-3; i++) tokens.add(word.slice(i,i+3));
    }
    return tokens;
  };
  const classes=Object.entries(examples).map(([label,text])=>({label,tokens:tokenize(text)}));
  const frequency=new Map();
  classes.forEach(c=>c.tokens.forEach(x=>frequency.set(x,(frequency.get(x)||0)+1)));
  const weight=t=>Math.log((classes.length+1)/(frequency.get(t)+1))*(t[0]==='#'?1.65:1);
  const length=tokens=>Math.sqrt([...tokens].reduce((n,t)=>n+weight(t)**2,0));
  classes.forEach(c=>c.norm=length(c.tokens));
  // A match on the indexed Sony description is required before inferring a
  // catalogue tag. No approximate substring matches in the indexed records.
  function keywords(text){
    const lower=text.toLowerCase(), words=new Set(lower.split(/[^a-z0-9]+/));
    return Object.entries(examples).filter(([,line])=>line.split(' ').some(term=>
      /[a-z0-9]/.test(term)?words.has(term)||words.has(term+'s'):lower.includes(term)
    )).map(([name])=>name);
  }
  const predict=text=>{
    const tokens=[...tokenize(text)].filter(t=>frequency.has(t));
    const norm=length(tokens);
    if(!norm) return [];
    const exact=keywords(text);
    const sorted=classes.map(c=>{
      const match=tokens.filter(t=>c.tokens.has(t));
      const score=match.reduce((n,t)=>n+weight(t)**2,0)/(c.norm*norm);
      return {label:c.label,score,match};
    }).filter(c=>c.score>.065 && (c.match.length>=2 || c.match.some(t=>t[0]==='#')))
      .sort((a,b)=>b.score-a.score);
    const predicted=sorted.filter(c=>c.score>=sorted[0].score*.56).map(c=>c.label);
    return exact.length?[...new Set([...predicted.filter(tag=>exact.includes(tag)),...exact])].slice(0,3):predicted.slice(0,3);
  };
  // Restrict suggestions to the active catalogue, respecting explicit filters.
  function rank(rows,intents) {
    const weights=new Map(intents.map((tag,i)=>[tag,1/(1+i*.22)]));
    return rows.map(item=>{
      const matches=item.tags.filter(t=>weights.has(t));
      const score=matches.reduce((sum,t)=>sum+weights.get(t),0)/Math.sqrt(2+item.tags.length);
      return {item,matches,score};
    }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.item.rank-b.item.rank);
  }
  window.AtlasFinder={predict,rank,keywords};
})();
