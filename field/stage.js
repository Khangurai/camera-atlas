import * as T from './three.module.min.js'

// The rig and tabletop share a perspective camera. A CPU projection is used on
// devices that disable WebGL, keeping orbit and exploded controls available.
function stage(canvas,rig){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1200/650,.035,90)
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 const renderer=gl?new T.WebGLRenderer({canvas,alpha:true,antialias:true,context:gl}):null
 if(renderer){renderer.setSize(1440,780,false);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.14}
 const ctx=gl?null:canvas.getContext('2d')
 const groups=Array.from({length:8},()=>new T.Group())
 scene.add(...groups)
 const rim=new T.DirectionalLight(0xffa164,4),key=new T.DirectionalLight(0xffdec4,3),fill=new T.DirectionalLight(0xbcd9ff,2.5)
 const ambient=new T.HemisphereLight(0xe9f3ff,0x5f4b40,1.15)
 key.position.set(3,5,4);fill.position.set(-4,1,3);rim.position.set(-1,4,-4)
 scene.add(ambient,key,rim,fill)
 const graphite=0x303a42,black=0x12171c,silver=0x909aa4,copper=0xd76526
 function put(group,geo,c,x,y,z,metal=.32,rough=.4){
   const mat=new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal})
   const mesh=new T.Mesh(geo,mat)
   mesh.position.set(x,y,z);groups[group].add(mesh)
   return mesh
 }
 const block=(g,c,x,y,z,w,h,d,m,r)=>put(g,new T.BoxGeometry(w,h,d),c,x,y,z,m,r)
 const tube=(g,c,x,y,z,r,h,axis='x',m,b,n=40)=>{
   const p=put(g,new T.CylinderGeometry(r,r,h,n),c,x,y,z,m,b)
   if(axis==='x')p.rotation.z=Math.PI/2
   if(axis==='z')p.rotation.x=Math.PI/2
   return p
 }
 const ball=(g,c,x,y,z,r)=>put(g,new T.SphereGeometry(r,22,12),c,x,y,z,.46,.24)
 const shifts=[[0,0,0],[-1.35,0,0],[-2.4,.12,0],[-.52,-.2,1.7],[.08,1.35,0],[1.6,.02,0],[0,-1.4,0],[.4,.64,0]]
 if(rig){
   block(0,graphite,.75,.04,0,1.66,1.48,1.4)
   for(const side of [-1,1]){
     for(const y of [-.65,.79])block(0,black,.72,y,.71*side,1.91,.13,.12)
     for(const x of [-.16,1.61])block(0,black,x,.07,.71*side,.14,1.58,.14)
     for(let j=0;j<9;j++)block(0,black,.94+j*.058,.42,.707*side,.029,.34,.02)
     for(let j=0;j<4;j++)tube(0,silver,.03+j*.38,-.65,.77*side,.03,.02,'z')
     for(let j=0;j<4;j++)tube(0,j===0?0xb43a24:0x121516,.12+j*.205,-.37,.727*side,.064,.05,'z')
     tube(0,black,.24,.24,.727*side,.23,.08,'z')
     tube(0,silver,.24,.24,.778*side,.138,.02,'z')
     block(0,black,1.19,-.16,.75*side,.43,.58,.09)
   }
   tube(0,silver,-.17,0,0,.568,.23)
   tube(1,black,-1.13,0,0,.493,1.72)
   for(const [x,r,h,c] of [[-.36,.534,.108,copper],[-.77,.55,.46,graphite],[-1.15,.535,.17,black],[-1.52,.58,.48,graphite],[-1.9,.59,.27,black],[-2.076,.603,.106,silver]]){
     tube(1,c,x,0,0,r,h)
   }
   for(let i=0;i<60;i++){
     const a=i*Math.PI/30,ca=Math.cos(a),sa=Math.sin(a)
     for(const [x,r,n] of [[-1.51,.585,.29],[-.73,.556,.18]]){
       const t=block(1,black,x,ca*r,sa*r,n,.028,.025)
       t.rotation.x=a
     }
     if(i%2===0)block(1,i%6?0x9aa5ac:0xffc463,-1.135,ca*.54,sa*.54,i%6?.042:.094,.014,.014)
   }
   tube(1,0x081820,-2.136,0,0,.55,.024)
   const glass=ball(1,0x173b54,-2.14,0,0,.472);glass.scale.x=.12
   const flare=ball(1,0x88d3ff,-2.199,.18,.14,.093);flare.scale.set(.08,.38,1)
   block(1,black,-1.17,-.7,0,.14,.46,.43)
   for(const side of [-1,1]){
     block(2,black,-2.38,.652*side,0,.59,.062,1.83).rotation.z=-side*.22
     block(2,graphite,-2.38,0,.86*side,.6,1.38,.058).rotation.y=side*.25
     block(2,black,-2.75,.712*side,0,.1,.082,2)
     block(2,black,-2.75,0,.96*side,.12,1.46,.085)
   }
   block(2,black,-2.98,.81,0,.85,.06,1.96).rotation.z=-.22
   block(3,black,-1.43,-.8,.66,.27,.31,.86)
   block(3,graphite,-1.43,-.49,.76,.27,.64,.35)
   tube(3,black,-1.43,-.32,1.02,.33,.33,'z')
   tube(3,0xd3cdbb,-1.43,-.32,1.21,.32,.08,'z')
   tube(3,graphite,-1.43,-.32,1.29,.23,.13,'z')
   tube(3,copper,-1.43,-.32,1.367,.08,.026,'z')
   block(4,graphite,-.37,1.13,.15,.16,.85,.14).rotation.z=.37
   block(4,black,-.61,1.85,.21,1.68,.99,.146)
   block(4,0x617b87,-.61,1.85,.21+.079,1.517,.838,.024,.08,.28)
   block(4,0x37454b,-.61,1.7,.315,1.502,.53,.012)
   block(4,0xba602d,-.61,1.537,.33,1.5,.205,.01)
   for(let j=0;j<4;j++)block(4,silver,-1.16+j*.16,1.44,.348,.085,.02,.01)
   for(let i=-1;i<=1;i+=2){
     block(4,silver,-.61,1.85+i*.253,.341,1.36,.01,.012)
     block(4,silver,-.61+i*.68,1.85,.341,.01,.51,.012)
   }
   block(5,graphite,1.87,.03,0,.18,1.54,1.18)
   block(5,black,2.31,.05,0,.78,1.49,1.09)
   block(5,graphite,2.38,.12,.556,.53,.85,.031)
   for(let j=0;j<4;j++)block(5,j<3?0x76b9ae:black,2.24+j*.1,.22,.582,.063,.1,.025)
   tube(5,black,1.91,1.12,-.41,.055,.84,'y')
   block(6,black,.12,-.83,0,3.21,.18,1.12)
   for(const s of [-1,1]){
     tube(6,silver,-.025,-.91,s*.4,.072,4.71)
     tube(6,black,-2.4,-.91,s*.4,.083,.074)
   }
   block(6,graphite,.17,-1.084,0,1.86,.18,1)
   tube(6,black,.17,-1.28,0,.48,.25,'y')
   block(7,black,.71,1.08,0,.22,.54,.47)
   block(7,graphite,.95,1.39,0,1.63,.17,.47)
   for(let j=0;j<10;j++)tube(7,black,.29+j*.147,1.483,0,.043,.025,'y')
 }else{
   ambient.intensity=.3;rim.intensity=1.4
   tube(0,0x323333,0,-.64,0,.83,.22,'y',.14,.51,56)
   tube(0,0xb58b67,0,-.535,0,.837,.026,'y')
   tube(0,0x1e252a,0,-.92,0,6.8,.34,'y',.13,.68,64)
   for(let j=0;j<18;j++){
     const a=j*Math.PI/9
     tube(0,j%2?0x2c4454:0x503e35,9.8*Math.sin(a),.8,9.8*Math.cos(a),.33,4,'y')
   }
   tube(0,0x925019,0,-.073,0,.327,.907,'y',.22,.24,64)
   tube(0,0x69371b,0,-.493,0,.331,.043,'y')
   tube(0,0xdfbd87,0,-.024,0,.333,.324,'y',.08,.48,64)
   for(let i=0;i<3;i++)block(0,0x371f14,0,.037-i*.055,.335,i===0?.228:.141,.02,.009)
   put(0,new T.CylinderGeometry(.135,.326,.075,48),0xc17736,0,.41,0)
   tube(0,0xdbac60,0,.499,0,.148,.143,'y',.63,.22)
   tube(0,0x23272a,0,.63,0,.201,.21,'y')
   tube(0,0xf1c579,0,.74,0,.187,.012,'y')
   for(let j=0;j<8;j++){
     let x=(j%4-1.5)*1.37,z=j>=4?-2.11:2.12
     tube(0,j%2?0x84552d:0x243544,x,-.43,z,.245,.83,'y')
   }
 }
 const proj=new T.Vector3()
 function software(){
   scene.updateMatrixWorld(true);camera.updateMatrixWorld(true)
   const frame=ctx.createImageData(1200,650),depth=new Float32Array(1200*650)
   depth.fill(Infinity)
   function raster(A,B,C,color){
    const x0=Math.max(0,Math.floor(Math.min(A[0],B[0],C[0]))),x1=Math.min(1199,Math.ceil(Math.max(A[0],B[0],C[0])))
    const y0=Math.max(0,Math.floor(Math.min(A[1],B[1],C[1]))),y1=Math.min(649,Math.ceil(Math.max(A[1],B[1],C[1])))
    const du=B[0]-A[0],dv=B[1]-A[1],mu=C[0]-A[0],mv=C[1]-A[1],det=du*mv-dv*mu
    if(Math.abs(det)<.0001)return
    const r=color>>16,g=(color>>8)&255,b=color&255
    for(let y=y0;y<=y1;y++){
      const py=y+.5-A[1]
      for(let x=x0;x<=x1;x++){
       const px=x+.5-A[0],u=(px*mv-py*mu)/det,v=(py*du-px*dv)/det
       if(u<0||v<0||u+v>1)continue
       const z=A[2]+u*(B[2]-A[2])+v*(C[2]-A[2]),k=y*1200+x
       if(z>=depth[k]||z< -1)continue
       depth[k]=z
       frame.data[k*4]=r;frame.data[k*4+1]=g;frame.data[k*4+2]=b;frame.data[k*4+3]=255
      }
    }
   }
   scene.traverse(o=>{
     if(!o.isMesh)return
     const attr=o.geometry.attributes.position,idx=o.geometry.index
     if(!idx)return
     const vectors=Array.from({length:attr.count},(_,i)=>new T.Vector3().fromBufferAttribute(attr,i).applyMatrix4(o.matrixWorld))
     const verts=vectors.map(p=>{const v=proj.copy(p).project(camera);return[(v.x+1)*600,(1-v.y)*325,v.z]})
     for(let i=0;i<idx.count;i+=3){
       const [a,b,c]=[idx.getX(i),idx.getX(i+1),idx.getX(i+2)]
       const [A,B,C]=[verts[a],verts[b],verts[c]]
       if(Math.max(A[2],B[2],C[2])>=1||(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])>=0)continue
       const n=vectors[b].clone().sub(vectors[a]).cross(vectors[c].clone().sub(vectors[a])).normalize()
       let lit=new T.Color().setScalar(.2*ambient.intensity)
       for(const l of [key,fill,rim])lit.add(l.color.clone().multiplyScalar(.36*l.intensity*Math.max(0,n.dot(l.position.clone().normalize()))))
       const color=lit.multiply(o.material.color).add(o.material.emissive).getHex()
       raster(A,B,C,color)
     }
   })
   ctx.putImageData(frame,0,0)
 }
 function render(s){
    const rad=Math.PI/180,angle=s.yaw*rad
    let label
    if(rig){
      groups.forEach((g,i)=>{
        g.position.fromArray(shifts[i]).multiplyScalar(s.spread*.01)
        for(const obj of g.children)obj.material.emissive.setHex(i===s.option?0x57260e:0x000000)
      })
      const d=(9.25+.046*s.spread)*100/s.zoom,v=s.pitch*rad
      camera.position.set(d*Math.sin(angle)*Math.cos(v),.33+d*Math.sin(v),d*Math.cos(angle)*Math.cos(v))
      camera.lookAt(-.09,.36,0)
      label=`${s.yaw}° orbit · ${s.spread}% separation`
    }else{
      const d=s.option===1?4.7*s.lens/50:s.near
      camera.fov=2*Math.atan(36/2/camera.aspect/s.lens)/rad
      camera.position.set(d*Math.sin(angle)+s.truck*Math.cos(angle),.34,d*Math.cos(angle)-s.truck*Math.sin(angle))
      camera.lookAt(s.truck*Math.cos(angle),.07,-s.truck*Math.sin(angle))
      key.position.set(4*Math.sin(s.key*rad),2,4*Math.cos(s.key*rad))
      key.color.set(0xffa260).lerp(new T.Color(0xafcdff),(s.temp-2600)/6600)
      key.intensity=s.option===3?0:s.pow/19
      fill.intensity=s.option===2?0:s.fill/18
      rim.intensity=s.option>=2?0:1.4
      label=`${s.lens} mm · ${d.toFixed(2)} m · 36 mm gate`
    }
    camera.updateProjectionMatrix()
    if(renderer)renderer.render(scene,camera)
    else software()
    return label
 }
 function dispose(){scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});renderer?.dispose();renderer?.forceContextLoss()}
 return {render,dispose}
}

export { stage };
