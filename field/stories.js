const sources={
 "canon": [
  "Canon · Shooting in open gate",
  "https://www.usa.canon.com/learning/training-articles/training-articles-list/shooting-in-open-gate"
 ],
 "fuji": [
  "Fujifilm · X-H2S recording modes",
  "https://www.fujifilm-x.com/en-us/products/cameras/x-h2s/"
 ],
 "sony": [
  "Sony · FX3 Cinema Line",
  "https://electronics.sony.com/imaging/interchangeable-lens-cameras/all-interchangeable-lens-cameras/p/ilmefx3a"
 ],
 "sample": [
  "Chroma subsampling",
  "https://www.mir.com/DMG/chroma.html"
 ],
 "xocn": [
  "Sony · X-OCN workflow",
  "https://pro.sony/s3/2018/06/20153941/X-OCN_2018Z_VENICE-Workflow_2020.pdf"
 ],
 "grade": [
  "The Colorist Guide",
  "https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-18-Colorist-Guide.pdf"
 ],
 "grey": [
  "British Cinematographer · Shelly Johnson",
  "https://britishcinematographer.co.uk/shelly-johnson-asc-greyhound/"
 ],
 "axis": [
  "Eyelines and the 180° convention",
  "https://learnaboutfilm.com/film-language/sequence/180-degree-rule/"
 ],
 "shoot": [
  "Learn About Film · On set",
  "https://learnaboutfilm.com/making-a-film/organising-filmmaking-process/filming/"
 ],
 "sun": [
  "SunCalc",
  "https://github.com/mourner/suncalc"
 ],
 "mars": [
  "Dariusz Wolski · Interview",
  "https://mande.net/btl/awards/contender-cinematographer-dariusz-wolski-the-martian?amp=1"
 ],
 "nineteen": [
  "American Cinematographer · 1917",
  "https://theasc.com/article/lives-under-siege-the-goldfinch-and-1917/"
 ],
 "dune": [
  "American Cinematographer · Dune",
  "https://theasc.com/article/expanding-view-dune-part-two/"
 ],
 "opp": [
  "Filmmaker · Hoyte van Hoytema",
  "https://filmmakermagazine.com/123961-interview-hoyte-van-hoytema-oppenheimer/"
 ],
 "inter": [
  "CineMontage · Interstellar",
  "https://cinemontage.org/interstellar-exploration-space-well-filmmaking/"
 ],
 "gen": [
  "Ambient · Genlock",
  "https://faq.ambient.de/hc/en-001/articles/30370061374994-What-does-Genlock-and-Sync-mean"
 ],
 "audio": [
  "Sound Devices · 32-bit float",
  "https://www.sounddevices.com/astral-mini-32-bit-float-recording/"
 ],
 "shot": [
  "Learn About Film · Visual storytelling",
  "https://learnaboutfilm.com/whats-in-the-box-filmmaking-exercise/"
 ],
 "ch": [
  "Sony · Global shutter",
  "https://pro.sony/ue_us/press/hdc-f5500-35mm-4k-system-camera"
 ]
}
const chapters={
 "technology": [
  [
   "open-gate",
   "Open gate",
   "Recording",
   "horizon",
   "Can one take cover a theatrical frame and a phone screen?",
   "Open Gate နဲ့ ရိုက်ရင် အပေါ်အောက် နေရာပိုရလို့ 16:9 နဲ့ 9:16 အတွက် နောက်မှ သီးခြားဖြတ်နိုင်ပါတယ်။ အရေးကြီးတဲ့ အရာတွေကို ဘောင်နှစ်ခုဆုံတဲ့ နေရာမှာ ထားပါ။",
   "Read the active area",
   "An open gate mode records more of the sensor’s native shape than a widescreen crop. On the EOS C50, for example, the 3:2 Cinema RAW Light image is 6960 × 4640. The X-H2S offers internal 6.2K open gate up to 30p in 10-bit 4:2:2. Check the exact frame rate, codec and stabilization combination.",
   "Protect both deliveries",
   "Place the talent on the right third of the wide version. Slide a vertical guide over them. If that excludes the product or the other speaker, plan a separate vertical take. Check for microphones in the extra headroom.",
   "Mark the centre of the logo and both hands. Pull the two crops before breaking down the set.",
   "lab/gate",
   "Try the crop",
   "canon,fuji"
  ],
  [
   "sampling",
   "4:2:2 & bit depth",
   "Recording",
   "glass",
   "What survives a key, a hard grade or a saturated red edge?",
   "4:2:2 က အရောင်နမူနာယူပုံဖြစ်ပြီး 10-bit က နမူနာတစ်ခုမှာ တန်ဖိုး ဘယ်နှဆင့် သိမ်းနိုင်သလဲ ဆိုတာပါ။",
   "Count samples",
   "In a progressive 2 × 2 block, keep four luma samples. For each chroma channel, 4:4:4 keeps four, 4:2:2 keeps two and 4:2:0 keeps one. This matters at colored edges, especially hair against a green screen. Chroma placement varies by format.",
   "Count code values",
   "8-bit gives 256 possible codes per component, 10-bit gives 1,024 and 12-bit gives 4,096. A limited-range signal uses a subset. Extra precision can reduce banding after a strong grade. Focus, exposure and compression still matter.",
   "Record a saturated label and a smooth light falloff. Zoom in on the edge, then pull the same key from both recordings.",
   "lab/color",
   "Inspect sampling",
   "sample,sony"
  ],
  [
   "precision",
   "What does 20-bit mean?",
   "Recording",
   "forge",
   "Find which stage owns the number before you compare cameras.",
   "20-bit လို့ တွေ့ရင် sensor ဖတ်တဲ့အဆင့်လား၊ စက်ထဲမှာ တွက်ချက်တဲ့အဆင့်လား၊ ဖိုင်ထဲသိမ်းတဲ့ အဆင့်လား အရင်စစ်ပါ။",
   "Trace the signal",
   "Light becomes charge. An analog-to-digital converter turns that signal into codes. A camera can combine gain paths or use wider internal arithmetic before it writes a smaller file. A 20-bit integer has 1,048,576 possible values. That fact alone gives no measured stop count.",
   "Read three separate specifications",
   "Look up capture precision, processing precision and recorded codec independently. A hypothetical 20-bit processing stage feeding a 10-bit encoder still writes 10-bit samples. Sony describes 16-bit linear X-OCN separately from viewing and delivery formats.",
   "Compare a camera specification with the actual file properties in your editor. Write down subsampling, bit depth, transfer function and data rate on four separate lines.",
   "lab/color",
   "Try precision levels",
   "xocn"
  ],
  [
   "formats",
   "RAW, codecs & proxies",
   "Recording",
   "forge",
   "Choose a file the whole team can finish.",
   "RAW ရဲ့ အားသာချက်က ပြင်ဆင်နိုင်တဲ့ အဆင့်တွေ ပိုများတာပါ။ အချိန်တိုတဲ့အလုပ်မှာ ကိုယ့်စက်က အဆင်ပြေပြေဖွင့်နိုင်တဲ့ codec ကို အရင်စမ်းပါ။",
   "Acquisition",
   "RAW typically keeps sensor-oriented information for later interpretation. X-OCN, Cinema RAW Light and ProRes RAW need compatible decoding. Check your exact camera, recorder and editor together. A .mov extension identifies a container, not the codec inside.",
   "Editorial",
   "All-Intra compresses each frame independently. Long GOP can reuse information between frames. H.264, HEVC and AV1 are codec families, while ProRes 422 is a common intraframe working format. Test seeking, hardware decoding and storage on the edit machine.",
   "Generate proxies with matching timecode, reel names and audio channels. Relink a sample timeline to originals and export a five-second master.",
   "toolkit/proxy",
   "Estimate proxy size",
   "fuji,xocn"
  ],
  [
   "sensor",
   "Sensor architecture",
   "Image science",
   "night",
   "A sensor design changes how quickly and cleanly a frame can be read.",
   "BSI၊ stacked နဲ့ global shutter က မတူတဲ့ အချက်တွေကို ပြောတာပါ။ လှုပ်ရှားမှုများရင် သုံးမယ့် mode ရဲ့ readout ကို စမ်းပါ။",
   "Readout",
   "Backside illumination places wiring behind the light-sensitive side. Stacked and partially stacked designs put parts of the readout circuitry on other layers. They can increase throughput. Global shutter exposes all rows together. A rolling scan captures them at sequential times.",
   "Detail",
   "Oversampling reduces a higher-resolution readout to a smaller frame. Binning combines photosites. Line skipping omits some samples. Fine fabric can reveal aliasing that disappears in a casual wide shot. Sensor crop may change between modes.",
   "Pan a vertical doorframe in full width and high frame rate modes. Compare skew and field of view independently of shutter blur.",
   "lab/motion",
   "Study readout",
   "fuji,ch"
  ],
  [
   "latitude",
   "Dual gain & exposure latitude",
   "Image science",
   "horizon",
   "How much can you move a face up or down in the grade?",
   "အလင်းဆုံးအပိုင်း မပျောက်အောင် ကာကွယ်ပြီး အမှောင်ထဲက အရောင်နဲ့ အသေးစိတ် ဘယ်လောက်ကျန်သေးလဲ စမ်းပါ။",
   "Gain paths",
   "A dual-base system lets you choose different gain operating points. A dual-gain readout can combine differently amplified readings from one exposure. A second base does not automatically give extra highlight latitude in every mode.",
   "Test the usable range",
   "Expose an 18% card beside a face, a bright window and a textured black jacket. Bracket in one-stop steps. Normalize every take identically and match the card in post. Judge highlight clipping, hue shifts and shadow noise at delivery resolution.",
   "Repeat at both base settings under the lighting you will actually use. Keep a note of each profile’s reference grey.",
   "toolkit/exposure",
   "Match exposures",
   "sony"
  ],
  [
   "log",
   "Log, gamut & monitoring",
   "Image science",
   "glass",
   "What does the waveform see before and after your LUT?",
   "Log ပုံရဲ့ မီးအလင်းကို တိုင်းမယ်ဆိုရင် waveform က LUT မတင်ခင် signal လား၊ တင်ပြီး signal လား စစ်ပါ။",
   "Separate curve and color",
   "S-Log3, Canon Log 3 and F-Log2 are transfer curves. Pair each with the correct gamut. On a waveform, inspect the grey card against the camera maker’s chart. A false-color palette and zebra threshold only make sense for the signal feeding that monitor.",
   "Build one transform path",
   "Use a documented input transform, a working space such as ACES or DaVinci Wide Gamut, then an output transform. A display LUT can duplicate a transform if the editor already manages color. Check skin and product packaging against a reference.",
   "Bypass each node in turn. Check the RGB parade for a channel clipping before overall luma reaches the limit.",
   "lab/grade",
   "Test a look",
   "grade"
  ],
  [
   "hdr",
   "SDR, HDR & delivery",
   "Image science",
   "north",
   "A master needs a specified display target.",
   "ပေးပို့မယ့် screen အတွက် gamma နဲ့ color space ကို အရင်ဆုံး သတ်မှတ်ပါ။",
   "Choose the target",
   "Rec.709 is a common SDR delivery space. Rec.2020 specifies wide-gamut color primaries. PQ and HLG describe different HDR signal systems. Establish the monitoring environment, output luminance and file tags with the recipient.",
   "Check the trim",
   "An SDR version of an HDR grade needs a highlight and gamut check. Look at window texture, saturated reds and near-black separation. A technical conversion and a creative LUT have different jobs.",
   "Export a short range, reopen it in a color-managed project and compare scopes with the timeline before sending a master.",
   "toolkit/export",
   "Plan an export",
   "grade"
  ],
  [
   "optics",
   "Anamorphic & lens character",
   "On set",
   "forge",
   "Match the de-squeeze to the glass before framing.",
   "Anamorphic lens ရဲ့ squeeze နဲ့ monitor ရဲ့ desqueeze တူရပါမယ်။ Focus ပြောင်းရင် ဘောင်ပါ ပြောင်းသွားသလား စမ်းပါ။",
   "Width and light",
   "A 2× lens on a 6:5 gate gives a 2.4:1 image after horizontal de-squeeze. Scout with the correct monitor setting. T-stops account for measured transmission, while f-numbers describe aperture geometry.",
   "Character",
   "Pull focus past an edge and watch for breathing, distortion and changing flare. An MTF chart describes contrast transfer at different detail scales. Inspect actual out-of-focus points and coating flare for a creative match.",
   "Record a round object, chart and practical light at both focus marks. Check the round object looks round in post.",
   "toolkit/anamorphic",
   "Calculate desqueeze",
   "canon"
  ],
  [
   "tracking",
   "Focus & stabilization",
   "On set",
   "north",
   "Hold onto the subject through an interruption.",
   "လူတစ်ယောက် ကင်မရာရှေ့ ဖြတ်သွားတဲ့အခါ မူလ subject ဆီ focus ပြန်ရောက်ဖို့ ဘယ်လောက်ကြာလဲ စမ်းပါ။",
   "Subject recognition",
   "Recognition proposes a target. Phase or contrast measurements can drive focus. Test a face turning away from the key light, a foreground interruption and a replacement subject. For a deliberate rack, use repeatable manual marks.",
   "Stabilization",
   "IBIS moves the sensor. Optical stabilization moves a lens group. Electronic and gyro-assisted correction may need room for a crop. Test walking, intentional pans and a locked tripod separately. Watch the corners on wide lenses.",
   "Rehearse the same path with each stabilization mode. Compare vertical bounce and the way motion stops after a pan.",
   "lab/studio",
   "Move the camera",
   "sony"
  ],
  [
   "sync",
   "Timecode, genlock & video out",
   "On set",
   "forge",
   "A matching counter and a synchronized frame edge are different jobs.",
   "Timecode က ဗီဒီယိုနဲ့ အသံ အချိန်ကို တွဲဖို့ပါ။ Genlock က စက်တွေကြား frame စချိန် ညီအောင် ထိန်းပေးပါတယ်။",
   "Line up the labels",
   "Set the same exact frame rate and timecode convention, including drop-frame where relevant. Jam compatible units, shoot a slate and check for drift on a long take. Frame sync may require a shared genlock reference on supported devices.",
   "Check the whole signal path",
   "Verify the resolution, frame rate and clean feed over HDMI or SDI. A wireless receiver, splitter or monitor may limit a format or add latency. Confirm who sees a display transform and who receives the clean signal.",
   "Play a clap back through the actual path. Put the camera master and the recorder file side by side, then check first and last sync.",
   "toolkit/timecode",
   "Work in frames",
   "gen"
  ],
  [
   "virtual",
   "Virtual production & AI",
   "New workflows",
   "forge",
   "Keep a record of what happened on set and what changed later.",
   "LED wall ရဲ့ refresh နဲ့ shutter ကို တွဲစမ်းပါ။ AI နဲ့ ဖြည့်ထားတဲ့အပိုင်းတွေကို မူရင်းနဲ့ ခွဲမှတ်ထားပါ။",
   "In-camera VFX",
   "An LED volume can render a changing viewpoint from camera tracking and lens data. A bad nodal offset or time delay shows up as sliding geometry. Record a test move with physical objects crossing the virtual background. Check moiré, flicker and spill.",
   "Computational images",
   "Compare denoising and subject tracking with the unprocessed take at full speed. Look for unstable texture around hair, fine print and moving hands. Preserve the master, keep a change log and retain provenance metadata such as Content Credentials when available.",
   "Capture a clean plate, color reference and lens data alongside the hero take. Make the delivery notes explicit about generated or replaced material.",
   "filmmaking/plan",
   "Plan the plates",
   "grade"
  ]
 ],
 "filmmaking": [
  [
   "brief",
   "Creative direction",
   "Production",
   "glass",
   "What single change should the audience notice?",
   "ကြော်ငြာပြီးသွားတဲ့အခါ ကြည့်သူက ဘာတစ်ခုကို မှတ်မိသင့်လဲ အရင်ရွေးပါ။",
   "Write the brief in images",
   "Choose a promise the audience can see. For a glossy hair tool, open on a loose strand, cut to a controlled pass, then hold the finish in the same light. A matched angle makes the result easy to judge.",
   "Plan the deliverables",
   "Mark the lines that require voice, action, evidence or a product close-up. Put the final layout over a test frame before the shoot. Leave label space and allow for social overlays in both crops.",
   "Sketch three frames. Give each one a verb. Cut anything that repeats the same information.",
   "filmmaking/plan",
   "Write a shot list",
   "shot"
  ],
  [
   "workflow",
   "From script to set",
   "Production",
   "forge",
   "A good breakdown lets each department see its next decision.",
   "ဇာတ်ညွှန်းတစ်ခန်းစီအတွက် သရုပ်ဆောင်၊ နေရာ၊ အလင်း၊ အသံနဲ့ အချိန်ကို ခွဲရေးပါ။",
   "Preparation",
   "The director sets the dramatic beat. The DP translates it into lens, blocking and lighting choices. Production design controls the objects and color around the actors. Scout with a stand-in at the intended time, then group coverage by light direction.",
   "At call time",
   "The gaffer plans light, key grip shapes it and supports moves, and the 1st AC marks focus. Sound checks the boom path. Continuity tracks positions. The DIT or data wrangler records media IDs, verified copies and viewing transforms. Agree who owns each job on a small crew.",
   "After rehearsal, record the widest and tightest frame on a phone. Ask every department which corner will be hardest to keep clean.",
   "filmmaking/gear",
   "Choose a kit",
   "shoot"
  ],
  [
   "movement",
   "Blocking & camera movement",
   "Cinematography",
   "north",
   "When should the camera move first?",
   "ဇာတ်ကောင်နဲ့အတူ လိုက်ရွေ့ရင် သူ့အမြင်ကို လိုက်ကြည့်ရတယ်။ ကင်မရာက အရင်ရွေ့ရင် သူမမြင်သေးတာကို ပရိသတ်က အရင်သိနိုင်တယ်။",
   "Block the reveal",
   "Start a conversation with one actor hidden by a foreground edge. A lateral truck uncovers them through parallax. A pan from the same position only changes aim. A dolly changes distance. An orbit changes both background and eyeline.",
   "Choose a landing frame",
   "Mark the start, reveal and finish. Rehearse at dialogue speed with the operator, focus puller and boom. A clean hold on each end gives the editor room to choose when the audience sees the new information.",
   "Shoot a locked take, a move following the actor and a move preceding them. Watch without dialogue and name the person who seems to lead.",
   "lab/studio",
   "Try the move",
   "grey"
  ],
  [
   "framing",
   "Frames, lenses & perspective",
   "Cinematography",
   "horizon",
   "Where should the viewer stand in the scene?",
   "Perspective ပြောင်းတာက ကင်မရာထားတဲ့နေရာ ပြောင်းလို့ပါ။ တစ်နေရာတည်းက focal length ပြောင်းရင် ဘောင်ထဲမှာ ပါဝင်တဲ့အကျယ် ပြောင်းပါတယ်။",
   "Choose the distance first",
   "A close camera exaggerates the size difference between a hand and a face. Back away, then choose a longer focal length to hold the same face size. Background objects now take up more of the frame relative to the face.",
   "Leave useful space",
   "A high angle reveals paths and distances. A low angle can hide the floor and separate a face against the sky. Negative space gains meaning when the actor looks or moves toward it. Watch corners for accidental lines through a face.",
   "Match the same portrait size with two different lenses. Record your camera distance each time, then compare the background size.",
   "toolkit/fov",
   "Measure field of view",
   "shot"
  ],
  [
   "continuity",
   "Eyelines & coverage",
   "Cinematography",
   "north",
   "Will the cut preserve the geography of the room?",
   "စကားပြောသူနှစ်ယောက်ကြားက မျဉ်းကို သတ်မှတ်ပြီး ကင်မရာနေရာတွေကို အဲဒီမျဉ်းရဲ့ တစ်ဖက်တည်းမှာ အရင်ထားပါ။",
   "Cross with intention",
   "The 180° convention keeps screen direction consistent across singles. To cross the axis, let the viewer see the move, reestablish the room or cut to a neutral angle first. Match the eyeline height to the other actor.",
   "Give the edit options",
   "Roll a master, matching singles, reactions, hands and one clean insert. A substantial shift in angle or shot size helps neighboring shots cut. Repeat the action through the cut point and match which hand holds the prop.",
   "Cut a two-person exchange with the speaker off-screen for the most important line. Compare it with the version that stays on the speaker.",
   "filmmaking/plan",
   "Plan coverage",
   "axis"
  ],
  [
   "lighting",
   "Motivated light & contrast",
   "Cinematography",
   "forge",
   "A lamp in the frame can explain a light outside it.",
   "မျက်နှာရဲ့အမှောင်ဘက်ကို ပြန်လင်းစေချင်ရင် အဖြူကတ်နဲ့ ပြန်ထိုးပါ။ ပိုမှောင်ချင်ရင် အမည်းကတ်ကို နီးနီးထားပါ။",
   "Build direction",
   "Choose a window, lamp or sign as the apparent source. Extend it with a larger light from the same direction. Bring diffusion closer for a larger apparent source and softer shadow edges. Check spill on the wall separately.",
   "Control return",
   "Move a black flag toward the shadow cheek to subtract bounce. A two-stop difference between separately measured key and fill gives a 4 to 1 source ratio. A meter on the lit side may see both lights. Write down which convention you used.",
   "Lock exposure. Photograph key only, fill only, both, then both with negative fill. Compare face and background separately.",
   "lab/studio",
   "Light a set",
   "shoot"
  ],
  [
   "tabletop",
   "Product, beauty & glass",
   "Commercial",
   "glass",
   "How do you move a reflection without losing the label?",
   "ဖန်ဘူးနဲ့ သတ္တုမျက်နှာပြင်မှာ ဘာတွေထင်နေသလဲ ကြည့်ပါ။ စာတန်းရှင်းဖို့ မီးနဲ့ ကတ်ပြားတွေကို တစ်ခုပြီးတစ်ခု ရွှေ့စမ်းပါ။",
   "Build the surface",
   "A mirror-like product shows the sources around it. Start with a tall diffusion panel just behind the bottle. Move a strip behind that panel for a smooth gradient. Use two narrow black cards to define each edge. Rotate the bottle a few degrees before moving the camera.",
   "Separate the passes",
   "Light the label separately and record a clean plate with the camera locked. For beauty, move a large key until both the eye reflection and skin texture read. Record a neutral reference and protect color on skin and packaging.",
   "Make a 12-second spot. Hold the silhouette for two seconds, show the texture for three, reveal the name for four and end on a three-second pack shot.",
   "filmmaking/gear",
   "Pack the kit",
   "shot"
  ],
  [
   "high-speed",
   "High speed & motion control",
   "Commercial",
   "glass",
   "Slow motion only works if the short exposure reads clearly.",
   "အရင်ဆုံး လိုချင်တဲ့ အနှေးနှုန်းကိုရွေးပါ။ Frame rate တင်တဲ့အခါ မီးအလင်းနဲ့ flicker ကို ပြန်စစ်ပါ။",
   "Find the timing",
   "At 100 fps played at 25 fps, one real second lasts four seconds. With a 180° shutter the exposure falls from 1/50 to 1/200, costing two stops. A sharper splash may need a shorter shutter and more light.",
   "Repeat the move",
   "Program acceleration outside the usable section of a motorized slide. Mark the starting position and trigger cue. Shoot an empty pass, product pass and effect pass at identical focus and exposure. Test for flicker at the intended dimmer level.",
   "Cut on the first contact between a drop and the surface. Shift the sound transient one or two frames to judge impact.",
   "toolkit/slow",
   "Calculate slow motion",
   "shoot"
  ],
  [
   "sound",
   "Dialogue & 32-bit float",
   "Audio & post",
   "forge",
   "Get the microphone close enough that the room disappears.",
   "32-bit float နဲ့ အသံသိမ်းထားလည်း mic ကိုယ်တိုင် အသံကျယ်လွန်းလို့ ပျက်သွားတာကို ပြန်ပြင်မပေးနိုင်ပါဘူး။",
   "Record the performance",
   "A directional boom above frame can sound natural. A lav keeps distance consistent but may pick up clothing. Check both with headphones. A 32-bit float file can retain recoverable over-range samples within a suitable recording chain. Capsule or analog overload is permanent.",
   "Build the mix",
   "Record room tone and prop sounds separately. Cut dialogue first, bridge the edit with ambience, then place Foley and music. Check peak and integrated loudness against the actual delivery brief. Listen again on a small speaker.",
   "Have the speaker whisper and then speak loudly at performance distance. Confirm headroom and listen for distortion before rolling the scene.",
   "toolkit/audio",
   "Size the audio files",
   "audio"
  ],
  [
   "cut",
   "Editing, color & finishing",
   "Audio & post",
   "night",
   "Choose the moment the next shot becomes necessary.",
   "နောက်အခန်းက အသံကို ပုံမပြောင်းခင် ကြိုကြားစေရင် ကြည့်သူက ဇာတ်လမ်းနောက်ကို လိုက်ချင်လာတယ်။",
   "Build the edit",
   "A J-cut brings the next sound in early. An L-cut carries sound past the picture cut. Try both on a reaction. Keep one version with no music to hear the rhythm of dialogue and room tone. After lock, relink camera masters and compare against a guide export.",
   "Finish the sequence",
   "Balance exposure and white point before a look. Inspect temporal noise reduction around movement and sharpening around type. Check the grade on a managed display. Export separate texted and clean versions. Watch the entire encoded file for dropped frames, spelling, sync and levels.",
   "Make a ten-second stress test with a dissolve, fast pan, dark gradient and final title. Review it on both a phone and the reference display.",
   "technology/log",
   "Check the color path",
   "grade"
  ],
  [
   "data",
   "DIT, handoff & archive",
   "Audio & post",
   "forge",
   "Can another editor reconstruct this cut six months from now?",
   "ကတ်တစ်ကတ်စီရဲ့ folder အပြည့်ကို ကူးပြီး မူရင်းနဲ့ ကိုက်ညီကြောင်း စစ်ပါ။ Project file နဲ့ LUT တွေပါ တွဲသိမ်းပါ။",
   "On set",
   "Assign unique card IDs. Copy the intact card structure to separate destinations with checksum verification. Record operator, card ID, destination and status. Let the designated media owner authorize reuse after verification.",
   "In post",
   "Keep originals, project files, grade references, licensed assets, sound stems and a master. Choose XML, AAF or EDL for the receiving system and test a short round trip. A 3-2-1 plan keeps three copies across two kinds of storage with one copy off site.",
   "Restore a short section from the backup and check fonts, linked graphics, sound and color before wrapping.",
   "toolkit/backup",
   "Size the archive",
   "grade"
  ],
  [
   "photo",
   "Exposure & deliberate focus",
   "Photography",
   "north",
   "Which texture matters most in the final print?",
   "ရေပြင်လင်းတာနဲ့ တိမ်ထဲက အသေးစိတ်ကို တပြိုင်နက်ထိန်းဖို့ highlight ကို စစ်ပြီး exposure အဆင့်ခွဲရိုက်ပါ။",
   "Meter the scene",
   "Choose spot metering for a known tone or a broader meter as a starting point. With RAW you can test exposing toward the right of the histogram while protecting important channels. In-camera histograms often reflect a processed preview. Bracket a high-contrast, static scene.",
   "Place the focus plane",
   "For landscapes compare near and far texture at output size. Hyperfocal distance depends on an acceptable blur circle. More depth from a small aperture trades against diffraction. A static macro subject may benefit from a focus stack instead.",
   "Take three frames at f/5.6, f/8 and f/16 with matched exposure. Compare fine detail at the focal plane and at the edges of the desired depth.",
   "toolkit/dof",
   "Check depth of field",
   "shot"
  ],
  [
   "astro",
   "Stars & night sequences",
   "Photography",
   "night",
   "Plan for a dark horizon and a steady interval.",
   "လအလင်းနဲ့ နေဝင်ပြီး ကောင်းကင်မှောင်မယ့်အချိန်ကို အရင်ကြည့်ပါ။ ကြယ်တွေ အစင်းထင်နေသလား အနီးကပ်ချဲ့စစ်ပါ။",
   "Scout daylight first",
   "Pick foreground shapes and note where light pollution appears. Check moon altitude as well as phase. For a fixed tripod, a short trial with a bright star near an edge reveals trailing and coma. Focus on a magnified star, then lock it.",
   "Build a sequence",
   "Keep exposure and white balance consistent across a stable night. Allow for write time between starts. For trails minimize gaps. For a still, align stars and stack frames for noise reduction. The stationary ground needs a separate alignment.",
   "Estimate a 10-second clip at 24 fps. Capture 240 usable frames plus handles, then check the first few at full resolution.",
   "toolkit/sky",
   "Plan the night",
   "sun"
  ]
 ],
 "cinema": [
  [
   "greyhound",
   "Greyhound",
   "Film studies",
   "north",
   "How a moving camera puts the audience on the bridge.",
   "သင်္ဘောပေါ်က လှုပ်ရှားမှုကို ခံစားစေဖို့ ဘောင်ကို အမြဲညီအောင် ထိန်းမထားတဲ့အခါ ဘာတွေပြောင်းသွားလဲ ကြည့်ပါ။",
   "2020 · Aaron Schneider · DP Shelly Johnson",
   "Johnson describes carrying the camera on the shoulder for much of the bridge work. A practical moving set and digital sea had to feel like one changing environment. Study how the image follows a decision from a face to an instrument and back.",
   "Watch the handoff",
   "Follow one order through the room. Note where a voice leads the cut and where a glance motivates a reframe. A small correction can make the operator feel like another crew member trying to keep up.",
   "Stage an original exchange in a narrow room. Film once locked off, once on a shoulder. Let the person receiving the message motivate each move.",
   "filmmaking/movement",
   "Study blocking",
   "grey"
  ],
  [
   "oppenheimer",
   "Oppenheimer",
   "Film studies",
   "forge",
   "Color and monochrome give two ways into the same story.",
   "အရောင်ပြောင်းတဲ့နေရာတွေမှာ ဘယ်သူ့ဘက်က အဖြစ်အပျက်ကို ကြည့်နေရလဲ မှတ်ကြည့်ပါ။",
   "2023 · Christopher Nolan · DP Hoyte van Hoytema",
   "The production used specially developed large-format black-and-white stock for the Strauss perspective. The choice gives the audience an immediate clue about point of view. Study the faces for how local contrast carries attention without hue.",
   "Watch the eyes",
   "Compare how foreground and background separate by value. Observe where the brightest patch sits in a crowded room and which eye remains sharp on a close-up.",
   "Shoot a new portrait in color and inspect it in monochrome. Separate the subject from the wall using direction and brightness alone.",
   "lab/grade",
   "Test monochrome",
   "opp"
  ],
  [
   "interstellar",
   "Interstellar",
   "Film studies",
   "night",
   "How a human gesture holds together a change in scale.",
   "မြင်ကွင်းအကျယ်ကြီး ပြပြီးတဲ့နောက် လက်တစ်ဖက်၊ မျက်နှာတစ်ခုဆီ ပြန်ဖြတ်တဲ့အခါ ခံစားချက် ဘယ်လိုပြောင်းလဲသွားလဲ ကြည့်ပါ။",
   "2014 · Christopher Nolan · DP Hoyte van Hoytema",
   "The production combined 35 mm and IMAX photography. In the edit, watch how the film moves from an intimate detail to an environment too large to grasp at once. Listen for the sound element that survives each transition.",
   "Track an anchor",
   "Choose one sequence. At each cut, note the area of the screen your eye travels toward, the size of the subject and the duration of the hold. Pay attention to how the return to a face changes your sense of distance.",
   "Pair a fingertip against a window with an original landscape. Try the wide shot first and last. Keep one sound across both versions.",
   "filmmaking/framing",
   "Study framing",
   "inter"
  ],
  [
   "martian",
   "The Martian",
   "Film studies",
   "horizon",
   "One world across a stage and a location.",
   "နေရာနှစ်ခုမှာ ရိုက်ထားတာကို ဆက်ကြည့်တဲ့အခါ မြေပြင်အရောင်၊ အရိပ်ဦးတည်ချက်နဲ့ ဖုန်မှုန့်တွေ ကိုက်ညီသလား လေ့လာပါ။",
   "2015 · Ridley Scott · DP Dariusz Wolski",
   "The crew worked with NASA imagery and matched stage ground to the earth in Wadi Rum, Jordan. Study the relationship between the warm ground, neutral objects and the horizon. A consistent reference connects very different production spaces.",
   "Follow the shadow",
   "Pause on a cut between a wide exterior and a closer view. Compare shadow length, direction and softness. Then check a surface you expect to be neutral. These clues influence whether two shots feel continuous.",
   "Shoot the same object outside and on a tabletop set. Match the key direction first and color second. Grade the shots together.",
   "lab/studio",
   "Match direction",
   "mars"
  ],
  [
   "1917",
   "1917",
   "Film studies",
   "north",
   "Where does one operator’s move become another’s?",
   "နေရာနဲ့ သရုပ်ဆောင် အရှိန်တွေက ကင်မရာလမ်းကြောင်းကို ဘယ်လို ဆုံးဖြတ်ပေးထားလဲ ကြည့်ပါ။",
   "2019 · Sam Mendes · DP Roger Deakins",
   "The continuous-shot illusion depends on choreography as much as post-production. Follow how each environment supplies a path for the camera and space to change the distance to the performers.",
   "Mark the transitions",
   "Watch for a foreground object filling the frame or a turn into darkness. These are possible opportunities for a join. Treat them as observations unless a production source confirms a specific cut.",
   "Plan an original walk across a courtyard. Rehearse two connected camera paths, then match height, speed and focus at the handoff.",
   "filmmaking/plan",
   "Plan a handoff",
   "nineteen"
  ],
  [
   "dune",
   "Dune · Part Two",
   "Film studies",
   "horizon",
   "Can figure size carry a scene?",
   "ဘောင်ထဲမှာ လူက သေးသေးလေးပဲ ဖြစ်နေချိန်မှာတောင် ဘယ်အချက်က မျက်စိကို ဆွဲခေါ်သွားလဲ ရှာကြည့်ပါ။",
   "2024 · Denis Villeneuve · DP Greig Fraser",
   "The large desert vistas in this production provide a useful study in visual hierarchy. Trace the transition between distant terrain, a dark figure and the texture of clothing. Observe how a single moving edge can draw attention across a wide frame.",
   "Compare silhouettes",
   "Cover the bottom third of the composition and examine the horizon. Restore the foreground and compare the perceived distance between people. Note the moments when a sound cue signals scale before an image does.",
   "Include a recurring object of known size in a landscape. Change camera height until the object separates from the horizon and inspect the frame as a thumbnail.",
   "lab/gate",
   "Change the frame",
   "dune"
  ]
 ]
}

function lesson(area,page,slug){
 const [,title,,image,lead,my,h1,p1,h2,p2,drill,to,action,refs]=chapters[page].find(c=>c[0]===slug)
 const cinema=page==='cinema'
 const colors={forge:['191719','4b382d','96512e','e48b50','ffcf92'],horizon:['0b1720','394453','945237','df7a39','ffca76'],night:['0c101b','1f2b43','425470','778da5','c8d4dc'],north:['08151f','1e3444','415c6c','7994a7','cedde3']}
 area.innerHTML=`<div class="essay"><h2>${title}</h2><p class="lead">${lead}</p>
 <figure><img class="plate" src="./field/${image}.webp" alt="${cinema?'Original color study':'Illustrative photograph'}">${cinema?`<figcaption>Original palette study · ${colors[image].map(c=>`<i style="background:#${c}" title="#${c}"></i>`).join('')}</figcaption>`:''}</figure>
 <p lang="my">${my}</p><h3>${h1}</h3><p>${p1}</p><h3>${h2}</h3><p>${p2}</p>
 <div class="drill"><b>Try it on set</b><p>${drill}</p><a class="pill primary" href="#${to}">${action}</a></div>
 <div class="refs">Further reading ${refs.split(',').map(k=>`<a href="${sources[k][1]}" target="_blank" rel="noopener noreferrer">${sources[k][0]}</a>`).join('')}</div></div>`
}

export { lesson,chapters };
