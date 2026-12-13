(() => {
  const THEMES = {
    emerald: { name: 'Emerald', accent: '#54d68a', star: '#f2f7f3', top: '#0f4f40', mid: '#0b3a2f', low: '#07201a', bottom: '#050d0a' },
    ocean:   { name: 'Ocean',   accent: '#5ac8fa', star: '#eaf6ff', top: '#103f63', mid: '#0b2d49', low: '#071d31', bottom: '#040e18' },
    sunset:  { name: 'Sunset',  accent: '#ff9f5a', star: '#fff3e6', top: '#5a2b2b', mid: '#3a1c24', low: '#1d0f16', bottom: '#0c0709' },
    violet:  { name: 'Violet',  accent: '#b58cff', star: '#f3edff', top: '#3b2a6b', mid: '#271b49', low: '#150f2c', bottom: '#08061a' },
    mono:    { name: 'Mono',    accent: '#e6e6e6', star: '#ffffff', top: '#2c2c2c', mid: '#1c1c1c', low: '#111111', bottom: '#070707' }
  };
  const KEY = 'orb1tal-theme';
  function apply(key) {
    const t = THEMES[key] || THEMES.emerald;
    const style = document.documentElement.style;
    style.setProperty('--accent', t.accent);
    style.setProperty('--star', t.star);
    style.setProperty('--bg-grad', `linear-gradient(180deg,${t.top} 0%,${t.mid} 30%,${t.low} 65%,${t.bottom} 100%)`);
    document.documentElement.dataset.theme = THEMES[key] ? key : 'emerald';
    window.dispatchEvent(new Event('orb1tal-theme'));
  }
  window.ORB1TAL_THEMES = THEMES;
  window.ORB1TAL_setTheme = key => {
    try { localStorage.setItem(KEY, key); } catch {}
    apply(key);
  };
  let saved = 'emerald';
  try { saved = localStorage.getItem(KEY) || 'emerald'; } catch {}
  apply(saved);
})();
