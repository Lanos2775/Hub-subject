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
      width:min(420px,calc(100vw - 24px));padding:0;border:1px solid var(--g);
      border-radius:var(--mt-radius);background:var(--mt-sub-alt);color:var(--mt-text);
      box-shadow:0 18px 50px rgba(0,0,0,.45);
    }
    #authDlg::backdrop{background:rgba(0,0,0,.55)}
    .au-h{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--g)}
    .au-h h2{margin:0;font-size:15px;font-weight:700;color:var(--mt-text)}
    .au-x{border:0;background:transparent;color:var(--mt-sub);font-size:20px;line-height:1;padding:2px 6px}
    .au-x:hover{color:var(--mt-text)}
    .au-tabs{display:flex;gap:14px;padding:12px 18px 0}
    .au-tab{border:0;background:transparent;color:var(--mt-sub);padding:4px 0;font-weight:600;border-bottom:2px solid transparent}
    .au-tab.on{color:var(--mt-main);border-color:var(--mt-main)}
    .au-b{padding:14px 18px 18px;display:flex;flex-direction:column;gap:11px}
    .au-f{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--mt-sub)}
    .au-f input{
      width:100%;padding:9px 11px;border-radius:var(--mt-radius);
      border:1px solid var(--g);background:var(--mt-bg);color:var(--mt-text);outline:0;
    }
    .au-f input:focus{border-color:var(--mt-main)}
    .au-msg{min-height:1.1em;font-size:12px;color:var(--mt-sub)}
    .au-msg.err{color:var(--mt-error)}
    .au-msg.ok{color:var(--mt-main)}
    .au-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:4px}
    .au-btn{
      border:1px solid var(--g);background:transparent;color:var(--mt-text);
      padding:7px 14px;border-radius:var(--mt-radius);font-weight:600;font-size:13px;
      text-decoration:none;display:inline-flex;align-items:center;gap:6px;
    }
    .au-btn:hover{border-color:var(--mt-main);color:var(--mt-main)}
    .au-btn.pri{border-color:var(--mt-main);background:var(--mt-main);color:var(--mt-bg)}
    .au-btn.pri:hover{filter:brightness(1.06);color:var(--mt-bg)}
    .au-btn.bad:hover{border-color:var(--mt-error);color:var(--mt-error)}
    .au-kv{font-size:12.5px;color:var(--mt-sub);display:flex;flex-direction:column;gap:5px;padding:10px 12px;background:var(--mt-bg);border-radius:var(--mt-radius)}
    .au-kv b{color:var(--mt-text);font-weight:600}
    .au-note{font-size:12px;color:var(--mt-sub);line-height:1.5;padding:10px 12px;background:var(--mt-bg);border-radius:var(--mt-radius)}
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

  function buildDialog() {
    if (dlgEl) return dlgEl;
    dlgEl = document.createElement('dialog');
    dlgEl.id = 'authDlg';
    document.body.appendChild(dlgEl);
    return dlgEl;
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
          <div class="au-kv">
            <div>Tài khoản: <b>${escapeHtml(bestName())}</b></div>
            <div>Quyền: <b>${role === 'admin' ? 'admin' : 'user'}</b>${banned ? ' · <span style="color:var(--mt-error)">đã khóa</span>' : ''}</div>
            <div>Đồng bộ gần nhất: <b>${escapeHtml(syncTxt)}</b></div>
          </div>
          <div class="au-msg ${lastProfErr ? 'err' : ''}" id="auMsg">${escapeHtml(lastProfErr)}</div>
          <div class="au-acts" style="justify-content:space-between">
            ${role === 'admin' ? '<a class="au-btn" href="admin.html">Quản lý tài khoản</a>' : '<span></span>'}
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="au-btn" id="auPull">Tải về</button>
              <button type="button" class="au-btn pri" id="auPush">Đẩy lên</button>
              <button type="button" class="au-btn bad" id="auOut">Đăng xuất</button>
            </div>
          </div>
        </div>`;
      dlg.querySelector('.au-x').onclick = () => dlg.close();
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
