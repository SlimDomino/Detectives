/* Metro City radio: a hidden playlist on the RPG footer logo.
   Click the logo to open the player and start the music.
   To swap a track, replace its file in radio/ or change its line below. */
(() => {
  const TRACKS = [
    { src: 'radio/01-kid-casper-wdrk-morning-drive.mp3', title: 'Kid Casper', sub: 'WDRK Morning Drive' },
    { src: 'radio/02-metro-city-heat.mp3', title: 'Metro City Heat', sub: 'Stabler\u2019s theme' },
    { src: 'radio/03-static-dial-change-1.mp3', title: 'Static', sub: 'Dial change' },
    { src: 'radio/04-velvet-lounge-ad.mp3', title: 'Velvet Lounge', sub: 'Advertisement' },
    { src: 'radio/05-rebecca-vane-wlna-luna-jazz.mp3', title: 'Rebecca Vane', sub: 'WLNA Luna Jazz' },
    { src: 'radio/06-above-the-apothecary.mp3', title: 'Above the Apothecary', sub: 'The Black Lantern' },
    { src: 'radio/07-static-dial-change-2.mp3', title: 'Static', sub: 'Dial change' },
    { src: 'radio/08-midnight-metal-hour-dan-cortex.mp3', title: 'Midnight Metal Hour', sub: 'Dan Cortex, WDRK' },
    { src: 'radio/09-sin-eater.mp3', title: 'Sin Eater', sub: 'Blud Donor' }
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

  const css = `
a.rpg{cursor:pointer}a.rpg img{transition:filter .3s,box-shadow .3s}a.rpg:hover img{filter:brightness(1.06)}a.rpg.on img{box-shadow:0 0 14px rgba(232,196,104,.55)}
.mcr{position:fixed;right:16px;bottom:16px;z-index:9999;width:min(360px,calc(100vw - 32px));max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:linear-gradient(#142a4f,#0a1730);color:#f3ead2;border:1px solid #c9a35a;border-radius:16px;box-shadow:0 14px 40px rgba(0,0,0,.6);font:15px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow:hidden}
.mcr[hidden]{display:none}
.mcr *{box-sizing:border-box}
.mcr-top{display:flex;align-items:center;justify-content:space-between;padding:10px 12px 6px 16px}
.mcr-top b{font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:#e8c468}
.mcr button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.mcr button:focus-visible{outline:2px solid #fff;outline-offset:2px;border-radius:8px}
.mcr-x{width:40px;height:40px;border-radius:50%;font-size:22px!important;line-height:1;color:#cdbf9c!important}
.mcr-x:hover{background:rgba(255,255,255,.08)}
.mcr-dial{margin:0 14px;padding:12px 14px;border-radius:10px;background:#050a14;border:1px solid rgba(232,196,104,.35);box-shadow:inset 0 0 18px rgba(232,196,104,.12)}
.mcr-now{font-weight:700;font-size:17px;color:#ffd98a;text-shadow:0 0 8px rgba(255,200,90,.35);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mcr-sub{font-size:13px;color:#b9ad8e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mcr-bar{margin-top:10px;height:6px;border-radius:3px;background:rgba(255,255,255,.15);cursor:pointer;position:relative;touch-action:none}
.mcr-bar i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:3px;background:#e8c468}
.mcr-time{display:flex;justify-content:space-between;font-size:12px;color:#9d9275;margin-top:4px;font-variant-numeric:tabular-nums}
.mcr-ctl{display:flex;justify-content:center;align-items:center;gap:18px;padding:12px}
.mcr-ctl button{width:44px;height:44px;border-radius:50%;display:grid;place-items:center}
.mcr-ctl button:hover{background:rgba(255,255,255,.08)}
.mcr-ctl svg{width:22px;height:22px;fill:#e8c468}
.mcr-ctl .mcr-play{width:56px;height:56px;background:radial-gradient(circle at 35% 30%,#f8e6a8,#c39a45 55%,#8a6420);box-shadow:0 2px 6px rgba(0,0,0,.45)}
.mcr-ctl .mcr-play:hover{background:radial-gradient(circle at 35% 30%,#fff0c0,#d1a94f 55%,#8a6420)}
.mcr-ctl .mcr-play svg{fill:#0e1f3d;width:24px;height:24px}
.mcr-list{list-style:none;margin:0;padding:0 8px 10px;overflow-y:auto;border-top:1px solid rgba(232,196,104,.2);flex:1 1 auto;min-height:0}
.mcr-list li{margin:0}
.mcr-list button{width:100%;display:grid;grid-template-columns:26px minmax(0,1fr);gap:8px;align-items:baseline;text-align:left;padding:8px 10px;border-radius:8px;min-height:44px}
.mcr-list button:hover{background:rgba(255,255,255,.06)}
.mcr-list .n{color:#8f8466;font-variant-numeric:tabular-nums;font-size:13px}
.mcr-list .t{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mcr-list .s{display:block;font-size:12px;color:#a99d80;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mcr-list .cur button{background:rgba(232,196,104,.14)}
.mcr-list .cur .t{color:#ffd98a}
.mcr-list .cur .n{color:#e8c468}
@media(max-width:560px){.mcr{left:8px;right:8px;bottom:8px;width:auto;max-height:70vh}}
@media print{.mcr{display:none!important}}`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const ICON = {
    play: 'M7 4.5v15l13-7.5z',
    pause: 'M6 4h4v16H6zM14 4h4v16h-4z',
    prev: 'M6 5h2v14H6zM20 5v14L9 12z',
    next: 'M16 5h2v14h-2zM4 5l11 7-11 7z'
  };
  const svg = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  const panel = document.createElement('section');
  panel.className = 'mcr';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Metro City Radio');
  panel.innerHTML =
    '<div class="mcr-top"><b>Metro City Radio</b><button type="button" class="mcr-x" aria-label="Close the player">\u00d7</button></div>' +
    '<div class="mcr-dial"><div class="mcr-now"></div><div class="mcr-sub"></div>' +
    '<div class="mcr-bar" role="slider" tabindex="0" aria-label="Position in track" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>' +
    '<div class="mcr-time"><span class="mcr-cur">0:00</span><span class="mcr-dur">0:00</span></div></div>' +
    '<div class="mcr-ctl"><button type="button" class="mcr-prev" aria-label="Previous track">' + svg(ICON.prev) + '</button>' +
    '<button type="button" class="mcr-play" aria-label="Play">' + svg(ICON.play) + '</button>' +
    '<button type="button" class="mcr-next" aria-label="Next track">' + svg(ICON.next) + '</button></div>' +
    '<ol class="mcr-list"></ol>';
  document.body.appendChild(panel);
  const $ = s => panel.querySelector(s);
  const nowEl = $('.mcr-now'), subEl = $('.mcr-sub'), bar = $('.mcr-bar'), fill = bar.querySelector('i'),
        curEl = $('.mcr-cur'), durEl = $('.mcr-dur'), playBtn = $('.mcr-play'), list = $('.mcr-list');
  TRACKS.forEach((t, n) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = '<span class="n">' + (n + 1) + '</span><span><span class="t"></span><span class="s"></span></span>';
    b.querySelector('.t').textContent = t.title;
    b.querySelector('.s').textContent = t.sub;
    b.addEventListener('click', () => { load(n); start(); });
    li.appendChild(b);
    list.appendChild(li);
  });

  const fmt = s => { if (!isFinite(s)) return '0:00'; s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const showTrack = () => {
    nowEl.textContent = TRACKS[i].title;
    subEl.textContent = TRACKS[i].sub;
    [...list.children].forEach((li, n) => {
      li.classList.toggle('cur', n === i);
      li.querySelector('button').setAttribute('aria-current', n === i ? 'true' : 'false');
    });
  };
  const load = n => { i = (n + TRACKS.length) % TRACKS.length; a.src = TRACKS[i].src; fill.style.width = '0'; curEl.textContent = '0:00'; durEl.textContent = '0:00'; showTrack(); };
  const start = () => {
    if (!a.src) {
      load(i);
      if (resumeAt) a.addEventListener('loadedmetadata', () => { try { a.currentTime = resumeAt; } catch (err) {} resumeAt = 0; }, { once: true });
    }
    document.querySelectorAll('audio').forEach(o => { if (!o.paused) o.pause(); });
    a.play().catch(() => {});
  };
  const sync = () => {
    const on = !a.paused;
    logo.classList.toggle('on', on);
    playBtn.innerHTML = svg(on ? ICON.pause : ICON.play);
    playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
  };
  const open = () => { panel.hidden = false; };

  logo.setAttribute('role', 'button');
  logo.addEventListener('click', e => {
    e.preventDefault();
    if (panel.hidden) { open(); if (a.paused) start(); }
    else if (a.paused) start();
    else a.pause();
  });
  $('.mcr-x').addEventListener('click', () => { panel.hidden = true; logo.focus(); });
  playBtn.addEventListener('click', () => { if (a.paused) start(); else a.pause(); });
  $('.mcr-prev').addEventListener('click', () => {
    if (a.currentTime > 3) { a.currentTime = 0; return; }
    load(i - 1); start();
  });
  $('.mcr-next').addEventListener('click', () => { load(i + 1); start(); });

  const seekTo = x => {
    if (!a.duration) return;
    const r = bar.getBoundingClientRect();
    a.currentTime = Math.min(Math.max((x - r.left) / r.width, 0), 1) * a.duration;
  };
  let dragging = false;
  bar.addEventListener('pointerdown', e => { dragging = true; bar.setPointerCapture(e.pointerId); seekTo(e.clientX); });
  bar.addEventListener('pointermove', e => { if (dragging) seekTo(e.clientX); });
  bar.addEventListener('pointerup', () => { dragging = false; });
  bar.addEventListener('keydown', e => {
    if (!a.duration) return;
    if (e.key === 'ArrowRight') { a.currentTime = Math.min(a.duration, a.currentTime + 5); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { a.currentTime = Math.max(0, a.currentTime - 5); e.preventDefault(); }
  });

  a.addEventListener('timeupdate', () => {
    if (!a.duration) return;
    const p = a.currentTime / a.duration * 100;
    fill.style.width = p + '%';
    bar.setAttribute('aria-valuenow', Math.round(p));
    curEl.textContent = fmt(a.currentTime);
  });
  a.addEventListener('loadedmetadata', () => { durEl.textContent = fmt(a.duration); });
  a.addEventListener('ended', () => {
    if (i + 1 < TRACKS.length) { load(i + 1); a.play().catch(() => {}); }
    else { load(0); save(); sync(); }
  });
  a.addEventListener('play', sync);
  a.addEventListener('pause', () => { save(); sync(); });
  a.addEventListener('error', () => { if (i + 1 < TRACKS.length) { load(i + 1); a.play().catch(() => {}); } });
  // Pause the radio when another player on the page starts, such as Stabler's theme.
  document.addEventListener('play', e => { if (e.target !== a && !a.paused) a.pause(); }, true);
  window.addEventListener('pagehide', save);
  showTrack();
})();
