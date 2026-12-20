

const labs=[
 ['rig','3D camera rig','Virtual set','anatomy parts video matte box accessories follow focus gear'],
 ['studio','Lighting & movement','Virtual set','3D studio lens dolly zoom orbit focus lighting camera position parallax focal length'],
 ['gate','Open gate & framing','Camera','aspect sensor crop anamorphic 9:16'],
 ['motion','Motion & readout','Camera','rolling shutter blur action frame rate angle'],
 ['color','Chroma & precision','Color','bit depth 4:2:2 4:2:0'],
 ['grade','Color grading','Color','palette looks exposure contrast white balance'],
 ['focus','Depth & focus','Camera','bokeh aperture rack focus perspective exposure']
]
const parts=[
 ['Body & cage','The cage adds mounting points. Leave card doors, controls and vents accessible. Balance the complete build on its support.'],
 ['Lens & support','Choose image coverage and mount first. Support a long barrel on rods without applying upward pressure to the mount.'],
 ['Matte box','Flags shade the front element and trays hold filters. Check wide shots for vignetting before rolling.'],
 ['Follow focus','Mesh the gears, set repeatable near and far marks and check the rotation direction before a pull.'],
 ['Monitor','Inspect critical focus and exposure. Match the input signal, viewing transform and frame guides with the camera output.'],
 ['Power & video','A rear battery can counterbalance the lens. Match each output to the device and leave room for strain relief and the video link.'],
 ['Rails & baseplate','Twin rods support the accessories. Slide the plate until the assembled rig balances over the tripod head.'],
 ['Top handle','Choose the balance point with the battery mounted. Check the handle rating and fasteners before use.']
]
function lab(area,id){
 const $=s=>area.querySelector(s)
 const q=new URLSearchParams(location.search)
 let live=true,cleanup=()=>{},draw=()=>{}
 area.innerHTML=`<h2>${labs.find(l=>l[0]===id)[1]}</h2><p id="tips" class="lead"></p><div class="screen"><canvas id="demo" width="1200" height="650" aria-label="${labs.find(l=>l[0]===id)[1]} preview"></canvas><div class="readout"></div></div><div id="panel" class="fields"></div><div class="chips" id="versions"></div><div id="explain"></div><button class="pill" id="restore">Reset controls</button>`
 const canvas=$('#demo'),panel=$('#panel'),output=$('.readout'),exp=$('#explain')
 const state={},defs={},buttons={},reg={}
 function range(key,label,a,b,v,unit='',step=1){
   defs[key]=v
   const val=q.has(key)&&Number.isFinite(+q.get(key))?Math.min(b,Math.max(a,+q.get(key))):v
   const l=document.createElement('label')
   l.innerHTML=`<span>${label}<output></output></span><input aria-label="${label}" data-share="${key}" type="range" min="${a}" max="${b}" value="${val}" step="${step}">`
   panel.append(l)
   const input=l.querySelector('input')
   reg[key]=n=>{input.value=n;state[key]=+input.value;l.querySelector('output').textContent=state[key]+unit}
   input.oninput=()=>{reg[key](input.value);draw()}
   reg[key](val)
 }
 function choices(list){
    const parent=$('#versions')
    const h=document.createElement('input')
    h.type='hidden';h.dataset.share='option';parent.append(h)
    list.forEach((label,i)=>{
      const b=document.createElement('button');b.textContent=label;b.className='pill';parent.append(b);buttons[i]=b
      b.onclick=()=>{reg.option(i);draw()}
    })
    reg.option=v=>{state.option=v;h.value=v;for(const [k,b] of Object.entries(buttons))b.setAttribute('aria-pressed',k==v)}
    defs.option=0
    reg.option(list[+q.get('option')]?+q.get('option'):0)
 }
 function explain(title,txt,href,label){
   exp.innerHTML=`<h3>${title}</h3><p>${txt}</p>${href?`<a class="related" href="#${href}">${label}</a>`:''}`
 }
 $('#restore').onclick=()=>{for(const [k,v] of Object.entries(defs))reg[k](v);draw()}
 if(id==='rig'||id==='studio'){
   const rig=id==='rig'
   $('#tips').textContent=rig?'Drag to orbit the rig. Separate its parts and select a component to see its job on set.':'Move the light and camera around a tabletop product. Use the dolly zoom to hold the subject size while the background changes.'
   range('yaw',rig?'Orbit':'Camera angle',-180,180,rig?-31:0,'°')
   if(rig){
     range('pitch','Elevation',-38,65,14,'°')
     range('spread','Separate parts',0,100,18,'%')
     range('zoom','Zoom',70,140,98,'%')
     choices(parts.map(x=>x[0]))
   }else{
     range('key','Light direction',-180,180,52,'°')
     range('pow','Key intensity',0,140,85,'%')
     range('fill','Fill intensity',0,90,16,'%')
     range('temp','Key temperature',2600,9200,4200,' K',100)
     range('lens','Focal length',24,105,50,' mm')
     range('near','Camera distance',1.8,8,4.7,' m',.1)
     range('truck','Lateral move',-2,2,0,' m',.05)
     choices(['Free camera','Dolly zoom','Key only','Fill only'])
     explain('Test parallax','For a dolly zoom, change focal length and watch the pillars move relative to the bottle. Compare with a lateral move. The lighting and color-temperature controls illustrate direction and contrast, not calibrated exposure.','filmmaking/lighting','Lighting notes')
   }
   let start
   canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,state.yaw,state.pitch??state.key]}
   canvas.onlostpointercapture=()=>start=null
   canvas.onpointermove=e=>{
     if(!start)return
     reg.yaw(start[2]-(e.clientX-start[0])*.45);reg[rig?'pitch':'key'](start[3]+(e.clientY-start[1])*.4);draw()
   }
   canvas.className='orbit'
   output.textContent='Loading studio…'
   import('./stage.js').then(({stage})=>{
      if(!live)return
      const view=stage(canvas,rig)
      cleanup=view.dispose
      draw=()=>{
        if(rig){
          const [name,desc]=parts[state.option]
          if(exp.querySelector('h3')?.textContent!==name)explain(name,desc,'filmmaking/gear','Production gear')
        }
        output.textContent=view.render(state)
      }
      draw()
   }).catch(()=>{
      output.textContent='Static preview'
      canvas.replaceWith(Object.assign(new Image(),{src:`./field/${rig?'forge':'glass'}.webp`,alt:'Studio preview'}))
      panel.hidden=true
      if(rig){draw=()=>explain(...parts[state.option],'filmmaking/gear','Production gear');draw()}else $('#versions').hidden=true
      $('#restore').hidden=true
   })
 }else{
   const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
   const img=new Image()
   img.onload=()=>{if(live)draw()}
   const plate=()=>{
     if(!img.naturalWidth)return
     const scale=Math.max(w/img.naturalWidth,h/img.naturalHeight)
     ctx.drawImage(img,(w-img.naturalWidth*scale)*.65,(h-img.naturalHeight*scale)*.5,img.naturalWidth*scale,img.naturalHeight*scale)
   }
   function text(str,x,y,size=26,c='#eee'){ctx.font=`500 ${size}px DM,sans-serif`;ctx.fillStyle=c;ctx.fillText(str,x,y)}
   if(id==='gate'){
     $('#tips').textContent='Set a delivery frame, then slide the crop to keep the operator and the horizon in view.'
     img.src='./field/horizon.webp'
     choices(['16:9','9:16','2.39:1','1:1','4:5','Full gate'])
     range('pos','Horizontal position',0,100,50,'%')
     range('height','Vertical position',0,100,50,'%')
     range('squeeze','De-squeeze',1,2,1,'×',.01)
     range('aspect','Source aspect',1.2,1.9,1.5,':1',.01)
     draw=()=>{
       const a=state.aspect*state.squeeze,b=[16/9,9/16,2.39,1,.8,a][state.option],W=Math.min(w-30,(h-28)*a),H=W/a
       const x=(w-W)/2,y=(h-H)/2,cw=Math.min(W,H*b),ch=cw/b,left=x+(W-cw)*state.pos/100,top=y+(H-ch)*state.height/100
       ctx.fillStyle='#06090b';ctx.fillRect(0,0,w,h)
       ctx.save();ctx.beginPath();ctx.rect(x,y,W,H);ctx.clip()
       if(img.naturalWidth){
        const scale=Math.max(W/img.width,H/img.height)
        ctx.drawImage(img,x+(W-img.width*scale)*.65,y+(H-img.height*scale)*.5,img.width*scale,img.height*scale)
       }
       ctx.fillStyle='#000a';ctx.beginPath();ctx.rect(x,y,W,H);ctx.rect(left,top,cw,ch);ctx.fill('evenodd')
       ctx.strokeStyle='#ffac71';ctx.lineWidth=4;ctx.strokeRect(left+2,top+2,cw-4,ch-4)
       ctx.lineWidth=1;ctx.strokeStyle='#fffa'
       for(let j=1;j<=2;j++){ctx.beginPath();ctx.moveTo(left,top+j*ch/3);ctx.lineTo(left+cw,top+j*ch/3);ctx.moveTo(left+cw*j/3,top);ctx.lineTo(left+cw*j/3,top+ch);ctx.stroke()}
       ctx.restore()
       output.textContent=`${a.toFixed(2)}:1 source · ${(cw*ch/W/H*100).toFixed(1)}% retained`
     }
     explain('Compose for two cuts','The illustration uses a de-squeezed source. Area is measured relative to the displayed gate. A crop can only slide along the dimension with extra room.','technology/open-gate','Open gate notes')
   }
   if(id==='motion'){
     $('#tips').textContent='Observe the same moving pickets with a simultaneous exposure and a line-by-line readout.'
     range('fps','Frame rate',12,120,24,' fps')
     range('angle','Shutter angle',5,360,180,'°')
     range('read','Readout',0,40,22,' ms')
     range('speed','Pan speed',-3600,3600,1700,' px/s',100)
     choices(['Play','Freeze'])
     if(!q.has('option')&&matchMedia('(prefers-reduced-motion: reduce)').matches)reg.option(1)
     let raf=0,t=0,last=0
     draw=()=>{
       cancelAnimationFrame(raf)
       const skew=state.speed*state.read/1000,blur=state.speed*state.angle/(state.fps*360),travel=Math.floor(t*state.fps)/state.fps*state.speed
       for(let r=0;r<2;r++){
         const y=r*324
         ctx.fillStyle=r?'#202e3a':'#172028';ctx.fillRect(0,y,w,322)
         text(r?'Rolling shutter':'Global shutter',40,y+53,31)
         ctx.lineWidth=24;ctx.lineCap='round'
         const n=Math.min(70,Math.max(1,Math.round(Math.abs(blur)/2)))
         for(let j=-3;j<14;j++){
           ctx.beginPath();ctx.strokeStyle=j%3===0?'#ff8c51':'#dce8ea'
           ctx.globalAlpha=1/Math.max(1,n*.38)
           for(let b=0;b<n;b++){
             const px=travel%120+j*120-(b/n-.5)*blur
             ctx.beginPath();ctx.moveTo(px,y+110);ctx.lineTo(px+r*skew,y+272);ctx.stroke()
           }
         }
         ctx.globalAlpha=1
       }
       output.textContent=`1/${(state.fps*360/state.angle).toFixed(1)} s · ${Math.abs(skew).toFixed(1)} px skew`
       if(!state.option)raf=requestAnimationFrame(now=>{if(!last)last=now;t+=Math.min(60,now-last)/1000;last=now;draw()})
     }
     cleanup=()=>cancelAnimationFrame(raf)
     explain('Blur and skew','The illustrative readout time and exposure are independent. A shorter exposure sharpens each row but can leave the same slant. Preview cadence is limited by the display.','filmmaking/high-speed','High-speed shooting')
   }
   if(id==='color'){
     $('#tips').textContent='Compare the chroma footprints of eight luma samples. Then change code precision independently.'
     choices(['4:2:2','4:2:0','4:4:4'])
     range('bits','Precision',2,20,10,' bit')
     range('stretch','Gradient stretch',1,100,24,'×')
     draw=()=>{
       const cols=[2,2,4][state.option],rows=[2,1,2][state.option],n=2**state.bits
       ctx.fillStyle='#0a1017';ctx.fillRect(0,0,w,h)
       for(let g=0;g<3;g++){
         const C=g?cols:4,R=g?rows:2
         text(['Luma · Y′','Chroma · Cb','Chroma · Cr'][g],40+390*g,86,34)
         for(let x=0;x<C;x++)for(let y=0;y<R;y++){
           ctx.fillStyle=g?`hsl(${g===1?200:14} 60% ${42+8*x+9*y}%)`:`hsl(0 0% ${40+9*x+9*y}%)`
           ctx.fillRect(40+390*g+x*340/C,120+y*190/R,340/C-6,190/R-6)
         }
       }
       text('Magnified slice of a synthetic gradient',40,402,30)
       for(let i=0;i<1115;i++){
         const steps=(n-1)/state.stretch,c=Math.min(1,Math.round((i/1114)*steps)/steps)
         ctx.fillStyle=`rgb(${18+221*c},${47+98*c},${81+3*c})`;ctx.fillRect(40+i,438,1,155)
       }
       output.textContent=`${n.toLocaleString('en-US')} codes · ${cols*rows} samples per chroma channel`
     }
     explain('Inspect the edge','The grid shows footprints, not sample siting. The display is a limited-precision illustration. Changing the simulated precision cannot turn the screen into a 20-bit monitor.','technology/sampling','Read the explanation')
   }
   if(id==='grade'){
     $('#tips').textContent='Compare a restrained look with the original on the left. Slide the division over the midtones.'
     img.src='./field/north.webp'
     choices(['North sea','Copper','Starlight','Tabletop'])
     range('look','Saturation',0,190,45,'%')
     range('contrast','Contrast',50,170,117,'%')
     range('gain','Brightness',50,160,106,'%')
     range('split','Wipe',0,100,46,'%')
     draw=()=>{
       const url='./field/'+['north','horizon','night','glass'][state.option]+'.webp'
       if(!img.src.endsWith(url.slice(1))){img.src=url;return}
       const x=w*state.split/100
       plate();ctx.save();ctx.beginPath();ctx.rect(x,0,w,h);ctx.clip()
       ctx.filter=`saturate(${state.look}%) contrast(${state.contrast}%) brightness(${state.gain}%)`;plate();ctx.restore()
       ctx.fillStyle='#fff9';ctx.fillRect(x,0,3,h);output.textContent='Original / look'
     }
     explain('View at delivery size','This is a display-referred creative preview using browser filters. It does not perform a log conversion or replace a calibrated grading monitor.','technology/log','Learn color management')
   }
   if(id==='focus'){
     $('#tips').textContent='Pull focus between three subjects at different depths and compare the effect of the aperture.'
     range('focus','Focus plane',.6,6,2,' m',.1);range('f','Aperture',1.4,16,2.8,'',.1)
     range('mm','Lens',24,85,50,' mm');range('iso','ISO',100,3200,400,'',100)
     draw=()=>{
       const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#101723');g.addColorStop(1,'#453020')
       ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
       const {focus,f,mm,iso}=state,ev=iso/400*(2.8/f)**2
       for(const [i,d] of [5,2,1].entries()){
         const x=[.79,.48,.18][i]*w,Y=h*(.6+.09*i),r=120*mm/50/Math.sqrt(d)
         const blur=mm*mm/(f*(focus*1000-mm))*Math.abs(d-focus)/d*w/36
         ctx.save();ctx.filter=`blur(${Math.min(40,blur*.5)}px) brightness(${Math.min(4,Math.sqrt(ev))})`
         const grad=ctx.createLinearGradient(x-r,0,x+r,0)
         ;['#231718','#d8883d','#ffc679','#d97734','#281912'].forEach((c,i)=>grad.addColorStop(i/4,c))
         ctx.fillStyle=grad;ctx.fillRect(x-r*.7,Y-r*2,r*1.4,r*2)
         ctx.fillStyle='#151b21';ctx.fillRect(x-r*.38,Y-r*2.5,.76*r,.5*r)
         text('ATLAS',x-r*.53,Y-r,.32*r,'#151819')
         ctx.restore();text(`${d} m`,x-28,Y+50)
       }
       output.textContent=`f/${state.f} · focus ${state.focus} m · ${(Math.log2(ev)).toFixed(1)} EV`
     }
     explain('Focal plane','Illustrative 36 mm sensor with a fixed shutter. Blur uses a thin-lens estimate. Brightness is relative to ISO 400 at f/2.8.','technology/optics','Explore lens choices')
   }
   draw()
 }
 return ()=>{live=false;cleanup()}
}

export { lab,labs };
