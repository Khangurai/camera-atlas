/* Shared studio interactions. */
(() => {
  'use strict';
  // Retire obsolete display preferences without touching saved models or theme.
  try { localStorage.removeItem('atlas-edition'); } catch {}
  const url = new URL(location.href);
  if (['classic', 'studio'].includes(url.searchParams.get('view'))) {
    url.searchParams.delete('view');
    try { history.replaceState(history.state, '', url.href); } catch {}
  }
  const read = key => { try {return localStorage.getItem('atlas-'+key)} catch {return null} };
  const write = (key,value) => {try {localStorage.setItem('atlas-'+key,value);return true} catch {return false}};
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

  document.querySelectorAll('.guide-card').forEach(light);
  const story = document.getElementById('story');
  if (!story) return;

  function openHistory() {
    if (!story.open) story.showModal();
    story.scrollTop=0;
  }
  function route(){
    if(location.hash==='#history')openHistory();
    else if(story.open)story.close();
  }
  document.getElementById('storyClose').onclick=()=>story.close();
  document.getElementById('storyUp').onclick=()=>story.scrollTop=0;
  story.addEventListener('close',()=>{
    if(location.hash==='#history')history.replaceState(history.state,'',location.pathname+location.search);
  });
  story.addEventListener('click',e=>{
    if(e.target!==story)return;
    const r=story.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) story.close();
  });
  window.AtlasStudio = {page:document.body.dataset.brand, read,write,light,openHistory};
  window.addEventListener('hashchange',route);
  route();
})();
