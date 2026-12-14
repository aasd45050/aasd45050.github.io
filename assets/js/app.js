(() => {
  const games = window.ORBITAL_GAMES || [];
  const $ = (s, root=document) => root.querySelector(s);
  const homeView=$('#homeView'), playerView=$('#playerView'), frame=$('#gameFrame');
  const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const STATE_URL = (window.ORB1TAL_API || '') + '/state';
  const REFRESH_MS = 30000;
  // Shared state from the server: { statuses: {id: {status, statusLabel}}, order: [id, ...] }
  let state = { statuses: {}, order: [], hidden: [] };
  let lastJSON = JSON.stringify(state);
  let loaded = false;   // true once the saved state has arrived (or failed to)

  function getStatus(g){
    return state.statuses[g.id] || {status:g.status,statusLabel:g.statusLabel};
  }
  // Games in the order set on the admin page; unordered games go to the end.
  function orderedGames(){
    const saved = state.order;
    const rank = id => { const i = saved.indexOf(id); return i<0?Infinity:i; };
    return games
      .map((g,i)=>({g,i}))
      .sort((a,b)=>(rank(a.g.id)-rank(b.g.id))||(a.i-b.i))
      .map(x=>x.g)
      .filter(g=>!state.hidden.includes(g.id));
  }
  // Pins are saved in the existing "hidden" list as "pin:<game id>", so no server change is needed.
  const isPinned = g => state.hidden.includes('pin:' + g.id);
  // Label comes from the status name, so older saved labels can't go out of date.
  const STATUS_TEXT = {up:'Up', unstable:'Under Development', 'very-unstable':'Blocked', down:'Down'};
  function statusText(current){
    return STATUS_TEXT[current.status] || current.statusLabel;
  }
  // Games marked Down can't be played; their card shows but doesn't launch.
  function isLocked(g){
    return getStatus(g).status === 'down';
  }
  function card(g,pinned){
    const current = getStatus(g);
    const locked = isLocked(g);
    const label = statusText(current);
    const info = `<div class="card-info">
          <div class="game-card-topline"><span class="game-status status-${current.status}" aria-label="Status: ${escapeHTML(label)}"><i aria-hidden="true"></i>${escapeHTML(label)}</span></div>
          <h3>${escapeHTML(g.title)}</h3><p>${escapeHTML(g.description)}</p>
          <div class="card-bottom"><span class="launch-label">${locked ? 'UNAVAILABLE' : 'PLAY NOW <b>↗</b>'}</span></div>
        </div>`;
    const pin = pinned ? ' is-pinned' : '';
    const badge = pinned ? '<span class="pin-badge">📌 Pinned</span>' : '';
    if (locked) return `<article class="game-card theme-${g.accent}${pin} is-locked" aria-disabled="true">${badge}${info}</article>`;
    return `<article class="game-card theme-${g.accent}${pin}">${badge}<button class="card-launch" data-play="${g.id}" aria-label="Play ${escapeHTML(g.title)}">${info}</button></article>`;
  }
  function render(){
    const all = orderedGames();
    // Pinned games go first, each taking a full 3-wide row.
    const pinned = all.filter(isPinned), rest = all.filter(g=>!isPinned(g));
    const visible = [...pinned, ...rest];
    // Coming-soon box fills the rest of the 3-column grid: 2 games -> 1 wide, 1 game -> 2 wide, a full row -> a whole new row.
    const remainder = rest.length % 3;
    const span = remainder === 0 ? 3 : 3 - remainder;
    $('#gameGrid').innerHTML=visible.map(g=>card(g,isPinned(g))).join('') + `<article class="coming-soon-card" style="grid-column: span ${span}" aria-label="More games coming soon"><div class="coming-soon-mark">＋</div><div class="coming-soon-label">Coming soon</div></article>`;
    $('#emptyState').hidden=visible.length>0;
    $('#gameGrid').querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>launch(b.dataset.play)));
  }
  // Fetch the shared state; only re-render when something actually changed.
  async function loadState(){
    try {
      const res = await fetch(STATE_URL, { cache: 'no-store' });
      if (!res.ok) throw new Error('state request failed');
      const data = await res.json();
      const next = { statuses: data.statuses || {}, order: data.order || [], hidden: data.hidden || [] };
      const nextJSON = JSON.stringify(next);
      if (!loaded || nextJSON !== lastJSON) {
        loaded = true;
        lastJSON = nextJSON;
        state = next;
        render();
      }
    } catch {
      // Keep showing the last known state if the server can't be reached.
      // If nothing has been drawn yet, show the default list rather than a blank page.
      if (!loaded) {
        loaded = true;
        render();
      }
    }
  }
  function launch(id){
    const g=games.find(x=>x.id===id);if(!g||isLocked(g))return;
    // Sites that refuse to be framed open in a new tab instead of the player.
    if(g.url && !g.embed){window.open(g.url,'_blank','noopener');return;}
    frame.src=g.url||`games/${g.id}/index.html`;
    homeView.hidden=true;playerView.hidden=false;document.body.classList.add('playing');
    window.scrollTo(0,0);history.pushState({game:id},'',`#play/${id}`);
  }
  function closePlayer(updateHistory=true){
    frame.src='about:blank';playerView.hidden=true;homeView.hidden=false;document.body.classList.remove('playing');
    if(updateHistory&&location.hash.startsWith('#play/'))history.pushState({},'', '#home');
    render();
  }
  $('#backButton').addEventListener('click',()=>closePlayer());
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!playerView.hidden)closePlayer()});
  window.addEventListener('popstate',()=>{if(!location.hash.startsWith('#play/'))closePlayer(false)});
  loadState();
  setInterval(loadState, REFRESH_MS);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loadState(); });
  const match=location.hash.match(/^#play\/(.+)$/);if(match)launch(match[1]);
})();
