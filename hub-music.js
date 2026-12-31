/* ==========================================================================
   hub-music.js — Trình nghe nhạc tối giản trên Hub (không bọc khung)
   - Thanh nhạc phẳng nằm giữa logo NaN và cụm nút tài khoản góc trên.
   - 2 deck <audio> crossfade equal-power mượt (~5.5s cuối bài), tự chuyển bài.
   - Bấm vào thanh nhạc mở popup bố cục kiểu Spotify tối giản đúng màu Hub.
   ========================================================================== */
(() => {
  'use strict';

  const STORE_KEY = 'hub.music.state.v1';
  const AUTO_XFADE_SEC = 5.5;
  const MANUAL_XFADE_SEC = 0.85;

  const TRACKS = [
    { id: 'lofi-coffee', title: 'Lofi Coffee Shop', artist: 'Alex Morgan', cat: 'lofi', catLabel: 'Lo-fi', src: 'bgm/lofi/alex-morgan-lofi-coffee-shop-568150.mp3' },
    { id: 'lofi-study-am', title: 'Study Lofi', artist: 'Alex Morgan', cat: 'lofi', catLabel: 'Lo-fi', src: 'bgm/lofi/alex-morgan-study-lofi-music-548638.mp3' },
    { id: 'lofi-homework', title: 'Ambient Homework', artist: 'Echoes of Lumen', cat: 'lofi', catLabel: 'Lo-fi', src: 'bgm/lofi/echoes_of_lumen-ambient-lofi-homework-study-586982.mp3' },
    { id: 'lofi-kyoto', title: 'Kyoto Afternoon Bossa Nova', artist: 'Jazz Study', cat: 'lofi', catLabel: 'Lo-fi', src: 'bgm/lofi/Kyoto%20Afternoon%20Bossa%20Nova%20Jazz%20.mp3' },
    { id: 'lofi-mirostar', title: 'Study Lofi', artist: 'Mirostar', cat: 'lofi', catLabel: 'Lo-fi', src: 'bgm/lofi/mirostar-study-lofi-music-560307.mp3' },
    { id: 'lofi-window', title: 'Open Window', artist: 'Ornave', cat: 'lofi', catLabel: 'Lo-fi', src: 'bgm/lofi/ornave-lofi-open-window-553420.mp3' },
    { id: 'lofi-focus', title: 'Lofi Focus', artist: 'Zephiramusic', cat: 'lofi', catLabel: 'Lo-fi', src: 'bgm/lofi/zephiramusic-lofi-focus-606303.mp3' },
    { id: 'lofi-study-zp', title: 'Lofi Study', artist: 'Zephiramusic', cat: 'lofi', catLabel: 'Lo-fi', src: 'bgm/lofi/zephiramusic-lofi-study-581724.mp3' },
    { id: 'lofi-pop', title: 'Lofi Pop', artist: 'Zephiramusic', cat: 'lofi', catLabel: 'Lo-fi', src: 'bgm/lofi/zephiramusic-lofi-pop-611108.mp3' },
    { id: 'lofi-xmas', title: 'Lofi Christmas', artist: 'Zephiramusic', cat: 'lofi', catLabel: 'Lo-fi', src: 'bgm/lofi/zephiramusic-lofi-christmas-613825.mp3' },
    { id: 'piano-peaceful', title: 'Peaceful Piano', artist: 'Piano Solo', cat: 'piano', catLabel: 'Piano', src: 'bgm/piano/piano_solo_nhac_nen_piano-peaceful-piano-music-piano-bgm-227820.mp3' },
    { id: 'piano-relax', title: 'Relaxing Piano', artist: 'Piano Solo', cat: 'piano', catLabel: 'Piano', src: 'bgm/piano/piano_solo_nhac_nen_piano-relaxing-piano-music-nhac-nen-video-227817.mp3' },
    { id: 'hub-default', title: 'Nhạc nền mặc định', artist: 'NaN Hub', cat: 'ambient', catLabel: 'Nền', src: 'bgm/nhac-nen.mp3' }
  ];

  const CATS = [
    { id: 'all', label: 'Tất cả' },
    { id: 'lofi', label: 'Lo-fi' },
    { id: 'piano', label: 'Piano' },
    { id: 'ambient', label: 'Nền' }
  ];

  const loadState = () => {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {};
      return {
        idx: Number.isInteger(s.idx) && s.idx >= 0 && s.idx < TRACKS.length ? s.idx : 0,
        vol: typeof s.vol === 'number' && !isNaN(s.vol) ? Math.max(0, Math.min(1, s.vol)) : 0.45,
        shuffle: !!s.shuffle,
        repeat: s.repeat === 'one' ? 'one' : 'all'
      };
    } catch {
      return { idx: 0, vol: 0.45, shuffle: false, repeat: 'all' };
    }
  };
  const st = loadState();
  const saveState = () => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch {}
  };

  let lastVol = st.vol > 0 ? st.vol : 0.45;
  let playing = false;
  let activeCat = 'all';
  let xfadeTimer = 0;
  let xfading = false;
  let autoXfadeTriggered = false;

  // Dual audio deck để chuyển bài crossfade liền mạch
  const decks = [new Audio(), new Audio()];
  decks.forEach(d => { d.preload = 'metadata'; d.loop = false; d.volume = 0; });
  let curDeck = 0;
  const activeAudio = () => decks[curDeck];
  const nextAudio = () => decks[1 - curDeck];

  const fmt = s => {
    if (!Number.isFinite(s) || s < 0) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return m + ':' + String(sec).padStart(2, '0');
  };
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function pickNextIndex(dir = 1) {
    if (st.repeat === 'one' && dir === 0) return st.idx;
    if (st.shuffle && TRACKS.length > 1) {
      let n = st.idx;
      while (n === st.idx) n = Math.floor(Math.random() * TRACKS.length);
      return n;
    }
    return (st.idx + (dir < 0 ? -1 : 1) + TRACKS.length) % TRACKS.length;
  }

  function clearXfade() {
    if (xfadeTimer) { cancelAnimationFrame(xfadeTimer); xfadeTimer = 0; }
    xfading = false;
  }

  function crossfadeTo(targetIdx, durSec) {
    const oldDeck = decks[curDeck];
    const newDeckIdx = 1 - curDeck;
    const newDeck = decks[newDeckIdx];
    const track = TRACKS[targetIdx];
    if (!track) return;

    clearXfade();
    xfading = true;
    autoXfadeTriggered = false;
    st.idx = targetIdx;
    saveState();

    newDeck.src = track.src;
    newDeck.currentTime = 0;
    newDeck.volume = 0;
    const startMs = performance.now();
    const msTotal = Math.max(250, durSec * 1000);
    const oldStartVol = oldDeck.paused ? 0 : oldDeck.volume;

    curDeck = newDeckIdx;
    playing = true;
    newDeck.play().catch(() => {});
    syncUi();

    const step = now => {
      const k = Math.min(1, (now - startMs) / msTotal);
      // Equal-power curve: tổng năng lượng âm thanh giữ đều, không bị hụt tiếng ở giữa
      const fadeIn = Math.sin(k * Math.PI * 0.5);
      const fadeOut = Math.cos(k * Math.PI * 0.5);
      try { newDeck.volume = st.vol * fadeIn; } catch {}
      try { oldDeck.volume = oldStartVol * fadeOut; } catch {}
      if (k < 1) {
        xfadeTimer = requestAnimationFrame(step);
      } else {
        xfadeTimer = 0;
        xfading = false;
        try { oldDeck.pause(); oldDeck.currentTime = 0; oldDeck.volume = 0; } catch {}
        try { newDeck.volume = st.vol; } catch {}
        syncUi();
      }
    };
    xfadeTimer = requestAnimationFrame(step);
  }

  function playTrack(targetIdx, withXfade = true) {
    const idx = ((targetIdx % TRACKS.length) + TRACKS.length) % TRACKS.length;
    const cur = activeAudio();
    if (!cur.paused && withXfade && idx !== st.idx) {
      crossfadeTo(idx, MANUAL_XFADE_SEC);
      return;
    }
    clearXfade();
    autoXfadeTriggered = false;
    st.idx = idx;
    saveState();
    const other = nextAudio();
    try { other.pause(); other.volume = 0; } catch {}
    cur.src = TRACKS[idx].src;
    cur.volume = st.vol;
    playing = true;
    cur.play().catch(() => { playing = false; syncUi(); });
    syncUi();
  }

  function togglePlay() {
    const a = activeAudio();
    if (!a.getAttribute('src')) {
      playTrack(st.idx, false);
      return;
    }
    if (a.paused) {
      clearXfade();
      a.volume = st.vol;
      playing = true;
      a.play().catch(() => { playing = false; syncUi(); });
    } else {
      clearXfade();
      a.pause();
      playing = false;
    }
    syncUi();
  }

  function nextTrack(auto = false) {
    const nextIdx = pickNextIndex(auto ? 0 : 1);
    if (auto && st.repeat === 'one') {
      const a = activeAudio();
      a.currentTime = 0;
      a.play().catch(() => {});
      autoXfadeTriggered = false;
      return;
    }
    crossfadeTo(nextIdx, auto ? AUTO_XFADE_SEC : MANUAL_XFADE_SEC);
  }

  function prevTrack() {
    const a = activeAudio();
    if (a.currentTime > 4) {
      a.currentTime = 0;
      return;
    }
    crossfadeTo(pickNextIndex(-1), MANUAL_XFADE_SEC);
  }

  function setVolume(v) {
    st.vol = Math.max(0, Math.min(1, v));
    if (st.vol > 0) lastVol = st.vol;
    saveState();
    if (!xfading) {
      try { activeAudio().volume = st.vol; } catch {}
    }
    syncVolUi();
  }

  // Theo dõi tiến trình để bắt đầu crossfade mượt trước khi hết bài
  function tick() {
    const a = activeAudio();
    if (a && playing && !a.paused && Number.isFinite(a.duration) && a.duration > 0) {
      const remain = a.duration - a.currentTime;
      if (!xfading && !autoXfadeTriggered && st.repeat !== 'one' && remain <= AUTO_XFADE_SEC && a.duration > AUTO_XFADE_SEC + 2) {
        autoXfadeTriggered = true;
        nextTrack(true);
      }
      const pct = Math.min(100, Math.max(0, (a.currentTime / a.duration) * 100));
      if (barFill) barFill.style.width = pct.toFixed(2) + '%';
      if (dlgFill) dlgFill.style.width = pct.toFixed(2) + '%';
      if (dlgCur) dlgCur.textContent = fmt(a.currentTime);
      if (dlgDur) dlgDur.textContent = fmt(a.duration);
    }
    requestAnimationFrame(tick);
  }

  function pauseForVideo() {
    if (!playing && activeAudio().paused && nextAudio().paused) return;
    clearXfade();
    autoXfadeTriggered = false;
    playing = false;
    decks.forEach(d => { try { d.pause(); } catch {} });
    syncUi();
  }

  decks.forEach((d, di) => {
    d.addEventListener('ended', () => {
      if (di === curDeck && !xfading && playing) nextTrack(true);
    });
    d.addEventListener('error', () => {
      if (di === curDeck && playing) {
        autoXfadeTriggered = false;
        crossfadeTo(pickNextIndex(1), 0.35);
      }
    });
  });

  // --- CSS tối giản, phẳng hoàn toàn, không bọc khung ---
  function injectCss() {
    if (document.getElementById('hm-css')) return;
    const s = document.createElement('style');
    s.id = 'hm-css';
    s.textContent = `
#hubMusicBar,#hubMusicBar *,#hubMusicDlg,#hubMusicDlg *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
#hubMusicBar{
  position:fixed;
  top:calc(env(safe-area-inset-top,0px) + .68rem);
  left:50%;
  transform:translateX(-50%);
  z-index:42;
  display:inline-flex;
  align-items:center;
  gap:10px;
  padding:3px 2px;
  background:transparent;
  border:0;
  box-shadow:none;
  color:var(--mt-text,#d1d0c5);
  font-family:var(--mt-font,"Roboto Mono","Be Vietnam Pro",monospace);
  max-width:min(380px,46vw);
  user-select:none;
}
body.viewing #hubMusicBar,
body.gate-on #hubMusicBar,
body:has(#hubGate.on,#fx:not([hidden])) #hubMusicBar{display:none!important}
.hm-open{
  appearance:none;border:0;background:transparent;padding:0 0 3px;margin:0;
  position:relative;display:inline-flex;align-items:center;gap:8px;
  min-width:0;cursor:pointer;color:inherit;text-align:left;
}
.hm-open:hover .hm-name{color:var(--mt-main,#e2b714)}
.hm-eq{display:inline-flex;align-items:flex-end;gap:2px;height:11px;flex:none;opacity:.6}
.hm-eq i{display:block;width:2px;height:4px;border-radius:1px;background:var(--mt-main,#e2b714);transition:height .2s}
.is-playing .hm-eq{opacity:1}
.is-playing .hm-eq i:nth-child(1){animation:hmEq .9s ease-in-out infinite}
.is-playing .hm-eq i:nth-child(2){animation:hmEq .68s ease-in-out .15s infinite}
.is-playing .hm-eq i:nth-child(3){animation:hmEq .82s ease-in-out .3s infinite}
@keyframes hmEq{0%,100%{height:3px}50%{height:11px}}
.hm-name{
  font-size:12.5px;font-weight:500;line-height:1.2;color:var(--mt-sub,#9a9da3);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px;
  transition:color .15s;
}
.is-playing .hm-name{color:var(--mt-text,#d1d0c5)}
.hm-line{
  position:absolute;left:0;right:0;bottom:0;height:1.5px;
  background:color-mix(in srgb,var(--mt-sub,#646669) 35%,transparent);
  overflow:hidden;
}
.hm-line b{display:block;height:100%;width:0;background:var(--mt-main,#e2b714)}
.hm-ctrls{display:inline-flex;align-items:center;gap:2px;flex:none}
.hm-ic{
  appearance:none;border:0;background:transparent;padding:4px;cursor:pointer;
  color:var(--mt-sub,#9a9da3);display:inline-flex;align-items:center;justify-content:center;
  transition:color .15s,transform .12s;
}
.hm-ic:hover{color:var(--mt-main,#e2b714)}
.hm-ic:active{transform:scale(.92)}
.hm-ic.on{color:var(--mt-main,#e2b714)}

@media(max-width:720px){
  #hubMusicBar{max-width:44vw;gap:4px}
  .hm-name{max-width:86px;font-size:11.5px}
  .hm-prev,.hm-next{display:none}
}

/* Popup kiểu Spotify tối giản đúng tinh thần Hub */
#hubMusicDlg{
  margin:auto;padding:0;border:0;border-radius:14px;
  width:min(760px,92vw);max-height:min(540px,84dvh);
  background:var(--mt-bg,#323437);
  color:var(--mt-text,#d1d0c5);
  box-shadow:0 24px 64px rgba(0,0,0,.55);
  font-family:var(--mt-font,"Be Vietnam Pro",sans-serif);
  overflow:hidden;
}
#hubMusicDlg::backdrop{background:rgba(10,12,15,.62);backdrop-filter:blur(4px)}
.hmd-top{
  display:flex;align-items:center;justify-content:space-between;
  padding:16px 22px 10px;
}
.hmd-brand{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--mt-sub,#9a9da3)}
.hmd-x{appearance:none;border:0;background:transparent;color:var(--mt-sub,#9a9da3);font-size:22px;line-height:1;cursor:pointer;padding:2px 6px}
.hmd-x:hover{color:var(--mt-text,#fff)}
.hmd-body{
  display:grid;grid-template-columns:270px minmax(0,1fr);
  gap:28px;padding:4px 24px 24px;align-items:start;
}
.hmd-now{display:flex;flex-direction:column;gap:14px}
.hmd-art{
  width:100%;aspect-ratio:1/1;border-radius:10px;
  display:flex;align-items:center;justify-content:center;
  position:relative;overflow:hidden;
  background:radial-gradient(circle at 30% 25%,color-mix(in srgb,var(--mt-main,#e2b714) 22%,transparent),color-mix(in srgb,var(--mt-bg,#323437) 75%,#000));
}
.hmd-art.is-piano{
  background:radial-gradient(circle at 70% 25%,rgba(110,200,240,.22),color-mix(in srgb,var(--mt-bg,#323437) 78%,#000));
}
.hmd-art svg{width:54%;height:54%;opacity:.82;color:var(--mt-main,#e2b714);transition:transform .4s ease}
.hmd-art.is-playing svg{animation:hmPulse 4s ease-in-out infinite}
@keyframes hmPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.hmd-meta{display:flex;flex-direction:column;gap:3px}
.hmd-title{font-size:17px;font-weight:700;color:var(--mt-text,#f1f1f1);line-height:1.3}
.hmd-artist{font-size:12.5px;color:var(--mt-sub,#9a9da3)}
.hmd-prog-wrap{display:flex;flex-direction:column;gap:6px}
.hmd-seek{
  position:relative;height:14px;display:flex;align-items:center;cursor:pointer;
}
.hmd-seek-trk{width:100%;height:3px;border-radius:99px;background:color-mix(in srgb,var(--mt-sub,#646669) 35%,transparent);overflow:hidden}
.hmd-seek-trk b{display:block;height:100%;width:0;background:var(--mt-main,#e2b714)}
.hmd-times{display:flex;justify-content:space-between;font-size:11px;color:var(--mt-sub,#9a9da3);font-variant-numeric:tabular-nums}
.hmd-ctrl-row{display:flex;align-items:center;justify-content:center;gap:14px}
.hmd-play-big{
  appearance:none;border:0;width:40px;height:40px;border-radius:50%;
  background:var(--mt-main,#e2b714);color:var(--mt-bg,#1d1f21);
  display:inline-flex;align-items:center;justify-content:center;cursor:pointer;
  transition:transform .14s ease,filter .14s;
}
.hmd-play-big:hover{transform:scale(1.06);filter:brightness(1.06)}
.hmd-vol{display:flex;align-items:center;gap:8px}
.hmd-vol input[type=range]{
  -webkit-appearance:none;appearance:none;flex:1;height:3px;border-radius:99px;
  background:color-mix(in srgb,var(--mt-sub,#646669) 40%,transparent);outline:none;cursor:pointer;
}
.hmd-vol input[type=range]::-webkit-slider-thumb{
  -webkit-appearance:none;width:10px;height:10px;border-radius:50%;background:var(--mt-main,#e2b714);cursor:pointer;
}
.hmd-vol input[type=range]::-moz-range-thumb{
  width:10px;height:10px;border:0;border-radius:50%;background:var(--mt-main,#e2b714);cursor:pointer;
}
.hmd-queue{display:flex;flex-direction:column;min-width:0}
.hmd-cats{
  display:flex;gap:16px;border-bottom:1px solid color-mix(in srgb,var(--mt-sub,#646669) 30%,transparent);
  margin-bottom:6px;
}
.hmd-cat{
  appearance:none;border:0;border-bottom:2px solid transparent;background:transparent;
  color:var(--mt-sub,#9a9da3);font:600 12.5px/1.2 var(--mt-font,"Be Vietnam Pro",sans-serif);
  padding:6px 2px 8px;cursor:pointer;transition:color .15s,border-color .15s;
}
.hmd-cat.on{color:var(--mt-main,#e2b714);border-bottom-color:var(--mt-main,#e2b714)}
.hmd-list{
  display:flex;flex-direction:column;max-height:368px;overflow-y:auto;
  scrollbar-width:none;
}
.hmd-list::-webkit-scrollbar{display:none}
.hmd-row{
  appearance:none;border:0;border-bottom:1px solid color-mix(in srgb,var(--mt-sub,#646669) 18%,transparent);
  background:transparent;padding:10px 4px;display:flex;align-items:center;gap:12px;
  text-align:left;cursor:pointer;color:inherit;transition:background .12s;
}
.hmd-row:hover{background:color-mix(in srgb,var(--mt-text,#fff) 4%,transparent)}
.hmd-row.on{color:var(--mt-main,#e2b714)}
.hmd-rnum{width:18px;text-align:center;font-size:12px;color:var(--mt-sub,#9a9da3);flex:none}
.hmd-row.on .hmd-rnum{color:var(--mt-main,#e2b714)}
.hmd-rtxt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.hmd-rt{font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hmd-ra{font-size:11.5px;color:var(--mt-sub,#9a9da3)}
.hmd-rc{font-size:11px;color:var(--mt-sub,#9a9da3);flex:none}
@media(max-width:680px){
  .hmd-body{grid-template-columns:1fr;gap:18px}
  .hmd-art{aspect-ratio:16/9;max-height:130px}
  .hmd-list{max-height:220px}
}
`;
    document.head.appendChild(s);
  }

  const IC = {
    prev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>',
    next: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 6h2v12h-2zM6 6v12l8.5-6z"/></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
    playBig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pauseBig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
    shuf: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    rep: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    vol: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    mute: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    vinyl: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="32" cy="32" r="24" opacity=".6"/><circle cx="32" cy="32" r="16" opacity=".4"/><circle cx="32" cy="32" r="7" fill="currentColor" opacity=".8"/><circle cx="32" cy="32" r="2.2" fill="var(--mt-bg,#323437)" stroke="none"/></svg>'
  };

  let bar = null, barName = null, barPlay = null, barFill = null;
  let dlg = null, dlgArt = null, dlgTitle = null, dlgArtist = null, dlgPlay = null, dlgFill = null, dlgCur = null, dlgDur = null;
  let dlgShuf = null, dlgRep = null, dlgVol = null, dlgMute = null, dlgCats = null, dlgList = null;

  function renderCats() {
    if (!dlgCats) return;
    dlgCats.innerHTML = CATS.map(c =>
      `<button type="button" class="hmd-cat${c.id === activeCat ? ' on' : ''}" data-c="${c.id}">${esc(c.label)}</button>`
    ).join('');
    dlgCats.querySelectorAll('[data-c]').forEach(b => {
      b.onclick = () => { activeCat = b.dataset.c; renderCats(); renderList(); };
    });
  }

  function renderList() {
    if (!dlgList) return;
    const rows = TRACKS.map((t, i) => ({ t, i })).filter(({ t }) => activeCat === 'all' || t.cat === activeCat);
    dlgList.innerHTML = rows.map(({ t, i }, pos) => {
      const on = i === st.idx;
      return `<button type="button" class="hmd-row${on ? ' on' : ''}" data-i="${i}">
        <span class="hmd-rnum">${on && playing ? '♪' : (pos + 1)}</span>
        <span class="hmd-rtxt"><span class="hmd-rt">${esc(t.title)}</span><span class="hmd-ra">${esc(t.artist)}</span></span>
        <span class="hmd-rc">${esc(t.catLabel)}</span>
      </button>`;
    }).join('');
    dlgList.querySelectorAll('[data-i]').forEach(b => {
      b.onclick = () => playTrack(+b.dataset.i, true);
    });
  }

  function syncVolUi() {
    if (dlgVol) dlgVol.value = String(st.vol);
    if (dlgMute) dlgMute.innerHTML = st.vol > 0 ? IC.vol : IC.mute;
  }

  function syncUi() {
    const t = TRACKS[st.idx] || TRACKS[0];
    if (bar) bar.classList.toggle('is-playing', playing);
    if (barName) barName.textContent = t.title;
    if (barPlay) barPlay.innerHTML = playing ? IC.pause : IC.play;
    if (dlg) {
      dlgArt.classList.toggle('is-playing', playing);
      dlgArt.classList.toggle('is-piano', t.cat === 'piano');
      dlgTitle.textContent = t.title;
      dlgArtist.textContent = `${t.artist} · ${t.catLabel}`;
      dlgPlay.innerHTML = playing ? IC.pauseBig : IC.playBig;
      dlgShuf.classList.toggle('on', st.shuffle);
      dlgRep.classList.toggle('on', st.repeat === 'one');
      dlgRep.title = st.repeat === 'one' ? 'Lặp 1 bài' : 'Lặp danh sách';
      renderList();
      syncVolUi();
    }
  }

  function buildDialog() {
    if (dlg) return;
    dlg = document.createElement('dialog');
    dlg.id = 'hubMusicDlg';
    dlg.innerHTML = `
      <div class="hmd-top">
        <span class="hmd-brand">Nhạc học · ${TRACKS.length} bài</span>
        <button type="button" class="hmd-x" aria-label="Đóng">×</button>
      </div>
      <div class="hmd-body">
        <div class="hmd-now">
          <div class="hmd-art" id="hmdArt">${IC.vinyl}</div>
          <div class="hmd-meta">
            <div class="hmd-title" id="hmdTitle"></div>
            <div class="hmd-artist" id="hmdArtist"></div>
          </div>
          <div class="hmd-prog-wrap">
            <div class="hmd-seek" id="hmdSeek"><div class="hmd-seek-trk"><b id="hmdFill"></b></div></div>
            <div class="hmd-times"><span id="hmdCur">0:00</span><span id="hmdDur">0:00</span></div>
          </div>
          <div class="hmd-ctrl-row">
            <button type="button" class="hm-ic" id="hmdShuf" title="Phát ngẫu nhiên">${IC.shuf}</button>
            <button type="button" class="hm-ic" id="hmdPrev" title="Bài trước">${IC.prev}</button>
            <button type="button" class="hmd-play-big" id="hmdPlay" title="Phát / Tạm dừng">${IC.playBig}</button>
            <button type="button" class="hm-ic" id="hmdNext" title="Bài tiếp">${IC.next}</button>
            <button type="button" class="hm-ic" id="hmdRep" title="Lặp danh sách">${IC.rep}</button>
          </div>
          <div class="hmd-vol">
            <button type="button" class="hm-ic" id="hmdMute" title="Tắt / Mở tiếng">${IC.vol}</button>
            <input type="range" id="hmdVol" min="0" max="1" step="0.02" value="${st.vol}" aria-label="Âm lượng">
          </div>
        </div>
        <div class="hmd-queue">
          <div class="hmd-cats" id="hmdCats"></div>
          <div class="hmd-list" id="hmdList"></div>
        </div>
      </div>`;
    document.body.appendChild(dlg);
    dlgArt = dlg.querySelector('#hmdArt');
    dlgTitle = dlg.querySelector('#hmdTitle');
    dlgArtist = dlg.querySelector('#hmdArtist');
    dlgPlay = dlg.querySelector('#hmdPlay');
    dlgFill = dlg.querySelector('#hmdFill');
    dlgCur = dlg.querySelector('#hmdCur');
    dlgDur = dlg.querySelector('#hmdDur');
    dlgShuf = dlg.querySelector('#hmdShuf');
    dlgRep = dlg.querySelector('#hmdRep');
    dlgVol = dlg.querySelector('#hmdVol');
    dlgMute = dlg.querySelector('#hmdMute');
    dlgCats = dlg.querySelector('#hmdCats');
    dlgList = dlg.querySelector('#hmdList');

    dlg.querySelector('.hmd-x').onclick = () => dlg.close();
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlgPlay.onclick = togglePlay;
    dlg.querySelector('#hmdPrev').onclick = prevTrack;
    dlg.querySelector('#hmdNext').onclick = () => nextTrack(false);
    dlgShuf.onclick = () => { st.shuffle = !st.shuffle; saveState(); syncUi(); };
    dlgRep.onclick = () => { st.repeat = st.repeat === 'one' ? 'all' : 'one'; saveState(); syncUi(); };
    dlgVol.oninput = e => setVolume(parseFloat(e.target.value));
    dlgMute.onclick = () => setVolume(st.vol > 0 ? 0 : lastVol);
    dlg.querySelector('#hmdSeek').onclick = e => {
      const a = activeAudio();
      if (!Number.isFinite(a.duration) || a.duration <= 0) return;
      const r = e.currentTarget.getBoundingClientRect();
      const k = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      a.currentTime = k * a.duration;
      autoXfadeTriggered = false;
    };
    renderCats();
    syncUi();
  }

  function openPopup() {
    buildDialog();
    syncUi();
    if (!dlg.open) dlg.showModal();
  }

  function mountBar() {
    if (document.getElementById('hubMusicBar')) return;
    injectCss();
    bar = document.createElement('div');
    bar.id = 'hubMusicBar';
    bar.innerHTML = `
      <button type="button" class="hm-open" id="hmOpen" title="Mở trình nghe nhạc">
        <span class="hm-eq" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="hm-name" id="hmName"></span>
        <span class="hm-line"><b id="hmFill"></b></span>
      </button>
      <div class="hm-ctrls">
        <button type="button" class="hm-ic hm-prev" id="hmPrev" aria-label="Bài trước" title="Bài trước">${IC.prev}</button>
        <button type="button" class="hm-ic" id="hmPlay" aria-label="Phát / Tạm dừng" title="Phát / Tạm dừng">${IC.play}</button>
        <button type="button" class="hm-ic hm-next" id="hmNext" aria-label="Bài tiếp" title="Bài tiếp">${IC.next}</button>
      </div>`;
    document.body.appendChild(bar);
    barName = bar.querySelector('#hmName');
    barPlay = bar.querySelector('#hmPlay');
    barFill = bar.querySelector('#hmFill');
    bar.querySelector('#hmOpen').onclick = openPopup;
    bar.querySelector('#hmPrev').onclick = prevTrack;
    barPlay.onclick = togglePlay;
    bar.querySelector('#hmNext').onclick = () => nextTrack(false);
    syncUi();
    requestAnimationFrame(tick);
  }

  window.HubMusic = { open: openPopup, play: playTrack, toggle: togglePlay, pauseForVideo, next: () => nextTrack(false), prev: prevTrack, tracks: TRACKS };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountBar);
  else mountBar();
})();
