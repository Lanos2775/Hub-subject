/* ==========================================================================
   NaN Hub — cloud-sync.js
   - Supabase Auth (đăng nhập bằng tên, đăng ký có email) + đồng bộ cloud
   - Hệ thống Rank & Huy hiệu cảm hứng Liên Quân Mobile + hiệu ứng lên rank
   - Bảng điều khiển (icon ngoài Hub, mở nhiều tab: tài khoản, thông báo...)
   - Thông báo kiểu thẻ Hub tự vẽ & chữ viết tay tự gõ
   ========================================================================== */
(() => {
  'use strict';

  const META_KEY = 'hub.cloud.meta';
  const SEEN_NOTI_KEY = 'hub.noti.seen.v1';
  const RANK_SEEN_PREFIX = 'hub.rank.seen.';
  const SYNC_SKIP = /^(sb-|hub\.cloud\.|hub\.noti\.|hub\.rank\.|supabase\.)/;
  const DEBOUNCE_MS = 1200;
  const NOTI_POLL_MS = 15000;

  const SUBJECTS = [
    { id: 'ban-dan', name: 'Vật lý bán dẫn' },
    { id: 'toan-roi-rac', name: 'Toán rời rạc' },
    { id: 'tin-hieu', name: 'Tín hiệu' },
    { id: 'xac-suat-thong-ke', name: 'Xác suất Thống kê' },
    { id: 'triet-hoc', name: 'Triết học' },
    { id: 'phap-luat', name: 'Nhà nước & Pháp luật' },
    { id: 'lap-trinh-nang-cao', name: 'Lập trình nâng cao' }
  ];

  /* Hệ thống phân quyền & rank (khớp bản thiết kế 8 bậc) */
  const RANKS = {
    guest:       { level: 1, rank: 'Đồng',      label: 'Khách',            color: '#c98855', glow: '#e0a26c', c1: '#8b5732', c2: '#e2aa73', c3: '#f7d6a8' },
    user:        { level: 2, rank: 'Bạc',       label: 'Thành viên',       color: '#b8c4d4', glow: '#dde6f2', c1: '#6e7c8f', c2: '#c9d4e2', c3: '#f4f8fc' },
    contributor: { level: 3, rank: 'Vàng',      label: 'Cộng tác viên',    color: '#e5b832', glow: '#ffdf6b', c1: '#9e6f0e', c2: '#f0c43c', c3: '#fff0a6' },
    moderator:   { level: 4, rank: 'Bạch Kim',  label: 'Kiểm duyệt viên',  color: '#6ec8f0', glow: '#9be4ff', c1: '#2e6f9e', c2: '#7fd1f5', c3: '#e1f7ff' },
    coordinator: { level: 5, rank: 'Kim Cương', label: 'Điều hành viên',   color: '#8e82ff', glow: '#b8a8ff', c1: '#4938b8', c2: '#8a82ff', c3: '#d8f1ff' },
    admin:       { level: 6, rank: 'Tinh Anh',  label: 'Quản trị viên',    color: '#34c98f', glow: '#6cf0bc', c1: '#157551', c2: '#39d196', c3: '#fff09e' },
    super_admin: { level: 7, rank: 'Cao Thủ',   label: 'Quản trị cấp cao', color: '#f05a3c', glow: '#ff9061', c1: '#992218', c2: '#f26038', c3: '#ffe07d' },
    owner:       { level: 8, rank: 'Thách Đấu', label: 'Chủ sở hữu',       color: '#f2c357', glow: '#ffe184', c1: '#8b4cb8', c2: '#f2be4c', c3: '#a9f3ff' }
  };
  const ACTIVE_ROLE_OPTS = ['user', 'coordinator', 'admin', 'owner'];
  const getRank = r => RANKS[r] || RANKS.user;
  const isStaffRole = r => ['owner', 'super_admin', 'admin', 'coordinator'].includes(r);
  const isAdminRole = r => ['owner', 'super_admin', 'admin'].includes(r);
  const isOwnerRole = r => r === 'owner';

  const cfg = window.HUB_SUPABASE || {};
  const configured = !!(cfg.url && cfg.anonKey && window.supabase && window.supabase.createClient);
  const sb = configured ? window.supabase.createClient(cfg.url, cfg.anonKey) : null;

  let curUser = null;
  let curProfile = null;
  let lastProfErr = '';
  let pushTimer = 0;
  let applyingRemote = false;
  let cachedNotis = [];
  let notiTimer = 0;
  let lastViewedSubj = '';

  const rawSetItem = Storage.prototype.setItem;
  const rawRemoveItem = Storage.prototype.removeItem;
  const getMeta = () => { try { return JSON.parse(localStorage.getItem(META_KEY) || '{}') || {}; } catch { return {}; } };
  const setMeta = m => { try { rawSetItem.call(localStorage, META_KEY, JSON.stringify(m)); } catch {} };
  const getSeenMap = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(SEEN_NOTI_KEY) || '{}');
      if (Array.isArray(raw)) { const m = {}; raw.forEach(id => { m[id] = 1; }); return m; }
      return (raw && typeof raw === 'object') ? raw : {};
    } catch { return {}; }
  };
  const incSeenNoti = id => {
    const m = getSeenMap();
    m[id] = (Number(m[id]) || 0) + 1;
    try { rawSetItem.call(localStorage, SEEN_NOTI_KEY, JSON.stringify(Object.fromEntries(Object.entries(m).slice(-200)))); } catch {}
  };
  const getSavedRank = uid => { try { return localStorage.getItem(RANK_SEEN_PREFIX + uid) || ''; } catch { return ''; } };
  const setSavedRank = (uid, r) => { try { rawSetItem.call(localStorage, RANK_SEEN_PREFIX + uid, r); } catch {} };

  let lastPushHash = '';
  let syncInFlight = false;

  function collectSnapshot() {
    const out = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || SYNC_SKIP.test(k)) continue;
      out[k] = localStorage.getItem(k);
    }
    return out;
  }

  function hashSnapshot(obj) {
    const keys = Object.keys(obj || {}).sort();
    let h = 2166136261;
    for (const k of keys) {
      const s = k + '=' + obj[k] + '\n';
      for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    }
    return (h >>> 0).toString(36) + ':' + keys.length;
  }

  function parseMaybe(s) {
    if (typeof s !== 'string') return null;
    try { return JSON.parse(s); } catch { return null; }
  }

  function mergeQuizMap(a, b, remoteNewer) {
    const out = Object.assign({}, a || {});
    for (const [qid, rv] of Object.entries(b || {})) {
      const lv = out[qid];
      if (!lv) { out[qid] = rv; continue; }
      const lOk = !!(lv && (lv.ok === true || lv.correct === true || lv === true));
      const rOk = !!(rv && (rv.ok === true || rv.correct === true || rv === true));
      if (rOk && !lOk) out[qid] = rv;
      else if (lOk && !rOk) out[qid] = lv;
      else if (remoteNewer) out[qid] = rv;
    }
    return out;
  }

  function mergeDeep(a, b, remoteNewer) {
    if (!a || typeof a !== 'object' || Array.isArray(a)) return remoteNewer ? b : a;
    if (!b || typeof b !== 'object' || Array.isArray(b)) return a;
    const out = Object.assign({}, a);
    for (const [k, v] of Object.entries(b)) {
      if (!(k in out)) out[k] = v;
      else if (v && typeof v === 'object' && !Array.isArray(v) && out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])) {
        out[k] = mergeDeep(out[k], v, remoteNewer);
      } else if (Array.isArray(v) && Array.isArray(out[k])) {
        const seen = new Set(out[k].map(x => JSON.stringify(x)));
        const merged = out[k].slice();
        v.forEach(x => { const s = JSON.stringify(x); if (!seen.has(s)) { seen.add(s); merged.push(x); } });
        out[k] = merged;
      } else if (remoteNewer) {
        out[k] = v;
      }
    }
    return out;
  }

  function mergeKeyVal(k, locRaw, remRaw, remoteNewer) {
    if (locRaw === undefined) return remRaw;
    if (remRaw === undefined) return locRaw;
    if (locRaw === remRaw) return locRaw;
    if (k.startsWith('hub_vid_t:')) {
      const ln = parseFloat(locRaw), rn = parseFloat(remRaw);
      if (!Number.isNaN(ln) && !Number.isNaN(rn)) return String(Math.max(ln, rn));
      return remoteNewer ? remRaw : locRaw;
    }
    const loc = parseMaybe(locRaw), rem = parseMaybe(remRaw);
    if (loc === null || rem === null) return remoteNewer ? remRaw : locRaw;
    if (k === 'xstk.v2') {
      const base = Object.assign({}, remoteNewer ? loc : rem, remoteNewer ? rem : loc);
      base.level = Math.max(Number(loc?.level || 0), Number(rem?.level || 0));
      base.done = Object.assign({}, loc?.done || {}, rem?.done || {});
      for (const [dk, dv] of Object.entries(loc?.done || {})) { if (dv && !base.done[dk]) base.done[dk] = dv; }
      base.ans = mergeQuizMap(loc?.ans || {}, rem?.ans || {}, remoteNewer);
      return JSON.stringify(base);
    }
    if (k === 'triet-lanos-quiz-ans-v1' || k === 'pldc-lanos-quiz-ans-v1' || k === 'ban-dan.quiz-m.v1' || k === 'trr.quiz-m.v2' || k === 'nhch5') {
      return JSON.stringify(mergeQuizMap(loc, rem, remoteNewer));
    }
    if (k === 'triet-lanos-quiz-star-v1' || k === 'pldc-lanos-quiz-star-v1' || k === 'triet-lanos-done-v1' || k === 'hub-mon-hoc-removed') {
      return JSON.stringify([...new Set([...(Array.isArray(loc) ? loc : []), ...(Array.isArray(rem) ? rem : [])])]);
    }
    if (k === 'xstk.hl.v1') return JSON.stringify(mergeDeep(loc, rem, remoteNewer));
    if (k === 'xstk.scratch.notes' || k === 'triet-lanos-quiz-exams-v1') {
      const arr = mergeDeep({ a: Array.isArray(loc) ? loc : [] }, { a: Array.isArray(rem) ? rem : [] }, remoteNewer).a;
      return JSON.stringify(k === 'triet-lanos-quiz-exams-v1' ? arr.slice(0, 15) : arr);
    }
    return remoteNewer ? remRaw : locRaw;
  }

  function mergeSnapshots(localData, remoteData, localTs, remoteTs) {
    const remoteNewer = (remoteTs || 0) >= (localTs || 0);
    const allKeys = new Set([...Object.keys(localData || {}), ...Object.keys(remoteData || {})]);
    const merged = {};
    let changedLocal = 0;
    for (const k of allKeys) {
      if (SYNC_SKIP.test(k)) continue;
      const val = mergeKeyVal(k, localData ? localData[k] : undefined, remoteData ? remoteData[k] : undefined, remoteNewer);
      if (val !== undefined && typeof val === 'string') {
        merged[k] = val;
        if (!localData || localData[k] !== val) changedLocal++;
      }
    }
    return { merged, changedLocal };
  }

  function applySnapshot(data, syncVisual = true) {
    if (!data || typeof data !== 'object') return 0;
    let changed = 0;
    applyingRemote = true;
    try {
      Object.entries(data).forEach(([k, v]) => {
        if (SYNC_SKIP.test(k) || typeof v !== 'string') return;
        if (localStorage.getItem(k) !== v) {
          rawSetItem.call(localStorage, k, v);
          changed++;
        }
      });
    } finally {
      applyingRemote = false;
    }
    if (syncVisual && changed > 0) {
      const th = data['hub-subject-theme'];
      if (th) {
        const isGh = th === 'github-dark';
        if (isGh) document.documentElement.dataset.theme = 'github-dark';
        else document.documentElement.removeAttribute('data-theme');
        const f = document.getElementById('frame');
        if (f && f.contentWindow) {
          try { f.contentWindow.postMessage({ type: 'hub-theme', theme: isGh ? 'github-dark' : 'serika-dark' }, '*'); } catch {}
        }
      }
      if (document.body && document.body.classList.contains('viewing')) {
        const f = document.getElementById('frame');
        if (f && f.contentWindow) {
          try { f.contentWindow.location.reload(); } catch {}
        }
      }
    }
    return changed;
  }

  /* ---------- Huy hiệu Rank SVG (phong cách Liên Quân Mobile) ---------- */
  let svgUid = 0;
  function rankBadgeSvg(role, size = 40) {
    const rk = getRank(role);
    const g = 'rk' + (++svgUid);
    const isHigh = rk.level >= 5;
    const isTop = rk.level === 8;
    const wings = rk.level >= 6
      ? `<path d="M50 38L12 20L18 42L8 48L24 58L18 70L40 66Z" fill="url(#${g}w)" stroke="#121418" stroke-width="2" stroke-linejoin="round"/>
         <path d="M50 38L88 20L82 42L92 48L76 58L82 70L60 66Z" fill="url(#${g}w)" stroke="#121418" stroke-width="2" stroke-linejoin="round"/>`
      : rk.level >= 2
      ? `<path d="M46 42L16 28L22 48L14 56L34 62Z" fill="url(#${g}w)" stroke="#121418" stroke-width="1.8" stroke-linejoin="round"/>
         <path d="M54 42L84 28L78 48L86 56L66 62Z" fill="url(#${g}w)" stroke="#121418" stroke-width="1.8" stroke-linejoin="round"/>`
      : `<path d="M36 44L18 36L24 54L36 60Z" fill="url(#${g}w)" stroke="#121418" stroke-width="1.6"/>
         <path d="M64 44L82 36L76 54L64 60Z" fill="url(#${g}w)" stroke="#121418" stroke-width="1.6"/>`;
    const crown = isTop
      ? `<path d="M30 28L36 10L50 22L64 10L70 28L58 32L50 18L42 32Z" fill="url(#${g}s)" stroke="#121418" stroke-width="1.8" stroke-linejoin="round"/>
         <circle cx="50" cy="11" r="4.2" fill="${rk.c3}"/>`
      : rk.level >= 6
      ? `<path d="M34 26L42 12L50 21L58 12L66 26Z" fill="url(#${g}s)" stroke="#121418" stroke-width="1.6" stroke-linejoin="round"/>`
      : isHigh
      ? `<path d="M38 24L50 10L62 24Z" fill="url(#${g}s)" stroke="#121418" stroke-width="1.6" stroke-linejoin="round"/>`
      : '';
    const gem = role === 'coordinator'
      ? `<polygon points="50,34 64,50 50,68 36,50" fill="url(#${g}c)" stroke="#fff" stroke-width="1.4"/>
         <polygon points="50,34 64,50 50,50" fill="#fff" opacity=".32"/>`
      : role === 'admin'
      ? `<path d="M50 34L54 46L66 50L54 54L50 66L46 54L34 50L46 46Z" fill="${rk.c3}" stroke="#121418" stroke-width="1.2"/>`
      : role === 'owner'
      ? `<polygon points="50,33 63,46 57,66 43,66 37,46" fill="url(#${g}c)" stroke="#fff" stroke-width="1.5"/>
         <path d="M50 37L53 47L61 50L53 53L50 62L47 53L39 50L47 47Z" fill="#fff" opacity=".9"/>`
      : role === 'user'
      ? `<path d="M36 44L50 58L64 44L64 53L50 67L36 53Z" fill="${rk.c3}" stroke="#121418" stroke-width="1.2"/>`
      : `<polygon points="50,38 59,50 50,62 41,50" fill="${rk.c3}" opacity=".85"/>`;
    return `<svg class="rk-svg" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="${g}s" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${rk.c3}"/>
          <stop offset="48%" stop-color="${rk.c2}"/>
          <stop offset="100%" stop-color="${rk.c1}"/>
        </linearGradient>
        <linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${rk.c3}"/>
          <stop offset="55%" stop-color="${rk.c2}"/>
          <stop offset="100%" stop-color="${rk.c1}"/>
        </linearGradient>
        <linearGradient id="${g}c" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="45%" stop-color="${rk.c3}"/>
          <stop offset="100%" stop-color="${rk.c1}"/>
        </linearGradient>
      </defs>
      ${crown}
      ${wings}
      <path d="M50 22L74 32V56C74 71 62 82 50 88C38 82 26 71 26 56V32Z" fill="url(#${g}s)" stroke="#121418" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M50 29L68 37V55C68 67 59 75 50 80C41 75 32 67 32 55V37Z" fill="#181c22" opacity=".86"/>
      ${gem}
      <path d="M50 22L74 32V38L50 29L26 38V32Z" fill="#fff" opacity=".22"/>
    </svg>`;
  }

  /* ---------- Nét vẽ tay SVG nhân vật giống thẻ Triết học ---------- */
  const ol = (d, cls='') => `<path class="ol${cls?' '+cls:''}" d="${d}"/>`;
  const ink = (d, delay=0, dur=.5, w=2.2, ex='') =>
    `<path class="ink" pathLength="1" d="${d}" style="--d:${delay}s;--t:${dur}s;stroke-width:${w}${ex}"/>`;
  const fl = (d, delay=0, dur=.35, cls='pop', fo=.82) =>
    `<path class="fl ${cls}" d="${d}" style="--d:${delay}s;--t:${dur}s;--fo:${fo}"/>`;

  function artAvatar(role, sizeClass='') {
    const rk = getRank(role);
    const ring = "M130 22A68 68 0 1 0 130.1 22Z";
    if (isAdminRole(role)) {
      const crown = "M108 32L116 14L130 25L144 14L152 32Z";
      const hair = "M100 72C96 54 106 34 128 32C150 30 164 42 164 62C164 74 159 84 152 92L146 78C144 64 134 56 120 58C110 60 104 66 100 72Z";
      const h1 = "M108 50C120 40 136 38 150 44";
      const h2 = "M114 40C128 34 142 36 154 46";
      const h3 = "M142 54C152 56 158 64 158 74";
      const brow = "M102 68C112 60 128 60 138 68C144 74 144 88 136 102L122 108C124 96 126 84 120 76C114 70 108 70 102 74Z";
      const glassL = "M98 84L114 84L112 96L96 96Z";
      const glassR = "M119 84L138 84L136 96L117 96Z";
      const bridge = "M114 88L119 88";
      const temple = "M138 86L154 78";
      const nose = "M114 92L108 112L122 114";
      const jaw = "M108 116C114 132 132 138 148 128L154 106";
      const collar = "M84 152C94 126 116 116 138 116C156 116 170 128 176 152Z";
      const lapelL = "M104 124L126 148";
      const lapelR = "M150 124L128 148";
      return `<div class="au-sketch adm ${sizeClass}" style="--c:${rk.color}" aria-hidden="true">
        <svg viewBox="52 4 156 158">
          ${ol(ring)}${ink(ring,0,.55,2,";opacity:.85")}
          ${fl(collar,.1,.35,"pop",.84)}${fl(hair,.16,.38,"pop",.86)}${fl(brow,.26,.34,"pop",.76)}${fl(crown,.08,.3,"pop",.92)}
          ${ol(crown)}${ol(hair)}${ol(collar)}${ol(brow)}${ol(jaw)}
          ${ink(crown,.08,.45,2.3)}
          ${ink(h1,.32,.32,2.1,";stroke:var(--mt-bg);opacity:.88")}
          ${ink(h2,.38,.32,2,";stroke:var(--mt-bg);opacity:.82")}
          ${ink(h3,.42,.3,2,";stroke:var(--mt-bg);opacity:.82")}
          ${ink(lapelL,.36,.35,2.4,";stroke:var(--mt-bg);opacity:.9")}
          ${ink(lapelR,.42,.35,2.4,";stroke:var(--mt-bg);opacity:.9")}
          ${ol(glassL)}${ol(glassR)}${ol(bridge)}${ol(temple)}${ol(nose)}
          ${ink(glassL,.46,.3,2,";stroke:var(--mt-bg)")}${ink(glassR,.5,.3,2,";stroke:var(--mt-bg)")}
          ${ink(bridge,.54,.2,1.8,";stroke:var(--mt-bg)")}${ink(temple,.56,.26,2,";stroke:var(--mt-bg)")}
          ${ink(nose,.5,.3,2,";stroke:var(--mt-bg)")}${ink(jaw,.58,.36,2.2)}
        </svg>
      </div>`;
    }
    const hair = "M96 86C90 72 94 52 108 42C118 32 140 30 154 42C168 52 172 72 166 90L158 94C158 76 148 62 132 58C118 54 106 64 102 82Z";
    const c1 = "M108 54C118 42 134 40 144 46";
    const c2 = "M128 46C140 42 152 48 158 60";
    const c3 = "M102 68C108 58 118 54 128 56";
    const scarf = "M92 126C106 116 146 116 164 126L172 152H84Z";
    const fold = "M104 126Q130 142 154 126";
    const gl = "M104 88A8 8 0 1 0 120 88A8 8 0 1 0 104 88Z";
    const gr = "M126 88A8 8 0 1 0 142 88A8 8 0 1 0 126 88Z";
    const br = "M120 88Q123 84 126 88";
    const tm = "M142 87L158 81";
    const nose = "M120 92L118 106L127 107";
    const chin = "M104 100C106 118 120 126 134 124C146 122 156 112 158 96";
    return `<div class="au-sketch usr ${sizeClass}" style="--c:${rk.color}" aria-hidden="true">
      <svg viewBox="52 4 156 158">
        ${ol(ring)}${ink(ring,0,.55,2,";opacity:.78")}
        ${fl(scarf,.12,.36,"pop",.76)}${fl(hair,.18,.38,"pop",.82)}
        ${ol(hair)}${ol(scarf)}${ol(chin)}
        ${ink(c1,.32,.32,2.1,";stroke:var(--mt-bg);opacity:.86")}
        ${ink(c2,.38,.32,2,";stroke:var(--mt-bg);opacity:.8")}
        ${ink(c3,.42,.3,2,";stroke:var(--mt-bg);opacity:.8")}
        ${ink(fold,.4,.36,2.2,";stroke:var(--mt-bg);opacity:.88")}
        ${ol(gl)}${ol(gr)}${ol(br)}${ol(tm)}${ol(nose)}
        ${ink(gl,.48,.32,2,";stroke:var(--mt-bg)")}${ink(gr,.52,.32,2,";stroke:var(--mt-bg)")}
        ${ink(br,.56,.2,1.8,";stroke:var(--mt-bg)")}${ink(tm,.58,.26,2,";stroke:var(--mt-bg)")}
        ${ink(nose,.52,.3,2,";stroke:var(--mt-bg)")}${ink(chin,.56,.35,2)}
      </svg>
    </div>`;
  }

  function artNotiBell() {
    const dome = "M44 26C28 26 20 38 20 56L14 68H74L68 56C68 38 60 26 44 26Z";
    const clapper = "M36 68A8 8 0 0 0 52 68";
    const top = "M44 26V18";
    const w1 = "M16 32Q8 44 12 56";
    const w2 = "M72 32Q80 44 76 56";
    return `<div class="hn-art" style="--c:var(--mt-main)" aria-hidden="true">
      <svg viewBox="0 0 88 84">
        ${fl(dome,.1,.38,"pop",.22)}
        ${ol(dome)}${ol(clapper)}${ol(top)}${ol(w1)}${ol(w2)}
        ${ink(dome,0,.55,2.4)}${ink(clapper,.4,.3,2.4)}${ink(top,.25,.2,2.4)}${ink(w1,.5,.3,2.1)}${ink(w2,.54,.3,2.1)}
      </svg>
    </div>`;
  }

  /* ---------- Hiệu ứng lên rank kiểu Liên Quân Mobile ---------- */
  function showRankUp(oldRole, newRole, opts = {}) {
    if (document.getElementById('rankUpOv')) return;
    const oldRk = getRank(oldRole || 'user');
    const newRk = getRank(newRole || 'user');
    const isUp = newRk.level >= oldRk.level;

    const sparks = Array.from({ length: 16 }, (_, i) => {
      const ang = (i / 16) * 360;
      const dist = 120 + (i % 3) * 36;
      const sz = i % 2 === 0 ? 7 : 4.5;
      return `<i class="ru-sp" style="--a:${ang}deg;--dist:${dist}px;--sz:${sz}px;--d:${(i % 4) * 0.04}s"></i>`;
    }).join('');

    const ov = document.createElement('div');
    ov.id = 'rankUpOv';
    ov.style.setProperty('--rc', newRk.color);
    ov.style.setProperty('--rg', newRk.glow);
    ov.innerHTML = `
      <div class="ru-rays"></div>
      <div class="ru-flash"></div>
      <div class="ru-stage">
        <div class="ru-top-lbl">${isUp ? 'THĂNG HẠNG' : 'CẬP NHẬT HẠNG'}</div>
        <div class="ru-crest-wrap">
          <div class="ru-ring r1"></div>
          <div class="ru-ring r2"></div>
          <div class="ru-sparks">${sparks}</div>
          <div class="ru-old">${rankBadgeSvg(oldRole || 'user', 160)}</div>
          <div class="ru-new">${rankBadgeSvg(newRole || 'user', 196)}<i class="ru-shine"></i></div>
        </div>
        <div class="ru-banner">
          <div class="ru-rank">RANK ${escapeHtml(newRk.rank.toUpperCase())}</div>
          <div class="ru-role">${escapeHtml(newRk.label)} · Cấp ${newRk.level}</div>
        </div>
        <button type="button" class="au-txt ru-ok" id="ruOk">bấm để tiếp tục</button>
      </div>`;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('go'));
    const close = () => {
      ov.classList.add('out');
      setTimeout(() => { ov.remove(); if (typeof opts.onClose === 'function') opts.onClose(); }, 220);
    };
    ov.querySelector('#ruOk').onclick = close;
  }

  /* ---------- Profile & Cloud Sync ---------- */
  async function loadProfile() {
    if (!sb || !curUser) { curProfile = null; lastProfErr = ''; return null; }
    const { data, error } = await sb.from('profiles').select('*').eq('id', curUser.id).maybeSingle();
    if (error) {
      lastProfErr = error.message || JSON.stringify(error);
      console.warn('[HubAuth] loadProfile error:', error);
    } else if (!data) {
      lastProfErr = 'Không thấy dòng trong bảng profiles (id=' + curUser.id.slice(0, 8) + '…).';
    } else {
      lastProfErr = '';
      const prevRole = getSavedRank(curUser.id);
      curProfile = data;
      setSavedRank(curUser.id, data.role);
      // Phát hiện thăng/đổi rank để bật hiệu ứng kiểu Liên Quân
      if (prevRole && prevRole !== data.role) {
        setTimeout(() => showRankUp(prevRole, data.role), 350);
      }
      sb.from('profiles').update({ last_seen: new Date().toISOString() }).eq('id', curUser.id).then(() => {}, () => {});
    }
    syncPanelButton();
    return curProfile;
  }

  async function pushState(opts = {}) {
    if (!sb || !curUser || (curProfile && curProfile.is_banned)) return { ok: false };
    if (syncInFlight && !opts.force) return { ok: false, skipped: true };
    syncInFlight = true;
    try {
      let snap = collectSnapshot();
      // Kéo nhẹ bản cloud trước để gộp thông minh, tránh máy này ghi đè mất tiến độ máy kia
      if (!opts.skipMerge) {
        const { data: rem } = await sb.from('user_state').select('data,updated_at').eq('user_id', curUser.id).maybeSingle();
        if (rem && rem.data && typeof rem.data === 'object') {
          const localTs = Date.parse(getMeta().updatedAt || 0) || Date.now();
          const remoteTs = Date.parse(rem.updated_at || 0) || 0;
          const { merged, changedLocal } = mergeSnapshots(snap, rem.data, Math.max(localTs, Date.now()), remoteTs);
          snap = merged;
          if (changedLocal > 0) applySnapshot(merged, false);
        }
      }
      const now = new Date().toISOString();
      const { error } = await sb.from('user_state').upsert({
        user_id: curUser.id,
        data: snap,
        updated_at: now
      }, { onConflict: 'user_id' });
      if (!error) {
        lastPushHash = hashSnapshot(snap);
        setMeta({ updatedAt: now, email: curUser.email, hash: lastPushHash });
      }
      return { ok: !error, error };
    } finally {
      syncInFlight = false;
    }
  }

  async function pullState(force) {
    if (!sb || !curUser) return { ok: false };
    if (syncInFlight && !force) return { ok: false, skipped: true };
    syncInFlight = true;
    try {
      const { data, error } = await sb.from('user_state').select('data,updated_at').eq('user_id', curUser.id).maybeSingle();
      if (error) return { ok: false, error };
      if (!data || !data.data) {
        syncInFlight = false;
        if (force) await pushState({ force: true, skipMerge: true });
        return { ok: true, empty: true };
      }
      const localSnap = collectSnapshot();
      const localHash = hashSnapshot(localSnap);
      const meta = getMeta();
      const localTs = localHash !== (meta.hash || '') ? Date.now() : (Date.parse(meta.updatedAt || 0) || 0);
      const remoteTs = Date.parse(data.updated_at || 0) || 0;
      const remoteHash = hashSnapshot(data.data);

      if (force || remoteTs > localTs || (remoteHash !== localHash && remoteTs >= localTs)) {
        const { merged, changedLocal } = mergeSnapshots(localSnap, data.data, localTs, remoteTs);
        const mergedHash = hashSnapshot(merged);
        if (changedLocal > 0) applySnapshot(merged, !force);
        const nowIso = mergedHash !== remoteHash ? new Date().toISOString() : data.updated_at;
        // Nếu máy hiện tại có tiến độ mới hơn chưa có trên cloud -> đẩy bản đã gộp lên luôn
        if (mergedHash !== remoteHash && !(curProfile && curProfile.is_banned)) {
          await sb.from('user_state').upsert({ user_id: curUser.id, data: merged, updated_at: nowIso }, { onConflict: 'user_id' });
        }
        lastPushHash = mergedHash;
        setMeta({ updatedAt: nowIso, email: curUser.email, hash: mergedHash });
        return { ok: true, applied: changedLocal > 0, updatedAt: nowIso };
      }
      // Nếu máy hiện tại có dữ liệu mới chưa đẩy -> tự đẩy lên cloud
      if (localHash !== remoteHash && localTs > remoteTs && !(curProfile && curProfile.is_banned)) {
        const nowIso = new Date().toISOString();
        const { merged } = mergeSnapshots(localSnap, data.data, localTs, remoteTs);
        const { error: pe } = await sb.from('user_state').upsert({ user_id: curUser.id, data: merged, updated_at: nowIso }, { onConflict: 'user_id' });
        if (!pe) {
          lastPushHash = hashSnapshot(merged);
          setMeta({ updatedAt: nowIso, email: curUser.email, hash: lastPushHash });
        }
      }
      return { ok: true, applied: false };
    } finally {
      syncInFlight = false;
    }
  }

  function schedulePush(delay = DEBOUNCE_MS) {
    if (!sb || !curUser || applyingRemote || (curProfile && curProfile.is_banned)) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => { pushState(); }, delay);
  }

  function checkDirtyAndPush(delay = DEBOUNCE_MS) {
    if (!sb || !curUser || applyingRemote || (curProfile && curProfile.is_banned)) return;
    const h = hashSnapshot(collectSnapshot());
    const savedH = lastPushHash || getMeta().hash || '';
    if (h !== savedH) schedulePush(delay);
  }

  function exportJsonBackup() {
    const payload = { version: 1, exportedAt: Date.now(), keys: collectSnapshot() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nan-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function importJsonBackup(file) {
    const parsed = parseMaybe(await file.text());
    const keys = parsed && (parsed.keys || (typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null));
    if (!keys || typeof keys !== 'object') throw new Error('File không đúng định dạng sao lưu JSON.');
    const localSnap = collectSnapshot();
    const { merged, changedLocal } = mergeSnapshots(localSnap, keys, Date.now(), Number(parsed.exportedAt || Date.now()));
    applySnapshot(merged, true);
    if (curUser) schedulePush(600);
    return changedLocal;
  }

  Storage.prototype.setItem = function (k, v) {
    rawSetItem.call(this, k, v);
    if (this === localStorage && !SYNC_SKIP.test(String(k))) schedulePush();
  };
  Storage.prototype.removeItem = function (k) {
    rawRemoveItem.call(this, k);
    if (this === localStorage && !SYNC_SKIP.test(String(k))) schedulePush();
  };

  /* ---------- CSS ---------- */
  const CSS = `
    #hubPanelBtn{
      position:fixed;top:calc(env(safe-area-inset-top,0px) + .5rem);
      right:calc(env(safe-area-inset-right,0px) + var(--mt-pad) + 2.55rem);
      z-index:40;display:grid;place-items:center;
      width:2.25rem;height:2.25rem;padding:0;border:0;border-radius:var(--mt-radius);
      background:transparent;color:var(--mt-main);transition:background .15s,transform .15s;
    }
    #hubPanelBtn:is(:hover,:focus-visible){background:var(--mt-sub-alt);transform:scale(1.06)}
    #hubPanelBtn[hidden],body.viewing #hubPanelBtn,.gate-on #hubPanelBtn,body:has(#hubGate.on,#fx:not([hidden])) #hubPanelBtn{display:none}

    #accountBtn{
      position:fixed;top:calc(env(safe-area-inset-top,0px) + .5rem);
      right:calc(env(safe-area-inset-right,0px) + var(--mt-pad) + 2.6rem);
      z-index:40;display:inline-flex;align-items:center;gap:.45rem;
      height:2.25rem;padding:0 .5rem;border:0;border-radius:var(--mt-radius);
      background:transparent;color:var(--mt-sub);font:500 .8rem/1 var(--mt-font);
      transition:background .15s,color .15s,right .15s;
    }
    body.has-panel #accountBtn{right:calc(env(safe-area-inset-right,0px) + var(--mt-pad) + 5.15rem)}
    #accountBtn:is(:hover,:focus-visible){background:var(--mt-sub-alt);color:var(--mt-main)}
    #accountBtn.signed{color:var(--mt-main)}
    body.viewing #accountBtn,.gate-on #accountBtn,body:has(#hubGate.on,#fx:not([hidden])) #accountBtn{display:none}

    .au-txt{
      appearance:none;border:0;background:transparent;padding:4px 2px;
      color:var(--mt-sub);font:600 .82rem/1.2 var(--mt-font);cursor:pointer;
      transition:color .15s,opacity .15s;white-space:nowrap;
    }
    .au-txt:hover,.au-txt:focus-visible{color:var(--mt-main);outline:0}
    .au-txt.pri{color:var(--mt-main)}
    .au-txt.pri:hover{color:var(--mt-text)}
    .au-txt.bad:hover{color:var(--mt-error)}
    .au-txt.on{color:var(--mt-main);text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:2px}

    #authDlg{
      width:min(560px,calc(100vw - 24px));max-height:90vh;max-height:90dvh;overflow-y:auto;-webkit-overflow-scrolling:touch;
      padding:0;border:1px solid var(--g);
      border-radius:var(--mt-radius);background:var(--mt-sub-alt);color:var(--mt-text);
      box-shadow:0 22px 64px rgba(0,0,0,.52);
    }
    #authDlg::backdrop,#adminDlg::backdrop{background:rgba(0,0,0,.62)}
    #adminDlg{
      width:min(1000px,calc(100vw - 24px));height:min(650px,86dvh);max-height:86dvh;padding:0;
      border:1px solid var(--g);border-radius:var(--mt-radius);
      background:var(--mt-sub-alt);color:var(--mt-text);
      box-shadow:0 26px 76px rgba(0,0,0,.6);overflow:hidden;
    }
    #adminDlg[open]{display:flex;flex-direction:column}
    .au-h{display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-bottom:1px solid var(--g);flex:none}
    .au-h h2{margin:0;font-size:.95rem;font-weight:600;color:var(--mt-text);display:inline-flex;align-items:center;gap:10px}
    .au-x{border:0;background:transparent;color:var(--mt-sub);font-size:22px;line-height:1;padding:0 4px}
    .au-x:hover{color:var(--mt-main)}
    .au-tabs{display:flex;gap:18px;padding:12px 20px 0;flex:none}
    .au-b{padding:18px 20px 18px;display:flex;flex-direction:column;gap:16px}

    .au-profile{display:flex;align-items:center;gap:22px;padding:8px 0 4px}
    .au-sketch{width:168px;height:168px;flex:none;cursor:pointer;filter:url(#pen);transition:transform .22s ease}
    .au-sketch.sm{width:44px;height:44px}
    .au-sketch svg{width:100%;height:100%;display:block;overflow:visible}
    .au-sketch .ol{fill:none;stroke:var(--c);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.55;transition:opacity .3s}
    .au-sketch .ink{fill:none;stroke:var(--c);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 2;stroke-dashoffset:1.01;transition:stroke-dashoffset .25s ease}
    .au-sketch .fl{fill:var(--c);fill-opacity:.28;stroke:none;transition:fill-opacity .25s,transform .25s}
    .au-sketch:hover,.au-profile:hover .au-sketch,.au-sketch.play{transform:scale(1.03)}
    .au-sketch:hover .ol,.au-profile:hover .au-sketch .ol,.au-sketch.play .ol{opacity:.82}
    .au-sketch:hover .ink,.au-profile:hover .au-sketch .ink,.au-sketch.play .ink{stroke-dashoffset:0;transition:stroke-dashoffset var(--t,.5s) ease var(--d,0s)}
    .au-sketch:hover .fl,.au-profile:hover .au-sketch .fl,.au-sketch.play .fl{fill-opacity:var(--fo,.8);transition:fill-opacity var(--t,.35s) ease var(--d,0s)}

    .au-meta{min-width:0;flex:1;display:flex;flex-direction:column;gap:8px}
    .au-name{font-size:1.45rem;font-weight:700;color:var(--mt-text);letter-spacing:-.02em;line-height:1.15;overflow:hidden;text-overflow:ellipsis}
    .au-rk-line{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .rk-svg{display:block;flex:none;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}
    .au-role-txt{font-size:.78rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
    .au-sync{font-size:.78rem;color:var(--mt-sub);display:flex;align-items:center;gap:6px}
    .au-dot{width:7px;height:7px;border-radius:50%;background:var(--mt-sub);flex:none}
    .au-dot.on{background:#56d364}

    .au-f{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--mt-sub)}
    .au-f input,.au-f textarea,.au-f select{
      width:100%;padding:9px 11px;border-radius:var(--mt-radius);
      border:1px solid var(--g);background:var(--mt-bg);color:var(--mt-text);outline:0;font:inherit;
    }
    .au-f input:focus,.au-f textarea:focus,.au-f select:focus{border-color:var(--mt-main)}
    .au-msg{min-height:1em;font-size:12px;color:var(--mt-sub)}
    .au-msg:empty{display:none}
    .au-msg.err{color:var(--mt-error)}
    .au-msg.ok{color:var(--mt-main)}
    .au-acts{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:flex-end;padding-top:10px;border-top:1px solid var(--g)}
    .au-note{font-size:12px;color:var(--mt-sub);line-height:1.5;padding:10px 12px;background:var(--mt-bg);border-radius:var(--mt-radius)}

    .ad-body{padding:14px 20px 20px;display:flex;flex-direction:column;gap:14px;overflow:auto;min-height:0;flex:1}
    .ad-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;padding-bottom:6px;border-bottom:1px solid var(--g)}
    .ad-stat small{display:block;color:var(--mt-sub);font-size:.73rem}
    .ad-stat b{display:block;font-size:1.4rem;color:var(--mt-main);margin-top:2px;font-weight:700}
    .ad-bar{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
    .ad-in{flex:1;min-width:180px;padding:8px 11px;border-radius:var(--mt-radius);border:1px solid var(--g);background:var(--mt-bg);color:var(--mt-text);outline:0}
    .ad-in:focus{border-color:var(--mt-main)}
    .ad-role-sel{background:var(--mt-bg);color:var(--mt-text);border:1px solid var(--g);border-radius:4px;padding:4px 6px;font:600 .76rem/1.2 var(--mt-font);outline:0;cursor:pointer}
    .ad-role-sel:focus{border-color:var(--mt-main)}
    .ad-tbl-wrap{overflow:auto}
    .ad-tbl{width:100%;border-collapse:collapse;font-size:.82rem}
    .ad-tbl th,.ad-tbl td{padding:10px 8px;border-bottom:1px solid var(--g);text-align:left;vertical-align:middle}
    .ad-tbl th{color:var(--mt-sub);font-weight:600;white-space:nowrap}
    .ad-user-cell{display:flex;align-items:center;gap:10px}
    .ad-acts{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
    .ad-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    .ad-noti-item{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px solid var(--g)}
    .ad-noti-item:last-child{border-bottom:0}

    /* Overlay thông báo kiểu thẻ Hub */
    #hubNotiOv{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:22px;background:rgba(12,13,15,.72)}
    .hn-card{
      position:relative;width:min(640px,100%);min-height:270px;
      background:var(--mt-sub-alt);
      background:color-mix(in srgb,var(--mt-main) 6%,var(--mt-sub-alt));
      color:var(--mt-text);border-radius:var(--mt-radius);
      padding:32px 34px 26px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;
      box-shadow:0 28px 90px rgba(0,0,0,.65);overflow:visible;--c:var(--mt-main);
    }
    .hn-frame{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;filter:url(#pen-soft);overflow:visible}
    .hn-frame .ol{fill:none;stroke:var(--c);stroke-width:1.6;opacity:.45}
    .hn-frame .ink{fill:none;stroke:var(--c);stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 2;stroke-dashoffset:1.01;transition:stroke-dashoffset .85s ease}
    .hn-card.go .hn-frame .ink{stroke-dashoffset:0}
    .hn-art{position:relative;z-index:1;width:82px;height:78px;filter:url(#pen)}
    .hn-art svg{width:100%;height:100%;display:block;overflow:visible}
    .hn-art .ol{fill:none;stroke:var(--c);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.45}
    .hn-art .ink{fill:none;stroke:var(--c);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 2;stroke-dashoffset:1.01}
    .hn-art .fl{fill:var(--c);fill-opacity:0;stroke:none}
    .hn-card.go .hn-art .ink{stroke-dashoffset:0;transition:stroke-dashoffset var(--t,.55s) ease var(--d,0s)}
    .hn-card.go .hn-art .fl{fill-opacity:var(--fo,.24);transition:fill-opacity .45s ease .15s}
    .hn-lbl{position:relative;z-index:1;font:700 .74rem/1 var(--mt-font);letter-spacing:.14em;text-transform:uppercase;color:var(--mt-main)}
    .hn-msg{position:relative;z-index:1;font-family:"Patrick Hand","Lexend Deca",cursive,sans-serif;font-size:clamp(1.5rem,3vw,2.15rem);font-weight:400;line-height:1.45;color:var(--mt-text);white-space:pre-wrap;max-width:540px;min-height:2.2em}
    .hn-caret{display:inline-block;width:2px;height:1em;background:var(--mt-main);margin-left:3px;vertical-align:-.12em;animation:hnBlink .75s steps(1,end) infinite}
    @keyframes hnBlink{50%{opacity:0}}
    .hn-bar{position:absolute;left:12px;right:12px;bottom:6px;height:2.5px;background:var(--mt-main);border-radius:99px;transform-origin:left center;opacity:.85}
    @keyframes hnCount{from{transform:scaleX(1)}to{transform:scaleX(0)}}

    /* === HIỆU ỨNG LÊN RANK KIỂU LIÊN QUÂN MOBILE === */
    #rankUpOv{
      position:fixed;inset:0;z-index:2147483500;display:flex;align-items:center;justify-content:center;
      background:radial-gradient(circle at center,color-mix(in srgb,var(--rc) 24%,#0b0f16) 0%,#05070b 72%);
      opacity:0;transition:opacity .3s ease;overflow:hidden;
    }
    #rankUpOv.go{opacity:1}
    #rankUpOv.out{opacity:0;pointer-events:none}
    .ru-rays{
      position:absolute;width:150vmax;height:150vmax;
      background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--rg) 14%,transparent) 0deg 9deg,transparent 9deg 24deg);
      animation:ruSpin 18s linear infinite;pointer-events:none;
    }
    @keyframes ruSpin{to{transform:rotate(360deg)}}
    .ru-flash{
      position:absolute;inset:0;pointer-events:none;opacity:0;
      background:radial-gradient(circle at center,#fff 0%,var(--rg) 24%,transparent 62%);
    }
    #rankUpOv.go .ru-flash{animation:ruFlash .7s ease .58s both}
    @keyframes ruFlash{0%{opacity:0}25%{opacity:.9}100%{opacity:0}}
    .ru-stage{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:24px}
    .ru-top-lbl{
      font:700 .88rem/1 var(--mt-font);letter-spacing:.32em;color:var(--rg);
      text-shadow:0 0 18px var(--rc);opacity:0;transform:translateY(-14px);
    }
    #rankUpOv.go .ru-top-lbl{animation:ruDrop .45s ease .15s forwards}
    .ru-crest-wrap{position:relative;width:220px;height:220px;display:grid;place-items:center}
    .ru-ring{
      position:absolute;inset:12px;border-radius:50%;border:3px solid var(--rg);
      opacity:0;pointer-events:none;box-shadow:0 0 28px var(--rc),inset 0 0 18px var(--rc);
    }
    #rankUpOv.go .ru-ring.r1{animation:ruRing .9s ease-out .58s both}
    #rankUpOv.go .ru-ring.r2{animation:ruRing 1.15s ease-out .72s both}
    @keyframes ruRing{0%{transform:scale(.35);opacity:.95}100%{transform:scale(2.1);opacity:0}}
    .ru-sparks{position:absolute;left:50%;top:50%;pointer-events:none}
    .ru-sp{
      position:absolute;width:var(--sz);height:var(--sz);border-radius:50%;
      background:#fff;box-shadow:0 0 10px var(--rg),0 0 18px var(--rc);
      transform:rotate(var(--a)) translateX(0);opacity:0;
    }
    #rankUpOv.go .ru-sp{animation:ruSpark .85s ease-out calc(.6s + var(--d)) both}
    @keyframes ruSpark{0%{transform:rotate(var(--a)) translateX(0) scale(1);opacity:1}100%{transform:rotate(var(--a)) translateX(var(--dist)) scale(.1);opacity:0}}
    .ru-old{position:absolute;opacity:0}
    #rankUpOv.go .ru-old{animation:ruOld .62s ease forwards}
    @keyframes ruOld{
      0%{transform:scale(.8);opacity:0}
      28%{transform:scale(1);opacity:.95}
      55%{transform:scale(1.04) rotate(-4deg);opacity:1}
      72%{transform:scale(1.08) rotate(5deg);opacity:.9}
      100%{transform:scale(.15);opacity:0;filter:brightness(3)}
    }
    .ru-new{position:relative;opacity:0;transform:scale(2.1);overflow:hidden;border-radius:50%;padding:8px}
    #rankUpOv.go .ru-new{animation:ruSlam .65s cubic-bezier(.16,1.38,.36,1) .58s forwards}
    @keyframes ruSlam{
      0%{opacity:0;transform:scale(2.2);filter:brightness(2.5)}
      50%{opacity:1;transform:scale(.94);filter:brightness(1.4)}
      100%{opacity:1;transform:scale(1);filter:drop-shadow(0 0 28px var(--rc))}
    }
    .ru-shine{
      position:absolute;inset:-20%;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.78) 50%,transparent 62%);
      transform:translateX(-120%);pointer-events:none;
    }
    #rankUpOv.go .ru-shine{animation:ruShine 2.4s ease-in-out 1.15s infinite}
    @keyframes ruShine{0%{transform:translateX(-120%)}45%,100%{transform:translateX(120%)}}
    .ru-banner{
      min-width:min(360px,84vw);padding:12px 30px;
      border-top:2px solid var(--rg);border-bottom:2px solid var(--rg);
      background:linear-gradient(90deg,transparent,rgba(13,17,23,.88) 25%,rgba(13,17,23,.88) 75%,transparent);
      background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--rc) 24%,#0d1117) 25%,color-mix(in srgb,var(--rc) 24%,#0d1117) 75%,transparent);
      opacity:0;transform:scaleX(.2);
    }
    #rankUpOv.go .ru-banner{animation:ruBand .5s cubic-bezier(.2,.9,.25,1) .92s forwards}
    @keyframes ruBand{to{opacity:1;transform:scaleX(1)}}
    @keyframes ruDrop{to{opacity:1;transform:none}}
    .ru-rank{font:700 clamp(1.35rem,3vw,1.95rem)/1.2 var(--mt-font-logo);letter-spacing:.08em;color:var(--rg);text-shadow:0 0 20px var(--rc)}
    .ru-role{margin-top:4px;font:500 .88rem/1.3 var(--mt-font);color:var(--mt-text);opacity:.92}
    .ru-ok{margin-top:8px;font-size:.86rem;color:var(--mt-text);opacity:0}
    #rankUpOv.go .ru-ok{animation:ruDrop .4s ease 1.3s forwards}

    @media (max-width:900px),(hover:none) and (pointer:coarse){
      .au-f input,.au-f textarea,.au-f select,.ad-in,.ad-role-sel{font-size:16px !important}
    }
    @media (max-width:640px){
      .au-profile{flex-direction:column;text-align:center;gap:12px}
      .au-sync,.au-rk-line{justify-content:center}
      .ad-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
      .ad-grid2{grid-template-columns:1fr}
      .au-sketch{width:140px;height:140px}
    }
    @media (max-width:560px){#accountBtn span{display:none}#accountBtn{padding:0;width:2.25rem;justify-content:center}}
  `;

  function injectStyle() {
    if (document.getElementById('hub-auth-css')) return;
    const st = document.createElement('style');
    st.id = 'hub-auth-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  let btnEl = null;
  let panelBtnEl = null;
  let dlgEl = null;
  let adminDlgEl = null;

  async function resolveLoginEmail(rawInput) {
    const s = String(rawInput || '').trim();
    if (!s) return '';
    if (s.includes('@')) return s.toLowerCase();
    const { data, error } = await sb.rpc('lookup_email_by_username', { p_username: s });
    if (error || !data) return '';
    return String(data).toLowerCase();
  }

  function bestName() {
    if (curProfile && curProfile.display_name) return curProfile.display_name;
    if (curUser && curUser.user_metadata && curUser.user_metadata.display_name) return curUser.user_metadata.display_name;
    return curUser && curUser.email ? curUser.email.split('@')[0] : '';
  }

  function syncPanelButton() {
    const role = (curProfile && !curProfile.is_banned && curProfile.role) || '';
    const canPanel = !!(curUser && isStaffRole(role));
    document.body.classList.toggle('has-panel', canPanel);
    if (panelBtnEl) panelBtnEl.hidden = !canPanel;
  }

  function renderBtn() {
    if (!btnEl) return;
    if (curUser) {
      btnEl.classList.add('signed');
      const lbl = bestName();
      btnEl.querySelector('span').textContent = lbl;
      btnEl.title = `Tài khoản: ${lbl}`;
    } else {
      btnEl.classList.remove('signed');
      btnEl.querySelector('span').textContent = 'đăng nhập';
      btnEl.title = 'Đăng nhập để đồng bộ điện thoại & máy tính';
    }
    syncPanelButton();
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------- Hiển thị thông báo kiểu thẻ Hub ---------- */
  function showNotification(noti, opts={}) {
    if (!noti || document.getElementById('hubNotiOv')) return;
    if (!opts.isPreview) incSeenNoti(noti.id);
    const ov = document.createElement('div');
    ov.id = 'hubNotiOv';
    ov.setAttribute('role', 'alertdialog');
    const dur = Math.max(0, Number(noti.duration_sec) || 0);
    const fullText = String(noti.message || '');
    ov.innerHTML = `
      <div class="hn-card">
        <svg class="hn-frame" viewBox="0 0 640 300" preserveAspectRatio="none" aria-hidden="true">
          <rect class="ol" x="3" y="3" width="634" height="294" rx="10"/>
          <rect class="ink" pathLength="1" x="3" y="3" width="634" height="294" rx="10"/>
        </svg>
        ${artNotiBell()}
        <div class="hn-lbl">thông báo hệ thống</div>
        <div class="hn-msg"><span id="hnTyped"></span><i class="hn-caret" id="hnCaret"></i></div>
        <button type="button" class="au-txt pri" id="hnOk" style="position:relative;z-index:1;font-size:.95rem;margin-top:4px">đã hiểu</button>
        ${dur > 0 ? `<div class="hn-bar" style="animation:hnCount ${dur}s linear forwards"></div>` : ''}
      </div>`;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.querySelector('.hn-card').classList.add('go'));

    const typedEl = ov.querySelector('#hnTyped');
    const caretEl = ov.querySelector('#hnCaret');
    let i = 0;
    const stepMs = Math.max(22, Math.min(48, Math.round(1800 / Math.max(12, fullText.length))));
    const typeTimer = setInterval(() => {
      if (!ov.isConnected) { clearInterval(typeTimer); return; }
      i++;
      typedEl.textContent = fullText.slice(0, i);
      if (i >= fullText.length) {
        clearInterval(typeTimer);
        setTimeout(() => { if (caretEl && caretEl.isConnected) caretEl.style.opacity = '0'; }, 900);
      }
    }, stepMs);

    let t = 0;
    const close = () => {
      clearTimeout(t);
      clearInterval(typeTimer);
      ov.remove();
      if (typeof opts.onClose === 'function') opts.onClose();
    };
    ov.querySelector('#hnOk').onclick = close;
    if (dur > 0) t = setTimeout(close, dur * 1000);
  }

  function checkDueNotifications(eventType, subjId) {
    if (!cachedNotis.length) return;
    const seen = getSeenMap();
    const now = Date.now();
    for (const n of cachedNotis) {
      if (!n.active) continue;
      const limit = (n.max_shows === 0) ? Infinity : (Number(n.max_shows) || 1);
      const count = Number(seen[n.id]) || 0;
      if (count >= limit) continue;
      if (n.trigger_type === 'instant' && count < 1) { showNotification(n); return; }
      if (n.trigger_type === 'schedule' && n.scheduled_at && Date.parse(n.scheduled_at) <= now && count < 1) { showNotification(n); return; }
      if (eventType === 'open' && n.trigger_type === 'on_open') { showNotification(n); return; }
      if (eventType === 'subject' && n.trigger_type === 'on_subject' && (!n.trigger_subject || n.trigger_subject === subjId)) { showNotification(n); return; }
    }
  }

  async function fetchNotifications(eventType, subjId) {
    if (!sb) return;
    const { data, error } = await sb.from('notifications').select('*').eq('active', true).order('created_at', { ascending: false }).limit(50);
    if (error) return;
    cachedNotis = data || [];
    checkDueNotifications(eventType, subjId);
  }

  function watchSubjectEnter() {
    const checkViewing = () => {
      const viewing = document.body.classList.contains('viewing');
      if (!viewing) { lastViewedSubj = ''; return; }
      const fr = document.querySelector('#viewer iframe');
      const src = (fr && fr.getAttribute('src')) || '';
      let subj = '';
      if (src.includes('ban-dan')) subj = 'ban-dan';
      else if (src.includes('toan-roi-rac')) subj = 'toan-roi-rac';
      else if (src.includes('tin-hieu')) subj = 'tin-hieu';
      else if (src.includes('xstk')) subj = 'xac-suat-thong-ke';
      else if (src.includes('triet')) subj = 'triet-hoc';
      else if (src.includes('ltnc')) subj = 'lap-trinh-nang-cao';
      if (subj && subj !== lastViewedSubj) {
        lastViewedSubj = subj;
        checkDueNotifications('subject', subj);
      }
    };
    const mo = new MutationObserver(checkViewing);
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'], subtree: true });
  }

  /* ---------- Dialog tài khoản & Bảng điều khiển ---------- */
  function buildDialog() {
    if (dlgEl) return dlgEl;
    dlgEl = document.createElement('dialog');
    dlgEl.id = 'authDlg';
    document.body.appendChild(dlgEl);
    return dlgEl;
  }

  function buildAdminDialog() {
    if (adminDlgEl) return adminDlgEl;
    adminDlgEl = document.createElement('dialog');
    adminDlgEl.id = 'adminDlg';
    adminDlgEl.addEventListener('cancel', e => e.preventDefault());
    document.body.appendChild(adminDlgEl);
    return adminDlgEl;
  }

  async function openControlPanel() {
    if (!curUser) return;
    await loadProfile();
    const myRole = (curProfile && !curProfile.is_banned && curProfile.role) || 'user';
    if (!isStaffRole(myRole)) return;
    const canUsers = isAdminRole(myRole);
    const dlg = buildAdminDialog();
    let tab = canUsers ? 'users' : 'noti';

    const paint = async () => {
      dlg.innerHTML = `
        <div class="au-h">
          <h2>${rankBadgeSvg(myRole, 26)}bảng điều khiển</h2>
          <button type="button" class="au-x" id="admClose" aria-label="Đóng">×</button>
        </div>
        <div class="au-tabs">
          ${canUsers ? `<button type="button" class="au-txt ${tab === 'users' ? 'on' : ''}" data-tab="users">tài khoản</button>` : ''}
          <button type="button" class="au-txt ${tab === 'noti' ? 'on' : ''}" data-tab="noti">thông báo</button>
        </div>
        <div class="ad-body" id="admBody"><div class="au-msg">Đang tải...</div></div>`;
      dlg.querySelector('#admClose').onclick = () => dlg.close();
      dlg.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; paint(); });
      if (!dlg.open) dlg.showModal();
      const body = dlg.querySelector('#admBody');
      if (tab === 'users' && canUsers) await renderUsersTab(body);
      else await renderNotiTab(body);
    };

    const renderUsersTab = async body => {
      body.innerHTML = `
        <div class="au-msg" id="admMsg">Đang tải danh sách tài khoản...</div>
        <div class="ad-stats">
          <div class="ad-stat"><small>tổng tài khoản</small><b id="admTot">0</b></div>
          <div class="ad-stat"><small>quản trị / điều hành</small><b id="admAdm">0</b></div>
          <div class="ad-stat"><small>đang khóa</small><b id="admBan">0</b></div>
          <div class="ad-stat"><small>có bản đồng bộ</small><b id="admSync">0</b></div>
        </div>
        <div class="ad-bar">
          <input class="ad-in" id="admSearch" placeholder="Tìm theo tên tài khoản hoặc email...">
          <button type="button" class="au-txt pri" id="admRefresh">tải lại</button>
        </div>
        <div class="ad-tbl-wrap">
          <table class="ad-tbl">
            <thead>
              <tr><th>Tài khoản</th><th>Huy hiệu / Chức vụ</th><th>Trạng thái</th><th>Đồng bộ</th><th>Thao tác</th></tr>
            </thead>
            <tbody id="admRows"></tbody>
          </table>
        </div>`;
      const msgEl = body.querySelector('#admMsg');
      const rowsEl = body.querySelector('#admRows');
      const searchEl = body.querySelector('#admSearch');
      const setMsg = (t, cls='') => { msgEl.className = 'au-msg ' + cls; msgEl.textContent = t; };
      let users = [], states = {};

      const renderTbl = () => {
        const q = searchEl.value.trim().toLowerCase();
        const list = users.filter(u => !q || (u.display_name||'').toLowerCase().includes(q) || (u.email||'').toLowerCase().includes(q));
        body.querySelector('#admTot').textContent = users.length;
        body.querySelector('#admAdm').textContent = users.filter(u => isStaffRole(u.role)).length;
        body.querySelector('#admBan').textContent = users.filter(u => u.is_banned).length;
        body.querySelector('#admSync').textContent = Object.keys(states).length;

        rowsEl.innerHTML = list.map(u => {
          const st = states[u.id];
          const rk = getRank(u.role);
          const syncStr = st ? new Date(st.updated_at).toLocaleString('vi-VN') : '—';
          const isMe = curUser && u.id === curUser.id;
          const lockedTarget = u.role === 'owner' && !isOwnerRole(myRole);
          const opts = ACTIVE_ROLE_OPTS.filter(r => r !== 'owner' || isOwnerRole(myRole))
            .map(r => `<option value="${r}" ${u.role === r ? 'selected' : ''}>${getRank(r).rank} · ${getRank(r).label}</option>`).join('');
          return `<tr>
            <td><div class="ad-user-cell">${artAvatar(u.role, 'sm')}<div><b>${escapeHtml(u.display_name || '—')}</b><div style="color:var(--mt-sub);font-size:.74rem">${escapeHtml(u.email)}</div></div></div></td>
            <td><div style="display:flex;align-items:center;gap:8px">${rankBadgeSvg(u.role, 32)}<span class="au-role-txt" style="color:${rk.color}">${escapeHtml(rk.label)}</span></div></td>
            <td><span class="au-role-txt" style="color:${u.is_banned?'var(--mt-error)':'var(--mt-sub)'}">${u.is_banned ? 'đã khóa' : 'hoạt động'}</span></td>
            <td style="color:var(--mt-sub);white-space:nowrap">${escapeHtml(syncStr)}</td>
            <td><div class="ad-acts">
              ${isMe ? '<span style="color:var(--mt-sub);font-size:.76rem">của bạn</span>' : (lockedTarget ? '<span style="color:var(--mt-sub);font-size:.76rem">bảo vệ</span>' : `
                <select class="ad-role-sel" data-role-id="${u.id}" data-prev="${u.role}">${opts}</select>
                <button type="button" class="au-txt ${u.is_banned?'pri':'bad'}" data-act="ban" data-id="${u.id}" data-val="${!u.is_banned}">${u.is_banned?'mở khóa':'khóa'}</button>
              `)}
              ${st ? `<button type="button" class="au-txt bad" data-act="reset" data-id="${u.id}">xóa tiến độ</button>` : ''}
            </div></td>
          </tr>`;
        }).join('') || '<tr><td colspan="5" style="color:var(--mt-sub);text-align:center;padding:20px">Không có tài khoản khớp.</td></tr>';

        rowsEl.querySelectorAll('select[data-role-id]').forEach(sel => {
          sel.onchange = async () => {
            const id = sel.dataset.roleId;
            const newRole = sel.value;
            const { error } = await sb.from('profiles').update({ role: newRole }).eq('id', id);
            if (error) { sel.value = sel.dataset.prev; return setMsg(error.message, 'err'); }
            setMsg(`Đã đổi sang ${getRank(newRole).rank} · ${getRank(newRole).label}.`, 'ok');
            await loadAll();
          };
        });
        rowsEl.querySelectorAll('button[data-act]').forEach(btn => {
          btn.onclick = async () => {
            const id = btn.dataset.id, act = btn.dataset.act;
            if (act === 'ban') {
              const { error } = await sb.from('profiles').update({ is_banned: btn.dataset.val === 'true' }).eq('id', id);
              if (error) return setMsg(error.message, 'err');
            } else if (act === 'reset') {
              if (!btn.dataset.sure) { btn.dataset.sure = '1'; btn.textContent = 'xác nhận?'; return; }
              const { error } = await sb.from('user_state').delete().eq('user_id', id);
              if (error) return setMsg(error.message, 'err');
            }
            setMsg('Đã cập nhật thành công.', 'ok');
            await loadAll();
          };
        });
      };

      const loadAll = async () => {
        const [{ data: ps, error: e1 }, { data: us, error: e2 }] = await Promise.all([
          sb.from('profiles').select('*').order('created_at', { ascending: false }),
          sb.from('user_state').select('user_id,updated_at')
        ]);
        if (e1 || e2) return setMsg((e1 || e2).message, 'err');
        users = ps || [];
        states = {};
        (us || []).forEach(r => { states[r.user_id] = r; });
        setMsg('');
        renderTbl();
      };
      searchEl.oninput = renderTbl;
      body.querySelector('#admRefresh').onclick = loadAll;
      await loadAll();
    };

    const renderNotiTab = async body => {
      body.innerHTML = `
        <form id="nfForm" style="display:flex;flex-direction:column;gap:12px;padding-bottom:14px;border-bottom:1px solid var(--g)">
          <label class="au-f">Nội dung thông báo
            <textarea id="nfMsg" rows="3" required maxlength="500" placeholder="Nhập tin nhắn muốn hiển thị to giữa màn hình..."></textarea>
          </label>
          <div class="ad-grid2">
            <label class="au-f">Thời gian tồn tại (giây, 0 = giữ tới khi bấm Đã hiểu)
              <input id="nfDur" type="number" min="0" max="600" value="15">
            </label>
            <label class="au-f">Điều kiện kích hoạt
              <select id="nfType">
                <option value="instant">Tức thì</option>
                <option value="schedule">Lên lịch</option>
                <option value="on_open">Khi vào trang</option>
                <option value="on_subject">Khi vào môn học</option>
              </select>
            </label>
          </div>
          <div id="nfExtra"></div>
          <div class="au-msg" id="nfStatus"></div>
          <div style="display:flex;justify-content:flex-end;gap:16px">
            <button type="button" class="au-txt" id="nfCancelEdit" hidden>hủy sửa</button>
            <button type="button" class="au-txt" id="nfPreview">xem thử</button>
            <button type="submit" class="au-txt pri" id="nfSubmit">phát thông báo</button>
          </div>
        </form>
        <div style="display:flex;align-items:center;justify-content:space-between">
          <span style="color:var(--mt-sub);font-size:.78rem">thông báo đang hoạt động</span>
          <button type="button" class="au-txt" id="nfReload">tải lại</button>
        </div>
        <div id="nfList"><div class="au-msg">Đang tải...</div></div>`;

      const typeSel = body.querySelector('#nfType');
      const extra = body.querySelector('#nfExtra');
      const status = body.querySelector('#nfStatus');
      const listEl = body.querySelector('#nfList');
      const submitBtn = body.querySelector('#nfSubmit');
      const cancelEditBtn = body.querySelector('#nfCancelEdit');
      let editingId = null;

      const toLocalInput = iso => {
        if (!iso) return '';
        const d = new Date(iso);
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
      };
      const paintExtra = () => {
        if (typeSel.value === 'schedule') {
          extra.innerHTML = `<label class="au-f">Thời điểm hiện<input id="nfAt" type="datetime-local" required></label>`;
        } else if (typeSel.value === 'on_subject') {
          extra.innerHTML = `<div class="ad-grid2">
            <label class="au-f">Chọn môn học<select id="nfSubj">${SUBJECTS.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select></label>
            <label class="au-f">Số lần nhận (0 = không giới hạn)<input id="nfMax" type="number" min="0" max="999" value="1"></label>
          </div>`;
        } else if (typeSel.value === 'on_open') {
          extra.innerHTML = `<label class="au-f">Số lần nhận khi vào trang (0 = không giới hạn)<input id="nfMax" type="number" min="0" max="999" value="1"></label>`;
        } else extra.innerHTML = '';
      };
      const resetEdit = () => {
        editingId = null;
        submitBtn.textContent = 'phát thông báo';
        cancelEditBtn.hidden = true;
        body.querySelector('#nfMsg').value = '';
        body.querySelector('#nfDur').value = '15';
        typeSel.value = 'instant';
        paintExtra();
      };
      cancelEditBtn.onclick = () => { resetEdit(); status.className = 'au-msg'; status.textContent = ''; };
      typeSel.onchange = paintExtra;
      paintExtra();

      const loadList = async () => {
        const { data, error } = await sb.from('notifications').select('*').eq('active', true).order('created_at', { ascending: false });
        if (error) { listEl.innerHTML = `<div class="au-msg err">${escapeHtml(error.message)}</div>`; return; }
        if (!data || !data.length) { listEl.innerHTML = `<div class="au-msg">Chưa có thông báo nào.</div>`; return; }
        const labelMap = { instant: 'tức thì', schedule: 'lên lịch', on_open: 'khi vào trang', on_subject: 'khi vào môn' };
        listEl.innerHTML = data.map(n => `
          <div class="ad-noti-item">
            <div style="min-width:0;flex:1">
              <div style="color:var(--mt-text);white-space:pre-wrap">${escapeHtml(n.message)}</div>
              <div style="color:var(--mt-sub);font-size:.74rem;margin-top:4px">
                ${labelMap[n.trigger_type] || n.trigger_type}
                ${n.trigger_subject ? ' · ' + escapeHtml(n.trigger_subject) : ''}
                ${n.scheduled_at ? ' · ' + new Date(n.scheduled_at).toLocaleString('vi-VN') : ''}
                · ${n.duration_sec > 0 ? n.duration_sec + 's' : 'giữ tới khi đóng'}
                ${(n.trigger_type === 'on_open' || n.trigger_type === 'on_subject') ? ' · tối đa ' + (n.max_shows === 0 ? '∞' : (n.max_shows || 1)) + ' lần' : ''}
              </div>
            </div>
            <div style="display:flex;gap:14px;flex:none">
              <button type="button" class="au-txt" data-edit="${n.id}">sửa</button>
              <button type="button" class="au-txt bad" data-del="${n.id}">hủy</button>
            </div>
          </div>`).join('');
        listEl.querySelectorAll('[data-edit]').forEach(b => {
          b.onclick = () => {
            const n = data.find(x => x.id === b.dataset.edit);
            if (!n) return;
            editingId = n.id;
            body.querySelector('#nfMsg').value = n.message || '';
            body.querySelector('#nfDur').value = String(n.duration_sec ?? 15);
            typeSel.value = n.trigger_type || 'instant';
            paintExtra();
            if (n.trigger_type === 'on_subject' && body.querySelector('#nfSubj')) body.querySelector('#nfSubj').value = n.trigger_subject || SUBJECTS[0].id;
            if (n.trigger_type === 'schedule' && body.querySelector('#nfAt')) body.querySelector('#nfAt').value = toLocalInput(n.scheduled_at);
            if (body.querySelector('#nfMax')) body.querySelector('#nfMax').value = String(n.max_shows ?? 1);
            submitBtn.textContent = 'lưu sửa';
            cancelEditBtn.hidden = false;
            status.className = 'au-msg'; status.textContent = 'Đang sửa thông báo — chỉnh xong bấm lưu sửa.';
            body.scrollTop = 0;
            body.querySelector('#nfMsg').focus();
          };
        });
        listEl.querySelectorAll('[data-del]').forEach(b => {
          b.onclick = async () => {
            const { error: de } = await sb.from('notifications').delete().eq('id', b.dataset.del);
            if (de) { status.className = 'au-msg err'; status.textContent = de.message; return; }
            if (editingId === b.dataset.del) resetEdit();
            await loadList();
          };
        });
      };

      body.querySelector('#nfPreview').onclick = () => {
        const m = body.querySelector('#nfMsg').value.trim() || 'Đây là thông báo xem thử.';
        const d = Math.max(0, Number(body.querySelector('#nfDur').value) || 0);
        if (dlg.open) dlg.close();
        showNotification(
          { id: 'preview-' + Date.now(), message: m, duration_sec: d },
          { isPreview: true, onClose: () => { if (!dlg.open) dlg.showModal(); } }
        );
      };

      body.querySelector('#nfForm').onsubmit = async ev => {
        ev.preventDefault();
        status.className = 'au-msg'; status.textContent = 'Đang gửi...';
        const maxEl = body.querySelector('#nfMax');
        const payload = {
          message: body.querySelector('#nfMsg').value.trim(),
          duration_sec: Math.max(0, Number(body.querySelector('#nfDur').value) || 0),
          trigger_type: typeSel.value,
          trigger_subject: typeSel.value === 'on_subject' ? body.querySelector('#nfSubj').value : '',
          scheduled_at: typeSel.value === 'schedule' ? new Date(body.querySelector('#nfAt').value).toISOString() : null,
          max_shows: maxEl ? Math.max(0, Number(maxEl.value) || 0) : 1,
          active: true,
          created_by: curUser ? curUser.id : null
        };
        const { error } = editingId
          ? await sb.from('notifications').update(payload).eq('id', editingId)
          : await sb.from('notifications').insert(payload);
        if (error) { status.className = 'au-msg err'; status.textContent = error.message; return; }
        const wasEdit = !!editingId;
        resetEdit();
        status.className = 'au-msg ok'; status.textContent = wasEdit ? 'Đã lưu thay đổi thông báo!' : 'Đã phát thông báo thành công!';
        await loadList();
        await fetchNotifications('open', '');
      };

      body.querySelector('#nfReload').onclick = loadList;
      await loadList();
    };

    await paint();
  }

  async function openAuthModal(defaultTab) {
    const dlg = buildDialog();
    if (!configured) {
      dlg.innerHTML = `
        <div class="au-h"><h2>đồng bộ tài khoản</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
        <div class="au-b">
          <div class="au-note">Chưa điền khóa Supabase trong <code>supabase-config.js</code>.</div>
          <div class="au-acts"><button type="button" class="au-txt pri" data-close>đóng</button></div>
        </div>`;
      dlg.querySelectorAll('.au-x,[data-close]').forEach(b => b.onclick = () => dlg.close());
      dlg.showModal();
      return;
    }

    if (curUser) {
      await loadProfile();
      renderBtn();
      const meta = getMeta();
      const role = (curProfile && curProfile.role) || 'user';
      const rk = getRank(role);
      const banned = !!(curProfile && curProfile.is_banned);
      const syncTxt = meta.updatedAt ? new Date(meta.updatedAt).toLocaleString('vi-VN') : 'chưa có';
      dlg.innerHTML = `
        <div class="au-h"><h2>tài khoản</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
        <div class="au-b">
          <div class="au-profile">
            ${artAvatar(role)}
            <div class="au-meta">
              <div class="au-name">${escapeHtml(bestName())}</div>
              <div class="au-rk-line">
                ${rankBadgeSvg(role, 42)}
                <span class="au-role-txt" style="color:${rk.color}">rank ${escapeHtml(rk.rank)} · ${escapeHtml(rk.label)}</span>
                ${banned ? '<span class="au-role-txt" style="color:var(--mt-error)">· đã khóa</span>' : ''}
              </div>
              <div class="au-sync"><i class="au-dot ${meta.updatedAt ? 'on' : ''}"></i><span>đồng bộ: ${escapeHtml(syncTxt)}</span></div>
            </div>
          </div>
          <div class="au-msg ${lastProfErr ? 'err' : ''}" id="auMsg">${escapeHtml(lastProfErr)}</div>
          <div class="au-acts" style="justify-content:space-between">
            <div style="display:flex;gap:14px;flex-wrap:wrap">
              <button type="button" class="au-txt" id="auRankFx">xem hiệu ứng rank</button>
              <button type="button" class="au-txt" id="auExpJson">xuất json</button>
              <button type="button" class="au-txt" id="auImpJson">nhập json</button>
              <input type="file" id="auImpFile" accept=".json,application/json" hidden>
            </div>
            <div style="display:flex;gap:16px;flex-wrap:wrap">
              <button type="button" class="au-txt" id="auPull">tải về</button>
              <button type="button" class="au-txt pri" id="auPush">đẩy lên</button>
              <button type="button" class="au-txt bad" id="auOut">đăng xuất</button>
            </div>
          </div>
        </div>`;
      dlg.querySelector('.au-x').onclick = () => dlg.close();
      dlg.querySelector('#auRankFx').onclick = () => {
        dlg.close();
        showRankUp(role === 'guest' ? 'guest' : 'user', role, { onClose: () => dlg.showModal() });
      };
      const msg = dlg.querySelector('#auMsg');
      dlg.querySelector('#auExpJson').onclick = () => {
        exportJsonBackup();
        msg.className = 'au-msg ok'; msg.textContent = 'Đã tải file sao lưu JSON của cả 6 môn.';
      };
      const impFile = dlg.querySelector('#auImpFile');
      dlg.querySelector('#auImpJson').onclick = () => { impFile.value = ''; impFile.click(); };
      impFile.onchange = async e => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        try {
          const n = await importJsonBackup(f);
          msg.className = 'au-msg ok'; msg.textContent = `Đã gộp thông minh ${n} mục từ file JSON.`;
        } catch (err) {
          msg.className = 'au-msg err'; msg.textContent = err.message || 'Lỗi đọc file JSON.';
        }
      };
      dlg.querySelector('#auPull').onclick = async () => {
        msg.className = 'au-msg'; msg.textContent = 'Đang tải dữ liệu từ cloud...';
        const r = await pullState(true);
        if (r.ok && r.applied) { msg.className = 'au-msg ok'; msg.textContent = 'Đã tải xong — đang làm mới trang...'; setTimeout(() => location.reload(), 500); }
        else if (r.ok) { msg.className = 'au-msg ok'; msg.textContent = 'Dữ liệu đã đồng bộ.'; }
        else { msg.className = 'au-msg err'; msg.textContent = r.error ? r.error.message : 'Lỗi tải dữ liệu.'; }
      };
      dlg.querySelector('#auPush').onclick = async () => {
        msg.className = 'au-msg'; msg.textContent = 'Đang đẩy dữ liệu lên cloud...';
        const r = await pushState();
        msg.className = r.ok ? 'au-msg ok' : 'au-msg err';
        msg.textContent = r.ok ? 'Đã lưu lên cloud thành công.' : (r.error ? r.error.message : 'Không thể lưu.');
      };
      dlg.querySelector('#auOut').onclick = async () => {
        await sb.auth.signOut();
        curUser = null; curProfile = null;
        renderBtn(); dlg.close();
      };
      dlg.showModal();
      const sk = dlg.querySelector('.au-sketch');
      if (sk) { setTimeout(() => sk.classList.add('play'), 40); setTimeout(() => sk.classList.remove('play'), 1200); }
      return;
    }

    let mode = defaultTab === 'signup' ? 'signup' : 'login';
    const paint = () => {
      dlg.innerHTML = `
        <div class="au-h"><h2>đồng bộ tài khoản</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
        <div class="au-tabs">
          <button type="button" class="au-txt ${mode === 'login' ? 'on' : ''}" data-m="login">đăng nhập</button>
          <button type="button" class="au-txt ${mode === 'signup' ? 'on' : ''}" data-m="signup">đăng ký</button>
        </div>
        <form class="au-b" id="auForm">
          <label class="au-f">Tên đăng nhập<input id="auUser" required minlength="3" maxlength="32" autocomplete="username" placeholder="${mode === 'login' ? 'Nhập tên đăng nhập của bạn' : 'vd. minh01 (không dấu, không cách)'}"></label>
          ${mode === 'signup' ? '<label class="au-f">Email<input id="auEmail" type="email" required autocomplete="email" placeholder="ban@example.com"></label>' : ''}
          <label class="au-f">Mật khẩu<input id="auPass" type="password" required minlength="6" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" placeholder="Ít nhất 6 ký tự"></label>
          <div class="au-msg" id="auMsg"></div>
          <div class="au-acts">
            <button type="button" class="au-txt" data-close>đóng</button>
            <button type="submit" class="au-txt pri">${mode === 'login' ? 'đăng nhập' : 'tạo tài khoản'}</button>
          </div>
        </form>`;
      dlg.querySelectorAll('.au-x,[data-close]').forEach(b => b.onclick = () => dlg.close());
      dlg.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; paint(); });
      dlg.querySelector('#auForm').onsubmit = async ev => {
        ev.preventDefault();
        const rawName = dlg.querySelector('#auUser').value.trim();
        const password = dlg.querySelector('#auPass').value;
        const msg = dlg.querySelector('#auMsg');
        msg.className = 'au-msg'; msg.textContent = 'Đang xử lý...';
        if (mode === 'signup') {
          const email = dlg.querySelector('#auEmail').value.trim().toLowerCase();
          if (rawName.length < 3 || /\s/.test(rawName)) {
            msg.className = 'au-msg err';
            msg.textContent = 'Tên đăng nhập tối thiểu 3 ký tự và không chứa khoảng trắng.';
            return;
          }
          const { data, error } = await sb.auth.signUp({ email, password, options: { data: { display_name: rawName } } });
          if (error) { msg.className = 'au-msg err'; msg.textContent = error.message; return; }
          if (data.session) {
            curUser = data.user; await loadProfile(); await pushState(); renderBtn();
            msg.className = 'au-msg ok'; msg.textContent = 'Đăng ký thành công! Đã lưu tiến độ hiện tại lên cloud.';
            setTimeout(() => { dlg.close(); showRankUp('guest', 'user'); }, 500);
          } else {
            msg.className = 'au-msg ok'; msg.textContent = 'Đã tạo tài khoản — hãy mở email xác nhận rồi đăng nhập bằng tên.';
          }
        } else {
          const email = await resolveLoginEmail(rawName);
          if (!email) { msg.className = 'au-msg err'; msg.textContent = 'Không tìm thấy tên đăng nhập này.'; return; }
          const { data, error } = await sb.auth.signInWithPassword({ email, password });
          if (error) { msg.className = 'au-msg err'; msg.textContent = error.message; return; }
          curUser = data.user; await loadProfile();
          const pr = await pullState(false);
          if (pr.empty) await pushState();
          renderBtn();
          if (pr.applied) { msg.className = 'au-msg ok'; msg.textContent = 'Đã đồng bộ dữ liệu — đang tải lại...'; setTimeout(() => location.reload(), 450); }
          else { msg.className = 'au-msg ok'; msg.textContent = 'Đăng nhập thành công!'; setTimeout(() => dlg.close(), 400); }
        }
      };
    };
    paint();
    dlg.showModal();
  }

  function mountButtons() {
    if (!document.getElementById('themeToggle')) return;
    if (!document.getElementById('hubPanelBtn')) {
      panelBtnEl = document.createElement('button');
      panelBtnEl.id = 'hubPanelBtn';
      panelBtnEl.type = 'button';
      panelBtnEl.hidden = true;
      panelBtnEl.setAttribute('aria-label', 'Bảng điều khiển');
      panelBtnEl.title = 'Bảng điều khiển';
      // Icon thiết kế riêng cho Bảng điều khiển (khiên + lưới mô-đun đa tab)
      panelBtnEl.innerHTML = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2.5L20 6v6c0 5-3.4 8.3-8 9.8C7.4 20.3 4 17 4 12V6l8-3.5Z"/>
        <rect x="8.2" y="8.2" width="3" height="3" rx=".7" fill="currentColor" stroke="none"/>
        <rect x="12.8" y="8.2" width="3" height="3" rx=".7" fill="currentColor" stroke="none"/>
        <rect x="8.2" y="12.8" width="3" height="3" rx=".7" fill="currentColor" stroke="none"/>
        <path d="M14.3 12.8v3M12.8 14.3h3"/>
      </svg>`;
      panelBtnEl.onclick = openControlPanel;
      document.body.appendChild(panelBtnEl);
    }
    if (!document.getElementById('accountBtn')) {
      btnEl = document.createElement('button');
      btnEl.id = 'accountBtn';
      btnEl.type = 'button';
      btnEl.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"/></svg><span>đăng nhập</span>`;
      btnEl.onclick = () => openAuthModal('login');
      document.body.appendChild(btnEl);
    }
    renderBtn();
  }

  async function init() {
    injectStyle();
    mountButtons();
    if (!sb) return;
    const { data: { session } } = await sb.auth.getSession();
    if (session && session.user) {
      curUser = session.user;
      await loadProfile();
      await pullState(false);
      renderBtn();
    }
    sb.auth.onAuthStateChange(async (_evt, session2) => {
      curUser = session2 && session2.user ? session2.user : null;
      if (curUser) await loadProfile(); else curProfile = null;
      renderBtn();
    });
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && curUser) {
        checkDirtyAndPush(0);
      } else if (document.visibilityState === 'visible' && curUser) {
        pullState(false); loadProfile();
      }
      if (document.visibilityState === 'visible') fetchNotifications('', '');
    });
    window.addEventListener('pagehide', () => {
      if (curUser) checkDirtyAndPush(0);
    });
    window.addEventListener('storage', ev => {
      if (!ev.key || SYNC_SKIP.test(ev.key)) return;
      schedulePush();
    });
    // Theo dõi thay đổi từ iframe môn học (khắc phục iOS Safari/Chrome không bắn storage trong cùng tab)
    setInterval(() => {
      if (curUser && document.visibilityState === 'visible') checkDirtyAndPush(1000);
    }, 5000);
    const vSyncMenu = document.getElementById('vSyncMenu');
    if (vSyncMenu) {
      vSyncMenu.addEventListener('click', () => {
        const hm = document.getElementById('hmenu');
        if (hm) hm.classList.remove('on');
        openAuthModal('login');
      });
    }
    watchSubjectEnter();
    await fetchNotifications('open', '');
    clearInterval(notiTimer);
    notiTimer = setInterval(() => fetchNotifications('', ''), NOTI_POLL_MS);
  }

  window.HubAuth = {
    configured,
    client: sb,
    getUser: () => curUser,
    getProfile: () => curProfile,
    getRank,
    rankBadgeSvg,
    showRankUp,
    openAuthModal,
    openControlPanel,
    showNotification,
    pushState,
    pullState,
    notifyDirty: () => checkDirtyAndPush(800),
    mergeSnapshots,
    signOut: async () => { if (sb) await sb.auth.signOut(); curUser = null; curProfile = null; renderBtn(); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
