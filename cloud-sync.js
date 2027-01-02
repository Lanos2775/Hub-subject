/* ==========================================================================
   NaN Hub — cloud-sync.js (local preview build — chưa push)
   - Supabase Auth (đăng nhập bằng tên, đăng ký có email) + đồng bộ cloud
   - Hệ thống Huy hiệu 9 mảnh lắp ráp + Aura riêng cho từng quyền (KHÔNG vệt sáng chéo)
   - Showcase ngang các quyền (bấm vào huy hiệu trong popup tài khoản):
     lăn chuột / kéo / mũi tên để xem từng quyền & hiệu ứng chuyển đổi
   - Màn xuất hiện / đổi quyền tinh tế hợp phong cách Hub (Serika Dark / GitHub Dark)
   - Bảng điều khiển (icon ngoài Hub) + thông báo kiểu thẻ Hub chữ viết tay
   ========================================================================== */
(() => {
  'use strict';

  const META_KEY = 'hub.cloud.meta';
  const PENDING_SYNC_KEY = 'hub.cloud.pending';
  const SYNC_HIST_KEY = 'hub.cloud.history';
  const SEEN_NOTI_KEY = 'hub.noti.seen.v1';
  const RANK_SEEN_PREFIX = 'hub.rank.seen.';
  const SYNC_SKIP = /^(sb-|hub\.cloud\.|hub\.noti\.|hub\.rank\.|supabase\.)/;
  const DEBOUNCE_MS = 1200;
  const NOTI_POLL_MS = 15000;
  const HEARTBEAT_MS = 120000;
  const PRESENCE_MIN_GAP_MS = 90000;
  const ONLINE_WINDOW_MS = 4 * 60 * 1000;

  const NOTI_LEVELS = {
    info: { key: 'info', label: 'Thông Tin', badge: 'Thông Báo Thông Tin', color: 'var(--mt-main)', hex: '#e2b714', bgMix: '6%' },
    update: { key: 'update', label: 'Cập Nhật', badge: 'Cập Nhật Hệ Thống', color: '#34d194', hex: '#34d194', bgMix: '9%' },
    warn: { key: 'warn', label: 'Lưu Ý', badge: 'Lưu Ý Quan Trọng', color: '#f59e0b', hex: '#f59e0b', bgMix: '10%' },
    urgent: { key: 'urgent', label: 'Khẩn Cấp', badge: 'Thông Báo Khẩn Cấp', color: '#f85149', hex: '#f85149', bgMix: '12%' }
  };
  const NOTI_LEVEL_KEYS = ['info', 'update', 'warn', 'urgent'];
  const getNotiMeta = k => NOTI_LEVELS[k] || NOTI_LEVELS.info;

  const SUBJECTS = [
    { id: 'ban-dan', name: 'Vật lý bán dẫn' },
    { id: 'toan-roi-rac', name: 'Toán rời rạc' },
    { id: 'tin-hieu', name: 'Tín hiệu' },
    { id: 'xac-suat-thong-ke', name: 'Xác suất Thống kê' },
    { id: 'triet-hoc', name: 'Triết học' },
    { id: 'phap-luat', name: 'Nhà nước & Pháp luật' },
    { id: 'lap-trinh-nang-cao', name: 'Lập trình nâng cao' }
  ];
  const SUBJECT_KEY_MATCH = {
    'ban-dan': k => k === 'ban-dan.quiz-m.v1' || k.startsWith('ban-dan.') || (k.startsWith('hub_vid_t:') && k.includes('/ban-dan/')),
    'toan-roi-rac': k => k === 'trr.quiz-m.v2' || k.startsWith('trr.') || (k.startsWith('hub_vid_t:') && k.includes('/toan-roi-rac/')),
    'tin-hieu': k => k === 'nhch5' || k === 'nhch5ex' || k.startsWith('tin-hieu.') || (k.startsWith('hub_vid_t:') && k.includes('/tin-hieu/')),
    'xac-suat-thong-ke': k => k.startsWith('xstk.') || (k.startsWith('hub_vid_t:') && k.includes('/xstk/')),
    'triet-hoc': k => k.startsWith('triet-lanos-') || (k.startsWith('hub_vid_t:') && k.includes('/triet-hoc/')),
    'phap-luat': k => k.startsWith('pldc-lanos-') || (k.startsWith('hub_vid_t:') && k.includes('/phap-luat/')),
    'lap-trinh-nang-cao': k => k.startsWith('ltnc-') || (k.startsWith('hub_vid_t:') && k.includes('/ltnc/'))
  };
  const getSubjectName = id => (SUBJECTS.find(s => s.id === id) || {}).name || id || '';
  const subjectIdFromSrc = src => {
    const s = String(src || '');
    if (s.includes('ban-dan')) return 'ban-dan';
    if (s.includes('toan-roi-rac')) return 'toan-roi-rac';
    if (s.includes('tin-hieu')) return 'tin-hieu';
    if (s.includes('xstk')) return 'xac-suat-thong-ke';
    if (s.includes('triet')) return 'triet-hoc';
    if (s.includes('phap-luat')) return 'phap-luat';
    if (s.includes('ltnc')) return 'lap-trinh-nang-cao';
    return '';
  };
  const getCurrentSubjectId = () => {
    if (!document.body || !document.body.classList.contains('viewing')) return '';
    const fr = document.querySelector('#viewer iframe');
    const bySrc = subjectIdFromSrc((fr && fr.getAttribute('src')) || '');
    if (bySrc) return bySrc;
    const h = (location.hash || '').slice(1);
    return SUBJECT_KEY_MATCH[h] ? h : '';
  };
  const filterSnapshotBySubject = (snap, subjId) => {
    const fn = SUBJECT_KEY_MATCH[subjId];
    if (!fn || !snap || typeof snap !== 'object') return {};
    const out = {};
    Object.entries(snap).forEach(([k, v]) => {
      if (!SYNC_SKIP.test(k) && typeof v === 'string' && fn(k)) out[k] = v;
    });
    return out;
  };

  /* Chỉ dùng TÊN QUYỀN — kèm danh sách quyền lợi hiển thị trong Showcase */
  const ROLES = {
    guest: {
      level: 1, key: 'guest', label: 'Khách',
      color: '#c98855', glow: '#f0b177', c1: '#5e351a', c2: '#b87642', c3: '#f5cfa0', g1: '#4c2610', g2: '#f0ad6e',
      perks: ['Xem nội dung công khai theo phân quyền', 'Làm bài luyện tập lưu cục bộ trên máy', 'Đăng ký tài khoản để mở thêm tính năng']
    },
    user: {
      level: 2, key: 'user', label: 'Cấp 1',
      color: '#b9c7d8', glow: '#e4edf7', c1: '#4e5d70', c2: '#a8b8cc', c3: '#f3f7fc', g1: '#35485e', g2: '#dbe9f7',
      perks: ['Đăng nhập bằng tên hoặc Google', 'Đồng bộ tiến độ giữa các thiết bị', 'Nhắn tin chat riêng và chat nhóm']
    },
    contributor: {
      level: 3, key: 'contributor', label: 'Cấp 2',
      color: '#e5b832', glow: '#ffe278', c1: '#7d5408', c2: '#e2b228', c3: '#fff2ab', g1: '#8f5b00', g2: '#ffe47a',
      perks: ['Mở rộng quyền truy cập nội dung theo cấu hình', 'Lưu trữ tiến độ, ghi chú và video đã xem', 'Nhận thông báo sớm về học liệu mới']
    },
    moderator: {
      level: 4, key: 'moderator', label: 'Cấp 3',
      color: '#6ec8f0', glow: '#a4e7ff', c1: '#1d567e', c2: '#5cbbe6', c3: '#e5f9ff', g1: '#176291', g2: '#9ee8ff',
      perks: ['Quyền truy cập nâng cao theo cấu hình Hub', 'Ưu tiên trải nghiệm các bài & công cụ mới', 'Giữ đầy đủ tính năng đồng bộ và chat']
    },
    coordinator: {
      level: 5, key: 'coordinator', label: 'Cộng tác viên',
      color: '#9182ff', glow: '#c4b8ff', c1: '#3d2aa3', c2: '#7e73f7', c3: '#e0f4ff', g1: '#4828b5', g2: '#c5e8ff',
      perks: ['Hỗ trợ đóng góp và rà soát nội dung học tập', 'Truy cập trước các học liệu đang thử nghiệm', 'Quyền hạn mở rộng theo phân quyền của Hub']
    },
    admin: {
      level: 6, key: 'admin', label: 'Điều hành viên',
      color: '#34d194', glow: '#75f5c3', c1: '#0e5e40', c2: '#27b87f', c3: '#fff2a6', g1: '#0a7a51', g2: '#89ffd2',
      perks: ['Mở Bảng điều khiển · tab Thông báo', 'Phát, sửa và hủy thông báo toàn Hub', 'Tùy chỉnh lịch hẹn, môn kích hoạt & đối tượng nhận']
    },
    super_admin: {
      level: 7, key: 'super_admin', label: 'Quản trị viên',
      color: '#f25b3d', glow: '#ff9669', c1: '#7d1510', c2: '#e64c2e', c3: '#ffe180', g1: '#9c1b0e', g2: '#ffcb6b',
      perks: ['Toàn quyền tab Tài Khoản, Thông Báo & Phân Quyền', 'Cấp / hạ quyền, khóa / mở khóa thành viên', 'Bật tắt tính năng và ẩn/khóa môn theo từng cấp bậc']
    },
    owner: {
      level: 8, key: 'owner', label: 'Chủ sở hữu',
      color: '#f2c357', glow: '#ffe794', c1: '#693496', c2: '#eab540', c3: '#b5f6ff', g1: '#9d4edd', g2: '#fff4ad',
      perks: ['Toàn quyền cao nhất không thể bị thay đổi hay khóa', 'Quản lý toàn bộ tài khoản, phân quyền và cấu hình', 'Luôn xem và kiểm tra được mọi nội dung trên Hub']
    }
  };
  const ALL_ROLE_KEYS = ['guest', 'user', 'contributor', 'moderator', 'coordinator', 'admin', 'super_admin', 'owner'];
  const ACTIVE_ROLE_OPTS = ['user', 'contributor', 'moderator', 'coordinator', 'admin', 'super_admin', 'owner'];
  const getRoleMeta = r => ROLES[r] || ROLES.user;
  const isStaffRole = r => ['owner', 'super_admin', 'admin'].includes(r);
  const isAdminRole = r => ['owner', 'super_admin'].includes(r);
  const isOwnerRole = r => r === 'owner';

  const PERM_KEYS = [
    { key: 'enter_page', label: 'Thẻ vào trang' },
    { key: 'watch_video', label: 'Xem video (chung)' },
    { key: 'use_chat', label: 'Chat' },
    { key: 'cloud_sync', label: 'Đồng bộ cloud' }
  ];
  const SUBJECT_FEATURES = {
    'ban-dan': {
      features: [
        { key: 'quiz', label: 'Quiz (Trắc nghiệm & Tự luận)' },
        { key: 'lab', label: 'Phòng thí nghiệm (Lab)' },
        { key: 'video', label: 'Video 3D minh họa' }
      ],
      videos: [
        { id: '0', label: 'Tổng quan · Từ nắm cát đến con chip' },
        { id: '4', label: 'Bài 4 · Lý thuyết lượng tử chất rắn' },
        { id: '5', label: 'Bài 5 · Bán dẫn ở cân bằng' },
        { id: '6', label: 'Bài 6 · Bán dẫn pha tạp' },
        { id: '7', label: 'Bài 7 · Vận chuyển hạt tải' },
        { id: '8', label: 'Bài 8 · Hạt tải dư & lưỡng cực' },
        { id: '9', label: 'Bài 9 · Tiếp giáp p-n' },
        { id: '10', label: 'Bài 10 · Điốt tiếp giáp p-n' },
        { id: '11', label: 'Bài 11 · Kim loại–bán dẫn & dị tiếp giáp' },
        { id: '12', label: 'Bài 12 · MOSFET' },
        { id: '13', label: 'Bài 13 · BJT' }
      ]
    },
    'toan-roi-rac': {
      features: [
        { key: 'quiz', label: 'Quiz Toán rời rạc' }
      ]
    },
    'tin-hieu': {
      features: [
        { key: 'quiz', label: 'Quiz Tín hiệu' },
        { key: 'lab', label: 'Phòng thí nghiệm (Lab)' },
        { key: 'formulas', label: 'Bảng công thức' }
      ]
    },
    'xac-suat-thong-ke': {
      features: [
        { key: 'video', label: 'Video 3D minh họa' },
        { key: 'exam_ck', label: 'Chế độ Ôn Cuối kỳ' },
        { key: 'exam_gk2', label: 'Chế độ Giữa kỳ 2' }
      ]
    },
    'triet-hoc': {
      features: [
        { key: 'quiz', label: 'Quiz & Thi thử 60 câu' },
        { key: 'handbook', label: 'Sổ tay Từ khóa bẫy' },
        { key: 'modern', label: 'Giao diện hiện đại (3 cột)' },
        { key: 'video', label: 'Video bài giảng' }
      ],
      videos: [
        { id: 'b1', label: 'CH.1 · Bài 1 · Vấn đề cơ bản của Triết học' },
        { id: 'b2', label: 'CH.1 · Bài 2 · Triết học Mác – Lênin' },
        { id: 'b3', label: 'CH.2 · Bài 3 · Vật chất, Ý thức & Quan hệ biện chứng' },
        { id: 'b4', label: 'CH.2 · Bài 4 · 2 Nguyên lý & 6 Cặp phạm trù' },
        { id: 'b5', label: 'CH.2 · Bài 5 · 6 Cặp phạm trù (Chuyên sâu)' },
        { id: 'b6', label: 'CH.2 · Bài 6 · Lý luận nhận thức' },
        { id: 'b7', label: 'CH.3 · Bài 7 · Hình thái Kinh tế – Xã hội' }
      ]
    },
    'phap-luat': {
      features: [
        { key: 'quiz', label: 'Quiz & Thi thử 40 câu' },
        { key: 'handbook', label: 'Sổ tay 20 Bẫy Từ Khóa' },
        { key: 'modern', label: 'Giao diện hiện đại (3 cột)' }
      ]
    }
  };
  const PERMS_CACHE_KEY = 'hub.cloud.perms.v1';
  const defaultPerms = () => {
    const roles = {};
    const subject_access = {};
    const subject_features = {};
    const video_access = {};
    ALL_ROLE_KEYS.forEach(rk => {
      roles[rk] = {
        enter_page: true,
        watch_video: true,
        use_chat: rk !== 'guest',
        cloud_sync: rk !== 'guest'
      };
      subject_access[rk] = {};
      subject_features[rk] = {};
      video_access[rk] = {};
      SUBJECTS.forEach(s => {
        subject_access[rk][s.id] = 'show';
        const spec = SUBJECT_FEATURES[s.id];
        if (spec && spec.features) {
          subject_features[rk][s.id] = {};
          spec.features.forEach(f => { subject_features[rk][s.id][f.key] = true; });
        }
        if (spec && spec.videos) {
          video_access[rk][s.id] = {};
          spec.videos.forEach(v => { video_access[rk][s.id][v.id] = 'show'; });
        }
      });
    });
    return { roles, subject_access, subject_features, video_access };
  };
  const normalizePerms = raw => {
    const base = defaultPerms();
    if (!raw || typeof raw !== 'object') return base;
    if (raw.roles && typeof raw.roles === 'object') {
      ALL_ROLE_KEYS.forEach(rk => {
        if (rk === 'owner') {
          base.roles.owner = { enter_page: true, watch_video: true, use_chat: true, cloud_sync: true };
          return;
        }
        const src = raw.roles[rk];
        if (src && typeof src === 'object') {
          PERM_KEYS.forEach(({ key }) => {
            if (typeof src[key] === 'boolean') base.roles[rk][key] = src[key];
          });
        }
      });
    }
    // Tương thích ngược nếu từng lưu hidden_subjects / locked_subjects chung
    const oldHide = Array.isArray(raw.hidden_subjects) ? raw.hidden_subjects : [];
    const oldLock = Array.isArray(raw.locked_subjects) ? raw.locked_subjects : [];
    ALL_ROLE_KEYS.forEach(rk => {
      if (rk === 'owner') return;
      const srcSubj = raw.subject_access && raw.subject_access[rk];
      const srcFeat = raw.subject_features && raw.subject_features[rk];
      const srcVid = raw.video_access && raw.video_access[rk];
      SUBJECTS.forEach(s => {
        const v = srcSubj && srcSubj[s.id];
        if (v === 'show' || v === 'lock' || v === 'hide') base.subject_access[rk][s.id] = v;
        else if (!isAdminRole(rk) && oldHide.includes(s.id)) base.subject_access[rk][s.id] = 'hide';
        else if (!isAdminRole(rk) && oldLock.includes(s.id)) base.subject_access[rk][s.id] = 'lock';
        const spec = SUBJECT_FEATURES[s.id];
        if (spec && spec.features && srcFeat && srcFeat[s.id]) {
          spec.features.forEach(f => {
            if (typeof srcFeat[s.id][f.key] === 'boolean') base.subject_features[rk][s.id][f.key] = srcFeat[s.id][f.key];
          });
        }
        if (spec && spec.videos && srcVid && srcVid[s.id]) {
          spec.videos.forEach(vd => {
            const vv = srcVid[s.id][vd.id];
            if (vv === 'show' || vv === 'lock' || vv === 'hide') base.video_access[rk][s.id][vd.id] = vv;
          });
        }
      });
    });
    return base;
  };
  let hubPerms = (() => {
    try { return normalizePerms(JSON.parse(localStorage.getItem(PERMS_CACHE_KEY) || 'null')); }
    catch { return defaultPerms(); }
  })();
  const currentRoleKey = () => (curUser && curProfile && !curProfile.is_banned) ? (curProfile.role || 'user') : 'guest';
  const canPerm = key => {
    const rk = currentRoleKey();
    if (rk === 'owner') return true;
    const row = hubPerms.roles[rk];
    return row ? row[key] !== false : true;
  };
  const getSubjectAccess = (id, rk = currentRoleKey()) => {
    if (rk === 'owner') return 'show';
    const mp = hubPerms.subject_access && hubPerms.subject_access[rk];
    return (mp && mp[id]) || 'show';
  };
  const isSubjectHidden = id => getSubjectAccess(id) === 'hide';
  const isSubjectLocked = id => getSubjectAccess(id) === 'lock' || !canPerm('enter_page');
  const canFeature = (subjId, featKey, rk = currentRoleKey()) => {
    if (rk === 'owner') return true;
    if (featKey === 'video' && rk === currentRoleKey() && !canPerm('watch_video')) return false;
    const sf = hubPerms.subject_features && hubPerms.subject_features[rk] && hubPerms.subject_features[rk][subjId];
    return sf ? sf[featKey] !== false : true;
  };
  const getVideoAccess = (subjId, vidId, rk = currentRoleKey()) => {
    if (rk === 'owner') return 'show';
    if (!canFeature(subjId, 'video', rk)) return 'lock';
    const vm = hubPerms.video_access && hubPerms.video_access[rk] && hubPerms.video_access[rk][subjId];
    return (vm && vm[String(vidId)]) || 'show';
  };
  const isVideoHidden = (subjId, vidId) => getVideoAccess(subjId, vidId) === 'hide';
  const isVideoLocked = (subjId, vidId) => getVideoAccess(subjId, vidId) === 'lock';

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
  let heartbeatTimer = 0;
  let lastViewedSubj = '';
  let rankFxCheckedThisLoad = false;
  let lastPresenceMs = 0;
  let hasVersionCol = null; // null = chưa dò, true/false sau lần query đầu
  let hasSubjTable = null;  // null = chưa dò, true/false cho user_state_by_subject
  let syncChannel = null;
  let remotePullTimer = 0;

  const isUserOnline = u => !!(u && !u.is_banned && u.last_seen && (Date.now() - Date.parse(u.last_seen) < ONLINE_WINDOW_MS));
  const formatLastSeen = iso => {
    if (!iso) return '—';
    const diff = Date.now() - Date.parse(iso);
    if (!Number.isFinite(diff) || diff < 0) return 'Vừa xong';
    const sec = Math.floor(diff / 1000);
    if (sec < 60) return 'Vừa xong';
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min} phút trước`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr} giờ trước`;
    const day = Math.floor(hr / 24);
    if (day < 7) return `${day} ngày trước`;
    return new Date(iso).toLocaleDateString('vi-VN');
  };
  const pingPresence = force => {
    if (!sb || !curUser || document.visibilityState !== 'visible' || (curProfile && curProfile.is_banned)) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    const now = Date.now();
    if (!force && now - lastPresenceMs < PRESENCE_MIN_GAP_MS) return;
    lastPresenceMs = now;
    sb.from('profiles').update({ last_seen: new Date().toISOString() }).eq('id', curUser.id).then(() => {}, () => {});
  };

  const rawSetItem = Storage.prototype.setItem;
  const rawRemoveItem = Storage.prototype.removeItem;
  const getMeta = () => { try { return JSON.parse(localStorage.getItem(META_KEY) || '{}') || {}; } catch { return {}; } };
  const setMeta = m => { try { rawSetItem.call(localStorage, META_KEY, JSON.stringify(m)); } catch {} };
  const getSyncHistory = () => {
    try {
      const a = JSON.parse(localStorage.getItem(SYNC_HIST_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch { return []; }
  };
  const recordSyncEvent = (action, detail = '', ts = '') => {
    try {
      const list = getSyncHistory();
      list.unshift({ action, detail, at: ts || new Date().toISOString() });
      rawSetItem.call(localStorage, SYNC_HIST_KEY, JSON.stringify(list.slice(0, 20)));
    } catch {}
  };
  const getSeenMap = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(SEEN_NOTI_KEY) || '{}');
      if (Array.isArray(raw)) { const m = {}; raw.forEach(id => { m[id] = 1; }); return m; }
      return (raw && typeof raw === 'object') ? raw : {};
    } catch { return {}; }
  };
  const seenKeyOf = n => (n && n.replayed_at) ? `${n.id}:${n.replayed_at}` : (n ? n.id : '');
  const incSeenNoti = key => {
    const m = getSeenMap();
    m[key] = (Number(m[key]) || 0) + 1;
    try { rawSetItem.call(localStorage, SEEN_NOTI_KEY, JSON.stringify(Object.fromEntries(Object.entries(m).slice(-250)))); } catch {}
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
    if (k === 'triet-lanos-quiz-ans-v1' || k === 'pldc-lanos-quiz-ans-v1' || k === 'ban-dan.quiz-m.v1' || k === 'ban-dan.quiz-mcq.v1' || k === 'ban-dan.quiz-special.v1' || k === 'trr.quiz-m.v2' || k === 'nhch5') {
      return JSON.stringify(mergeQuizMap(loc, rem, remoteNewer));
    }
    if (k === 'triet-lanos-quiz-star-v1' || k === 'pldc-lanos-quiz-star-v1' || k === 'triet-lanos-quiz-wrong-v1' || k === 'pldc-lanos-quiz-wrong-v1' || k === 'ban-dan.quiz-wrong.v1' || k === 'triet-lanos-done-v1' || k === 'pldc-lanos-done-v1' || k === 'hub-mon-hoc-removed') {
      return JSON.stringify([...new Set([...(Array.isArray(loc) ? loc : []), ...(Array.isArray(rem) ? rem : [])])]);
    }
    if (k === 'xstk.hl.v1') return JSON.stringify(mergeDeep(loc, rem, remoteNewer));
    if (k === 'xstk.scratch.notes' || k === 'triet-lanos-quiz-exams-v1' || k === 'pldc-lanos-quiz-exams-v1' || k === 'ban-dan.quiz-exams.v1') {
      const arr = mergeDeep({ a: Array.isArray(loc) ? loc : [] }, { a: Array.isArray(rem) ? rem : [] }, remoteNewer).a;
      return JSON.stringify(k.includes('exams') ? arr.slice(0, 15) : arr);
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
      // Không tự reload iframe khi chuyển tab về lại (gây nháy trang & mất vị trí đang học);
      // đồng bộ chủ động bằng nút "Tải về" vẫn reload như bình thường.
    }
    return changed;
  }

  /* ==========================================================================
     HUY HIỆU 9 MẢNH LẮP RÁP + AURA RIÊNG TỪNG CẤP (KHÔNG VỆT SÁNG CHÉO)
     ========================================================================== */
  let badgeSeq = 0;
  function buildBadgeInner(role, g) {
    const rk = getRoleMeta(role);
    const lv = rk.level;

    // 1. Halo / Vòng cổ ngữ xoay phía sau
    const halo = lv >= 8
      ? `<circle cx="60" cy="60" r="54" fill="none" stroke="${rk.c2}" stroke-width="1" stroke-dasharray="4 4" opacity=".65"/>
         <circle cx="60" cy="60" r="48" fill="none" stroke="${rk.c3}" stroke-width="1.2" stroke-dasharray="14 6 2 6" opacity=".7"/>
         <polygon points="60,4 64,12 56,12" fill="${rk.c3}" opacity=".85"/>
         <polygon points="60,116 64,108 56,108" fill="${rk.c3}" opacity=".85"/>`
      : lv >= 6
      ? `<circle cx="60" cy="60" r="52" fill="none" stroke="${rk.color}" stroke-width="1.1" stroke-dasharray="10 6" opacity=".55"/>
         <polygon points="60,7 106,33 106,87 60,113 14,87 14,33" fill="none" stroke="${rk.c3}" stroke-width=".9" opacity=".35"/>`
      : lv >= 4
      ? `<rect x="22" y="22" width="76" height="76" rx="6" fill="none" stroke="${rk.color}" stroke-width="1" stroke-dasharray="6 6" opacity=".5" transform="rotate(45 60 60)"/>`
      : `<circle cx="60" cy="60" r="49" fill="none" stroke="${rk.color}" stroke-width=".9" stroke-dasharray="3 7" opacity=".35"/>`;

    // 2. Cánh lớp sau (tối hơn tạo chiều sâu)
    let wingsBack = '';
    if (lv >= 5) {
      wingsBack = `<path d="M52 38L4 22L16 42L6 56L26 64L16 80L46 74Z" fill="${rk.c1}" opacity=".82" stroke="#0b0d11" stroke-width="1.6" stroke-linejoin="round"/>
                   <path d="M68 38L116 22L104 42L114 56L94 64L104 80L74 74Z" fill="${rk.c1}" opacity=".82" stroke="#0b0d11" stroke-width="1.6" stroke-linejoin="round"/>`;
    } else if (lv >= 3) {
      wingsBack = `<path d="M52 46L14 34L22 54L16 66L46 68Z" fill="${rk.c1}" opacity=".75" stroke="#0b0d11" stroke-width="1.5"/>
                   <path d="M68 46L106 34L98 54L104 66L74 68Z" fill="${rk.c1}" opacity=".75" stroke="#0b0d11" stroke-width="1.5"/>`;
    }

    // 3. Cánh chính (trái/phải)
    let wingL = '', wingR = '';
    if (lv === 1) {
      wingL = `<path d="M48 48L24 38L30 56L48 64Z" fill="url(#${g}w)" stroke="#0d1015" stroke-width="2" stroke-linejoin="round"/>`;
      wingR = `<path d="M72 48L96 38L90 56L72 64Z" fill="url(#${g}w)" stroke="#0d1015" stroke-width="2" stroke-linejoin="round"/>`;
    } else if (lv <= 4) {
      wingL = `<path d="M52 40L14 24L22 44L10 52L28 62L22 74L48 70Z" fill="url(#${g}w)" stroke="#0d1015" stroke-width="2.1" stroke-linejoin="round"/>
               <path d="M46 46L22 36L28 50L44 58Z" fill="${rk.c3}" opacity=".45"/>`;
      wingR = `<path d="M68 40L106 24L98 44L110 52L92 62L98 74L72 70Z" fill="url(#${g}w)" stroke="#0d1015" stroke-width="2.1" stroke-linejoin="round"/>
               <path d="M74 46L98 36L92 50L76 58Z" fill="${rk.c3}" opacity=".45"/>`;
    } else if (lv === 5) {
      wingL = `<path d="M52 38L8 16L18 38L4 48L22 58L12 72L32 72L28 84L52 78Z" fill="url(#${g}w)" stroke="#0d1015" stroke-width="2.1" stroke-linejoin="round"/>
               <path d="M48 44L18 28L26 46L14 52L34 62Z" fill="${rk.c3}" opacity=".6"/>`;
      wingR = `<path d="M68 38L112 16L102 38L116 48L98 58L108 72L88 72L92 84L68 78Z" fill="url(#${g}w)" stroke="#0d1015" stroke-width="2.1" stroke-linejoin="round"/>
               <path d="M72 44L102 28L94 46L106 52L86 62Z" fill="${rk.c3}" opacity=".6"/>`;
    } else if (lv <= 7) {
      wingL = `<path d="M52 34L6 12L14 34L2 44L18 54L6 68L26 70L18 86L44 78L52 86Z" fill="url(#${g}w)" stroke="#0d1015" stroke-width="2.1" stroke-linejoin="round"/>
               <path d="M48 40L16 24L22 40L12 48L32 58L24 68L44 64Z" fill="${rk.c3}" opacity=".52"/>`;
      wingR = `<path d="M68 34L114 12L106 34L118 44L102 54L114 68L94 70L102 86L76 78L68 86Z" fill="url(#${g}w)" stroke="#0d1015" stroke-width="2.1" stroke-linejoin="round"/>
               <path d="M72 40L104 24L98 40L108 48L88 58L96 68L76 64Z" fill="${rk.c3}" opacity=".52"/>`;
    } else {
      wingL = `<path d="M52 30L4 6L12 28L0 38L16 48L2 62L22 66L10 84L32 80L28 96L54 84Z" fill="url(#${g}w)" stroke="#0d1015" stroke-width="2.1" stroke-linejoin="round"/>
               <path d="M48 36L14 18L22 36L10 44L28 54L18 68L40 66L36 78L50 74Z" fill="url(#${g}s)" stroke="#0d1015" stroke-width="1.3"/>
               <path d="M46 42L24 30L30 46L44 54Z" fill="${rk.c3}" opacity=".78"/>`;
      wingR = `<path d="M68 30L116 6L108 28L120 38L104 48L118 62L98 66L110 84L88 80L92 96L66 84Z" fill="url(#${g}w)" stroke="#0d1015" stroke-width="2.1" stroke-linejoin="round"/>
               <path d="M72 36L106 18L98 36L110 44L92 54L102 68L80 66L84 78L70 74Z" fill="url(#${g}s)" stroke="#0d1015" stroke-width="1.3"/>
               <path d="M74 42L96 30L90 46L76 54Z" fill="${rk.c3}" opacity=".78"/>`;
    }

    // 4. Giáp vai trái/phải (pauldrons)
    const pauldrons = lv >= 2
      ? `<path d="M26 36L40 28L42 40L28 48Z" fill="url(#${g}s)" stroke="#0d1015" stroke-width="1.8" stroke-linejoin="round"/>
         <path d="M94 36L80 28L78 40L92 48Z" fill="url(#${g}s)" stroke="#0d1015" stroke-width="1.8" stroke-linejoin="round"/>`
      : '';

    // 5. Vương miện / đỉnh giáp (crest)
    let crest = '';
    if (lv >= 8) {
      crest = `<path d="M34 30L40 9L52 24L60 3L68 24L80 9L86 30L68 36L60 22L52 36Z" fill="url(#${g}s)" stroke="#0d1015" stroke-width="2" stroke-linejoin="round"/>
               <polygon points="60,7 65,17 60,26 55,17" fill="${rk.c3}" stroke="#0d1015" stroke-width="1"/>
               <circle cx="40" cy="10" r="2.8" fill="${rk.c3}"/><circle cx="80" cy="10" r="2.8" fill="${rk.c3}"/>`;
    } else if (lv >= 6) {
      crest = `<path d="M38 30L47 11L60 24L73 11L82 30L60 34Z" fill="url(#${g}s)" stroke="#0d1015" stroke-width="2" stroke-linejoin="round"/>
               <polygon points="60,11 65,22 60,30 55,22" fill="${rk.c3}"/>`;
    } else if (lv >= 4) {
      crest = `<path d="M44 30L60 11L76 30L60 34Z" fill="url(#${g}s)" stroke="#0d1015" stroke-width="2" stroke-linejoin="round"/>`;
    }

    // 6. Thân khiên lục giác đa diện
    const shield = `<path d="M60 26L88 38V66C88 83 74 96 60 104C46 96 32 83 32 66V38Z" fill="url(#${g}s)" stroke="#0d1015" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M60 26L88 38V48L60 36L32 48V38Z" fill="#fff" opacity=".24"/>
      <path d="M60 33L81 43V65C81 79 70 89 60 96C50 89 39 79 39 65V43Z" fill="#141820" stroke="${rk.c3}" stroke-width="1.2" opacity=".95"/>`;

    // 7. Gân giáp & họa tiết khắc trên khiên (ribs)
    const ribs = `<path d="M60 34V94" stroke="${rk.c3}" stroke-width="1" opacity=".28"/>
      <path d="M40 58L60 48L80 58" fill="none" stroke="${rk.c2}" stroke-width="1.3" opacity=".45"/>
      <path d="M42 74L60 88L78 74" fill="none" stroke="${rk.c2}" stroke-width="1.3" opacity=".42"/>`;

    // 8. Lõi ngọc / sao trung tâm (gem)
    let gem = '';
    if (role === 'owner') {
      gem = `<polygon points="60,40 76,55 69,80 51,80 44,55" fill="url(#${g}g)" stroke="#fff" stroke-width="1.6"/>
             <polygon points="60,40 76,55 60,60" fill="#fff" opacity=".48"/>
             <path d="M60 44L64 56L75 60L64 64L60 76L56 64L45 60L56 56Z" fill="#fff"/>`;
    } else if (role === 'super_admin') {
      gem = `<polygon points="60,39 77,60 60,84 43,60" fill="url(#${g}g)" stroke="${rk.c3}" stroke-width="1.6"/>
             <path d="M60 45L67 61L60 77L53 61Z" fill="#fff" opacity=".88"/>`;
    } else if (role === 'admin') {
      gem = `<polygon points="60,42 75,61 60,82 45,61" fill="url(#${g}g)" stroke="${rk.c3}" stroke-width="1.4"/>
             <path d="M60 44L64 57L76 61L64 65L60 78L56 65L44 61L56 57Z" fill="#fff" opacity=".95"/>`;
    } else if (role === 'coordinator') {
      gem = `<polygon points="60,40 78,61 60,84 42,61" fill="url(#${g}g)" stroke="#fff" stroke-width="1.6"/>
             <polygon points="60,40 78,61 60,61" fill="#fff" opacity=".42"/>
             <polygon points="60,49 69,61 60,74 51,61" fill="#fff" opacity=".72"/>`;
    } else if (role === 'user') {
      gem = `<path d="M44 50L60 66L76 50V61L60 78L44 61Z" fill="url(#${g}g)" stroke="#0d1015" stroke-width="1.4"/>
             <path d="M49 50L60 61L71 50" fill="none" stroke="#fff" stroke-width="1.8" opacity=".75"/>`;
    } else {
      gem = `<polygon points="60,46 72,62 60,78 48,62" fill="url(#${g}g)" stroke="${rk.c3}" stroke-width="1.2"/>
             <polygon points="60,46 72,62 60,62" fill="#fff" opacity=".32"/>`;
    }

    // 9. Đuôi giáo + đinh tán (accent)
    const accent = `<path d="M51 98L60 116L69 98L60 104Z" fill="url(#${g}s)" stroke="#0d1015" stroke-width="1.8" stroke-linejoin="round"/>
      ${lv >= 5 ? `<circle cx="32" cy="42" r="2.6" fill="${rk.c3}"/><circle cx="88" cy="42" r="2.6" fill="${rk.c3}"/>` : ''}`;

    return `
      <defs>
        <radialGradient id="${g}a" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${rk.glow}" stop-opacity=".62"/>
          <stop offset="56%" stop-color="${rk.color}" stop-opacity=".2"/>
          <stop offset="100%" stop-color="${rk.color}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${g}s" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${rk.c3}"/><stop offset="42%" stop-color="${rk.c2}"/><stop offset="100%" stop-color="${rk.c1}"/>
        </linearGradient>
        <linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${rk.c3}"/><stop offset="52%" stop-color="${rk.c2}"/><stop offset="100%" stop-color="${rk.c1}"/>
        </linearGradient>
        <radialGradient id="${g}g" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="42%" stop-color="${rk.g2}"/><stop offset="100%" stop-color="${rk.g1}"/>
        </radialGradient>
      </defs>
      <circle class="bp bp-aura" cx="60" cy="60" r="56" fill="url(#${g}a)"/>
      <g class="bp bp-halo">${halo}</g>
      <g class="bp bp-wb">${wingsBack}</g>
      <g class="bp bp-wl">${wingL}</g>
      <g class="bp bp-wr">${wingR}</g>
      <g class="bp bp-shield">${shield}</g>
      <g class="bp bp-ribs">${ribs}</g>
      <g class="bp bp-paul">${pauldrons}</g>
      <g class="bp bp-crest">${crest}</g>
      <g class="bp bp-accent">${accent}</g>
      <g class="bp bp-gem">${gem}</g>`;
  }

  /* Aura tinh gọn, nặng tính cơ khí — BỎ toàn bộ vòng xoay & tia phèn bên ngoài */
  function tierAuraHtml(role) {
    const lv = getRoleMeta(role).level;
    if (lv <= 2) return `<div class="au-fx"><i class="a-glow"></i></div>`;
    if (lv <= 4) return `<div class="au-fx"><i class="a-glow"></i><i class="a-ember e1"></i><i class="a-ember e2"></i></div>`;
    if (lv <= 6) return `<div class="au-fx"><i class="a-glow"></i><i class="a-ember e1"></i><i class="a-ember e2"></i><i class="a-ember e3"></i><i class="a-ember e4"></i></div>`;
    return `<div class="au-fx"><i class="a-glow"></i><i class="a-ember e1"></i><i class="a-ember e2"></i><i class="a-ember e3"></i><i class="a-ember e4"></i><i class="a-ember e5"></i><i class="a-ember e6"></i></div>`;
  }

  function rankBadgeHtml(role, opts = {}) {
    const rk = getRoleMeta(role);
    const size = opts.size || 168;
    const cls = opts.cls || '';
    const g = 'rb' + (++badgeSeq);
    return `<div class="rb-wrap t-${rk.key} ${cls}" style="--rc:${rk.color};--rg:${rk.glow};width:${size}px;height:${size}px" data-role="${escapeHtml(role)}">
      ${opts.noAura ? '' : tierAuraHtml(role)}
      <svg class="rb-svg" viewBox="0 0 120 120" aria-hidden="true">${buildBadgeInner(role, g)}</svg>
    </div>`;
  }

  function artNotiIcon(severity) {
    const lv = getNotiMeta(severity);
    if (lv.key === 'update') {
      const box = "M22 18H66A8 8 0 0 1 74 26V58A8 8 0 0 1 66 66H22A8 8 0 0 1 14 58V26A8 8 0 0 1 22 18Z";
      const arr = "M44 54V30M33 41L44 30L55 41";
      const sp1 = "M68 10L70 16L76 18L70 20L68 26L66 20L60 18L66 16Z";
      const sp2 = "M18 14L19.5 18L23.5 19.5L19.5 21L18 25L16.5 21L12.5 19.5L16.5 18Z";
      return `<div class="hn-art" style="--c:${lv.color}" aria-hidden="true">
        <svg viewBox="0 0 88 84">
          <path class="fl" d="${box}" style="--fo:.18"/>
          <path class="ol" d="${box}"/><path class="ol" d="${arr}"/><path class="ol" d="${sp1}"/><path class="ol" d="${sp2}"/>
          <path class="ink" pathLength="1" d="${box}" style="--d:0s;--t:.55s"/>
          <path class="ink" pathLength="1" d="${arr}" style="--d:.28s;--t:.42s"/>
          <path class="ink" pathLength="1" d="${sp1}" style="--d:.45s;--t:.3s"/>
          <path class="ink" pathLength="1" d="${sp2}" style="--d:.52s;--t:.26s"/>
        </svg>
      </div>`;
    }
    if (lv.key === 'warn') {
      const tri = "M44 14L75 68H13Z";
      const stem = "M44 33V52";
      const dot = "M44 60V61";
      return `<div class="hn-art" style="--c:${lv.color}" aria-hidden="true">
        <svg viewBox="0 0 88 84">
          <path class="fl" d="${tri}" style="--fo:.22"/>
          <path class="ol" d="${tri}"/><path class="ol" d="${stem}"/><path class="ol" d="${dot}"/>
          <path class="ink" pathLength="1" d="${tri}" style="--d:0s;--t:.58s"/>
          <path class="ink" pathLength="1" d="${stem}" style="--d:.34s;--t:.28s"/>
          <path class="ink" pathLength="1" d="${dot}" style="--d:.52s;--t:.16s" stroke-width="3.6"/>
        </svg>
      </div>`;
    }
    if (lv.key === 'urgent') {
      const oct = "M30 14H58L74 30V54L58 70H30L14 54V30Z";
      const stem = "M44 28V47";
      const dot = "M44 56V57";
      const r1 = "M8 28L4 22M80 28L84 22";
      const r2 = "M8 56L4 62M80 56L84 62";
      return `<div class="hn-art hn-art-urgent" style="--c:${lv.color}" aria-hidden="true">
        <svg viewBox="0 0 88 84">
          <path class="fl" d="${oct}" style="--fo:.26"/>
          <path class="ol" d="${oct}"/><path class="ol" d="${stem}"/><path class="ol" d="${dot}"/><path class="ol" d="${r1}"/><path class="ol" d="${r2}"/>
          <path class="ink" pathLength="1" d="${oct}" style="--d:0s;--t:.56s"/>
          <path class="ink" pathLength="1" d="${stem}" style="--d:.3s;--t:.26s"/>
          <path class="ink" pathLength="1" d="${dot}" style="--d:.48s;--t:.16s" stroke-width="3.8"/>
          <path class="ink" pathLength="1" d="${r1}" style="--d:.5s;--t:.24s"/>
          <path class="ink" pathLength="1" d="${r2}" style="--d:.54s;--t:.24s"/>
        </svg>
      </div>`;
    }
    const dome = "M44 26C28 26 20 38 20 56L14 68H74L68 56C68 38 60 26 44 26Z";
    const clapper = "M36 68A8 8 0 0 0 52 68";
    const top = "M44 26V18";
    const w1 = "M16 32Q8 44 12 56";
    const w2 = "M72 32Q80 44 76 56";
    return `<div class="hn-art" style="--c:${lv.color}" aria-hidden="true">
      <svg viewBox="0 0 88 84">
        <path class="fl" d="${dome}" style="--fo:.22"/>
        <path class="ol" d="${dome}"/><path class="ol" d="${clapper}"/><path class="ol" d="${top}"/><path class="ol" d="${w1}"/><path class="ol" d="${w2}"/>
        <path class="ink" pathLength="1" d="${dome}" style="--d:0s;--t:.55s"/>
        <path class="ink" pathLength="1" d="${clapper}" style="--d:.4s;--t:.3s"/>
        <path class="ink" pathLength="1" d="${top}" style="--d:.25s;--t:.2s"/>
        <path class="ink" pathLength="1" d="${w1}" style="--d:.5s;--t:.3s"/>
        <path class="ink" pathLength="1" d="${w2}" style="--d:.54s;--t:.3s"/>
      </svg>
    </div>`;
  }

  /* ==========================================================================
     MÀN XUẤT HIỆN / ĐỔI QUYỀN (TINH TẾ, HỢP PHONG CÁCH HUB + LẮP RÁP 9 MẢNH)
     ========================================================================== */
  function showRoleTransition(oldRole, newRole, opts = {}) {
    if (document.getElementById('rankUpOv')) return;
    const oldRk = getRoleMeta(oldRole || 'user');
    const newRk = getRoleMeta(newRole || 'user');
    const isUp = newRk.level >= oldRk.level;

    const sparks = Array.from({ length: 20 }, (_, i) => {
      const ang = (i / 20) * 360;
      const dist = 130 + (i % 3) * 40;
      const sz = i % 2 === 0 ? 6 : 3.5;
      return `<i class="ru-sp" style="--a:${ang}deg;--dist:${dist}px;--sz:${sz}px;--d:${(i % 5) * 0.035}s"></i>`;
    }).join('');

    const ov = document.createElement('div');
    ov.id = 'rankUpOv';
    ov.className = isUp ? 'is-up' : 'is-down';
    ov.style.setProperty('--rc', newRk.color);
    ov.style.setProperty('--rg', newRk.glow);
    ov.innerHTML = `
      <div class="ru-grid"></div>
      <div class="ru-frame-wrap">
        <svg class="ru-frame" viewBox="0 0 800 520" preserveAspectRatio="none" aria-hidden="true">
          <rect class="ol" x="14" y="14" width="772" height="492" rx="14"/>
          <rect class="ink" pathLength="1" x="14" y="14" width="772" height="492" rx="14"/>
        </svg>
      </div>
      <div class="ru-stage">
        <div class="ru-top-lbl">${isUp ? 'thăng quyền' : 'cập nhật quyền'}</div>
        <div class="ru-crest-wrap">
          <div class="ru-ring r1"></div>
          <div class="ru-ring r2"></div>
          <div class="ru-line"></div>
          <div class="ru-sparks">${sparks}</div>
          <div class="ru-phase-old">${rankBadgeHtml(oldRole || 'user', { size: 196, cls: 'ru-old-b', noAura: true })}</div>
          <div class="ru-phase-new">${rankBadgeHtml(newRole || 'user', { size: 228, cls: 'ru-new-b' })}</div>
        </div>
        <div class="ru-banner">
          <div class="ru-role-big">${escapeHtml(newRk.label)}</div>
          <div class="ru-sub">${escapeHtml(oldRk.label)}  →  ${escapeHtml(newRk.label)}</div>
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

  /* ==========================================================================
     SHOWCASE NGANG CÁC QUYỀN (BẤM VÀO HUY HIỆU TRONG POPUP TÀI KHOẢN)
     - Huy hiệu giữa to nổi bật, các quyền 2 bên nhỏ dần & mờ dần
     - Hỗ trợ: lăn chuột, kéo/vuốt ngang, phím ←/→, click trực tiếp từng thẻ
     ========================================================================== */
  function openRoleShowcase(myRole, onBack) {
    if (document.getElementById('rankShowOv')) return;
    let curIdx = Math.max(0, ALL_ROLE_KEYS.indexOf(myRole || 'user'));

    const ov = document.createElement('div');
    ov.id = 'rankShowOv';
    ov.innerHTML = `
      <div class="rs-top">
        <span class="rs-title">Hệ Thống Quyền Hạn</span>
        <button type="button" class="au-x" id="rsClose" aria-label="Đóng">×</button>
      </div>
      <div class="rs-stage" id="rsStage">
        <div class="rs-track" id="rsTrack">
          ${ALL_ROLE_KEYS.map((rk, i) => {
            const m = ROLES[rk];
            return `<div class="rs-item" data-i="${i}" style="--rc:${m.color};--rg:${m.glow}">
              ${rankBadgeHtml(rk, { size: 196, cls: 'hoverable' })}
              <div class="rs-lbl">${escapeHtml(m.label)}${rk === myRole ? ' · Của Bạn' : ''}</div>
            </div>`;
          }).join('')}
        </div>
      </div>
      <div class="rs-info" id="rsInfo"></div>`;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('go'));

    const items = [...ov.querySelectorAll('.rs-item')];
    const infoEl = ov.querySelector('#rsInfo');
    const stageEl = ov.querySelector('#rsStage');

    const paint = () => {
      const activeKey = ALL_ROLE_KEYS[curIdx];
      const activeMeta = ROLES[activeKey];
      ov.style.setProperty('--rc', activeMeta.color);
      ov.style.setProperty('--rg', activeMeta.glow);
      items.forEach((el, i) => {
        const diff = i - curIdx;
        const abs = Math.abs(diff);
        const gap = window.innerWidth < 640 ? 150 : 210;
        const x = diff * gap - (diff !== 0 ? Math.sign(diff) * (abs > 1 ? 18 : 0) : 0);
        const sc = diff === 0 ? 1.18 : Math.max(0.46, 0.78 - abs * 0.14);
        const op = diff === 0 ? 1 : Math.max(0.14, 0.56 - abs * 0.18);
        el.style.transform = `translate(-50%,-50%) translateX(${x}px) scale(${sc})`;
        el.style.opacity = String(op);
        el.style.zIndex = String(20 - abs);
        el.classList.toggle('active', diff === 0);
        const bw = el.querySelector('.rb-wrap');
        if (bw) {
          if (diff === 0) { bw.classList.remove('idle'); void bw.offsetWidth; bw.classList.add('assemble'); setTimeout(() => { if (el.classList.contains('active')) { bw.classList.remove('assemble'); bw.classList.add('idle'); } }, 1100); }
          else { bw.classList.remove('assemble', 'idle'); }
        }
      });
      infoEl.innerHTML = `
        <div class="rs-info-name" style="color:${activeMeta.color}">${escapeHtml(activeMeta.label)}${activeKey === myRole ? ' <span class="rs-you">của bạn</span>' : ''}</div>
        <div class="rs-perks">
          ${activeMeta.perks.map(p => `<div class="rs-perk"><i style="background:${activeMeta.color}"></i><span>${escapeHtml(p)}</span></div>`).join('')}
        </div>`;
    };

    const go = d => {
      const next = Math.max(0, Math.min(ALL_ROLE_KEYS.length - 1, curIdx + d));
      if (next !== curIdx) { curIdx = next; paint(); }
    };

    let didDrag = false;
    let dragX = null;
    const playForIdx = i => {
      const target = ALL_ROLE_KEYS[i];
      const from = i !== curIdx
        ? ALL_ROLE_KEYS[curIdx]
        : (i > 0 ? ALL_ROLE_KEYS[i - 1] : (ALL_ROLE_KEYS[1] || 'user'));
      curIdx = i;
      paint();
      ov.style.visibility = 'hidden';
      showRoleTransition(from, target, { onClose: () => { ov.style.visibility = ''; } });
    };
    items.forEach((el, i) => {
      el.onclick = () => {
        if (didDrag) { didDrag = false; return; }
        playForIdx(i);
      };
    });

    let wheelLock = 0;
    const onWheel = ev => {
      ev.preventDefault();
      const now = Date.now();
      if (now - wheelLock < 180) return;
      const d = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.deltaY;
      if (Math.abs(d) < 8) return;
      wheelLock = now;
      go(d > 0 ? 1 : -1);
    };
    ov.addEventListener('wheel', onWheel, { passive: false });

    stageEl.addEventListener('pointerdown', e => { dragX = e.clientX; didDrag = false; });
    stageEl.addEventListener('pointermove', e => { if (dragX !== null && Math.abs(e.clientX - dragX) > 10) didDrag = true; });
    stageEl.addEventListener('pointerup', e => {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      dragX = null;
      if (Math.abs(dx) > 36) go(dx < 0 ? 1 : -1);
    });
    stageEl.addEventListener('pointercancel', () => { dragX = null; didDrag = false; });

    const onKey = e => {
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Escape') close();
    };
    addEventListener('keydown', onKey);

    const close = () => {
      removeEventListener('keydown', onKey);
      ov.classList.add('out');
      setTimeout(() => { ov.remove(); if (typeof onBack === 'function') onBack(); }, 200);
    };
    ov.querySelector('#rsClose').onclick = close;

    paint();
  }

  /* ---------- Profile & Cloud Sync ---------- */
  async function loadProfile(allowTransitionCheck = false) {
    if (!sb || !curUser) { curProfile = null; lastProfErr = ''; return null; }
    const { data, error } = await sb.from('profiles').select('*').eq('id', curUser.id).maybeSingle();
    if (error) {
      lastProfErr = error.message || JSON.stringify(error);
      console.warn('[HubAuth] loadProfile error:', error);
    } else if (!data) {
      lastProfErr = 'Không thấy dòng trong bảng profiles (id=' + curUser.id.slice(0, 8) + '…).';
    } else if (data.is_banned) {
      await handleBannedKick();
      return null;
    } else {
      lastProfErr = '';
      const prevRole = getSavedRank(curUser.id);
      curProfile = data;
      // Hiện đúng 1 lần khi vào trang nếu phát hiện quyền thay đổi
      if (allowTransitionCheck && !rankFxCheckedThisLoad) {
        rankFxCheckedThisLoad = true;
        if (prevRole && prevRole !== data.role) {
          setSavedRank(curUser.id, data.role);
          setTimeout(() => showRoleTransition(prevRole, data.role), 450);
        } else if (!prevRole) {
          setSavedRank(curUser.id, data.role);
        }
      } else if (!prevRole) {
        setSavedRank(curUser.id, data.role);
      }
      pingPresence(true);
      // Nếu mới đăng nhập Google lần đầu (display_name là rỗng, có khoảng trắng, trùng full_name, hoặc mặc định từ email prefix) -> hỏi đặt tên đăng nhập
      const isGoogle = !!(curUser.app_metadata && (curUser.app_metadata.provider === 'google' || (Array.isArray(curUser.app_metadata.providers) && curUser.app_metadata.providers.includes('google'))));
      const gFull = (curUser.user_metadata && (curUser.user_metadata.full_name || curUser.user_metadata.name)) || '';
      const emailPrefix = (curUser.email || '').split('@')[0];
      const nameConfirmed = (() => { try { return localStorage.getItem('hub.cloud.name_ok.' + curUser.id) === '1'; } catch { return false; } })();
      const needsName = isGoogle && !nameConfirmed && (
        !data.display_name ||
        /\s/.test(data.display_name) ||
        (gFull && data.display_name === gFull) ||
        (emailPrefix && data.display_name.toLowerCase() === emailPrefix.toLowerCase())
      );
      if (needsName) setTimeout(() => openPickUsernameModal(false), 300);
    }
    syncPanelButton();
    return curProfile;
  }

  /* ---------- Hàng đợi offline & Optimistic locking helpers ---------- */
  const isPendingSync = () => { try { return localStorage.getItem(PENDING_SYNC_KEY) === '1'; } catch { return false; } };
  const setPendingSync = flag => {
    try {
      if (flag) rawSetItem.call(localStorage, PENDING_SYNC_KEY, '1');
      else rawRemoveItem.call(localStorage, PENDING_SYNC_KEY);
    } catch {}
  };
  const isOffline = () => typeof navigator !== 'undefined' && navigator.onLine === false;
  const isMissingColErr = (err, col) => !!(err && new RegExp(`column.*${col}|${col}.*does not exist|schema cache`, 'i').test(err.message || ''));
  const isMissingRelErr = (err, rel) => !!(err && new RegExp(`relation.*${rel}|${rel}.*does not exist|Could not find the table`, 'i').test(err.message || ''));

  async function selectUserState() {
    if (hasVersionCol !== false) {
      const r = await sb.from('user_state').select('data,updated_at,version').eq('user_id', curUser.id).maybeSingle();
      if (!r.error) { hasVersionCol = true; return r; }
      if (isMissingColErr(r.error, 'version')) hasVersionCol = false;
      else return r;
    }
    return sb.from('user_state').select('data,updated_at').eq('user_id', curUser.id).maybeSingle();
  }

  async function writeUserStateWithLock(snap, rem, now) {
    if (hasVersionCol && rem && typeof rem.version === 'number') {
      const { data: upd, error } = await sb
        .from('user_state')
        .update({ data: snap, updated_at: now, version: rem.version + 1 })
        .eq('user_id', curUser.id)
        .eq('version', rem.version)
        .select('version');
      if (error) return { ok: false, error };
      if (!upd || !upd.length) return { ok: false, conflict: true };
      return { ok: true, version: upd[0].version };
    }
    if (hasVersionCol && !rem) {
      const { error } = await sb
        .from('user_state')
        .insert({ user_id: curUser.id, data: snap, updated_at: now, version: 1 });
      if (!error) return { ok: true, version: 1 };
      if (/duplicate key|23505/i.test(error.message || '')) return { ok: false, conflict: true };
      return { ok: false, error };
    }
    const { error } = await sb.from('user_state').upsert({ user_id: curUser.id, data: snap, updated_at: now }, { onConflict: 'user_id' });
    return { ok: !error, error };
  }

  async function selectSubjectState(subjId) {
    if (hasSubjTable === false) return { missing: true };
    const r = await sb.from('user_state_by_subject').select('data,updated_at,version').eq('user_id', curUser.id).eq('subject_id', subjId).maybeSingle();
    if (!r.error) { hasSubjTable = true; return r; }
    if (isMissingRelErr(r.error, 'user_state_by_subject')) { hasSubjTable = false; return { missing: true }; }
    return r;
  }

  async function writeSubjectStateWithLock(subjId, dataObj, rem, now) {
    if (rem && typeof rem.version === 'number') {
      const { data: upd, error } = await sb
        .from('user_state_by_subject')
        .update({ data: dataObj, updated_at: now, version: rem.version + 1 })
        .eq('user_id', curUser.id)
        .eq('subject_id', subjId)
        .eq('version', rem.version)
        .select('version');
      if (error) return { ok: false, error };
      if (!upd || !upd.length) return { ok: false, conflict: true };
      return { ok: true, version: upd[0].version };
    }
    const { error } = await sb
      .from('user_state_by_subject')
      .insert({ user_id: curUser.id, subject_id: subjId, data: dataObj, updated_at: now, version: 1 });
    if (!error) return { ok: true, version: 1 };
    if (/duplicate key|23505/i.test(error.message || '')) return { ok: false, conflict: true };
    return { ok: false, error };
  }

  function subscribeSyncRealtime() {
    if (!sb || !curUser || syncChannel) return;
    try {
      const ch = sb.channel('hub-sync-' + curUser.id)
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'user_state',
          filter: `user_id=eq.${curUser.id}`
        }, payload => {
          const row = payload && payload.new;
          if (!row || !row.data) return;
          if (hashSnapshot(row.data) === lastPushHash) return;
          clearTimeout(remotePullTimer);
          remotePullTimer = setTimeout(() => { pullState(false); }, 350);
        })
        .on('postgres_changes', {
          event: 'UPDATE',
          schema: 'public',
          table: 'profiles',
          filter: `id=eq.${curUser.id}`
        }, payload => {
          const row = payload && payload.new;
          if (row && row.is_banned) handleBannedKick();
        });
      ch.subscribe();
      syncChannel = ch;
    } catch {}
  }

  function unsubscribeSyncRealtime() {
    clearTimeout(remotePullTimer);
    if (syncChannel && sb) {
      try { sb.removeChannel(syncChannel); } catch {}
    }
    syncChannel = null;
  }

  async function pushState(opts = {}) {
    if (!sb || !curUser || (curProfile && curProfile.is_banned) || !canPerm('cloud_sync')) return { ok: false };
    if (isOffline()) { setPendingSync(true); return { ok: false, offline: true }; }
    if (syncInFlight && !opts.force) return { ok: false, skipped: true };
    syncInFlight = true;
    try {
      for (let attempt = 0; attempt < 3; attempt++) {
        let snap = collectSnapshot();
        let rem = null;
        // Kéo bản cloud trước để gộp thông minh và lấy version mới nhất (optimistic lock)
        if (!opts.skipMerge || hasVersionCol !== false) {
          const r = await selectUserState();
          if (r.error) { setPendingSync(true); return { ok: false, error: r.error }; }
          rem = r.data || null;
          if (!opts.skipMerge && rem && rem.data && typeof rem.data === 'object') {
            const localTs = Date.parse(getMeta().updatedAt || 0) || Date.now();
            const remoteTs = Date.parse(rem.updated_at || 0) || 0;
            const { merged, changedLocal } = mergeSnapshots(snap, rem.data, Math.max(localTs, Date.now()), remoteTs);
            snap = merged;
            if (changedLocal > 0) applySnapshot(merged, false);
          }
        }
        const now = new Date().toISOString();
        const wr = await writeUserStateWithLock(snap, rem, now);
        if (wr.conflict) continue; // máy khác vừa ghi đè -> pull & merge lại
        if (wr.ok) {
          lastPushHash = hashSnapshot(snap);
          setPendingSync(false);
          setMeta({ updatedAt: now, email: curUser.email, hash: lastPushHash });
          recordSyncEvent('push', `${Object.keys(snap).length} mục`, now);
          return { ok: true };
        }
        setPendingSync(true);
        return { ok: false, error: wr.error };
      }
      setPendingSync(true);
      return { ok: false, conflict: true };
    } catch (err) {
      setPendingSync(true);
      return { ok: false, error: err };
    } finally {
      syncInFlight = false;
    }
  }

  async function pullState(force) {
    if (!sb || !curUser || isOffline()) return { ok: false };
    if (syncInFlight && !force) return { ok: false, skipped: true };
    syncInFlight = true;
    try {
      const { data, error } = await selectUserState();
      if (error) return { ok: false, error };
      if (!data || !data.data) {
        syncInFlight = false;
        if (force || isPendingSync()) await pushState({ force: true, skipMerge: true });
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
        if (mergedHash !== remoteHash && !(curProfile && curProfile.is_banned)) {
          const wr = await writeUserStateWithLock(merged, data, nowIso);
          if (!wr.ok) { setPendingSync(true); }
          else setPendingSync(false);
        } else {
          setPendingSync(false);
        }
        lastPushHash = mergedHash;
        setMeta({ updatedAt: nowIso, email: curUser.email, hash: mergedHash });
        if (force || changedLocal > 0) {
          recordSyncEvent('pull', changedLocal > 0 ? `gộp ${changedLocal} mục mới` : 'đã khớp cloud', nowIso);
        }
        return { ok: true, applied: changedLocal > 0, updatedAt: nowIso };
      }
      if ((localHash !== remoteHash && localTs > remoteTs) || isPendingSync()) {
        if (!(curProfile && curProfile.is_banned)) {
          const nowIso = new Date().toISOString();
          const { merged } = mergeSnapshots(localSnap, data.data, localTs, remoteTs);
          const wr = await writeUserStateWithLock(merged, data, nowIso);
          if (wr.ok) {
            lastPushHash = hashSnapshot(merged);
            setPendingSync(false);
            setMeta({ updatedAt: nowIso, email: curUser.email, hash: lastPushHash });
          } else {
            setPendingSync(true);
          }
        }
      }
      return { ok: true, applied: false };
    } finally {
      syncInFlight = false;
    }
  }

  function schedulePush(delay = DEBOUNCE_MS) {
    if (!sb || !curUser || applyingRemote || (curProfile && curProfile.is_banned)) return;
    if (isOffline()) { setPendingSync(true); return; }
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => { pushState(); }, delay);
  }

  function checkDirtyAndPush(delay = DEBOUNCE_MS) {
    if (!sb || !curUser || applyingRemote || (curProfile && curProfile.is_banned)) return;
    const h = hashSnapshot(collectSnapshot());
    const savedH = lastPushHash || getMeta().hash || '';
    if (h !== savedH || isPendingSync()) schedulePush(delay);
  }

  async function pushSubjectState(subjId) {
    if (!sb || !curUser || !SUBJECT_KEY_MATCH[subjId] || (curProfile && curProfile.is_banned)) return { ok: false };
    if (isOffline()) { setPendingSync(true); return { ok: false, offline: true }; }
    if (syncInFlight) return { ok: false, skipped: true };
    syncInFlight = true;
    try {
      const localSubj = filterSnapshotBySubject(collectSnapshot(), subjId);
      const localKeys = Object.keys(localSubj);
      if (!localKeys.length) return { ok: true, empty: true, count: 0 };

      // Ưu tiên bảng user_state_by_subject (nhẹ hơn nhiều), fallback về user_state nếu chưa chạy SQL mới
      const sr = await selectSubjectState(subjId);
      if (!sr.missing) {
        if (sr.error) { setPendingSync(true); return { ok: false, error: sr.error }; }
        for (let attempt = 0; attempt < 3; attempt++) {
          const curRem = attempt === 0 ? (sr.data || null) : ((await selectSubjectState(subjId)).data || null);
          const remSubj = (curRem && curRem.data && typeof curRem.data === 'object') ? curRem.data : {};
          const remoteTs = Date.parse((curRem && curRem.updated_at) || 0) || 0;
          const { merged: mergedSubj, changedLocal } = mergeSnapshots(localSubj, remSubj, Date.now(), remoteTs);
          if (changedLocal > 0) applySnapshot(mergedSubj, false);
          const now = new Date().toISOString();
          const wr = await writeSubjectStateWithLock(subjId, mergedSubj, curRem, now);
          if (wr.conflict) continue;
          if (wr.ok) {
            lastPushHash = hashSnapshot(collectSnapshot());
            setPendingSync(false);
            setMeta({ updatedAt: now, email: curUser.email, hash: lastPushHash });
            return { ok: true, count: Object.keys(mergedSubj).length, perSubject: true };
          }
          setPendingSync(true);
          return { ok: false, error: wr.error };
        }
        setPendingSync(true);
        return { ok: false, conflict: true };
      }

      for (let attempt = 0; attempt < 3; attempt++) {
        const { data: rem, error: re } = await selectUserState();
        if (re) { setPendingSync(true); return { ok: false, error: re }; }
        const remData = (rem && rem.data && typeof rem.data === 'object') ? rem.data : {};
        const remSubj = filterSnapshotBySubject(remData, subjId);
        const remoteTs = Date.parse((rem && rem.updated_at) || 0) || 0;
        const { merged: mergedSubj, changedLocal } = mergeSnapshots(localSubj, remSubj, Date.now(), remoteTs);
        // Giữ nguyên dữ liệu của mọi môn khác trên cloud, chỉ cập nhật các key của môn hiện tại
        const nextRemote = Object.assign({}, remData, mergedSubj);
        if (changedLocal > 0) applySnapshot(mergedSubj, false);

        const now = new Date().toISOString();
        const wr = await writeUserStateWithLock(nextRemote, rem, now);
        if (wr.conflict) continue;
        if (wr.ok) {
          lastPushHash = hashSnapshot(collectSnapshot());
          setPendingSync(false);
          setMeta({ updatedAt: now, email: curUser.email, hash: lastPushHash });
        } else {
          setPendingSync(true);
        }
        return { ok: wr.ok, error: wr.error, count: Object.keys(mergedSubj).length };
      }
      setPendingSync(true);
      return { ok: false, conflict: true };
    } finally {
      syncInFlight = false;
    }
  }

  async function pullSubjectState(subjId) {
    if (!sb || !curUser || !SUBJECT_KEY_MATCH[subjId] || isOffline()) return { ok: false };
    if (syncInFlight) return { ok: false, skipped: true };
    syncInFlight = true;
    try {
      let remSubj = null;
      let updatedAt = '';
      const sr = await selectSubjectState(subjId);
      if (!sr.missing) {
        if (sr.error) return { ok: false, error: sr.error };
        if (sr.data && sr.data.data && Object.keys(sr.data.data).length) {
          remSubj = sr.data.data;
          updatedAt = sr.data.updated_at || '';
        }
      }
      if (!remSubj) {
        const { data, error } = await selectUserState();
        if (error) return { ok: false, error };
        if (!data || !data.data) return { ok: true, empty: true, applied: false, count: 0 };
        remSubj = filterSnapshotBySubject(data.data, subjId);
        updatedAt = data.updated_at || '';
      }
      if (!Object.keys(remSubj).length) return { ok: true, empty: true, applied: false, count: 0 };
      const localSubj = filterSnapshotBySubject(collectSnapshot(), subjId);
      const remoteTs = Date.parse(updatedAt || 0) || 0;
      const { merged: mergedSubj, changedLocal } = mergeSnapshots(localSubj, remSubj, remoteTs ? remoteTs - 1 : 0, remoteTs || Date.now());
      const changed = applySnapshot(mergedSubj, true);
      if (changed > 0 || changedLocal > 0) {
        lastPushHash = hashSnapshot(collectSnapshot());
        setMeta({ updatedAt, email: curUser.email, hash: lastPushHash });
      }
      return { ok: true, applied: changed > 0, count: changed };
    } finally {
      syncInFlight = false;
    }
  }

  function exportJsonBackup(subjId) {
    const allSnap = collectSnapshot();
    const keys = subjId && SUBJECT_KEY_MATCH[subjId] ? filterSnapshotBySubject(allSnap, subjId) : allSnap;
    const count = Object.keys(keys).length;
    if (subjId && !count) return { ok: false, empty: true, count: 0 };
    const payload = {
      version: 1,
      scope: subjId || 'all',
      exportedAt: Date.now(),
      keys
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const tag = subjId ? subjId : 'all';
    a.download = `nan-hub-${tag}-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return { ok: true, count };
  }

  async function importJsonBackup(file, subjId) {
    const parsed = parseMaybe(await file.text());
    const rawKeys = parsed && (parsed.keys || (typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null));
    if (!rawKeys || typeof rawKeys !== 'object') throw new Error('File không đúng định dạng sao lưu JSON.');
    if (subjId && SUBJECT_KEY_MATCH[subjId]) {
      const subKeys = filterSnapshotBySubject(rawKeys, subjId);
      if (!Object.keys(subKeys).length) throw new Error(`File JSON không có dữ liệu của môn ${getSubjectName(subjId)}.`);
      const localSubj = filterSnapshotBySubject(collectSnapshot(), subjId);
      const { merged, changedLocal } = mergeSnapshots(localSubj, subKeys, Date.now(), Number(parsed.exportedAt || Date.now()));
      const applied = applySnapshot(merged, true);
      if (curUser) {
        clearTimeout(pushTimer);
        pushTimer = setTimeout(() => { pushSubjectState(subjId); }, 600);
      }
      return Math.max(changedLocal, applied);
    }
    const localSnap = collectSnapshot();
    const { merged, changedLocal } = mergeSnapshots(localSnap, rawKeys, Date.now(), Number(parsed.exportedAt || Date.now()));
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
      width:min(560px,calc(100dvw - 24px));max-height:90vh;max-height:90dvh;overflow-y:auto;-webkit-overflow-scrolling:touch;
      padding:0;border:1px solid var(--g);
      border-radius:var(--mt-radius);background:var(--mt-sub-alt);color:var(--mt-text);
      box-shadow:0 22px 64px rgba(0,0,0,.52);
    }
    #authDlg.au-is-profile{
      width:min(1040px,84vw);height:min(680px,82dvh);max-height:86dvh;overflow:hidden;
    }
    #authDlg.au-is-profile[open]{display:flex;flex-direction:column}
    .au-pf-grid{
      flex:1;min-height:0;display:grid;grid-template-columns:minmax(240px,33%) 1fr;
    }
    .au-pf-left{
      display:flex;flex-direction:column;align-items:center;justify-content:flex-start;
      gap:10px;padding:28px 22px 18px;text-align:center;
      border-inline-end:1px solid var(--g);min-width:0;min-height:0;
    }
    .au-pf-left .au-sync{margin-top:auto;padding-top:10px;order:5}
    .au-pf-left #auLeftBadge{order:3}
    .au-inline-name-in{
      width:min(210px,100%);text-align:center;font:700 1.4rem/1.2 var(--mt-font);
      color:var(--mt-text);background:transparent;border:0;
      border-bottom:1.5px solid var(--mt-main);border-radius:0;padding:2px 4px;outline:0;
    }
    .au-bio-wrap{
      width:100%;max-width:250px;margin-top:6px;display:flex;flex-direction:column;gap:4px;
    }
    .au-bio-txt{
      width:100%;min-height:46px;padding:6px 8px;border-radius:8px;border:0;
      background:transparent;color:var(--mt-sub);font:400 .8rem/1.45 var(--mt-font);
      text-align:center;cursor:text;word-break:break-word;white-space:pre-wrap;
      transition:background .15s,color .15s;
    }
    .au-bio-txt:hover{background:rgba(255,255,255,.04);color:var(--mt-text)}
    .au-bio-txt.empty{font-style:italic;opacity:.68}
    .au-bio-in{
      width:100%;min-height:68px;max-height:130px;resize:none;padding:8px 10px;
      border-radius:8px;border:1px solid var(--mt-main);background:var(--mt-bg);
      color:var(--mt-text);font:400 .8rem/1.45 var(--mt-font);text-align:center;outline:0;
    }
    .au-av-wrap{
      position:relative;display:inline-grid;place-items:center;flex:none;overflow:visible;
    }
    .au-av-wrap .au-av-core{
      position:relative;width:100%;height:100%;border-radius:50%;overflow:hidden;
      display:grid;place-items:center;background:var(--mt-bg);color:var(--mt-main);
      font-weight:700;z-index:2;
    }
    .au-av-wrap .au-av-core img{width:100%;height:100%;object-fit:cover;display:block}
    .au-af-ring{
      position:absolute;inset:-5px;border-radius:50%;pointer-events:none;z-index:1;
    }
    .au-av-wrap.sz-sm .au-af-ring{inset:-3px}
    .au-af-ring::before{
      content:"";position:absolute;inset:0;border-radius:50%;
      padding:3.4px;
      -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
      -webkit-mask-composite:xor;mask-composite:exclude;
    }
    .au-av-wrap.sz-sm .au-af-ring::before{padding:2.3px}
    /* --- 8 KHUNG RANK: TỪ TĨNH ĐƠN GIẢN -> ĐỘNG HOÀNH TRÁNG MÃN NHÃN --- */
    .au-af-ring.rank-guest::before{
      background:linear-gradient(145deg,#efc294,#a86935,#583013);padding:3px;
    }
    .au-af-ring.rank-user::before{
      background:linear-gradient(145deg,#ffffff,#9db0c7,#495a6e);padding:3px;
    }
    .au-af-ring.rank-user::after{
      content:"";position:absolute;inset:-3px;border-radius:50%;
      border:1px solid rgba(203,213,225,.28);
    }
    .au-af-ring.rank-contributor::before{
      background:linear-gradient(145deg,#fff3a8,#e6b42c,#845507,#f7d372);padding:3.4px;
    }
    .au-af-ring.rank-contributor::after{
      content:"";position:absolute;inset:-2px;border-radius:50%;
      box-shadow:0 0 10px rgba(230,180,44,.28);
    }
    .au-af-ring.rank-moderator::before{
      background:conic-gradient(from 0deg,#38bdf8,#e0f7ff,#0284c7,#7dd3fc,#38bdf8);
      animation:afSpin 6.5s linear infinite;
    }
    .au-af-ring.rank-moderator::after{
      content:"";position:absolute;inset:-2px;border-radius:50%;
      box-shadow:0 0 12px rgba(56,189,248,.38);animation:afPulse 3s ease-in-out infinite;
    }
    .au-af-ring.rank-coordinator::before{
      background:conic-gradient(from 0deg,#7c3aed,#c4b5fd,#4338ca,#a78bfa,#7c3aed);
      animation:afSpin 4.6s linear infinite;padding:3.6px;
    }
    .au-af-ring.rank-coordinator::after{
      content:"";position:absolute;inset:-4px;border-radius:50%;
      background:conic-gradient(from 0deg,rgba(139,92,246,.42),rgba(99,102,241,.22),rgba(196,181,253,.42),rgba(139,92,246,.42));
      filter:blur(7px);opacity:.72;animation:afSpin 4.6s linear infinite;z-index:-1;
    }
    .au-af-ring.rank-admin::before{
      background:conic-gradient(from 0deg,#10b981,#fef08a,#059669,#6ee7b7,#f59e0b,#10b981);
      animation:afSpin 3.6s linear infinite;padding:4px;
    }
    .au-af-ring.rank-admin::after{
      content:"";position:absolute;inset:-5px;border-radius:50%;
      background:conic-gradient(from 180deg,rgba(16,185,129,.5),rgba(250,204,21,.4),rgba(5,150,105,.38),rgba(16,185,129,.5));
      filter:blur(8px);opacity:.78;animation:afSpinRev 4.4s linear infinite,afPulse 2.4s ease-in-out infinite;z-index:-1;
    }
    .au-af-ring.rank-super_admin::before{
      background:conic-gradient(from 0deg,#ff3b1f,#ffcf56,#fff3b0,#ef233c,#ff7b00,#ff3b1f);
      animation:afSpin 2.6s linear infinite;padding:4.2px;
    }
    .au-af-ring.rank-super_admin::after{
      content:"";position:absolute;inset:-6px;border-radius:50%;
      background:conic-gradient(from 0deg,rgba(255,59,31,.6),rgba(255,207,86,.5),rgba(239,35,60,.52),rgba(255,123,0,.48),rgba(255,59,31,.6));
      filter:blur(9px);opacity:.85;animation:afSpin 2.6s linear infinite,afPulse 1.8s ease-in-out infinite;z-index:-1;
    }
    .au-af-ring.rank-owner::before{
      background:conic-gradient(from 0deg,#fff3a8,#f5b942,#a855f7,#67e8f9,#f5b942,#fff3a8);
      animation:afSpin 2.4s linear infinite;padding:4.6px;
    }
    .au-af-ring.rank-owner::after{
      content:"";position:absolute;inset:-7px;border-radius:50%;
      background:conic-gradient(from 0deg,rgba(255,243,168,.65),rgba(168,85,247,.62),rgba(103,232,249,.6),rgba(245,185,66,.65),rgba(255,243,168,.65));
      filter:blur(11px);opacity:.92;animation:afSpinRev 3.2s linear infinite,afPulse 1.9s ease-in-out infinite;z-index:-1;
    }
    /* --- KHUNG CHỦ ĐỀ TĨNH --- */
    .au-af-ring.th-rose::before{background:linear-gradient(145deg,#ffe4ef,#f48fb1,#be4b78)}
    .au-af-ring.th-ocean::before{background:linear-gradient(145deg,#a5f3fc,#0284c7,#0f2942)}
    .au-af-ring.th-amber::before{background:linear-gradient(145deg,#fde68a,#d97706,#451a03)}
    .au-af-ring.th-mint::before{background:linear-gradient(145deg,#d1fae5,#34d399,#065f46)}
    .au-af-ring.th-slate::before{background:linear-gradient(145deg,#94a3b8,#475569,#1e293b);padding:2.6px}
    .au-af-ring.th-sakura::before{background:linear-gradient(145deg,#ffe6f1,#f9a8d4,#be185d)}
    /* --- KHUNG CHỦ ĐỀ ĐỘNG --- */
    .au-af-ring.th-aurora::before{
      background:conic-gradient(from 0deg,#22d3ee,#818cf8,#c084fc,#34d399,#22d3ee);
      animation:afSpin 4s linear infinite;
    }
    .au-af-ring.th-aurora::after{
      content:"";position:absolute;inset:-4px;border-radius:50%;
      background:conic-gradient(from 0deg,rgba(34,211,238,.45),rgba(192,132,252,.38),rgba(52,211,153,.38),rgba(34,211,238,.45));
      filter:blur(7px);opacity:.72;animation:afSpin 4s linear infinite;z-index:-1;
    }
    .au-af-ring.th-neon::before{
      background:conic-gradient(from 0deg,#00f5ff,#00f5ff 18%,transparent 28%,transparent 48%,#ff3d9a 52%,#ff3d9a 70%,transparent 80%,transparent 100%);
      animation:afSpin 2.5s linear infinite;
    }
    .au-af-ring.th-neon::after{
      content:"";position:absolute;inset:-2px;border-radius:50%;
      box-shadow:0 0 11px rgba(0,245,255,.4),0 0 13px rgba(255,61,154,.36);
      animation:afPulse 1.9s ease-in-out infinite;
    }
    .au-af-ring.th-cyber::before{
      background:conic-gradient(from 0deg,transparent 0 65%,#22d3ee 82%,#e0faff 95%,transparent 100%);
      animation:afSpin 1.9s linear infinite;
    }
    .au-af-ring.th-cyber::after{
      content:"";position:absolute;inset:-3px;border-radius:50%;
      border:1px dashed rgba(34,211,238,.42);animation:afSpinRev 8s linear infinite;
    }
    .au-af-ring.th-orbit::before{
      background:linear-gradient(135deg,rgba(255,255,255,.72),rgba(148,163,184,.25),rgba(255,255,255,.55));
      padding:2.2px;
    }
    .au-af-ring.th-orbit::after{
      content:"";position:absolute;inset:-4px;border-radius:50%;
      background:
        radial-gradient(circle at 50% 2%, #fff 0 3.2%, #7dd3fc 3.5% 5.5%, transparent 7%),
        radial-gradient(circle at 50% 98%, #fde68a 0 2.8%, transparent 6%);
      animation:afSpin 3.6s linear infinite;
    }
    .au-af-ring.th-prism::before{
      background:conic-gradient(from 0deg,#ff7eb3,#ffca7a,#a6f7b5,#7ed6ff,#c39bff,#ff7eb3);
      animation:afSpin 4.4s linear infinite;
    }
    .au-af-ring.th-prism::after{
      content:"";position:absolute;inset:-4px;border-radius:50%;
      background:conic-gradient(from 0deg,rgba(255,126,179,.36),rgba(126,214,255,.36),rgba(195,155,255,.36),rgba(255,126,179,.36));
      filter:blur(7px);animation:afSpin 4.4s linear infinite;z-index:-1;
    }
    .au-af-ring.th-gold-liquid::before{
      background:conic-gradient(from 0deg,#6e4808,#f6d365,#fff8cc,#d99a1e,#6e4808,#f6d365,#6e4808);
      animation:afSpin 4.2s linear infinite;padding:3.8px;
    }
    .au-af-ring.th-gold-liquid::after{
      content:"";position:absolute;inset:-3px;border-radius:50%;
      box-shadow:0 0 14px rgba(246,211,101,.48);animation:afPulse 2.4s ease-in-out infinite;
    }
    .au-af-ring.th-lightning::before{
      background:conic-gradient(from 0deg,#0ea5e9,#e0f2fe 8%,transparent 16%,transparent 46%,#38bdf8 50%,#fff 54%,transparent 62%,transparent 90%,#7dd3fc 96%,#0ea5e9);
      animation:afSpin 1.5s linear infinite;padding:3.6px;
    }
    .au-af-ring.th-lightning::after{
      content:"";position:absolute;inset:-3px;border-radius:50%;
      box-shadow:0 0 14px rgba(56,189,248,.58);animation:afPulse 1.1s ease-in-out infinite;
    }
    .au-af-ring.th-void::before{
      background:conic-gradient(from 0deg,#1e1b4b,#6d28d9,#0f172a,#ec4899,#1e1b4b);
      animation:afSpinRev 5.2s linear infinite;padding:4px;
    }
    .au-af-ring.th-void::after{
      content:"";position:absolute;inset:-5px;border-radius:50%;
      background:conic-gradient(from 0deg,rgba(109,40,217,.45),rgba(236,72,153,.35),rgba(15,23,42,.2),rgba(109,40,217,.45));
      filter:blur(8px);animation:afSpin 5.2s linear infinite;z-index:-1;
    }
    .au-af-ring.th-sunset::before{
      background:conic-gradient(from 0deg,#ff512f,#f09819,#ff6a88,#9d50bb,#ff512f);
      animation:afSpin 4.8s linear infinite;padding:3.8px;
    }
    .au-av-frame-svg{
      position:absolute;inset:-10%;width:120%;height:120%;pointer-events:none;z-index:3;
      overflow:visible;
    }
    .au-av-wrap.has-rank-owner .au-av-frame-svg{animation:afSpin 7s linear infinite}
    .au-av-wrap.has-rank-admin .au-av-frame-svg{animation:afSpin 10s linear infinite}
    .au-av-wrap.has-rank-super_admin .au-av-frame-svg{animation:afSpinRev 6s linear infinite}
    .au-av-wrap.has-rank-coordinator .au-av-frame-svg{animation:afSpin 14s linear infinite}
    @keyframes afSpin{to{transform:rotate(360deg)}}
    @keyframes afSpinRev{to{transform:rotate(-360deg)}}
    @keyframes afPulse{0%,100%{opacity:.55}50%{opacity:1}}
    .au-pk-frames{
      flex:1 1 0;min-height:0;overflow-y:auto;overflow-x:hidden;
      display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));
      grid-auto-rows:max-content;gap:18px 14px;padding:14px 8px 20px;align-content:start;
    }
    .au-pk-frame-item{
      border:0;background:transparent;padding:8px;cursor:pointer;
      display:grid;place-items:center;border-radius:50%;
      transition:transform .16s ease,background .16s ease;
    }
    .au-pk-frame-item:hover{transform:scale(1.08)}
    .au-pk-frame-item.active{background:color-mix(in srgb,var(--mt-main) 14%,transparent)}
    .au-pk-item-default{
      display:flex!important;align-items:center;justify-content:center;
      background:var(--mt-bg);color:var(--mt-main);
      font:700 1.4rem/1 var(--mt-font);
    }
    .au-pk-item-default span{position:absolute;inset:0;display:grid;place-items:center}
    .ad-role-cell{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
    .au-av-btn{
      position:relative;width:168px;height:168px;border-radius:50%;padding:0;border:0;
      background:transparent;color:var(--mt-main);cursor:pointer;flex:none;
      display:grid;place-items:center;overflow:visible;
      font:700 3.2rem/1 var(--mt-font);
      transition:transform .18s ease,outline-color .18s ease;
    }
    .au-av-btn .au-av-btn-inner{
      position:relative;width:100%;height:100%;display:grid;place-items:center;
    }
    .au-av-btn .au-av-core{
      box-shadow:0 12px 32px rgba(0,0,0,.38);
      outline:2px solid transparent;outline-offset:3px;
      transition:outline-color .18s ease;
    }
    .au-av-btn:hover,.au-av-btn.open{transform:scale(1.03)}
    .au-av-btn:hover .au-av-core,.au-av-btn.open .au-av-core{outline-color:var(--mt-main)}
    .au-av-hint{
      position:absolute;inset:0;display:grid;place-items:center;
      background:rgba(0,0,0,.52);color:#fff;font-size:.78rem;font-weight:600;
      opacity:0;transition:opacity .16s ease;letter-spacing:.02em;z-index:3;border-radius:50%;
    }
    .au-av-btn:hover .au-av-hint,.au-av-btn:focus-visible .au-av-hint{opacity:1}
    .au-pf-right{
      display:flex;flex-direction:column;min-width:0;min-height:0;padding:22px 26px 18px;
    }
    .au-pf-rank{
      flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;
      justify-content:center;gap:12px;text-align:center;padding:8px 0;
    }
    .au-pf-perks{
      margin:4px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;
      gap:5px;color:var(--mt-sub);font-size:.82rem;max-width:420px;
    }
    .au-pf-perks li::before{content:'· ';color:var(--mt-main);font-weight:700}
    .au-pf-foot{
      flex:none;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;
      gap:12px 16px;padding-top:14px;border-top:1px solid var(--g);margin-top:auto;
    }
    .au-pf-picker{
      flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;
    }
    .au-pk-top{
      display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;flex:none;
    }
    .au-pk-tabs{
      display:flex;align-items:center;gap:14px;flex-wrap:wrap;flex:none;
      padding-bottom:6px;border-bottom:1px solid var(--g);
    }
    .au-pk-grid{
      flex:1 1 0;min-height:0;overflow-y:auto;overflow-x:hidden;
      display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));
      grid-auto-rows:max-content;gap:14px;
      padding:8px 4px 14px;align-content:start;align-items:start;
    }
    .au-pk-item{
      display:block;width:100%;height:0;padding:0 0 100%;border:0;
      border-radius:50%;background:var(--mt-bg);
      cursor:pointer;overflow:hidden;position:relative;flex:none;
      outline:2px solid transparent;outline-offset:2px;
      transition:transform .14s ease,outline-color .14s ease;
    }
    .au-pk-item:hover{transform:scale(1.06);outline-color:var(--mt-sub)}
    .au-pk-item.active{outline-color:var(--mt-main)}
    .au-pk-item img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
    .au-pk-upload{
      appearance:none;border:0;background:color-mix(in srgb,var(--mt-main) 16%,transparent);
      color:var(--mt-main);font:600 .8rem/1 var(--mt-font);padding:8px 13px;
      border-radius:999px;cursor:pointer;transition:background .15s;white-space:nowrap;
    }
    .au-pk-upload:hover{background:color-mix(in srgb,var(--mt-main) 26%,transparent)}
    #accountBtn .au-btn-av{
      width:22px;height:22px;border-radius:50%;object-fit:cover;display:block;flex:none;
    }
    .au-pf-id{display:contents}
    @media (max-width:760px){
      #authDlg.au-is-profile{width:calc(100dvw - 14px);height:92dvh;max-height:92dvh}
      .au-pf-grid{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden}
      .au-pf-left{
        flex:none;display:grid;grid-template-columns:auto 1fr auto;align-items:center;
        gap:12px;padding:12px 14px;text-align:left;
        border-inline-end:0;border-bottom:1px solid var(--g);
      }
      .au-pf-id{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0}
      .au-pf-left .au-name{font-size:1.12rem!important;justify-content:flex-start!important}
      .au-pf-left .au-role-txt{font-size:.7rem!important}
      .au-pf-left .au-sync{margin-top:2px!important;padding-top:0!important;font-size:.68rem!important;justify-content:flex-start!important}
      .au-av-btn{width:68px!important;height:68px!important;font-size:1.5rem!important}
      .au-av-btn .au-av-wrap{width:68px!important;height:68px!important}
      .au-av-btn .au-af-ring{inset:-3.5px!important}
      .au-av-btn .au-af-ring::before{padding:2.5px!important}
      .au-av-btn .au-av-core{font-size:1.5rem!important}
      .au-av-hint{font-size:.62rem!important}
      #auLeftBadge{padding:0!important;margin-top:0!important;flex:none}
      #auLeftBadge .rb-wrap{width:56px!important;height:56px!important}
      .au-pf-right{flex:1;min-height:0;overflow:hidden;padding:12px 14px 12px}
      .au-pk-top{flex-wrap:nowrap!important;gap:8px!important}
      .au-pk-top .au-txt{font-size:.78rem!important}
      .au-pk-upload{padding:6px 10px!important;font-size:.72rem!important}
      .au-pk-tabs{flex-wrap:nowrap!important;overflow-x:auto;gap:12px!important;padding-bottom:6px!important}
      .au-pk-tabs .au-txt{font-size:.78rem!important;flex:none}
      .au-pk-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;padding:6px 2px 10px}
      .au-pk-frames{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 8px;padding:10px 4px 14px}
      .au-pk-frame-item .au-av-wrap{width:54px!important;height:54px!important}
      .au-pf-foot{gap:8px 12px;padding-top:10px}
      .au-pf-foot .au-txt{font-size:.78rem}
    }

    #authDlg:modal,#adminDlg:modal{overscroll-behavior:contain}
    #authDlg::backdrop,#adminDlg::backdrop{background:rgba(0,0,0,.64);overflow:hidden;overscroll-behavior:contain}
    #adminDlg{
      position:relative;
      width:min(1260px,calc(100dvw - 24px));height:min(780px,90dvh);max-height:90dvh;padding:0;
      border:1px solid var(--g);border-radius:var(--mt-radius);
      background:var(--mt-sub-alt);color:var(--mt-text);
      box-shadow:0 26px 76px rgba(0,0,0,.6);overflow:hidden;
    }
    #adminDlg[open]{display:flex;flex-direction:column}
    .au-h{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:12px 22px;border-bottom:1px solid var(--g);flex:none;flex-wrap:wrap}
    .au-h-left{display:flex;align-items:center;gap:22px;min-width:0;flex-wrap:wrap}
    .au-h-right{display:flex;align-items:center;gap:16px;flex:none}
    .au-h h2{margin:0;font-size:.98rem;font-weight:700;color:var(--mt-text);display:inline-flex;align-items:center;gap:10px;white-space:nowrap}
    .au-h-tabs{display:inline-flex;align-items:center;gap:18px;padding-inline-start:18px;border-inline-start:1px solid var(--g)}
    .au-x{border:0;background:transparent;color:var(--mt-sub);font-size:22px;line-height:1;padding:0 4px;cursor:pointer}
    .au-x:hover{color:var(--mt-main)}
    .au-tabs{display:flex;gap:18px;padding:12px 20px 0;flex:none}
    .au-b{padding:18px 20px 18px;display:flex;flex-direction:column;gap:16px}

    .au-profile{display:flex;align-items:center;gap:24px;padding:8px 4px}
    .au-meta{min-width:0;flex:1;display:flex;flex-direction:column;gap:8px}
    .au-name{font-size:1.58rem;font-weight:700;color:var(--mt-text);letter-spacing:-.02em;line-height:1.15;overflow:hidden;text-overflow:ellipsis}
    .au-role-txt{font-size:.86rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
    .au-sync{font-size:.78rem;color:var(--mt-sub);display:flex;align-items:center;gap:6px}
    .au-dot{width:7px;height:7px;border-radius:50%;background:var(--mt-sub);flex:none}
    .au-dot.on{background:#56d364}

    /* === HUY HIỆU 9 MẢNH: LẮP RÁP MECHA CƠ KHÍ NẶNG (2.4s) + VA CHẠM VẬT LÝ === */
    .rb-wrap{position:relative;display:grid;place-items:center;flex:none;overflow:visible;cursor:pointer;border-radius:50%}
    .rb-svg{position:relative;z-index:2;width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 12px 24px rgba(0,0,0,.62))}
    .rb-wrap .bp{transform-box:fill-box;transform-origin:center;transition:transform .34s cubic-bezier(.2,1.2,.3,1),opacity .28s ease}
    .rb-wrap .bp-halo{opacity:0;pointer-events:none}

    .rb-wrap.assemble .rb-svg{animation:rbMechaShake 2.45s cubic-bezier(.2,.8,.3,1) both}
    .rb-wrap.assemble .bp-aura{animation:bpAuraIgnite 2.45s ease both}
    .rb-wrap.assemble .bp-wb{animation:bpChassis .46s cubic-bezier(.2,.95,.25,1) .04s both}
    .rb-wrap.assemble .bp-shield{animation:bpShieldSlam .52s cubic-bezier(.55,0,.95,.45) .22s both}
    .rb-wrap.assemble .bp-wl{animation:bpWingClampL .54s cubic-bezier(.45,0,.88,.35) .58s both}
    .rb-wrap.assemble .bp-wr{animation:bpWingClampR .54s cubic-bezier(.45,0,.88,.35) .58s both}
    .rb-wrap.assemble .bp-ribs{animation:bpRibsLock .34s cubic-bezier(.2,1.3,.3,1) .98s both}
    .rb-wrap.assemble .bp-paul{animation:bpPaulSlam .44s cubic-bezier(.55,0,.9,.4) 1.12s both}
    .rb-wrap.assemble .bp-crest{animation:bpCrestLock .46s cubic-bezier(.55,0,.9,.4) 1.42s both}
    .rb-wrap.assemble .bp-accent{animation:bpSpikeLock .36s cubic-bezier(.3,1.25,.3,1) 1.66s both}
    .rb-wrap.assemble .bp-gem{animation:bpCoreIgnite .52s cubic-bezier(.2,1.3,.3,1) 1.86s both}

    .rb-wrap.idle .rb-svg{animation:rbFloat 4.2s ease-in-out infinite}
    .rb-wrap.idle .bp-aura{animation:rbPulse 3.6s ease-in-out infinite}
    .rb-wrap.idle .bp-gem{animation:rbGemGlow 3.2s ease-in-out infinite}

    .rb-wrap.hoverable:hover .bp-wb{transform:scale(1.06)}
    .rb-wrap.hoverable:hover .bp-wl{transform:translate(-5px,-2px) rotate(-4deg) scale(1.05)}
    .rb-wrap.hoverable:hover .bp-wr{transform:translate(5px,-2px) rotate(4deg) scale(1.05)}
    .rb-wrap.hoverable:hover .bp-paul{transform:translateY(-2px) scale(1.05)}
    .rb-wrap.hoverable:hover .bp-crest{transform:translateY(-4px) scale(1.08)}
    .rb-wrap.hoverable:hover .bp-accent{transform:translateY(4px)}
    .rb-wrap.hoverable:hover .bp-gem{transform:scale(1.16);filter:brightness(1.38) drop-shadow(0 0 10px var(--rg))}

    @keyframes rbMechaShake{
      0%,27%{transform:translate(0,0)}
      29%{transform:translate(0,4.5px) scale(1.02,.97)}
      31%{transform:translate(-2px,-1.5px)}
      33%{transform:translate(1.5px,1px)}
      36%,43%{transform:translate(0,0)}
      45%{transform:translate(0,2.5px) scale(1.025,.98)}
      47%{transform:translate(-2.2px,0)}
      49%{transform:translate(1.8px,-1px)}
      52%,61%{transform:translate(0,0)}
      63%{transform:translate(0,2.5px)}
      66%,74%{transform:translate(0,0)}
      76%{transform:translate(0,3px) scale(1.015,.985)}
      78%{transform:translate(0,-1px)}
      81%,100%{transform:translate(0,0)}
    }
    @keyframes bpChassis{
      0%{opacity:0;transform:scale(1.55)}
      68%{opacity:1;transform:scale(.95)}
      84%{opacity:1;transform:scale(1.03)}
      100%{opacity:1;transform:none}
    }
    @keyframes bpShieldSlam{
      0%{opacity:0;transform:translateY(-64px) scale(1.18)}
      62%{opacity:1;transform:translateY(5px) scale(.97)}
      78%{opacity:1;transform:translateY(-2px) scale(1.015)}
      90%{opacity:1;transform:translateY(1px)}
      100%{opacity:1;transform:none}
    }
    @keyframes bpWingClampL{
      0%{opacity:0;transform:translateX(-72px) translateY(8px) rotate(-14deg) scale(.92)}
      64%{opacity:1;transform:translateX(5px) rotate(1.5deg)}
      80%{opacity:1;transform:translateX(-2.5px) rotate(-.8deg)}
      92%{opacity:1;transform:translateX(1px)}
      100%{opacity:1;transform:none}
    }
    @keyframes bpWingClampR{
      0%{opacity:0;transform:translateX(72px) translateY(8px) rotate(14deg) scale(.92)}
      64%{opacity:1;transform:translateX(-5px) rotate(-1.5deg)}
      80%{opacity:1;transform:translateX(2.5px) rotate(.8deg)}
      92%{opacity:1;transform:translateX(-1px)}
      100%{opacity:1;transform:none}
    }
    @keyframes bpRibsLock{
      0%{opacity:0;transform:scaleY(.18) scaleX(1.12)}
      68%{opacity:1;transform:scaleY(1.08) scaleX(.98)}
      100%{opacity:1;transform:none}
    }
    @keyframes bpPaulSlam{
      0%{opacity:0;transform:translateY(-40px) scale(1.22)}
      64%{opacity:1;transform:translateY(4px) scale(.96)}
      82%{opacity:1;transform:translateY(-1.5px)}
      100%{opacity:1;transform:none}
    }
    @keyframes bpCrestLock{
      0%{opacity:0;transform:translateY(-54px) scale(.86)}
      66%{opacity:1;transform:translateY(4px) scale(1.03)}
      84%{opacity:1;transform:translateY(-1.5px)}
      100%{opacity:1;transform:none}
    }
    @keyframes bpSpikeLock{
      0%{opacity:0;transform:translateY(44px) scale(.82)}
      68%{opacity:1;transform:translateY(-3.5px) scale(1.04)}
      100%{opacity:1;transform:none}
    }
    @keyframes bpCoreIgnite{
      0%{opacity:0;transform:scale(.18);filter:brightness(1)}
      42%{opacity:1;transform:scale(1.24);filter:brightness(2.5) drop-shadow(0 0 18px var(--rg))}
      72%{opacity:1;transform:scale(.94);filter:brightness(1.35) drop-shadow(0 0 8px var(--rg))}
      100%{opacity:1;transform:none;filter:brightness(1)}
    }
    @keyframes bpAuraIgnite{
      0%,74%{opacity:0;transform:scale(.35)}
      86%{opacity:.95;transform:scale(1.18)}
      100%{opacity:.78;transform:scale(1)}
    }
    @keyframes rbFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
    @keyframes rbPulse{0%,100%{opacity:.55;transform:scale(.96)}50%{opacity:.88;transform:scale(1.05)}}
    @keyframes rbGemGlow{0%,100%{filter:brightness(1)}50%{filter:brightness(1.28) drop-shadow(0 0 8px var(--rg))}}

    /* === AURA NỀN TỐI GIẢN (KHÔNG VÒNG XOAY, KHÔNG TIA PHÈN) === */
    .au-fx{position:absolute;inset:-14%;z-index:1;pointer-events:none;display:grid;place-items:center}
    .au-fx i{position:absolute;display:block;pointer-events:none}
    .au-fx .a-glow{width:82%;height:82%;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--rg) 26%,transparent) 0%,color-mix(in srgb,var(--rc) 10%,transparent) 44%,transparent 72%);animation:auraBreath 3.6s ease-in-out infinite}
    .au-fx .a-ember{width:3.8px;height:3.8px;border-radius:50%;background:var(--rg);box-shadow:0 0 7px var(--rc);bottom:18%;opacity:0;animation:auraRise 3s ease-out infinite}
    .au-fx .e1{left:24%;animation-delay:0s}.au-fx .e2{left:38%;animation-delay:.7s}.au-fx .e3{left:62%;animation-delay:1.2s}
    .au-fx .e4{left:74%;animation-delay:1.8s}.au-fx .e5{left:50%;animation-delay:.4s}.au-fx .e6{left:30%;animation-delay:2.1s}

    @keyframes auraBreath{0%,100%{transform:scale(.94);opacity:.48}50%{transform:scale(1.06);opacity:.88}}
    @keyframes auraRise{0%{transform:translateY(0) scale(.6);opacity:0}25%{opacity:.9}100%{transform:translateY(-58px) scale(.2);opacity:0}}

    .au-f{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--mt-sub)}
    .au-f input,.au-f textarea,.au-f select{width:100%;padding:9px 11px;border-radius:var(--mt-radius);border:1px solid var(--g);background:var(--mt-bg);color:var(--mt-text);outline:0;font:inherit}
    .au-f input:focus,.au-f textarea:focus,.au-f select:focus{border-color:var(--mt-main)}
    .au-pw-box{position:relative;display:flex;align-items:center}
    .au-pw-box input{padding-inline-end:36px}
    .au-pw-eye{
      position:absolute;right:8px;top:50%;transform:translateY(-50%);
      border:0;background:transparent;color:var(--mt-sub);cursor:pointer;
      padding:4px;display:inline-flex;align-items:center;justify-content:center;
      transition:color .14s;
    }
    .au-pw-eye:hover{color:var(--mt-main)}
    .au-pw-inline{
      flex:1;min-height:0;display:flex;flex-direction:column;
      align-items:center;justify-content:center;gap:14px;padding:12px 0;
    }
    .au-pw-inline form{width:min(360px,100%);display:flex;flex-direction:column;gap:14px}
    /* --- MÀN HÌNH ĐỒNG BỘ: TELEMETRY HUD + KINETIC RAIL + TIMELINE (KHÔNG BỌC KHUNG) --- */
    .au-sy-pane{
      flex:1;min-height:0;display:flex;flex-direction:column;gap:20px;padding:6px 0 2px;
    }
    .au-sy-hud{
      display:grid;grid-template-columns:1.5fr auto auto;align-items:center;gap:24px;
      padding:8px 0 20px;border-bottom:1px solid var(--g);flex:none;
    }
    .au-sy-status{display:flex;align-items:center;gap:14px;min-width:0}
    .au-sy-orb{
      position:relative;width:36px;height:36px;border-radius:50%;flex:none;
      display:grid;place-items:center;color:#56d364;
      background:color-mix(in srgb,currentColor 12%,transparent);
    }
    .au-sy-orb.pending{color:var(--mt-main)}
    .au-sy-orb.empty{color:var(--mt-sub)}
    .au-sy-orb::after{
      content:"";position:absolute;inset:-4px;border-radius:50%;
      border:1.5px solid currentColor;opacity:0;
      animation:syRadar 2.4s ease-out infinite;
    }
    .au-sy-orb.empty::after{animation:none;opacity:.18}
    @keyframes syRadar{0%{transform:scale(.85);opacity:.65}100%{transform:scale(1.42);opacity:0}}
    .au-sy-kicker{
      font:700 .66rem/1 var(--mt-font);letter-spacing:.14em;text-transform:uppercase;
      color:var(--mt-sub);margin-bottom:5px;
    }
    .au-sy-headline{font-size:1.3rem;font-weight:700;color:var(--mt-text);letter-spacing:-.02em;line-height:1.1}
    .au-sy-sub{font-size:.74rem;color:var(--mt-sub);margin-top:4px;font-variant-numeric:tabular-nums}
    .au-sy-stat{
      padding-inline-start:24px;border-inline-start:1px solid var(--g);text-align:right;flex:none;
    }
    .au-sy-num{
      font:700 1.95rem/1 var(--mt-font);color:var(--mt-text);letter-spacing:-.03em;
      font-variant-numeric:tabular-nums;
    }
    .au-sy-num.accent{color:var(--mt-main)}
    .au-sy-stat-lbl{
      font:600 .64rem/1 var(--mt-font);letter-spacing:.12em;text-transform:uppercase;
      color:var(--mt-sub);margin-top:6px;white-space:nowrap;
    }
    .au-sy-rail{
      display:grid;grid-template-columns:repeat(4,1fr);gap:8px;
      padding-bottom:16px;border-bottom:1px solid var(--g);flex:none;
    }
    .au-sy-act{
      position:relative;appearance:none;border:0;background:transparent;
      padding:12px 10px 14px;border-radius:8px;cursor:pointer;text-align:left;
      display:flex;flex-direction:column;gap:7px;overflow:hidden;
      color:var(--mt-text);--ac:var(--mt-main);
      transition:background .18s ease,transform .18s ease;
    }
    .au-sy-act::after{
      content:"";position:absolute;left:10px;right:10px;bottom:2px;height:2px;
      background:var(--ac);transform:scaleX(0);transform-origin:left center;
      transition:transform .24s cubic-bezier(.2,.9,.3,1);opacity:.9;
    }
    .au-sy-act:hover,.au-sy-act:focus-visible{
      background:color-mix(in srgb,var(--ac) 9%,transparent);outline:0;transform:translateY(-2px);
    }
    .au-sy-act:hover::after,.au-sy-act:focus-visible::after{transform:scaleX(1)}
    .au-sy-act .sy-ic{
      color:var(--ac);display:inline-flex;align-items:center;
      transition:transform .22s cubic-bezier(.2,1.2,.3,1);
    }
    .au-sy-act.is-up:hover .sy-ic{transform:translateY(-3px)}
    .au-sy-act.is-dn:hover .sy-ic{transform:translateY(3px)}
    .au-sy-act .sy-lbl{font:700 .88rem/1.15 var(--mt-font);color:var(--mt-text)}
    .au-sy-act .sy-cap{font:500 .7rem/1.2 var(--mt-font);color:var(--mt-sub)}
    .au-sy-hist-h{
      font-size:.68rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;
      color:var(--mt-sub);flex:none;display:flex;align-items:center;justify-content:space-between;
      margin-bottom:-6px;
    }
    .au-sy-timeline{
      flex:1 1 0;min-height:0;overflow-y:auto;position:relative;
      padding:4px 4px 10px 18px;display:flex;flex-direction:column;
    }
    .au-sy-timeline::before{
      content:"";position:absolute;left:5px;top:12px;bottom:14px;width:1px;
      background:linear-gradient(to bottom,var(--g),transparent);
    }
    .au-sy-row{
      position:relative;display:flex;align-items:center;gap:12px;
      padding:8px 10px;border-radius:6px;font-size:.8rem;
      transition:background .15s ease;
    }
    .au-sy-row:hover{background:rgba(255,255,255,.03)}
    .au-sy-node{
      position:absolute;left:-16.5px;top:50%;transform:translateY(-50%);
      width:8px;height:8px;border-radius:50%;background:var(--nc,var(--mt-main));
      box-shadow:0 0 0 3px var(--mt-sub-alt),0 0 8px color-mix(in srgb,var(--nc,var(--mt-main)) 55%,transparent);
    }
    .au-sy-tag{
      font:700 .7rem/1 var(--mt-font);letter-spacing:.04em;text-transform:uppercase;
      min-width:66px;flex:none;color:var(--nc,var(--mt-main));
    }
    .au-sy-detail{flex:1;min-width:0;color:var(--mt-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .au-sy-time{flex:none;color:var(--mt-sub);font-size:.73rem;font-variant-numeric:tabular-nums;text-align:right}
    .au-sy-time small{opacity:.65;margin-inline-start:6px}
    /* --- MÀN HÌNH ĐĂNG XUẤT: CINEMATIC TỐI GIẢN HỢP CHẤT HUB --- */
    .au-lo-pane{
      position:relative;flex:1;min-height:0;display:flex;flex-direction:column;
      align-items:center;justify-content:center;gap:18px;text-align:center;
      padding:12px 10px;overflow:hidden;
    }
    .au-lo-pane::before{
      content:"";position:absolute;width:380px;height:380px;border-radius:50%;
      background:radial-gradient(circle,color-mix(in srgb,var(--mt-error,#f85149) 14%,transparent) 0%,transparent 68%);
      pointer-events:none;transform:translateY(-48px);
    }
    .au-lo-hero{position:relative;display:inline-grid;place-items:center;z-index:1}
    .au-lo-ring{
      position:absolute;inset:-14px;width:calc(100% + 28px);height:calc(100% + 28px);
      pointer-events:none;animation:afSpinRev 18s linear infinite;
    }
    .au-lo-hero .au-av-wrap{filter:saturate(.68);opacity:.92}
    .au-lo-power{
      position:absolute;right:2px;bottom:2px;width:30px;height:30px;border-radius:50%;
      display:grid;place-items:center;background:var(--mt-sub-alt);
      color:var(--mt-error,#f85149);z-index:5;
      box-shadow:0 4px 14px rgba(0,0,0,.55);
    }
    .au-lo-kicker{
      position:relative;z-index:1;font:700 .66rem/1 var(--mt-font);
      letter-spacing:.2em;text-transform:uppercase;color:var(--mt-error,#f85149);opacity:.9;
    }
    .au-lo-title{
      position:relative;z-index:1;font-size:1.72rem;font-weight:700;
      color:var(--mt-text);letter-spacing:-.03em;line-height:1.15;margin-top:-10px;
    }
    .au-lo-sub{
      position:relative;z-index:1;font-size:.82rem;color:var(--mt-sub);
      display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;
      margin-top:-6px;
    }
    .au-lo-choices{
      position:relative;z-index:1;width:min(420px,96%);
      display:flex;flex-direction:column;margin-top:6px;
      border-top:1px solid var(--g);border-bottom:1px solid var(--g);
    }
    .au-lo-row{
      position:relative;appearance:none;border:0;background:transparent;width:100%;
      padding:15px 16px 15px 18px;display:flex;align-items:center;justify-content:space-between;
      gap:14px;text-align:left;cursor:pointer;color:var(--mt-text);
      --rc:var(--mt-main);
      transition:background .18s ease,padding-inline-start .2s ease;
    }
    .au-lo-row + .au-lo-row{border-top:1px solid color-mix(in srgb,var(--g) 65%,transparent)}
    .au-lo-row::before{
      content:"";position:absolute;left:0;top:10px;bottom:10px;width:2.5px;
      background:var(--rc);transform:scaleY(0);transform-origin:center;
      transition:transform .2s cubic-bezier(.2,.9,.3,1);
    }
    .au-lo-row:hover,.au-lo-row:focus-visible{
      background:color-mix(in srgb,var(--rc) 8%,transparent);
      padding-inline-start:22px;outline:0;
    }
    .au-lo-row:hover::before,.au-lo-row:focus-visible::before{transform:scaleY(1)}
    .au-lo-row.danger{--rc:var(--mt-error,#f85149)}
    .au-lo-row-main{display:flex;flex-direction:column;gap:3px;min-width:0}
    .au-lo-row-title{font:700 .92rem/1.2 var(--mt-font);color:var(--mt-text)}
    .au-lo-row.danger .au-lo-row-title{color:var(--mt-error,#f85149)}
    .au-lo-row-desc{font:400 .75rem/1.3 var(--mt-font);color:var(--mt-sub)}
    .au-lo-chev{
      color:var(--mt-sub);flex:none;font-size:1.05rem;
      transition:transform .2s ease,color .2s ease;
    }
    .au-lo-row:hover .au-lo-chev{transform:translateX(5px);color:var(--rc)}
    .au-lo-stay{
      position:relative;z-index:1;margin-top:2px;font-size:.8rem;color:var(--mt-sub);
    }
    @media (max-width:760px){
      .au-sy-hud{grid-template-columns:1fr 1fr;gap:14px}
      .au-sy-status{grid-column:1/-1}
      .au-sy-stat{padding-inline-start:0;border-inline-start:0;text-align:left}
      .au-sy-rail{grid-template-columns:repeat(2,1fr)}
    }
    .au-msg{min-height:1em;font-size:12px;color:var(--mt-sub)}
    .au-msg:empty{display:none}
    .au-msg.err{color:var(--mt-error)}
    .au-msg.ok{color:var(--mt-main)}
    .au-acts{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:flex-end;padding-top:10px;border-top:1px solid var(--g)}
    .au-note{font-size:12px;color:var(--mt-sub);line-height:1.5;padding:10px 12px;background:var(--mt-bg);border-radius:var(--mt-radius)}

    .ad-body{padding:0;display:flex;flex-direction:column;overflow:hidden;min-height:0;flex:1}
    .ad-users-pane{display:flex;flex-direction:column;flex:1;min-height:0}
    .ad-users-msg{padding:10px 22px 0;flex:none}
    .ad-users-msg:empty{display:none}
    .ad-role-sel{background:var(--mt-bg);color:var(--mt-text);border:1px solid var(--g);border-radius:4px;padding:5px 8px;font:600 .78rem/1.2 var(--mt-font);outline:0;cursor:pointer}
    .ad-role-sel:focus{border-color:var(--mt-main)}
    .ad-tbl-wrap{flex:1;min-height:0;overflow:auto;padding:8px 22px 14px;scrollbar-gutter:stable;overscroll-behavior:contain}
    .ad-tbl{width:100%;border-collapse:collapse;font-size:.84rem}
    .ad-tbl th,.ad-tbl td{padding:11px 10px;border-bottom:1px solid var(--g);text-align:left;vertical-align:middle}
    .ad-tbl thead th{position:sticky;top:0;z-index:2;background:var(--mt-sub-alt);color:var(--mt-sub);font-weight:600;white-space:nowrap;font-size:.78rem}
    .ad-user-cell{display:flex;align-items:center;gap:12px}
    .ad-presence{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;font-weight:600;font-size:.78rem}
    .ad-presence small{color:var(--mt-sub);font-weight:400;font-size:.72rem;margin-left:2px}
    .ad-live-dot{width:8px;height:8px;border-radius:50%;background:var(--mt-sub);flex:none;opacity:.65}
    .ad-live-dot.on{background:#56d364;opacity:1;box-shadow:0 0 0 3px rgba(86,211,100,.18)}
    .ad-live-dot.ban{background:var(--mt-error);opacity:1}
    .ad-acts{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
    .ad-stats-foot{
      flex:none;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px 22px;
      padding:9px 22px;border-top:1px solid var(--g);background:var(--mt-bg);font-size:.74rem;
    }
    .ad-stat-mini{display:inline-flex;align-items:center;gap:7px;color:var(--mt-sub);white-space:nowrap}
    .ad-stat-mini b{color:var(--mt-main);font-size:.86rem;font-weight:700}
    .ad-stat-mini.is-on b{color:#56d364}
    .ad-stat-mini.is-ban b{color:var(--mt-error)}

    /* Xác nhận mật khẩu quản trị bên trong Bảng Điều Khiển */
    .adm-pw-ov{
      position:absolute;inset:0;z-index:50;display:grid;place-items:center;padding:20px;
      background:rgba(10,11,14,.68);backdrop-filter:blur(2px);
    }
    .adm-pw-box{
      width:min(420px,100%);background:var(--mt-sub-alt);border:1px solid var(--g);
      border-radius:var(--mt-radius);padding:20px 22px;display:flex;flex-direction:column;gap:14px;
      box-shadow:0 22px 60px rgba(0,0,0,.6);
    }
    .adm-pw-title{font-size:.94rem;font-weight:700;color:var(--mt-text);margin:0}
    .adm-pw-act{font-size:.82rem;color:var(--mt-main);padding:8px 10px;background:var(--mt-bg);border-radius:var(--mt-radius);border-left:2px solid var(--mt-main)}
    .adm-pw-acts{display:flex;justify-content:flex-end;gap:18px;padding-top:6px}

    /* Tab Thông Báo — bố cục chia 2 cột + Xem Trực Tiếp */
    .ad-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    .nt-split{
      display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);
      flex:1;min-height:0;overflow:hidden;
    }
    .nt-left{
      display:flex;flex-direction:column;gap:14px;padding:18px 20px;
      overflow:auto;min-width:0;min-height:0;border-inline-end:1px solid var(--g);
      scrollbar-gutter:stable;overscroll-behavior:contain;
    }
    .nt-right{
      display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;
      background:var(--mt-bg);
    }
    .nt-prev-h{
      flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;
      padding:12px 20px;border-bottom:1px solid var(--g);background:var(--mt-sub-alt);
    }
    .nt-prev-h b{font-size:.82rem;font-weight:700;color:var(--mt-text);display:inline-flex;align-items:center;gap:8px}
    .nt-prev-acts{display:flex;align-items:center;gap:16px}
    .nt-stage{
      flex:1;min-height:0;overflow:auto;display:grid;place-items:safe center;padding:24px;
      background-image:radial-gradient(color-mix(in srgb,var(--mt-sub) 36%,transparent) 1px,transparent 1px);
      background-size:24px 24px;
    }
    .nt-stage .hn-card{width:min(540px,100%);min-height:248px;padding:28px 28px 22px}
    .nt-stage .hn-msg{font-size:clamp(1.28rem,2vw,1.72rem)}
    .nt-sev-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
    .nt-sev-btn{
      appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;
      padding:8px 6px;border-radius:var(--mt-radius);border:1px solid var(--g);
      background:var(--mt-bg);color:var(--mt-sub);font:600 .76rem/1.2 var(--mt-font);
      cursor:pointer;transition:border-color .15s,color .15s,background .15s;
    }
    .nt-sev-btn i{width:7px;height:7px;border-radius:50%;background:var(--sc);flex:none}
    .nt-sev-btn:hover{color:var(--mt-text);border-color:color-mix(in srgb,var(--sc) 60%,var(--g))}
    .nt-sev-btn.on{color:var(--mt-text);border-color:var(--sc);background:color-mix(in srgb,var(--sc) 14%,var(--mt-bg))}
    .nt-list-h{display:flex;align-items:center;justify-content:space-between;padding-top:4px}
    .nt-list-h span{font-size:.8rem;font-weight:600;color:var(--mt-text)}
    .ad-noti-item{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px solid var(--g)}
    .ad-noti-item:last-child{border-bottom:0}
    .nt-sev-tag{
      display:inline-flex;align-items:center;gap:6px;font-size:.69rem;font-weight:700;
      padding:2px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--sc) 55%,transparent);
      color:var(--sc);background:color-mix(in srgb,var(--sc) 12%,transparent);margin-bottom:5px;
    }
    .nt-sev-tag i{width:6px;height:6px;border-radius:50%;background:var(--sc)}
    .nt-tgt-tag{display:inline-flex;align-items:center;gap:5px;font-size:.69rem;font-weight:600;padding:2px 8px;border-radius:999px;border:1px solid var(--g);color:var(--mt-sub);margin-left:6px;margin-bottom:5px}
    .nt-targets-box{display:flex;flex-direction:column;gap:6px;max-height:142px;overflow:auto;padding:8px 10px;border:1px solid var(--g);border-radius:var(--mt-radius);background:var(--mt-bg);scrollbar-gutter:stable}
    .nt-tgt-row{display:flex;align-items:center;gap:8px;font-size:.8rem;color:var(--mt-text);cursor:pointer;padding:2px 0}
    .nt-tgt-row input{accent-color:var(--mt-main);margin:0}

    /* Overlay thông báo kiểu thẻ Hub theo mức độ */
    #hubNotiOv{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:22px;background:rgba(12,13,15,.72)}
    .hn-card{
      position:relative;width:min(640px,100%);min-height:270px;
      --c:var(--mt-main);--bm:6%;
      background:color-mix(in srgb,var(--c) var(--bm),var(--mt-sub-alt));
      color:var(--mt-text);border-radius:var(--mt-radius);padding:32px 34px 26px;
      display:flex;flex-direction:column;align-items:center;text-align:center;gap:13px;
      box-shadow:0 28px 90px rgba(0,0,0,.65),0 0 0 1px color-mix(in srgb,var(--c) 18%,transparent);
      overflow:visible;
    }
    .hn-card.sev-update{--c:#34d194;--bm:9%;box-shadow:0 28px 90px rgba(0,0,0,.65),0 0 42px rgba(52,209,148,.18)}
    .hn-card.sev-warn{--c:#f59e0b;--bm:10%;box-shadow:0 28px 90px rgba(0,0,0,.65),0 0 44px rgba(245,158,11,.22)}
    .hn-card.sev-urgent{--c:#f85149;--bm:13%;box-shadow:0 28px 90px rgba(0,0,0,.68),0 0 54px rgba(248,81,73,.3);animation:hnUrgentPulse 2.4s ease-in-out infinite}
    @keyframes hnUrgentPulse{
      0%,100%{box-shadow:0 28px 90px rgba(0,0,0,.68),0 0 36px rgba(248,81,73,.26)}
      50%{box-shadow:0 28px 90px rgba(0,0,0,.68),0 0 64px rgba(248,81,73,.48)}
    }
    .hn-frame{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;filter:url(#pen-soft);overflow:visible}
    .hn-frame .ol{fill:none;stroke:var(--c);stroke-width:1.6;opacity:.45}
    .hn-frame .ink{fill:none;stroke:var(--c);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 2;stroke-dashoffset:1.01;transition:stroke-dashoffset .85s ease}
    .hn-card.sev-urgent .hn-frame .ink{stroke-width:2.9}
    .hn-card.go .hn-frame .ink{stroke-dashoffset:0}
    .hn-art{position:relative;z-index:1;width:82px;height:78px;filter:url(#pen)}
    .hn-art svg{width:100%;height:100%;display:block;overflow:visible}
    .hn-art .ol{fill:none;stroke:var(--c);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.45}
    .hn-art .ink{fill:none;stroke:var(--c);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 2;stroke-dashoffset:1.01}
    .hn-art .fl{fill:var(--c);fill-opacity:0;stroke:none}
    .hn-card.go .hn-art .ink{stroke-dashoffset:0;transition:stroke-dashoffset var(--t,.55s) ease var(--d,0s)}
    .hn-card.go .hn-art .fl{fill-opacity:var(--fo,.24);transition:fill-opacity .45s ease .15s}
    .hn-card.go .hn-art-urgent svg{animation:hnBeat 1.8s ease-in-out .55s infinite}
    @keyframes hnBeat{0%,100%{transform:scale(1)}14%{transform:scale(1.07)}28%{transform:scale(1)}}
    .hn-pill{
      position:relative;z-index:1;display:inline-flex;align-items:center;gap:7px;
      padding:4px 12px;border-radius:999px;
      border:1px solid color-mix(in srgb,var(--c) 45%,transparent);
      background:color-mix(in srgb,var(--c) 14%,transparent);
      font:700 .72rem/1 var(--mt-font);letter-spacing:.08em;text-transform:uppercase;color:var(--c);
    }
    .hn-pill i{width:6px;height:6px;border-radius:50%;background:var(--c);flex:none}
    .hn-msg{position:relative;z-index:1;font-family:"Patrick Hand","Lexend Deca",cursive,sans-serif;font-size:clamp(1.5rem,3vw,2.15rem);font-weight:400;line-height:1.45;color:var(--mt-text);white-space:pre-wrap;max-width:540px;min-height:2.2em;word-break:break-word}
    .hn-msg.is-empty{opacity:.42}
    .hn-caret{display:inline-block;width:2px;height:1em;background:var(--c);margin-left:3px;vertical-align:-.12em;animation:hnBlink .75s steps(1,end) infinite}
    @keyframes hnBlink{50%{opacity:0}}
    .hn-bar{position:absolute;left:12px;right:12px;bottom:6px;height:2.8px;background:var(--c);border-radius:99px;transform-origin:left center;opacity:.88}
    @keyframes hnCount{from{transform:scaleX(1)}to{transform:scaleX(0)}}

    /* === SHOWCASE NGANG CÁC QUYỀN === */
    #rankShowOv{
      position:fixed;inset:0;z-index:2147483200;display:flex;flex-direction:column;justify-content:space-between;
      padding:22px var(--mt-pad) 26px;
      background:radial-gradient(circle at 50% 44%,color-mix(in srgb,var(--rc,#e2b714) 14%,var(--mt-bg)) 0%,var(--mt-bg) 68%);
      opacity:0;transition:opacity .24s ease;overflow:hidden;
    }
    #rankShowOv.go{opacity:1}
    #rankShowOv.out{opacity:0;pointer-events:none}
    .rs-top{display:flex;align-items:center;justify-content:space-between;max-width:1100px;width:100%;margin:0 auto}
    .rs-title{font:600 .86rem/1 var(--mt-font);letter-spacing:.16em;text-transform:uppercase;color:var(--mt-sub)}
    .rs-stage{position:relative;flex:1;min-height:290px;max-height:380px;width:100%;cursor:grab;user-select:none;touch-action:pan-y;overflow:visible}
    .rs-stage:active{cursor:grabbing}
    .rs-track{position:relative;width:100%;height:100%}
    .rs-item{
      position:absolute;left:50%;top:50%;display:flex;flex-direction:column;align-items:center;gap:14px;
      transition:transform .48s cubic-bezier(.18,.88,.24,1),opacity .4s ease;
    }
    .rs-item:not(.active){cursor:pointer}
    .rs-lbl{font:700 .78rem/1 var(--mt-font);letter-spacing:.08em;text-transform:uppercase;color:var(--rc);white-space:nowrap;opacity:.88}
    .rs-info{max-width:740px;width:100%;margin:0 auto;text-align:center;display:flex;flex-direction:column;gap:12px;padding:12px 16px 0}
    .rs-info-name{font:700 clamp(1.3rem,2.4vw,1.8rem)/1.2 var(--mt-font-logo);letter-spacing:.02em;display:inline-flex;align-items:center;justify-content:center;gap:10px}
    .rs-you{font:600 .68rem/1 var(--mt-font);letter-spacing:.08em;text-transform:uppercase;color:var(--mt-sub);border:1px solid var(--g);padding:3px 8px;border-radius:999px}
    .rs-perks{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 26px}
    .rs-perk{display:inline-flex;align-items:center;gap:8px;font-size:.86rem;color:var(--mt-text);opacity:.9}
    .rs-perk i{width:6px;height:6px;border-radius:50%;flex:none}

    /* === MÀN XUẤT HIỆN / CHUYỂN QUYỀN PHONG CÁCH HUB === */
    #rankUpOv{
      position:fixed;inset:0;z-index:2147483500;display:flex;align-items:center;justify-content:center;
      background:radial-gradient(circle at center,color-mix(in srgb,var(--rc) 18%,#1b1d20) 0%,#121315 74%);
      opacity:0;transition:opacity .3s ease;overflow:hidden;
    }
    #rankUpOv.go{opacity:1}
    #rankUpOv.out{opacity:0;pointer-events:none}
    .ru-grid{
      position:absolute;inset:0;opacity:.14;pointer-events:none;
      background-image:radial-gradient(var(--mt-sub) 1px,transparent 1px);
      background-size:28px 28px;
    }
    .ru-frame-wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;pointer-events:none}
    .ru-frame{width:min(820px,94vw);height:min(540px,84dvh);filter:url(#pen-soft);overflow:visible}
    .ru-frame .ol{fill:none;stroke:var(--rc);stroke-width:1.4;opacity:.28}
    .ru-frame .ink{fill:none;stroke:var(--rc);stroke-width:2;stroke-dasharray:1 2;stroke-dashoffset:1.01;transition:stroke-dashoffset 1.1s ease .2s}
    #rankUpOv.go .ru-frame .ink{stroke-dashoffset:0}
    .ru-stage{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:24px}
    .ru-top-lbl{font:700 .78rem/1 var(--mt-font);letter-spacing:.34em;text-transform:uppercase;color:var(--rg);opacity:0;transform:translateY(-12px)}
    #rankUpOv.go .ru-top-lbl{animation:ruDrop .45s ease .15s forwards}
    .ru-crest-wrap{position:relative;width:260px;height:260px;display:grid;place-items:center}
    .ru-ring{position:absolute;inset:18px;border-radius:50%;border:2px solid var(--rg);opacity:0;pointer-events:none;box-shadow:0 0 24px var(--rc)}
    #rankUpOv.go .ru-ring.r1{animation:ruRing .95s ease-out .9s both}
    #rankUpOv.go .ru-ring.r2{animation:ruRing 1.2s ease-out 1.08s both}
    .ru-line{position:absolute;left:-20%;right:-20%;height:1.5px;background:linear-gradient(90deg,transparent,var(--rg),transparent);opacity:0;transform:scaleX(0)}
    #rankUpOv.go .ru-line{animation:ruFlashLine .65s ease .88s both}
    @keyframes ruFlashLine{0%{opacity:0;transform:scaleX(0)}30%{opacity:.9;transform:scaleX(1)}100%{opacity:0;transform:scaleX(1.2)}}
    @keyframes ruRing{0%{transform:scale(.3);opacity:.9}100%{transform:scale(2.1);opacity:0}}
    .ru-sparks{position:absolute;left:50%;top:50%;pointer-events:none}
    .ru-sp{position:absolute;width:var(--sz);height:var(--sz);border-radius:50%;background:var(--rg);box-shadow:0 0 10px var(--rc);transform:rotate(var(--a)) translateX(0);opacity:0}
    #rankUpOv.go.is-up .ru-sp{animation:ruSpark .92s ease-out calc(.92s + var(--d)) both}
    @keyframes ruSpark{0%{transform:rotate(var(--a)) translateX(0) scale(1);opacity:1}100%{transform:rotate(var(--a)) translateX(var(--dist)) scale(.1);opacity:0}}

    .ru-phase-old,.ru-phase-new{position:absolute;display:grid;place-items:center}
    #rankUpOv.go.is-up .ru-old-b .bp-wl{animation:disWingL .55s ease-in .45s forwards}
    #rankUpOv.go.is-up .ru-old-b .bp-wr{animation:disWingR .55s ease-in .45s forwards}
    #rankUpOv.go.is-up .ru-old-b .bp-wb{animation:disCore .52s ease-in .46s forwards}
    #rankUpOv.go.is-up .ru-old-b .bp-paul{animation:disUp .5s ease-in .45s forwards}
    #rankUpOv.go.is-up .ru-old-b .bp-crest{animation:disUp .5s ease-in .45s forwards}
    #rankUpOv.go.is-up .ru-old-b .bp-accent{animation:disDown .5s ease-in .45s forwards}
    #rankUpOv.go.is-up .ru-old-b .bp-shield,#rankUpOv.go.is-up .ru-old-b .bp-ribs,#rankUpOv.go.is-up .ru-old-b .bp-gem,#rankUpOv.go.is-up .ru-old-b .bp-aura,#rankUpOv.go.is-up .ru-old-b .bp-halo{animation:disCore .48s ease-in .5s forwards}

    #rankUpOv.go.is-down .ru-old-b .bp-wl{animation:fallWingL .7s ease-in .42s forwards}
    #rankUpOv.go.is-down .ru-old-b .bp-wr{animation:fallWingR .7s ease-in .42s forwards}
    #rankUpOv.go.is-down .ru-old-b .bp-wb{animation:disDown .62s ease-in .44s forwards}
    #rankUpOv.go.is-down .ru-old-b .bp-crest,#rankUpOv.go.is-down .ru-old-b .bp-paul{animation:disUp .6s ease-in .42s forwards}
    #rankUpOv.go.is-down .ru-old-b .bp-accent{animation:disDown .55s ease-in .45s forwards}
    #rankUpOv.go.is-down .ru-old-b .bp-shield,#rankUpOv.go.is-down .ru-old-b .bp-ribs,#rankUpOv.go.is-down .ru-old-b .bp-gem,#rankUpOv.go.is-down .ru-old-b .bp-aura,#rankUpOv.go.is-down .ru-old-b .bp-halo{animation:disCore .55s ease-in .52s forwards}

    @keyframes disWingL{to{opacity:0;transform:translate(-74px,-16px) rotate(-38deg) scale(.6)}}
    @keyframes disWingR{to{opacity:0;transform:translate(74px,-16px) rotate(38deg) scale(.6)}}
    @keyframes fallWingL{to{opacity:0;transform:translate(-44px,66px) rotate(-42deg) scale(.7)}}
    @keyframes fallWingR{to{opacity:0;transform:translate(44px,66px) rotate(42deg) scale(.7)}}
    @keyframes disUp{to{opacity:0;transform:translateY(-64px) scale(.6)}}
    @keyframes disDown{to{opacity:0;transform:translateY(56px) scale(.6)}}
    @keyframes disCore{to{opacity:0;transform:scale(.22);filter:brightness(2)}}

    .ru-phase-new .bp{opacity:0}
    .ru-phase-new .au-fx{opacity:0}
    #rankUpOv.go .ru-new-b .au-fx{animation:bpAuraIn .7s ease 1.18s both}
    #rankUpOv.go .ru-new-b .bp-aura{animation:bpAuraIn .75s ease .82s both}
    #rankUpOv.go .ru-new-b .bp-halo{animation:bpHaloIn .9s cubic-bezier(.2,.9,.3,1) .86s both}
    #rankUpOv.go .ru-new-b .bp-shield{animation:bpShield .6s cubic-bezier(.16,1.32,.34,1) .8s both}
    #rankUpOv.go .ru-new-b .bp-wb{animation:bpBackIn .64s cubic-bezier(.16,1.28,.34,1) .92s both}
    #rankUpOv.go .ru-new-b .bp-wl{animation:bpWingL .68s cubic-bezier(.16,1.3,.34,1) .98s both}
    #rankUpOv.go .ru-new-b .bp-wr{animation:bpWingR .68s cubic-bezier(.16,1.3,.34,1) .98s both}
    #rankUpOv.go .ru-new-b .bp-ribs{animation:bpRibs .46s ease 1.08s both}
    #rankUpOv.go .ru-new-b .bp-paul{animation:bpPaul .52s cubic-bezier(.16,1.34,.34,1) 1.1s both}
    #rankUpOv.go .ru-new-b .bp-crest{animation:bpCrest .6s cubic-bezier(.16,1.32,.34,1) 1.16s both}
    #rankUpOv.go .ru-new-b .bp-accent{animation:bpAccent .54s cubic-bezier(.16,1.3,.34,1) 1.2s both}
    #rankUpOv.go .ru-new-b .bp-gem{animation:bpGem .62s cubic-bezier(.2,1.55,.34,1) 1.28s both}
    #rankUpOv.go .ru-new-b .rb-svg{animation:rbFloat 3.6s ease-in-out 1.9s infinite}

    .ru-banner{min-width:min(360px,84vw);padding:12px 26px;opacity:0;transform:translateY(12px)}
    #rankUpOv.go .ru-banner{animation:ruDrop .48s ease 1.38s forwards}
    @keyframes ruDrop{to{opacity:1;transform:none}}
    .ru-role-big{font:700 clamp(1.55rem,3.4vw,2.2rem)/1.18 var(--mt-font-logo);letter-spacing:.04em;color:var(--rg);text-shadow:0 0 22px color-mix(in srgb,var(--rc) 55%,transparent)}
    .ru-sub{margin-top:6px;font:500 .84rem/1.3 var(--mt-font);color:var(--mt-sub)}
    .ru-ok{margin-top:8px;font-size:.86rem;color:var(--mt-text);opacity:0}
    #rankUpOv.go .ru-ok{animation:ruDrop .4s ease 1.65s forwards}

    @media (max-width:900px),(hover:none) and (pointer:coarse){
      .au-f input,.au-f textarea,.au-f select,.ad-role-sel,.adm-pw-in{font-size:16px !important}
    }
    @media (max-width:920px){
      .nt-split{grid-template-columns:1fr;overflow:auto}
      .nt-left{overflow:visible;border-inline-end:0;border-bottom:1px solid var(--g)}
      .nt-right{overflow:visible}
    }
    @media (max-width:640px){
      #adminDlg{width:calc(100dvw - 12px);height:92dvh;max-height:92dvh}
      .au-h{padding:10px 14px;gap:10px}
      .au-h-left{gap:10px 14px}
      .au-h-tabs{padding-inline-start:0;border-inline-start:0;gap:14px}
      .au-profile{flex-direction:column;text-align:center;gap:12px}
      .au-sync{justify-content:center}
      .ad-tbl-wrap{padding:6px 12px 12px;-webkit-overflow-scrolling:touch}
      .ad-tbl{min-width:560px;font-size:.8rem}
      .ad-stats-foot{padding:8px 14px;gap:6px 14px;justify-content:flex-start}
      .ad-grid2{grid-template-columns:1fr}
      .nt-left{padding:14px}
      .nt-prev-h{padding:10px 14px;flex-wrap:wrap}
      .nt-stage{padding:14px}
      .nt-sev-row{grid-template-columns:repeat(2,minmax(0,1fr))}
      .rs-info{padding:10px 12px 0}
      .rs-perks{gap:8px 16px}
      .rs-perk{font-size:.8rem}
      .au-acts{justify-content:center}
      .hn-card{padding:26px 20px 22px}
    }
    @media (max-width:560px){
      #accountBtn .au-btn-lbl{display:none}
      #accountBtn{padding:0;width:2.35rem;height:2.35rem;justify-content:center}
      #accountBtn .au-btn-av-wrap{display:inline-flex!important;margin-inline-end:0!important}
      #accountBtn .au-btn-av-wrap .au-av-wrap{display:inline-grid!important}
      #accountBtn .au-btn-av-wrap .au-av-core{display:grid!important}
      #accountBtn .au-btn-av-wrap .au-av-core span{display:block!important}
    }
  `;

  function injectStyle() {
    if (document.getElementById('hub-auth-css')) return;
    const st = document.createElement('style');
    st.id = 'hub-auth-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  let btnEl = null, panelBtnEl = null, dlgEl = null, adminDlgEl = null;

  async function resolveLoginEmail(rawInput) {
    const s = String(rawInput || '').trim();
    if (!s) return '';
    if (s.includes('@')) return s.toLowerCase();
    const { data, error } = await sb.rpc('lookup_email_by_username', { p_username: s });
    return (!error && data) ? String(data).toLowerCase() : '';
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

  const AVATAR_FRAMES = [
    { id: 'none', label: 'Không khung' },
    /* 8 Khung Rank: từ tĩnh đơn giản -> động hoành tráng */
    { id: 'rank-guest', label: 'Khách' },
    { id: 'rank-user', label: 'Cấp 1' },
    { id: 'rank-contributor', label: 'Cấp 2' },
    { id: 'rank-moderator', label: 'Cấp 3' },
    { id: 'rank-coordinator', label: 'Cộng tác viên' },
    { id: 'rank-admin', label: 'Điều hành viên' },
    { id: 'rank-super_admin', label: 'Quản trị viên' },
    { id: 'rank-owner', label: 'Chủ sở hữu' },
    /* Khung chủ đề tĩnh */
    { id: 'th-rose', label: 'Hồng phấn' },
    { id: 'th-ocean', label: 'Đại dương' },
    { id: 'th-amber', label: 'Hổ phách' },
    { id: 'th-mint', label: 'Bạc hà' },
    { id: 'th-slate', label: 'Xám khói' },
    { id: 'th-sakura', label: 'Anh đào' },
    /* Khung chủ đề động */
    { id: 'th-aurora', label: 'Cực quang' },
    { id: 'th-neon', label: 'Xung neon' },
    { id: 'th-cyber', label: 'Cyber' },
    { id: 'th-orbit', label: 'Quỹ đạo' },
    { id: 'th-prism', label: 'Lăng kính' },
    { id: 'th-gold-liquid', label: 'Vàng lỏng' },
    { id: 'th-lightning', label: 'Sấm sét' },
    { id: 'th-void', label: 'Hố đen' },
    { id: 'th-sunset', label: 'Hoàng hôn' }
  ];

  function hashStr(s) {
    let h = 2166136261;
    const str = String(s || 'nan');
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function avatarFrameSvg(frameId) {
    if (!frameId || frameId === 'none') return '';
    if (frameId === 'th-sakura') {
      return `<svg class="au-av-frame-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="22" cy="22" r="4.2" fill="#ffc1d9"/><circle cx="27" cy="18" r="3.4" fill="#ffe1ed"/>
        <circle cx="98" cy="96" r="3.8" fill="#ffc1d9"/><circle cx="93" cy="100" r="3.1" fill="#ffe1ed"/>
        <circle cx="24.5" cy="20.5" r="1.5" fill="#fff099"/><circle cx="95.5" cy="98" r="1.3" fill="#fff099"/>
      </svg>`;
    }
    if (frameId === 'rank-coordinator') {
      return `<svg class="au-av-frame-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="60" cy="4" r="2.6" fill="#e9d5ff"/>
        <circle cx="116" cy="60" r="1.9" fill="#c4b5fd"/>
        <circle cx="60" cy="116" r="2.2" fill="#a78bfa"/>
      </svg>`;
    }
    if (frameId === 'rank-admin') {
      return `<svg class="au-av-frame-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="57" stroke="rgba(110,231,183,.32)" stroke-width="1" stroke-dasharray="10 14"/>
        <path d="M60 0l2.2 5.2L67 7l-4.8 1.8L60 14l-2.2-5.2L53 7l4.8-1.8z" fill="#fef08a"/>
      </svg>`;
    }
    if (frameId === 'rank-super_admin') {
      return `<svg class="au-av-frame-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="57" stroke="rgba(255,190,85,.42)" stroke-width="1.2" stroke-dasharray="16 12"/>
        <circle cx="60" cy="3" r="3" fill="#fff3b0"/>
        <circle cx="60" cy="117" r="2.6" fill="#ff7b00"/>
      </svg>`;
    }
    if (frameId === 'rank-owner') {
      return `<svg class="au-av-frame-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="58" stroke="rgba(255,243,168,.55)" stroke-width="1.3" stroke-dasharray="8 10"/>
        <path d="M60 0l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#67e8f9"/>
        <path d="M60 106l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fde68a"/>
        <circle cx="3" cy="60" r="2.6" fill="#d8b4fe"/>
        <circle cx="117" cy="60" r="2.6" fill="#fde68a"/>
      </svg>`;
    }
    return '';
  }

  function getAvatarCatalog() {
    const cat = window.HUB_AVATARS;
    if (!cat || !Array.isArray(cat.items)) return { categories: [], items: [] };
    const counts = {};
    cat.items.forEach(it => { counts[it.cat] = (counts[it.cat] || 0) + 1; });
    const categories = (cat.categories || []).filter(c => counts[c.id] > 0);
    return { categories, items: cat.items };
  }

  function deterministicAvatarSrc(seed) {
    const items = getAvatarCatalog().items;
    if (!items.length) return '';
    return items[hashStr(seed) % items.length].src;
  }

  function resolveAvatarUrl(rawUrl, userObj, opts = {}) {
    const raw = String(rawUrl || '').trim();
    if (raw.startsWith('preset:')) {
      const id = raw.slice(7);
      const it = getAvatarCatalog().items.find(x => x.id === id);
      if (it) return it.src;
    }
    if (/^(https?:|data:|avatars\/)/i.test(raw)) return raw;
    const u = userObj || null;
    const gPic = u && u.user_metadata && (u.user_metadata.avatar_url || u.user_metadata.picture);
    if (typeof gPic === 'string' && /^https?:/i.test(gPic)) return gPic;
    if (opts && opts.fallbackRandom) {
      return deterministicAvatarSrc((u && (u.id || u.display_name || u.email)) || 'nan');
    }
    return '';
  }

  function avatarWithFrameHtml(userLike, size = 44, opts = {}) {
    const u = userLike || {};
    const name = u.display_name || u.name || u.email || 'U';
    const rawAv = u.avatar_url || '';
    const frameId = opts.frameOverride !== undefined ? opts.frameOverride : (u.avatar_frame || '');
    const avUrl = resolveAvatarUrl(rawAv, u, { fallbackRandom: opts.fallbackRandom !== false });
    const letter = (String(name).trim()[0] || 'U').toUpperCase();
    const hasFrame = !!(frameId && frameId !== 'none');
    const ringHtml = hasFrame ? `<span class="au-af-ring ${escapeHtml(frameId)}"></span>` : '';
    const inner = avUrl
      ? `<img src="${escapeHtml(avUrl)}" alt="" loading="lazy">`
      : `<span>${escapeHtml(letter)}</span>`;
    return `<span class="au-av-wrap ${size <= 36 ? 'sz-sm ' : ''}${hasFrame ? 'has-' + escapeHtml(frameId) : 'no-frame'}" style="width:${size}px;height:${size}px">
      ${ringHtml}
      <span class="au-av-core" style="font-size:${Math.max(11, Math.round(size * 0.34))}px">${inner}</span>
      ${hasFrame ? avatarFrameSvg(frameId, u.id || name) : ''}
    </span>`;
  }

  function currentAvatarRaw() {
    return (curProfile && curProfile.avatar_url) || '';
  }

  function currentFrameId() {
    return (curProfile && curProfile.avatar_frame) || 'none';
  }

  async function saveAvatarFrame(frameId) {
    if (!sb || !curUser) return { ok: false, error: new Error('Chưa đăng nhập.') };
    const val = (!frameId || frameId === 'none') ? null : frameId;
    const { error } = await sb.from('profiles').update({ avatar_frame: val }).eq('id', curUser.id);
    if (error) {
      const msg = String(error.message || '');
      if (/avatar_frame|column/i.test(msg)) {
        return { ok: false, error: new Error('Chưa thêm cột avatar_frame trên Supabase — hãy chạy lại mục 10 trong supabase-schema.sql.') };
      }
      return { ok: false, error };
    }
    if (!curProfile) curProfile = { id: curUser.id, display_name: bestName(), role: 'user' };
    curProfile.avatar_frame = val;
    renderBtn();
    return { ok: true };
  }

  function cropImageToWebpBlob(file, size = 256) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const cv = document.createElement('canvas');
          cv.width = size; cv.height = size;
          const ctx = cv.getContext('2d');
          const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
          const sx = Math.floor(((img.naturalWidth || img.width) - side) / 2);
          const sy = Math.floor(((img.naturalHeight || img.height) - side) / 2);
          ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
          cv.toBlob(blob => {
            URL.revokeObjectURL(url);
            if (!blob) reject(new Error('Không nén được ảnh.'));
            else resolve(blob);
          }, 'image/webp', 0.84);
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('File không phải ảnh hợp lệ.'));
      };
      img.src = url;
    });
  }

  async function saveAvatarChoice(rawValue, removeOldUpload = false) {
    if (!sb || !curUser) return { ok: false, error: new Error('Chưa đăng nhập.') };
    const { error } = await sb.from('profiles').update({ avatar_url: rawValue || null }).eq('id', curUser.id);
    if (error) {
      const msg = String(error.message || '');
      if (/avatar_url|column/i.test(msg)) {
        return { ok: false, error: new Error('Chưa thêm cột avatar_url trên Supabase — hãy chạy phần 10 trong supabase-schema.sql.') };
      }
      return { ok: false, error };
    }
    if (!curProfile) curProfile = { id: curUser.id, display_name: bestName(), role: 'user' };
    curProfile.avatar_url = rawValue || null;
    if (removeOldUpload) {
      sb.storage.from('avatars').remove([`${curUser.id}.webp`]).catch(() => {});
    }
    renderBtn();
    return { ok: true };
  }

  function renderBtn() {
    if (!btnEl) return;
    let lblEl = btnEl.querySelector('.au-btn-lbl');
    if (!lblEl) {
      const kids = [...btnEl.children].filter(el => el.tagName === 'SPAN' && !el.classList.contains('au-btn-av-wrap'));
      lblEl = kids[kids.length - 1] || null;
      if (lblEl) lblEl.classList.add('au-btn-lbl');
    }
    if (curUser) {
      btnEl.classList.add('signed');
      const lbl = bestName();
      const avUser = {
        id: curUser.id,
        display_name: lbl,
        avatar_url: currentAvatarRaw(),
        avatar_frame: currentFrameId(),
        user_metadata: curUser.user_metadata
      };
      const avUrl = resolveAvatarUrl(avUser.avatar_url, curUser, { fallbackRandom: true });
      const oldSvg = btnEl.querySelector('svg');
      const oldWrap = btnEl.querySelector('.au-btn-av-wrap');
      const oldImg = btnEl.querySelector('img.au-btn-av');
      if (oldImg) oldImg.remove();
      if (avUrl) {
        const html = avatarWithFrameHtml(avUser, 24, { fallbackRandom: true });
        if (oldWrap) {
          oldWrap.innerHTML = html;
        } else {
          const sp = document.createElement('span');
          sp.className = 'au-btn-av-wrap';
          sp.style.cssText = 'display:inline-flex;align-items:center;flex:none;margin-inline-end:6px';
          sp.innerHTML = html;
          btnEl.insertBefore(sp, lblEl);
        }
        if (oldSvg) oldSvg.style.display = 'none';
      } else {
        if (oldWrap) oldWrap.remove();
        if (oldSvg) oldSvg.style.display = '';
      }
      if (lblEl) lblEl.textContent = lbl;
      btnEl.title = `Tài khoản: ${lbl}`;
    } else {
      btnEl.classList.remove('signed');
      const oldWrap = btnEl.querySelector('.au-btn-av-wrap');
      if (oldWrap) oldWrap.remove();
      const oldImg = btnEl.querySelector('img.au-btn-av');
      if (oldImg) oldImg.remove();
      const oldSvg = btnEl.querySelector('svg');
      if (oldSvg) oldSvg.style.display = '';
      if (lblEl) lblEl.textContent = 'đăng nhập';
      btnEl.title = 'Đăng nhập để đồng bộ điện thoại & máy tính';
    }
    syncPanelButton();
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------- Thông báo kiểu thẻ Hub theo mức độ ---------- */
  function buildNotiCardHtml(noti, opts = {}) {
    const lv = getNotiMeta(noti && noti.severity);
    const dur = Math.max(0, Number(noti && noti.duration_sec) || 0);
    const typedId = opts.typedId || 'hnTyped';
    const caretId = opts.caretId || 'hnCaret';
    const okBtn = opts.preview
      ? `<span class="au-txt pri" style="position:relative;z-index:1;font-size:.95rem;margin-top:4px;color:${lv.color};pointer-events:none">Đã Hiểu</span>`
      : `<button type="button" class="au-txt pri" id="hnOk" style="position:relative;z-index:1;font-size:.95rem;margin-top:4px;color:${lv.color}">Đã Hiểu</button>`;
    return `<div class="hn-card sev-${lv.key}">
      <svg class="hn-frame" viewBox="0 0 640 300" preserveAspectRatio="none" aria-hidden="true">
        <rect class="ol" x="3" y="3" width="634" height="294" rx="10"/>
        <rect class="ink" pathLength="1" x="3" y="3" width="634" height="294" rx="10"/>
      </svg>
      ${artNotiIcon(lv.key)}
      <div class="hn-pill"><i></i><span>${escapeHtml(lv.badge)}</span></div>
      <div class="hn-msg ${opts.empty ? 'is-empty' : ''}"><span id="${typedId}">${opts.staticText !== undefined ? escapeHtml(opts.staticText) : ''}</span><i class="hn-caret" id="${caretId}"></i></div>
      ${okBtn}
      ${dur > 0 ? `<div class="hn-bar" style="animation:hnCount ${dur}s linear forwards"></div>` : ''}
    </div>`;
  }

  function runTypewriter(typedEl, caretEl, fullText) {
    if (!typedEl) return 0;
    typedEl.textContent = '';
    if (caretEl) caretEl.style.opacity = '1';
    if (!fullText) return 0;
    let i = 0;
    const stepMs = Math.max(22, Math.min(48, Math.round(1800 / Math.max(12, fullText.length))));
    const timer = setInterval(() => {
      if (!typedEl.isConnected) { clearInterval(timer); return; }
      i++;
      typedEl.textContent = fullText.slice(0, i);
      if (i >= fullText.length) {
        clearInterval(timer);
        setTimeout(() => { if (caretEl && caretEl.isConnected) caretEl.style.opacity = '0'; }, 900);
      }
    }, stepMs);
    return timer;
  }

  function showNotification(noti, opts = {}) {
    if (!noti || document.getElementById('hubNotiOv')) return;
    if (!opts.isPreview) incSeenNoti(seenKeyOf(noti));
    const ov = document.createElement('div');
    ov.id = 'hubNotiOv';
    ov.setAttribute('role', 'alertdialog');
    const dur = Math.max(0, Number(noti.duration_sec) || 0);
    const fullText = String(noti.message || '');
    ov.innerHTML = buildNotiCardHtml(noti, { typedId: 'hnTyped', caretId: 'hnCaret' });
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.querySelector('.hn-card').classList.add('go'));

    const typeTimer = runTypewriter(ov.querySelector('#hnTyped'), ov.querySelector('#hnCaret'), fullText);
    let t = 0;
    const close = () => { clearTimeout(t); clearInterval(typeTimer); ov.remove(); if (typeof opts.onClose === 'function') opts.onClose(); };
    ov.querySelector('#hnOk').onclick = close;
    if (dur > 0) t = setTimeout(close, dur * 1000);
  }

  function checkDueNotifications(eventType, subjId) {
    if (!cachedNotis.length) return;
    const seen = getSeenMap();
    const now = Date.now();
    for (const n of cachedNotis) {
      if (!n.active) continue;
      if (n.target_type === 'selected') {
        if (!curUser || !Array.isArray(n.target_users) || !n.target_users.includes(curUser.id)) continue;
      }
      const limit = (n.max_shows === 0) ? Infinity : (Number(n.max_shows) || 1);
      const count = Number(seen[seenKeyOf(n)]) || 0;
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
      const subj = subjectIdFromSrc((fr && fr.getAttribute('src')) || '');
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
    adminDlgEl.setAttribute('closedby', 'none');
    adminDlgEl.setAttribute('aria-labelledby', 'admDlgTitle');
    adminDlgEl.addEventListener('cancel', e => e.preventDefault());
    document.body.appendChild(adminDlgEl);
    return adminDlgEl;
  }

  /* Hộp xác nhận mật khẩu quản trị (xác thực trực tiếp qua Supabase Auth, KHÔNG hardcode) */
  function confirmAdminPassword(hostDlg, actionLabel) {
    return new Promise(resolve => {
      if (!curUser || !curUser.email) { resolve(false); return; }
      const old = hostDlg.querySelector('.adm-pw-ov');
      if (old) old.remove();
      const ov = document.createElement('div');
      ov.className = 'adm-pw-ov';
      ov.innerHTML = `
        <form class="adm-pw-box" autocomplete="off">
          <h3 class="adm-pw-title">Xác Nhận Mật Khẩu Quản Trị</h3>
          <div class="adm-pw-act">${escapeHtml(actionLabel)}</div>
          <label class="au-f">Mật Khẩu
            <input type="password" class="adm-pw-in" required autocomplete="current-password" placeholder="Nhập mật khẩu">
          </label>
          <div class="au-msg err adm-pw-err"></div>
          <div class="adm-pw-acts">
            <button type="button" class="au-txt" data-pw-cancel>Hủy</button>
            <button type="submit" class="au-txt pri" data-pw-ok>Xác Nhận</button>
          </div>
        </form>`;
      hostDlg.appendChild(ov);
      const form = ov.querySelector('form');
      const pwIn = ov.querySelector('.adm-pw-in');
      const errEl = ov.querySelector('.adm-pw-err');
      const okBtn = ov.querySelector('[data-pw-ok]');
      let busy = false;
      const done = ok => { ov.remove(); resolve(ok); };
      ov.querySelector('[data-pw-cancel]').onclick = () => done(false);
      form.onsubmit = async ev => {
        ev.preventDefault();
        if (busy) return;
        const password = pwIn.value;
        if (!password) { errEl.textContent = 'Vui lòng nhập mật khẩu.'; return; }
        busy = true;
        okBtn.disabled = true;
        errEl.className = 'au-msg adm-pw-err';
        errEl.textContent = 'Đang xác thực...';
        const { data, error } = await sb.auth.signInWithPassword({ email: curUser.email, password });
        if (error || !data || !data.user || data.user.id !== curUser.id) {
          busy = false;
          okBtn.disabled = false;
          errEl.className = 'au-msg err adm-pw-err';
          errEl.textContent = 'Mật khẩu không đúng.';
          pwIn.select();
          return;
        }
        done(true);
      };
      setTimeout(() => pwIn.focus(), 20);
    });
  }

  async function openControlPanel() {
    if (!curUser) return;
    await loadProfile(false);
    const myRole = (curProfile && !curProfile.is_banned && curProfile.role) || 'user';
    if (!isStaffRole(myRole)) return;
    const canUsers = isAdminRole(myRole);
    const dlg = buildAdminDialog();
    let tab = canUsers ? 'users' : 'noti';
    let panelRefreshTimer = 0;
    let previewTypeTimer = 0;
    let onRefreshClick = null;

    const cleanupTimers = () => {
      clearInterval(panelRefreshTimer);
      panelRefreshTimer = 0;
      clearInterval(previewTypeTimer);
      previewTypeTimer = 0;
    };
    dlg.onclose = cleanupTimers;

    const paint = async () => {
      cleanupTimers();
      onRefreshClick = null;
      dlg.innerHTML = `
        <div class="au-h">
          <div class="au-h-left">
            <h2 id="admDlgTitle">${rankBadgeHtml(myRole, { size: 30, noAura: true })}Bảng Điều Khiển</h2>
            <div class="au-h-tabs">
              ${canUsers ? `<button type="button" class="au-txt ${tab === 'users' ? 'on' : ''}" data-tab="users">Tài Khoản</button>` : ''}
              <button type="button" class="au-txt ${tab === 'noti' ? 'on' : ''}" data-tab="noti">Thông Báo</button>
              ${canUsers ? `<button type="button" class="au-txt ${tab === 'perms' ? 'on' : ''}" data-tab="perms">Phân Quyền</button>` : ''}
            </div>
          </div>
          <div class="au-h-right">
            <button type="button" class="au-txt pri" id="admTopRefresh">Tải Lại</button>
            <button type="button" class="au-x" id="admClose" aria-label="Đóng">×</button>
          </div>
        </div>
        <div class="ad-body" id="admBody"><div class="au-msg" style="padding:18px 22px">Đang tải...</div></div>`;
      dlg.querySelector('#admClose').onclick = () => dlg.close();
      dlg.querySelector('#admTopRefresh').onclick = () => { if (typeof onRefreshClick === 'function') onRefreshClick(); };
      dlg.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { if (tab !== b.dataset.tab) { tab = b.dataset.tab; paint(); } });
      if (!dlg.open) dlg.showModal();
      const body = dlg.querySelector('#admBody');
      if (tab === 'users' && canUsers) await renderUsersTab(body);
      else if (tab === 'perms' && canUsers) await renderPermsTab(body);
      else await renderNotiTab(body);
    };

    const renderPermsTab = async body => {
      await loadPermissions();
      const draft = normalizePerms(JSON.parse(JSON.stringify(hubPerms)));
      const editableRoles = ALL_ROLE_KEYS.filter(rk => rk !== 'owner');
      let selRole = editableRoles[0];
      const expandedSubjs = new Set();

      const paintPerms = () => {
        const rm = getRoleMeta(selRole);
        const roleTabs = editableRoles.map(rk => {
          const m = getRoleMeta(rk);
          const on = rk === selRole;
          return `<button type="button" data-sel-rk="${rk}" style="appearance:none;border:0;border-bottom:2px solid ${on ? m.color : 'transparent'};background:transparent;color:${on ? m.color : 'var(--mt-sub)'};font:700 .83rem/1.2 var(--mt-font);padding:8px 2px;cursor:pointer;white-space:nowrap;transition:color .15s,border-color .15s">${escapeHtml(m.label)}</button>`;
        }).join('');

        const featRows = PERM_KEYS.map(({ key, label }) => {
          const on = draft.roles[selRole][key] !== false;
          return `<button type="button" data-pk="${key}" style="appearance:none;border:0;border-bottom:1px solid color-mix(in srgb,var(--g) 45%,transparent);background:transparent;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;text-align:left;padding:10px 2px;cursor:pointer;opacity:${on ? '1' : '.42'};transition:opacity .15s,color .15s">
            <span style="font-size:.86rem;font-weight:${on ? '600' : '400'};color:${on ? 'var(--mt-text)' : 'var(--mt-sub)'};text-decoration:${on ? 'none' : 'line-through'}">${escapeHtml(label)}</span>
            <span style="font-size:.76rem;font-weight:700;color:${on ? '#56d364' : 'var(--mt-sub)'};letter-spacing:.02em">${on ? 'Bật' : 'Tắt'}</span>
          </button>`;
        }).join('');

        const modeBtn = (attrs, mode, val, text, col) =>
          `<button type="button" ${attrs} style="appearance:none;border:0;border-bottom:2px solid ${mode === val ? col : 'transparent'};background:transparent;color:${mode === val ? col : 'var(--mt-sub)'};font:${mode === val ? '700' : '500'} .78rem/1.2 var(--mt-font);padding:3px 2px;cursor:pointer">${text}</button>`;

        const subjRows = SUBJECTS.map(s => {
          const mode = (draft.subject_access[selRole] && draft.subject_access[selRole][s.id]) || 'show';
          const spec = SUBJECT_FEATURES[s.id];
          const isOpen = expandedSubjs.has(s.id);
          const countParts = [];
          if (spec && spec.features) countParts.push(`${spec.features.length} tính năng`);
          if (spec && spec.videos) countParts.push(`${spec.videos.length} video`);
          const toggleHtml = spec
            ? `<button type="button" data-subj-tog="${s.id}" style="appearance:none;border:0;background:transparent;color:${isOpen ? rm.color : 'var(--mt-sub)'};font:500 .76rem/1.2 var(--mt-font);cursor:pointer;padding:2px 0;margin-left:8px">${isOpen ? 'Thu gọn ▴' : `${countParts.join(' · ')} ▾`}</button>`
            : '';

          let detailHtml = '';
          if (spec && isOpen) {
            const sfMap = (draft.subject_features[selRole] && draft.subject_features[selRole][s.id]) || {};
            const featListHtml = (spec.features || []).map(f => {
              const on = sfMap[f.key] !== false;
              return `<button type="button" data-sf-subj="${s.id}" data-sf-key="${f.key}" style="appearance:none;border:0;border-bottom:1px dashed color-mix(in srgb,var(--g) 35%,transparent);background:transparent;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;text-align:left;padding:7px 2px;cursor:pointer;opacity:${on ? '1' : '.42'};transition:opacity .15s,color .15s">
                <span style="font-size:.82rem;font-weight:${on ? '600' : '400'};color:${on ? 'var(--mt-text)' : 'var(--mt-sub)'};text-decoration:${on ? 'none' : 'line-through'}">${escapeHtml(f.label)}</span>
                <span style="font-size:.74rem;font-weight:700;color:${on ? '#56d364' : 'var(--mt-sub)'}">${on ? 'Mở' : 'Khóa'}</span>
              </button>`;
            }).join('');

            let vidListHtml = '';
            if (spec.videos && spec.videos.length) {
              const vm = (draft.video_access[selRole] && draft.video_access[selRole][s.id]) || {};
              const rows = spec.videos.map(v => {
                const vmMode = vm[v.id] || 'show';
                return `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 2px;border-bottom:1px dashed color-mix(in srgb,var(--g) 28%,transparent)">
                  <span style="font-size:.8rem;color:var(--mt-sub)">${escapeHtml(v.label)}</span>
                  <div style="display:inline-flex;gap:14px;flex:none">
                    ${modeBtn(`data-va-subj="${s.id}" data-va-id="${v.id}" data-va-val="show"`, vmMode, 'show', 'Mở', '#56d364')}
                    ${modeBtn(`data-va-subj="${s.id}" data-va-id="${v.id}" data-va-val="lock"`, vmMode, 'lock', 'Khóa', '#f59e0b')}
                    ${modeBtn(`data-va-subj="${s.id}" data-va-id="${v.id}" data-va-val="hide"`, vmMode, 'hide', 'Ẩn', '#f85149')}
                  </div>
                </div>`;
              }).join('');
              vidListHtml = `
                <div style="margin-top:10px">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px">
                    <span style="font-size:.74rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--mt-sub)">Từng video (${spec.videos.length})</span>
                    <div style="display:inline-flex;gap:12px;font-size:.74rem">
                      <button type="button" data-va-all="${s.id}" data-va-val="show" style="appearance:none;border:0;background:transparent;color:#56d364;cursor:pointer;font-weight:600;padding:0">Mở hết</button>
                      <button type="button" data-va-all="${s.id}" data-va-val="lock" style="appearance:none;border:0;background:transparent;color:#f59e0b;cursor:pointer;font-weight:600;padding:0">Khóa hết</button>
                    </div>
                  </div>
                  ${rows}
                </div>`;
            }

            detailHtml = `<div style="padding:4px 0 12px 18px;border-left:2px solid color-mix(in srgb,${rm.color} 45%,transparent);margin:0 0 8px 4px">
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));column-gap:26px">${featListHtml}</div>
              ${vidListHtml}
            </div>`;
          }

          return `<div style="border-bottom:1px solid color-mix(in srgb,var(--g) 45%,transparent)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 2px">
              <div style="display:flex;align-items:baseline;flex-wrap:wrap;min-width:0">
                <span style="font-size:.87rem;color:var(--mt-text);font-weight:600;${spec ? 'cursor:pointer' : ''}" ${spec ? `data-subj-tog="${s.id}"` : ''}>${escapeHtml(s.name)}</span>
                ${toggleHtml}
              </div>
              <div style="display:inline-flex;gap:16px;flex:none">
                ${modeBtn(`data-sa-id="${s.id}" data-sa-val="show"`, mode, 'show', 'Mở', '#56d364')}
                ${modeBtn(`data-sa-id="${s.id}" data-sa-val="lock"`, mode, 'lock', 'Khóa', '#f59e0b')}
                ${modeBtn(`data-sa-id="${s.id}" data-sa-val="hide"`, mode, 'hide', 'Ẩn', '#f85149')}
              </div>
            </div>
            ${detailHtml}
          </div>`;
        }).join('');

        body.innerHTML = `
          <div style="padding:10px 22px 24px;display:flex;flex-direction:column;gap:18px;overflow:auto;max-height:calc(86dvh - 70px)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;border-bottom:1px solid color-mix(in srgb,var(--g) 65%,transparent);padding-bottom:2px">
              <div style="display:flex;gap:18px;overflow-x:auto;scrollbar-width:none">${roleTabs}</div>
              <button type="button" class="au-txt pri" id="pmSave" style="flex:none">Lưu Phân Quyền</button>
            </div>
            <div class="au-msg" id="pmMsg" style="min-height:0;margin-top:-8px"></div>
            <div>
              <div style="font-weight:700;font-size:.82rem;letter-spacing:.04em;text-transform:uppercase;color:${rm.color};margin-bottom:4px">Tính năng chung · ${escapeHtml(rm.label)}</div>
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));column-gap:28px">${featRows}</div>
            </div>
            <div>
              <div style="font-weight:700;font-size:.82rem;letter-spacing:.04em;text-transform:uppercase;color:${rm.color};margin-bottom:4px">Nội dung &amp; tính năng từng môn · ${escapeHtml(rm.label)}</div>
              <div>${subjRows}</div>
            </div>
            <div style="font-size:.76rem;color:var(--mt-sub)">Bấm vào tên môn để mở khóa chi tiết (Quiz, Lab, Video từng bài...). Chủ sở hữu luôn giữ toàn quyền.</div>
          </div>`;

        body.querySelectorAll('[data-sel-rk]').forEach(b => {
          b.onclick = () => { selRole = b.dataset.selRk; paintPerms(); };
        });
        body.querySelectorAll('[data-pk]').forEach(btn => {
          btn.onclick = () => {
            const k = btn.dataset.pk;
            draft.roles[selRole][k] = draft.roles[selRole][k] === false;
            paintPerms();
          };
        });
        body.querySelectorAll('[data-sa-id]').forEach(b => {
          b.onclick = () => {
            draft.subject_access[selRole][b.dataset.saId] = b.dataset.saVal;
            paintPerms();
          };
        });
        body.querySelectorAll('[data-subj-tog]').forEach(el => {
          el.onclick = () => {
            const id = el.dataset.subjTog;
            if (expandedSubjs.has(id)) expandedSubjs.delete(id);
            else expandedSubjs.add(id);
            paintPerms();
          };
        });
        body.querySelectorAll('[data-sf-subj]').forEach(btn => {
          btn.onclick = () => {
            const sid = btn.dataset.sfSubj, fk = btn.dataset.sfKey;
            draft.subject_features[selRole][sid] = draft.subject_features[selRole][sid] || {};
            draft.subject_features[selRole][sid][fk] = draft.subject_features[selRole][sid][fk] === false;
            paintPerms();
          };
        });
        body.querySelectorAll('[data-va-subj]').forEach(b => {
          b.onclick = () => {
            const sid = b.dataset.vaSubj, vid = b.dataset.vaId;
            draft.video_access[selRole][sid] = draft.video_access[selRole][sid] || {};
            draft.video_access[selRole][sid][vid] = b.dataset.vaVal;
            paintPerms();
          };
        });
        body.querySelectorAll('[data-va-all]').forEach(b => {
          b.onclick = () => {
            const sid = b.dataset.vaAll, val = b.dataset.vaVal;
            const spec = SUBJECT_FEATURES[sid];
            if (!spec || !spec.videos) return;
            draft.video_access[selRole][sid] = draft.video_access[selRole][sid] || {};
            spec.videos.forEach(v => { draft.video_access[selRole][sid][v.id] = val; });
            paintPerms();
          };
        });
        body.querySelector('#pmSave').onclick = async () => {
          const pm = body.querySelector('#pmMsg');
          pm.className = 'au-msg'; pm.textContent = 'Đang lưu...';
          const r = await savePermissions(draft);
          if (r.ok) {
            pm.className = 'au-msg ok'; pm.textContent = 'Đã lưu & áp dụng phân quyền trực tiếp.';
          } else {
            pm.className = 'au-msg err';
            pm.textContent = r.missing
              ? 'Chưa tạo bảng hub_settings trên Supabase — hãy chạy file supabase-schema.sql trong SQL Editor.'
              : (r.error ? r.error.message : 'Không thể lưu phân quyền.');
          }
        };
      };
      onRefreshClick = () => renderPermsTab(body);
      paintPerms();
    };

    const renderUsersTab = async body => {
      body.innerHTML = `
        <div class="ad-users-pane">
          <div class="au-msg ad-users-msg" id="admMsg"></div>
          <div class="ad-tbl-wrap">
            <table class="ad-tbl">
              <thead>
                <tr><th>Tài Khoản</th><th>Quyền</th><th>Hoạt Động</th><th>Đồng Bộ</th><th>Thao Tác</th></tr>
              </thead>
              <tbody id="admRows"><tr><td colspan="5" style="color:var(--mt-sub);text-align:center;padding:28px">Đang tải...</td></tr></tbody>
            </table>
          </div>
          <div class="ad-stats-foot">
            <div class="ad-stat-mini"><span>Tổng Tài Khoản</span><b id="admTot">0</b></div>
            <div class="ad-stat-mini is-on"><i class="ad-live-dot on"></i><span>Đang Hoạt Động</span><b id="admOnline">0</b></div>
            <div class="ad-stat-mini"><span>Quản Trị / Điều Hành</span><b id="admAdm">0</b></div>
            <div class="ad-stat-mini is-ban"><span>Đang Khóa</span><b id="admBan">0</b></div>
            <div class="ad-stat-mini"><span>Có Bản Đồng Bộ</span><b id="admSync">0</b></div>
          </div>
        </div>`;
      const msgEl = body.querySelector('#admMsg');
      const rowsEl = body.querySelector('#admRows');
      const setMsg = (t, cls = '') => { msgEl.className = 'au-msg ad-users-msg ' + cls; msgEl.textContent = t; };
      let users = [], states = {};

      const renderTbl = () => {
        body.querySelector('#admTot').textContent = users.length;
        body.querySelector('#admOnline').textContent = users.filter(isUserOnline).length;
        body.querySelector('#admAdm').textContent = users.filter(u => isStaffRole(u.role)).length;
        body.querySelector('#admBan').textContent = users.filter(u => u.is_banned).length;
        body.querySelector('#admSync').textContent = Object.keys(states).length;

        rowsEl.innerHTML = users.map(u => {
          const st = states[u.id];
          const rk = getRoleMeta(u.role);
          const syncStr = st ? new Date(st.updated_at).toLocaleString('vi-VN') : '—';
          const isMe = curUser && u.id === curUser.id;
          const lockedTarget = u.role === 'owner' && !isOwnerRole(myRole);
          const online = isUserOnline(u);
          const presenceHtml = u.is_banned
            ? `<span class="ad-presence" style="color:var(--mt-error)"><i class="ad-live-dot ban"></i>Đã Khóa</span>`
            : online
            ? `<span class="ad-presence" style="color:#56d364"><i class="ad-live-dot on"></i>Đang Hoạt Động</span>`
            : `<span class="ad-presence" style="color:var(--mt-sub)"><i class="ad-live-dot"></i>Ngoại Tuyến<small>${escapeHtml(formatLastSeen(u.last_seen))}</small></span>`;
          const opts = ACTIVE_ROLE_OPTS.filter(r => r !== 'owner' || isOwnerRole(myRole))
            .map(r => `<option value="${r}" ${u.role === r ? 'selected' : ''}>${getRoleMeta(r).label}</option>`).join('');
          const uname = u.display_name || u.email || 'tài khoản';
          return `<tr>
            <td><div class="ad-user-cell">${avatarWithFrameHtml(u, 46, { fallbackRandom: true })}<div><b>${escapeHtml(u.display_name || '—')}</b><div style="color:var(--mt-sub);font-size:.74rem">${escapeHtml(u.email)}</div></div></div></td>
            <td><div class="ad-role-cell">${rankBadgeHtml(u.role, { size: 32, noAura: true })}<span class="au-role-txt" style="color:${rk.color}">${escapeHtml(rk.label)}</span></div></td>
            <td>${presenceHtml}</td>
            <td style="color:var(--mt-sub);white-space:nowrap">${escapeHtml(syncStr)}</td>
            <td><div class="ad-acts">
              ${isMe ? '<span style="color:var(--mt-sub);font-size:.76rem">Của Bạn</span>' : (lockedTarget ? '<span style="color:var(--mt-sub);font-size:.76rem">Bảo Vệ</span>' : `
                <select class="ad-role-sel" data-role-id="${u.id}" data-prev="${u.role}" data-name="${escapeHtml(uname)}">${opts}</select>
                <button type="button" class="au-txt ${u.is_banned ? 'pri' : 'bad'}" data-act="ban" data-id="${u.id}" data-val="${!u.is_banned}" data-name="${escapeHtml(uname)}">${u.is_banned ? 'Mở Khóa' : 'Khóa'}</button>
              `)}
            </div></td>
          </tr>`;
        }).join('') || '<tr><td colspan="5" style="color:var(--mt-sub);text-align:center;padding:24px">Chưa có tài khoản.</td></tr>';

        rowsEl.querySelectorAll('select[data-role-id]').forEach(sel => {
          sel.onchange = async () => {
            const id = sel.dataset.roleId;
            const newRole = sel.value;
            const prevRole = sel.dataset.prev;
            const label = `Đổi quyền "${sel.dataset.name}" từ ${getRoleMeta(prevRole).label} → ${getRoleMeta(newRole).label}`;
            const ok = await confirmAdminPassword(dlg, label);
            if (!ok) { sel.value = prevRole; return; }
            const { error } = await sb.from('profiles').update({ role: newRole }).eq('id', id);
            if (error) { sel.value = prevRole; return setMsg(error.message, 'err'); }
            setMsg(`Đã đổi quyền sang ${getRoleMeta(newRole).label}.`, 'ok');
            await loadAll();
          };
        });
        rowsEl.querySelectorAll('button[data-act="ban"]').forEach(btn => {
          btn.onclick = async () => {
            const id = btn.dataset.id;
            const nextBanned = btn.dataset.val === 'true';
            const label = `${nextBanned ? 'Khóa' : 'Mở khóa'} tài khoản "${btn.dataset.name}"`;
            const ok = await confirmAdminPassword(dlg, label);
            if (!ok) return;
            const { error } = await sb.from('profiles').update({ is_banned: nextBanned }).eq('id', id);
            if (error) return setMsg(error.message, 'err');
            setMsg(nextBanned ? 'Đã khóa tài khoản.' : 'Đã mở khóa tài khoản.', 'ok');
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
      onRefreshClick = loadAll;
      await loadAll();
      panelRefreshTimer = setInterval(() => {
        if (!dlg.open || tab !== 'users') return;
        if (dlg.querySelector('.adm-pw-ov')) return;
        if (document.activeElement && document.activeElement.tagName === 'SELECT') return;
        loadAll();
      }, 30000);
    };

    const renderNotiTab = async body => {
      body.innerHTML = `
        <div class="nt-split">
          <div class="nt-left" id="ntLeft">
            <form id="nfForm" style="display:flex;flex-direction:column;gap:12px;padding-bottom:14px;border-bottom:1px solid var(--g)">
              <div class="au-f">Mức Độ
                <div class="nt-sev-row" id="nfSevRow">
                  ${NOTI_LEVEL_KEYS.map(k => {
                    const m = NOTI_LEVELS[k];
                    return `<button type="button" class="nt-sev-btn ${k === 'info' ? 'on' : ''}" data-sev="${k}" style="--sc:${m.hex}"><i></i><span>${m.label}</span></button>`;
                  }).join('')}
                </div>
              </div>
              <label class="au-f">Nội Dung Thông Báo
                <textarea id="nfMsg" rows="4" required maxlength="500" placeholder="Nhập nội dung thông báo..."></textarea>
              </label>
              <div class="ad-grid2">
                <label class="au-f">Thời Gian Hiện (Giây)
                  <input id="nfDur" type="number" min="0" max="600" value="15">
                </label>
                <label class="au-f">Điều Kiện Kích Hoạt
                  <select id="nfType">
                    <option value="instant">Tức Thì</option>
                    <option value="schedule">Lên Lịch</option>
                    <option value="on_open">Khi Vào Trang</option>
                    <option value="on_subject">Khi Vào Môn Học</option>
                  </select>
                </label>
              </div>
              <label class="au-f">Đối Tượng Gửi
                <select id="nfTargetType">
                  <option value="all">Tất Cả</option>
                  <option value="selected">Người Được Chọn</option>
                </select>
              </label>
              <div id="nfTargetWrap" hidden></div>
              <div id="nfExtra"></div>
              <div class="au-msg" id="nfStatus"></div>
              <div style="display:flex;justify-content:flex-end;gap:16px">
                <button type="button" class="au-txt" id="nfCancelEdit" hidden>Hủy Sửa</button>
                <button type="submit" class="au-txt pri" id="nfSubmit">Phát Thông Báo</button>
              </div>
            </form>
            <div class="nt-list-h">
              <span>Thông Báo Đang Hoạt Động</span>
            </div>
            <div id="nfList"><div class="au-msg">Đang tải...</div></div>
          </div>
          <div class="nt-right">
            <div class="nt-prev-h">
              <b><i class="ad-live-dot on"></i>Xem Trực Tiếp</b>
              <div class="nt-prev-acts">
                <button type="button" class="au-txt" id="nfReplay">Chạy Lại Hiệu Ứng</button>
                <button type="button" class="au-txt pri" id="nfFullscreen">Toàn Màn Hình</button>
              </div>
            </div>
            <div class="nt-stage" id="nfStage"></div>
          </div>
        </div>`;

      const leftEl = body.querySelector('#ntLeft');
      const msgIn = body.querySelector('#nfMsg');
      const durIn = body.querySelector('#nfDur');
      const typeSel = body.querySelector('#nfType');
      const targetSel = body.querySelector('#nfTargetType');
      const targetWrap = body.querySelector('#nfTargetWrap');
      const extra = body.querySelector('#nfExtra');
      const status = body.querySelector('#nfStatus');
      const listEl = body.querySelector('#nfList');
      const submitBtn = body.querySelector('#nfSubmit');
      const cancelEditBtn = body.querySelector('#nfCancelEdit');
      const stageEl = body.querySelector('#nfStage');
      let editingId = null;
      let curSev = 'info';
      let targetUsersCache = null;
      let selectedTargetIds = new Set();

      const loadTargetUsers = async () => {
        if (targetUsersCache) return targetUsersCache;
        let list = [];
        const r1 = await sb.rpc('list_chat_users');
        if (!r1.error && Array.isArray(r1.data)) list = r1.data;
        else {
          const r2 = await sb.from('profiles').select('id,display_name,role');
          if (!r2.error && Array.isArray(r2.data)) list = r2.data;
        }
        targetUsersCache = list;
        return list;
      };
      const paintTargetPicker = async () => {
        if (targetSel.value !== 'selected') { targetWrap.hidden = true; targetWrap.innerHTML = ''; return; }
        targetWrap.hidden = false;
        targetWrap.innerHTML = `<div class="au-msg">Đang tải danh sách...</div>`;
        const users = await loadTargetUsers();
        if (!users.length) { targetWrap.innerHTML = `<div class="au-msg err">Chưa lấy được danh sách người dùng.</div>`; return; }
        targetWrap.innerHTML = `<div class="nt-targets-box">${users.map(u => {
          const rk = getRoleMeta(u.role);
          const ck = selectedTargetIds.has(u.id) ? 'checked' : '';
          return `<label class="nt-tgt-row">
            <input type="checkbox" value="${u.id}" ${ck}>
            <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(u.display_name || '—')}</span>
            <span style="color:${rk.color};font-size:.68rem;font-weight:700">${escapeHtml(rk.label)}</span>
          </label>`;
        }).join('')}</div>`;
        targetWrap.querySelectorAll('input[type="checkbox"]').forEach(cb => {
          cb.onchange = () => { if (cb.checked) selectedTargetIds.add(cb.value); else selectedTargetIds.delete(cb.value); };
        });
      };
      targetSel.onchange = paintTargetPicker;

      const syncSevButtons = () => {
        body.querySelectorAll('.nt-sev-btn').forEach(b => b.classList.toggle('on', b.dataset.sev === curSev));
      };

      const paintPreview = animate => {
        clearInterval(previewTypeTimer);
        const raw = msgIn.value.trim();
        const isEmpty = !raw;
        const text = isEmpty ? 'Nội dung thông báo sẽ hiển thị trực tiếp tại đây...' : raw;
        const dur = Math.max(0, Number(durIn.value) || 0);
        const existingCard = stageEl.querySelector('.hn-card');
        if (!animate && existingCard && existingCard.classList.contains(`sev-${curSev}`)) {
          const msgWrap = existingCard.querySelector('.hn-msg');
          const typedEl = existingCard.querySelector('#npTyped');
          const caretEl = existingCard.querySelector('#npCaret');
          if (msgWrap) msgWrap.classList.toggle('is-empty', isEmpty);
          if (typedEl) typedEl.textContent = text;
          if (caretEl) caretEl.style.opacity = isEmpty ? '0' : '1';
          const oldBar = existingCard.querySelector('.hn-bar');
          if (oldBar) oldBar.remove();
          return;
        }
        stageEl.innerHTML = buildNotiCardHtml(
          { severity: curSev, message: text, duration_sec: animate ? dur : 0 },
          { preview: true, empty: isEmpty, typedId: 'npTyped', caretId: 'npCaret', staticText: animate ? '' : text }
        );
        const card = stageEl.querySelector('.hn-card');
        if (animate) {
          requestAnimationFrame(() => {
            if (card) card.classList.add('go');
            previewTypeTimer = runTypewriter(stageEl.querySelector('#npTyped'), stageEl.querySelector('#npCaret'), text);
          });
        } else {
          if (card) card.classList.add('go');
          const c = stageEl.querySelector('#npCaret');
          if (c) c.style.opacity = isEmpty ? '0' : '1';
        }
      };

      body.querySelectorAll('.nt-sev-btn').forEach(b => {
        b.onclick = () => { curSev = b.dataset.sev; syncSevButtons(); paintPreview(true); };
      });
      msgIn.oninput = () => paintPreview(false);
      durIn.oninput = () => paintPreview(false);
      body.querySelector('#nfReplay').onclick = () => paintPreview(true);
      body.querySelector('#nfFullscreen').onclick = () => {
        const m = msgIn.value.trim() || 'Đây là thông báo xem thử.';
        const d = Math.max(0, Number(durIn.value) || 0);
        if (dlg.open) dlg.close();
        showNotification(
          { id: 'preview-' + Date.now(), severity: curSev, message: m, duration_sec: d },
          { isPreview: true, onClose: () => { if (!dlg.open) dlg.showModal(); paintPreview(false); } }
        );
      };

      const toLocalInput = iso => {
        if (!iso) return '';
        const d = new Date(iso);
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
      };
      const paintExtra = () => {
        if (typeSel.value === 'schedule') {
          extra.innerHTML = `<label class="au-f">Thời Điểm Hiện<input id="nfAt" type="datetime-local" required></label>`;
        } else if (typeSel.value === 'on_subject') {
          extra.innerHTML = `<div class="ad-grid2">
            <label class="au-f">Chọn Môn Học<select id="nfSubj">${SUBJECTS.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select></label>
            <label class="au-f">Số Lần Hiện<input id="nfMax" type="number" min="0" max="999" value="1"></label>
          </div>`;
        } else if (typeSel.value === 'on_open') {
          extra.innerHTML = `<label class="au-f">Số Lần Hiện<input id="nfMax" type="number" min="0" max="999" value="1"></label>`;
        } else extra.innerHTML = '';
      };
      const resetEdit = () => {
        editingId = null;
        curSev = 'info';
        selectedTargetIds = new Set();
        syncSevButtons();
        submitBtn.textContent = 'Phát Thông Báo';
        cancelEditBtn.hidden = true;
        msgIn.value = '';
        durIn.value = '15';
        typeSel.value = 'instant';
        targetSel.value = 'all';
        paintTargetPicker();
        paintExtra();
        paintPreview(false);
      };
      cancelEditBtn.onclick = () => { resetEdit(); status.className = 'au-msg'; status.textContent = ''; };
      typeSel.onchange = paintExtra;
      paintExtra();
      paintPreview(true);

      const loadList = async () => {
        const { data, error } = await sb.from('notifications').select('*').eq('active', true).order('created_at', { ascending: false });
        if (error) { listEl.innerHTML = `<div class="au-msg err">${escapeHtml(error.message)}</div>`; return; }
        if (!data || !data.length) { listEl.innerHTML = `<div class="au-msg">Chưa có thông báo nào.</div>`; return; }
        const labelMap = { instant: 'Tức Thì', schedule: 'Lên Lịch', on_open: 'Khi Vào Trang', on_subject: 'Khi Vào Môn' };
        listEl.innerHTML = data.map(n => {
          const lv = getNotiMeta(n.severity);
          const isSel = n.target_type === 'selected';
          const tgtTxt = isSel ? `${Array.isArray(n.target_users) ? n.target_users.length : 0} Người` : 'Tất Cả';
          return `
          <div class="ad-noti-item">
            <div style="min-width:0;flex:1">
              <div style="display:flex;align-items:center;flex-wrap:wrap">
                <div class="nt-sev-tag" style="--sc:${lv.hex}"><i></i>${escapeHtml(lv.label)}</div>
                <span class="nt-tgt-tag">${escapeHtml(tgtTxt)}</span>
              </div>
              <div style="color:var(--mt-text);white-space:pre-wrap">${escapeHtml(n.message)}</div>
              <div style="color:var(--mt-sub);font-size:.73rem;margin-top:4px">
                ${labelMap[n.trigger_type] || n.trigger_type}
                ${n.trigger_subject ? ' · ' + escapeHtml(n.trigger_subject) : ''}
                ${n.scheduled_at ? ' · ' + new Date(n.scheduled_at).toLocaleString('vi-VN') : ''}
                · ${n.duration_sec > 0 ? n.duration_sec + 's' : 'Giữ Đến Khi Đóng'}
                ${(n.trigger_type === 'on_open' || n.trigger_type === 'on_subject') ? ' · Tối Đa ' + (n.max_shows === 0 ? '∞' : (n.max_shows || 1)) + ' Lần' : ''}
              </div>
            </div>
            <div style="display:flex;gap:12px;flex:none;flex-wrap:wrap;justify-content:flex-end">
              <button type="button" class="au-txt pri" data-replay="${n.id}">Phát Lại</button>
              <button type="button" class="au-txt" data-edit="${n.id}">Sửa</button>
              <button type="button" class="au-txt bad" data-del="${n.id}">Hủy</button>
            </div>
          </div>`;
        }).join('');
        listEl.querySelectorAll('[data-replay]').forEach(b => {
          b.onclick = async () => {
            const n = data.find(x => x.id === b.dataset.replay);
            if (!n) return;
            status.className = 'au-msg'; status.textContent = 'Đang phát lại...';
            const nowIso = new Date().toISOString();
            let res = await sb.from('notifications').update({ replayed_at: nowIso, active: true }).eq('id', n.id);
            if (res.error && /replayed_at/i.test(res.error.message || '')) {
              const copy = {
                message: n.message,
                duration_sec: n.duration_sec ?? 15,
                trigger_type: 'instant',
                trigger_subject: '',
                scheduled_at: null,
                max_shows: 1,
                active: true,
                created_by: curUser ? curUser.id : null
              };
              if (n.severity) copy.severity = n.severity;
              res = await sb.from('notifications').insert(copy);
            }
            if (res.error) { status.className = 'au-msg err'; status.textContent = res.error.message; return; }
            status.className = 'au-msg ok'; status.textContent = 'Đã phát lại thông báo!';
            await loadList();
            await loadPermissions();
    subscribePermsRealtime();
    applyPermissions();
    await fetchNotifications('open', '');
          };
        });
        listEl.querySelectorAll('[data-edit]').forEach(b => {
          b.onclick = () => {
            const n = data.find(x => x.id === b.dataset.edit);
            if (!n) return;
            editingId = n.id;
            curSev = NOTI_LEVELS[n.severity] ? n.severity : 'info';
            syncSevButtons();
            msgIn.value = n.message || '';
            durIn.value = String(n.duration_sec ?? 15);
            typeSel.value = n.trigger_type || 'instant';
            targetSel.value = n.target_type === 'selected' ? 'selected' : 'all';
            selectedTargetIds = new Set(Array.isArray(n.target_users) ? n.target_users : []);
            paintTargetPicker();
            paintExtra();
            if (n.trigger_type === 'on_subject' && body.querySelector('#nfSubj')) body.querySelector('#nfSubj').value = n.trigger_subject || SUBJECTS[0].id;
            if (n.trigger_type === 'schedule' && body.querySelector('#nfAt')) body.querySelector('#nfAt').value = toLocalInput(n.scheduled_at);
            if (body.querySelector('#nfMax')) body.querySelector('#nfMax').value = String(n.max_shows ?? 1);
            submitBtn.textContent = 'Lưu Sửa';
            cancelEditBtn.hidden = false;
            status.className = 'au-msg'; status.textContent = '';
            paintPreview(true);
            leftEl.scrollTop = 0;
            msgIn.focus();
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

      body.querySelector('#nfForm').onsubmit = async ev => {
        ev.preventDefault();
        status.className = 'au-msg'; status.textContent = 'Đang gửi...';
        if (targetSel.value === 'selected' && !selectedTargetIds.size) {
          status.className = 'au-msg err'; status.textContent = 'Chọn ít nhất 1 người nhận.'; return;
        }
        const maxEl = body.querySelector('#nfMax');
        const payload = {
          message: msgIn.value.trim(),
          severity: curSev,
          target_type: targetSel.value,
          target_users: targetSel.value === 'selected' ? [...selectedTargetIds] : [],
          duration_sec: Math.max(0, Number(durIn.value) || 0),
          trigger_type: typeSel.value,
          trigger_subject: typeSel.value === 'on_subject' ? body.querySelector('#nfSubj').value : '',
          scheduled_at: typeSel.value === 'schedule' ? new Date(body.querySelector('#nfAt').value).toISOString() : null,
          max_shows: maxEl ? Math.max(0, Number(maxEl.value) || 0) : 1,
          active: true,
          created_by: curUser ? curUser.id : null
        };
        let res = editingId
          ? await sb.from('notifications').update(payload).eq('id', editingId)
          : await sb.from('notifications').insert(payload);
        let fallbackNote = false;
        if (res.error && /(severity|target_type|target_users)/i.test(res.error.message || '')) {
          const { severity, target_type, target_users, ...safePayload } = payload;
          res = editingId
            ? await sb.from('notifications').update(safePayload).eq('id', editingId)
            : await sb.from('notifications').insert(safePayload);
          fallbackNote = !res.error;
        }
        if (res.error) { status.className = 'au-msg err'; status.textContent = res.error.message; return; }
        const wasEdit = !!editingId;
        resetEdit();
        status.className = 'au-msg ok';
        status.textContent = fallbackNote
          ? 'Đã lưu (chạy SQL migration mới để bật đủ cột mức độ / đối tượng gửi).'
          : (wasEdit ? 'Đã lưu thay đổi thông báo!' : 'Đã phát thông báo thành công!');
        await loadList();
        await loadPermissions();
    subscribePermsRealtime();
    applyPermissions();
    await fetchNotifications('open', '');
      };

      onRefreshClick = loadList;
      await loadList();
    };

    await paint();
  }

  async function openAuthModal(defaultTab, opts = {}) {
    const dlg = buildDialog();
    dlg.classList.remove('au-is-profile');
    const scopeSubj = (opts && opts.subjectId && SUBJECT_KEY_MATCH[opts.subjectId]) ? opts.subjectId : '';
    const scopeName = scopeSubj ? getSubjectName(scopeSubj) : '';
    const hdrTitle = scopeSubj ? `Dữ Liệu Môn · ${scopeName}` : 'Tài Khoản';

    if (!configured) {
      dlg.innerHTML = `
        <div class="au-h"><h2>${escapeHtml(hdrTitle)}</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
        <div class="au-b">
          <div class="au-note">Chưa điền khóa Supabase trong <code>supabase-config.js</code>.</div>
          <div class="au-acts" style="justify-content:space-between">
            <div style="display:flex;gap:14px;flex-wrap:wrap">
              <button type="button" class="au-txt" id="auExpJson">Xuất JSON</button>
              <button type="button" class="au-txt" id="auImpJson">Nhập JSON</button>
              <input type="file" id="auImpFile" accept=".json,application/json" hidden>
            </div>
            <button type="button" class="au-txt pri" data-close>Đóng</button>
          </div>
          <div class="au-msg" id="auMsg"></div>
        </div>`;
      dlg.querySelectorAll('.au-x,[data-close]').forEach(b => b.onclick = () => dlg.close());
      wirePwToggles(dlg);
      const msg = dlg.querySelector('#auMsg');
      dlg.querySelector('#auExpJson').onclick = () => {
        const r = exportJsonBackup(scopeSubj);
        msg.className = r.ok ? 'au-msg ok' : 'au-msg err';
        msg.textContent = r.ok ? (scopeSubj ? `Đã xuất ${r.count} mục môn ${scopeName}.` : 'Đã tải file sao lưu JSON.') : `Môn ${scopeName} chưa có dữ liệu để xuất.`;
      };
      const impFile = dlg.querySelector('#auImpFile');
      dlg.querySelector('#auImpJson').onclick = () => { impFile.value = ''; impFile.click(); };
      impFile.onchange = async e => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        try {
          const n = await importJsonBackup(f, scopeSubj);
          msg.className = 'au-msg ok'; msg.textContent = scopeSubj ? `Đã gộp ${n} mục vào môn ${scopeName}.` : `Đã gộp thông minh ${n} mục từ file JSON.`;
        } catch (err) {
          msg.className = 'au-msg err'; msg.textContent = err.message || 'Lỗi đọc file JSON.';
        }
      };
      dlg.showModal();
      return;
    }

    if (curUser) {
      await loadProfile(false);
      renderBtn();
      const meta = getMeta();
      const role = (curProfile && curProfile.role) || 'user';
      const rk = getRoleMeta(role);
      const banned = !!(curProfile && curProfile.is_banned);
      const syncTxt = meta.updatedAt ? new Date(meta.updatedAt).toLocaleString('vi-VN') : 'chưa có';

      if (scopeSubj) {
        dlg.innerHTML = `
          <div class="au-h"><h2>${escapeHtml(hdrTitle)}</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
          <div class="au-b">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;background:var(--mt-bg);border-radius:var(--mt-radius);border-left:3px solid var(--mt-main)">
              <div style="min-width:0">
                <div style="font-weight:700;color:var(--mt-text)">${escapeHtml(scopeName)}</div>
                <div style="font-size:.76rem;color:var(--mt-sub);margin-top:3px">${escapeHtml(bestName())} · ${Object.keys(filterSnapshotBySubject(collectSnapshot(), scopeSubj)).length} mục đã lưu cục bộ</div>
              </div>
              <span class="au-role-txt" style="color:${rk.color};font-size:.72rem;flex:none">${escapeHtml(rk.label)}</span>
            </div>
            <div class="au-msg ${lastProfErr ? 'err' : ''}" id="auMsg">${escapeHtml(lastProfErr)}</div>
            <div class="au-acts" style="justify-content:space-between">
              <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center">
                <button type="button" class="au-txt" id="auExpJson">Xuất JSON</button>
                <button type="button" class="au-txt" id="auImpJson">Nhập JSON</button>
                <input type="file" id="auImpFile" accept=".json,application/json" hidden>
              </div>
              <div style="display:flex;gap:16px;flex-wrap:wrap">
                <button type="button" class="au-txt" id="auPull">Tải Về</button>
                <button type="button" class="au-txt pri" id="auPush">Đẩy Lên</button>
              </div>
            </div>
          </div>`;
        dlg.querySelector('.au-x').onclick = () => dlg.close();
        const msg = dlg.querySelector('#auMsg');
        dlg.querySelector('#auExpJson').onclick = () => {
          const r = exportJsonBackup(scopeSubj);
          msg.className = r.ok ? 'au-msg ok' : 'au-msg err';
          msg.textContent = r.ok ? `Đã xuất ${r.count} mục của môn ${scopeName}.` : `Môn ${scopeName} chưa có dữ liệu để xuất.`;
        };
        const impFile = dlg.querySelector('#auImpFile');
        dlg.querySelector('#auImpJson').onclick = () => { impFile.value = ''; impFile.click(); };
        impFile.onchange = async e => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          try {
            const n = await importJsonBackup(f, scopeSubj);
            msg.className = 'au-msg ok'; msg.textContent = `Đã gộp ${n} mục vào môn ${scopeName}.`;
          } catch (err) {
            msg.className = 'au-msg err'; msg.textContent = err.message || 'Lỗi đọc file JSON.';
          }
        };
        dlg.querySelector('#auPull').onclick = async () => {
          msg.className = 'au-msg'; msg.textContent = `Đang tải dữ liệu môn ${scopeName}...`;
          const r = await pullSubjectState(scopeSubj);
          if (r.ok && r.applied) { msg.className = 'au-msg ok'; msg.textContent = `Đã tải ${r.count} mục môn ${scopeName}.`; }
          else if (r.ok && r.empty) { msg.className = 'au-msg'; msg.textContent = `Cloud chưa có dữ liệu môn ${scopeName}.`; }
          else if (r.ok) { msg.className = 'au-msg ok'; msg.textContent = `Môn ${scopeName} đã đồng bộ.`; }
          else { msg.className = 'au-msg err'; msg.textContent = r.error ? r.error.message : 'Lỗi tải dữ liệu.'; }
        };
        dlg.querySelector('#auPush').onclick = async () => {
          msg.className = 'au-msg'; msg.textContent = `Đang đẩy dữ liệu môn ${scopeName}...`;
          const r = await pushSubjectState(scopeSubj);
          if (r.ok && r.empty) { msg.className = 'au-msg'; msg.textContent = `Môn ${scopeName} chưa có dữ liệu để đẩy.`; return; }
          msg.className = r.ok ? 'au-msg ok' : 'au-msg err';
          msg.textContent = r.ok ? `Đã lưu ${r.count} mục môn ${scopeName} lên cloud.` : (r.error ? r.error.message : 'Không thể lưu.');
        };
        dlg.showModal();
        return;
      }

      // === HỒ SƠ 2 CỘT (80% TRANG): TRÁI AVATAR + TÊN + HUY HIỆU, PHẢI CHỌN AVATAR & KHUNG (MẶC ĐỊNH) / XEM HUY HIỆU ===
      dlg.classList.add('au-is-profile');
      let rightView = 'picker'; // mặc định mở thẳng trang thay avatar ('picker' | 'rank' | 'crop' | 'password' | 'sync' | 'logout')
      let pickerMode = 'avatar'; // 'avatar' | 'frame'
      let showcaseRole = role;
      let activeCat = 'all';
      let cropState = null;
      let serverSyncRows = []; // [{ label, at, ver }]
      let serverSyncLoaded = false;
      const loadServerSyncInfo = async () => {
        if (!sb || !curUser || isOffline()) return;
        const rows = [];
        try {
          const r1 = await sb.from('user_state').select('updated_at,version').eq('user_id', curUser.id).maybeSingle();
          if (r1 && r1.data && r1.data.updated_at) {
            rows.push({ label: 'Cloud · toàn bộ', at: r1.data.updated_at, ver: r1.data.version || null });
          }
        } catch {}
        try {
          const r2 = await sb.from('user_state_by_subject').select('subject_id,updated_at,version').eq('user_id', curUser.id).order('updated_at', { ascending: false }).limit(8);
          if (r2 && Array.isArray(r2.data)) {
            r2.data.forEach(row => {
              if (row && row.updated_at) {
                rows.push({ label: `Cloud · ${getSubjectName(row.subject_id) || row.subject_id}`, at: row.updated_at, ver: row.version || null });
              }
            });
          }
        } catch {}
        serverSyncRows = rows;
        serverSyncLoaded = true;
        if (dlg.open && rightView === 'sync') renderProfileView();
      };
      const uploadCacheKey = `hub.av.upload.${curUser.id}`;
      let savedUploadUrl = '';
      try { savedUploadUrl = localStorage.getItem(uploadCacheKey) || ''; } catch {}
      const rawNow = currentAvatarRaw();
      if (/^https?:/i.test(rawNow) && rawNow.includes('/storage/v1/object/public/avatars/')) {
        savedUploadUrl = rawNow;
        try { localStorage.setItem(uploadCacheKey, rawNow); } catch {}
      }
      const catalog = getAvatarCatalog();
      const canLinkGoogle = !(curUser.identities && curUser.identities.some(i => i.provider === 'google'));

      const gPicRaw = curUser.user_metadata && (curUser.user_metadata.avatar_url || curUser.user_metadata.picture);
      const googlePic = (typeof gPicRaw === 'string' && /^https?:/i.test(gPicRaw)) ? gPicRaw : '';

      // Nếu chưa cache trong localStorage, kiểm tra nhẹ file <user_id>.webp trên Storage
      if (!savedUploadUrl && sb && sb.storage) {
        const { data: pubCheck } = sb.storage.from('avatars').getPublicUrl(`${curUser.id}.webp`);
        if (pubCheck && pubCheck.publicUrl) {
          const probe = new Image();
          probe.onload = () => {
            if (!savedUploadUrl) {
              savedUploadUrl = pubCheck.publicUrl;
              try { localStorage.setItem(uploadCacheKey, savedUploadUrl); } catch {}
              if (dlg.open && rightView === 'picker' && pickerMode === 'avatar') renderProfileView();
            }
          };
          probe.src = `${pubCheck.publicUrl}?t=${Date.now()}`;
        }
      }

      const renderProfileView = (noticeText = '', noticeKind = '') => {
        const avRaw = currentAvatarRaw();
        const curFrame = currentFrameId();
        const avUrl = resolveAvatarUrl(avRaw, curUser, { fallbackRandom: false });
        const avUser = { id: curUser.id, display_name: bestName(), avatar_url: avRaw, avatar_frame: curFrame, user_metadata: curUser.user_metadata };
        const msgText = noticeText || lastProfErr || '';
        const msgCls = noticeKind || (lastProfErr ? 'err' : '');

        let rightBodyHtml = '';
        if (rightView === 'crop' && cropState) {
          rightBodyHtml = `
            <div class="au-crop-wrap">
              <div style="font-size:.82rem;color:var(--mt-sub)">Kéo ảnh để chỉnh vị trí · cuộn hoặc kéo thanh để zoom</div>
              <div class="au-crop-stage" id="auCropStage">
                <img id="auCropImg" src="${escapeHtml(cropState.objUrl)}" alt="">
              </div>
              <div class="au-crop-controls">
                <span>−</span>
                <input type="range" id="auCropZoom" min="1" max="3.5" step="0.02" value="${cropState.zoom}">
                <span>+</span>
              </div>
              <div class="au-crop-acts">
                <button type="button" class="au-txt" id="auCropCancel">Hủy</button>
                <button type="button" class="au-crop-save" id="auCropSave">Lưu avatar</button>
              </div>
            </div>`;
        } else if (rightView === 'picker') {
          const modeTabs = `
            <div style="display:inline-flex;align-items:center;gap:16px">
              <button type="button" class="au-txt ${pickerMode === 'avatar' ? 'on' : ''}" data-pmode="avatar">Ảnh đại diện</button>
              <button type="button" class="au-txt ${pickerMode === 'frame' ? 'on' : ''}" data-pmode="frame">Khung viền</button>
            </div>`;
          if (pickerMode === 'frame') {
            const frameGridHtml = AVATAR_FRAMES.map(fr => {
              const active = curFrame === fr.id || (!curFrame && fr.id === 'none');
              return `<button type="button" class="au-pk-frame-item ${active ? 'active' : ''}" data-frame="${escapeHtml(fr.id)}" title="${escapeHtml(fr.label)}" aria-label="${escapeHtml(fr.label)}">
                ${avatarWithFrameHtml({ id: curUser.id, display_name: bestName(), avatar_url: avRaw, user_metadata: curUser.user_metadata }, 64, { frameOverride: fr.id, fallbackRandom: true })}
              </button>`;
            }).join('');
            rightBodyHtml = `
              <div class="au-pf-picker">
                <div class="au-pk-top" style="min-height:34px">
                  ${modeTabs}
                  <span style="width:1px"></span>
                </div>
                <div class="au-pk-frames">${frameGridHtml}</div>
              </div>`;
          } else {
            const list = activeCat === 'all' ? catalog.items : catalog.items.filter(x => x.cat === activeCat);
            const tabBtns = [{ id: 'all', label: 'Tất cả' }, ...catalog.categories].map(c =>
              `<button type="button" class="au-txt ${activeCat === c.id ? 'on' : ''}" data-cat="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`
            ).join('');
            const letter0 = (bestName().trim()[0] || 'U').toUpperCase();
            const resetTile = googlePic
              ? `<button type="button" class="au-pk-item ${!avRaw ? 'active' : ''}" id="auAvReset" title="Mặc định (ảnh Google)"><img src="${escapeHtml(googlePic)}" alt="" loading="lazy"></button>`
              : `<button type="button" class="au-pk-item au-pk-item-default ${!avRaw ? 'active' : ''}" id="auAvReset" title="Mặc định"><span>${escapeHtml(letter0)}</span></button>`;
            const uploadTile = savedUploadUrl
              ? `<button type="button" class="au-pk-item ${avRaw === savedUploadUrl || (avRaw && avRaw.includes('/storage/v1/object/public/avatars/')) ? 'active' : ''}" id="auAvSavedUpload" title="Ảnh đã tải lên"><img src="${escapeHtml(savedUploadUrl)}" alt="" loading="lazy"></button>`
              : '';
            const gridHtml = resetTile + uploadTile + list.map(it => {
              const pval = `preset:${it.id}`;
              const isAct = avRaw === pval;
              return `<button type="button" class="au-pk-item ${isAct ? 'active' : ''}" data-preset="${escapeHtml(it.id)}" title="${escapeHtml(it.id)}"><img src="${escapeHtml(it.src)}" alt="" loading="lazy"></button>`;
            }).join('');
            rightBodyHtml = `
              <div class="au-pf-picker">
                <div class="au-pk-top" style="min-height:34px">
                  ${modeTabs}
                  <button type="button" class="au-pk-upload" id="auAvUploadBtn">+ Tải ảnh từ máy</button>
                  <input type="file" id="auAvFile" accept="image/png,image/jpeg,image/webp,image/gif" hidden>
                </div>
                <div class="au-pk-tabs">${tabBtns}</div>
                <div class="au-pk-grid">${gridHtml}</div>
              </div>`;
          }
        } else if (rightView === 'password') {
          rightBodyHtml = `
            <div class="au-pw-inline">
              <div style="font-size:1.06rem;font-weight:700;color:var(--mt-text)">Đổi Mật Khẩu</div>
              <form id="auInlinePwForm">
                <label class="au-f">Mật khẩu mới<div class="au-pw-box"><input id="auNewPw1" type="password" required minlength="6" autocomplete="new-password" placeholder="Ít nhất 6 ký tự"><button type="button" class="au-pw-eye" data-pw-toggle aria-label="Hiện mật khẩu">${IC_EYE_ON}</button></div></label>
                <label class="au-f">Nhập lại mật khẩu mới<div class="au-pw-box"><input id="auNewPw2" type="password" required minlength="6" autocomplete="new-password" placeholder="Nhập lại mật khẩu"><button type="button" class="au-pw-eye" data-pw-toggle aria-label="Hiện mật khẩu">${IC_EYE_ON}</button></div></label>
                <div style="display:flex;align-items:center;justify-content:flex-end;gap:18px;padding-top:6px">
                  <button type="button" class="au-txt" id="auPwCancel">Hủy</button>
                  <button type="submit" class="au-txt pri">Lưu mật khẩu</button>
                </div>
              </form>
            </div>`;
        } else if (rightView === 'sync') {
          const curMeta = getMeta();
          const pending = isPendingSync();
          const offline = isOffline();
          const localCnt = Object.keys(collectSnapshot()).length;
          const mainSrv = serverSyncRows.find(r => r.label === 'Cloud · toàn bộ');
          const verTxt = (mainSrv && mainSrv.ver) ? `v${mainSrv.ver}` : '—';
          const statusCls = offline ? 'empty' : (pending ? 'pending' : (curMeta.updatedAt ? '' : 'empty'));
          const statusTitle = offline ? 'Ngoại tuyến' : (pending ? 'Chờ đẩy lên' : (curMeta.updatedAt ? 'Đã đồng bộ' : 'Chưa đồng bộ'));
          const lastStr = curMeta.updatedAt ? new Date(curMeta.updatedAt).toLocaleString('vi-VN') : 'chưa có bản lưu';
          const relTime = iso => {
            const ms = Date.now() - (Date.parse(iso) || 0);
            if (!iso || ms < 0) return '';
            const s = Math.floor(ms / 1000);
            if (s < 45) return 'vừa xong';
            const m = Math.floor(s / 60);
            if (m < 60) return `${m} phút trước`;
            const h = Math.floor(m / 60);
            if (h < 24) return `${h} giờ trước`;
            return `${Math.floor(h / 24)} ngày trước`;
          };
          const tagMap = { push: 'Đẩy lên', pull: 'Tải về', export: 'Xuất', import: 'Nhập', server: 'Cloud' };
          const colMap = { push: 'var(--mt-main)', pull: '#56d364', export: '#7dd3fc', import: '#c4b5fd', server: '#7dd3fc' };
          const combined = [];
          getSyncHistory().forEach(ev => {
            combined.push({ kind: ev.action || 'push', detail: ev.detail || '', at: ev.at || '' });
          });
          serverSyncRows.forEach(sr => {
            combined.push({ kind: 'server', detail: `${sr.label.replace(/^Cloud · /, '')}${sr.ver ? ' · v' + sr.ver : ''}`, at: sr.at || '' });
          });
          combined.sort((a, b) => (Date.parse(b.at) || 0) - (Date.parse(a.at) || 0));
          const listHtml = combined.slice(0, 20).map(it => {
            const d = it.at ? new Date(it.at) : null;
            const clock = d ? d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) : '';
            const rel = relTime(it.at);
            return `<div class="au-sy-row" style="--nc:${colMap[it.kind] || 'var(--mt-main)'}">
              <i class="au-sy-node"></i>
              <span class="au-sy-tag">${escapeHtml(tagMap[it.kind] || it.kind)}</span>
              <span class="au-sy-detail">${escapeHtml(it.detail || '—')}</span>
              <span class="au-sy-time">${escapeHtml(rel)}${clock ? `<small>${escapeHtml(clock)}</small>` : ''}</span>
            </div>`;
          }).join('') || `<div style="color:var(--mt-sub);font-size:.82rem;padding:24px 4px">Chưa có lịch sử đồng bộ.</div>`;
          rightBodyHtml = `
            <div class="au-sy-pane">
              <div class="au-sy-hud">
                <div class="au-sy-status">
                  <span class="au-sy-orb ${statusCls}">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>
                  </span>
                  <div style="min-width:0">
                    <div class="au-sy-kicker">Trạng thái cloud</div>
                    <div class="au-sy-headline">${escapeHtml(statusTitle)}</div>
                    <div class="au-sy-sub">${escapeHtml(lastStr)}</div>
                  </div>
                </div>
                <div class="au-sy-stat">
                  <div class="au-sy-num">${localCnt}</div>
                  <div class="au-sy-stat-lbl">Mục trên máy</div>
                </div>
                <div class="au-sy-stat">
                  <div class="au-sy-num accent">${escapeHtml(verTxt)}</div>
                  <div class="au-sy-stat-lbl">Phiên bản</div>
                </div>
              </div>
              <div class="au-sy-rail">
                <button type="button" class="au-sy-act is-up" id="auPush" style="--ac:var(--mt-main)">
                  <span class="sy-ic"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><polyline points="6 11 12 5 18 11"/></svg></span>
                  <span class="sy-lbl">Đẩy lên</span>
                  <span class="sy-cap">máy → cloud</span>
                </button>
                <button type="button" class="au-sy-act is-dn" id="auPull" style="--ac:#56d364">
                  <span class="sy-ic"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><polyline points="18 13 12 19 6 13"/></svg></span>
                  <span class="sy-lbl">Tải về</span>
                  <span class="sy-cap">cloud → máy</span>
                </button>
                <button type="button" class="au-sy-act is-dn" id="auExpJson" style="--ac:#7dd3fc">
                  <span class="sy-ic"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
                  <span class="sy-lbl">Xuất</span>
                  <span class="sy-cap">lưu bản sao</span>
                </button>
                <button type="button" class="au-sy-act is-up" id="auImpJson" style="--ac:#c4b5fd">
                  <span class="sy-ic"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg></span>
                  <span class="sy-lbl">Nhập</span>
                  <span class="sy-cap">khôi phục file</span>
                </button>
                <input type="file" id="auImpFile" accept=".json,application/json" hidden>
              </div>
              <div class="au-sy-hist-h">
                <span>Lịch sử đồng bộ</span>
                <button type="button" class="au-txt" id="auSyReload" style="font-size:.7rem;padding:0;letter-spacing:.04em">Làm mới</button>
              </div>
              <div class="au-sy-timeline">${listHtml}</div>
            </div>`;
        } else if (rightView === 'logout') {
          const pending = isPendingSync();
          const localCnt = Object.keys(collectSnapshot()).length;
          rightBodyHtml = `
            <div class="au-lo-pane">
              <div class="au-lo-hero">
                <svg class="au-lo-ring" viewBox="0 0 160 160" fill="none" aria-hidden="true">
                  <circle cx="80" cy="80" r="74" stroke="rgba(248,81,73,.28)" stroke-width="1.2" stroke-dasharray="12 10"/>
                  <circle cx="80" cy="80" r="68" stroke="rgba(248,81,73,.16)" stroke-width="1" stroke-dasharray="3 8"/>
                </svg>
                ${avatarWithFrameHtml(avUser, 114, { fallbackRandom: !avUrl })}
                <span class="au-lo-power" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>
                </span>
              </div>
              <div class="au-lo-kicker">Kết thúc phiên</div>
              <div class="au-lo-title">Hẹn gặp lại, ${escapeHtml(bestName())}</div>
              <div class="au-lo-sub">
                <i class="au-dot ${pending ? '' : (meta.updatedAt ? 'on' : '')}" style="${pending ? 'background:var(--mt-main)' : ''}"></i>
                <span>${pending ? 'Còn thay đổi cục bộ chưa đẩy lên cloud' : (meta.updatedAt ? `Toàn bộ ${localCnt} mục đã an toàn trên cloud` : 'Chưa có bản sao cloud')}</span>
                ${pending ? '<button type="button" class="au-txt pri" id="auLoPushNow" style="font-size:.76rem;padding:0 2px;margin-inline-start:4px">Đẩy ngay</button>' : ''}
              </div>
              <div class="au-lo-choices">
                <button type="button" class="au-lo-row" data-out="keep">
                  <span class="au-lo-row-main">
                    <span class="au-lo-row-title">Giữ dữ liệu trên máy</span>
                    <span class="au-lo-row-desc">Lần sau mở lại vẫn còn tiến độ cục bộ</span>
                  </span>
                  <span class="au-lo-chev" aria-hidden="true">→</span>
                </button>
                <button type="button" class="au-lo-row danger" data-out="clear">
                  <span class="au-lo-row-main">
                    <span class="au-lo-row-title">Xóa dữ liệu trên máy</span>
                    <span class="au-lo-row-desc">Dọn sạch bản lưu trình duyệt · giữ nguyên trên cloud</span>
                  </span>
                  <span class="au-lo-chev" aria-hidden="true">→</span>
                </button>
              </div>
              <button type="button" class="au-txt au-lo-stay" data-out="cancel">← Quay lại hồ sơ</button>
            </div>`;
        } else {
          const srk = getRoleMeta(showcaseRole);
          const perksHtml = (srk.perks || []).map(p => `<li>${escapeHtml(p)}</li>`).join('');
          const stripHtml = ALL_ROLE_KEYS.map(rkKey => {
            const rm = getRoleMeta(rkKey);
            const isSel = rkKey === showcaseRole;
            const isMine = rkKey === role;
            return `<button type="button" data-pick-role="${escapeHtml(rkKey)}" title="${escapeHtml(rm.label)}${isMine ? ' (Của bạn)' : ''}" style="border:0;background:${isSel ? 'color-mix(in srgb,' + rm.color + ' 16%,transparent)' : 'transparent'};border-radius:10px;padding:6px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:62px;transition:background .15s,transform .15s;outline:${isSel ? '1.5px solid ' + rm.color : '1.5px solid transparent'}">
              ${rankBadgeHtml(rkKey, { size: 42, noAura: true })}
              <span style="font:600 .66rem/1.15 var(--mt-font);color:${isSel ? rm.color : 'var(--mt-sub)'};white-space:nowrap">${escapeHtml(rm.label)}</span>
              ${isMine ? `<span style="width:4px;height:4px;border-radius:50%;background:${rm.color}"></span>` : '<span style="width:4px;height:4px"></span>'}
            </button>`;
          }).join('');
          rightBodyHtml = `
            <div class="au-pf-rank" style="justify-content:space-between;gap:10px;padding:10px 0 4px">
              <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px">
                ${rankBadgeHtml(showcaseRole, { size: 224, cls: 'assemble hoverable' })}
                <div class="au-role-txt" style="color:${srk.color};font-size:1.08rem;letter-spacing:.12em">${escapeHtml(srk.label)}${showcaseRole === role ? ' · <span style="opacity:.7;font-size:.74rem">cấp của bạn</span>' : ''}${showcaseRole === role && banned ? ' · <span style="color:var(--mt-error)">đã khóa</span>' : ''}</div>
                ${perksHtml ? `<ul class="au-pf-perks">${perksHtml}</ul>` : ''}
              </div>
              <div style="display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;padding:6px 2px 2px;width:100%">${stripHtml}</div>
            </div>`;
        }

        dlg.innerHTML = `
          <div class="au-h"><h2>${escapeHtml(hdrTitle)}</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
          <div class="au-pf-grid">
            <aside class="au-pf-left">
              <button type="button" class="au-av-btn ${rightView === 'picker' ? 'open' : ''}" id="auAvToggle" title="Bấm để mở chọn avatar & khung viền">
                <span class="au-av-btn-inner">
                  ${avatarWithFrameHtml(avUser, 168, { fallbackRandom: !avUrl })}
                  <span class="au-av-hint">đổi avatar</span>
                </span>
              </button>
              <div class="au-pf-id">
                <div class="au-name" id="auNameRow" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;max-width:100%">
                  <span id="auNameTxt" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(bestName())}</span>
                  <button type="button" id="auEditName" aria-label="Đổi tên đăng nhập" title="Đổi tên đăng nhập" style="border:0;background:transparent;color:var(--mt-sub);padding:2px;cursor:pointer;display:inline-flex;align-items:center;flex:none">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
                  </button>
                </div>
                <div class="au-role-txt" style="color:${rk.color};font-size:.78rem">${escapeHtml(rk.label)}${banned ? ' · <span style="color:var(--mt-error)">đã khóa</span>' : ''}</div>
                <div class="au-sync" style="justify-content:center"><i class="au-dot ${meta.updatedAt ? 'on' : ''}"></i><span>đồng bộ: ${escapeHtml(syncTxt)}</span></div>
              </div>
              <button type="button" id="auLeftBadge" title="Xem toàn bộ huy hiệu" style="border:0;background:transparent;padding:6px;cursor:pointer;margin-top:4px;display:inline-grid;place-items:center;transition:transform .16s ease">
                ${rankBadgeHtml(role, { size: 116, cls: 'idle hoverable' })}
              </button>
            </aside>
            <section class="au-pf-right">
              ${rightBodyHtml}
              <div class="au-msg ${msgCls}" id="auMsg" style="flex:none;margin:4px 0 6px">${escapeHtml(msgText)}</div>
              <div class="au-pf-foot">
                <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
                  <button type="button" class="au-txt ${rightView === 'sync' ? 'on' : 'pri'}" id="auSyncOpen">Đồng bộ</button>
                  ${canLinkGoogle ? '<button type="button" class="au-txt" id="auLinkGoogle">Liên kết Google</button>' : ''}
                </div>
                <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
                  <button type="button" class="au-txt ${rightView === 'password' ? 'on' : ''}" id="auChangePw">Đổi mật khẩu</button>
                  <button type="button" class="au-txt bad ${rightView === 'logout' ? 'on' : ''}" id="auOut">Đăng Xuất</button>
                </div>
              </div>
            </section>
          </div>`;

        dlg.querySelector('.au-x').onclick = () => dlg.close();
        const msg = dlg.querySelector('#auMsg');

        // Inline edit tên đăng nhập ngay tại chỗ (Enter hoặc blur tự lưu, Esc hủy)
        const editNameBtn = dlg.querySelector('#auEditName');
        const nameRow = dlg.querySelector('#auNameRow');
        if (editNameBtn && nameRow) {
          editNameBtn.onclick = () => {
            const oldName = bestName();
            const inp = document.createElement('input');
            inp.type = 'text';
            inp.className = 'au-inline-name-in';
            inp.value = oldName;
            inp.maxLength = 32;
            nameRow.innerHTML = '';
            nameRow.appendChild(inp);
            inp.focus();
            inp.select();
            let done = false;
            const finish = async save => {
              if (done) return;
              done = true;
              const next = inp.value.trim();
              if (!save || next === oldName) { renderProfileView(); return; }
              if (next.length < 3 || /\s/.test(next)) {
                renderProfileView('Tên tối thiểu 3 ký tự, không khoảng trắng.', 'err'); return;
              }
              const { error } = await sb.from('profiles').update({ display_name: next }).eq('id', curUser.id);
              if (error) {
                const em = String(error.message || '');
                renderProfileView(/duplicate|unique/i.test(em) ? 'Tên đăng nhập này đã có người dùng.' : em, 'err');
                return;
              }
              if (curProfile) curProfile.display_name = next;
              renderBtn();
              renderProfileView('Đã đổi tên đăng nhập!', 'ok');
            };
            inp.onkeydown = ev => {
              if (ev.key === 'Enter') { ev.preventDefault(); finish(true); }
              else if (ev.key === 'Escape') { ev.preventDefault(); finish(false); }
            };
            inp.onblur = () => finish(true);
          };
        }

        dlg.querySelector('#auAvToggle').onclick = () => {
          rightView = 'picker';
          renderProfileView();
        };
        const leftBadgeBtn = dlg.querySelector('#auLeftBadge');
        if (leftBadgeBtn) {
          leftBadgeBtn.onclick = () => {
            rightView = rightView === 'rank' ? 'picker' : 'rank';
            renderProfileView();
          };
        }

        if (rightView === 'crop' && cropState) {
          const stage = dlg.querySelector('#auCropStage');
          const cImg = dlg.querySelector('#auCropImg');
          const zoomIn = dlg.querySelector('#auCropZoom');
          const STAGE_SZ = 264;
          const baseScale = STAGE_SZ / Math.min(cropState.natW, cropState.natH);
          const clampPan = () => {
            const sc = baseScale * cropState.zoom;
            const maxX = Math.max(0, (cropState.natW * sc - STAGE_SZ) / 2);
            const maxY = Math.max(0, (cropState.natH * sc - STAGE_SZ) / 2);
            cropState.tx = Math.max(-maxX, Math.min(maxX, cropState.tx));
            cropState.ty = Math.max(-maxY, Math.min(maxY, cropState.ty));
          };
          const applyT = () => {
            clampPan();
            const sc = baseScale * cropState.zoom;
            cImg.style.width = `${cropState.natW * sc}px`;
            cImg.style.height = `${cropState.natH * sc}px`;
            cImg.style.transform = `translate(calc(-50% + ${cropState.tx}px), calc(-50% + ${cropState.ty}px))`;
          };
          applyT();
          zoomIn.oninput = () => { cropState.zoom = Number(zoomIn.value) || 1; applyT(); };
          stage.onwheel = ev => {
            ev.preventDefault();
            const delta = ev.deltaY < 0 ? 0.12 : -0.12;
            cropState.zoom = Math.max(1, Math.min(3.5, cropState.zoom + delta));
            zoomIn.value = String(cropState.zoom);
            applyT();
          };
          let drag = null;
          stage.onpointerdown = ev => {
            drag = { x: ev.clientX, y: ev.clientY, tx: cropState.tx, ty: cropState.ty };
            stage.setPointerCapture(ev.pointerId);
          };
          stage.onpointermove = ev => {
            if (!drag) return;
            cropState.tx = drag.tx + (ev.clientX - drag.x);
            cropState.ty = drag.ty + (ev.clientY - drag.y);
            applyT();
          };
          stage.onpointerup = () => { drag = null; };
          stage.onpointercancel = () => { drag = null; };

          const closeCrop = (notice = '', kind = '') => {
            if (cropState && cropState.objUrl) URL.revokeObjectURL(cropState.objUrl);
            cropState = null;
            rightView = 'picker';
            pickerMode = 'avatar';
            renderProfileView(notice, kind);
          };
          dlg.querySelector('#auCropCancel').onclick = () => closeCrop();
          dlg.querySelector('#auCropSave').onclick = async () => {
            const btnSave = dlg.querySelector('#auCropSave');
            btnSave.disabled = true;
            msg.className = 'au-msg'; msg.textContent = 'Đang cắt nét & tải ảnh lên...';
            try {
              const OUT = 512;
              const cv = document.createElement('canvas');
              cv.width = OUT; cv.height = OUT;
              const ctx = cv.getContext('2d');
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = 'high';
              const sc = baseScale * cropState.zoom;
              const dispW = cropState.natW * sc;
              const dispH = cropState.natH * sc;
              const imgLeft = (STAGE_SZ - dispW) / 2 + cropState.tx;
              const imgTop = (STAGE_SZ - dispH) / 2 + cropState.ty;
              const sx = Math.max(0, -imgLeft / sc);
              const sy = Math.max(0, -imgTop / sc);
              const sSide = Math.min(cropState.natW - sx, cropState.natH - sy, STAGE_SZ / sc);
              ctx.drawImage(cropState.img, sx, sy, sSide, sSide, 0, 0, OUT, OUT);
              const blob = await new Promise((res, rej) => {
                cv.toBlob(b => b ? res(b) : rej(new Error('Không xuất được ảnh.')), 'image/webp', 0.94);
              });
              const path = `${curUser.id}.webp`;
              const { error: upErr } = await sb.storage.from('avatars').upload(path, blob, { contentType: 'image/webp', upsert: true });
              if (upErr) {
                const um = String(upErr.message || '');
                throw new Error(/bucket|not found|policy|row-level/i.test(um)
                  ? 'Chưa cấu hình bucket "avatars" trên Supabase — hãy chạy phần 10 trong supabase-schema.sql.'
                  : (um || 'Lỗi tải ảnh lên.'));
              }
              const { data: pub } = sb.storage.from('avatars').getPublicUrl(path);
              const finalUrl = `${pub.publicUrl}?v=${Date.now()}`;
              savedUploadUrl = finalUrl;
              try { localStorage.setItem(uploadCacheKey, finalUrl); } catch {}
              const res = await saveAvatarChoice(finalUrl, false);
              if (res.ok) closeCrop('Đã cập nhật avatar nét cao!', 'ok');
              else { btnSave.disabled = false; msg.className = 'au-msg err'; msg.textContent = res.error ? res.error.message : 'Lỗi lưu đường dẫn ảnh.'; }
            } catch (err) {
              btnSave.disabled = false;
              msg.className = 'au-msg err'; msg.textContent = err.message || 'Không tải được ảnh.';
            }
          };
        } else if (rightView === 'picker') {
          dlg.querySelectorAll('[data-pmode]').forEach(b => {
            b.onclick = () => { pickerMode = b.dataset.pmode; renderProfileView(); };
          });
          if (pickerMode === 'frame') {
            dlg.querySelectorAll('[data-frame]').forEach(b => {
              b.onclick = async () => {
                const fid = b.dataset.frame;
                msg.className = 'au-msg'; msg.textContent = 'Đang lưu khung viền...';
                const res = await saveAvatarFrame(fid);
                if (res.ok) renderProfileView('Đã đổi khung viền!', 'ok');
                else { msg.className = 'au-msg err'; msg.textContent = res.error ? res.error.message : 'Không lưu được khung.'; }
              };
            });
          } else {
            dlg.querySelectorAll('[data-cat]').forEach(b => {
              b.onclick = () => { activeCat = b.dataset.cat; renderProfileView(); };
            });
            dlg.querySelectorAll('[data-preset]').forEach(b => {
              b.onclick = async () => {
                const id = b.dataset.preset;
                msg.className = 'au-msg'; msg.textContent = 'Đang lưu avatar...';
                // Giữ lại file đã tải lên để user bấm dùng lại nhanh sau này
                const res = await saveAvatarChoice(`preset:${id}`, false);
                if (res.ok) renderProfileView('Đã đổi avatar!', 'ok');
                else { msg.className = 'au-msg err'; msg.textContent = res.error ? res.error.message : 'Không lưu được avatar.'; }
              };
            });
            const savedUpBtn = dlg.querySelector('#auAvSavedUpload');
            if (savedUpBtn) savedUpBtn.onclick = async () => {
              msg.className = 'au-msg'; msg.textContent = 'Đang dùng lại ảnh đã tải lên...';
              const res = await saveAvatarChoice(savedUploadUrl, false);
              if (res.ok) renderProfileView('Đã dùng lại ảnh đã tải lên!', 'ok');
              else { msg.className = 'au-msg err'; msg.textContent = res.error ? res.error.message : 'Không lưu được avatar.'; }
            };
            const rstBtn = dlg.querySelector('#auAvReset');
            if (rstBtn) rstBtn.onclick = async () => {
              // Giữ lại file đã tải lên để user bấm dùng lại nhanh sau này
              const res = await saveAvatarChoice('', false);
              if (res.ok) renderProfileView('Đã đặt lại avatar mặc định.', 'ok');
              else { msg.className = 'au-msg err'; msg.textContent = res.error ? res.error.message : 'Lỗi đặt lại.'; }
            };
            const avFile = dlg.querySelector('#auAvFile');
            dlg.querySelector('#auAvUploadBtn').onclick = () => { avFile.value = ''; avFile.click(); };
            avFile.onchange = e => {
              const f = e.target.files && e.target.files[0];
              if (!f) return;
              if (f.size > 10 * 1024 * 1024) {
                msg.className = 'au-msg err'; msg.textContent = 'Ảnh quá lớn (tối đa 10 MB).'; return;
              }
              const objUrl = URL.createObjectURL(f);
              const probe = new Image();
              probe.onload = () => {
                if (cropState && cropState.objUrl) URL.revokeObjectURL(cropState.objUrl);
                cropState = {
                  objUrl,
                  img: probe,
                  natW: probe.naturalWidth || probe.width,
                  natH: probe.naturalHeight || probe.height,
                  zoom: 1,
                  tx: 0,
                  ty: 0
                };
                rightView = 'crop';
                renderProfileView();
              };
              probe.onerror = () => {
                URL.revokeObjectURL(objUrl);
                msg.className = 'au-msg err'; msg.textContent = 'File không phải ảnh hợp lệ.';
              };
              probe.src = objUrl;
            };
          }
        } else if (rightView === 'password') {
          wirePwToggles(dlg);
          const cancelBtn = dlg.querySelector('#auPwCancel');
          if (cancelBtn) cancelBtn.onclick = () => { rightView = 'picker'; renderProfileView(); };
          const form = dlg.querySelector('#auInlinePwForm');
          if (form) form.onsubmit = async ev => {
            ev.preventDefault();
            const p1 = dlg.querySelector('#auNewPw1').value;
            const p2 = dlg.querySelector('#auNewPw2').value;
            if (p1.length < 6) { msg.className = 'au-msg err'; msg.textContent = 'Mật khẩu tối thiểu 6 ký tự.'; return; }
            if (p1 !== p2) { msg.className = 'au-msg err'; msg.textContent = 'Hai ô mật khẩu không khớp.'; return; }
            msg.className = 'au-msg'; msg.textContent = 'Đang lưu mật khẩu...';
            const { error } = await sb.auth.updateUser({ password: p1 });
            if (error) { msg.className = 'au-msg err'; msg.textContent = error.message || 'Không đổi được mật khẩu.'; return; }
            rightView = 'picker';
            renderProfileView('Đã đổi mật khẩu thành công!', 'ok');
          };
        } else if (rightView === 'sync') {
          if (!serverSyncLoaded) loadServerSyncInfo();
          const relBtn = dlg.querySelector('#auSyReload');
          if (relBtn) relBtn.onclick = () => { serverSyncLoaded = false; loadServerSyncInfo(); };
          dlg.querySelector('#auExpJson').onclick = () => {
            const r = exportJsonBackup('');
            if (r.ok) {
              recordSyncEvent('export', `${Object.keys(collectSnapshot()).length} mục`);
              renderProfileView('Đã tải file sao lưu.', 'ok');
            } else {
              msg.className = 'au-msg err'; msg.textContent = 'Chưa có dữ liệu để xuất.';
            }
          };
          const impFile = dlg.querySelector('#auImpFile');
          dlg.querySelector('#auImpJson').onclick = () => { impFile.value = ''; impFile.click(); };
          impFile.onchange = async e => {
            const f = e.target.files && e.target.files[0];
            if (!f) return;
            try {
              const n = await importJsonBackup(f, '');
              recordSyncEvent('import', `gộp ${n} mục`);
              renderProfileView(`Đã gộp ${n} mục từ bản sao lưu.`, 'ok');
            } catch (err) {
              msg.className = 'au-msg err'; msg.textContent = err.message || 'Lỗi đọc file sao lưu.';
            }
          };
          dlg.querySelector('#auPull').onclick = async () => {
            msg.className = 'au-msg'; msg.textContent = 'Đang tải dữ liệu từ cloud...';
            const r = await pullState(true);
            if (r.ok && r.applied) { msg.className = 'au-msg ok'; msg.textContent = 'Đã tải xong — đang làm mới trang...'; setTimeout(() => location.reload(), 500); }
            else if (r.ok) { serverSyncLoaded = false; renderProfileView('Dữ liệu đã đồng bộ.', 'ok'); }
            else { msg.className = 'au-msg err'; msg.textContent = r.error ? r.error.message : 'Lỗi tải dữ liệu.'; }
          };
          dlg.querySelector('#auPush').onclick = async () => {
            msg.className = 'au-msg'; msg.textContent = 'Đang đẩy dữ liệu lên cloud...';
            const r = await pushState();
            if (r.ok) { serverSyncLoaded = false; renderProfileView('Đã lưu lên cloud thành công.', 'ok'); }
            else { msg.className = 'au-msg err'; msg.textContent = r.error ? r.error.message : 'Không thể lưu.'; }
          };
        } else if (rightView === 'logout') {
          const pushNow = dlg.querySelector('#auLoPushNow');
          if (pushNow) pushNow.onclick = async () => {
            msg.className = 'au-msg'; msg.textContent = 'Đang đẩy dữ liệu lên cloud...';
            const r = await pushState();
            if (r.ok) renderProfileView('Đã đẩy xong — giờ bạn có thể đăng xuất an tâm.', 'ok');
            else { msg.className = 'au-msg err'; msg.textContent = r.error ? r.error.message : 'Không thể đẩy dữ liệu.'; }
          };
          dlg.querySelector('[data-out="cancel"]').onclick = () => { rightView = 'picker'; renderProfileView(); };
          dlg.querySelector('[data-out="keep"]').onclick = async () => { await performSignOut(false); dlg.close(); };
          dlg.querySelector('[data-out="clear"]').onclick = async () => { await performSignOut(true); dlg.close(); };
        } else {
          const bw = dlg.querySelector('.au-pf-right .au-pf-rank .rb-wrap');
          if (bw) {
            setTimeout(() => { bw.classList.remove('assemble'); bw.classList.add('idle'); }, 2550);
          }
          dlg.querySelectorAll('[data-pick-role]').forEach(b => {
            b.onclick = () => {
              showcaseRole = b.dataset.pickRole;
              renderProfileView();
            };
          });
        }

        const syncOpenBtn = dlg.querySelector('#auSyncOpen');
        if (syncOpenBtn) syncOpenBtn.onclick = () => {
          rightView = rightView === 'sync' ? 'picker' : 'sync';
          if (rightView === 'sync') serverSyncLoaded = false;
          renderProfileView();
        };
        const linkGBtn = dlg.querySelector('#auLinkGoogle');
        if (linkGBtn) linkGBtn.onclick = async () => {
          msg.className = 'au-msg'; msg.textContent = 'Đang chuyển sang Google để liên kết...';
          const { error } = await sb.auth.linkIdentity({
            provider: 'google',
            options: { redirectTo: location.origin + location.pathname }
          });
          if (error) {
            msg.className = 'au-msg err';
            msg.textContent = /manual linking|disabled/i.test(error.message || '')
              ? 'Hãy bật "Manual Linking" trong Supabase → Authentication → Providers trước.'
              : (error.message || 'Không liên kết được Google.');
          }
        };
        const chPwBtn = dlg.querySelector('#auChangePw');
        if (chPwBtn) chPwBtn.onclick = () => {
          rightView = rightView === 'password' ? 'picker' : 'password';
          renderProfileView();
        };
        const outBtn = dlg.querySelector('#auOut');
        if (outBtn) outBtn.onclick = () => {
          rightView = rightView === 'logout' ? 'picker' : 'logout';
          renderProfileView();
        };
      };

      renderProfileView();
      dlg.showModal();
      return;
    }

    let mode = defaultTab === 'signup' ? 'signup' : (defaultTab === 'forgot' ? 'forgot' : 'login');
    const paint = () => {
      dlg.innerHTML = `
        <div class="au-h"><h2>${escapeHtml(scopeSubj ? hdrTitle : (mode === 'forgot' ? 'Quên Mật Khẩu' : 'Đồng Bộ Tài Khoản'))}</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
        ${mode === 'forgot' ? `
        <form class="au-b" id="auForm">
          <label class="au-f">Email<input id="auEmail" type="email" required autocomplete="email" placeholder="ban@example.com"></label>
          <div class="au-msg" id="auMsg"></div>
          <div class="au-acts" style="justify-content:space-between">
            <button type="button" class="au-txt" data-m="login">‹ Quay lại đăng nhập</button>
            <div style="display:flex;gap:14px;align-items:center">
              <button type="button" class="au-txt" data-close>Đóng</button>
              <button type="submit" class="au-txt pri">Gửi Link Đặt Lại</button>
            </div>
          </div>
        </form>` : `
        <div class="au-tabs">
          <button type="button" class="au-txt ${mode === 'login' ? 'on' : ''}" data-m="login">Đăng Nhập</button>
          <button type="button" class="au-txt ${mode === 'signup' ? 'on' : ''}" data-m="signup">Đăng Ký</button>
        </div>
        <form class="au-b" id="auForm">
          <label class="au-f">Tên đăng nhập<input id="auUser" required minlength="3" maxlength="32" autocomplete="username" placeholder="${mode === 'login' ? 'Nhập tên đăng nhập của bạn' : 'vd. minh01 (không dấu, không cách)'}"></label>
          ${mode === 'signup' ? '<label class="au-f">Email<input id="auEmail" type="email" required autocomplete="email" placeholder="ban@example.com"></label>' : ''}
          <label class="au-f">Mật khẩu<div class="au-pw-box"><input id="auPass" type="password" required minlength="6" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" placeholder="Ít nhất 6 ký tự"><button type="button" class="au-pw-eye" data-pw-toggle aria-label="Hiện mật khẩu">${IC_EYE_ON}</button></div></label>
          ${mode === 'login' ? '<div style="text-align:right;margin-top:-8px"><button type="button" class="au-txt" data-m="forgot" style="font-size:.76rem">Quên mật khẩu?</button></div>' : ''}
          <div class="au-msg" id="auMsg"></div>
          <div class="au-acts" style="justify-content:${scopeSubj ? 'space-between' : 'flex-end'}">
            ${scopeSubj ? `<div style="display:flex;gap:14px;flex-wrap:wrap">
              <button type="button" class="au-txt" id="auExpJson">Xuất JSON</button>
              <button type="button" class="au-txt" id="auImpJson">Nhập JSON</button>
              <input type="file" id="auImpFile" accept=".json,application/json" hidden>
            </div>` : ''}
            <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
              <button type="button" class="au-txt" id="auGoogle" style="display:inline-flex;align-items:center;gap:7px">
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
                <span>Google</span>
              </button>
              <button type="button" class="au-txt" data-close>Đóng</button>
              <button type="submit" class="au-txt pri">${mode === 'login' ? 'Đăng Nhập' : 'Tạo Tài Khoản'}</button>
            </div>
          </div>
        </form>`}`;
      dlg.querySelectorAll('.au-x,[data-close]').forEach(b => b.onclick = () => dlg.close());
      wirePwToggles(dlg);
      dlg.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; paint(); });
      const gBtn = dlg.querySelector('#auGoogle');
      if (gBtn) gBtn.onclick = async () => {
        const gm = dlg.querySelector('#auMsg');
        gm.className = 'au-msg'; gm.textContent = 'Đang chuyển sang Google...';
        const { error } = await sb.auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo: location.origin + location.pathname }
        });
        if (error) { gm.className = 'au-msg err'; gm.textContent = error.message; }
      };
      if (scopeSubj) {
        const msg0 = dlg.querySelector('#auMsg');
        dlg.querySelector('#auExpJson').onclick = () => {
          const r = exportJsonBackup(scopeSubj);
          msg0.className = r.ok ? 'au-msg ok' : 'au-msg err';
          msg0.textContent = r.ok ? `Đã xuất ${r.count} mục môn ${scopeName}.` : `Môn ${scopeName} chưa có dữ liệu để xuất.`;
        };
        const impFile = dlg.querySelector('#auImpFile');
        dlg.querySelector('#auImpJson').onclick = () => { impFile.value = ''; impFile.click(); };
        impFile.onchange = async e => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          try {
            const n = await importJsonBackup(f, scopeSubj);
            msg0.className = 'au-msg ok'; msg0.textContent = `Đã gộp ${n} mục vào môn ${scopeName}.`;
          } catch (err) {
            msg0.className = 'au-msg err'; msg0.textContent = err.message || 'Lỗi đọc file JSON.';
          }
        };
      }
      dlg.querySelector('#auForm').onsubmit = async ev => {
        ev.preventDefault();
        const msg = dlg.querySelector('#auMsg');
        msg.className = 'au-msg'; msg.textContent = 'Đang xử lý...';
        if (mode === 'forgot') {
          const email = dlg.querySelector('#auEmail').value.trim().toLowerCase();
          const { error } = await sb.auth.resetPasswordForEmail(email, {
            redirectTo: location.origin + location.pathname
          });
          if (error) {
            msg.className = 'au-msg err';
            msg.textContent = /rate limit/i.test(error.message || '')
              ? 'Gửi mail quá nhanh (giới hạn miễn phí của Supabase), vui lòng thử lại sau ít phút.'
              : (error.message || 'Không gửi được email đặt lại mật khẩu.');
            return;
          }
          msg.className = 'au-msg ok';
          msg.textContent = 'Đã gửi link đặt lại mật khẩu! Hãy kiểm tra hộp thư (kể cả Spam).';
          return;
        }
        const rawName = dlg.querySelector('#auUser').value.trim();
        const password = dlg.querySelector('#auPass').value;
        if (mode === 'signup') {
          const email = dlg.querySelector('#auEmail').value.trim().toLowerCase();
          if (rawName.length < 3 || /\s/.test(rawName)) {
            msg.className = 'au-msg err';
            msg.textContent = 'Tên đăng nhập tối thiểu 3 ký tự và không chứa khoảng trắng.';
            return;
          }
          const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname, data: { display_name: rawName } } });
          if (error) { msg.className = 'au-msg err'; msg.textContent = error.message; return; }
          if (data.session) {
            curUser = data.user; await loadProfile(false); await pushState(); renderBtn();
            msg.className = 'au-msg ok'; msg.textContent = 'Đăng ký thành công! Đã lưu tiến độ hiện tại lên cloud.';
            setTimeout(() => { dlg.close(); showRoleTransition('guest', 'user'); }, 480);
          } else {
            msg.className = 'au-msg ok'; msg.textContent = 'Đã tạo tài khoản — hãy mở email xác nhận rồi đăng nhập bằng tên.';
          }
        } else {
          const email = await resolveLoginEmail(rawName);
          if (!email) { msg.className = 'au-msg err'; msg.textContent = 'Không tìm thấy tên đăng nhập này.'; return; }
          const { data, error } = await sb.auth.signInWithPassword({ email, password });
          if (error) { msg.className = 'au-msg err'; msg.textContent = error.message; return; }
          curUser = data.user;
          const prof = await loadProfile(true);
          if (!prof) {
            msg.className = 'au-msg err';
            msg.textContent = curUser ? 'Không tải được hồ sơ tài khoản.' : 'Tài khoản của bạn đã bị khóa bởi quản trị viên.';
            return;
          }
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

  const IC_EYE_ON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  const IC_EYE_OFF = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
  function wirePwToggles(root) {
    root.querySelectorAll('[data-pw-toggle]').forEach(btn => {
      btn.onclick = () => {
        const inp = btn.parentElement && btn.parentElement.querySelector('input');
        if (!inp) return;
        const show = inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        btn.innerHTML = show ? IC_EYE_OFF : IC_EYE_ON;
        btn.setAttribute('aria-label', show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
      };
    });
  }

  function openSetPasswordModal(isRecovery = false) {
    const dlg = buildDialog();
    dlg.classList.remove('au-is-profile');
    dlg.innerHTML = `
      <div class="au-h"><h2>${isRecovery ? 'Đặt Lại Mật Khẩu' : 'Đổi Mật Khẩu'}</h2><button type="button" class="au-x" aria-label="Đóng">×</button></div>
      <form class="au-b" id="auSetPwForm">
        <label class="au-f">Mật khẩu mới<div class="au-pw-box"><input id="auNewPw1" type="password" required minlength="6" autocomplete="new-password" placeholder="Ít nhất 6 ký tự"><button type="button" class="au-pw-eye" data-pw-toggle aria-label="Hiện mật khẩu">${IC_EYE_ON}</button></div></label>
        <label class="au-f">Nhập lại mật khẩu mới<div class="au-pw-box"><input id="auNewPw2" type="password" required minlength="6" autocomplete="new-password" placeholder="Nhập lại mật khẩu"><button type="button" class="au-pw-eye" data-pw-toggle aria-label="Hiện mật khẩu">${IC_EYE_ON}</button></div></label>
        <div class="au-msg" id="auSetPwMsg"></div>
        <div class="au-acts">
          <button type="button" class="au-txt" data-close>Đóng</button>
          <button type="submit" class="au-txt pri">Lưu Mật Khẩu</button>
        </div>
      </form>`;
    dlg.querySelectorAll('.au-x,[data-close]').forEach(b => b.onclick = () => dlg.close());
    wirePwToggles(dlg);
    dlg.querySelector('#auSetPwForm').onsubmit = async ev => {
      ev.preventDefault();
      const p1 = dlg.querySelector('#auNewPw1').value;
      const p2 = dlg.querySelector('#auNewPw2').value;
      const msg = dlg.querySelector('#auSetPwMsg');
      if (p1.length < 6) { msg.className = 'au-msg err'; msg.textContent = 'Mật khẩu tối thiểu 6 ký tự.'; return; }
      if (p1 !== p2) { msg.className = 'au-msg err'; msg.textContent = 'Hai ô mật khẩu không khớp.'; return; }
      msg.className = 'au-msg'; msg.textContent = 'Đang lưu mật khẩu...';
      const { error } = await sb.auth.updateUser({ password: p1 });
      if (error) { msg.className = 'au-msg err'; msg.textContent = error.message || 'Không đổi được mật khẩu.'; return; }
      msg.className = 'au-msg ok'; msg.textContent = isRecovery ? 'Đã đặt lại mật khẩu thành công!' : 'Đã đổi mật khẩu thành công!';
      if (isRecovery && location.hash.includes('type=recovery')) {
        try { history.replaceState(null, '', location.pathname + location.search); } catch {}
      }
      setTimeout(() => dlg.close(), 700);
    };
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
      await loadProfile(true);
      await pullState(false);
      subscribeSyncRealtime();
      renderBtn();
    }
    const wasRecoveryUrl = /type=recovery/.test(location.hash || '');
    sb.auth.onAuthStateChange(async (evt, session2) => {
      const next = session2 && session2.user ? session2.user : null;
      const changed = (next && next.id) !== (curUser && curUser.id);
      curUser = next;
      if (curUser) {
        await loadProfile(false);
        if (changed) { unsubscribeSyncRealtime(); subscribeSyncRealtime(); }
      } else {
        curProfile = null;
        unsubscribeSyncRealtime();
      }
      renderBtn();
      if (evt === 'PASSWORD_RECOVERY' && curUser) {
        setTimeout(() => openSetPasswordModal(true), 250);
      }
    });
    if (wasRecoveryUrl && curUser) {
      setTimeout(() => openSetPasswordModal(true), 300);
    }
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && curUser) {
        checkDirtyAndPush(0);
      } else if (document.visibilityState === 'visible' && curUser) {
        if (isPendingSync()) pushState();
        else pullState(false);
        pingPresence(false);
        unsubscribeSyncRealtime();
        subscribeSyncRealtime();
      }
      if (document.visibilityState === 'visible') fetchNotifications('', '');
    });
    window.addEventListener('online', () => {
      if (!curUser) return;
      if (isPendingSync()) pushState({ force: true });
      else pullState(false);
      pingPresence(false);
      unsubscribeSyncRealtime();
      subscribeSyncRealtime();
      fetchNotifications('', '');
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
        openAuthModal('login', { subjectId: getCurrentSubjectId() });
      });
    }
    watchSubjectEnter();
    await loadPermissions();
    subscribePermsRealtime();
    applyPermissions();
    await fetchNotifications('open', '');
    clearInterval(notiTimer);
    notiTimer = setInterval(() => fetchNotifications('', ''), NOTI_POLL_MS);
    clearInterval(heartbeatTimer);
    heartbeatTimer = setInterval(() => pingPresence(false), HEARTBEAT_MS);
  }

  const KEEP_ON_CLEAR = /^(theme|hub\.theme|hub_vid_vol|mt\.theme|ui\.theme)$/;
  function clearSyncedLocalProgress() {
    const rm = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || SYNC_SKIP.test(k) || KEEP_ON_CLEAR.test(k)) continue;
      rm.push(k);
    }
    rm.forEach(k => { try { rawRemoveItem.call(localStorage, k); } catch {} });
    try { rawRemoveItem.call(localStorage, META_KEY); rawRemoveItem.call(localStorage, PENDING_SYNC_KEY); } catch {}
    lastPushHash = '';
  }

  async function performSignOut(clearLocal = false) {
    unsubscribeSyncRealtime();
    setPendingSync(false);
    if (sb) await sb.auth.signOut();
    if (clearLocal) clearSyncedLocalProgress();
    curUser = null;
    curProfile = null;
    renderBtn();
  }

  let permsChannel = null;
  async function loadPermissions() {
    if (!sb) return hubPerms;
    const { data, error } = await sb.from('hub_settings').select('value').eq('key', 'permissions').maybeSingle();
    if (!error && data && data.value) {
      hubPerms = normalizePerms(data.value);
      try { rawSetItem.call(localStorage, PERMS_CACHE_KEY, JSON.stringify(hubPerms)); } catch {}
      applyPermissions();
    }
    return hubPerms;
  }

  async function savePermissions(nextRaw) {
    if (!sb) return { ok: false };
    const clean = normalizePerms(nextRaw);
    const { error } = await sb.from('hub_settings').upsert({
      key: 'permissions',
      value: clean,
      updated_at: new Date().toISOString()
    }, { onConflict: 'key' });
    if (error) {
      return { ok: false, error, missing: isMissingRelErr(error, 'hub_settings') };
    }
    hubPerms = clean;
    try { rawSetItem.call(localStorage, PERMS_CACHE_KEY, JSON.stringify(hubPerms)); } catch {}
    applyPermissions();
    return { ok: true };
  }

  function subscribePermsRealtime() {
    if (!sb || permsChannel) return;
    try {
      permsChannel = sb.channel('hub-settings-live')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'hub_settings', filter: 'key=eq.permissions' }, payload => {
          const val = payload && payload.new && payload.new.value;
          if (!val) return;
          hubPerms = normalizePerms(val);
          try { rawSetItem.call(localStorage, PERMS_CACHE_KEY, JSON.stringify(hubPerms)); } catch {}
          applyPermissions();
        })
        .subscribe();
    } catch {}
  }

  function applyPermissions() {
    // Ẩn/khóa thẻ môn học trên trang chủ & danh sách trong drawer
    document.querySelectorAll('.tile[data-id], .vitem-btn[data-id]').forEach(el => {
      const id = el.getAttribute('data-id');
      if (!id) return;
      const hidden = isSubjectHidden(id);
      const locked = isSubjectLocked(id);
      el.hidden = hidden;
      el.style.display = hidden ? 'none' : '';
      el.classList.toggle('perm-locked', locked);
      if (locked) { el.style.opacity = '.5'; el.setAttribute('aria-disabled', 'true'); }
      else if (el.classList.contains('perm-locked') === false && el.getAttribute('data-perm-touched') === '1') {
        el.style.opacity = ''; el.removeAttribute('aria-disabled');
      }
      el.setAttribute('data-perm-touched', '1');
    });
    // Chat
    const canChat = canPerm('use_chat');
    ['hubChatBtn', 'vChatMenu', 'miniChatArea', 'miniChatStack'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = canChat ? '' : 'none';
    });
    // Tính năng riêng & video bên trong iframe môn học
    const fr = document.querySelector('#viewer iframe');
    const subjId = getCurrentSubjectId();
    if (fr && fr.contentDocument) {
      const doc = fr.contentDocument;
      const setVis = (sel, ok) => {
        try {
          doc.querySelectorAll(sel).forEach(el => {
            el.style.display = ok ? '' : 'none';
            el.disabled = !ok;
          });
        } catch {}
      };
      try {
        const canVidGlobal = canPerm('watch_video');
        if (subjId === 'ban-dan') {
          setVis('#tb-quiz', canFeature('ban-dan', 'quiz'));
          setVis('#tb-lab', canFeature('ban-dan', 'lab'));
          setVis('#tb-vid', canVidGlobal && canFeature('ban-dan', 'video'));
          if (typeof fr.contentWindow._applyBdVidPerms === 'function') fr.contentWindow._applyBdVidPerms();
        } else if (subjId === 'toan-roi-rac') {
          setVis('#tb-quiz', canFeature('toan-roi-rac', 'quiz'));
        } else if (subjId === 'tin-hieu') {
          setVis('#btn-quiz-pop', canFeature('tin-hieu', 'quiz'));
          setVis('#btn-lab', canFeature('tin-hieu', 'lab'));
          setVis('#btn-fpop', canFeature('tin-hieu', 'formulas'));
        } else if (subjId === 'triet-hoc') {
          setVis('#tb-quiz', canFeature('triet-hoc', 'quiz'));
          setVis('#tb-hb', canFeature('triet-hoc', 'handbook'));
          setVis('#tb-modern', canFeature('triet-hoc', 'modern'));
          setVis('#tb-vid', canVidGlobal && canFeature('triet-hoc', 'video'));
          if (typeof fr.contentWindow._applyTrietVidPerms === 'function') fr.contentWindow._applyTrietVidPerms();
        } else if (subjId === 'phap-luat') {
          setVis('#tb-quiz', canFeature('phap-luat', 'quiz'));
          setVis('#tb-hb', canFeature('phap-luat', 'handbook'));
          setVis('#tb-modern', canFeature('phap-luat', 'modern'));
        } else if (subjId === 'lap-trinh-nang-cao') {
          setVis('.modes button[data-v="exam"]', canFeature('lap-trinh-nang-cao', 'exam'));
          setVis('.modes button[data-v="video"]', canVidGlobal && canFeature('lap-trinh-nang-cao', 'video'));
          if (typeof fr.contentWindow._applyLtncPerms === 'function') fr.contentWindow._applyLtncPerms();
        } else {
          setVis('[data-open-videos], #tb-vid', canVidGlobal);
        }
      } catch {}
    }
  }

  // Chặn click vào thẻ môn đang bị khóa theo phân quyền
  if (!window._hubPermClickGuard) {
    window._hubPermClickGuard = true;
    document.addEventListener('click', e => {
      const tile = e.target && e.target.closest && e.target.closest('.tile[data-id], .vitem-btn[data-id]');
      if (!tile) return;
      const id = tile.getAttribute('data-id');
      if (id && (isSubjectHidden(id) || isSubjectLocked(id))) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (typeof window.toast === 'function') window.toast('Nội dung này đang bị khóa với cấp bậc của bạn.');
      }
    }, true);
    setInterval(() => { if (document.visibilityState === 'visible') applyPermissions(); }, 2500);
  }

  let pickNameOpen = false;
  function openPickUsernameModal(allowCancel = false) {
    if (pickNameOpen || !sb || !curUser || !curProfile) return;
    pickNameOpen = true;
    const dlg = buildDialog();
    const curName = (allowCancel && curProfile.display_name) ? curProfile.display_name : '';
    dlg.innerHTML = `
      <div class="au-h"><h2>${allowCancel ? 'Đổi Tên Đăng Nhập' : 'Chọn Tên Đăng Nhập'}</h2>${allowCancel ? '<button type="button" class="au-x" aria-label="Đóng">×</button>' : ''}</div>
      <form class="au-b" id="pnForm">
        <label class="au-f">Tên hiển thị (tối thiểu 3 ký tự, không khoảng trắng)
          <input id="pnInput" required minlength="3" maxlength="32" autocomplete="username" placeholder="vd. minh01" value="${escapeHtml(curName)}">
        </label>
        <div class="au-msg" id="pnMsg"></div>
        <div class="au-acts" style="justify-content:flex-end">
          ${allowCancel ? '<button type="button" class="au-txt" id="pnCancel">Hủy</button>' : ''}
          <button type="submit" class="au-txt pri">Lưu Tên</button>
        </div>
      </form>`;
    const xBtn = dlg.querySelector('.au-x');
    if (xBtn) xBtn.onclick = () => { pickNameOpen = false; dlg.close(); };
    const cBtn = dlg.querySelector('#pnCancel');
    if (cBtn) cBtn.onclick = () => { pickNameOpen = false; dlg.close(); };
    dlg.querySelector('#pnForm').onsubmit = async ev => {
      ev.preventDefault();
      const raw = dlg.querySelector('#pnInput').value.trim();
      const m = dlg.querySelector('#pnMsg');
      if (raw.length < 3 || /\s/.test(raw)) {
        m.className = 'au-msg err';
        m.textContent = 'Tên đăng nhập tối thiểu 3 ký tự và không chứa khoảng trắng.';
        return;
      }
      m.className = 'au-msg'; m.textContent = 'Đang lưu...';
      const { error } = await sb.from('profiles').update({ display_name: raw }).eq('id', curUser.id);
      if (error) {
        m.className = 'au-msg err';
        m.textContent = /unique|duplicate|23505/i.test(error.message || '')
          ? 'Tên này đã có người dùng rồi, bạn chọn tên khác nhé.'
          : error.message;
        return;
      }
      curProfile.display_name = raw;
      try { rawSetItem.call(localStorage, 'hub.cloud.name_ok.' + curUser.id, '1'); } catch {}
      renderBtn();
      pickNameOpen = false;
      dlg.close();
      if (allowCancel) openAuthModal('login');
    };
    dlg.addEventListener('close', () => { pickNameOpen = false; }, { once: true });
    if (!dlg.open) dlg.showModal();
  }

  let banKickInFlight = false;
  async function handleBannedKick() {
    if (banKickInFlight) return;
    banKickInFlight = true;
    try {
      await performSignOut(false);
      openAuthModal('login');
      const dlg = document.getElementById('authDlg');
      const m = dlg && dlg.querySelector('#auMsg');
      if (m) { m.className = 'au-msg err'; m.textContent = 'Tài khoản của bạn đã bị khóa bởi quản trị viên.'; }
    } finally {
      setTimeout(() => { banKickInFlight = false; }, 1200);
    }
  }

  window.HubAuth = {
    configured,
    client: sb,
    getUser: () => curUser,
    getProfile: () => curProfile,
    getRoleMeta,
    getPermissions: () => hubPerms,
    can: canPerm,
    canFeature,
    getSubjectAccess,
    isSubjectHidden,
    isSubjectLocked,
    getVideoAccess,
    isVideoHidden,
    isVideoLocked,
    loadPermissions,
    savePermissions,
    rankBadgeHtml,
    avatarWithFrameHtml,
    avatarFrameSvg,
    resolveAvatarUrl,
    deterministicAvatarSrc,
    getAvatarFrames: () => AVATAR_FRAMES.slice(),
    openRoleShowcase,
    showRoleTransition,
    openAuthModal,
    openControlPanel,
    showNotification,
    pushState,
    pullState,
    pushSubjectState,
    pullSubjectState,
    exportJsonBackup,
    importJsonBackup,
    notifyDirty: () => checkDirtyAndPush(800),
    mergeSnapshots,
    signOut: async (opts = {}) => performSignOut(!!(opts && opts.clearLocal))
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
