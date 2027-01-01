/* Metro City radio: a hidden playlist on the RPG footer logo.
   Click the logo to play, click again to pause.
   To swap a track, replace its file in radio/ or change its line below. */
(() => {
  const TRACKS = [
    'radio/01-kid-casper-wdrk-morning-drive.mp3',
    'radio/02-metro-city-heat.mp3',
    'radio/03-static-dial-change-1.mp3',
    'radio/04-velvet-lounge-ad.mp3',
    'radio/05-rebecca-vane-wlna-luna-jazz.mp3',
    'radio/06-above-the-apothecary.mp3',
    'radio/07-static-dial-change-2.mp3',
    'radio/08-midnight-metal-hour-dan-cortex.mp3',
    'radio/09-sin-eater.mp3'
  ];
  const logo = document.querySelector('a.rpg');
  if (!logo) return;
  const KEY = 'mcpd-radio';
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch (e) {}
  let i = Number.isInteger(saved.i) && saved.i >= 0 && saved.i < TRACKS.length ? saved.i : 0;
  let resumeAt = typeof saved.t === 'number' ? saved.t : 0;
  const a = new Audio();
  a.preload = 'none';
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ i, t: a.currentTime || 0 })); } catch (e) {} };
  const load = n => { i = n; a.src = TRACKS[i]; };
  const style = document.createElement('style');
  style.textContent = 'a.rpg{cursor:pointer}a.rpg img{transition:filter .3s,box-shadow .3s}a.rpg:hover img{filter:brightness(1.06)}a.rpg.on img{box-shadow:0 0 14px rgba(232,196,104,.55)}';
  document.head.appendChild(style);
  logo.setAttribute('role', 'button');
  logo.setAttribute('aria-pressed', 'false');
  const sync = () => { const on = !a.paused; logo.classList.toggle('on', on); logo.setAttribute('aria-pressed', on ? 'true' : 'false'); };
  logo.addEventListener('click', e => {
    e.preventDefault();
    if (!a.paused) { a.pause(); return; }
    if (!a.src) {
      load(i);
      if (resumeAt) a.addEventListener('loadedmetadata', () => { try { a.currentTime = resumeAt; } catch (err) {} resumeAt = 0; }, { once: true });
    }
    // Pause any other audio on the page, such as a theme song player.
    document.querySelectorAll('audio').forEach(o => { if (!o.paused) o.pause(); });
    a.play().catch(() => {});
  });
  a.addEventListener('ended', () => {
    if (i + 1 < TRACKS.length) { load(i + 1); a.play().catch(() => {}); }
    else { load(0); a.removeAttribute('src'); i = 0; save(); sync(); }
  });
  a.addEventListener('play', sync);
  a.addEventListener('pause', () => { save(); sync(); });
  a.addEventListener('error', () => { if (a.src && i + 1 < TRACKS.length) { load(i + 1); a.play().catch(() => {}); } });
  // Pause the radio when another player on the page starts.
  document.addEventListener('play', e => { if (e.target !== a && !a.paused) a.pause(); }, true);
  window.addEventListener('pagehide', save);
})();
