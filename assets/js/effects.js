(() => {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COUNT = 360;
  const FLASH_MS = 1500;                     // how long one plus-shaped glow lasts
  const GAP_MIN = 900, GAP_MAX = 2400;       // pause between glows
  const MAX_DPR = 1.5;
  const PLUS_GLOW = false;                   // the random plus-shaped glow is switched off

  let w = 0, h = 0, dpr = 1, stars = [], frameCount = 0;
  let flash = null, nextFlash = 0;
  const rand = (a, b) => Math.random() * (b - a) + a;

  // Colours follow the chosen theme (read from CSS variables, so they animate with it).
  let palette = { accent: { hex: '#54d68a', rgb: '84,214,138' }, star: { hex: '#f2f7f3', rgb: '242,247,243' } };
  // Browsers return registered colours as "rgb(r, g, b)", so accept that as well as hex.
  function toPalette(value) {
    let r, g, b;
    if (value.startsWith('rgb')) {
      [r, g, b] = (value.match(/\d+(\.\d+)?/g) || [0, 0, 0]).slice(0, 3).map(Number);
    } else {
      const h = value.replace('#', '');
      const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
      r = (n >> 16) & 255; g = (n >> 8) & 255; b = n & 255;
    }
    const hex = '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
    return { hex, rgb: `${r},${g},${b}` };
  }
  function readPalette() {
    const cs = getComputedStyle(document.documentElement);
    const accent = cs.getPropertyValue('--accent').trim() || '#54d68a';
    const star = cs.getPropertyValue('--star').trim() || '#f2f7f3';
    palette = { accent: toPalette(accent), star: toPalette(star) };
  }

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, MAX_DPR);
    w = innerWidth; h = innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: COUNT }, () => ({
      x: rand(0, w), y: rand(0, h),
      r: rand(.6, 1.9),
      a: rand(.55, 1),
      color: 'star'
    }));
  }

  // A random plus shape: a horizontal and a vertical arm crossing at one point.
  function startFlash(now) {
    flash = {
      x0: rand(w * .1, w * .9),
      y0: rand(h * .1, h * .9),
      arm: Math.max(w, h) * rand(.16, .3),
      band: rand(7, 11),
      start: now
    };
  }

  // How strongly a star is lit by the current plus (0..1).
  function litAmount(star, now) {
    if (!flash) return 0;
    const p = (now - flash.start) / FLASH_MS;
    if (p < 0 || p > 1) return 0;
    const envelope = Math.sin(Math.PI * p);                 // fades in, then out
    const dx = Math.abs(star.x - flash.x0), dy = Math.abs(star.y - flash.y0);
    const onH = dy < flash.band && dx < flash.arm;
    const onV = dx < flash.band && dy < flash.arm;
    if (!onH && !onV) return 0;
    const along = onH ? dx : dy;
    const falloff = 1 - along / flash.arm;                   // brighter near the centre
    return envelope * Math.max(.35, falloff);
  }

  // Draws the glowing cross: a horizontal and a vertical beam, bright at the centre and fading out.
  function drawPlus(env) {
    const f = flash, c = palette.star.rgb;
    const beam = (x1, y1, x2, y2) => {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0, `rgba(${c},0)`);
      g.addColorStop(.5, `rgba(${c},1)`);
      g.addColorStop(1, `rgba(${c},0)`);
      return g;
    };
    ctx.lineCap = 'round';
    const lines = [
      [f.x0 - f.arm, f.y0, f.x0 + f.arm, f.y0],
      [f.x0, f.y0 - f.arm, f.x0, f.y0 + f.arm]
    ];
    // Soft outer glow, then a thin bright core.
    ctx.strokeStyle = null;
    for (const [x1, y1, x2, y2] of lines) {
      ctx.strokeStyle = beam(x1, y1, x2, y2);
      ctx.lineWidth = 7;
      ctx.globalAlpha = .16 * env;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    for (const [x1, y1, x2, y2] of lines) {
      ctx.strokeStyle = beam(x1, y1, x2, y2);
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = .9 * env;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function draw(now = 0) {
    frameCount++;
    if (frameCount % 3 === 0) readPalette();
    ctx.clearRect(0, 0, w, h);

    if (PLUS_GLOW && !reduced) {
      if (!flash && now >= nextFlash) {
        startFlash(now);
        nextFlash = now + FLASH_MS + rand(GAP_MIN, GAP_MAX);
      }
      if (flash && now - flash.start > FLASH_MS) flash = null;
    }

    if (PLUS_GLOW && flash && !reduced) {
      const p = (now - flash.start) / FLASH_MS;
      if (p >= 0 && p <= 1) drawPlus(Math.sin(Math.PI * p));
    }

    for (const star of stars) {
      const lit = (PLUS_GLOW && !reduced) ? litAmount(star, now) : 0;
      const colour = palette[star.color];
      if (lit > 0) {
        // Soft glow around a lit star.
        ctx.globalAlpha = .22 * lit;
        ctx.fillStyle = `rgba(${colour.rgb},1)`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r * (2 + 2.5 * lit), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = star.a * (.6 + .4 * lit);
      ctx.fillStyle = colour.hex;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r * (1 + .6 * lit), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!reduced) requestAnimationFrame(draw);
  }

  window.addEventListener('orb1tal-theme', readPalette);
  readPalette();
  window.addEventListener('resize', resize, { passive: true });
  resize();
  draw();

  // Tilt game cards toward the cursor (mouse/trackpad only).
  if (matchMedia('(pointer:fine)').matches) {
    const grid = document.getElementById('gameGrid');
    const MAX_TILT = 9;                       // degrees
    if (grid) {
      grid.addEventListener('pointermove', e => {
        const card = e.target.closest('.game-card');
        if (!card) return;
        const r = card.getBoundingClientRect();
        if (card.classList.contains('is-pinned')) {
          // Pinned cards don't tilt; a light follows the cursor instead.
          card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          card.style.setProperty('--my', (e.clientY - r.top) + 'px');
          return;
        }
        const px = (e.clientX - r.left) / r.width - .5;    // -0.5 .. 0.5
        const py = (e.clientY - r.top) / r.height - .5;
        card.style.transform =
          `perspective(900px) rotateX(${(-py * MAX_TILT).toFixed(2)}deg) rotateY(${(px * MAX_TILT).toFixed(2)}deg) translateY(-4px)`;
      }, { passive: true });
      grid.addEventListener('pointerout', e => {
        const card = e.target.closest('.game-card');
        if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
      }, { passive: true });
    }
  }
})();
