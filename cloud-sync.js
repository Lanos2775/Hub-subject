/* ==========================================================================
   NaN Hub — cloud-sync.js (Supabase Auth + đồng bộ localStorage real-time)
   Dùng nguyên token màu của Hub (Serika Dark / GitHub Dark qua style.css + themes.css).
   ========================================================================== */
(() => {
  'use strict';

  const META_KEY = 'hub.cloud.meta';
  const SYNC_SKIP = /^(sb-|hub\.cloud\.|supabase\.)/;
  const DEBOUNCE_MS = 1200;

  const cfg = window.HUB_SUPABASE || {};
  const configured = !!(cfg.url && cfg.anonKey && window.supabase && window.supabase.createClient);
  const sb = configured ? window.supabase.createClient(cfg.url, cfg.anonKey) : null;

  let curUser = null;
  let curProfile = null;
  let lastProfErr = '';
  let pushTimer = 0;
  let applyingRemote = false;

  const getMeta = () => { try { return JSON.parse(localStorage.getItem(META_KEY) || '{}') || {}; } catch { return {}; } };
  const setMeta = m => { try { rawSetItem.call(localStorage, META_KEY, JSON.stringify(m)); } catch {} };

  const rawSetItem = Storage.prototype.setItem;
  const rawRemoveItem = Storage.prototype.removeItem;

  function collectSnapshot() {
    const out = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || SYNC_SKIP.test(k)) continue;
      out[k] = localStorage.getItem(k);
    }
    return out;
  }

  function applySnapshot(data) {
    if (!data || typeof data !== 'object') return;
    applyingRemote = true;
    try {
      Object.entries(data).forEach(([k, v]) => {
        if (SYNC_SKIP.test(k) || typeof v !== 'string') return;
        rawSetItem.call(localStorage, k, v);
      });
    } finally {
      applyingRemote = false;
    }
  }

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
      curProfile = data;
      sb.from('profiles').update({ last_seen: new Date().toISOString() }).eq('id', curUser.id).then(() => {}, () => {});
    }
    return curProfile;
  }

  async function pushState() {
    if (!sb || !curUser || (curProfile && curProfile.is_banned)) return { ok: false };
    const snap = collectSnapshot();
    const now = new Date().toISOString();
    const { error } = await sb.from('user_state').upsert({
      user_id: curUser.id,
      data: snap,
      updated_at: now
    }, { onConflict: 'user_id' });
    if (!error) setMeta({ updatedAt: now, email: curUser.email });
    return { ok: !error, error };
  }

  async function pullState(force) {
    if (!sb || !curUser) return { ok: false };
    const { data, error } = await sb.from('user_state').select('data,updated_at').eq('user_id', curUser.id).maybeSingle();
    if (error) return { ok: false, error };
    if (!data || !data.data) {
      // Tài khoản mới: đẩy tiến độ đang có trên máy này lên cloud
      if (force) await pushState();
      return { ok: true, empty: true };
    }
    const localTs = Date.parse(getMeta().updatedAt || 0) || 0;
    const remoteTs = Date.parse(data.updated_at || 0) || 0;
    if (force || remoteTs > localTs) {
      applySnapshot(data.data);
      setMeta({ updatedAt: data.updated_at, email: curUser.email });
      return { ok: true, applied: true, updatedAt: data.updated_at };
    }
    return { ok: true, applied: false };
  }

  function schedulePush() {
    if (!sb || !curUser || applyingRemote || (curProfile && curProfile.is_banned)) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => { pushState(); }, DEBOUNCE_MS);
  }

  // Tự động theo dõi mọi thay đổi localStorage của môn học & hub
  Storage.prototype.setItem = function (k, v) {
    rawSetItem.call(this, k, v);
    if (this === localStorage && !SYNC_SKIP.test(String(k))) schedulePush();
  };
  Storage.prototype.removeItem = function (k) {
    rawRemoveItem.call(this, k);
    if (this === localStorage && !SYNC_SKIP.test(String(k))) schedulePush();
  };

  /* ---------- UI kiểu gốc của Hub (Serika Dark / GitHub Dark) ---------- */
  const CSS = `
    #accountBtn{
      position:fixed;top:calc(env(safe-area-inset-top,0px) + .5rem);
      right:calc(env(safe-area-inset-right,0px) + var(--mt-pad) + 2.6rem);
      z-index:40;display:inline-flex;align-items:center;gap:.45rem;
      height:2.25rem;padding:0 .65rem;border:0;border-radius:var(--mt-radius);
      background:transparent;color:var(--mt-sub);font:500 .8rem/1 var(--mt-font);
      transition:background .15s,color .15s;
    }
    #accountBtn:is(:hover,:focus-visible){background:var(--mt-sub-alt);color:var(--mt-main)}
    #accountBtn.signed{color:var(--mt-main)}
    body.viewing #accountBtn,.gate-on #accountBtn,body:has(#hubGate.on,#fx:not([hidden])) #accountBtn{display:none}
    #authDlg{
      width:min(440px,calc(100vw - 24px));padding:0;border:1px solid var(--g);
      border-radius:var(--mt-radius);background:var(--mt-sub-alt);color:var(--mt-text);
      box-shadow:0 20px 60px rgba(0,0,0,.5);
    }
    #authDlg::backdrop,#adminDlg::backdrop{background:rgba(0,0,0,.6)}
    #adminDlg{
      width:min(980px,calc(100vw - 24px));max-height:min(88dvh,780px);padding:0;
      border:1px solid var(--g);border-radius:var(--mt-radius);
      background:var(--mt-sub-alt);color:var(--mt-text);
      box-shadow:0 24px 70px rgba(0,0,0,.58);overflow:hidden;
    }
    #adminDlg[open]{display:flex;flex-direction:column}
    .au-h{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--g);flex:none}
    .au-h h2{margin:0;font-size:14.5px;font-weight:700;color:var(--mt-text);display:inline-flex;align-items:center;gap:8px}
    .au-x{border:0;background:transparent;color:var(--mt-sub);font-size:22px;line-height:1;padding:2px 6px;border-radius:4px}
    .au-x:hover{color:var(--mt-text);background:var(--mt-bg)}
    .au-tabs{display:flex;gap:14px;padding:12px 18px 0}
    .au-tab{border:0;background:transparent;color:var(--mt-sub);padding:4px 0;font-weight:600;border-bottom:2px solid transparent}
    .au-tab.on{color:var(--mt-main);border-color:var(--mt-main)}
    .au-b{padding:16px 18px 18px;display:flex;flex-direction:column;gap:14px}
    .au-profile{
      display:flex;align-items:center;gap:16px;padding:14px;
      background:var(--mt-bg);border-radius:var(--mt-radius);border:1px solid var(--g);
    }
    .au-av{
      width:78px;height:78px;border-radius:50%;flex:none;overflow:hidden;
      display:grid;place-items:center;background:#1f2124;border:2px solid var(--g);
    }
    .au-av.adm{border-color:var(--mt-main);box-shadow:0 0 0 3px color-mix(in srgb,var(--mt-main) 18%,transparent)}
    .au-av svg{width:100%;height:100%;display:block}
    .au-av.sm{width:34px;height:34px;border-width:1.5px}
    .au-meta{min-width:0;flex:1;display:flex;flex-direction:column;gap:5px}
    .au-name-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .au-name{font-size:1.15rem;font-weight:700;color:var(--mt-text);letter-spacing:-.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .au-role{
      display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;
      font-size:.68rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;
      background:var(--mt-sub-alt);color:var(--mt-sub);border:1px solid var(--g);
    }
    .au-role.adm{color:var(--mt-main);border-color:var(--mt-main);background:color-mix(in srgb,var(--mt-main) 10%,transparent)}
    .au-role.ban{color:var(--mt-error);border-color:var(--mt-error)}
    .au-sync{font-size:.76rem;color:var(--mt-sub);display:flex;align-items:center;gap:6px}
    .au-dot{width:7px;height:7px;border-radius:50%;background:var(--mt-sub);flex:none}
    .au-dot.on{background:#56d364}
    .au-f{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--mt-sub)}
    .au-f input{
      width:100%;padding:9px 11px;border-radius:var(--mt-radius);
      border:1px solid var(--g);background:var(--mt-bg);color:var(--mt-text);outline:0;
    }
    .au-f input:focus{border-color:var(--mt-main)}
    .au-msg{min-height:1em;font-size:12px;color:var(--mt-sub)}
    .au-msg:empty{display:none}
    .au-msg.err{color:var(--mt-error)}
    .au-msg.ok{color:var(--mt-main)}
    .au-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:2px}
    .au-btn{
      border:1px solid var(--g);background:transparent;color:var(--mt-text);
      padding:7px 13px;border-radius:var(--mt-radius);font-weight:600;font-size:12.5px;
      text-decoration:none;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;
    }
    .au-btn:hover{border-color:var(--mt-main);color:var(--mt-main)}
    .au-btn.pri{border-color:var(--mt-main);background:var(--mt-main);color:var(--mt-bg)}
    .au-btn.pri:hover{filter:brightness(1.06);color:var(--mt-bg)}
    .au-btn.bad:hover{border-color:var(--mt-error);color:var(--mt-error)}
    .au-note{font-size:12px;color:var(--mt-sub);line-height:1.5;padding:10px 12px;background:var(--mt-bg);border-radius:var(--mt-radius)}
    /* Admin popup */
    .ad-body{padding:16px 18px 18px;display:flex;flex-direction:column;gap:14px;overflow:auto;min-height:0;flex:1}
    .ad-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
    .ad-stat{background:var(--mt-bg);border:1px solid var(--g);border-radius:var(--mt-radius);padding:10px 12px}
    .ad-stat small{display:block;color:var(--mt-sub);font-size:.73rem}
    .ad-stat b{display:block;font-size:1.35rem;color:var(--mt-main);margin-top:2px;font-weight:700}
    .ad-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    .ad-in{flex:1;min-width:180px;padding:8px 11px;border-radius:var(--mt-radius);border:1px solid var(--g);background:var(--mt-bg);color:var(--mt-text);outline:0}
    .ad-in:focus{border-color:var(--mt-main)}
    .ad-tbl-wrap{overflow:auto;border:1px solid var(--g);border-radius:var(--mt-radius);background:var(--mt-bg)}
    .ad-tbl{width:100%;border-collapse:collapse;font-size:.82rem}
    .ad-tbl th,.ad-tbl td{padding:10px 12px;border-bottom:1px solid var(--g);text-align:left;vertical-align:middle}
    .ad-tbl tr:last-child td{border-bottom:0}
    .ad-tbl th{color:var(--mt-sub);font-weight:600;white-space:nowrap;background:var(--mt-sub-alt)}
    .ad-user-cell{display:flex;align-items:center;gap:10px}
    .ad-acts{display:flex;gap:6px;flex-wrap:wrap}
    @media (max-width:640px){.ad-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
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
  let dlgEl = null;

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

  function renderBtn() {
    if (!btnEl) return;
    if (curUser) {
      btnEl.classList.add('signed');
      const lbl = bestName();
      btnEl.querySelector('span').textContent = lbl;
      btnEl.title = `Đã đăng nhập: ${lbl}`;
    } else {
      btnEl.classList.remove('signed');
      btnEl.querySelector('span').textContent = 'đăng nhập';
      btnEl.title = 'Đăng nhập để đồng bộ điện thoại & máy tính';
    }
  }

  /* Avatar chân dung stencil tròn theo phong cách thẻ Triết học (phân biệt quyền admin vs user) */
  function roleAvatarSvg(role) {
    if (role === 'admin') {
      return `<svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="49" fill="#232528"/>
        <path d="M16 96 C20 75 34 69 50 69 C66 69 80 75 84 96 Z" fill="#0f1012"/>
        <path d="M36 70 L50 86 L64 70" fill="none" stroke="var(--mt-main)" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M41 64 L41 73 L59 73 L59 64" fill="#d1d0c5"/>
        <path d="M32 45 C32 28 40 21 50 21 C60 21 68 28 68 45 C68 60 60 68 50 68 C40 68 32 60 32 45 Z" fill="#d1d0c5"/>
        <path d="M29 44 C26 30 33 17 50 16 C66 15 74 26 71 44 L67 35 C62 28 46 27 36 33 L32 43 Z" fill="#0f1012"/>
        <path d="M37 45 L46 45 M54 45 L63 45 M46 45 L54 45" stroke="#0f1012" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="36" y="41" width="11" height="8" rx="2" fill="none" stroke="#0f1012" stroke-width="2.2"/>
        <rect x="53" y="41" width="11" height="8" rx="2" fill="none" stroke="#0f1012" stroke-width="2.2"/>
        <path d="M43 58 Q50 62 57 58" fill="none" stroke="#0f1012" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M36 17 L41 9 L50 15 L59 9 L64 17 Z" fill="var(--mt-main)" stroke="#0f1012" stroke-width="1.4" stroke-linejoin="round"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="49" fill="#232528"/>
      <path d="M18 96 C22 76 35 70 50 70 C65 70 78 76 82 96 Z" fill="#0f1012"/>
      <path d="M39 71 Q50 79 61 71" fill="none" stroke="#9d9e9a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M42 64 L42 73 L58 73 L58 64" fill="#c7c6bc"/>
      <path d="M33 46 C33 30 41 23 50 23 C59 23 67 30 67 46 C67 59 59 67 50 67 C41 67 33 59 33 46 Z" fill="#c7c6bc"/>
      <path d="M29 45 C27 33 33 21 44 19 C50 15 62 17 68 25 C73 32 72 41 69 47 L66 36 C59 30 45 29 36 37 L32 46 Z" fill="#0f1012"/>
      <circle cx="42.5" cy="46" r="4.8" fill="none" stroke="#0f1012" stroke-width="2"/>
      <circle cx="57.5" cy="46" r="4.8" fill="none" stroke="#0f1012" stroke-width="2"/>
      <line x1="47.3" y1="46" x2="52.7" y2="46" stroke="#0f1012" stroke-width="2"/>
      <path d="M45 58 Q50 61 55 58" fill="none" stroke="#0f1012" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  let adminDlgEl = null;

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
    // Không tắt khi bấm ESC hay click ra ngoài — chỉ tắt bằng nút ×
    adminDlgEl.addEventListener('cancel', e => e.preventDefault());
    document.body.appendChild(adminDlgEl);
    return adminDlgEl;
  }

  async function openAdminModal() {
    const dlg = buildAdminDialog();
    dlg.innerHTML = `
      <div class="au-h">
        <h2><span class="au-av sm adm">${roleAvatarSvg('admin')}</span>Quản lý tài khoản · admin</h2>
        <button type="button" class="au-x" id="admClose" aria-label="Đóng">×</button>
      </div>
      <div class="ad-body">
        <div class="au-msg" id="admMsg">Đang tải danh sách tài khoản...</div>
        <div class="ad-stats">
          <div class="ad-stat"><small>tổng tài khoản</small><b id="admTot">0</b></div>
          <div class="ad-stat"><small>admin</small><b id="admAdm">0</b></div>
          <div class="ad-stat"><small>đang khóa</small><b id="admBan">0</b></div>
          <div class="ad-stat"><small>có bản đồng bộ</small><b id="admSync">0</b></div>
        </div>
        <div class="ad-bar">
          <input class="ad-in" id="admSearch" placeholder="Tìm theo tên tài khoản hoặc email...">
          <button type="button" class="au-btn" id="admRefresh">tải lại</button>
        </div>
        <div class="ad-tbl-wrap">
          <table class="ad-tbl">
            <thead>
              <tr>
                <th>Tài khoản</th>
                <th>Quyền</th>
                <th>Trạng thái</th>
                <th>Đồng bộ gần nhất</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody id="admRows"></tbody>
          </table>
        </div>
      </div>`;
    dlg.querySelector('#admClose').onclick = () => dlg.close();
    if (!dlg.open) dlg.showModal();

    const msgEl = dlg.querySelector('#admMsg');
    const rowsEl = dlg.querySelector('#admRows');
    const searchEl = dlg.querySelector('#admSearch');
    const setMsg = (t, cls='') => { msgEl.className = 'au-msg ' + cls; msgEl.textContent = t; };
    let users = [], states = {};

    const renderTbl = () => {
      const q = searchEl.value.trim().toLowerCase();
      const list = users.filter(u => !q || (u.display_name||'').toLowerCase().includes(q) || (u.email||'').toLowerCase().includes(q));
      dlg.querySelector('#admTot').textContent = users.length;
      dlg.querySelector('#admAdm').textContent = users.filter(u => u.role === 'admin').length;
      dlg.querySelector('#admBan').textContent = users.filter(u => u.is_banned).length;
      dlg.querySelector('#admSync').textContent = Object.keys(states).length;

      rowsEl.innerHTML = list.map(u => {
        const st = states[u.id];
        const syncStr = st ? new Date(st.updated_at).toLocaleString('vi-VN') : '—';
        const isMe = curUser && u.id === curUser.id;
        return `<tr>
          <td><div class="ad-user-cell"><div class="au-av sm ${u.role==='admin'?'adm':''}">${roleAvatarSvg(u.role)}</div><div><b>${escapeHtml(u.display_name || '—')}</b><div style="color:var(--mt-sub);font-size:.74rem">${escapeHtml(u.email)}</div></div></div></td>
          <td><span class="au-role ${u.role==='admin'?'adm':''}">${escapeHtml(u.role)}</span></td>
          <td><span class="au-role ${u.is_banned?'ban':''}">${u.is_banned ? 'đã khóa' : 'hoạt động'}</span></td>
          <td style="color:var(--mt-sub);white-space:nowrap">${escapeHtml(syncStr)}</td>
          <td><div class="ad-acts">
            ${isMe ? '<span style="color:var(--mt-sub);font-size:.76rem">tài khoản của bạn</span>' : `
              <button type="button" class="au-btn" data-act="role" data-id="${u.id}" data-val="${u.role==='admin'?'user':'admin'}">${u.role==='admin'?'hạ user':'cấp admin'}</button>
              <button type="button" class="au-btn ${u.is_banned?'':'bad'}" data-act="ban" data-id="${u.id}" data-val="${!u.is_banned}">${u.is_banned?'mở khóa':'khóa'}</button>
            `}
            ${st ? `<button type="button" class="au-btn bad" data-act="reset" data-id="${u.id}">xóa tiến độ</button>` : ''}
          </div></td>
        </tr>`;
      }).join('') || '<tr><td colspan="5" style="color:var(--mt-sub);text-align:center;padding:20px">Không có tài khoản khớp.</td></tr>';

      rowsEl.querySelectorAll('button[data-act]').forEach(btn => {
        btn.onclick = async () => {
          const id = btn.dataset.id, act = btn.dataset.act;
          if (act === 'role') {
            const { error } = await sb.from('profiles').update({ role: btn.dataset.val }).eq('id', id);
            if (error) return setMsg(error.message, 'err');
          } else if (act === 'ban') {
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
    dlg.querySelector('#admRefresh').onclick = loadAll;
    await loadAll();
  }

  async function openAuthModal(defaultTab) {
    const dlg = buildDialog();
    if (!configured) {
      dlg.innerHTML = `
        <div class="au-h"><h2>Đồng bộ tài khoản</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
        <div class="au-b">
          <div class="au-note">Chưa điền khóa Supabase trong <code>supabase-config.js</code>.<br>Chạy <code>supabase-schema.sql</code> trong Supabase SQL Editor rồi dán <b>Project URL</b> và <b>anon key</b> vào <code>supabase-config.js</code> là dùng được ngay.</div>
          <div class="au-acts"><button type="button" class="au-btn pri" data-close>Đã hiểu</button></div>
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
      const banned = !!(curProfile && curProfile.is_banned);
      const syncTxt = meta.updatedAt ? new Date(meta.updatedAt).toLocaleString('vi-VN') : 'chưa có';
      dlg.innerHTML = `
        <div class="au-h"><h2>Tài khoản</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
        <div class="au-b">
          <div class="au-profile">
            <div class="au-av ${role === 'admin' ? 'adm' : ''}">${roleAvatarSvg(role)}</div>
            <div class="au-meta">
              <div class="au-name-row">
                <span class="au-name">${escapeHtml(bestName())}</span>
                <span class="au-role ${role === 'admin' ? 'adm' : ''}">${role === 'admin' ? 'admin' : 'user'}</span>
                ${banned ? '<span class="au-role ban">đã khóa</span>' : ''}
              </div>
              <div class="au-sync"><i class="au-dot ${meta.updatedAt ? 'on' : ''}"></i><span>Đồng bộ: ${escapeHtml(syncTxt)}</span></div>
            </div>
          </div>
          <div class="au-msg ${lastProfErr ? 'err' : ''}" id="auMsg">${escapeHtml(lastProfErr)}</div>
          <div class="au-acts" style="justify-content:space-between">
            ${role === 'admin' ? '<button type="button" class="au-btn" id="auAdmin">Quản lý tài khoản</button>' : '<span></span>'}
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="au-btn" id="auPull">Tải về</button>
              <button type="button" class="au-btn pri" id="auPush">Đẩy lên</button>
              <button type="button" class="au-btn bad" id="auOut">Đăng xuất</button>
            </div>
          </div>
        </div>`;
      dlg.querySelector('.au-x').onclick = () => dlg.close();
      const admBtn = dlg.querySelector('#auAdmin');
      if (admBtn) admBtn.onclick = () => { dlg.close(); openAdminModal(); };
      const msg = dlg.querySelector('#auMsg');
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
      return;
    }

    let mode = defaultTab === 'signup' ? 'signup' : 'login';
    const paint = () => {
      dlg.innerHTML = `
        <div class="au-h"><h2>Đồng bộ tài khoản</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
        <div class="au-tabs">
          <button type="button" class="au-tab ${mode === 'login' ? 'on' : ''}" data-m="login">Đăng nhập</button>
          <button type="button" class="au-tab ${mode === 'signup' ? 'on' : ''}" data-m="signup">Đăng ký</button>
        </div>
        <form class="au-b" id="auForm">
          <label class="au-f">${mode === 'login' ? 'Tên đăng nhập' : 'Tên đăng nhập'}<input id="auUser" required minlength="3" maxlength="32" autocomplete="username" placeholder="${mode === 'login' ? 'Nhập tên đăng nhập của bạn' : 'vd. minh01 (không dấu, không cách)'}"></label>
          ${mode === 'signup' ? '<label class="au-f">Email<input id="auEmail" type="email" required autocomplete="email" placeholder="ban@example.com"></label>' : ''}
          <label class="au-f">Mật khẩu<input id="auPass" type="password" required minlength="6" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" placeholder="Ít nhất 6 ký tự"></label>
          <div class="au-msg ${lastProfErr ? 'err' : ''}" id="auMsg">${escapeHtml(lastProfErr)}</div>
          <div class="au-acts">
            <button type="button" class="au-btn" data-close>Đóng</button>
            <button type="submit" class="au-btn pri">${mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}</button>
          </div>
        </form>`;
      dlg.querySelectorAll('.au-x,[data-close]').forEach(b => b.onclick = () => dlg.close());
      dlg.querySelectorAll('.au-tab').forEach(b => b.onclick = () => { mode = b.dataset.m; paint(); });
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
            setTimeout(() => dlg.close(), 600);
          } else {
            msg.className = 'au-msg ok'; msg.textContent = 'Đã tạo tài khoản — hãy mở email xác nhận rồi đăng nhập bằng tên.';
          }
        } else {
          const email = await resolveLoginEmail(rawName);
          if (!email) {
            msg.className = 'au-msg err';
            msg.textContent = 'Không tìm thấy tên đăng nhập này.';
            return;
          }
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

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function mountButton() {
    if (document.getElementById('accountBtn') || !document.getElementById('themeToggle')) return;
    btnEl = document.createElement('button');
    btnEl.id = 'accountBtn';
    btnEl.type = 'button';
    btnEl.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"/></svg><span>đăng nhập</span>`;
    btnEl.onclick = () => openAuthModal('login');
    document.body.appendChild(btnEl);
    renderBtn();
  }

  async function init() {
    injectStyle();
    mountButton();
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
      if (document.visibilityState === 'visible' && curUser) pullState(false);
    });
    // Bắt luôn mọi thay đổi localStorage từ các môn mở trong iframe cùng domain
    window.addEventListener('storage', ev => {
      if (!ev.key || SYNC_SKIP.test(ev.key)) return;
      schedulePush();
    });
  }

  window.HubAuth = {
    configured,
    client: sb,
    getUser: () => curUser,
    getProfile: () => curProfile,
    openAuthModal,
    pushState,
    pullState,
    signOut: async () => { if (sb) await sb.auth.signOut(); curUser = null; curProfile = null; renderBtn(); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
