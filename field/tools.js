
const tools=[]
let group
function tool(id,name,keys,fields,calc,note,link=''){
 tools.push({group,id,name,keys,fields,calc,note,link})
}
const num=(v,d=2)=>v===Infinity?'∞':Number(v.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d})
const dur=s=>{
 if(s<60)return num(s,3)+' s'
 const r=Math.round(s)
 return [Math.floor(r/3600),Math.floor(r/60)%60,r%60].map(x=>String(x).padStart(2,'0')).join(':')
}
const gb=n=>num(n,3)+' GB',mm=n=>num(n,2)+' mm',m=n=>Number.isFinite(n)?num(n,3)+' m':'∞',deg=n=>num(n,2)+'°',shutter=n=>n>=1?dur(n):'1/'+num(1/n,2)+' s'
const fps=['Playback fps',24,.1,1000],cap=['Capture fps',60,.1,100000],length=['Shoot duration · min',60,.001,525600],duration=['Final clip · s',30,.001,86400],gap=['Start interval · s',5,.01,86400]
const shots=['Frames',720,1,1e8,1],rate=['Bitrate · Mb/s',400,.01,100000],size=['Card · GB',256,.1,100000],copies=['Cameras',1,1,500,1],storage=['Footage · GB',180,.001,1e6],file=['Photo · MB',30,.001,5000],f=['Focal length · mm',35,1,3000],crop=['Crop factor',1,.1,10],ap=['Aperture · f/',2.8,.1,128],iso=['ISO',800,1,1e7],sec=['Shutter · 1/s',50,.001,1e6],sensor=['Sensor width · mm',36,.5,200],sw=['Image width · px',3840,1,1e6,1],sh=['Image height · px',2160,1,1e6,1],coc=['Blur circle · mm',.03,.001,1],dist=['Subject distance · m',3,.01,1e5],nd=['ND · stops',6,0,30],seconds=['Exposure · s',20,.00001,86400],hours=['Duration · h',2,.001,10000],charge=['Energy · Wh',98,.1,50000],power=['Rig draw · W',35,.1,100000],eff=['Usable power · %',85,1,100],light=['Light distance · m',2,.01,1000]
const video=(b,t)=>b*t*60/8000
const theory='Decimal GB at constant or average bitrate. Allow extra space for audio, metadata and variable rates.'
const optical='Rectilinear thin-lens approximation. Actual focus breathing, distortion and recording crop vary.'
group='Time & motion'
tool('timelapse','Timelapse','interval time lapse photo storage ကြယ်',[length,gap,fps,file,['Exposure · s',1,.00001,86400]],([t,i,p,b,e])=>{
 const n=Math.floor(t*60/i+1e-9)
 return {'Total shots':num(n,0),'Final clip':dur(n/p),'Card space':gb(n*b/1000),'Write window':e>=i?'Shorten exposure':dur(i-e)}
},'Counts complete intervals. Some cameras fire one extra frame at the start. Leave enough time to write each file.','filmmaking/astro')
tool('interval','Interval from clip','timelapse reverse',[length,duration,fps],([t,s,p])=>({'Start interval':dur(60*t/Math.ceil(s*p)),'Shots needed':Math.ceil(s*p)}),'Assumes equal start intervals. Add handles before calculating.')
tool('hyperlapse','Hyperlapse','walk distance steps',[['Route · m',120,.01],duration,fps],([d,t,p])=>({'Distance per step':Math.ceil(t*p)<2?'Need two frames':num(d*100/(Math.ceil(t*p)-1))+' cm','Positions':Math.ceil(t*p)}),'Includes the start and end positions. Keep one reference point in the same part of the frame.')
tool('slider','Motion control slider','travel rail',[['Travel · cm',80,.1],shots,gap],([d,n,t])=>n<2?null:{'Step per frame':mm(10*d/(n-1)),'Start to last frame':dur((n-1)*t)},'For move–settle–shoot moves. Allow for motor acceleration, exposure and settling at each point.')
tool('slow','Slow motion','fps conform playback',[cap,fps,['Real time · s',10,.01]],([c,p,t])=>({'Edit speed':num(100*p/c)+'%','Clip length':dur(t*c/p),'Duration factor':num(c/p)+'×'}),'Assumes each captured frame is displayed once. In-camera slow motion may already be conformed.','filmmaking/high-speed')
tool('shutter','Shutter angle','exposure motion blur speed',[['Frame rate · fps',24,.1,100000],['Angle · degrees',180,.1,360]],([p,a])=>({'Shutter speed':shutter(a/360/p),'Exposure':num(1000*a/360/p,3)+' ms'}),'Exposure time = shutter angle divided by 360 and by capture fps. Round to an available shutter speed.','lab/motion')
tool('angle','Angle from shutter','exposure reverse speed',[cap,['Shutter · 1/s',120,.01]],([p,s])=>({'Shutter angle':deg(p/s*360),'Fits frame':p>s?'Exposure too long':'Yes'}),'An exposure longer than one frame cannot be contained in a standard single frame interval.')
tool('frames','Frame count','fps duration',[duration,fps],([t,p])=>({'Whole frames':Math.round(t*p),'Frame duration':num(1000/p,4)+' ms'}),'Uses decimal frames per second and rounds to the nearest whole frame.')
tool('ramp','Speed ramp','retime speed percentage',[['Timeline length · s',6,.01],['Start speed · %',100,0],['End speed · %',25,0]],([t,a,b])=>({'Source consumed':dur(t*(a+b)/200),'Mean speed':num((a+b)/2)+'%'}),'For a linear speed change across timeline time. A Bezier curve can use a different amount of footage.')
tool('timecode','Timecode','frame offset sum subtract',[['Hours',1,0,99,1],['Minutes',12,0,59,1],['Seconds',45,0,59,1],['Frame',8,0,119,1],['Nominal fps',24,1,120,1],['Frame offset',-24,-1e9,1e9,1]],([h,m,s,f,p,o])=>{
 if(f>=p)return null
 const v=((h*60+m)*60+s)*p+f+o,a=Math.abs(v)
 return {'Result':(v<0?'−':'')+[Math.floor(a/p/3600),Math.floor(a/p/60)%60,Math.floor(a/p)%60,a%p].map(x=>String(x).padStart(2,'0')).join(':'),'Frame index':num(v,0)}
},'Non-drop-frame timecode only. Use the nominal integer rate. The frame field must be smaller than that rate.','technology/sync')
group='Storage & media'
tool('storage','Video storage','multi camera memory card space bitrate recording',[rate,length,size,copies],([b,t,c,n])=>({'Total footage':gb(video(b,t)*n),'Per camera':gb(video(b,t)),'Time per card':dur(c*8000/b),'Data rate':num(b/8)+' MB/s','Cards per camera':Math.ceil(video(b,t)/c)}),theory,'technology/formats')
tool('card','Card recording time','memory card capacity',[size,rate,['Reserve · %',10,0,99]],([c,b,r])=>({'Usable time':dur(c*8000/b*(1-r/100)),'Space held back':gb(c*r/100)}),theory)
tool('bitrate','Bitrate from a file','mbps data rate',[storage,length],([g,t])=>({'Average bitrate':num(8000*g/t/60)+' Mb/s','Average write':num(1000*g/t/60)+' MB/s'}),'Includes all streams present in the measured file.')
tool('write','SD speed class','v30 v60 v90 cfexpress threshold',[rate,['Headroom · %',20,0,500]],([b,r])=>{const target=b/8*(1+r/100),c=[6,10,30,60,90].find(n=>n>=target);return {'Target write':num(target)+' MB/s','SD threshold':c?'V'+c:'Above V90 minimum'}},'Minimum sequential write comparison only. Camera-approved media, bus type, peak rate and codec take priority. For CFexpress, check the approved card list.')
tool('raw','RAW photo storage','image size photo count',[shots,file,size],([n,b,c])=>({'Estimated space':gb(n*b/1000),'Frames per card':Math.floor(c*1000/b)}),'Use an average file from the same camera, compression and scene type.')
tool('proxy','Proxy storage','edit optimized media',[['Proxy rate · Mb/s',25,.01],length,copies],([b,t,n])=>({'Proxy folder':gb(video(b,t)*n),'Per camera':gb(video(b,t))}),theory)
tool('backup','Backup planner','DIT archive 3 2 1',[storage,['Total copies',3,1,50,1],['Drive reserve · %',15,0,99]],([g,n,r])=>({'Total capacity':gb(g*n/(1-r/100)),'Each destination':gb(g/(1-r/100))}),'Includes the original if counted. Keep physical copies independent and verify before reuse.','filmmaking/data')
tool('transfer','Data transfer','card reader offload',[storage,['Speed · MB/s',250,.1],['Copies in sequence',2,1,100,1]],([g,s,n])=>({'One pass':dur(g*1000/s),'Total copy time':dur(g*1000*n/s)}),'Use measured sustained speed. Verification can add another read pass.')
tool('upload','Upload time','internet Mbps',[storage,['Upload · Mb/s',50,.001],['Effective speed · %',85,1,100]],([g,s,r])=>({'Estimated upload':dur(g*8000/s*100/r)}),'Uses decimal units and the chosen effective throughput.')
tool('export','Export file size','master audio delivery',[['Video · Mb/s',18,.01],['Audio · kb/s',320,0],['Length · min',3,.01]],([b,a,t])=>({'Export size':gb(video(b+a/1000,t)),'Megabytes':num(1000*video(b+a/1000,t))+' MB'}),theory)
group='Optics & focus'
tool('crop','Crop factor','sensor equivalence focal length',[sensor,['Sensor height · mm',24,.5],f],([w,h,l])=>{const k=Math.hypot(36,24)/Math.hypot(w,h);return{'Diagonal factor':num(k,3)+'×','35 mm equivalent':mm(l*k)}},'Uses the active area diagonal. Aspect ratio influences horizontal and vertical matching.','lab/gate')
tool('fov','Field of view','lens angle view horizontal vertical',[f,sensor,['Sensor height · mm',24,.1],dist],([l,w,h,d])=>{const a=x=>deg(360/Math.PI*Math.atan(x/(2*l)));return {'Horizontal':a(w),'Vertical':a(h),'Diagonal':a(Math.hypot(w,h)),'Frame width':m(d*w/l)}},optical,'lab/studio')
tool('distance','Framing distance','subject width lens',[['Frame width · m',2,.001],sensor,f],([w,s,l])=>({'Camera distance':m(w*l/s)}),optical)
const H=(l,n,c)=>l*l/(n*c)+l
tool('dof','Depth of field','focus range near far',[f,ap,dist,coc],([l,a,d,c])=>{
 const u=d*1000,h=H(l,a,c)-l
 if(u<=l)return null
 const near=u*h/(h+u-l),far=h<=u-l?Infinity:u*h/(h-u+l)
 return {'Near limit':m(near/1000),'Far limit':m(far/1000),'Depth':m((far-near)/1000),'Hyperfocal':m((h+l)/1000)}
},'Distance from the lens principal plane must exceed focal length. Choose the circle of confusion for your final display.','filmmaking/photo')
tool('hyperfocal','Hyperfocal distance','landscape focus',[f,ap,coc],([l,a,c])=>({'Focus at':m(H(l,a,c)/1000),'Near limit':m(H(l,a,c)/2000)}),'Ideal thin lens. The chosen acceptable blur circle controls the result.')
tool('equiv','Lens equivalence','crop aperture',[f,ap,crop],([l,a,c])=>({'Full-frame lens':mm(l*c),'Matching depth':'f/'+num(a*c)}),'For matching framing, aspect and distance. Keep exposure calculations at the actual aperture.')
tool('anamorphic','Anamorphic','desqueeze aspect ratio',[sw,sh,['Squeeze',1.33,.2,5]],([w,h,s])=>({'Display ratio':num(w*s/h,3)+':1','Desqueezed width':Math.round(w*s)+' px'}),'Square-pixel output at source height. Confirm the de-squeeze factor for the actual lens.','technology/optics')
tool('tele','Teleconverter','extender aperture loss',[f,ap,['Multiplier',1.4,1,5]],([l,a,k])=>({'Focal length':mm(l*k),'Max aperture':'f/'+num(a*k),'Light loss':num(2*Math.log2(k))+' stops'}),'Assumes a compatible converter. Check clearance and autofocus support with the manufacturer.')
tool('macro','Macro framing','magnification reproduction',[sensor,['Magnification · ×',1,.001,50]],([w,k])=>({'Subject width':mm(w/k),'Magnification':num(k,3)+'×'}),'Width of a subject that fills the sensor at a given reproduction ratio.','filmmaking/tabletop')


group='Exposure & light'
const ev=(a,s,i)=>Math.log2(a*a*s*100/i)
tool('ev','Exposure value','EV ISO',[ap,sec,iso],([a,s,i])=>({'EV at ISO 100':num(ev(a,s,i)),'Setting EV':num(Math.log2(a*a*s))}),'Normalizes aperture and time to ISO 100. Scene luminance and meter calibration are separate.')
tool('exposure','Match exposures','equivalent shutter triangle',[ap,sec,iso,['New f/',4,.1],['New ISO',400,1]],([a,s,i,b,j])=>({'New shutter':shutter((b/a)**2*i/j/s),'EV at ISO 100':num(ev(a,s,i))}),'Matches nominal brightness. Motion blur, noise and depth of field may change.','technology/latitude')
tool('nd','ND filter','neutral density filters',[['Metered · 1/s',800,.001],['Target · 1/s',50,.001]],([a,b])=>a<b?{'Change needed':num(Math.log2(b/a))+' stops more light'}:{'ND strength':num(Math.log2(a/b))+' stops','Filter factor':'ND'+num(a/b),'Optical density':num(Math.log10(a/b))},'Fixed aperture and ISO. Use the closest available density and recheck exposure.')
tool('long','Long exposure','ND filter daylight',[sec,nd],([s,n])=>({'Filtered exposure':dur(2**n/s),'Transmission':num(100/2**n,6)+'%'}),'For unchanged light. At long exposures recheck sky brightness, light leaks and hot pixels.')
tool('ratio','Lighting ratio','key to fill contrast',[['Key only · lux',800,.01],['Fill only · lux',200,.01]],([k,b])=>({'Key / fill':num(k/b)+' : 1','Combined / fill':num((k+b)/b)+' : 1','Key difference':num(Math.log2(k/b))+' stops'}),'Meter each source independently. Combined assumes both reach the bright side and only fill reaches the shadow.','filmmaking/lighting')
tool('falloff','Inverse square law','lighting distance falloff',[light,['Measured lux',1000,0],['New distance · m',4,.01]],([a,b,c])=>({'New illuminance':num(b*(a/c)**2)+' lux','Change':num(2*Math.log2(a/c))+' stops'}),'Approximation for a small point source. Close softboxes and focused beams behave differently.','lab/studio')
tool('flash','Flash guide number','flash power ISO',[['GN · metres at ISO 100',36,.1],iso,ap,['Power · fraction',.25,.0001,1]],([g,i,a,p])=>({'Working distance':m(g*Math.sqrt(i/100*p)/a),'Effective GN':num(g*Math.sqrt(i/100*p))}),'Direct bare flash at rated zoom, standard sync and no diffusion.')
tool('lux','Lux and foot-candles','illuminance light meter',[['Lux',1000,0]],([l])=>({'Foot-candles':num(l/10.76391,3),'Lux':num(l)}),'One foot-candle is one lumen per square foot.')
tool('flicker','Flicker test','50Hz 60Hz shutter speed frequency',[['Mains frequency · Hz',50,1],['Frame rate · fps',25,.1]],([h,p])=>{
 const max=Math.floor(2*h/p)
 return max?Object.fromEntries(Array.from({length:Math.min(max,5)},(_,i)=>['Test '+(i+1),shutter((i+1)/(2*h))+' · '+deg(360*p*(i+1)/(2*h))])):{'Test result':'No full cycle fits'}
},'Candidates for twice-mains modulation. PWM LEDs and screens can use unrelated frequencies. Test the actual fixture at working brightness.','filmmaking/high-speed')
tool('kelvin','Color temperature','mired white balance gel',[['Source · K',3200,1000,50000],['Target · K',5600,1000,50000]],([a,b])=>({'Mired shift':num(1e6/b-1e6/a),'Direction':a===b?'Neutral':a<b?'Cooler':'Warmer'}),'Gel correction estimate. Spectral spikes and green–magenta tint require independent checks.')
group='Night & daylight'
const pitch=['Pixel pitch · μm',4,.1,100]
tool('500','500 rule','astrophotography stars',[['Lens · mm',16,1],crop],([l,c])=>({'Trial exposure':dur(500/l/c)}),'Rough fixed-tripod starting point. Modern sensors can show trails much sooner. Zoom in and inspect.','filmmaking/astro')
tool('npf','Simplified NPF rule','milky way stars pixel pitch',[['Actual lens · mm',16,.1],ap,pitch],([l,a,p])=>({'Trial exposure':dur((35*a+30*p)/l)}),'Simplified NPF estimate for an untracked camera. Actual focal length, no crop multiplier. Declination, output size and tolerated blur affect the limit.')
tool('pitch','Pixel pitch','sensor photosite size',[sensor,['Native width · px',6000,1,1e6,1]],([w,p])=>({'Pixel pitch':num(1000*w/p,3)+' μm'}),'Use native sensor columns at full resolution before resizing.')
tool('trail','Star trails','starlapse star arc',[seconds,['Gap after shot · s',1,0],shots],([e,g,n])=>({'Sequence length':dur(n*e+(n-1)*g),'Sky rotation':deg((n*e+(n-1)*g)*360/86164.09),'Exposure duty':num(n*e/(n*e+(n-1)*g)*100)+'%'}),'Rotation around a celestial pole. Apparent trail length also depends on declination, framing and lens.')
tool('stack','Astro stacking','dark bias flat light exposure',[seconds,['Lights',60,1,1e6,1],['Darks',15,0,1e6,1],['Flats',20,0,1e6,1],['Bias frames',20,0,1e6,1],file],([s,n,d,l,b,f])=>({'Integration':dur(n*s),'Files':n+d+l+b,'Card space':gb((n+d+l+b)*f/1000),'Ideal SNR gain':num(Math.sqrt(n))+'×'}),'Random independent noise and equal light exposures assumed. Calibration frames add storage, not light integration.')
tool('dew','Dew point','lens condensation temperature',[['Temperature · °C',19,-40,60],['Humidity · %',85,.1,100]],([t,h])=>{const x=Math.log(h/100)+17.62*t/(243.12+t),d=243.12*x/(17.62-x);return{'Estimated dew point':num(d,1)+' °C','Air temperature margin':num(t-d,1)+' °C'}},'Approximate Magnus formula over water. A lens surface can cool below the surrounding air temperature.')
const now=new Date(Date.now()+390*60000)
const geo=[['Latitude',16.8409,-90,90],['Longitude',96.1735,-180,180],['UTC offset · hours',6.5,-12,14],['Local date',now.toISOString().slice(0,10),'date'],['Local time',now.toISOString().slice(11,16),'time']]
function celestial([lat,lon,off,date,clock='12:00'],id){
 const t=new Date(Date.parse(date+'T'+clock+'Z')-off*36e5),day=new Date(Date.parse(date+'T12:00Z')-off*36e5)
 if(!Number.isFinite(t.getTime()))return null
 const F=d=>isNaN(+d)?'No crossing':new Date(+d+off*36e5).toISOString().slice(11,16)
 const sc=window.SunCalc,T=sc.getTimes(day,lat,lon),S=sc.getPosition(t,lat,lon),M=sc.getMoonPosition(t,lat,lon),I=sc.getMoonIllumination(t)
 const az=x=>deg((x*180/Math.PI+540)%360),alt=x=>deg(x*180/Math.PI)
 if(id==='sky'){
   const ra=266.4168,dec=-29.0078,r=Math.PI/180,ha=(280.46061837+360.98564736629*(+t/86400000-10957.5)+lon-ra)*r
   const a=Math.asin(Math.sin(lat*r)*Math.sin(dec*r)+Math.cos(lat*r)*Math.cos(dec*r)*Math.cos(ha))
   return {'Galactic centre altitude':alt(a),'Centre bearing':az(Math.atan2(Math.sin(ha),Math.cos(ha)*Math.sin(lat*r)-Math.tan(dec*r)*Math.cos(lat*r))),'Sun altitude':alt(S.altitude),'Moon altitude':alt(M.altitude),'Geometric window':a>0&&S.altitude< -18*r?'Core above dark horizon':'Try another time'}
 }
 if(id==='moon')return {'Moon illuminated':num(I.fraction*100,1)+'%','Phase':['New','Waxing crescent','First quarter','Waxing gibbous','Full','Waning gibbous','Last quarter','Waning crescent'][Math.round(I.phase*8)%8],'Altitude':alt(M.altitude),'Bearing':az(M.azimuth)}
 if(id==='sun')return {'Sunrise':F(T.sunrise),'Solar noon':F(T.solarNoon),'Sunset':F(T.sunset),'Sun bearing':az(S.azimuth),'Sun altitude':alt(S.altitude)}
 if(id==='blue')return {'Morning begins':F(T.dawn),'Morning ends':F(T.blueEnd),'Evening begins':F(T.blueStart),'Evening ends':F(T.dusk)}
 if(id==='golden')return {'Morning begins':F(T.blueEnd),'Morning ends':F(T.goldenHourEnd),'Evening begins':F(T.goldenHour),'Evening ends':F(T.blueStart)}
 return {'Astronomical dawn':F(T.nightEnd),'Nautical dawn':F(T.nauticalDawn),'Civil dawn':F(T.dawn),'Civil dusk':F(T.dusk),'Nautical dusk':F(T.nauticalDusk),'Astronomical dusk':F(T.night)}
}
if(typeof window!=='undefined'&&window.SunCalc)window.SunCalc.addTime(-4,'blueEnd','blueStart')
for(const [id,title,note] of [['sky','Milky Way planner','Approximate J2000 centre position. The horizon test excludes weather, moonlight, light pollution and terrain.'],['moon','Moon phase & position','Illuminated fraction and approximate lunar direction at the chosen time.'],['sun','Sun position & sunset','Solar direction at your chosen time, with sunrise and sunset for that day.'],['golden','Golden hour','Defined here as −4° to +6° solar elevation.'],['blue','Blue hour','Defined here as −6° to −4° solar elevation.'],['twilight','Twilight','Civil, nautical and astronomical crossings at −6°, −12° and −18°.']])
tool(id,title,'astronomy location daylight sun moon',geo.slice(0,['sky','moon','sun'].includes(id)?5:4),v=>celestial(v,id),note+' Approximate local times. Defaults to Yangon. Use east-positive longitude, the local UTC offset for that date and bearings clockwise from true north. Shared links include your coordinates.','filmmaking/astro')
group='Power & delivery'
tool('battery','Battery runtime','V-mount power watt hours',[charge,power,eff],([w,p,r])=>({'Runtime':dur(w*r/100/p*3600),'Usable energy':num(w*r/100)+' Wh'}),'An estimate based on average power. Confirm output voltage and peak current with the equipment maker.')
tool('mount','V-mount power budget','camera rig monitor power runtime',[['Camera · W',18,.1],['Monitor · W',12,0],['Other gear · W',8,0],charge,hours,eff],([a,b,c,w,t,r])=>({'Draw':num(a+b+c)+' W','Time per pack':dur(w*r/100/(a+b+c)*3600),'Packs needed':Math.ceil((a+b+c)*t/(w*r/100))}),'Usable energy estimate only. Test the actual rig and leave a spare.')
tool('bank','Power bank','mAh USB runtime',[['Capacity · mAh',20000,1],['Cell voltage · V',3.7,.1],power,eff],([a,v,p,r])=>({'Rated energy':num(a*v/1000)+' Wh','Estimated time':dur(a*v/1000*r/100/p*3600)}),'Use the voltage at which the mAh was specified. Confirm the USB output profile separately.')
tool('audio','Audio storage','wav PCM 32-bit sound',[['Sample rate · kHz',48,1,768],['Bit depth',24,8,64,1],['Channels',2,1,256,1],hours],([k,b,c,h])=>({'Uncompressed PCM':gb(k*b*c*h*3600/8e6),'Stream':num(k*b*c/1000,3)+' Mb/s'}),'Assumes tightly packed samples and no file header. Some recorders pad 24-bit samples.','filmmaking/sound')
tool('delay','Audio delay','speed of sound sync',[['Distance · m',10,0,1e5],['Temperature · °C',20,-40,60],fps],([d,t,p])=>({'Travel time':num(1000*d/(331.3+.606*t))+' ms','Delay in frames':num(p*d/(331.3+.606*t))}),'Approximate propagation in air. Device latency and wireless buffering are additional.')
tool('aspect','Aspect ratio','resolution pixels width height',[sw,sh,['Target width · px',1920,1,1e6,1]],([w,h,t])=>{function gcd(a,b){return b?gcd(b,a%b):a}const g=gcd(w,h);return{'Aspect':w/g+':'+h/g,'Decimal':num(w/h,4)+':1','New height':Math.round(t*h/w)+' px'}},'Assumes square pixels and rounds the result to the nearest pixel.')
tool('resize','Resolution scaling','resize upscale downscale',[sw,sh,['Scale · %',50,.001,5000]],([w,h,s])=>({'Width':Math.round(w*s/100)+' px','Height':Math.round(h*s/100)+' px','Pixel count':num(w*h*s*s/1e10)+' MP'}),'Uniform scaling. Some encoders require even image dimensions.')
tool('reframe','Crop & reframe','vertical horizontal crop tiktok',[sw,sh,['Delivery width',1080,1,1e6,1],['Delivery height',1920,1,1e6,1]],([w,h,x,y])=>{const k=Math.min(w/x,h/y);return{'Source crop':Math.floor(x*k)+' × '+Math.floor(y*k),'Area retained':num(100*x*y*k*k/(w*h))+'%','Output scale':num(100/k)+'%'}},'Largest inside crop, rounded down to whole pixels. A scale over 100% requires enlargement.','lab/gate')
tool('print','Print size','photography dpi ppi',[sw,sh,['Pixels per inch',300,1,5000]],([w,h,p])=>({'Inches':num(w/p)+' × '+num(h/p),'Centimetres':num(w*2.54/p)+' × '+num(h*2.54/p)}),'Image PPI before resampling, separate from printer dots per inch.')
tool('budget','Production budget','rental crew fees MMK cost',[['Shoot days',2,.1],['Gear per day',100000,0],['Crew per day',150000,0],['Location total',50000,0],['Post total',120000,0],['Contingency · %',10,0,1000]],([d,g,c,l,p,r])=>{const b=d*(g+c)+l+p;return {'Subtotal':num(b),'Reserve':num(b*r/100),'Total':num(b*(1+r/100))}},'Sample inputs only. Use one currency for all fields. Include transport, permits, insurance and taxes as applicable.')


function calculator(area,id){
 const def=tools.find(t=>t.id===id),q=new URLSearchParams(location.search)
 const special=x=>typeof x[2]==='string'
 const valid=(x,v)=>special(x)?(x[2]==='date'?/^\d{4}-\d{2}-\d{2}$/:/^\d{2}:\d{2}$/).test(v):v!==null&&v!==''&&Number.isFinite(+v)&&+v>=x[2]&&+v<=(x[3]??1e9)&&(!x[4]||Number.isInteger(+v))
 const ids=def.fields.map((x,i)=>id+i)
 area.innerHTML=`<h2>${def.name}</h2><div class="fields calculator">${def.fields.map((x,i)=>`<label>${x[0]}<input type="${special(x)?x[2]:'number'}" ${special(x)?'':`min="${x[2]}" max="${x[3]??1e9}" step="${x[4]??'any'}" inputmode="decimal"`} data-share="${ids[i]}" required></label>`).join('')}</div>
 <div class="chips"><button class="pill" id="reset">Reset values</button></div><div class="outputs" aria-live="polite"></div>
 <p class="note">${def.note}</p>${def.link?`<a class="related" href="#${def.link}">Open related guide</a>`:''}`
 const fields=[...area.querySelectorAll('input')],out=area.querySelector('.outputs')
 function update(){
   const args=fields.map((el,i)=>special(def.fields[i])?el.value:el.valueAsNumber)
   let invalid=fields.findIndex((el,i)=>!el.validity.valid||!valid(def.fields[i],el.value))
   fields.forEach((f,i)=>f.setAttribute('aria-invalid',i===invalid))
   if(invalid>=0){out.textContent=fields[invalid].validationMessage||'Check '+def.fields[invalid][0];return}
   const answer=def.calc(args)
   if(!answer){out.textContent='Check the combination of values against the notes below.';return}
   out.innerHTML=Object.entries(answer).map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('')
 }
 fields.forEach((e,i)=>{const v=q.get(ids[i]);e.value=valid(def.fields[i],v)?v:def.fields[i][1];e.oninput=update})
 area.querySelector('#reset').onclick=()=>{fields.forEach((e,i)=>e.value=def.fields[i][1]);update()}
 update()
}

export { tools,calculator };
