const root = document.documentElement;
const theme = document.getElementById('theme');
const dialog = document.getElementById('info');
function updateThemeLabel() {
  const light = root.dataset.theme === 'light';
  theme.title = light ? 'Use dark theme' : 'Use light theme';
  theme.setAttribute('aria-label', theme.title);
  document.querySelector('meta[name=theme-color]').content = light ? '#f4f7f6' : '#0c0f10';
}
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try {localStorage.setItem('atlas-home-theme',root.dataset.theme)} catch {}
  updateThemeLabel();
});
updateThemeLabel();
document.getElementById('about').addEventListener('click', () => {dialog.showModal();dialog.scrollTop=0});
document.getElementById('close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if(e.target !== dialog) return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)dialog.close();
});

/* Load only one third-party 3D viewer, when explicitly requested. */
const modelList = {
  "canon": {
    "brand": "canon",
    "id": "70e9787cf60143638408e3ecdcf8f115",
    "name": "Canon EOS R5 Mark II",
    "author": "chwash",
    "source": "https://sketchfab.com/3d-models/canon-eos-r5-mark-ii-0612015245-texture-fbx-70e9787cf60143638408e3ecdcf8f115"
  },
  "sony": {
    "brand": "sony",
    "id": "966bbdabebb64099907b110b1821db7b",
    "name": "Sony Alpha 7 IV",
    "author": "Metazeon",
    "source": "https://sketchfab.com/3d-models/sony-a7m4-camera-966bbdabebb64099907b110b1821db7b"
  },
  "fuji": {
    "brand": "fuji",
    "id": "fec5ee9474f74a228f9230909656f6bf",
    "name": "Fujifilm X-T5",
    "author": "3dUVpro",
    "source": "https://sketchfab.com/3d-models/camera-fujifilm-x-t5-fec5ee9474f74a228f9230909656f6bf",
    "note": "AI-generated model; appearance may differ from the actual X-T5."
  }
};
const modelDialog = document.getElementById('modelDialog');
const modelStage = document.getElementById('modelStage');
let modelTrigger;
document.querySelectorAll('.view3d').forEach(button => {
  button.addEventListener('click', () => {
    const model = modelList[button.dataset.model];
    if (!model) return;
    modelTrigger = button;
    document.getElementById('modelTitle').textContent = model.name;
    document.getElementById('modelAuthor').textContent = '3D model by ' + model.author + ' · Sketchfab';
    const source = document.getElementById('modelSource');
    source.href = model.source;
    const note = document.getElementById('modelNote');
    note.textContent = model.note || '';
    note.hidden = !model.note;
    const frame = document.createElement('iframe');
    frame.title = model.name + ' interactive 3D model';
    frame.allow = 'autoplay; fullscreen; xr-spatial-tracking';
    frame.allowFullscreen = true;
    frame.src = 'https://sketchfab.com/models/' + model.id + '/embed?autostart=1&ui_hint=2';
    modelStage.replaceChildren(frame);
    modelDialog.showModal();
  });
});
document.getElementById('closeModel').addEventListener('click', () => modelDialog.close());
modelDialog.addEventListener('click', e => {
  if (e.target !== modelDialog) return;
  const r = modelDialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modelDialog.close();
});
modelDialog.addEventListener('close', () => {
  modelStage.replaceChildren();
  modelTrigger?.focus();
});
