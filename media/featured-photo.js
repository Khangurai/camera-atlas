// Preserve the source photograph; remove only connected near-white studio
// background in the browser so the original camera can sit over each brand tint.
(() => {
  const eligible = /\/(?:canon-r8-mark-ii|sony-alpha1|fujifilm-xt6)\.webp(?:\?.*)?$/;
  const rendered = new Map();
  function render(img) {
    const src = img.currentSrc || img.src;
    if (!eligible.test(src) || !img.naturalWidth) return;
    if (rendered.has(src)) { img.src = rendered.get(src); return; }
    try {
      const scale = Math.min(1, 1200 / Math.max(img.naturalWidth,img.naturalHeight));
      const w = Math.round(img.naturalWidth*scale), h = Math.round(img.naturalHeight*scale);
      const c = document.createElement('canvas'); c.width=w; c.height=h;
      const ctx=c.getContext('2d',{willReadFrequently:true});
      if(!ctx) return;
      ctx.drawImage(img,0,0,w,h);
      const image=ctx.getImageData(0,0,w,h), d=image.data;
      const seen=new Uint8Array(w*h), queue=new Uint32Array(w*h); let read=0,write=0;
      function visit(p){
        if(seen[p])return;seen[p]=1;
        const i=p*4, lo=Math.min(d[i],d[i+1],d[i+2]), hi=Math.max(d[i],d[i+1],d[i+2]);
        if(lo<223 || hi-lo>28)return;
        queue[write++]=p;
        const a=Math.max(0,Math.min(1,(245-lo)/22));
        if(a<.01){d[i+3]=0;return;}
        for(let j=0;j<3;j++)d[i+j]=Math.max(0,Math.min(255,(d[i+j]-255*(1-a))/a));
        d[i+3]=Math.round(255*a);
      }
      for(let x=0;x<w;x++){visit(x);visit((h-1)*w+x);}
      for(let y=0;y<h;y++){visit(y*w);visit(y*w+w-1);}
      while(read<write){const p=queue[read++],x=p%w;if(x>0)visit(p-1);if(x<w-1)visit(p+1);if(p>=w)visit(p-w);if(p<w*(h-1))visit(p+w);}
      if(write< w*h*.02)return; // no light backdrop; preserve original
      let left=w,top=h,right=-1,bottom=-1;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>60){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}
      if(right<left||bottom<top)return;
      ctx.putImageData(image,0,0);
      const pad=Math.max(5,Math.round(Math.max(w,h)*.015));
      const cut=document.createElement('canvas');cut.width=right-left+1+pad*2;cut.height=bottom-top+1+pad*2;
      cut.getContext('2d').drawImage(c,left,top,right-left+1,bottom-top+1,pad,pad,right-left+1,bottom-top+1);
      const url=cut.toDataURL('image/webp',.94);rendered.set(src,url);img.src=url;
    }catch(e){ /* Original remains visible if canvas is unavailable. */ }
  }
  document.querySelectorAll('img[data-cutout]').forEach(img=>{
    img.addEventListener('load',()=>render(img));
    if(img.complete)render(img);
  });
})();
