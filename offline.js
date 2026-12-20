// Cache the field guides and calculators. The full camera photo archive stays online.
const version='beyond-field-01'
const assets=['./','./home.css?v=beyond','./home.js?v=3d3','./studio/core.js','./media/featured-photo.js?v=1','./media/my.ttf','./media/aperture.svg',
 ...['canon.svg','sony.svg','fujifilm.svg','canon-r8-mark-ii.webp','sony-alpha1.webp','fujifilm-xt6.webp'].map(x=>'./media/'+x),
 ...['site.js','sun.js','motion.js','dm.woff2','tools.js','stories.js','premiere.js','lab.js','production.js','index.json','forge.webp','night.webp','north.webp','glass.webp','horizon.webp'].map(x=>'./field/'+x)]
const urls=new Set(assets.map(p=>new URL(p,self.location).href))
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(c=>c.addAll(assets))))
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('beyond-field-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const u=new URL(event.request.url)
  if(u.origin!==self.location.origin)return
  const root=new URL('./',self.location)
  const isHome=event.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===root.pathname+'index.html')
  if(!isHome&&!urls.has(u.href)&&!/(stage|three\.core\.min|three\.module\.min)\.js$/.test(u.pathname))return
  event.respondWith((async()=>{
    const c=await caches.open(version),key=isHome?root.href:u.href
    try{
      const response=await fetch(event.request)
      if(response.ok&&response.type==='basic')c.put(key,response.clone()).catch(()=>{})
      return response
    }catch{return (await c.match(key))||Response.error()}
  })())
})
