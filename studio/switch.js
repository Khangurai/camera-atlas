/* The four original pages remain usable on their own. 
   Explicit view links also work when storage is blocked. */
(() => {
  'use strict';
  const page = document.currentScript.dataset.page;
  const home = page === 'home';
  const params = new URLSearchParams(location.search);
  const read = key => { try {return localStorage.getItem('atlas-'+key)} catch {return null} };
  const write = (key,value) => {try {localStorage.setItem('atlas-'+key,value);return true} catch {return false}};
  const forced = params.get('view');
  const edition = ['studio','classic'].includes(forced) ? forced :
    (read('edition') === 'classic' ? 'classic' : 'studio');
  const persistent = write('edition',edition);
  const studio = edition === 'studio';
  const toggle = active => `<div class="edition" role="group" aria-label="Website version">
    ${['studio','classic'].map(id=>`<a href="?view=${id}" title="${id==='classic'?'မူလပုံစံကို ပြန်သုံးရန်':'Studio ပုံစံကို သုံးရန်'}" ${active===id?'aria-current="page"':''}>${id==='studio'?'Studio':'Classic'}</a>`).join('')}
  </div>`;
  // Commit a switch at activation, even if the user navigates away
  // before the destination page has finished loading its index.
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const link=event.composedPath().find(n=>n.matches?.('.edition a'));
    if(link)write('edition',new URL(link.href).searchParams.get('view'));
  },true);
  const pathToHome = '../'+(persistent?'':'?view='+edition);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function light(stage) {
    let frame;
    function move(e) {
      if(e.pointerType==='touch'||reduced.matches)return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(()=>{
        const r=stage.getBoundingClientRect();
        const x=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));
        const y=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height));
        stage.style.setProperty('--px',x.toFixed(3));
        stage.style.setProperty('--py',y.toFixed(3));
      });
    }
    stage.addEventListener('pointermove',move,{passive:true});
    stage.addEventListener('pointerleave',()=>{
      cancelAnimationFrame(frame);
      for (const k of ['--px','--py']) stage.style.removeProperty(k);
    });
  }
  window.AtlasEdition = {page,studio,toggle,read,write,light,pathToHome};
  if (!home) {
    // Independent fallback. Keep Classic visible until the new renderer AND CSS are ready.
    const bar = document.createElement('div');
    bar.id='edition-fallback';
    bar.innerHTML=`<a href="../?view=classic">← Camera Atlas</a>${toggle('classic')}`;
    document.body.prepend(bar);
    return;
  }
  document.body.classList.add('atlas-home');
  document.querySelector('.bar nav').insertAdjacentHTML('afterbegin',toggle(edition));
  if (!persistent) document.querySelectorAll('.guide').forEach(a=>a.href+='?view='+edition);
  if (!studio) return;
  document.body.classList.add('cinema');
  document.querySelector('.intro p').textContent='ကင်မရာနဲ့ မှန်ဘီလူးတွေကို ထွက်ရှိနှစ်၊ မျိုးဆက်နဲ့ အသုံးပြုပုံအလိုက် လေ့လာပါ။';
  const buttons={canon:'EOS RP',sony:'A7',fuji:'X-T3'};
  document.querySelectorAll('.guide-card').forEach((el,i)=>{
    const viewer=el.querySelector('.view3d');
    viewer.lastChild.nodeValue='3D · '+buttons[viewer.dataset.model];
    const stage=el.querySelector('.stage');
    stage.insertAdjacentHTML('beforeend',`<span class="frame-no" aria-hidden="true">0${i+1}</span>`);
    el.querySelector('h2').insertAdjacentHTML('beforeend','<svg class="outbound" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>');
    light(el);
  });
})();
