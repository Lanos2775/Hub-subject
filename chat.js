/* ==========================================================================
   NaN Hub — chat.js
   Hệ thống Chat kiểu Messenger (Nhắn riêng & Chat nhóm)
   - Nút icon #hubChatBtn trên thanh Hub (có badge số tin chưa đọc)
   - Popup chat đầy đủ (#chatFullDlg) giống Messenger
   - Tích hợp vào menu Tùy chọn (#hm -> #vChatMenu -> #vChatFlyout)
   - Cửa sổ chat rút gọn độc lập (mỗi cửa sổ đúng 1 người/nhóm, tự xếp gọn,
     bấm − thu nhỏ thành icon xếp dọc phía trên nút Tùy chọn)
   - Tin nhắn mới tự nổi icon + preview animation 5s + số tin chưa đọc
   - Bắt buộc đăng nhập mới được chat (Realtime + polling fallback 5s)
   ========================================================================== */
(() => {
  'use strict';

  const POLL_MS = 5000;
  const USER_POLL_EVERY = 4; // chỉ đồng bộ danh sách user mỗi ~20s (Presence lo trạng thái online)
  const ONLINE_WINDOW_MS = 4 * 60 * 1000;
  const MSG_PAGE_SIZE = 50;
  const TYPING_TTL_MS = 3500;
  const TYPING_SEND_GAP_MS = 2000;
  const PEEK_MS = 5000;
  const MINI_W = 296;
  const MINI_GAP = 10;

  let sb = null;
  let me = null;
  let users = []; // [{ id, display_name, role, last_seen, is_banned }]
  let convs = []; // [{ id, kind, title, updated_at, members:[], last_msg, unread }]
  let msgsByConv = new Map(); // convId -> [msg]
  let hasMoreByConv = new Map(); // convId -> bool
  let loadingOlderByConv = new Set(); // convId
  let onlinePresenceIds = new Set(); // userId đang kết nối Realtime Presence
  let typingByConv = new Map(); // convId -> Map<userId, { name, expires }>
  let typingLastSent = new Map(); // convId -> ts
  let typingCleanupTimer = 0;
  let activeFullConvId = '';
  let fullTab = 'chats'; // 'chats' | 'people'
  let fullQuery = '';
  let openMinis = []; // [{ convId }] (newest at end)
  let minBubbles = []; // [{ convId, peekTimer, peekText, peekSender }]
  let realtimeSub = null;
  let presenceSub = null;
  let pollTimer = 0;
  let pollCount = 0;
  let flyoutHideTimer = 0;
  let lastSeenMsgIds = new Set();
  let initialLoadDone = false;
  let schemaMissing = false;
  let hasPreviewCols = null; // null = chưa dò, true/false cho chat_conversations.last_message_at
  const isOffline = () => typeof navigator !== 'undefined' && navigator.onLine === false;
  const BASE_TITLE = document.title || 'NaN';
  let audioCtx = null;

  function unlockAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch { return null; }
  }
  ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, unlockAudio, { passive: true, once: false }));

  /* Âm báo tin nhắn mới kiểu Zalo (2 nốt sáng nhẹ, không cần file ngoài) */
  function playZaloChime() {
    const ctx = unlockAudio();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const notes = [
        { f: 987.77, start: 0, dur: 0.13, peak: 0.12 },   // B5
        { f: 1318.51, start: 0.085, dur: 0.22, peak: 0.14 } // E6
      ];
      notes.forEach(n => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f, t0 + n.start);
        gain.gain.setValueAtTime(0.0001, t0 + n.start);
        gain.gain.exponentialRampToValueAtTime(n.peak, t0 + n.start + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + n.start + n.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0 + n.start);
        osc.stop(t0 + n.start + n.dur + 0.02);
      });
    } catch {}
  }

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const getRoleColor = r => (window.HubAuth && window.HubAuth.getRoleMeta) ? window.HubAuth.getRoleMeta(r).color : 'var(--mt-main)';
  const userById = id => users.find(u => u.id === id) || null;
  const isOnline = u => !!(u && !u.is_banned && (onlinePresenceIds.has(u.id) || (u.last_seen && (Date.now() - Date.parse(u.last_seen) < ONLINE_WINDOW_MS))));
  const getTypingText = convId => {
    const mp = typingByConv.get(convId);
    if (!mp || !mp.size) return '';
    const now = Date.now();
    const names = [];
    for (const [uid, info] of mp.entries()) {
      if (info.expires <= now || (me && uid === me.id)) { mp.delete(uid); continue; }
      names.push(info.name || 'Ai đó');
    }
    if (!names.length) return '';
    return names.length === 1 ? `${names[0]} đang nhập...` : `${names.slice(0, 2).join(', ')} đang nhập...`;
  };
  const initialOf = name => {
    const t = String(name || '?').trim();
    if (!t) return '?';
    const parts = t.split(/\s+/);
    return (parts[parts.length - 1][0] || '?').toUpperCase();
  };
  const fmtTime = iso => {
    if (!iso) return '';
    const d = new Date(iso);
    const now = new Date();
    const sameDay = d.toDateString() === now.toDateString();
    return sameDay
      ? d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      : d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  };
  const chatAvHtml = (userLike, opts = {}) => {
    const sm = !!opts.sm;
    const sz = sm ? 30 : 38;
    const on = !!opts.online;
    const col = opts.color || 'var(--mt-main)';
    const init = opts.init || '?';
    if (opts.isGroup) {
      return `<div class="hc-av ${sm ? 'sm' : ''} ${on ? 'on' : ''}" style="width:${sz}px;height:${sz}px;border-radius:50%;background:color-mix(in srgb,${col} 18%,var(--mt-bg));color:${col};border:1.6px solid color-mix(in srgb,${col} 68%,transparent);font:700 ${sm ? '.76rem' : '.86rem'}/1 var(--mt-font-logo)">${esc(init)}</div>`;
    }
    if (window.HubAuth && typeof window.HubAuth.avatarWithFrameHtml === 'function') {
      return `<div class="hc-av ${sm ? 'sm' : ''} ${on ? 'on' : ''}" style="width:${sz}px;height:${sz}px">${window.HubAuth.avatarWithFrameHtml(userLike || {}, sz, { fallbackRandom: true })}</div>`;
    }
    return `<div class="hc-av ${sm ? 'sm' : ''} ${on ? 'on' : ''}" style="width:${sz}px;height:${sz}px;border-radius:50%;background:var(--mt-bg);color:${col};border:1.6px solid color-mix(in srgb,${col} 68%,transparent);font:700 ${sm ? '.76rem' : '.86rem'}/1 var(--mt-font-logo)">${esc(init)}</div>`;
  };
  const convDisplay = c => {
    if (!c) return { name: 'Chat', sub: '', color: 'var(--mt-main)', online: false, isGroup: false, init: '?' };
    if (c.kind === 'group') {
      return {
        name: c.title || 'Nhóm Chat',
        sub: `${(c.members || []).length} Thành Viên`,
        color: '#9182ff',
        online: false,
        isGroup: true,
        init: initialOf(c.title || 'N')
      };
    }
    const otherId = (c.members || []).find(id => me && id !== me.id) || '';
    const other = userById(otherId);
    const name = (other && other.display_name) || 'Thành viên';
    return {
      name,
      sub: isOnline(other) ? 'Đang Hoạt Động' : 'Ngoại Tuyến',
      color: getRoleColor(other && other.role),
      online: isOnline(other),
      isGroup: false,
      init: initialOf(name),
      otherId,
      other
    };
  };
  const totalUnread = () => convs.reduce((sum, c) => sum + (Number(c.unread) || 0), 0);

  /* ---------- CSS (Serika Dark / GitHub Dark native Hub tokens) ---------- */
  const CSS = `
    #hubChatBtn{
      position:fixed;top:calc(env(safe-area-inset-top,0px) + .5rem);
      right:calc(env(safe-area-inset-right,0px) + var(--mt-pad) + 2.55rem);
      z-index:40;display:grid;place-items:center;
      width:2.25rem;height:2.25rem;padding:0;border:0;border-radius:var(--mt-radius);
      background:transparent;color:var(--mt-sub);transition:background .15s,color .15s,right .15s;
    }
    body.has-panel #hubChatBtn{right:calc(env(safe-area-inset-right,0px) + var(--mt-pad) + 5.15rem)}
    #hubChatBtn:is(:hover,:focus-visible){background:var(--mt-sub-alt);color:var(--mt-main)}
    #hubChatBtn.has-unread{color:var(--mt-text)}
    body.viewing #hubChatBtn,.gate-on #hubChatBtn,body:has(#hubGate.on,#fx:not([hidden])) #hubChatBtn{display:none}
    /* Đẩy nút accountBtn sang trái nhường chỗ cho icon chat */
    #accountBtn{right:calc(env(safe-area-inset-right,0px) + var(--mt-pad) + 5.15rem) !important}
    body.has-panel #accountBtn{right:calc(env(safe-area-inset-right,0px) + var(--mt-pad) + 7.75rem) !important}

    .hc-badge{
      position:absolute;top:1px;right:1px;min-width:15px;height:15px;padding:0 4px;
      border-radius:999px;background:#f85149;color:#fff;
      font:700 9.5px/15px var(--mt-font);text-align:center;
      box-shadow:0 0 0 2px var(--mt-bg);pointer-events:none;
    }
    .hc-badge[hidden]{display:none}
    .hc-menu-badge{
      display:inline-flex;align-items:center;justify-content:center;
      min-width:16px;height:16px;padding:0 5px;border-radius:999px;
      background:#f85149;color:#fff;font:700 10px/1 var(--mt-font);
    }
    .hc-menu-badge[hidden]{display:none}
    #hm{position:relative}
    #hm .hc-badge{top:-3px;right:-4px}

    /* Flyout danh sách người/nhóm bên cạnh nút Tin nhắn trong menu Tùy chọn */
    #vChatFlyout{
      position:fixed;z-index:120;width:258px;max-height:min(420px,70dvh);
      display:flex;flex-direction:column;overflow:hidden;
      background:var(--mt-sub-alt);border:1px solid var(--g);border-radius:var(--mt-radius);
      box-shadow:0 16px 46px rgba(0,0,0,.55);color:var(--mt-text);
      opacity:0;transform:translateX(8px);pointer-events:none;
      transition:opacity .15s ease,transform .15s ease;
    }
    #vChatFlyout.on{opacity:1;transform:none;pointer-events:auto}
    #vChatFlyout[hidden]{display:none}
    .hcf-head{display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-bottom:1px solid var(--g);font:700 .78rem/1 var(--mt-font);color:var(--mt-main)}
    .hcf-list{flex:1;overflow:auto;padding:5px;scrollbar-gutter:stable}
    .hcf-item{
      width:100%;display:flex;align-items:center;gap:9px;padding:7px 8px;border:0;border-radius:6px;
      background:transparent;color:var(--mt-text);text-align:left;cursor:pointer;transition:background .12s;
    }
    .hcf-item:hover{background:color-mix(in srgb,var(--mt-main) 11%,transparent)}
    .hcf-empty{padding:16px 12px;text-align:center;color:var(--mt-sub);font-size:.78rem}

    /* Avatar chung */
    .hc-av{position:relative;flex:none;display:inline-grid;place-items:center;overflow:visible}
    .hc-av .au-av-core img{width:100%;height:100%;object-fit:cover;display:block}
    .hc-av.sm{width:30px;height:30px;font-size:.76rem}
    .hc-av.on::after{
      content:"";position:absolute;right:-1px;bottom:-1px;width:10px;height:10px;border-radius:50%;
      background:#56d364;border:2px solid var(--mt-sub-alt);z-index:4;
    }

    /* Popup Chat đầy đủ kiểu Messenger */
    #chatFullDlg{
      width:min(1040px,calc(100dvw - 24px));height:min(700px,88dvh);max-height:88dvh;padding:0;
      border:1px solid var(--g);border-radius:var(--mt-radius);
      background:var(--mt-sub-alt);color:var(--mt-text);
      box-shadow:0 28px 84px rgba(0,0,0,.64);overflow:hidden;
    }
    #chatFullDlg:modal{overscroll-behavior:contain}
    #chatFullDlg::backdrop{background:rgba(0,0,0,.62);overflow:hidden;overscroll-behavior:contain}
    #chatFullDlg[open]{display:flex}
    .cf-shell{display:grid;grid-template-columns:300px minmax(0,1fr);width:100%;height:100%;min-height:0}
    .cf-side{display:flex;flex-direction:column;border-inline-end:1px solid var(--g);min-height:0;background:var(--mt-bg)}
    .cf-side-h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--g)}
    .cf-side-h h2{margin:0;font-size:.98rem;font-weight:700;color:var(--mt-text)}
    .cf-side-acts{display:flex;gap:10px;align-items:center}
    .cf-icon-btn{
      border:0;background:transparent;color:var(--mt-sub);cursor:pointer;padding:4px 6px;border-radius:6px;
      font:600 .74rem/1 var(--mt-font);display:inline-flex;align-items:center;gap:4px;
    }
    .cf-icon-btn:hover{background:var(--mt-sub-alt);color:var(--mt-main)}
    .cf-tabs{display:flex;gap:14px;padding:8px 14px 0}
    .cf-search{margin:8px 14px;padding:7px 10px;border-radius:999px;border:1px solid var(--g);background:var(--mt-sub-alt);color:var(--mt-text);outline:0;font-size:.82rem}
    .cf-search:focus{border-color:var(--mt-main)}
    .cf-list{flex:1;min-height:0;overflow:auto;padding:4px 8px 10px;scrollbar-gutter:stable;overscroll-behavior:contain}
    .cf-row{
      width:100%;display:flex;align-items:center;gap:10px;padding:9px 8px;border:0;border-radius:8px;
      background:transparent;color:var(--mt-text);text-align:left;cursor:pointer;transition:background .12s;
    }
    .cf-row:hover{background:color-mix(in srgb,var(--mt-sub) 22%,transparent)}
    .cf-row.active{background:color-mix(in srgb,var(--mt-main) 14%,var(--mt-sub-alt))}
    .cf-row-mid{flex:1;min-width:0}
    .cf-row-top{display:flex;align-items:center;justify-content:space-between;gap:6px}
    .cf-row-name{font-weight:600;font-size:.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .cf-row-time{font-size:.68rem;color:var(--mt-sub);flex:none}
    .cf-row-last{font-size:.75rem;color:var(--mt-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
    .cf-row-acts{display:inline-flex;align-items:center;gap:6px;flex:none}
    .cf-mini-btn{
      border:0;background:transparent;color:var(--mt-sub);width:24px;height:24px;border-radius:5px;
      display:grid;place-items:center;cursor:pointer;opacity:0;transition:opacity .12s,background .12s,color .12s;
    }
    .cf-row:hover .cf-mini-btn,.cf-mini-btn:focus-visible{opacity:1}
    .cf-mini-btn:hover{background:var(--mt-sub-alt);color:var(--mt-main)}
    .cf-main-acts{display:flex;align-items:center;gap:8px;flex:none}
    .cf-row-last{font-size:.75rem;color:var(--mt-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
    .cf-row.unread .cf-row-name,.cf-row.unread .cf-row-last{color:var(--mt-text);font-weight:700}

    .cf-main{display:flex;flex-direction:column;min-width:0;min-height:0;background:var(--mt-sub-alt)}
    .cf-main-h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 16px;border-bottom:1px solid var(--g);flex:none}
    .cf-main-id{display:flex;align-items:center;gap:10px;min-width:0}
    .cf-main-name{font-weight:700;font-size:.92rem;color:var(--mt-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .cf-main-sub{font-size:.72rem;color:var(--mt-sub)}
    .cf-back{display:none;border:0;background:transparent;color:var(--mt-main);font-size:18px;padding:0 6px 0 0;cursor:pointer}
    .cf-msgs{flex:1;min-height:0;overflow:auto;padding:14px 16px;display:flex;flex-direction:column;gap:8px;scrollbar-gutter:stable;overscroll-behavior:contain}
    .cf-empty{flex:1;display:grid;place-items:center;color:var(--mt-sub);font-size:.86rem;text-align:center;padding:24px}

    /* Bong bóng tin nhắn Messenger-style */
    .hc-msg-row{display:flex;flex-direction:column;max-width:78%;gap:2px}
    .hc-msg-row.me{align-self:flex-end;align-items:flex-end}
    .hc-msg-row.other{align-self:flex-start;align-items:flex-start}
    .hc-sender{font-size:.68rem;font-weight:600;padding-inline:8px;color:var(--sc,var(--mt-sub))}
    .hc-bub{
      padding:8px 12px;border-radius:16px;font-size:.85rem;line-height:1.4;
      white-space:pre-wrap;word-break:break-word;
    }
    .hc-msg-row.me .hc-bub{background:var(--mt-main);color:#18191b;border-bottom-right-radius:4px}
    .hc-msg-row.other .hc-bub{background:var(--mt-bg);color:var(--mt-text);border:1px solid var(--g);border-bottom-left-radius:4px}
    .hc-time{font-size:.64rem;color:var(--mt-sub);padding-inline:6px;opacity:.78}
    .hc-load-more{
      align-self:center;border:1px solid var(--g);background:var(--mt-bg);color:var(--mt-sub);
      border-radius:999px;padding:4px 12px;font:600 .7rem/1.2 var(--mt-font);cursor:pointer;margin-bottom:4px;
      transition:border-color .12s,color .12s;
    }
    .hc-load-more:hover{border-color:var(--mt-main);color:var(--mt-main)}
    .hc-typing{color:var(--mt-main) !important;font-style:italic}

    .cf-comp{display:flex;align-items:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--g);flex:none}
    .cf-in{
      flex:1;min-width:0;max-height:110px;resize:none;padding:9px 13px;border-radius:18px;
      border:1px solid var(--g);background:var(--mt-bg);color:var(--mt-text);outline:0;font:inherit;font-size:.86rem;line-height:1.35;
    }
    .cf-in:focus{border-color:var(--mt-main)}
    .cf-send{
      width:36px;height:36px;border-radius:50%;border:0;flex:none;
      background:var(--mt-main);color:#18191b;display:grid;place-items:center;cursor:pointer;
      transition:transform .12s,opacity .12s;
    }
    .cf-send:hover{transform:scale(1.06)}

    /* Modal tạo nhóm nhỏ trong #chatFullDlg */
    .cf-grp-ov{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:16px;background:rgba(10,11,14,.68)}
    .cf-grp-box{width:min(380px,100%);background:var(--mt-sub-alt);border:1px solid var(--g);border-radius:var(--mt-radius);padding:16px 18px;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 56px rgba(0,0,0,.6)}
    .cf-grp-list{max-height:200px;overflow:auto;display:flex;flex-direction:column;gap:6px;padding:6px 8px;border:1px solid var(--g);border-radius:var(--mt-radius);background:var(--mt-bg)}

    /* === CỬA SỔ CHAT RÚT GỌN (MỖI CỬA SỔ 1 ĐỐI TƯỢNG) === */
    #miniChatArea{
      position:fixed;right:calc(var(--vbar-right,20px) + 56px);bottom:0;z-index:75;
      display:flex;flex-direction:row-reverse;align-items:flex-end;gap:${MINI_GAP}px;
      pointer-events:none;
    }
    body:not(.viewing) #miniChatArea{right:74px}
    .mc-win{
      width:${MINI_W}px;height:386px;max-height:calc(100dvh - 28px);
      display:flex;flex-direction:column;overflow:hidden;pointer-events:auto;
      background:var(--mt-sub-alt);border:1px solid var(--g);border-bottom:0;
      border-radius:10px 10px 0 0;box-shadow:0 12px 42px rgba(0,0,0,.58);
    }
    .mc-win.entering{animation:mcIn .18s cubic-bezier(.2,.9,.24,1)}
    @keyframes mcIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
    .mc-h{
      display:flex;align-items:center;justify-content:space-between;gap:8px;
      padding:7px 10px;border-bottom:1px solid var(--g);background:var(--mt-bg);flex:none;
    }
    .mc-h-id{display:flex;align-items:center;gap:8px;min-width:0;cursor:pointer}
    .mc-h-name{font-weight:700;font-size:.82rem;color:var(--mt-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .mc-h-sub{font-size:.66rem;color:var(--mt-sub)}
    .mc-h-acts{display:flex;gap:2px;flex:none}
    .mc-btn{
      border:0;background:transparent;color:var(--mt-sub);width:24px;height:24px;border-radius:5px;
      display:grid;place-items:center;font-size:16px;line-height:1;cursor:pointer;
    }
    .mc-btn:hover{background:var(--mt-sub-alt);color:var(--mt-main)}
    .mc-btn.x:hover{color:var(--mt-error)}
    .mc-msgs{flex:1;min-height:0;overflow:auto;padding:10px;display:flex;flex-direction:column;gap:6px;scrollbar-gutter:stable;overscroll-behavior:contain}
    .mc-msgs .hc-msg-row{max-width:86%}
    .mc-msgs .hc-bub{padding:6px 10px;font-size:.8rem;border-radius:13px}
    .mc-comp{display:flex;align-items:center;gap:6px;padding:7px 8px;border-top:1px solid var(--g);background:var(--mt-bg);flex:none}
    .mc-in{
      flex:1;min-width:0;padding:6px 10px;border-radius:16px;border:1px solid var(--g);
      background:var(--mt-sub-alt);color:var(--mt-text);outline:0;font:inherit;font-size:.8rem;
    }
    .mc-in:focus{border-color:var(--mt-main)}
    .mc-send{width:28px;height:28px;border-radius:50%;border:0;background:var(--mt-main);color:#18191b;display:grid;place-items:center;cursor:pointer;flex:none}

    /* === CỘT ICON THU NHỎ XẾP DỌC PHÍA TRÊN NÚT TÙY CHỌN === */
    #miniChatStack{
      position:fixed;
      right:calc(env(safe-area-inset-right,0px) + var(--vbar-right,20px));
      bottom:calc(env(safe-area-inset-bottom,0px) + var(--vbar-bottom,14px) + 46px);
      z-index:76;display:flex;flex-direction:column-reverse;align-items:flex-end;gap:10px;
      pointer-events:none;
    }
    body:not(.viewing) #miniChatStack{
      right:calc(env(safe-area-inset-right,0px) + 18px);
      bottom:calc(env(safe-area-inset-bottom,0px) + 18px);
    }
    .mb-wrap{position:relative;display:flex;align-items:center;gap:8px;pointer-events:auto}
    .mb-btn{
      position:relative;width:46px;height:46px;padding:0;border-radius:50%;
      background:transparent;color:var(--ac,var(--mt-main));
      border:0;overflow:visible;
      box-shadow:0 8px 24px rgba(0,0,0,.52);display:grid;place-items:center;
      font:700 .95rem/1 var(--mt-font-logo);cursor:pointer;
      transition:transform .16s cubic-bezier(.2,1.2,.3,1),box-shadow .16s ease;
    }
    .mb-btn .mb-av{display:grid;place-items:center;width:100%;height:100%}
    .mb-btn .hc-badge{z-index:6;top:-2px;right:-2px}
    .mb-close{z-index:7}
    .mb-btn.entering{animation:mbPop .22s cubic-bezier(.2,1.3,.3,1)}
    @keyframes mbPop{from{opacity:0;transform:scale(.45)}to{opacity:1;transform:none}}
    .mb-btn:hover{transform:scale(1.08)}
    .mb-btn.is-open{
      box-shadow:0 0 0 2.5px var(--ac,var(--mt-main)),0 10px 26px rgba(0,0,0,.58);
      transform:scale(1.05);
    }
    .mb-btn .hc-badge{top:-3px;right:-3px}
    .mb-close{
      position:absolute;top:-5px;left:-5px;width:16px;height:16px;border-radius:50%;
      border:0;background:var(--mt-error);color:#fff;font-size:11px;line-height:1;
      display:grid;place-items:center;cursor:pointer;opacity:0;transition:opacity .12s;
    }
    .mb-wrap:hover .mb-close{opacity:1}

    /* Bong bóng xem trước tin nhắn mới hiện 5 giây cạnh icon */
    .mb-peek{
      max-width:230px;padding:7px 11px;border-radius:12px 12px 4px 12px;
      background:var(--mt-sub-alt);border:1px solid color-mix(in srgb,var(--ac,var(--mt-main)) 55%,var(--g));
      box-shadow:0 10px 28px rgba(0,0,0,.52);color:var(--mt-text);
      font-size:.77rem;line-height:1.3;cursor:pointer;
      animation:mbPeekIn .24s cubic-bezier(.18,1.18,.3,1);
    }
    @keyframes mbPeekIn{from{opacity:0;transform:translateX(14px) scale(.92)}to{opacity:1;transform:none}}
    .mb-peek.out{opacity:0;transform:translateX(10px) scale(.94);transition:opacity .22s ease,transform .22s ease}
    .mb-peek b{display:block;color:var(--ac,var(--mt-main));font-size:.72rem;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .mb-peek span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}

    @media (max-width:900px),(hover:none) and (pointer:coarse){
      .cf-in,.cf-search,.mc-in{font-size:16px !important}
    }
    @media (max-width:680px){
      #chatFullDlg{width:calc(100dvw - 10px);height:92dvh;max-height:92dvh}
      .cf-shell{grid-template-columns:1fr}
      .cf-shell.show-thread .cf-side{display:none}
      .cf-shell:not(.show-thread) .cf-main{display:none}
      .cf-back{display:inline-flex}
      #miniChatArea{right:10px;left:10px;justify-content:center}
      .mc-win{width:min(320px,calc(100dvw - 20px));height:min(380px,62dvh)}
      .mb-peek{max-width:190px}
    }
    @media (max-width:560px){
      #accountBtn{right:calc(env(safe-area-inset-right,0px) + var(--mt-pad) + 5.1rem) !important}
      body.has-panel #accountBtn{right:calc(env(safe-area-inset-right,0px) + var(--mt-pad) + 7.55rem) !important}
    }
  `;

  function injectStyle() {
    if (document.getElementById('hub-chat-css')) return;
    const st = document.createElement('style');
    st.id = 'hub-chat-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ---------- Badge đồng bộ ở tất cả vị trí ---------- */
  function updateBadges() {
    const tot = totalUnread();
    const txt = tot > 99 ? '99+' : String(tot);
    const hubBtn = document.getElementById('hubChatBtn');
    const hubB = document.getElementById('hubChatBadge');
    if (hubBtn) hubBtn.classList.toggle('has-unread', tot > 0);
    if (hubB) { hubB.textContent = txt; hubB.hidden = tot <= 0; }

    const hmB = document.getElementById('hmChatBadge');
    if (hmB) { hmB.textContent = txt; hmB.hidden = tot <= 0; }

    const menuB = document.getElementById('vChatMenuBadge');
    if (menuB) { menuB.textContent = txt; menuB.hidden = tot <= 0; }

    // Hiện số tin nhắn chưa đọc ở đầu tiêu đề tab Chrome
    document.title = tot > 0 ? `(${txt}) ${BASE_TITLE}` : BASE_TITLE;

    renderMiniStack();
  }

  /* ---------- Dữ liệu Supabase ---------- */
  async function loadUsers() {
    if (!sb || !me || isOffline()) { if (!me) users = []; return; }
    const { data, error } = await sb.rpc('list_chat_users');
    if (error) {
      if (/list_chat_users/i.test(error.message || '')) schemaMissing = true;
      return;
    }
    schemaMissing = false;
    users = Array.isArray(data) ? data : [];
  }

  function mergeMsgLists(existing, incoming) {
    const map = new Map();
    (existing || []).forEach(m => { if (m && m.id) map.set(m.id, m); });
    (incoming || []).forEach(m => { if (m && m.id) map.set(m.id, m); });
    return [...map.values()].sort((a, b) => {
      const d = Date.parse(a.created_at || 0) - Date.parse(b.created_at || 0);
      return d !== 0 ? d : String(a.id).localeCompare(String(b.id));
    });
  }

  async function loadConversations() {
    if (!sb || !me) { convs = []; updateBadges(); return; }
    if (isOffline()) return;
    const { data: myMem, error: e1 } = await sb.from('chat_members').select('conversation_id,last_read_at').eq('user_id', me.id);
    if (e1) {
      if (/chat_members|chat_conversations|relation/i.test(e1.message || '')) schemaMissing = true;
      return;
    }
    if (!myMem || !myMem.length) { convs = []; updateBadges(); return; }
    const convIds = myMem.map(m => m.conversation_id);
    const readMap = {};
    myMem.forEach(m => { readMap[m.conversation_id] = m.last_read_at || '1970-01-01T00:00:00Z'; });

    const [{ data: cs }, { data: allMem }] = await Promise.all([
      sb.from('chat_conversations').select('*').in('id', convIds).order('updated_at', { ascending: false }),
      sb.from('chat_members').select('conversation_id,user_id').in('conversation_id', convIds)
    ]);

    const convRows = cs || [];
    const memMap = {};
    (allMem || []).forEach(r => { (memMap[r.conversation_id] = memMap[r.conversation_id] || []).push(r.user_id); });

    // Phát hiện cột preview mới trên chat_conversations (chạy được cả trước và sau SQL migration)
    if (hasPreviewCols === null && convRows.length) {
      hasPreviewCols = Object.prototype.hasOwnProperty.call(convRows[0], 'last_message_at');
    }

    const lastMap = {};
    const unreadMap = {};
    const freshArrivals = [];

    if (hasPreviewCols) {
      // Dùng preview trực tiếp từ chat_conversations (không bao giờ mất preview do limit(200) chung!)
      const needUnreadIds = [];
      convRows.forEach(c => {
        if (c.last_message_at) {
          lastMap[c.id] = {
            id: `prev:${c.id}:${c.last_message_at}`,
            conversation_id: c.id,
            sender_id: c.last_message_sender || '',
            body: c.last_message_preview || '',
            created_at: c.last_message_at
          };
          if (Date.parse(c.last_message_at) > Date.parse(readMap[c.id] || 0)) {
            needUnreadIds.push(c.id);
          }
        }
      });
      if (needUnreadIds.length) {
        const minRead = needUnreadIds.reduce((acc, id) => {
          const ts = readMap[id] || '1970-01-01T00:00:00Z';
          return Date.parse(ts) < Date.parse(acc) ? ts : acc;
        }, new Date().toISOString());
        const { data: unreadMsgs } = await sb
          .from('chat_messages')
          .select('id,conversation_id,sender_id,body,created_at')
          .in('conversation_id', needUnreadIds)
          .gt('created_at', minRead)
          .order('created_at', { ascending: false })
          .limit(300);
        (unreadMsgs || []).forEach(msg => {
          if (!lastMap[msg.conversation_id] || Date.parse(msg.created_at) >= Date.parse(lastMap[msg.conversation_id].created_at)) {
            lastMap[msg.conversation_id] = msg;
          }
          const isMine = msg.sender_id === me.id;
          if (!isMine && Date.parse(msg.created_at) > Date.parse(readMap[msg.conversation_id] || 0)) {
            unreadMap[msg.conversation_id] = (unreadMap[msg.conversation_id] || 0) + 1;
          }
          if (initialLoadDone && !lastSeenMsgIds.has(msg.id) && !isMine) freshArrivals.push(msg);
          lastSeenMsgIds.add(msg.id);
        });
      }
    } else {
      // Fallback tương thích schema cũ (chưa chạy SQL migration thêm last_message_*)
      const { data: recentMsgs } = await sb.from('chat_messages').select('*').in('conversation_id', convIds).order('created_at', { ascending: false }).limit(200);
      (recentMsgs || []).forEach(msg => {
        if (!lastMap[msg.conversation_id]) lastMap[msg.conversation_id] = msg;
        const isMine = msg.sender_id === me.id;
        const isAfterRead = Date.parse(msg.created_at) > Date.parse(readMap[msg.conversation_id] || 0);
        if (!isMine && isAfterRead) {
          unreadMap[msg.conversation_id] = (unreadMap[msg.conversation_id] || 0) + 1;
        }
        if (initialLoadDone && !lastSeenMsgIds.has(msg.id) && !isMine) {
          freshArrivals.push(msg);
        }
        lastSeenMsgIds.add(msg.id);
      });
    }

    convs = convRows.map(c => ({
      ...c,
      members: memMap[c.id] || [],
      last_msg: lastMap[c.id] || null,
      unread: unreadMap[c.id] || 0
    }));

    initialLoadDone = true;
    updateBadges();
    refreshOpenViews();

    // Báo tin nhắn mới đến (chỉ tin chưa có trước đó & không phải đang xem trực tiếp)
    freshArrivals.reverse().forEach(onIncomingMessage);
  }

  // Lấy MSG_PAGE_SIZE tin MỚI NHẤT (fix lỗi cũ ascending + limit(120) chỉ lấy 120 tin cũ nhất)
  async function loadMessages(convId) {
    if (!sb || !me || !convId || isOffline()) return msgsByConv.get(convId) || [];
    const { data, error } = await sb
      .from('chat_messages')
      .select('*')
      .eq('conversation_id', convId)
      .order('created_at', { ascending: false })
      .limit(MSG_PAGE_SIZE);
    if (error) return msgsByConv.get(convId) || [];
    const batch = (data || []).slice().reverse();
    batch.forEach(m => lastSeenMsgIds.add(m.id));
    if (!msgsByConv.has(convId) || (msgsByConv.get(convId) || []).length <= MSG_PAGE_SIZE) {
      hasMoreByConv.set(convId, (data || []).length >= MSG_PAGE_SIZE);
    }
    const merged = mergeMsgLists(msgsByConv.get(convId), batch);
    msgsByConv.set(convId, merged);
    return merged;
  }

  // Cursor pagination: tải thêm tin cũ hơn khi bấm nút hoặc cuộn lên đầu
  async function loadOlderMessages(convId) {
    if (!sb || !me || !convId || isOffline()) return false;
    if (!hasMoreByConv.get(convId) || loadingOlderByConv.has(convId)) return false;
    const cur = msgsByConv.get(convId) || [];
    if (!cur.length) return false;
    const oldest = cur[0];
    loadingOlderByConv.add(convId);
    try {
      const { data, error } = await sb
        .from('chat_messages')
        .select('*')
        .eq('conversation_id', convId)
        .lt('created_at', oldest.created_at)
        .order('created_at', { ascending: false })
        .limit(MSG_PAGE_SIZE);
      if (error) return false;
      const older = (data || []).slice().reverse();
      older.forEach(m => lastSeenMsgIds.add(m.id));
      hasMoreByConv.set(convId, (data || []).length >= MSG_PAGE_SIZE);
      msgsByConv.set(convId, mergeMsgLists(older, cur));
      return older.length > 0;
    } finally {
      loadingOlderByConv.delete(convId);
    }
  }

  async function markRead(convId) {
    if (!sb || !me || !convId) return;
    const c = convs.find(x => x.id === convId);
    if (c) c.unread = 0;
    updateBadges();
    await sb.from('chat_members').update({ last_read_at: new Date().toISOString() }).eq('conversation_id', convId).eq('user_id', me.id);
  }

  async function sendMessage(convId, text) {
    const body = String(text || '').trim();
    if (!sb || !me || !convId || !body) return false;
    const { data, error } = await sb.from('chat_messages').insert({ conversation_id: convId, sender_id: me.id, body }).select().single();
    if (error) return false;
    lastSeenMsgIds.add(data.id);
    const arr = msgsByConv.get(convId) || [];
    if (!arr.some(m => m.id === data.id)) arr.push(data);
    msgsByConv.set(convId, arr);
    const c = convs.find(x => x.id === convId);
    if (c) { c.last_msg = data; c.updated_at = data.created_at; }
    convs.sort((a, b) => Date.parse(b.updated_at || 0) - Date.parse(a.updated_at || 0));
    await markRead(convId);
    refreshOpenViews();
    return true;
  }

  async function openDirectWith(otherUserId) {
    if (!sb || !me || !otherUserId || otherUserId === me.id) return '';
    const { data, error } = await sb.rpc('get_or_create_direct_chat', { p_other_id: otherUserId });
    if (error || !data) return '';
    await loadConversations();
    return String(data);
  }

  /* ---------- Tin nhắn mới: nổi icon + preview 5s ---------- */
  function isConvActivelyOpen(convId) {
    const full = document.getElementById('chatFullDlg');
    if (full && full.open && activeFullConvId === convId && document.visibilityState === 'visible') return true;
    if (openMinis.some(w => w.convId === convId) && document.visibilityState === 'visible') return true;
    return false;
  }

  function triggerPeek(convId, msg) {
    const c = convs.find(x => x.id === convId);
    const info = convDisplay(c);
    const sender = userById(msg.sender_id);
    const senderName = (c && c.kind === 'group')
      ? `${(sender && sender.display_name) || 'Ai đó'} · ${info.name}`
      : info.name;

    // Không trùng nếu đang mở sẵn cửa sổ mini
    let entry = minBubbles.find(b => b.convId === convId);
    if (!entry) {
      entry = { convId, peekTimer: 0, peekText: '', peekSender: '' };
      minBubbles.push(entry);
    }
    clearTimeout(entry.peekTimer);
    entry.peekText = msg.body || '';
    entry.peekSender = senderName;
    entry.peeking = true;
    renderMiniStack();

    entry.peekTimer = setTimeout(() => {
      entry.peeking = false;
      const el = document.querySelector(`.mb-wrap[data-conv="${convId}"] .mb-peek`);
      if (el) {
        el.classList.add('out');
        setTimeout(() => { renderMiniStack(); }, 220);
      } else {
        renderMiniStack();
      }
    }, PEEK_MS);
  }

  async function onIncomingMessage(msg) {
    if (!msg || !msg.conversation_id) return;
    const convId = msg.conversation_id;
    // Cập nhật mảng tin nhắn cục bộ
    const arr = msgsByConv.get(convId) || [];
    if (!arr.some(m => m.id === msg.id)) { arr.push(msg); msgsByConv.set(convId, arr); }

    let c = convs.find(x => x.id === convId);
    if (!c) { await loadConversations(); c = convs.find(x => x.id === convId); }
    if (!c) return;
    c.last_msg = msg;
    c.updated_at = msg.created_at;
    convs.sort((a, b) => Date.parse(b.updated_at || 0) - Date.parse(a.updated_at || 0));

    if (msg.sender_id === me.id) { refreshOpenViews(); return; }

    playZaloChime();

    if (isConvActivelyOpen(convId)) {
      await markRead(convId);
      refreshOpenViews();
    } else {
      c.unread = (Number(c.unread) || 0) + 1;
      updateBadges();
      refreshOpenViews();
      triggerPeek(convId, msg);
    }
  }

  /* ---------- Render bong bóng tin nhắn dùng chung ---------- */
  function renderMessagesHtml(convId) {
    const list = msgsByConv.get(convId) || [];
    const c = convs.find(x => x.id === convId);
    const isGroup = c && c.kind === 'group';
    if (!list.length) return `<div class="cf-empty">Hãy gửi lời chào đầu tiên!</div>`;
    const moreBtn = hasMoreByConv.get(convId)
      ? `<button type="button" class="hc-load-more" data-load-older="${esc(convId)}">${loadingOlderByConv.has(convId) ? 'Đang tải...' : 'Tải tin cũ hơn'}</button>`
      : '';
    return moreBtn + list.map(m => {
      const mine = me && m.sender_id === me.id;
      const u = userById(m.sender_id);
      return `<div class="hc-msg-row ${mine ? 'me' : 'other'}">
        ${(!mine && isGroup) ? `<div class="hc-sender" style="--sc:${getRoleColor(u && u.role)}">${esc((u && u.display_name) || 'Thành viên')}</div>` : ''}
        <div class="hc-bub">${esc(m.body)}</div>
        <div class="hc-time">${esc(fmtTime(m.created_at))}</div>
      </div>`;
    }).join('');
  }

  function bindMsgBoxPaging(box, convId) {
    if (!box) return;
    const triggerOlder = async () => {
      if (!hasMoreByConv.get(convId) || loadingOlderByConv.has(convId)) return;
      const prevH = box.scrollHeight;
      const prevTop = box.scrollTop;
      const loaded = await loadOlderMessages(convId);
      if (loaded) {
        box.innerHTML = renderMessagesHtml(convId);
        box.dataset.sig = msgsSignature(convId);
        box.scrollTop = Math.max(0, box.scrollHeight - prevH + prevTop);
        bindMsgBoxPaging(box, convId);
      } else {
        const b = box.querySelector('[data-load-older]');
        if (b) b.remove();
      }
    };
    const btn = box.querySelector('[data-load-older]');
    if (btn) btn.onclick = triggerOlder;
    if (!box._hcScrollBound) {
      box._hcScrollBound = true;
      box.addEventListener('scroll', () => {
        if (box.scrollTop < 36) triggerOlder();
      }, { passive: true });
    }
  }

  /* ---------- Cửa sổ chat rút gọn (mỗi cửa sổ 1 người/nhóm) ---------- */
  function ensureMiniContainers() {
    let area = document.getElementById('miniChatArea');
    if (!area) {
      area = document.createElement('div');
      area.id = 'miniChatArea';
      document.body.appendChild(area);
    }
    let stack = document.getElementById('miniChatStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'miniChatStack';
      document.body.appendChild(stack);
    }
    return { area, stack };
  }

  function maxOpenMiniWindows() {
    const avail = window.innerWidth - 92;
    if (window.innerWidth <= 680) return 1;
    return Math.max(1, Math.floor(avail / (MINI_W + MINI_GAP)));
  }

  function fitMiniWindows() {
    const maxN = maxOpenMiniWindows();
    while (openMinis.length > maxN) {
      const oldest = openMinis.shift();
      if (!minBubbles.some(b => b.convId === oldest.convId)) {
        minBubbles.push({ convId: oldest.convId, peekTimer: 0, peeking: false, peekText: '', peekSender: '' });
      }
    }
  }

  function ensureBubble(convId) {
    let entry = minBubbles.find(b => b.convId === convId);
    if (!entry) {
      entry = { convId, peekTimer: 0, peeking: false, peekText: '', peekSender: '' };
      minBubbles.push(entry);
    }
    return entry;
  }

  async function openMiniWindow(convId) {
    if (!me) { if (window.HubAuth) window.HubAuth.openAuthModal('login'); return; }
    // GIỮ nguyên icon bubble trong #miniChatStack (chỉ tắt peek text nếu đang hiện)
    const entry = ensureBubble(convId);
    clearTimeout(entry.peekTimer);
    entry.peeking = false;

    const existing = openMinis.findIndex(w => w.convId === convId);
    if (existing >= 0) {
      const [item] = openMinis.splice(existing, 1);
      openMinis.push(item);
    } else {
      openMinis.push({ convId });
    }
    fitMiniWindows();
    // Mở ngay lập tức (0ms lag) bằng dữ liệu cache, tải tin mới chạy nền
    renderMiniArea();
    renderMiniStack();
    const inp = document.querySelector(`.mc-win[data-conv="${convId}"] .mc-in`);
    if (inp) inp.focus();
    await loadMessages(convId);
    await markRead(convId);
    refreshOpenViews();
  }

  function minimizeMini(convId) {
    const i = openMinis.findIndex(w => w.convId === convId);
    if (i >= 0) openMinis.splice(i, 1);
    ensureBubble(convId);
    renderMiniArea();
    renderMiniStack();
  }

  function toggleMiniFromBubble(convId) {
    if (openMinis.some(w => w.convId === convId)) minimizeMini(convId);
    else openMiniWindow(convId);
  }

  function closeMini(convId) {
    const i = openMinis.findIndex(w => w.convId === convId);
    if (i >= 0) openMinis.splice(i, 1);
    const bi = minBubbles.findIndex(b => b.convId === convId);
    if (bi >= 0) { clearTimeout(minBubbles[bi].peekTimer); minBubbles.splice(bi, 1); }
    renderMiniArea();
    renderMiniStack();
  }

  function msgsSignature(convId) {
    const list = msgsByConv.get(convId) || [];
    const first = list.length ? list[0].id : '';
    const last = list.length ? list[list.length - 1].id : '';
    return `${list.length}:${first}:${last}:${hasMoreByConv.get(convId) ? 1 : 0}`;
  }

  /* Cập nhật DOM theo key — KHÔNG xóa/tạo lại node cũ nên hết hẳn giật giật */
  function renderMiniArea() {
    const { area } = ensureMiniContainers();
    const wantIds = new Set(openMinis.map(w => w.convId));

    // Xóa các cửa sổ đã đóng
    [...area.querySelectorAll('.mc-win')].forEach(node => {
      if (!wantIds.has(node.dataset.conv)) node.remove();
    });

    openMinis.forEach(({ convId }) => {
      const c = convs.find(x => x.id === convId);
      const info = convDisplay(c);
      const sig = msgsSignature(convId);
      let win = area.querySelector(`.mc-win[data-conv="${convId}"]`);
      if (!win) {
        win = document.createElement('section');
        win.className = 'mc-win entering';
        win.dataset.conv = convId;
        win.setAttribute('aria-label', info.name);
        win.innerHTML = `
          <div class="mc-h">
            <div class="mc-h-id" data-expand="${convId}" title="Mở rộng">
              ${chatAvHtml(info.other, { sm: true, online: info.online, color: info.color, init: info.init, isGroup: info.isGroup })}
              <div style="min-width:0">
                <div class="mc-h-name">${esc(info.name)}</div>
                <div class="mc-h-sub">${esc(info.sub)}</div>
              </div>
            </div>
            <div class="mc-h-acts">
              <button type="button" class="mc-btn" data-min="${convId}" title="Thu nhỏ">−</button>
              <button type="button" class="mc-btn x" data-close="${convId}" title="Đóng">×</button>
            </div>
          </div>
          <div class="mc-msgs"></div>
          <form class="mc-comp" data-send="${convId}">
            <input class="mc-in" placeholder="Nhắn tin...">
            <button type="submit" class="mc-send" aria-label="Gửi">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/></svg>
            </button>
          </form>`;
        win.addEventListener('animationend', () => win.classList.remove('entering'), { once: true });
        win.querySelector('[data-min]').onclick = () => minimizeMini(convId);
        win.querySelector('[data-close]').onclick = () => closeMini(convId);
        win.querySelector('[data-expand]').onclick = () => openFullChat(convId);
        const f = win.querySelector('form[data-send]');
        const miniInp = f.querySelector('.mc-in');
        miniInp.addEventListener('input', () => { if (miniInp.value.trim()) sendTyping(convId); });
        f.onsubmit = async ev => {
          ev.preventDefault();
          const txt = miniInp.value.trim();
          if (!txt) return;
          miniInp.value = '';
          await sendMessage(convId, txt);
        };
        const box = win.querySelector('.mc-msgs');
        box.innerHTML = renderMessagesHtml(convId);
        box.dataset.sig = sig;
        bindMsgBoxPaging(box, convId);
        area.appendChild(win);
        box.scrollTop = box.scrollHeight;
      } else {
        // Cập nhật êm phần header + tin nhắn nếu có thay đổi, giữ nguyên input & vị trí!
        const av = win.querySelector('.hc-av');
        if (av) av.classList.toggle('on', info.online);
        const nm = win.querySelector('.mc-h-name');
        if (nm && nm.textContent !== info.name) nm.textContent = info.name;
        const sbEl = win.querySelector('.mc-h-sub');
        const typTxt = getTypingText(convId);
        const subTxt = typTxt || info.sub;
        if (sbEl) {
          if (sbEl.textContent !== subTxt) sbEl.textContent = subTxt;
          sbEl.classList.toggle('hc-typing', !!typTxt);
        }
        const box = win.querySelector('.mc-msgs');
        if (box && box.dataset.sig !== sig) {
          const prevH = box.scrollHeight;
          const nearBot = box.scrollHeight - box.scrollTop - box.clientHeight < 70;
          box.innerHTML = renderMessagesHtml(convId);
          box.dataset.sig = sig;
          bindMsgBoxPaging(box, convId);
          if (nearBot) box.scrollTop = box.scrollHeight;
          else if (box.scrollTop < 60 && box.scrollHeight > prevH) box.scrollTop += (box.scrollHeight - prevH);
        }
        // Sắp đúng thứ tự (cửa sổ mới nhất bên phải) mà không hủy DOM
        if (area.lastElementChild !== win) area.appendChild(win);
      }
    });
  }

  function renderMiniStack() {
    const { stack } = ensureMiniContainers();
    if (!me) { stack.innerHTML = ''; return; }
    const wantIds = new Set(minBubbles.map(b => b.convId));

    // Xóa bubble đã đóng hẳn
    [...stack.querySelectorAll('.mb-wrap')].forEach(node => {
      if (!wantIds.has(node.dataset.conv)) node.remove();
    });

    minBubbles.forEach(b => {
      const c = convs.find(x => x.id === b.convId);
      const info = convDisplay(c);
      const unread = (c && Number(c.unread)) || 0;
      const uTxt = unread > 99 ? '99+' : String(unread);
      const isOpen = openMinis.some(w => w.convId === b.convId);

      const avHtml = (!info.isGroup && window.HubAuth && typeof window.HubAuth.avatarWithFrameHtml === 'function')
        ? window.HubAuth.avatarWithFrameHtml(info.other || {}, 46, { fallbackRandom: true })
        : `<span class="mb-init" style="width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:var(--mt-sub-alt);border:2px solid color-mix(in srgb,${info.color} 78%,transparent)">${esc(info.init)}</span>`;

      let wrap = stack.querySelector(`.mb-wrap[data-conv="${b.convId}"]`);
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'mb-wrap';
        wrap.dataset.conv = b.convId;
        wrap.style.setProperty('--ac', info.color);
        wrap.innerHTML = `
          <button type="button" class="mb-btn entering" data-toggle="${b.convId}" title="${esc(info.name)}">
            <span class="mb-av">${avHtml}</span>
            <span class="hc-badge" hidden>0</span>
          </button>
          <button type="button" class="mb-close" data-drop="${b.convId}" aria-label="Đóng">×</button>`;
        const btn = wrap.querySelector('.mb-btn');
        btn.addEventListener('animationend', () => btn.classList.remove('entering'), { once: true });
        btn.onclick = () => toggleMiniFromBubble(b.convId);
        wrap.querySelector('.mb-close').onclick = e => { e.stopPropagation(); closeMini(b.convId); };
        stack.appendChild(wrap);
      } else {
        wrap.style.setProperty('--ac', info.color);
      }

      const btn = wrap.querySelector('.mb-btn');
      btn.classList.toggle('is-open', isOpen);
      btn.title = info.name;
      const avEl = btn.querySelector('.mb-av');
      if (avEl) avEl.innerHTML = avHtml;
      const badge = btn.querySelector('.hc-badge');
      badge.textContent = uTxt;
      badge.hidden = unread <= 0;

      // Bong bóng xem trước 5s cạnh icon (chỉ tạo/xóa phần peek, KHÔNG chạm vào icon!)
      let peekEl = wrap.querySelector('.mb-peek');
      if (b.peeking) {
        if (!peekEl) {
          peekEl = document.createElement('div');
          peekEl.className = 'mb-peek';
          peekEl.innerHTML = `<b></b><span></span>`;
          peekEl.onclick = () => openMiniWindow(b.convId);
          wrap.insertBefore(peekEl, btn);
        }
        peekEl.classList.remove('out');
        peekEl.querySelector('b').textContent = b.peekSender || info.name;
        peekEl.querySelector('span').textContent = b.peekText || '';
      } else if (peekEl && !peekEl.classList.contains('out')) {
        peekEl.remove();
      }
    });
  }

  /* ---------- Popup Chat đầy đủ kiểu Messenger ---------- */
  function ensureFullDialog() {
    let dlg = document.getElementById('chatFullDlg');
    if (dlg) return dlg;
    dlg = document.createElement('dialog');
    dlg.id = 'chatFullDlg';
    dlg.innerHTML = `<div class="cf-shell" id="cfShell"></div>`;
    dlg.addEventListener('click', e => {
      if (e.target === dlg) dlg.close();
    });
    document.body.appendChild(dlg);
    return dlg;
  }

  async function openFullChat(selectConvId) {
    if (!me) { if (window.HubAuth) window.HubAuth.openAuthModal('login'); return; }
    const dlg = ensureFullDialog();
    if (selectConvId) activeFullConvId = selectConvId;
    else if (!activeFullConvId && convs.length) activeFullConvId = convs[0].id;
    // Mở ngay lập tức (0ms lag) bằng dữ liệu đã cache, không chờ mạng!
    paintFullChat(!!selectConvId);
    if (!dlg.open) dlg.showModal();
    // Đồng bộ ngầm rồi cập nhật êm
    Promise.all([loadUsers(), loadConversations()]).then(async () => {
      if (!activeFullConvId && convs.length) activeFullConvId = convs[0].id;
      if (activeFullConvId) {
        await loadMessages(activeFullConvId);
        if (dlg.open) await markRead(activeFullConvId);
      }
      if (dlg.open) refreshOpenViews();
    });
  }

  function paintFullChat(mobileShowThread) {
    const dlg = document.getElementById('chatFullDlg');
    if (!dlg) return;
    const shell = dlg.querySelector('#cfShell');
    const prevDraft = (shell.querySelector('#cfInput') || {}).value || '';
    const q = fullQuery.trim().toLowerCase();

    const convRows = convs
      .filter(c => !q || convDisplay(c).name.toLowerCase().includes(q))
      .map(c => {
        const info = convDisplay(c);
        const lm = c.last_msg;
        const lastTxt = lm ? ((lm.sender_id === me.id ? 'Bạn: ' : '') + lm.body) : info.sub;
        const u = Number(c.unread) || 0;
        return `<div class="cf-row ${c.id === activeFullConvId ? 'active' : ''} ${u > 0 ? 'unread' : ''}" data-sel-conv="${c.id}">
          ${chatAvHtml(info.other, { online: info.online, color: info.color, init: info.init, isGroup: info.isGroup })}
          <div class="cf-row-mid">
            <div class="cf-row-top">
              <span class="cf-row-name">${esc(info.name)}</span>
              <span class="cf-row-time">${esc(lm ? fmtTime(lm.created_at) : '')}</span>
            </div>
            <div class="cf-row-last">${esc(lastTxt)}</div>
          </div>
          <div class="cf-row-acts">
            <button type="button" class="cf-mini-btn" data-pop-mini="${c.id}" title="Mở cửa sổ nhỏ" aria-label="Mở cửa sổ nhỏ">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
            </button>
            ${u > 0 ? `<span class="hc-menu-badge">${u > 99 ? '99+' : u}</span>` : ''}
          </div>
        </div>`;
      }).join('');

    const peopleRows = users
      .filter(u => u.id !== me.id && (!q || (u.display_name || '').toLowerCase().includes(q)))
      .map(u => {
        const col = getRoleColor(u.role);
        return `<button type="button" class="cf-row" data-dm-user="${u.id}">
          ${chatAvHtml(u, { online: isOnline(u), color: col, init: initialOf(u.display_name) })}
          <div class="cf-row-mid">
            <div class="cf-row-name">${esc(u.display_name || '—')}</div>
            <div class="cf-row-last">${isOnline(u) ? 'Đang Hoạt Động' : 'Ngoại Tuyến'}</div>
          </div>
        </button>`;
      }).join('');

    const activeConv = convs.find(c => c.id === activeFullConvId) || null;
    const activeInfo = activeConv ? convDisplay(activeConv) : null;

    shell.classList.toggle('show-thread', !!(mobileShowThread && activeConv));
    const activeTyp = activeConv ? getTypingText(activeConv.id) : '';
    const activeSubTxt = activeTyp || (activeInfo ? activeInfo.sub : '');
    shell.innerHTML = `
      <aside class="cf-side">
        <div class="cf-side-h">
          <h2>Tin Nhắn</h2>
          <div class="cf-side-acts">
            <button type="button" class="cf-icon-btn" id="cfNewGrp" title="Tạo nhóm chat">+ Nhóm</button>
            <button type="button" class="cf-icon-btn" id="cfSideClose" aria-label="Đóng">×</button>
          </div>
        </div>
        <div class="cf-tabs">
          <button type="button" class="au-txt ${fullTab === 'chats' ? 'on' : ''}" data-cftab="chats">Cuộc Trò Chuyện</button>
          <button type="button" class="au-txt ${fullTab === 'people' ? 'on' : ''}" data-cftab="people">Mọi Người</button>
        </div>
        <input class="cf-search" id="cfSearch" placeholder="Tìm người hoặc nhóm..." value="${esc(fullQuery)}">
        <div class="cf-list">
          ${schemaMissing ? `<div class="cf-empty">Chưa tạo bảng Chat trên Supabase.<br>Chạy mục 9 trong supabase-schema.sql.</div>` : (fullTab === 'chats' ? (convRows || `<div class="cf-empty">Chưa có cuộc trò chuyện nào.</div>`) : (peopleRows || `<div class="cf-empty">Không tìm thấy người dùng.</div>`))}
        </div>
      </aside>
      <section class="cf-main">
        ${activeConv ? `
          <div class="cf-main-h">
            <div class="cf-main-id">
              <button type="button" class="cf-back" id="cfBack" aria-label="Quay lại">←</button>
              ${chatAvHtml(activeInfo.other, { sm: true, online: activeInfo.online, color: activeInfo.color, init: activeInfo.init, isGroup: activeInfo.isGroup })}
              <div style="min-width:0">
                <div class="cf-main-name">${esc(activeInfo.name)}</div>
                <div class="cf-main-sub ${activeTyp ? 'hc-typing' : ''}" id="cfMainSub">${esc(activeSubTxt)}</div>
              </div>
            </div>
            <div class="cf-main-acts">
              <button type="button" class="cf-icon-btn" id="cfPopMini" title="Thu sang cửa sổ chat nhỏ">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
                <span>Thu Nhỏ</span>
              </button>
              <button type="button" class="au-x" id="cfClose" aria-label="Đóng">×</button>
            </div>
          </div>
          <div class="cf-msgs" id="cfMsgs" data-sig="${esc(msgsSignature(activeConv.id))}">${renderMessagesHtml(activeConv.id)}</div>
          <form class="cf-comp" id="cfComp">
            <textarea class="cf-in" id="cfInput" rows="1" placeholder="Nhập tin nhắn...">${esc(prevDraft)}</textarea>
            <button type="submit" class="cf-send" aria-label="Gửi">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/></svg>
            </button>
          </form>
        ` : `
          <div class="cf-main-h"><span></span><button type="button" class="au-x" id="cfClose" aria-label="Đóng">×</button></div>
          <div class="cf-empty">Chọn một người hoặc nhóm để bắt đầu trò chuyện.</div>
        `}
      </section>`;

    const msgsBox = shell.querySelector('#cfMsgs');
    if (msgsBox && activeConv) {
      msgsBox.scrollTop = msgsBox.scrollHeight;
      bindMsgBoxPaging(msgsBox, activeConv.id);
    }
    shell.querySelector('#cfClose').onclick = () => dlg.close();
    shell.querySelector('#cfSideClose').onclick = () => dlg.close();
    const popBtn = shell.querySelector('#cfPopMini');
    if (popBtn && activeConv) {
      popBtn.onclick = () => { dlg.close(); openMiniWindow(activeConv.id); };
    }
    shell.querySelectorAll('[data-pop-mini]').forEach(b => {
      b.onclick = e => {
        e.stopPropagation();
        dlg.close();
        openMiniWindow(b.dataset.popMini);
      };
    });
    const backBtn = shell.querySelector('#cfBack');
    if (backBtn) backBtn.onclick = () => shell.classList.remove('show-thread');
    shell.querySelectorAll('[data-cftab]').forEach(b => {
      b.onclick = () => { fullTab = b.dataset.cftab; paintFullChat(false); };
    });
    const search = shell.querySelector('#cfSearch');
    search.oninput = () => {
      fullQuery = search.value;
      const pos = search.selectionStart;
      paintFullChat(shell.classList.contains('show-thread'));
      const ns = shell.querySelector('#cfSearch');
      if (ns) { ns.focus(); try { ns.setSelectionRange(pos, pos); } catch {} }
    };
    shell.querySelectorAll('[data-sel-conv]').forEach(b => {
      b.onclick = async () => {
        activeFullConvId = b.dataset.selConv;
        await loadMessages(activeFullConvId);
        await markRead(activeFullConvId);
        paintFullChat(true);
        const inp = shell.querySelector('#cfInput');
        if (inp) inp.focus();
      };
    });
    shell.querySelectorAll('[data-dm-user]').forEach(b => {
      b.onclick = async () => {
        const cid = await openDirectWith(b.dataset.dmUser);
        if (!cid) return;
        fullTab = 'chats';
        activeFullConvId = cid;
        await loadMessages(cid);
        await markRead(cid);
        paintFullChat(true);
      };
    });
    shell.querySelector('#cfNewGrp').onclick = () => openCreateGroupModal(dlg);
    const comp = shell.querySelector('#cfComp');
    if (comp) {
      const inp = shell.querySelector('#cfInput');
      inp.oninput = () => { if (inp.value.trim()) sendTyping(activeFullConvId); };
      inp.onkeydown = e => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); comp.requestSubmit(); }
      };
      comp.onsubmit = async ev => {
        ev.preventDefault();
        const txt = inp.value.trim();
        if (!txt) return;
        inp.value = '';
        await sendMessage(activeFullConvId, txt);
      };
    }
  }

  function openCreateGroupModal(hostDlg) {
    const old = hostDlg.querySelector('.cf-grp-ov');
    if (old) old.remove();
    const ov = document.createElement('div');
    ov.className = 'cf-grp-ov';
    const candidates = users.filter(u => u.id !== me.id);
    ov.innerHTML = `
      <form class="cf-grp-box">
        <div style="font-weight:700;color:var(--mt-text)">Tạo Nhóm Chat</div>
        <label class="au-f">Tên Nhóm
          <input id="cgName" required maxlength="60" placeholder="Ví dụ: Ôn XSTK GK2">
        </label>
        <div class="au-f">Thành Viên
          <div class="cf-grp-list">
            ${candidates.map(u => `<label class="nt-tgt-row">
              <input type="checkbox" value="${u.id}">
              <span>${esc(u.display_name || '—')}</span>
            </label>`).join('') || '<div class="au-msg">Chưa có thành viên khác.</div>'}
          </div>
        </div>
        <div class="au-msg err" id="cgErr"></div>
        <div style="display:flex;justify-content:flex-end;gap:14px">
          <button type="button" class="au-txt" id="cgCancel">Hủy</button>
          <button type="submit" class="au-txt pri">Tạo Nhóm</button>
        </div>
      </form>`;
    hostDlg.appendChild(ov);
    ov.querySelector('#cgCancel').onclick = () => ov.remove();
    ov.querySelector('form').onsubmit = async ev => {
      ev.preventDefault();
      const title = ov.querySelector('#cgName').value.trim();
      const ids = [...ov.querySelectorAll('input[type="checkbox"]:checked')].map(c => c.value);
      const { data, error } = await sb.rpc('create_group_chat', { p_title: title, p_member_ids: ids });
      if (error || !data) { ov.querySelector('#cgErr').textContent = (error && error.message) || 'Không tạo được nhóm.'; return; }
      ov.remove();
      await loadConversations();
      fullTab = 'chats';
      activeFullConvId = String(data);
      await loadMessages(activeFullConvId);
      paintFullChat(true);
    };
  }

  function refreshOpenViews() {
    const dlg = document.getElementById('chatFullDlg');
    if (dlg && dlg.open) {
      const shell = dlg.querySelector('#cfShell');
      const activeInp = document.activeElement && document.activeElement.id === 'cfInput';
      if (activeInp && activeFullConvId) {
        const subEl = shell.querySelector('#cfMainSub');
        const activeConv = convs.find(c => c.id === activeFullConvId);
        if (subEl && activeConv) {
          const typTxt = getTypingText(activeFullConvId);
          const subTxt = typTxt || convDisplay(activeConv).sub;
          if (subEl.textContent !== subTxt) subEl.textContent = subTxt;
          subEl.classList.toggle('hc-typing', !!typTxt);
        }
        const msgsBox = shell.querySelector('#cfMsgs');
        const sig = msgsSignature(activeFullConvId);
        if (msgsBox && msgsBox.dataset.sig !== sig) {
          const prevH = msgsBox.scrollHeight;
          const nearBot = msgsBox.scrollHeight - msgsBox.scrollTop - msgsBox.clientHeight < 60;
          msgsBox.innerHTML = renderMessagesHtml(activeFullConvId);
          msgsBox.dataset.sig = sig;
          bindMsgBoxPaging(msgsBox, activeFullConvId);
          if (nearBot) msgsBox.scrollTop = msgsBox.scrollHeight;
          else if (msgsBox.scrollTop < 60 && msgsBox.scrollHeight > prevH) msgsBox.scrollTop += (msgsBox.scrollHeight - prevH);
        }
      } else {
        paintFullChat(shell.classList.contains('show-thread'));
      }
    }
    if (openMinis.length) renderMiniArea();
    renderMiniStack();
  }

  /* ---------- Flyout menu "Tin nhắn" bên cạnh menu Tùy chọn ---------- */
  function ensureFlyout() {
    let f = document.getElementById('vChatFlyout');
    if (f) return f;
    f = document.createElement('div');
    f.id = 'vChatFlyout';
    f.hidden = true;
    document.body.appendChild(f);
    f.addEventListener('mouseenter', () => clearTimeout(flyoutHideTimer));
    f.addEventListener('mouseleave', () => {
      flyoutHideTimer = setTimeout(() => hideFlyout(), 180);
    });
    return f;
  }

  function hideFlyout() {
    const f = document.getElementById('vChatFlyout');
    if (!f) return;
    f.classList.remove('on');
    setTimeout(() => { if (!f.classList.contains('on')) f.hidden = true; }, 160);
  }

  async function showFlyout(anchorEl) {
    if (!me) {
      const f = ensureFlyout();
      f.innerHTML = `<div class="hcf-head"><span>Tin Nhắn</span></div><div class="hcf-empty">Đăng nhập để nhắn tin.<br><button type="button" class="au-txt pri" id="hcfLogin" style="margin-top:8px">Đăng Nhập</button></div>`;
      f.querySelector('#hcfLogin').onclick = () => {
        hideFlyout();
        const hm = document.getElementById('hmenu'); if (hm) hm.classList.remove('on');
        if (window.HubAuth) window.HubAuth.openAuthModal('login');
      };
      positionAndOpenFlyout(f, anchorEl);
      return;
    }
    const f = ensureFlyout();
    const convHtml = convs.map(c => {
      const info = convDisplay(c);
      const u = Number(c.unread) || 0;
      return `<button type="button" class="hcf-item" data-fly-conv="${c.id}">
        ${chatAvHtml(info.other, { sm: true, online: info.online, color: info.color, init: info.init, isGroup: info.isGroup })}
        <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.81rem">${esc(info.name)}</span>
        ${u > 0 ? `<span class="hc-menu-badge">${u > 99 ? '99+' : u}</span>` : ''}
      </button>`;
    }).join('');

    const dmPeers = new Set();
    convs.forEach(c => { if (c.kind === 'direct') (c.members || []).forEach(id => { if (id !== me.id) dmPeers.add(id); }); });
    const otherUsersHtml = users.filter(u => u.id !== me.id && !dmPeers.has(u.id)).map(u => {
      const col = getRoleColor(u.role);
      return `<button type="button" class="hcf-item" data-fly-user="${u.id}">
        ${chatAvHtml(u, { sm: true, online: isOnline(u), color: col, init: initialOf(u.display_name) })}
        <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.81rem">${esc(u.display_name || '—')}</span>
      </button>`;
    }).join('');

    f.innerHTML = `<div class="hcf-head"><span>Tin Nhắn</span><button type="button" class="au-txt" id="hcfOpenFull" style="font-size:.7rem;padding:0">Mở Rộng</button></div>
      <div class="hcf-list">
        ${schemaMissing ? `<div class="hcf-empty">Chưa chạy SQL mục 9.</div>` : ((convHtml + otherUsersHtml) || `<div class="hcf-empty">Chưa có người dùng.</div>`)}
      </div>`;
    f.querySelector('#hcfOpenFull').onclick = () => {
      hideFlyout();
      const hm = document.getElementById('hmenu'); if (hm) hm.classList.remove('on');
      openFullChat();
    };
    f.querySelectorAll('[data-fly-conv]').forEach(b => {
      b.onclick = () => {
        hideFlyout();
        const hm = document.getElementById('hmenu'); if (hm) hm.classList.remove('on');
        openMiniWindow(b.dataset.flyConv);
      };
    });
    f.querySelectorAll('[data-fly-user]').forEach(b => {
      b.onclick = async () => {
        hideFlyout();
        const hm = document.getElementById('hmenu'); if (hm) hm.classList.remove('on');
        const cid = await openDirectWith(b.dataset.flyUser);
        if (cid) openMiniWindow(cid);
      };
    });
    positionAndOpenFlyout(f, anchorEl);
  }

  function positionAndOpenFlyout(f, anchorEl) {
    f.hidden = false;
    const r = anchorEl.getBoundingClientRect();
    const fw = 258;
    const left = r.left - fw - 8 >= 8 ? r.left - fw - 8 : Math.min(window.innerWidth - fw - 8, r.right + 8);
    const top = Math.max(8, Math.min(window.innerHeight - 360, r.top - 12));
    f.style.left = `${left}px`;
    f.style.top = `${top}px`;
    requestAnimationFrame(() => f.classList.add('on'));
  }

  /* ---------- Realtime (Messages + Presence + Typing Broadcast) ---------- */
  function sendTyping(convId) {
    if (!presenceSub || !me || !convId || isOffline()) return;
    const now = Date.now();
    if (now - (typingLastSent.get(convId) || 0) < TYPING_SEND_GAP_MS) return;
    typingLastSent.set(convId, now);
    const myInfo = userById(me.id);
    const name = (myInfo && myInfo.display_name) || (me.user_metadata && me.user_metadata.display_name) || 'Ai đó';
    try {
      presenceSub.send({
        type: 'broadcast',
        event: 'typing',
        payload: { conv_id: convId, user_id: me.id, name }
      });
    } catch {}
  }

  function updateTypingSubLabels() {
    if (activeFullConvId) {
      const subEl = document.getElementById('cfMainSub');
      const c = convs.find(x => x.id === activeFullConvId);
      if (subEl && c) {
        const typ = getTypingText(activeFullConvId);
        const txt = typ || convDisplay(c).sub;
        if (subEl.textContent !== txt) subEl.textContent = txt;
        subEl.classList.toggle('hc-typing', !!typ);
      }
    }
    openMinis.forEach(({ convId }) => {
      const sbEl = document.querySelector(`.mc-win[data-conv="${convId}"] .mc-h-sub`);
      const c = convs.find(x => x.id === convId);
      if (sbEl && c) {
        const typ = getTypingText(convId);
        const txt = typ || convDisplay(c).sub;
        if (sbEl.textContent !== txt) sbEl.textContent = txt;
        sbEl.classList.toggle('hc-typing', !!typ);
      }
    });
  }

  function subscribeRealtime() {
    if (!sb || !me) return;
    if (!realtimeSub) {
      try {
        realtimeSub = sb.channel('hub-chat-' + me.id)
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages' }, payload => {
            if (payload && payload.new) onIncomingMessage(payload.new);
          })
          .subscribe();
      } catch {}
    }
    if (!presenceSub) {
      try {
        presenceSub = sb.channel('hub-chat-live', { config: { presence: { key: me.id } } })
          .on('presence', { event: 'sync' }, () => {
            try {
              const st = presenceSub.presenceState() || {};
              onlinePresenceIds = new Set(Object.keys(st));
              refreshOpenViews();
            } catch {}
          })
          .on('broadcast', { event: 'typing' }, ({ payload }) => {
            if (!payload || !payload.conv_id || !payload.user_id || payload.user_id === me.id) return;
            let mp = typingByConv.get(payload.conv_id);
            if (!mp) { mp = new Map(); typingByConv.set(payload.conv_id, mp); }
            mp.set(payload.user_id, { name: payload.name || 'Ai đó', expires: Date.now() + TYPING_TTL_MS });
            updateTypingSubLabels();
            clearTimeout(typingCleanupTimer);
            typingCleanupTimer = setTimeout(updateTypingSubLabels, TYPING_TTL_MS + 100);
          })
          .subscribe(async status => {
            if (status === 'SUBSCRIBED') {
              try { await presenceSub.track({ online_at: new Date().toISOString() }); } catch {}
            }
          });
      } catch {}
    }
  }

  function reconnectRealtime() {
    if (!sb || !me || isOffline()) return;
    unsubscribeRealtime();
    subscribeRealtime();
  }

  function unsubscribeRealtime() {
    clearTimeout(typingCleanupTimer);
    if (realtimeSub && sb) {
      try { sb.removeChannel(realtimeSub); } catch {}
    }
    if (presenceSub && sb) {
      try { sb.removeChannel(presenceSub); } catch {}
    }
    realtimeSub = null;
    presenceSub = null;
    onlinePresenceIds.clear();
    typingByConv.clear();
  }

  function mountUi() {
    if (!document.getElementById('hubChatBtn') && document.getElementById('themeToggle')) {
      const btn = document.createElement('button');
      btn.id = 'hubChatBtn';
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Tin nhắn');
      btn.title = 'Tin nhắn';
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg><span class="hc-badge" id="hubChatBadge" hidden>0</span>`;
      btn.onclick = () => openFullChat();
      document.body.appendChild(btn);
    }

    const hm = document.getElementById('hm');
    if (hm && !document.getElementById('hmChatBadge')) {
      const b = document.createElement('span');
      b.id = 'hmChatBadge';
      b.className = 'hc-badge';
      b.hidden = true;
      hm.appendChild(b);
    }

    const vChatMenu = document.getElementById('vChatMenu');
    if (vChatMenu && !vChatMenu._hcBound) {
      vChatMenu._hcBound = true;
      vChatMenu.addEventListener('mouseenter', () => { clearTimeout(flyoutHideTimer); showFlyout(vChatMenu); });
      vChatMenu.addEventListener('mouseleave', () => { flyoutHideTimer = setTimeout(hideFlyout, 180); });
      vChatMenu.addEventListener('click', e => {
        e.stopPropagation();
        const f = document.getElementById('vChatFlyout');
        if (f && f.classList.contains('on')) hideFlyout();
        else showFlyout(vChatMenu);
      });
    }

    // Tự ẩn flyout khi menu #hmenu đóng
    const hmenu = document.getElementById('hmenu');
    if (hmenu && !hmenu._hcObs) {
      hmenu._hcObs = new MutationObserver(() => {
        if (!hmenu.classList.contains('on')) hideFlyout();
      });
      hmenu._hcObs.observe(hmenu, { attributes: true, attributeFilter: ['class'] });
    }

    ensureMiniContainers();
  }

  async function syncSession() {
    if (!sb) return;
    const { data: { session } } = await sb.auth.getSession();
    const nextUser = (session && session.user) || null;
    if (nextUser && (!me || me.id !== nextUser.id)) {
      me = nextUser;
      initialLoadDone = false;
      lastSeenMsgIds.clear();
      await Promise.all([loadUsers(), loadConversations()]);
      subscribeRealtime();
    } else if (!nextUser && me) {
      me = null;
      users = []; convs = []; msgsByConv.clear(); hasMoreByConv.clear();
      openMinis = []; minBubbles = [];
      initialLoadDone = false;
      unsubscribeRealtime();
      renderMiniArea();
      updateBadges();
    }
  }

  async function init() {
    injectStyle();
    mountUi();
    sb = (window.HubAuth && window.HubAuth.client) || null;
    if (!sb) {
      setTimeout(() => {
        sb = (window.HubAuth && window.HubAuth.client) || null;
        if (sb) { syncSession(); bindAuthEvents(); }
      }, 450);
      return;
    }
    await syncSession();
    bindAuthEvents();
  }

  function bindAuthEvents() {
    if (!sb || bindAuthEvents._done) return;
    bindAuthEvents._done = true;
    sb.auth.onAuthStateChange(async () => { await syncSession(); });
    clearInterval(pollTimer);
    pollTimer = setInterval(() => {
      if (me && document.visibilityState === 'visible' && !isOffline()) {
        pollCount = (pollCount + 1) % USER_POLL_EVERY;
        if (pollCount === 0) loadUsers();
        loadConversations();
        if (openMinis.length) openMinis.forEach(w => loadMessages(w.convId));
      }
    }, POLL_MS);
    window.addEventListener('resize', () => { fitMiniWindows(); renderMiniArea(); });
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && me) {
        reconnectRealtime();
        loadUsers();
        loadConversations();
        if (activeFullConvId) loadMessages(activeFullConvId);
        if (openMinis.length) openMinis.forEach(w => loadMessages(w.convId));
      }
    });
    window.addEventListener('online', () => {
      if (!me) return;
      reconnectRealtime();
      loadUsers();
      loadConversations();
      if (activeFullConvId) loadMessages(activeFullConvId);
      if (openMinis.length) openMinis.forEach(w => loadMessages(w.convId));
    });
  }

  window.HubChat = {
    openFullChat,
    openMiniWindow,
    refresh: () => Promise.all([loadUsers(), loadConversations()])
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
