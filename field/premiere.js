

const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const frameNames=['horizon','north','night','forge','glass']
function premiere(){
  const scenes=[$('.panorama')], buttons=all('.frames button'),hero=$('.hero')
  for(const id of frameNames.slice(1)){
    const img=new Image();img.decoding='async';img.src=`./field/${id}.webp`
    if(id!='glass'){img.className='panorama';img.alt='';$('.scenery').insertBefore(img,$('#particles'))}
    scenes.push(img)
  }
  let current=0
  function choose(index){
    current=(index+4)%4
    buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',i===current);scenes[i].classList.toggle('active',i===current)})
    $('#frame-num').textContent='0'+(current+1)
    if(!reduced.matches)window.Motion?.animate(scenes[current],{filter:['brightness(.68)','brightness(1)']},{duration:.92})
  }
  buttons.forEach((b,i)=>b.onclick=()=>choose(i))
  let swipe
  hero.addEventListener('touchstart',e=>{swipe=e.touches[0]},{passive:true})
  hero.addEventListener('touchend',e=>{
    if(!swipe)return
    const d=swipe.clientX-e.changedTouches[0].clientX
    if(Math.abs(d)>65&&Math.abs(d)>1.6*Math.abs(swipe.clientY-e.changedTouches[0].clientY))choose(current+Math.sign(d))
  },{passive:true})
  const canvas=$('#particles'),ctx=canvas.getContext('2d')
  const specks=Array.from({length:130},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
  let run=false,last=0,x=0,y=0,dx=0,dy=0
  function draw(t){
    if(!run||reduced.matches)return
    requestAnimationFrame(draw)
    if(t-last<31)return
    last=t
    const w=canvas.width,h=canvas.height
    x+=(dx-x)*.06;y+=(dy-y)*.06
    ctx.clearRect(0,0,w,h)
    for(const [u,v,k,r] of specks){
      const heat=current===0||current===3
      const py=(h*(v+1-(t/200000*(.1+k))%1)+k*y+h)%h
      const px=((u*w+w+k*x+k*t*.001)%w)
      ctx.beginPath();ctx.arc(px,py,.32+k*k*1.08,0,2*Math.PI)
      ctx.fillStyle=heat?'#ffc086':'#ddf1ff';ctx.globalAlpha=(.32+.2*Math.cos(r*7+t*.001))*(heat?.37+py/h:.87)
      ctx.fill()
    }
  }
  hero.onpointermove=e=>{dx=(e.clientX/innerWidth-.5)*42;dy=(e.clientY/hero.offsetHeight-.5)*27}
  const resize=()=>{canvas.width=hero.offsetWidth;canvas.height=hero.offsetHeight}
  new ResizeObserver(resize).observe(hero)
  function visible(on){if(run===on)return;run=on;if(on)requestAnimationFrame(draw)}
  new IntersectionObserver(([e])=>visible(e.isIntersecting)).observe(hero)
  reduced.onchange=()=>{if(!reduced.matches&&run)requestAnimationFrame(draw);else resize()}
  if(!reduced.matches&&document.body.classList.contains('on-set')){
    window.Motion?.animate('.hero-copy > *',{opacity:[0,1],transform:['translateY(17px)','translateY(0)']},{duration:.8,delay:window.Motion.stagger(.09),ease:[.2,.72,.2,1]})
  }
  // Original slow pad. Sound is synthesized locally and starts only on a click.
  let context,master,ambient=false,muted=false,playing=false,elapsed=0,epoch=0,raf
  const reel=$('#reel'),c=$('#reel canvas'),cx=c.getContext('2d'),range=$('#reel input'),toggle=$('#toggle')
  function sound(){
    const hear=!document.hidden&&(reel.open?playing&&!muted:ambient)
    if(hear&&!context){
      try{
        context=new AudioContext();master=context.createGain();master.gain.value=0;master.connect(context.destination)
        const mod=(hz,amt,param)=>{
          const osc=context.createOscillator(),gain=context.createGain()
          osc.frequency.value=hz;gain.gain.value=amt;osc.connect(gain).connect(param);osc.start()
        }
        ;[55,82.41,110.15,164.81,220.08,246.94,329.63,440].forEach((f,i)=>{
          const osc=context.createOscillator(),v=context.createGain(),amp=.18/(1+i*.58)
          osc.type=i===0?'triangle':'sine';osc.frequency.value=f;v.gain.value=amp
          mod(.052+i*.018,amp*.85,v.gain);mod(.07+i*.004,.18,osc.frequency)
          osc.connect(v).connect(master);osc.start()
        })
      }catch{ambient=false;muted=true}
    }
    if(master){
      if(hear)context.resume().catch(()=>{})
      master.gain.setTargetAtTime(hear?.55:0,context.currentTime,.14)
    }
    $('#sound').setAttribute('aria-pressed',ambient)
    $('#sound span').textContent=ambient?'Sound on':'Sound off'
    $('#reelAudio').textContent=muted?'Unmute':'Mute'
  }
  $('#sound').onclick=()=>{ambient=!ambient;sound()}
  $('#reelAudio').onclick=()=>{muted=!muted;sound()}
  document.addEventListener('visibilitychange',sound)
  const shots=[[0,0,'Beyond the Camera','CAMERA ATLAS'],[4,1,'Follow the light','CINEMATOGRAPHY'],[8,3,'Shape the frame','CAMERA & OPTICS'],[12,4,'Control the reflections','COMMERCIAL FILM'],[16,2,'Capture time','NIGHT PHOTOGRAPHY'],[20,0,'Camera Atlas','BEYOND THE CAMERA']]
  function film(t){
    const [start,id,caption,line]=shots[Math.min(5,Math.floor(t/4))],f=(t-start)/4
    const w=c.width,h=c.height,img=scenes[id],s=Math.max(w/img.width,h/img.height)
    cx.fillStyle='#07090a';cx.fillRect(0,0,w,h)
    cx.save()
    const level=Math.max(0,Math.min(1,f*6,(1-f)*6))
    cx.globalAlpha=level
    // The image is stationary. Film gates, type, optical marks and dust move independently.
    if(!reduced.matches){const gate=h*(1-level)*.5;cx.beginPath();cx.rect(0,gate,w,h-2*gate);cx.clip()}
    if(img.naturalWidth)cx.drawImage(img,(w-s*img.width)/2,(h-s*img.height)/2,s*img.width,s*img.height)
    const g=cx.createLinearGradient(0,0,w*.75,0);g.addColorStop(0,'#03070bf2');g.addColorStop(1,'#03060b11')
    cx.fillStyle=g;cx.fillRect(0,0,w,h)
    cx.fillStyle='#ffe2b9'
    for(const [u,v,z] of specks){
      let depth=1.35-((z+(reduced.matches?0:f*.4))%1)
      cx.globalAlpha=level*.38/depth;cx.fillRect(w*(.5+(u-.5)/depth),h*(.5+(v-.5)/depth),2/depth,2/depth)
    }
    cx.globalAlpha=level;cx.lineWidth=3;cx.strokeStyle='#eeeeee88'
    for(const sx of [-1,1])for(const sy of [-1,1]){
      let px=sx===1?62:w-62,py=sy===1?58:h-58
      cx.beginPath();cx.moveTo(px+30*sx,py);cx.lineTo(px,py);cx.lineTo(px,py+30*sy);cx.stroke()
    }
    cx.translate(138,410+(reduced.matches?0:40*(1-level)));cx.fillStyle='#ffae76'
    cx.font='600 21px DM, sans-serif';cx.letterSpacing='5px';cx.fillText(line,3,-86)
    cx.font='520 79px DM, sans-serif';cx.fillStyle='white';cx.letterSpacing='-3px';cx.fillText(caption,0,6)
    cx.restore()
    range.value=t;$('#reel output').textContent=`0:${String(Math.floor(t)).padStart(2,'0')} / 0:24`
  }
  function tick(now){elapsed=Math.min(24,Math.max(0,(now-epoch)/1000));film(elapsed);if(elapsed>=24)setPlay(false);else raf=requestAnimationFrame(tick)}
  function setPlay(on){
    cancelAnimationFrame(raf);playing=on
    if(on){if(elapsed>=24)elapsed=0;epoch=performance.now()-elapsed*1000;raf=requestAnimationFrame(tick)}
    toggle.textContent=playing?'Pause':elapsed>=24?'Replay':'Play';sound()
  }
  $('#screen').onclick=()=>{elapsed=0;reel.showModal();film(0);setPlay(true)}
  reel.onclose=()=>setPlay(false)
  toggle.onclick=()=>setPlay(!playing)
  c.onclick=toggle.onclick
  range.oninput=()=>{elapsed=+range.value;epoch=performance.now()-elapsed*1000;film(elapsed)}
  reel.onkeydown=e=>{if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle.click()}}
}

export { premiere };
