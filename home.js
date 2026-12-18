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
