(() => {
  const THEMES = {
    emerald: { name: 'Emerald', accent: '#54d68a', star: '#f2f7f3', g: ['#0f4f40', '#0b3a2f', '#07201a', '#050d0a'] },
    ocean:   { name: 'Ocean',   accent: '#5ac8fa', star: '#eaf6ff', g: ['#103f63', '#0b2d49', '#071d31', '#040e18'] },
    sunset:  { name: 'Sunset',  accent: '#ff9f5a', star: '#fff3e6', g: ['#5a2b2b', '#3a1c24', '#1d0f16', '#0c0709'] },
    violet:  { name: 'Violet',  accent: '#b58cff', star: '#f3edff', g: ['#3b2a6b', '#271b49', '#150f2c', '#08061a'] },
    mono:    { name: 'Mono',    accent: '#e6e6e6', star: '#ffffff', g: ['#2c2c2c', '#1c1c1c', '#111111', '#070707'] },
    crimson: { name: 'Crimson', accent: '#e5484d', star: '#ffe9ec', g: ['#8e1424', '#5e0d19', '#2a070d', '#080203'] }
  };
  const KEY = 'orb1tal-theme';
  function apply(key) {
    const t = THEMES[key] || THEMES.emerald;
    const style = document.documentElement.style;
    // Registered custom properties animate between values (see styles.css), so this tweens smoothly.
    style.setProperty('--accent', t.accent);
    style.setProperty('--star', t.star);
    t.g.forEach((colour, i) => style.setProperty('--g' + (i + 1), colour));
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
