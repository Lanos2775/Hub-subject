/* ==========================================================================
   sync.js — Đồng bộ tiến độ học tập giữa Điện thoại ↔ Laptop cho NaN Hub
   - Gom & gộp thông minh (không ghi đè mất bài làm đúng) toàn bộ localStorage
     của cả 6 môn (XSTK, Triết học, Pháp luật, Bán dẫn, Toán rời rạc, Tín hiệu)
     cùng theme Hub.
   - 2 chế độ hoạt động 100% tĩnh trên GitHub Pages:
     1) Auto-sync qua GitHub Gist riêng tư (nhập token 1 lần + mã ghép nối cho ĐT).
     2) Xuất / Nhập file JSON ngoại tuyến (không cần tài khoản).
   ========================================================================== */
(() => {
  'use strict';

  const CFG_KEY = 'hub-sync-cfg-v1';
  const META_KEY = 'hub-sync-meta-v1';
  const GIST_FILE = 'nan-hub-sync.json';
  const GIST_DESC = 'NaN Hub-subject — Đồng bộ tiến độ học tập (Phone ↔ Laptop)';
  const SKIP_KEYS = new Set([CFG_KEY, META_KEY, 'hub-intro', 'hub-updated']);

  const $ = s => document.querySelector(s);

  function loadJSON(k, fb) {
    try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; }
    catch { return fb; }
  }
  function saveJSON(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  }

  let cfg = Object.assign({ token: '', gistId: '', auto: true }, loadJSON(CFG_KEY, {}));
  let meta = Object.assign({ updatedAt: 0, lastSyncAt: 0, lastHash: '' }, loadJSON(META_KEY, {}));
  let busy = false;
  let pushTimer = 0;
  let lastPullAt = 0;

  /* ---- 1. Thu thập & thống kê dữ liệu localStorage toàn Hub ---- */
  function collectLocal() {
    const data = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || SKIP_KEYS.has(k)) continue;
        const v = localStorage.getItem(k);
        if (v !== null) data[k] = v;
      }
    } catch {}
    return data;
  }

  function hashMap(obj) {
    const keys = Object.keys(obj).sort();
    let h = 2166136261;
    for (const k of keys) {
      const s = k + '=' + obj[k] + '\n';
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
    }
    return (h >>> 0).toString(36) + ':' + keys.length;
  }

  function parseMaybe(s) {
    if (typeof s !== 'string') return null;
    try { return JSON.parse(s); } catch { return null; }
  }

  function summarizeData(data) {
    const parts = [];
    const xstk = parseMaybe(data['xstk.v2']);
    if (xstk && xstk.done) {
      const n = Object.keys(xstk.done).filter(k => xstk.done[k]).length;
      if (n) parts.push(`XSTK: ${n} câu`);
    }
    const triet = parseMaybe(data['triet-lanos-quiz-ans-v1']);
    if (triet && typeof triet === 'object') {
      const n = Object.keys(triet).length;
      if (n) parts.push(`Triết: ${n} câu`);
    }
    const pldc = parseMaybe(data['pldc-lanos-quiz-ans-v1']);
    if (pldc && typeof pldc === 'object') {
      const n = Object.keys(pldc).length;
      if (n) parts.push(`Pháp luật: ${n} câu`);
    }
    const bd = parseMaybe(data['ban-dan.quiz-m.v1']);
    if (bd && typeof bd === 'object') {
      const n = Object.keys(bd).length;
      if (n) parts.push(`Bán dẫn: ${n} câu`);
    }
    const trr = parseMaybe(data['trr.quiz-m.v2']);
    if (trr && typeof trr === 'object') {
      const n = Object.keys(trr).length;
      if (n) parts.push(`Toán RR: ${n} câu`);
    }
    const th = parseMaybe(data['nhch5']);
    if (th && typeof th === 'object') {
      const n = Object.keys(th).length;
      if (n) parts.push(`Tín hiệu: ${n} câu`);
    }
    const hl = parseMaybe(data['xstk.hl.v1']);
    if (hl && typeof hl === 'object' && Object.keys(hl).length) {
      parts.push(`Highlight: ${Object.keys(hl).length} mục`);
    }
    return parts.length ? parts.join(' · ') : `Chưa có tiến độ làm bài (${Object.keys(data).length} khóa cài đặt)`;
  }

  /* ---- 2. Gộp thông minh (Smart Merge — không mất câu đã làm đúng) ---- */
  function mergeQuizAnsMap(a, b, remoteNewer) {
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

  function mergeArraySet(a, b) {
    const set = new Set(Array.isArray(a) ? a : []);
    if (Array.isArray(b)) b.forEach(x => set.add(x));
    return [...set];
  }

  function mergeXstkV2(loc, rem, remoteNewer) {
    const base = Object.assign({}, remoteNewer ? loc : rem, remoteNewer ? rem : loc);
    base.level = Math.max(Number(loc?.level || 0), Number(rem?.level || 0));
    base.done = Object.assign({}, loc?.done || {}, rem?.done || {});
    for (const [k, v] of Object.entries(loc?.done || {})) {
      if (v && !base.done[k]) base.done[k] = v;
    }
    base.ans = mergeQuizAnsMap(loc?.ans || {}, rem?.ans || {}, remoteNewer);
    return base;
  }

  function mergeDeepObj(a, b, remoteNewer) {
    if (!a || typeof a !== 'object' || Array.isArray(a)) return remoteNewer ? b : a;
    if (!b || typeof b !== 'object' || Array.isArray(b)) return a;
    const out = Object.assign({}, a);
    for (const [k, v] of Object.entries(b)) {
      if (!(k in out)) out[k] = v;
      else if (v && typeof v === 'object' && !Array.isArray(v) && out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])) {
        out[k] = mergeDeepObj(out[k], v, remoteNewer);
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

  function mergeKeyValue(k, locRaw, remRaw, remoteNewer) {
    if (locRaw === undefined) return remRaw;
    if (remRaw === undefined) return locRaw;
    if (locRaw === remRaw) return locRaw;

    if (k.startsWith('hub_vid_t:')) {
      const ln = parseFloat(locRaw), rn = parseFloat(remRaw);
      if (!Number.isNaN(ln) && !Number.isNaN(rn)) return String(Math.max(ln, rn));
      return remoteNewer ? remRaw : locRaw;
    }

    const loc = parseMaybe(locRaw);
    const rem = parseMaybe(remRaw);
    if (loc === null || rem === null) return remoteNewer ? remRaw : locRaw;

    if (k === 'xstk.v2') {
      return JSON.stringify(mergeXstkV2(loc, rem, remoteNewer));
    }
    if (k === 'triet-lanos-quiz-ans-v1' || k === 'pldc-lanos-quiz-ans-v1' || k === 'ban-dan.quiz-m.v1' || k === 'trr.quiz-m.v2' || k === 'nhch5') {
      return JSON.stringify(mergeQuizAnsMap(loc, rem, remoteNewer));
    }
    if (k === 'triet-lanos-quiz-star-v1' || k === 'pldc-lanos-quiz-star-v1' || k === 'triet-lanos-done-v1' || k === 'hub-mon-hoc-removed') {
      return JSON.stringify(mergeArraySet(loc, rem));
    }
    if (k === 'xstk.hl.v1') {
      return JSON.stringify(mergeDeepObj(loc, rem, remoteNewer));
    }
    if (k === 'xstk.scratch.notes' || k === 'triet-lanos-quiz-exams-v1') {
      const arr = mergeDeepObj({ a: Array.isArray(loc) ? loc : [] }, { a: Array.isArray(rem) ? rem : [] }, remoteNewer).a;
      return JSON.stringify(k === 'triet-lanos-quiz-exams-v1' ? arr.slice(0, 15) : arr);
    }
    return remoteNewer ? remRaw : locRaw;
  }

  function mergeStores(localData, remoteData, localTs, remoteTs) {
    const remoteNewer = (remoteTs || 0) >= (localTs || 0);
    const allKeys = new Set([...Object.keys(localData), ...Object.keys(remoteData)]);
    const merged = {};
    let changedLocal = 0;
    for (const k of allKeys) {
      if (SKIP_KEYS.has(k)) continue;
      const val = mergeKeyValue(k, localData[k], remoteData[k], remoteNewer);
      if (val !== undefined) {
        merged[k] = val;
        if (localData[k] !== val) changedLocal++;
      }
    }
    return { merged, changedLocal };
  }

  function applyStore(data, replaceAll) {
    let changed = 0;
    try {
      if (replaceAll) {
        const toDel = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && !SKIP_KEYS.has(k) && !(k in data)) toDel.push(k);
        }
        toDel.forEach(k => { localStorage.removeItem(k); changed++; });
      }
      for (const [k, v] of Object.entries(data)) {
        if (SKIP_KEYS.has(k)) continue;
        if (localStorage.getItem(k) !== v) {
          localStorage.setItem(k, v);
          changed++;
        }
      }
    } catch {}

    // Đồng bộ lại theme tức thì nếu hub-subject-theme thay đổi
    const th = data['hub-subject-theme'];
    if (th) {
      const root = document.documentElement;
      const isGh = th === 'github-dark';
      if (isGh) root.dataset.theme = 'github-dark';
      else root.removeAttribute('data-theme');
      const f = document.getElementById('frame');
      if (f && f.contentWindow) {
        try { f.contentWindow.postMessage({ type: 'hub-theme', theme: isGh ? 'github-dark' : 'serika-dark' }, '*'); } catch {}
      }
    }
    // Nếu đang mở iframe môn học và dữ liệu đổi, nạp lại iframe để thấy ngay tiến độ mới
    if (changed > 0 && document.body.classList.contains('viewing')) {
      const f = document.getElementById('frame');
      if (f && f.contentWindow) {
        try { f.contentWindow.location.reload(); } catch {}
      }
    }
    return changed;
  }

  /* ---- 3. GitHub Gist API (chỉ dùng scope gist) ---- */
  function ghHeaders(token) {
    return {
      'Authorization': 'Bearer ' + token.trim(),
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json'
    };
  }

  async function ghFindOrCreateGist(token, gistId) {
    if (gistId) {
      const r = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        headers: ghHeaders(token), cache: 'no-store'
      });
      if (r.ok) return await r.json();
      if (r.status === 401 || r.status === 403) throw new Error('Token GitHub không hợp lệ hoặc thiếu quyền gist.');
    }
    // Tìm gist cũ có sẵn file nan-hub-sync.json
    const listR = await fetch('https://api.github.com/gists?per_page=50', {
      headers: ghHeaders(token), cache: 'no-store'
    });
    if (listR.status === 401 || listR.status === 403) throw new Error('Token GitHub không hợp lệ hoặc thiếu quyền gist.');
    if (!listR.ok) throw new Error(`Lỗi GitHub API (${listR.status})`);
    const list = await listR.json();
    const found = Array.isArray(list) && list.find(g => g.files && g.files[GIST_FILE]);
    if (found) {
      const detailR = await fetch(`https://api.github.com/gists/${found.id}`, {
        headers: ghHeaders(token), cache: 'no-store'
      });
      if (detailR.ok) return await detailR.json();
    }
    // Chưa có -> tạo private gist mới
    const initPayload = { version: 1, updatedAt: Date.now(), keys: collectLocal() };
    const createR = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: ghHeaders(token),
      body: JSON.stringify({
        description: GIST_DESC,
        public: false,
        files: { [GIST_FILE]: { content: JSON.stringify(initPayload) } }
      })
    });
    if (!createR.ok) throw new Error(`Không tạo được Gist (${createR.status}). Kiểm tra quyền gist của token.`);
    return await createR.json();
  }

  async function ghPushPayload(token, gistId, payload) {
    const r = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
      method: 'PATCH',
      headers: ghHeaders(token),
      body: JSON.stringify({
        description: GIST_DESC,
        files: { [GIST_FILE]: { content: JSON.stringify(payload) } }
      })
    });
    if (!r.ok) throw new Error(`Lỗi đẩy dữ liệu lên Gist (${r.status})`);
    return await r.json();
  }

  /* ---- 4. Quy trình đồng bộ 2 chiều (Pull → Smart Merge → Push nếu khác) ---- */
  function setBtnState(state, msg) {
    const btn = $('#syncBtn');
    if (btn) {
      btn.dataset.state = state;
      btn.title = msg || 'Đồng bộ Phone ↔ Laptop';
    }
    const st = $('#syncStatus');
    if (st && msg) {
      st.textContent = msg;
      st.dataset.state = state;
    }
  }

  function fmtAgo(ts) {
    if (!ts) return 'chưa đồng bộ';
    const d = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (d < 15) return 'vừa xong';
    if (d < 60) return `${d} giây trước`;
    if (d < 3600) return `${Math.floor(d / 60)} phút trước`;
    if (d < 86400) return `${Math.floor(d / 3600)} giờ trước`;
    return new Date(ts).toLocaleDateString('vi-VN');
  }

  function updateSummaryUI() {
    const local = collectLocal();
    const sumEl = $('#syncSummary');
    if (sumEl) sumEl.textContent = summarizeData(local);
    const cfgInfo = $('#syncCloudState');
    if (cfgInfo) {
      if (cfg.token && cfg.gistId) {
        cfgInfo.textContent = `Đã kết nối Gist (${cfg.gistId.slice(0, 8)}…) · Đồng bộ gần nhất: ${fmtAgo(meta.lastSyncAt)}`;
      } else {
        cfgInfo.textContent = 'Chưa kết nối GitHub Gist. Dán token 1 lần hoặc dán mã ghép nối từ máy kia.';
      }
    }
    const pairRow = $('#syncPairRow');
    if (pairRow) pairRow.hidden = !(cfg.token && cfg.gistId);
    const disBtn = $('#syncDisconnect');
    if (disBtn) disBtn.hidden = !(cfg.token && cfg.gistId);
    const nowBtn = $('#syncRunNow');
    if (nowBtn) nowBtn.hidden = !(cfg.token && cfg.gistId);
  }

  async function syncNow(silent = false) {
    if (!cfg.token) return false;
    if (busy) return false;
    busy = true;
    setBtnState('syncing', 'Đang đồng bộ với GitHub Gist…');
    try {
      const gist = await ghFindOrCreateGist(cfg.token, cfg.gistId);
      if (gist.id && gist.id !== cfg.gistId) {
        cfg.gistId = gist.id;
        saveJSON(CFG_KEY, cfg);
      }

      const fileObj = gist.files && gist.files[GIST_FILE];
      let remoteContent = fileObj ? fileObj.content : '';
      if (fileObj && fileObj.truncated && fileObj.raw_url) {
        const rr = await fetch(fileObj.raw_url, { cache: 'no-store' });
        if (rr.ok) remoteContent = await rr.text();
      }
      const remoteParsed = parseMaybe(remoteContent) || { version: 1, updatedAt: 0, keys: {} };
      const remoteKeys = (remoteParsed && typeof remoteParsed.keys === 'object' && remoteParsed.keys) || {};
      const remoteTs = Number(remoteParsed.updatedAt || 0);

      const localKeys = collectLocal();
      const localHash = hashMap(localKeys);
      const localTs = localHash !== meta.lastHash ? Date.now() : (meta.updatedAt || 0);

      const { merged, changedLocal } = mergeStores(localKeys, remoteKeys, localTs, remoteTs);
      const mergedHash = hashMap(merged);
      const remoteHash = hashMap(remoteKeys);

      if (changedLocal > 0) applyStore(merged, false);

      const now = Date.now();
      if (mergedHash !== remoteHash || !remoteTs) {
        await ghPushPayload(cfg.token, cfg.gistId, { version: 1, updatedAt: now, keys: merged });
      }

      meta = { updatedAt: now, lastSyncAt: now, lastHash: mergedHash };
      saveJSON(META_KEY, meta);
      lastPullAt = now;

      const note = changedLocal > 0
        ? `Đồng bộ xong (nhận ${changedLocal} thay đổi mới)`
        : `Đã đồng bộ (${fmtAgo(now)})`;
      setBtnState('ok', note);
      updateSummaryUI();
      if (!silent && typeof window.toast === 'function') window.toast(note);
      return true;
    } catch (err) {
      const msg = (err && err.message) || 'Không đồng bộ được (kiểm tra mạng/token).';
      setBtnState('err', msg);
      if (!silent && typeof window.toast === 'function') window.toast('Lỗi đồng bộ: ' + msg, 4500);
      return false;
    } finally {
      busy = false;
    }
  }

  function scheduleSync(delayMs = 3500) {
    if (!cfg.token || !cfg.auto) return;
    const h = hashMap(collectLocal());
    if (h === meta.lastHash) return;
    meta.updatedAt = Date.now();
    saveJSON(META_KEY, meta);
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => { syncNow(true); }, delayMs);
  }

  /* ---- 5. Mã ghép nối nhanh Laptop → Điện thoại ---- */
  function makePairCode() {
    if (!cfg.token || !cfg.gistId) return '';
    const raw = JSON.stringify({ t: cfg.token, g: cfg.gistId });
    return 'nan-sync:' + btoa(unescape(encodeURIComponent(raw)));
  }
  function parsePairInput(input) {
    const s = String(input || '').trim();
    if (!s) return null;
    if (s.startsWith('nan-sync:')) {
      try {
        const obj = JSON.parse(decodeURIComponent(escape(atob(s.slice(9).trim()))));
        if (obj && obj.t) return { token: String(obj.t).trim(), gistId: String(obj.g || '').trim() };
      } catch { return null; }
    }
    // Token trực tiếp (ghp_... / github_pat_...)
    if (/^(ghp_|github_pat_)[A-Za-z0-9_]+$/.test(s)) {
      return { token: s, gistId: '' };
    }
    return null;
  }

  /* ---- 6. Xuất / Nhập file JSON dự phòng (0 cần tài khoản) ---- */
  function exportBackupFile() {
    const payload = { version: 1, exportedAt: Date.now(), keys: collectLocal() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const day = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `nan-hub-backup-${day}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setBtnState(cfg.token ? 'ok' : 'idle', 'Đã tải file sao lưu JSON.');
    if (typeof window.toast === 'function') window.toast('Đã xuất file sao lưu toàn bộ 6 môn.');
  }

  async function importBackupFile(file, replaceAll) {
    const text = await file.text();
    const parsed = parseMaybe(text);
    const keys = parsed && (parsed.keys || (typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null));
    if (!keys || typeof keys !== 'object') {
      throw new Error('File không đúng định dạng sao lưu NaN Hub (.json).');
    }
    let changed = 0;
    if (replaceAll) {
      changed = applyStore(keys, true);
    } else {
      const localKeys = collectLocal();
      const { merged, changedLocal } = mergeStores(localKeys, keys, meta.updatedAt || 0, Number(parsed.exportedAt || Date.now()));
      applyStore(merged, false);
      changed = changedLocal;
    }
    meta.updatedAt = Date.now();
    saveJSON(META_KEY, meta);
    updateSummaryUI();
    const msg = replaceAll
      ? `Đã khôi phục toàn bộ (${changed} mục).`
      : `Đã gộp thông minh xong (${changed} mục mới được cập nhật).`;
    setBtnState(cfg.token ? 'ok' : 'idle', msg);
    if (typeof window.toast === 'function') window.toast(msg, 3600);
    if (cfg.token && cfg.auto) scheduleSync(1200);
  }

  /* ---- 7. Giao diện hộp thoại Đồng bộ (#syncDlg) ---- */
  function openDialog() {
    const dlg = $('#syncDlg');
    if (!dlg) return;
    updateSummaryUI();
    const inp = $('#syncTokenInput');
    if (inp) inp.value = '';
    const autoChk = $('#syncAutoChk');
    if (autoChk) autoChk.checked = cfg.auto !== false;
    dlg.showModal();
  }

  function wireUI() {
    const btn = $('#syncBtn');
    if (btn) {
      btn.hidden = false;
      btn.addEventListener('click', openDialog);
    }
    const menuBtn = $('#vSyncMenu');
    if (menuBtn) {
      menuBtn.addEventListener('click', () => {
        const hm = $('#hmenu');
        if (hm) hm.classList.remove('on');
        openDialog();
      });
    }

    const closeBtn = $('#syncClose');
    if (closeBtn) closeBtn.addEventListener('click', () => $('#syncDlg')?.close());

    const connectBtn = $('#syncConnect');
    if (connectBtn) {
      connectBtn.addEventListener('click', async () => {
        const raw = $('#syncTokenInput')?.value || '';
        const parsed = parsePairInput(raw);
        if (!parsed) {
          setBtnState('err', 'Hãy dán GitHub Token (ghp_… / github_pat_…) hoặc mã nan-sync:…');
          return;
        }
        cfg.token = parsed.token;
        cfg.gistId = parsed.gistId || '';
        cfg.auto = $('#syncAutoChk')?.checked !== false;
        saveJSON(CFG_KEY, cfg);
        connectBtn.disabled = true;
        try {
          const ok = await syncNow(false);
          if (ok && $('#syncTokenInput')) $('#syncTokenInput').value = '';
        } finally {
          connectBtn.disabled = false;
        }
      });
    }

    const nowBtn = $('#syncRunNow');
    if (nowBtn) nowBtn.addEventListener('click', () => syncNow(false));

    const autoChk = $('#syncAutoChk');
    if (autoChk) {
      autoChk.addEventListener('change', () => {
        cfg.auto = autoChk.checked;
        saveJSON(CFG_KEY, cfg);
      });
    }

    const copyPairBtn = $('#syncCopyPair');
    if (copyPairBtn) {
      copyPairBtn.addEventListener('click', async () => {
        const code = makePairCode();
        if (!code) return;
        try {
          await navigator.clipboard.writeText(code);
          setBtnState('ok', 'Đã sao chép mã ghép nối — dán vào ô Token trên điện thoại để đồng bộ!');
          if (typeof window.toast === 'function') window.toast('Đã copy mã ghép nối cho Điện thoại');
        } catch {
          window.prompt('Sao chép mã ghép nối này rồi dán lên điện thoại:', code);
        }
      });
    }

    const disBtn = $('#syncDisconnect');
    if (disBtn) {
      disBtn.addEventListener('click', () => {
        cfg = { token: '', gistId: '', auto: true };
        saveJSON(CFG_KEY, cfg);
        setBtnState('idle', 'Đã ngắt kết nối Gist (dữ liệu trên máy vẫn giữ nguyên).');
        updateSummaryUI();
      });
    }

    const expBtn = $('#syncExportBtn');
    if (expBtn) expBtn.addEventListener('click', exportBackupFile);

    const impBtn = $('#syncImportBtn');
    const impFile = $('#syncImportFile');
    if (impBtn && impFile) {
      impBtn.addEventListener('click', () => { impFile.value = ''; impFile.click(); });
      impFile.addEventListener('change', async e => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const replaceAll = !!$('#syncReplaceChk')?.checked;
        try {
          await importBackupFile(f, replaceAll);
        } catch (err) {
          setBtnState('err', err.message || 'Lỗi đọc file sao lưu.');
        }
      });
    }

    setBtnState(cfg.token && cfg.gistId ? 'ok' : 'idle',
      cfg.token && cfg.gistId ? `Đồng bộ Gist (${fmtAgo(meta.lastSyncAt)})` : 'Đồng bộ Phone ↔ Laptop');
    updateSummaryUI();
  }

  /* ---- 8. Tự động kéo/đẩy khi mở trang, chuyển tab, hoặc thay đổi tiến độ ---- */
  document.addEventListener('DOMContentLoaded', () => {
    wireUI();
    if (cfg.token && cfg.auto) {
      setTimeout(() => syncNow(true), 1200);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!cfg.token || !cfg.auto) return;
    if (document.hidden) {
      scheduleSync(300);
    } else if (Date.now() - lastPullAt > 30000) {
      syncNow(true);
    }
  });

  // Khi đang học trong iframe môn, kiểm tra nhẹ mỗi 20s xem tiến độ có đổi không để tự đẩy lên Cloud
  setInterval(() => {
    if (!document.hidden && cfg.token && cfg.auto) {
      const h = hashMap(collectLocal());
      if (h !== meta.lastHash) scheduleSync(2000);
    }
  }, 20000);

  window.addEventListener('storage', e => {
    if (e.key && !SKIP_KEYS.has(e.key)) scheduleSync(3500);
  });

  window.HubSync = {
    open: openDialog,
    syncNow,
    notifyDirty: () => scheduleSync(2500),
    collectLocal,
    mergeStores,
    summarizeData
  };
})();
