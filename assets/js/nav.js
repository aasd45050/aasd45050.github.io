(() => {
  const itemsBox = document.querySelector('.site-nav-items');
  if (!itemsBox) return;
  const indicator = itemsBox.querySelector('.nav-indicator');
  const items = [...itemsBox.querySelectorAll('.nav-item')];
  const activeItem = () => itemsBox.querySelector('.nav-item.is-active') || items[0];

  // Green highlight that slides to the item under the pointer or keyboard focus.
  function moveTo(el) {
    if (!el) return;
    indicator.style.left = el.offsetLeft + 'px';
    indicator.style.width = el.offsetWidth + 'px';
    indicator.style.opacity = 1;
    items.forEach(item => item.classList.toggle('is-target', item === el));
  }
  items.forEach(item => {
    item.addEventListener('pointerenter', () => moveTo(item));
    item.addEventListener('focus', () => moveTo(item));
  });
  itemsBox.addEventListener('pointerleave', () => moveTo(activeItem()));
  itemsBox.addEventListener('focusout', () => moveTo(activeItem()));
  window.addEventListener('resize', () => moveTo(activeItem()));
  requestAnimationFrame(() => moveTo(activeItem()));

  // Settings panel
  const settingsBtn = document.getElementById('settingsButton');
  const panel = document.getElementById('settingsPanel');
  function setPanel(open) {
    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
    settingsBtn.setAttribute('aria-expanded', String(open));
  }
  const isOpen = () => panel.classList.contains('is-open');
  settingsBtn.addEventListener('click', event => {
    event.stopPropagation();
    setPanel(!isOpen());
  });
  document.addEventListener('click', event => {
    if (isOpen() && !panel.contains(event.target) && event.target !== settingsBtn) setPanel(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setPanel(false);
  });

  // Themes
  const themeBox = document.getElementById('themeOptions');
  function renderThemes() {
    const themes = window.ORB1TAL_THEMES || {};
    const current = document.documentElement.dataset.theme || 'emerald';
    themeBox.innerHTML = Object.entries(themes).map(([key, t]) =>
      `<button type="button" class="theme-option${key === current ? ' is-selected' : ''}" data-theme="${key}" aria-pressed="${key === current}"><span class="theme-swatch" style="background:${t.accent}"></span>${t.name}</button>`
    ).join('');
  }
  themeBox.addEventListener('click', event => {
    const button = event.target.closest('[data-theme]');
    if (button) window.ORB1TAL_setTheme(button.dataset.theme);
  });
  window.addEventListener('orb1tal-theme', renderThemes);
  renderThemes();

  // Pause animations (stars stay in place, other effects keep running)
  const pauseBtn = document.getElementById('pauseAnimations');
  if (pauseBtn) {
    const renderPause = () => {
      pauseBtn.textContent = window.ORB1TAL_isPaused && window.ORB1TAL_isPaused() ? 'Resume Animations' : 'Pause Animations';
    };
    pauseBtn.addEventListener('click', () => {
      window.ORB1TAL_setPaused(!window.ORB1TAL_isPaused());
      renderPause();
    });
    renderPause();
  }

  // Back to top
  document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
