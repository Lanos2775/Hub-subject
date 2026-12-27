/* XSTK · luồng học tự động khớp giọng đọc + mascot Claude + prompt nhấn phím kiểu game.
   Khóa: câu = "tuần.thứ_tự_trong_tuần" (khớp XSTK_EXPLANATIONS); dạng/bài mẫu/lý thuyết = "tuần.dạng".
   Quy trình mức 1–2 cho từng câu:
     1) prime  : Đọc đề + đáp án → đợi bấm bất kỳ phím nào.
     2) theory : Đọc lý thuyết từng khối (có nút Skip góc phải dưới / giữ Space 2s; gặp công thức dừng đợi Space).
     3) solve  : Đọc hướng dẫn giải từng bước (tô sáng đề bài khi phân tích đề; gặp công thức dừng đợi Space).
     4) answer : Đọc xong hết → bắt buộc chọn đúng/nhập đáp án mới sang tiếp.
     5) sim    : Câu tự làm (không đọc hướng dẫn; làm xong hiện & đọc hướng dẫn).
   Hết tuần: Bài mẫu PDF (hiện dần chuẩn trình bày bài thi). */
(() => {
'use strict';
const KEY = 'xstk.v2', HOLD_MS = 2000;
const P = window.XSTK_PORTAL, E = window.XSTK_EXPLANATIONS, G = window.XSTK_GUIDES;
const SIM = window.XSTK_SIMILAR || {}, SMP = window.XSTK_SAMPLES || {}, TH = window.XSTK_THEORY || {};
const AUD = window.XSTK_AUDIO || {};
const EXAM_MODES = [
  {
    id: 'gk2',
    title: 'Giữa kỳ 2',
    short: 'GK2',
    subtitle: '37 dạng · 154 câu + 37 mẫu',
    summary: 'Tuần 1–12 & 14 (sắp theo ưu tiên ôn 3 buổi).',
    scope: [
      'C1 · Trọng tâm: T9, T10, T11, T12 (bỏ 12.1)',
      'C2 · Xác suất: T5, T6, T7, T8, T14 (bỏ 14.1)',
      'C3 · Nền tảng: T1, T2, T3, T4 (giữ code Ch.3–4)',
      'Đã loại: Ch.13, Ch.15, ATE/ATT/ATC, KĐ tương quan & code ngoài Ch.3–4',
    ],
    color: '#e2b714',
    locked: false,
    chang: [
      { name: 'C1 · Trọng tâm', weeks: [9, 10, 11, 12] },
      { name: 'C2 · Xác suất', weeks: [5, 6, 7, 8, 14] },
      { name: 'C3 · Nền tảng', weeks: [1, 2, 3, 4] },
    ],
    allowGroup: g => g.week !== 13 && g.week !== 15 && !(g.week === 12 && g.topic === 1) && !(g.week === 14 && g.topic === 1),
    allowPart: (g, part) => part !== 'e' || g.week === 3 || g.week === 4,
  },
  {
    id: 'ck2',
    title: 'Cuối kỳ',
    short: 'CK',
    subtitle: '47 dạng · Tuần 1–15',
    summary: 'Đang khóa — chờ bộ môn chốt giới hạn & thể thức thi cuối kỳ.',
    scope: [
      'Đủ 47 dạng theo khung Portal (Tuần 1–15)',
      'Sẽ mở khóa ngay khi chốt bỏ chương, máy tính & code',
    ],
    color: '#8fa8d9',
    locked: true,
    chang: [
      { name: 'Chặng 1', weeks: [1, 2, 3, 4] },
      { name: 'Chặng 2', weeks: [5, 6, 7, 8] },
      { name: 'Chặng 3', weeks: [9, 10, 11, 12, 13] },
      { name: 'Chặng 4', weeks: [14, 15] },
    ],
    allowGroup: () => true,
    allowPart: () => true,
  },
];
const STAGE = { prime: 'Đọc đề', theory: 'Lý thuyết', solve: 'Hướng dẫn', answer: 'Chọn đáp án', sim: 'Tự làm', smp: 'Bài mẫu' };
const LEVELS = ['Chưa học gì', 'Đã học một số phần', 'Đã học hết, chỉ luyện đề'];

let S = { level: 0, exam: 'gk2', done: {}, ans: {}, at: null, soundOn: true };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
if (S.soundOn === undefined) S.soundOn = true;
/* Tạm ngắt giọng đọc và chế độ hướng dẫn học ở các tuần đã viết lại lý thuyết */
const MUTED_WEEKS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
const isWeekMuted = w => MUTED_WEEKS.has(Number(w));
const isPaused = () => !!S.paused || isWeekMuted(W);
const isSoundOn = () => !!S.soundOn && !isWeekMuted(W);
if (!S.ans || typeof S.ans !== 'object') S.ans = {};
const findExam = id => EXAM_MODES.find(m => m.id === id);
const curExam = () => {
  const m = findExam(S.exam);
  if (m && !m.locked) return m;
  const fb = EXAM_MODES.find(x => !x.locked) || EXAM_MODES[0];
  S.exam = fb.id;
  return fb;
};
curExam();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const ANS = S.ans, open = {}, vizIdx = {}, thSel = {}, hintOpen = {};
const HL_KEY = 'xstk.hl.v1';
let hlStore = {};
try { hlStore = JSON.parse(localStorage.getItem(HL_KEY) || '{}') || {}; } catch (e) { hlStore = {}; }
const saveHl = () => { try { localStorage.setItem(HL_KEY, JSON.stringify(hlStore)); } catch (e) {} };
const hasSelText = () => {
  const s = window.getSelection && window.getSelection();
  return !!(s && !s.isCollapsed && s.toString().trim());
};
const SC_KEY = 'xstk.scratch.notes';
let scratchOpen = false, scratchNotes = [];
try { scratchNotes = JSON.parse(localStorage.getItem(SC_KEY) || '[]'); if (!Array.isArray(scratchNotes)) scratchNotes = []; } catch (e) { scratchNotes = []; }
const saveScratch = () => { try { localStorage.setItem(SC_KEY, JSON.stringify(scratchNotes)); } catch (e) {} };
function buildScratchOverlay(stage) {
  const ov = el('div', 'fl-scratch');
  ov.hidden = !scratchOpen;
  const board = el('div', 'fl-scratch-board');
  const bar = el('div', 'fl-scratch-bar');
  const clrBtn = el('button', 'fl-sc-btn', 'Xóa');
  clrBtn.type = 'button';
  const clsBtn = el('button', 'fl-sc-btn fl-sc-x', '×');
  clsBtn.type = 'button'; clsBtn.title = 'Đóng nháp';

  const makeNoteEl = note => {
    const inp = document.createElement('textarea');
    inp.className = 'fl-sc-note';
    inp.rows = 1;
    inp.spellcheck = false;
    inp.value = note.text || '';
    inp.style.left = note.x + 'px';
    inp.style.top = note.y + 'px';
    const fit = () => {
      inp.style.width = 'auto';
      inp.style.height = 'auto';
      const lines = inp.value.split('\n');
      const maxLen = Math.max(1, ...lines.map(l => l.length));
      inp.style.width = Math.max(40, maxLen * 9 + 14) + 'px';
      inp.style.height = Math.max(24, lines.length * 24) + 'px';
    };
    inp.addEventListener('input', () => {
      note.text = inp.value;
      fit();
      saveScratch();
    });
    inp.addEventListener('keydown', ev => { ev.stopPropagation(); });
    inp.addEventListener('keyup', ev => { ev.stopPropagation(); });
    inp.addEventListener('mousedown', ev => { ev.stopPropagation(); });
    inp.addEventListener('blur', () => {
      if (!inp.value.trim()) {
        scratchNotes = scratchNotes.filter(n => n !== note);
        inp.remove();
        saveScratch();
      }
    });
    board.append(inp);
    fit();
    return inp;
  };

  scratchNotes.forEach(makeNoteEl);

  // Bấm vào bất kỳ tọa độ (x, y) nào trên bảng -> đặt ô gõ đúng vị trí đó (căn hàng 24px)
  board.addEventListener('mousedown', ev => {
    if (ev.target !== board) return;
    ev.preventDefault();
    const r = board.getBoundingClientRect();
    const x = Math.max(6, Math.min(Math.round(r.width - 48), Math.round(ev.clientX - r.left)));
    const rawY = Math.max(26, Math.round(ev.clientY - r.top));
    const y = Math.min(Math.max(26, Math.round(r.height - 28)), 26 + Math.round((rawY - 26) / 24) * 24);
    const note = { x, y, text: '' };
    scratchNotes.push(note);
    saveScratch();
    const inp = makeNoteEl(note);
    setTimeout(() => inp.focus(), 0);
  });

  clrBtn.onclick = () => {
    scratchNotes = [];
    saveScratch();
    board.replaceChildren();
  };
  clsBtn.onclick = () => {
    scratchOpen = false;
    ov.hidden = true;
    const btn = document.querySelector('.fl-mf .fl-sc-toggle');
    if (btn) btn.classList.remove('active');
  };

  bar.append(clrBtn, clsBtn);
  ov.append(board, bar);
  ov._focus = () => {};
  stage.append(ov);
  return ov;
}
let thOpen = false;
let timer = null, aud = null, pendingUnlock = null;
let holdStart = 0, holdRaf = null;
let clipPaused = false, lastJTime = 0;
let W = 1, I = 0, routes = {};
let waitingMode = null; /* null | 'any' | 'formula' | 'answer' | 'unlock' */
let mounted = { key: null, thKey: null, qid: null, solEl: null, qaEl: null, tagEl: null, thEl: null, eqEl: null, promptEl: null, skipEl: null };

const ALL_QS = {};
P.forEach(g => {
  const a = ALL_QS[g.week] = ALL_QS[g.week] || [];
  g.items.forEach((it, i) => a.push({ id: g.week + '.' + (a.length + 1), w: g.week, g, part: 'abcde'[i], it }));
});
const grp = k => P.find(g => g.week + '.' + g.topic === k);
const activeWeeks = () => curExam().chang.flatMap(c => c.weeks);
const weekQs = w => {
  const ex = curExam();
  return (ALL_QS[w] || []).filter(q => ex.allowGroup(q.g) && ex.allowPart(q.g, q.part));
};
const weekSampleKeys = w => {
  const ex = curExam();
  return Object.keys(SMP)
    .filter(k => k.split('.')[0] == w)
    .filter(k => { const g = grp(k); return g && ex.allowGroup(g); })
    .sort((a, b) => (+a.split('.')[1] || 0) - (+b.split('.')[1] || 0));
};
const sampleParts = k => {
  const sm = SMP[k], g = grp(k), ex = curExam();
  if (!sm) return [];
  return sm.parts.filter(pt => !g || ex.allowPart(g, pt.k));
};

const $ = s => document.querySelector(s);
const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
const fmt = v => typeof v === 'number' ? String(+v.toFixed(4)).replace('.', ',') : v;
const tex = s => {
  const d = el('div', 'fl-tex');
  try { d.innerHTML = window.temml.renderToString(s, { displayMode: true, throwOnError: false }); } catch (e) { d.textContent = s; }
  return d;
};
const hash = s => [...s].reduce((a, c) => Math.imul(a, 31) + c.charCodeAt(0) | 0, 7);
const order = (n, key) => {
  let s = hash(key); const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const num = s => {
  s = String(s || '').trim().replace(/\u2212/g, '-').replace(/,/g, '.');
  const m = s.match(/^([+-]?\d*\.?\d+)\s*\/\s*([+-]?\d*\.?\d+)$/);
  return m ? Number(m[1]) / Number(m[2]) : (s === '' ? NaN : Number(s));
};
const lineItem = l => Array.isArray(l) ? { p: l[0], tex: l[1] } : { p: l };
const refsStem = s => {
  const t = ((s.h || '') + ' ' + (s.p || '')).toLowerCase();
  return /đề bài|theo đề|từ đề|trong đề|đề cho|bảng|dữ kiện|liệt kê/.test(t);
};

/* ---------- thanh đo âm thanh tần số (chỉ báo khi đang nói) ---------- */
function createEq() {
  const b = el('div', 'fl-eq' + (isPaused() ? ' off' : ''));
  b.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 6; i++) b.append(el('i'));
  return b;
}
function setSpeaking(on) {
  if (mounted.eqEl) mounted.eqEl.classList.toggle('speaking', !!on && !isPaused());
}

/* ---------- thông báo nhấn phím kiểu phím cơ line-art 3D (SVG theo mẫu) ---------- */
function makeKeycap(label, withFill) {
  const wrap = el('span', 'keycap');
  const txt = String(label || '').toUpperCase();
  const len = txt.length;
  const Wk = Math.max(64, Math.min(200, len <= 2 ? 64 : 46 + len * 11));
  const Hk = 58;
  const topX = 8, topY = 5, topW = Wk - 16, topH = 34, topR = 7;
  const botX = 2, botY = 12, botW = Wk - 4, botH = 44, botR = 8;
  const clipId = 'kc_' + Math.random().toString(36).slice(2, 8);
  const fillSvg = withFill
    ? `<defs><clipPath id="${clipId}"><rect x="${topX}" y="${topY}" width="${topW}" height="${topH}" rx="${topR}"/></clipPath></defs>
       <rect class="kp-fill-rect" data-maxw="${topW}" x="${topX}" y="${topY}" width="0" height="${topH}" clip-path="url(#${clipId})"/>`
    : '';
  const fz = len >= 10 ? 13 : (len >= 6 ? 15 : 18);
  wrap.innerHTML = `<svg viewBox="0 0 ${Wk} ${Hk}" aria-hidden="true">
    <rect class="kc-base" x="${botX}" y="${botY}" width="${botW}" height="${botH}" rx="${botR}"/>
    <rect class="kc-top" x="${topX}" y="${topY}" width="${topW}" height="${topH}" rx="${topR}"/>
    ${fillSvg}
    <line class="kc-stroke" x1="${topX + 2}" y1="${topY + topH - 2}" x2="${botX + 2}" y2="${botY + botH - 2}"/>
    <line class="kc-stroke" x1="${topX + topW - 2}" y1="${topY + topH - 2}" x2="${botX + botW - 2}" y2="${botY + botH - 2}"/>
    <line class="kc-stroke" x1="${topX + 2}" y1="${topY + 4}" x2="${botX + 2}" y2="${botY + 5}"/>
    <line class="kc-stroke" x1="${topX + topW - 2}" y1="${topY + 4}" x2="${botX + botW - 2}" y2="${botY + 5}"/>
    <text class="kc-txt" x="${Wk / 2}" y="${topY + topH / 2}" style="font-size:${fz}px">${txt}</text>
  </svg>`;
  return wrap;
}
function setPrompt(cfg) {
  const elp = mounted.promptEl;
  if (!elp) return;
  if (!cfg) { elp.hidden = true; elp.replaceChildren(); return; }
  elp.replaceChildren();
  if (cfg.key) elp.append(makeKeycap(cfg.key, !cfg.altKey && /giữ/i.test(cfg.key)));
  if (cfg.label) elp.append(el('span', 'kp-label', cfg.label));
  if (cfg.altKey) {
    elp.append(el('span', 'kp-sep', '·'));
    elp.append(makeKeycap(cfg.altKey, /giữ/i.test(cfg.altKey)));
    if (cfg.altLabel) elp.append(el('span', 'kp-label', cfg.altLabel));
  }
  elp.onclick = cfg.onClick || null;
  elp.hidden = false;
}

/* ---------- tô màu vàng thuật ngữ chính (giới hạn ranh giới từ nghiêm ngặt, ưu tiên cụm đầy đủ) ---------- */
const KW_CS = ['PPV', 'SUTVA', 'ATE', 'ATT', 'ATC', 'CLT', 'IQR', 'RSE', 'RMSE', 'RSS', 'TSS', 'OLS', 'PMF', 'CDF', 'SE', 'ME', 'SD', 'RR', 'OR', 'R²'];
const KW_CI = [
  'trung bình của các trung bình nhóm', 'đường hồi quy bình phương tối thiểu', 'giá trị tiên đoán dương (PPV)',
  'hiệu ứng tỷ lệ nền (base rate)', 'tỷ lệ mắc nền (base rate)', 'định lý giới hạn trung tâm (CLT)', 'định lý giới hạn trung tâm',
  'khoảng tin cậy bootstrap phân vị', 'không can nhiễu giữa người', 'xác suất sai lầm loại II',
  'xác suất sai lầm loại I', 'tổng bình phương độ lệch', 'tổng bình phương phần dư',
  'hệ số tương quan Pearson', 'tỷ lệ dương tính giả', 'tỷ lệ phân loại sai', 'hiệu ứng tỷ lệ nền',
  'gán can thiệp ngẫu nhiên', 'bảng tần số hai chiều', 'sai số chuẩn bootstrap', 'sai số chuẩn phần dư',
  'quá khớp (overfitting)', 'chọn mẫu ngẫu nhiên', 'xác suất có điều kiện', 'hàm phân phối tích lũy',
  'trung bình có trọng số', 'nghiên cứu bệnh–chứng', 'tỷ lệ nền (base rate)', 'nghịch lý Simpson',
  'sai lệch chọn nhóm', 'tỷ lệ có điều kiện', 'xác suất hậu nghiệm', 'xác suất tiên nghiệm',
  'xác suất toàn phần', 'nghiên cứu thuần tập', 'bất đẳng thức Chebyshev', 'phân phối Student t',
  'phân phối nhị thức', 'phân phối siêu bội', 'phân phối Poisson', 'phân phối chuẩn', 'phân phối đều',
  'khung dữ liệu gọn', 'hiệu lực bên ngoài', 'hiệu lực khái quát', 'hiệu lực nội tại',
  'thí nghiệm phân khối', 'biểu đồ phân tán', 'ma trận nhầm lẫn', 'kết quả tiềm năng',
  'tác động trung bình', 'thiết kế bắt chéo', 'phương sai tổng thể', 'trung bình tổng thể',
  'sai số chuẩn gộp', 'số hạng tương tác', 'tần suất tự nhiên', 'đơn vị quan sát',
  'khoảng biến thiên', 'hồi quy tuyến tính', 'tỷ lệ bệnh nền', 'tỷ lệ dương giả',
  'tác động cá thể', 'hồi quy logistic', 'hàm khối xác suất', 'sai lầm loại II',
  'sai lầm loại I', 'khóa nhận diện', 'dữ liệu đo lặp', 'trung bình gộp', 'trung bình mẫu',
  'phương sai mẫu', 'độ lệch chuẩn', 'biến phân loại', 'mã nhận diện', 'hàng rào trên',
  'mẫu ngẫu nhiên', 'giả thuyết không', 'hệ số xác định', 'khoảng tin cậy', 'ngẫu nhiên hóa',
  'biến nhiễu ẩn', 'selection bias', 'công thức Bayes', 'định lý Bayes', 'bảng tần số',
  'biến chỉ báo', 'luật số lớn', 'sai số chuẩn', 'biên sai số', 'lực kiểm định',
  'mẫu tự nguyện', 'giá trị thiếu', 'mức tin cậy', 'tỷ lệ nền', 'tỷ lệ gộp', 'tỷ lệ mẫu',
  'hàm mật độ', 'không nhiễu', 'ignorability', 'overfitting', 'danh nghĩa', 'bậc tự do',
  'positivity', 'chồng lấn', 'tứ phân vị', 'đối thuyết', 'biến nhiễu', 'chuẩn hóa',
  'tổng thể', 'ngoại lai', 'xung khắc', 'nhị thức', 'siêu bội', 'quá khớp', 'tương quan',
  'base rate', 'trung vị', 'phần dư', 'trục tung', 'bootstrap', 'Precision', 'log-odds',
  'thứ bậc', 'rời rạc', 'liên tục', 'độc lập', 'biến số', 'ô thiếu', 'p-value', 'Poisson',
  'sigmoid', 'Chebyshev', 'Recall', 'Bayes', 'số 0', 'odds'
];
const _escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const KW_CS_RE = new RegExp(`(?<![\\p{L}\\p{N}_])(${KW_CS.map(_escRe).join('|')})(?![\\p{L}\\p{N}_])`, 'gu');
const KW_CI_RE = new RegExp(`(?<![\\p{L}\\p{N}_])(${KW_CI.map(_escRe).join('|')})(?![\\p{L}\\p{N}_])`, 'giu');

function appendKwText(parent, seg) {
  if (!seg) return;
  const spans = [];
  const collect = re => {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(seg)) !== null) {
      spans.push([m.index, m.index + m[0].length]);
    }
  };
  collect(KW_CI_RE);
  collect(KW_CS_RE);
  if (!spans.length) { parent.append(seg); return; }
  /* Ưu tiên khớp bắt đầu sớm hơn, nếu trùng điểm đầu ưu tiên cụm dài hơn */
  spans.sort((a, b) => a[0] - b[0] || (b[1] - b[0]) - (a[1] - a[0]));
  let last = 0;
  for (const [s, e] of spans) {
    if (s < last) continue;
    if (s > last) parent.append(seg.slice(last, s));
    parent.append(el('span', 'fl-kw', seg.slice(s, e)));
    last = e;
  }
  if (last < seg.length) parent.append(seg.slice(last));
}

/* ---------- render inline math ($...$), code (`...`), bold (**...**) an toàn ---------- */
const INLINE_RE = /(`[^`]+`|\$[^$]+\$|\*\*([^\n*]+?)\*\*)/g;
function fillInline(parent, text, highlightKw) {
  const str = String(text || '');
  let last = 0, m;
  const re = new RegExp(INLINE_RE.source, 'g');
  const appendPlain = seg => {
    if (!seg) return;
    if (!highlightKw) { parent.append(seg); return; }
    appendKwText(parent, seg);
  };
  while ((m = re.exec(str)) !== null) {
    if (m.index > last) appendPlain(str.slice(last, m.index));
    const tok = m[0];
    if (tok[0] === '`') {
      parent.append(el('code', 'fl-ic', tok.slice(1, -1)));
    } else if (tok[0] === '$') {
      const expr = tok.slice(1, -1);
      const sp = el('span', 'fl-im');
      try { sp.innerHTML = window.temml.renderToString(expr, { displayMode: false, throwOnError: false }); }
      catch (e) { sp.textContent = expr; }
      parent.append(sp);
    } else if (tok.startsWith('**')) {
      const st = el('strong');
      fillInline(st, m[2] != null ? m[2] : tok.slice(2, -2), false);
      parent.append(st);
    }
    last = m.index + tok.length;
  }
  if (last < str.length) appendPlain(str.slice(last));
  return parent;
}
function richInline(cls, text, highlightKw) {
  return fillInline(el('p', cls), text, highlightKw);
}

/* ---------- chức năng người dùng tự bôi đen để highlight (lưu localStorage) ---------- */
function hlUnits(root) {
  const units = [];
  const walk = node => {
    if (node.nodeType === 3) {
      const len = node.nodeValue ? node.nodeValue.length : 0;
      if (len > 0) units.push({ type: 'text', node, len });
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName;
    if (tag === 'SVG' || tag === 'MATH' || tag === 'SCRIPT' || tag === 'STYLE') return;
    if (node !== root && tag === 'BUTTON') return;
    if (node.classList.contains('fl-tex') || node.classList.contains('fl-hl-pop')) return;
    if (node.classList.contains('fl-im')) {
      const len = (node.textContent || '').length;
      if (len > 0) units.push({ type: 'elem', node, len });
      return;
    }
    for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
  };
  walk(root);
  return units;
}

function unwrapHighlights(root) {
  root.querySelectorAll('.fl-im.fl-uh').forEach(sp => {
    sp.classList.remove('fl-uh', 'fl-uh-y', 'fl-uh-g', 'fl-uh-b', 'fl-uh-r');
    sp.removeAttribute('data-hl-idx');
  });
  root.querySelectorAll('mark.fl-uh').forEach(mk => {
    const p = mk.parentNode;
    if (!p) return;
    while (mk.firstChild) p.insertBefore(mk.firstChild, mk);
    p.removeChild(mk);
  });
  root.normalize();
}

function mergeHlList(list) {
  const clean = (list || []).filter(r => r && r.e > r.s && r.c).sort((a, b) => a.s - b.s || a.e - b.e);
  const out = [];
  for (const r of clean) {
    const prev = out[out.length - 1];
    if (prev && prev.c === r.c && r.s <= prev.e) prev.e = Math.max(prev.e, r.e);
    else out.push({ s: r.s, e: r.e, c: r.c });
  }
  return out;
}

function applyHighlights(root) {
  if (!root || !root.dataset || !root.dataset.hlKey) return;
  const key = root.dataset.hlKey;
  unwrapHighlights(root);
  const list = hlStore[key];
  if (!list || !list.length) return;
  const units = hlUnits(root);
  let pos = 0;
  const mapped = units.map(u => { const item = { ...u, s: pos, e: pos + u.len }; pos += u.len; return item; });
  /* Xử lý từ cuối về đầu để splitText không làm lệch vị trí nút phía trước */
  for (let ui = mapped.length - 1; ui >= 0; ui--) {
    const u = mapped[ui];
    const hits = [];
    list.forEach((r, idx) => {
      const os = Math.max(u.s, r.s), oe = Math.min(u.e, r.e);
      if (oe > os) hits.push({ s: os - u.s, e: oe - u.s, c: r.c, idx });
    });
    if (!hits.length) continue;
    if (u.type === 'elem') {
      const h = hits[hits.length - 1];
      u.node.classList.add('fl-uh', 'fl-uh-' + h.c);
      u.node.dataset.hlIdx = String(h.idx);
    } else {
      let curNode = u.node;
      for (let hi = hits.length - 1; hi >= 0; hi--) {
        const h = hits[hi];
        if (h.e < curNode.nodeValue.length) curNode.splitText(h.e);
        const mid = h.s > 0 ? curNode.splitText(h.s) : curNode;
        const mk = document.createElement('mark');
        mk.className = 'fl-uh fl-uh-' + h.c;
        mk.dataset.hlIdx = String(h.idx);
        mid.parentNode.insertBefore(mk, mid);
        mk.appendChild(mid);
      }
    }
  }
}

function setHlKey(node, key) {
  if (!node || !key) return node;
  node.dataset.hlKey = key;
  applyHighlights(node);
  return node;
}

function getBlockOffsetsFromRange(block, range) {
  const units = hlUnits(block);
  let pos = 0, start = null, end = null;
  for (const u of units) {
    const ur = document.createRange();
    if (u.type === 'elem') ur.selectNode(u.node);
    else ur.selectNodeContents(u.node);
    /* W3C DOM: END_TO_START so sánh range.start vs ur.end (<0 là start < ur.end);
       START_TO_END so sánh range.end vs ur.start (>0 là end > ur.start). */
    const startBeforeUnitEnd = range.compareBoundaryPoints(Range.END_TO_START, ur) < 0;
    const endAfterUnitStart = range.compareBoundaryPoints(Range.START_TO_END, ur) > 0;
    if (startBeforeUnitEnd && endAfterUnitStart) {
      let ls = 0, le = u.len;
      if (u.type === 'text') {
        if (range.startContainer === u.node) ls = range.startOffset;
        else if (range.compareBoundaryPoints(Range.START_TO_START, ur) > 0) {
          const tmp = document.createRange();
          tmp.selectNodeContents(u.node);
          tmp.setEnd(range.startContainer, range.startOffset);
          ls = Math.min(u.len, tmp.toString().length);
        }
        if (range.endContainer === u.node) le = range.endOffset;
        else if (range.compareBoundaryPoints(Range.END_TO_END, ur) < 0) {
          const tmp = document.createRange();
          tmp.selectNodeContents(u.node);
          tmp.setEnd(range.endContainer, range.endOffset);
          le = Math.min(u.len, tmp.toString().length);
        }
      }
      if (le > ls) {
        if (start === null) start = pos + ls;
        end = pos + le;
      }
    }
    pos += u.len;
  }
  return (start !== null && end !== null && end > start) ? { s: start, e: end } : null;
}

function addHighlightRange(key, s, e, color) {
  const prev = hlStore[key] || [];
  const next = [];
  for (const r of prev) {
    if (r.e <= s || r.s >= e) { next.push(r); continue; }
    if (r.s < s) next.push({ s: r.s, e: s, c: r.c });
    if (r.e > e) next.push({ s: e, e: r.e, c: r.c });
  }
  next.push({ s, e, c: color });
  hlStore[key] = mergeHlList(next);
  saveHl();
}

function removeHighlightSpan(key, s, e) {
  const prev = hlStore[key] || [];
  const next = [];
  for (const r of prev) {
    if (r.e <= s || r.s >= e) { next.push(r); continue; }
    if (r.s < s) next.push({ s: r.s, e: s, c: r.c });
    if (r.e > e) next.push({ s: e, e: r.e, c: r.c });
  }
  if (next.length) hlStore[key] = mergeHlList(next);
  else delete hlStore[key];
  saveHl();
}

let hlPop = null, hlCtx = null; /* { mode: 'sel'|'mark', items: [{ block, key, s, e }], markIdx? } */
function hideHlPop() {
  if (hlPop) hlPop.hidden = true;
  hlCtx = null;
}
function countVisibleHighlights() {
  let n = 0;
  document.querySelectorAll('[data-hl-key]').forEach(b => {
    const arr = hlStore[b.dataset.hlKey];
    if (arr) n += arr.length;
  });
  return n;
}
function ensureHlPop() {
  if (hlPop) return hlPop;
  const pop = el('div', 'fl-hl-pop');
  pop.hidden = true;
  pop.setAttribute('role', 'toolbar');
  pop.setAttribute('aria-label', 'Tô sáng văn bản');
  pop.addEventListener('mousedown', ev => { ev.preventDefault(); ev.stopPropagation(); });
  pop.append(el('span', 'fl-hl-lbl', 'Highlight'));
  [
    ['y', 'Tô vàng'], ['g', 'Tô xanh lá'], ['b', 'Tô xanh dương'], ['r', 'Tô hồng']
  ].forEach(([c, title]) => {
    const btn = el('button', 'fl-hl-sw');
    btn.type = 'button';
    btn.dataset.c = c;
    btn.title = title;
    btn.setAttribute('aria-label', title);
    btn.onclick = () => {
      if (!hlCtx) return;
      hlCtx.items.forEach(it => {
        addHighlightRange(it.key, it.s, it.e, c);
        applyHighlights(it.block);
      });
      const sel = window.getSelection && window.getSelection();
      if (sel) sel.removeAllRanges();
      hideHlPop();
    };
    pop.append(btn);
  });
  const sep = el('span', 'fl-hl-sep');
  const rmBtn = el('button', 'fl-hl-act', 'Gỡ');
  rmBtn.type = 'button';
  rmBtn.onclick = () => {
    if (!hlCtx) return;
    hlCtx.items.forEach(it => {
      removeHighlightSpan(it.key, it.s, it.e);
      applyHighlights(it.block);
    });
    const sel = window.getSelection && window.getSelection();
    if (sel) sel.removeAllRanges();
    hideHlPop();
  };
  const clrBtn = el('button', 'fl-hl-act danger', 'Xóa hết');
  clrBtn.type = 'button';
  clrBtn.onclick = () => {
    document.querySelectorAll('[data-hl-key]').forEach(b => {
      if (hlStore[b.dataset.hlKey]) {
        delete hlStore[b.dataset.hlKey];
        applyHighlights(b);
      }
    });
    saveHl();
    hideHlPop();
  };
  pop.append(sep, rmBtn, clrBtn);
  pop._sep = sep; pop._rm = rmBtn; pop._clr = clrBtn;
  document.body.append(pop);
  hlPop = pop;
  return pop;
}

function showHlPop(rect, ctx, hasExisting) {
  const pop = ensureHlPop();
  hlCtx = ctx;
  const totalVis = countVisibleHighlights();
  pop._rm.hidden = !hasExisting;
  pop._clr.hidden = !(ctx.mode === 'mark' && totalVis > 1);
  pop._sep.hidden = pop._rm.hidden && pop._clr.hidden;
  pop.hidden = false;
  const pw = pop.offsetWidth || 210, ph = pop.offsetHeight || 34;
  const left = Math.max(8, Math.min(window.innerWidth - pw - 8, rect.left + rect.width / 2 - pw / 2));
  const top = rect.top - ph - 8 >= 8 ? rect.top - ph - 8 : Math.min(window.innerHeight - ph - 8, rect.bottom + 8);
  pop.style.left = Math.round(left) + 'px';
  pop.style.top = Math.round(top) + 'px';
}

function checkSelectionHighlight() {
  if (document.querySelector('.fl-help-ov, .fl-exam-ov')) { hideHlPop(); return; }
  const sel = window.getSelection && window.getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount || !sel.toString().trim()) {
    if (hlCtx && hlCtx.mode === 'sel') hideHlPop();
    return;
  }
  const range = sel.getRangeAt(0);
  const anc = range.commonAncestorContainer;
  const ancEl = anc.nodeType === 1 ? anc : anc.parentElement;
  if (!ancEl || ancEl.closest('.fl-hl-pop, .fl-scratch, input, textarea')) { hideHlPop(); return; }
  const blocks = [];
  const direct = ancEl.closest('[data-hl-key]');
  if (direct) blocks.push(direct);
  else {
    document.querySelectorAll('[data-hl-key]').forEach(b => {
      try { if (range.intersectsNode(b)) blocks.push(b); } catch (e) {}
    });
  }
  const items = [];
  let hasExisting = false;
  blocks.forEach(b => {
    const off = getBlockOffsetsFromRange(b, range);
    if (off) {
      const key = b.dataset.hlKey;
      items.push({ block: b, key, s: off.s, e: off.e });
      const arr = hlStore[key] || [];
      if (arr.some(r => r.e > off.s && r.s < off.e)) hasExisting = true;
    }
  });
  if (!items.length) { hideHlPop(); return; }
  const rect = range.getBoundingClientRect();
  if (!rect || (!rect.width && !rect.height)) { hideHlPop(); return; }
  showHlPop(rect, { mode: 'sel', items }, hasExisting);
}

document.addEventListener('mouseup', () => { setTimeout(checkSelectionHighlight, 10); });
document.addEventListener('keyup', ev => {
  if (ev.key === 'Escape') { hideHlPop(); return; }
  if (ev.shiftKey || ev.key.startsWith('Arrow')) setTimeout(checkSelectionHighlight, 10);
});
document.addEventListener('touchend', () => { setTimeout(checkSelectionHighlight, 60); });
document.addEventListener('mousedown', ev => {
  if (hlPop && !hlPop.hidden && !hlPop.contains(ev.target) && !ev.target.closest('.fl-uh')) hideHlPop();
});
document.addEventListener('click', ev => {
  const mk = ev.target && ev.target.closest && ev.target.closest('.fl-uh[data-hl-idx]');
  if (!mk || hasSelText()) return;
  const block = mk.closest('[data-hl-key]');
  if (!block) return;
  const key = block.dataset.hlKey;
  const idx = Number(mk.dataset.hlIdx);
  const arr = hlStore[key];
  if (!arr || !arr[idx]) return;
  ev.stopPropagation();
  ev.preventDefault();
  showHlPop(mk.getBoundingClientRect(), { mode: 'mark', items: [{ block, key, s: arr[idx].s, e: arr[idx].e }] }, true);
}, true);
document.addEventListener('scroll', () => { if (hlPop && !hlPop.hidden) hideHlPop(); }, true);

/* ---------- khối nội dung ---------- */
function blk(s, cls, highlightKw, hlKey) {
  const d = el('div', 'fl-blk' + (cls ? ' ' + cls : ''));
  if (s.h) d.append(fillInline(el('div', 'fl-h'), s.h, false));
  if (s.pairs) s.pairs.forEach(([c, p]) => d.append(el('div', 'fl-code', c), richInline('fl-p', p, false)));
  if (s.p) d.append(richInline('fl-p', s.p, highlightKw));
  if (s.pre) d.append(el('pre', 'fl-pre', s.pre));
  if (s.tex) d.append(tex(s.tex));
  if (s.opts) { const o = el('ul', 'fl-opts'); s.opts.forEach(x => o.append(fillInline(el('li'), x, false))); d.append(o); }
  if (hlKey) setHlKey(d, hlKey);
  return d;
}
function theoryItems(key) {
  const t = TH[key], g = grp(key);
  if (t && t.length) return t.map(lineItem);
  const out = [];
  if (g && g.formula) out.push({ p: g.legend || '', tex: g.formula });
  else if (g && g.legend) out.push({ p: g.legend });
  return out;
}
function solveItems(q) {
  const out = []; let g;
  try { g = G(q.g, q.part, Array.isArray(q.it[1]) ? q.it[1] : null); } catch (e) { g = null; }
  if (g && g.hint) out.push(g.hint.lines ? { h: 'Hướng dẫn · ' + g.hint.title, pairs: g.hint.lines } : { h: 'Hướng dẫn · ' + g.hint.title, p: g.hint.text });
  const x = E.get(q.id);
  if (x) {
    if (x.principle) out.push({ p: x.principle });
    x.steps.forEach((s, i) => out.push(Array.isArray(s) ? { h: 'Bước ' + (i + 1), p: s[0], tex: s[1] } : { h: 'Bước ' + (i + 1), p: s }));
  }
  out.push({ h: 'Đáp án', p: fmt(Array.isArray(q.it[1]) ? q.it[1][0] : q.it[1]) });
  return out;
}
function simHintItems(q, useOrig) {
  if (useOrig) return solveItems(q);
  const out = [];
  const s = SIM[q.id];
  if (s && s[2]) out.push({ h: 'Cách làm', p: s.slice(2).join(' ') });
  if (s) out.push({ h: 'Đáp án', p: fmt(Array.isArray(s[1]) ? s[1][0] : s[1]) });
  return out;
}

/* ---------- lộ trình ---------- */
const sampleStates = w => weekSampleKeys(w).flatMap(k => {
  const o = [{ key: k, pi: -1, n: 0 }];
  sampleParts(k).forEach((pt, pi) => { for (let n = 0; n <= pt.sol.length; n++) o.push({ key: k, pi, n }); });
  return o;
});
const uid = e => (e.q ? e.q.id : 'S' + e.key) + '|' + e.st + '|' + e.i;
const qid = e => e.q ? e.q.id : 'S' + e.key;
const build = w => {
  const r = [];
  weekQs(w).forEach(q => {
    if (S.level === 3) {
      r.push({ q, st: 'sim', i: 0, useOrig: true });
      return;
    }
    r.push({ q, st: 'prime', i: 0 });
    /* Chỉ tự đọc lý thuyết ở câu đầu tiên (ý a) của mỗi dạng bài; các câu sau dùng chung không đọc lặp */
    if (q.part === 'a') {
      const th = theoryItems(q.w + '.' + q.g.topic);
      th.forEach((_, i) => r.push({ q, st: 'theory', i }));
    }
    solveItems(q).forEach((_, i) => r.push({ q, st: 'solve', i }));
    r.push({ q, st: 'answer', i: 0 });
    if (SIM[q.id]) r.push({ q, st: 'sim', i: 0 });
  });
  sampleStates(w).forEach((s, i) => r.push(Object.assign({ w, st: 'smp', i }, s)));
  return r;
};
const R = w => routes[w] || (routes[w] = build(w));
const idxOf = (w, u) => Math.max(0, R(w).findIndex(e => uid(e) === u));
const remember = () => { S.at = { w: W, u: uid(R(W)[I]) }; save(); };
function activeAnsKey(e) {
  if (!e || !e.q) return null;
  if (e.st === 'sim') return e.useOrig ? e.q.id : e.q.id + 's';
  if (isPaused()) return e.q.id;
  if (e.st === 'answer') return e.q.id + '_ans';
  return null;
}
function clearWrongAnswersExcept(keepKey) {
  let changed = false;
  for (const k of Object.keys(ANS)) {
    if (k !== keepKey && ANS[k] && !ANS[k].ok) {
      delete ANS[k];
      changed = true;
    }
  }
  if (changed) save();
}

/* ---------- điều khiển tự chạy & âm thanh ---------- */
function stop() {
  clearTimeout(timer); timer = null;
  pendingUnlock = null;
  clipPaused = false;
  if (aud) { aud.onended = null; aud.onerror = null; aud.pause(); aud = null; }
  waitingMode = null;
  setSpeaking(false);
}
const slen = s => (s.h ? s.h.length : 0) + (s.p ? s.p.length : 0) + (s.pairs ? s.pairs.reduce((a, [c, p]) => a + c.length + p.length, 0) : 0);
const waitMs = s => Math.min(10000, 1500 + 42 * slen(s));

function runTimer(ms, after) {
  setSpeaking(true);
  timer = setTimeout(() => { setSpeaking(false); after(); }, ms);
}

function showUnlock(e) {
  setSpeaking(false);
  waitingMode = 'unlock';
  pendingUnlock = () => arm(e);
  setPrompt({ key: 'Space', label: 'Bắt đầu nghe', onClick: () => { const fn = pendingUnlock; pendingUnlock = null; if (fn) fn(); } });
}

function playAudio(src, fallbackMs, after, curEntry) {
  stop();
  if (isPaused()) return;
  if (!src || !isSoundOn()) { runTimer(fallbackMs, after); return; }
  const a = new Audio();
  a.preload = 'auto';
  a.src = src;
  aud = a;
  setSpeaking(true);
  a.onended = () => {
    if (aud !== a) return;
    setSpeaking(false);
    timer = setTimeout(after, 900);
  };
  a.onerror = () => { if (aud === a) runTimer(fallbackMs, after); };
  const startPlay = () => {
    if (aud !== a || isPaused()) return;
    a.play().catch(err => {
      if (aud !== a) return;
      if (err && err.name === 'NotAllowedError' && curEntry) showUnlock(curEntry);
      else runTimer(fallbackMs, after);
    });
  };
  /* Chờ nhẹ 220ms sau khi buffer sẵn sàng để không bị mất âm đầu của WAV/MP3 */
  timer = setTimeout(startPlay, 220);
}

function playVoiceOnly(src, curEntry, allowInNormalMode, afterPromptSrc) {
  if (!src || !isSoundOn()) return;
  if (isPaused() && !allowInNormalMode) return;
  clearTimeout(timer); timer = null;
  if (aud) { aud.onended = null; aud.onerror = null; aud.pause(); aud = null; }
  const a = new Audio();
  a.preload = 'auto';
  a.src = src;
  aud = a;
  setSpeaking(true);
  a.onended = () => {
    if (aud !== a) return;
    /* Chỉ phát câu nhắc bấm phím khi đang ở chế độ hướng dẫn học */
    if (!isPaused() && afterPromptSrc && isSoundOn()) {
      const p = new Audio();
      p.preload = 'auto';
      p.src = afterPromptSrc;
      aud = p;
      p.onended = () => { if (aud === p) setSpeaking(false); };
      p.onerror = () => { if (aud === p) setSpeaking(false); };
      p.play().catch(() => { if (aud === p) setSpeaking(false); });
      return;
    }
    setSpeaking(false);
  };
  a.onerror = () => { if (aud === a) setSpeaking(false); };
  timer = setTimeout(() => {
    if (aud !== a || (!allowInNormalMode && isPaused())) return;
    a.play().catch(err => {
      if (aud !== a) return;
      if (err && err.name === 'NotAllowedError' && curEntry) showUnlock(curEntry);
      else setSpeaking(false);
    });
  }, 160);
}

/* ---------- Skip lý thuyết (nút góc phải dưới / giữ Space 2s) ---------- */
function skipTheory() {
  const r = R(W), cur = r[I];
  if (!cur || cur.st !== 'theory') return;
  let k = I;
  while (k < r.length && r[k].q && r[k].q.id === cur.q.id && r[k].st === 'theory') k++;
  if (k < r.length) { I = k; remember(); render(); }
}

function arm(e) {
  stop();
  /* Khi tắt âm thanh (tắt chế độ hướng dẫn): không chạy tự động, không hiện thông báo phím cơ */
  if (isPaused()) {
    setPrompt(null);
    if (mounted.skipEl) mounted.skipEl.hidden = true;
    return;
  }
  if (mounted.skipEl) mounted.skipEl.hidden = e.st !== 'theory';

  if (e.st === 'prime') {
    setPrompt({ key: 'Phím bất kỳ', label: 'Tiếp tục', onClick: () => go(1) });
    waitingMode = 'any';
    playVoiceOnly(AUD[uid(e)], e, false, AUD['_prompt_any']);
    return;
  }

  if (e.st === 'theory') {
    const thKey = e.q.w + '.' + e.q.g.topic;
    const item = theoryItems(thKey)[e.i];
    const tSrc = AUD[thKey + '|theory|' + e.i] || AUD[uid(e)];
    if (item && item.tex) {
      waitingMode = 'formula';
      setPrompt({ key: 'Space', label: 'Đọc xong công thức', altKey: 'Giữ Space 2s', altLabel: 'Skip', onClick: () => go(1) });
      playVoiceOnly(tSrc, e, false, AUD['_prompt_space']);
      return;
    }
    setPrompt({ key: 'Giữ Space 2s', label: 'Skip lý thuyết', onClick: skipTheory });
    playAudio(tSrc, waitMs(item || { p: '' }), () => go(1), e);
    return;
  }

  if (e.st === 'solve') {
    const item = solveItems(e.q)[e.i];
    if (item && item.tex) {
      waitingMode = 'formula';
      setPrompt({ key: 'Space', label: 'Đọc xong công thức', onClick: () => go(1) });
      playVoiceOnly(AUD[uid(e)], e, false, AUD['_prompt_space']);
      return;
    }
    setPrompt(null);
    playAudio(AUD[uid(e)], waitMs(item || { p: '' }), () => go(1), e);
    return;
  }

  if (e.st === 'answer') {
    if (ANS[e.q.id + '_ans']) {
      waitingMode = 'any';
      setPrompt({ key: 'Phím bất kỳ', label: 'Tiếp tục', onClick: () => go(1) });
      return;
    }
    waitingMode = 'answer';
    setPrompt({ key: 'Chọn đáp án', label: 'Để tiếp tục' });
    return;
  }

  if (e.st === 'sim') {
    setPrompt(null);
    return;
  }

  if (e.st === 'smp') {
    setPrompt(null);
    if (S.level === 3) return;
    const sm = SMP[e.key], parts = sampleParts(e.key);
    const item = e.pi < 0 ? { p: sm.stem } : (e.n === 0 ? { p: parts[e.pi].q } : lineItem(parts[e.pi].sol[e.n - 1]));
    if (item.tex) {
      waitingMode = 'formula';
      setPrompt({ key: 'Space', label: 'Đọc xong công thức', onClick: () => go(1) });
      return;
    }
    playAudio(AUD[uid(e)], waitMs(item), () => go(1), e);
  }
}

function go(d) {
  const r = R(W), prev = r[I], n = I + d;
  if (d > 0 && !prev.q) {
    const nx = r[n];
    if (!nx || qid(nx) !== qid(prev)) { S.done[qid(prev)] = 'ok'; save(); }
  }
  const wks = activeWeeks(), wi = wks.indexOf(W);
  if (n < 0) { if (wi > 0) { W = wks[wi - 1]; I = R(W).length - 1; } else return; }
  else if (n >= r.length) { if (wi >= 0 && wi < wks.length - 1) { W = wks[wi + 1]; I = 0; } else { save(); stop(); setPrompt(null); return; } }
  else I = n;
  clearWrongAnswersExcept(activeAnsKey(R(W)[I]));
  remember();
  update(prev, d);
}
const jump = (w, u) => {
  W = w; I = idxOf(w, u);
  clearWrongAnswersExcept(activeAnsKey(R(W)[I]));
  document.body.classList.remove('side-open');
  remember(); render();
};

function allNavTargets() {
  const list = [];
  activeWeeks().forEach(w => {
    const qs = weekQs(w);
    const rw = R(w);
    qs.forEach(q => list.push({ w, id: q.id, u: q.id + (S.level === 3 ? '|sim|0' : '|prime|0') }));
    weekSampleKeys(w).forEach(k => {
      const target = rw.find(r => !r.q && r.key === k);
      if (target) list.push({ w, id: 's:' + k, u: uid(target) });
    });
  });
  return list;
}
function stepQuestion(dir, curId) {
  const list = allNavTargets();
  const idx = list.findIndex(x => x.id === curId);
  if (idx < 0) return;
  const target = list[idx + dir];
  if (target) jump(target.w, target.u);
}

function markDone(id, ok) {
  if (!id) return;
  if (S.done[id] === 'ok' && !ok) return; /* không cho ghi đè câu đã đúng thành sai */
  S.done[id] = ok ? 'ok' : 'bad';
  save();
  const btn = document.querySelector(`.fl-cells button[data-qid="${id}"]`);
  if (btn) {
    btn.classList.remove('done', 'wrong');
    btn.classList.add(ok ? 'done' : 'wrong');
  }
  const curWk = Number(String(id).split('.')[0]);
  const qs = weekQs(curWk);
  const hd = document.querySelector(`.fl-wkh[data-w="${curWk}"] small`);
  if (hd && qs.length) {
    hd.textContent = qs.filter(q => S.done[q.id]).length + '/' + qs.length;
  }
}

/* ---------- quiz ---------- */
function renderQuiz(b, opts) {
  const [stem, val] = opts.item, multi = Array.isArray(val);
  const stemHlKey = opts.hlPrefix ? opts.hlPrefix + ':stem' : null;
  const stemEl = fillInline(el('p', 'fl-stem' + (opts.highlightStem ? ' stem-hl' : '')), stem, false);
  if (stemHlKey) setHlKey(stemEl, stemHlKey);
  b.append(stemEl);
  const chat = el('p', 'fl-chat');
  const setChatAns = ansText => {
    chat.replaceChildren('Đáp án: ');
    fillInline(chat, ansText, false);
  };
  let input;

  if (opts.readOnly) {
    if (multi) {
      const grid = el('div', 'fl-choices');
      order(val.length, opts.key).forEach((oi, k) => {
        const x = el('button', 'fl-opt' + (opts.peekCorrect && oi === 0 ? ' peek' : ''));
        x.append((k + 1) + '. ');
        fillInline(x, val[oi], false);
        if (opts.hlPrefix) setHlKey(x, opts.hlPrefix + ':opt:' + oi);
        x.disabled = true; grid.append(x);
      });
      b.append(grid);
    } else if (opts.peekCorrect) {
      setChatAns(fmt(val));
      b.append(chat);
    }
    return stemEl;
  }

  if (multi) {
    const grid = el('div', 'fl-choices'), btns = [];
    order(val.length, opts.key).forEach((oi, k) => {
      const x = el('button', 'fl-opt');
      x.append((k + 1) + '. ');
      fillInline(x, val[oi], false);
      if (opts.hlPrefix) setHlKey(x, opts.hlPrefix + ':opt:' + oi);
      x.onclick = () => {
        if (hasSelText() || ANS[opts.key]) return;
        ANS[opts.key] = { pick: oi, ok: oi === 0 };
        save();
        paint();
        if (opts.markId) markDone(opts.markId, oi === 0);
        opts.onAnswer && opts.onAnswer(ANS[opts.key]);
      };
      btns.push([x, oi]); grid.append(x);
    });
    const paint = () => {
      const a = ANS[opts.key]; if (!a) return;
      btns.forEach(([x, oi]) => { x.disabled = true; if (oi === 0) x.classList.add('ok'); else if (oi === a.pick) x.classList.add('bad'); });
      chat.className = 'fl-chat ' + (a.ok ? 'ok' : 'bad');
      setChatAns(val[0]);
      if (opts.retryBtn) opts.retryBtn.disabled = !!a.ok;
    };
    b.append(grid);
    paint();
  } else {
    const row = el('div', 'fl-row'); input = el('input', 'fl-in'); input.inputMode = 'decimal'; input.autocomplete = 'off';
    const ok = el('button', 'fl-btn main', 'Kiểm tra');
    const check = () => {
      if (ANS[opts.key]) return;
      const x = num(input.value); if (!isFinite(x)) return;
      const isOk = Math.abs(x - val) <= Math.max(1e-6, Math.abs(val) * 0.005);
      ANS[opts.key] = { v: input.value, ok: isOk };
      save();
      paint();
      if (opts.markId) markDone(opts.markId, isOk);
      opts.onAnswer && opts.onAnswer(ANS[opts.key]);
    };
    ok.onclick = check; input.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
    const paint = () => {
      const a = ANS[opts.key]; if (!a) return;
      input.value = a.v; input.disabled = ok.disabled = true; input.classList.add(a.ok ? 'ok' : 'bad');
      chat.className = 'fl-chat ' + (a.ok ? 'ok' : 'bad');
      setChatAns(fmt(val));
      if (opts.retryBtn) opts.retryBtn.disabled = !!a.ok;
    };
    row.append(input, ok);
    b.append(row);
    paint();
    if (input && !input.disabled) setTimeout(() => input.focus(), 0);
  }
  if (opts.extraAction) {
    const foot = el('div', 'fl-qfoot');
    if (opts.footLeft) foot.append(opts.footLeft);
    if (opts.footCenter) foot.append(opts.footCenter);
    if (opts.footRight) foot.append(opts.footRight);
    b.append(chat, foot);
  } else {
    b.append(chat);
  }
  return stemEl;
}

function showStageSolveViz(thEl, qId) {
  if (!thEl || thEl.querySelector('.fl-viz-stage.is-mini-vid')) return;
  const cur = R(W)[I];
  if (cur && cur.q && cur.q.id === qId && TH_VIDEOS[cur.q.w + '.' + cur.q.g.topic]) return;
  const vz = window.XSTK_SOLVE_VIZ && window.XSTK_SOLVE_VIZ[qId];
  if (!vz) return;
  let stage = thEl.querySelector('.fl-viz-stage');
  if (!stage) {
    stage = el('div', 'fl-viz-stage');
    stage.append(el('div', 'fl-viz-wrap'));
    buildScratchOverlay(stage);
    thEl.prepend(stage);
  }
  const wrap = stage.querySelector('.fl-viz-wrap');
  if (!wrap) return;
  stage.querySelectorAll('.fl-viz-arrow, .fl-viz-dots').forEach(x => { x.hidden = true; });
  wrap.replaceChildren();
  const box = el('div', 'fl-sol-viz new');
  if (vz.title) box.append(el('div', 'fl-sv-h', vz.title));
  const body = el('div', 'fl-sv-body');
  body.innerHTML = vz.html;
  box.append(body);
  wrap.append(box);
  stage.dataset.solveViz = qId;
}

/* ---------- vẽ nội dung theo giai đoạn ---------- */
function revealSimGuide(q, useOrig, silent) {
  const solEl = mounted.solEl;
  if (!solEl) return;
  solEl.replaceChildren();
  const pref = (useOrig ? 'q:' : 'sim:') + q.id + ':sol:';
  simHintItems(q, useOrig).forEach((s, idx) => {
    const sb = blk(s, silent ? '' : 'new', false, pref + idx);
    if (useOrig) {
      sb.style.cursor = 'pointer';
      sb.onclick = () => { if (!hasSelText() && isSoundOn()) playVoiceOnly(AUD[q.id + '|solve|' + idx], null, true); };
    }
    solEl.append(sb);
  });
  if (!silent && !isPaused() && S.level !== 3) {
    setPrompt({ key: 'Phím bất kỳ', label: 'Tiếp tục', onClick: () => go(1) });
    waitingMode = 'any';
    playVoiceOnly(AUD[q.id + '|sim|hint'], R(W)[I]);
  }
  solEl.scrollTop = useOrig ? 0 : solEl.scrollHeight;
}

const TH_VIDEOS = {
  '1.1': { src: 'video/xstk-t1-1.html', dur: '2:15', title: '1.1 · Phép đo lặp' },
  '1.2': { src: 'video/xstk-t1-2.html', dur: '2:08', title: '1.2 · Kiểu biến' },
  '1.3': { src: 'video/xstk-t1-3.html', dur: '2:14', title: '1.3 · Khẳng định từ dữ liệu' },
  '2.1': { src: 'video/xstk-t2-1.html', dur: '2:10', title: '2.1 · Chọn mẫu số' },
  '2.2': { src: 'video/xstk-t2-2.html', dur: '2:07', title: '2.2 · So sánh độ phân tán' },
  '2.3': { src: 'video/xstk-t2-3.html', dur: '2:10', title: '2.3 · Ngoại lai' },
  '3.1': { src: 'video/xstk-t3-1.html', dur: '2:18', title: '3.1 · Trục biểu đồ' },
  '3.2': { src: 'video/xstk-t3-2.html', dur: '2:08', title: '3.2 · Biểu đồ nhiều biến' },
  '3.3': { src: 'video/xstk-t3-3.html', dur: '2:22', title: '3.3 · Tỉ lệ có điều kiện' },
  '4.1': { src: 'video/xstk-t4-1.html', dur: '3:57', title: '4.1 · Hồi quy Zagat' },
  '4.2': { src: 'video/xstk-t4-2.html', dur: '2:27', title: '4.2 · Biến chỉ báo' },
  '4.3': { src: 'video/xstk-t4-3.html', dur: '2:10', title: '4.3 · Tương quan và phi tuyến' },
  '5.1': { src: 'video/xstk-t5-1.html', dur: '1:58', title: '5.1 · Giao và hợp' },
  '5.2': { src: 'video/xstk-t5-2.html', dur: '2:04', title: '5.2 · Cây xác suất và rút mẫu' },
  '5.3': { src: 'video/xstk-t5-3.html', dur: '2:16', title: '5.3 · Xác suất toàn phần và Bayes' },
  '6.1': { src: 'video/xstk-t6-1.html', dur: '2:10', title: '6.1 · Hàm phân phối tích lũy' },
  '6.2': { src: 'video/xstk-t6-2.html', dur: '2:08', title: '6.2 · Nhị thức, Siêu bội, Poisson' },
  '6.3': { src: 'video/xstk-t6-3.html', dur: '1:59', title: '6.3 · Xác suất có điều kiện với Poisson' },
  '7.1': { src: 'video/xstk-t7-1.html', dur: '1:59', title: '7.1 · Mật độ, kỳ vọng và phương sai' },
  '7.2': { src: 'video/xstk-t7-2.html', dur: '1:59', title: '7.2 · Phân phối đều và chuẩn' },
  '7.3': { src: 'video/xstk-t7-3.html', dur: '2:07', title: '7.3 · Trung bình mẫu, Chebyshev, CLT' },
  '8.1': { src: 'video/xstk-t8-1.html', dur: '2:01', title: '8.1 · Ôn tập tần số và xác suất' },
  '8.2': { src: 'video/xstk-t8-2.html', dur: '2:02', title: '8.2 · Định lý Bayes và tỷ lệ nền' },
  '8.3': { src: 'video/xstk-t8-3.html', dur: '2:09', title: '8.3 · Lãi lỗ kỳ vọng và tổng nhiều máy' },
  '9.1': { src: 'video/xstk-t9-1.html', dur: '2:01', title: '9.1 · Khoảng tin cậy cho trung bình' },
  '9.2': { src: 'video/xstk-t9-2.html', dur: '2:05', title: '9.2 · Khoảng tin cậy cho tỷ lệ' },
  '9.3': { src: 'video/xstk-t9-3.html', dur: '1:58', title: '9.3 · Độ rộng và ý nghĩa mức tin cậy' },
  '10.1': { src: 'video/xstk-t10-1.html', dur: '2:03', title: '10.1 · Ý tưởng bootstrap' },
  '10.2': { src: 'video/xstk-t10-2.html', dur: '2:07', title: '10.2 · Sai số chuẩn và khoảng bootstrap' },
  '10.3': { src: 'video/xstk-t10-3.html', dur: '2:08', title: '10.3 · Kiểm định giả thuyết' },
  '11.1': { src: 'video/xstk-t11-1.html', dur: '2:02', title: '11.1 · Kiểm định t cho một trung bình' },
  '11.2': { src: 'video/xstk-t11-2.html', dur: '2:09', title: '11.2 · Kiểm định z cho một tỷ lệ' },
  '11.3': { src: 'video/xstk-t11-3.html', dur: '2:00', title: '11.3 · Sai lầm loại I, loại II và lực kiểm định' },
  '12.1': { src: 'video/xstk-t12-1.html', dur: '2:01', title: '12.1 · Kết quả tiềm năng: ATE, ATT, ATC' },
  '12.2': { src: 'video/xstk-t12-2.html', dur: '2:08', title: '12.2 · Ba giả định nhân quả' },
  '12.3': { src: 'video/xstk-t12-3.html', dur: '2:06', title: '12.3 · Ngẫu nhiên hóa và thiết kế bắt chéo' },
  '14.1': { src: 'video/xstk-t14-1.html', dur: '1:56', title: '14.1 · Kiểm định t cho hệ số tương quan' },
  '14.2': { src: 'video/xstk-t14-2.html', dur: '2:04', title: '14.2 · Hệ số xác định R²' },
  '14.3': { src: 'video/xstk-t14-3.html', dur: '2:07', title: '14.3 · Sai số chuẩn phần dư RSE' }
};
let xvpOv = null, xvpBox = null, xvpFrame = null;
const _xvpFsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;
function _syncXvpFs() {
  const on = (xvpBox && _xvpFsEl() === xvpBox) || (xvpOv && xvpOv.classList.contains('xvp-max'));
  try {
    if (on && screen.orientation && screen.orientation.lock) Promise.resolve(screen.orientation.lock('landscape')).catch(() => {});
    else if (!on && screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
  } catch (_) {}
  try { xvpFrame && xvpFrame.contentWindow && xvpFrame.contentWindow.postMessage({ type: 'vp-fs-state', fs: !!on }, '*'); } catch (_) {}
}
function _exitXvpFs() {
  if (xvpBox && _xvpFsEl() === xvpBox) {
    const ex = document.exitFullscreen || document.webkitExitFullscreen;
    if (ex) { try { Promise.resolve(ex.call(document)).catch(() => {}); } catch (_) {} }
  }
  if (xvpOv) xvpOv.classList.remove('xvp-max');
  _syncXvpFs();
}
function _toggleXvpFs() {
  if (!xvpOv || !xvpBox) return;
  const active = _xvpFsEl() === xvpBox || xvpOv.classList.contains('xvp-max');
  if (active) { _exitXvpFs(); return; }
  const isCoarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  if (isCoarse && window.innerHeight > window.innerWidth) {
    xvpOv.classList.add('xvp-max');
    _syncXvpFs();
    return;
  }
  const req = xvpBox.requestFullscreen || xvpBox.webkitRequestFullscreen;
  if (req) {
    try {
      const r = req.call(xvpBox);
      if (r && typeof r.then === 'function') r.then(_syncXvpFs, () => { xvpOv.classList.add('xvp-max'); _syncXvpFs(); });
      else _syncXvpFs();
    } catch (_) { xvpOv.classList.add('xvp-max'); _syncXvpFs(); }
  } else {
    xvpOv.classList.add('xvp-max');
    _syncXvpFs();
  }
}
function closeThVideo() {
  if (!xvpOv) return;
  _exitXvpFs();
  if (xvpFrame) xvpFrame.src = 'about:blank';
  xvpOv.hidden = true;
}
function openThVideo(thKey) {
  const v = TH_VIDEOS[thKey];
  if (!v) return;
  if (!xvpOv) {
    xvpOv = el('div');
    xvpOv.id = 'xstk-vp';
    xvpOv.setAttribute('role', 'dialog');
    xvpOv.setAttribute('aria-modal', 'true');
    xvpOv.innerHTML = `<div class="xvp-box"><iframe allow="autoplay; fullscreen" allowfullscreen></iframe><button type="button" class="xvp-x" aria-label="Đóng video" title="Đóng video (Esc)">×</button></div>`;
    document.body.append(xvpOv);
    xvpBox = xvpOv.querySelector('.xvp-box');
    xvpFrame = xvpOv.querySelector('iframe');
    xvpOv.querySelector('.xvp-x').onclick = closeThVideo;
    document.addEventListener('fullscreenchange', _syncXvpFs);
    document.addEventListener('webkitfullscreenchange', _syncXvpFs);
    window.addEventListener('message', e => {
      if (e.data && e.data.type === 'vp-toggle-fs' && xvpFrame && e.source === xvpFrame.contentWindow) _toggleXvpFs();
    });
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && xvpOv && !xvpOv.hidden) {
        if (_xvpFsEl() === xvpBox || xvpOv.classList.contains('xvp-max')) _exitXvpFs();
        else closeThVideo();
      }
    });
  }
  const url = (v.t0 !== undefined && v.t1 !== undefined) ? `${v.src}?t0=${v.t0}&t1=${v.t1}&clip=1` : v.src;
  xvpFrame.src = url;
  xvpOv.hidden = false;
  _syncXvpFs();
}

window.addEventListener('message', e => {
  if (e.data && e.data.type === 'vp-open-full' && e.data.th) {
    document.querySelectorAll('.fl-mini-vid').forEach(fr => {
      try { fr.contentWindow && fr.contentWindow.postMessage({ type: 'vp-pause' }, '*'); } catch (_) {}
    });
    openThVideo(e.data.th);
  }
});

function getVizSlides(thKey) {
  const entry = window.XSTK_THEORY_VIZ && window.XSTK_THEORY_VIZ[thKey];
  if (!entry) return [];
  const arr = Array.isArray(entry) ? entry : [entry];
  return arr.map(s => typeof s === 'function' ? { steps: null, render: s } : s);
}

function paintTheoryPanel(thEl, thKey, activeIdx, isWaitFormula, curQ, isSim) {
  const prevList = thEl.querySelector('.fl-th-list');
  const prevScroll = (prevList && thEl.dataset.thKey === thKey) ? prevList.scrollTop : 0;
  thEl.dataset.thKey = thKey;

  const slides = getVizSlides(thKey);
  const effIdx = activeIdx >= 0 ? activeIdx : (thSel[thKey] !== undefined ? thSel[thKey] : -1);
  if (slides.length) {
    if (vizIdx[thKey] === undefined || vizIdx[thKey] >= slides.length) vizIdx[thKey] = 0;
    /* Tự động nhảy tới slide SVG chứa minh họa của ý đang chọn nếu slide đó chưa hiện */
    if (effIdx >= 0) {
      const curSlide = slides[vizIdx[thKey]];
      const curHas = curSlide.steps && curSlide.steps.includes(effIdx);
      if (!curHas) {
        const target = slides.findIndex(s => s.steps && s.steps.includes(effIdx));
        if (target >= 0) vizIdx[thKey] = target;
      }
    }
  }

  thEl.replaceChildren();

  /* Góc ghim cố định: nếu mục lý thuyết đã có video riêng -> bỏ SVG lý thuyết, thay bằng video nhỏ! */
  const thVid = TH_VIDEOS[thKey];
  if (thVid) {
    const stage = el('div', 'fl-viz-stage is-mini-vid');
    const fr = el('iframe', 'fl-mini-vid');
    fr.src = `${thVid.src}?mini=1&th=${encodeURIComponent(thKey)}`;
    fr.setAttribute('allow', 'autoplay; fullscreen');
    fr.setAttribute('allowfullscreen', '');
    fr.title = thVid.title || thKey;
    stage.append(fr);
    buildScratchOverlay(stage);
    thEl.append(stage);
  } else if (slides.length) {
    const stage = el('div', 'fl-viz-stage');
    const wrap = el('div', 'fl-viz-wrap');
    const prev = el('button', 'fl-viz-arrow', '‹'); prev.type = 'button'; prev.setAttribute('aria-label', 'Hình trước');
    const next = el('button', 'fl-viz-arrow', '›'); next.type = 'button'; next.setAttribute('aria-label', 'Hình sau');
    prev.hidden = next.hidden = slides.length < 2;

    const dots = slides.length > 1 ? el('div', 'fl-viz-dots') : null;
    const drawSlide = () => {
      const si = vizIdx[thKey] || 0;
      wrap.innerHTML = slides[si].render(effIdx);
      wrap.querySelectorAll('[data-viz-math]').forEach(node => {
        const span = el('span');
        fillInline(span, node.getAttribute('data-viz-math'), false);
        node.replaceChildren(span);
      });
      if (dots) {
        dots.replaceChildren();
        slides.forEach((_, k) => dots.append(el('i', k === si ? 'on' : '')));
      }
    };
    prev.onclick = () => { vizIdx[thKey] = (vizIdx[thKey] - 1 + slides.length) % slides.length; drawSlide(); };
    next.onclick = () => { vizIdx[thKey] = (vizIdx[thKey] + 1) % slides.length; drawSlide(); };
    stage.append(prev, wrap, next);
    if (dots) stage.append(dots);
    drawSlide();
    buildScratchOverlay(stage);
    thEl.append(stage);
  }

  /* Danh sách ý lý thuyết cuộn riêng, bấm vào ý nào tô sáng tương ứng trên SVG */
  const list = el('div', 'fl-th-list');
  const g = grp(thKey);
  const thHead = el('div', 'fl-th-head');
  thHead.append(el('div', 'fl-h', g ? `Lý thuyết · ${thKey} ${g.title}` : 'Lý thuyết'));
  const tv = TH_VIDEOS[thKey];
  if (tv) {
    const vb = el('button', 'fl-th-vidbtn', `Video ${tv.dur}`);
    vb.type = 'button';
    vb.title = `Mở đoạn video ${tv.title}`;
    vb.onclick = e => { e.stopPropagation(); openThVideo(thKey); };
    thHead.append(vb);
  }
  list.append(thHead);

  theoryItems(thKey).forEach((item, idx) => {
    const isAct = idx === effIdx;
    const cls = 'fl-th-item' + (isAct ? (isWaitFormula && idx === activeIdx ? ' formula-wait new' : ' active') : '');
    const b = blk(item, cls, true, 'th:' + thKey + ':item:' + idx);
    b.onclick = () => {
      if (hasSelText()) return;
      const cur = R(W)[I];
      /* Khi đang bật chế độ hướng dẫn:
         - Nếu đang ở bước đọc lý thuyết của cùng dạng bài -> nhảy đúng tới bước đó để tiếp tục tự chạy mượt.
         - Nếu đang ở bước khác (solve/answer/sim) -> chỉ tô sáng SVG tham khảo, KHÔNG ngắt giọng/timer đang chạy! */
      if (!isPaused()) {
        if (cur && cur.st === 'theory' && cur.q && (cur.q.w + '.' + cur.q.g.topic) === thKey) {
          const target = R(W).find(r => r.q && r.q.id === cur.q.id && r.st === 'theory' && r.i === idx);
          if (target) { jump(W, uid(target)); return; }
        }
        const opening = thSel[thKey] !== idx;
        thSel[thKey] = opening ? idx : -1;
        paintTheoryPanel(thEl, thKey, -1, false, curQ, isSim);
        return;
      }
      const opening = thSel[thKey] !== idx;
      thSel[thKey] = opening ? idx : -1;
      paintTheoryPanel(thEl, thKey, -1, false, curQ, isSim);
      /* Khi tắt chế độ tự học mà vẫn bật âm thanh -> bấm dòng nào đọc thuần dòng đó */
      if (opening && isSoundOn()) {
        const tSrc = AUD[thKey + '|theory|' + idx];
        if (tSrc) playVoiceOnly(tSrc, null, true);
      }
    };
    list.append(b);
  });
  thEl.append(list);

  /* Giữ nguyên vị trí cuộn khi người dùng bấm chọn ý */
  list.scrollTop = prevScroll;

  const active = list.querySelector('.active, .formula-wait');
  if (active && activeIdx >= 0) active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function fillStep(e, isAppend) {
  const { solEl, qaEl, tagEl, thEl } = mounted;
  if (e.q) {
    const stageLabel = e.useOrig ? 'Luyện đề' : (isPaused() && e.st !== 'sim' ? 'Luyện tập' : STAGE[e.st]);
    tagEl.textContent = `${curExam().short} · ${e.q.w}.${e.q.g.topic}${e.q.part} · ${stageLabel}`;
    const thKey = e.q.w + '.' + e.q.g.topic;

    if (e.st === 'prime' || e.st === 'theory' || e.st === 'solve' || e.st === 'answer') {
      if (isPaused()) {
        /* Tắt chế độ hướng dẫn: (trái) Câu trước · Câu tương tự | (giữa) Giải thích | (phải) Làm lại · Câu sau */
        qaEl.replaceChildren();
        solEl.replaceChildren();
        const prevBtn = el('button', 'fl-textbtn', 'Câu trước');
        prevBtn.type = 'button';
        prevBtn.onclick = () => stepQuestion(-1, e.q.id);
        const nextBtn = el('button', 'fl-textbtn', 'Câu sau');
        nextBtn.type = 'button';
        nextBtn.onclick = () => stepQuestion(1, e.q.id);
        const navList = allNavTargets();
        const curPos = navList.findIndex(x => x.id === e.q.id);
        prevBtn.disabled = curPos <= 0;
        nextBtn.disabled = curPos < 0 || curPos >= navList.length - 1;

        const footLeft = el('div', 'fl-fg');
        footLeft.append(prevBtn);
        if (SIM[e.q.id]) {
          const simBtn = el('button', 'fl-textbtn', 'Câu tương tự');
          simBtn.type = 'button';
          simBtn.onclick = () => jump(e.q.w, e.q.id + '|sim|0');
          footLeft.append(simBtn);
        }

        let expOpen = false;
        const expBtn = el('button', 'fl-textbtn', 'Giải thích');
        expBtn.type = 'button';
        const showExp = playFirst => {
          expOpen = true;
          expBtn.textContent = 'Ẩn giải thích';
          solEl.replaceChildren();
          solveItems(e.q).forEach((s, idx) => {
            const sb = blk(s, 'new', false, 'q:' + e.q.id + ':sol:' + idx);
            sb.style.cursor = 'pointer';
            sb.onclick = () => {
              if (!hasSelText() && isSoundOn()) playVoiceOnly(AUD[e.q.id + '|solve|' + idx], null, true);
            };
            solEl.append(sb);
          });
          if (thEl) showStageSolveViz(thEl, e.q.id);
          if (playFirst && isSoundOn()) playVoiceOnly(AUD[e.q.id + '|solve|0'], null, true);
          solEl.scrollTop = 0;
        };
        expBtn.onclick = () => {
          if (expOpen) {
            expOpen = false;
            expBtn.textContent = 'Giải thích';
            solEl.replaceChildren();
            if (thEl) paintTheoryPanel(thEl, thKey, -1, false, e.q, false);
          } else {
            showExp(true);
          }
        };

        const retryBtn = el('button', 'fl-textbtn', 'Làm lại');
        retryBtn.type = 'button';
        retryBtn.disabled = !!(ANS[e.q.id] && ANS[e.q.id].ok);
        retryBtn.onclick = () => {
          if (ANS[e.q.id] && ANS[e.q.id].ok) return;
          delete ANS[e.q.id];
          save();
          solEl.replaceChildren();
          fillStep(e, false);
        };
        const footRight = el('div', 'fl-fg fl-fg-r');
        footRight.append(retryBtn, nextBtn);

        renderQuiz(qaEl, {
          item: e.q.it, key: e.q.id, hlPrefix: 'q:' + e.q.id, markId: e.q.id, readOnly: false,
          extraAction: true, footLeft, footCenter: expBtn, footRight, retryBtn,
          onAnswer: ans => {
            if (!ans.ok && !expOpen) showExp(false);
          }
        });
        if (thEl) paintTheoryPanel(thEl, thKey, -1, false, e.q, false);
        if (ANS[e.q.id] && !ANS[e.q.id].ok) showExp(false);
        solEl.scrollTop = 0;
        return;
      }
    }

    if (e.st === 'prime') {
      qaEl.replaceChildren();
      renderQuiz(qaEl, { item: e.q.it, key: e.q.id + '_p', hlPrefix: 'q:' + e.q.id, readOnly: true, peekCorrect: false });
      solEl.replaceChildren();
      if (thEl) paintTheoryPanel(thEl, thKey, -1, false, e.q, false);
    } else if (e.st === 'theory') {
      if (!isAppend) {
        qaEl.replaceChildren();
        renderQuiz(qaEl, { item: e.q.it, key: e.q.id + '_p', hlPrefix: 'q:' + e.q.id, readOnly: true, peekCorrect: false });
        solEl.replaceChildren();
      }
      if (thEl) {
        const cur = theoryItems(thKey)[e.i];
        paintTheoryPanel(thEl, thKey, e.i, !!(cur && cur.tex), e.q, false);
      }
    } else if (e.st === 'solve') {
      const steps = solveItems(e.q);
      const curStep = steps[e.i];
      const hlStem = curStep ? refsStem(curStep) : false;
      if (!isAppend) {
        qaEl.replaceChildren();
        mounted.stemEl = renderQuiz(qaEl, { item: e.q.it, key: e.q.id + '_p', hlPrefix: 'q:' + e.q.id, readOnly: true, peekCorrect: false, highlightStem: hlStem });
        solEl.replaceChildren();
        steps.slice(0, e.i + 1).forEach((s, idx) => solEl.append(blk(s, idx === e.i ? (s.tex ? 'formula-wait new' : 'active new') : '', false, 'q:' + e.q.id + ':sol:' + idx)));
      } else {
        if (mounted.stemEl) mounted.stemEl.classList.toggle('stem-hl', hlStem);
        solEl.querySelectorAll('.active, .formula-wait').forEach(x => x.classList.remove('active', 'formula-wait'));
        solEl.append(blk(curStep, curStep.tex ? 'formula-wait new' : 'active new', false, 'q:' + e.q.id + ':sol:' + e.i));
      }
      if (thEl) {
        paintTheoryPanel(thEl, thKey, -1, false, e.q, false);
        if (e.i === steps.length - 1) showStageSolveViz(thEl, e.q.id);
      }
    } else if (e.st === 'answer') {
      const ansKey = e.q.id + '_ans';
      const hasSim = !!SIM[e.q.id];
      qaEl.replaceChildren();
      renderQuiz(qaEl, {
        item: e.q.it, key: ansKey, hlPrefix: 'q:' + e.q.id, markId: hasSim ? null : e.q.id, readOnly: false,
        onAnswer: ans => {
          playAudio(AUD[uid(e) + (ans.ok ? ':ok' : ':bad')], 1200, () => go(1), e);
        }
      });
      solEl.replaceChildren();
      solveItems(e.q).forEach((s, idx) => solEl.append(blk(s, '', false, 'q:' + e.q.id + ':sol:' + idx)));
      if (thEl) {
        paintTheoryPanel(thEl, thKey, -1, false, e.q, false);
        showStageSolveViz(thEl, e.q.id);
      }
      if (ANS[ansKey]) {
        setPrompt({ key: 'Phím bất kỳ', label: 'Tiếp tục', onClick: () => go(1) });
        waitingMode = 'any';
      }
    } else if (e.st === 'sim') {
      qaEl.replaceChildren();
      solEl.replaceChildren();
      const item = e.useOrig ? e.q.it : SIM[e.q.id];
      const ansKey = e.useOrig ? e.q.id : e.q.id + 's';
      let simExtra = false, simLeft = null, simCenter = null, simRight = null, simRetryBtn = null, expOpen = !!ANS[ansKey];
      if (isPaused() || e.useOrig) {
        const simPrev = el('button', 'fl-textbtn', 'Câu trước');
        simPrev.type = 'button';
        simPrev.onclick = () => stepQuestion(-1, e.q.id);
        const simNext = el('button', 'fl-textbtn', 'Câu sau');
        simNext.type = 'button';
        simNext.onclick = () => stepQuestion(1, e.q.id);
        const navList = allNavTargets();
        const curPos = navList.findIndex(x => x.id === e.q.id);
        simPrev.disabled = curPos <= 0;
        simNext.disabled = curPos < 0 || curPos >= navList.length - 1;
        simLeft = el('div', 'fl-fg');
        simLeft.append(simPrev);
        if (!e.useOrig) {
          const backBtn = el('button', 'fl-textbtn', '← Câu gốc');
          backBtn.type = 'button';
          backBtn.onclick = () => jump(e.q.w, e.q.id + '|prime|0');
          simLeft.append(backBtn);
        }
        if (e.useOrig) {
          const expBtn = el('button', 'fl-textbtn', expOpen ? 'Ẩn giải thích' : 'Giải thích');
          expBtn.type = 'button';
          expBtn.onclick = () => {
            expOpen = !expOpen;
            expBtn.textContent = expOpen ? 'Ẩn giải thích' : 'Giải thích';
            if (expOpen) revealSimGuide(e.q, true, true);
            else solEl.replaceChildren();
          };
          simCenter = expBtn;
        }
        simRetryBtn = el('button', 'fl-textbtn', 'Làm lại');
        simRetryBtn.type = 'button';
        simRetryBtn.disabled = !!(ANS[ansKey] && ANS[ansKey].ok);
        simRetryBtn.onclick = () => {
          if (ANS[ansKey] && ANS[ansKey].ok) return;
          delete ANS[ansKey];
          save();
          solEl.replaceChildren();
          fillStep(e, false);
        };
        simRight = el('div', 'fl-fg fl-fg-r');
        simRight.append(simRetryBtn, simNext);
        simExtra = true;
      }
      renderQuiz(qaEl, {
        item, key: ansKey, hlPrefix: (e.useOrig ? 'q:' : 'sim:') + e.q.id, markId: e.q.id, readOnly: false,
        extraAction: simExtra, footLeft: simLeft, footCenter: simCenter, footRight: simRight, retryBtn: simRetryBtn,
        onAnswer: () => {
          revealSimGuide(e.q, e.useOrig, false);
          if (simCenter) { simCenter.textContent = 'Ẩn giải thích'; }
          if (e.useOrig) expOpen = true;
        }
      });
      if (ANS[ansKey]) {
        revealSimGuide(e.q, e.useOrig, true);
        if (simCenter) simCenter.textContent = 'Ẩn giải thích';
      }
      if (thEl) paintTheoryPanel(thEl, thKey, -1, false, e.q, !e.useOrig);
    }
  } else {
    const sm = SMP[e.key], parts = sampleParts(e.key);
    tagEl.textContent = `${curExam().short} · Tuần ${W} · Bài mẫu ${e.key}`;
    if (!isAppend) {
      qaEl.replaceChildren(blk({ h: sm.title, p: sm.stem, pre: sm.pre }, '', false, 'smp:' + e.key + ':stem'));
      solEl.replaceChildren();
      if (isPaused() || S.level === 3) {
        /* Chế độ không hướng dẫn: hiện ĐỦ đề bài các ý trong phạm vi đề (chữ vàng, gộp "a. ..."); lời giải ẩn cho tới khi bấm nút Lời giải */
        parts.forEach((pt, pi) => {
          const card = el('div', 'fl-blk');
          const qp = fillInline(el('p', 'fl-smp-q'), pt.k + '. ' + pt.q, false);
          setHlKey(qp, 'smp:' + e.key + ':p' + pt.k + ':q');
          card.append(qp);
          if (pt.opts) {
            const o = el('ul', 'fl-opts');
            pt.opts.forEach(x => o.append(fillInline(el('li'), x, false)));
            card.append(o);
          }
          const solWrap = el('div', 'fl-smp-sol');
          solWrap.hidden = true;
          pt.sol.forEach((l, li) => solWrap.append(blk(lineItem(l), '', false, 'smp:' + e.key + ':p' + pt.k + ':sol:' + li)));
          const btn = el('button', 'fl-textbtn', 'Lời giải');
          btn.type = 'button';
          btn.onclick = () => {
            solWrap.hidden = !solWrap.hidden;
            btn.textContent = solWrap.hidden ? 'Lời giải' : 'Ẩn lời giải';
          };
          card.append(btn, solWrap);
          solEl.append(card);
        });
        const navList = allNavTargets();
        const curPos = navList.findIndex(x => x.id === 's:' + e.key);
        const navRow = el('div', 'fl-smp-nav');
        const prevBtn = el('button', 'fl-textbtn', 'Câu trước');
        prevBtn.type = 'button'; prevBtn.disabled = curPos <= 0;
        prevBtn.onclick = () => stepQuestion(-1, 's:' + e.key);
        const nextBtn = el('button', 'fl-textbtn', 'Câu sau');
        nextBtn.type = 'button'; nextBtn.disabled = curPos < 0 || curPos >= navList.length - 1;
        nextBtn.onclick = () => stepQuestion(1, 's:' + e.key);
        navRow.append(prevBtn, nextBtn);
        solEl.append(navRow);
      } else if (e.pi >= 0 && parts[e.pi]) {
        const pt = parts[e.pi];
        const pq = el('div', 'fl-blk new');
        const qp = fillInline(el('p', 'fl-smp-q'), pt.k + '. ' + pt.q, false);
        setHlKey(qp, 'smp:' + e.key + ':p' + pt.k + ':q');
        pq.append(qp);
        if (pt.opts) {
          const o = el('ul', 'fl-opts');
          pt.opts.forEach(x => o.append(fillInline(el('li'), x, false)));
          pq.append(o);
        }
        qaEl.append(pq);
        pt.sol.slice(0, e.n).forEach((l, idx) => solEl.append(blk(lineItem(l), idx === e.n - 1 ? 'active new' : '', false, 'smp:' + e.key + ':p' + pt.k + ':sol:' + idx)));
      }
      if (thEl) paintTheoryPanel(thEl, e.key, -1, false, null, false);
    } else if (parts[e.pi]) {
      const pt = parts[e.pi];
      solEl.querySelectorAll('.active, .formula-wait').forEach(x => x.classList.remove('active', 'formula-wait'));
      const it = lineItem(pt.sol[e.n - 1]);
      solEl.append(blk(it, it.tex ? 'formula-wait new' : 'active new', false, 'smp:' + e.key + ':p' + pt.k + ':sol:' + (e.n - 1)));
    }
  }
  solEl.scrollTop = (isPaused() || S.level === 3) && !e.q ? 0 : solEl.scrollHeight;
}

function update(prev, d) {
  const r = R(W), e = r[I];
  if (!mounted.solEl) return render();
  const sameTheory = d === 1 && prev && e.q && prev.q && e.q.id === prev.q.id && prev.st === 'theory' && e.st === 'theory';
  const sameSolve = d === 1 && prev && e.q && prev.q && e.q.id === prev.q.id && prev.st === 'solve' && e.st === 'solve' && e.i === prev.i + 1;
  const sameSmp = d === 1 && prev && !e.q && !prev.q && e.key === prev.key && e.pi === prev.pi && e.pi >= 0 && e.n === prev.n + 1;
  if (sameTheory || sameSolve || sameSmp) {
    fillStep(e, true);
    arm(e);
    return;
  }
  render();
}

/* ---------- màn hình chính ---------- */
function main(e) {
  const m = el('div', 'fl-main'), cols = el('div', 'fl-cols'), left = el('div', 'fl-left'),
    tag = el('div', 'fl-tag'), qa = el('div', 'fl-quiz'), sol = el('div', 'fl-sol');
  left.append(tag, qa, sol);
  let lastWheelAt = 0;
  left.addEventListener('wheel', ev => {
    if (!isPaused() || Math.abs(ev.deltaY) < 12) return;
    if (ev.target && ev.target.closest && ev.target.closest('.fl-sol')) return;
    const now = Date.now();
    if (now - lastWheelAt < 200) return;
    lastWheelAt = now;
    const cur = R(W)[I];
    const curId = cur && cur.q ? cur.q.id : (cur ? 's:' + cur.key : null);
    if (!curId) return;
    ev.preventDefault();
    stepQuestion(ev.deltaY > 0 ? 1 : -1, curId);
  }, { passive: false });
  cols.append(left);
  let rt = null;
  const allowToggleTh = S.level === 3;
  const showTh = S.level === 3 ? thOpen : true;
  rt = el('aside', 'fl-right');
  if (!showTh) { cols.classList.add('one'); rt.hidden = true; }
  cols.append(rt);

  const thBtn = el('button', 'fl-th-toggle', showTh ? '›' : '‹');
  thBtn.type = 'button';
  thBtn.hidden = !allowToggleTh;
  thBtn.setAttribute('aria-label', showTh ? 'Ẩn lý thuyết' : 'Mở lý thuyết');
  thBtn.onclick = () => {
    thOpen = !thOpen;
    rt.hidden = !thOpen;
    cols.classList.toggle('one', !thOpen);
    thBtn.textContent = thOpen ? '›' : '‹';
    thBtn.setAttribute('aria-label', thOpen ? 'Ẩn lý thuyết' : 'Mở lý thuyết');
    mounted.thEl = thOpen ? rt : null;
    if (thOpen) {
      const thKey = e.q ? e.q.w + '.' + e.q.g.topic : e.key;
      paintTheoryPanel(rt, thKey, -1, false, e.q || null, !!(e.q && e.st === 'sim' && !e.useOrig));
    }
  };

  const prompt = el('button', 'fl-keyprompt'); prompt.type = 'button'; prompt.hidden = true;
  const skip = el('button', 'fl-skip', 'Skip →'); skip.type = 'button'; skip.hidden = e.st !== 'theory';
  skip.onclick = skipTheory;
  const sb = el('button', 'fl-sidebtn', 'Câu');
  sb.onclick = ev => { ev.stopPropagation(); document.body.classList.toggle('side-open'); };
  m.addEventListener('click', ev => {
    if (document.body.classList.contains('side-open') && ev.target === m) {
      document.body.classList.remove('side-open');
    }
  });

  m.append(cols, thBtn, prompt, skip, sb);
  mounted = { key: uid(e), qid: qid(e), solEl: sol, qaEl: qa, tagEl: tag, thEl: showTh ? rt : null, eqEl: mounted.eqEl, promptEl: prompt, skipEl: skip, stemEl: null };
  fillStep(e, false);
  return m;
}

/* ---------- sơ đồ SVG hướng dẫn tổng quát ---------- */
function openHelpOverlay() {
  const old = document.querySelector('.fl-help-ov');
  if (old) { old.remove(); return; }
  const ov = el('div', 'fl-help-ov');
  const card = el('div', 'fl-help-card');
  const close = el('button', 'fl-help-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'Đóng hướng dẫn');
  const remove = () => { ov.remove(); document.removeEventListener('keydown', onEsc); };
  const onEsc = e => { if (e.key === 'Escape') remove(); };
  close.onclick = remove;
  ov.onclick = e => { if (e.target === ov) remove(); };
  card.onclick = e => e.stopPropagation();
  document.addEventListener('keydown', onEsc);

  const svg = document.createElement('div');
  svg.innerHTML = `<svg class="fl-help-svg" viewBox="0 0 1200 680" role="img" aria-label="Sơ đồ hướng dẫn giao diện XSTK">
    <rect x="0" y="0" width="1200" height="680" rx="10" fill="#2c2e31"/>

    <!-- Vạch chia tối giản thay cho các khung viền lồng nhau -->
    <line x1="258" y1="24" x2="258" y2="656" stroke="#46484c" stroke-width="1"/>
    <line x1="24" y1="438" x2="258" y2="438" stroke="#46484c" stroke-width="1"/>
    <line x1="790" y1="24" x2="790" y2="554" stroke="#46484c" stroke-width="1"/>
    <line x1="258" y1="258" x2="1176" y2="258" stroke="#46484c" stroke-width="1"/>
    <line x1="258" y1="554" x2="1176" y2="554" stroke="#46484c" stroke-width="1"/>

    <!-- 1. CỘT TRÁI: Danh sách câu -->
    <text x="140" y="58" fill="#8fa8d9" font-size="14" font-weight="700" text-anchor="middle">1. DANH SÁCH CÂU</text>
    <text x="140" y="84" fill="#d1d0c5" font-size="13" text-anchor="middle">${curExam().id === 'gk2' ? 'GK2: 37 dạng (3 Chặng)' : 'Tuần 1 – 15 (4 Chặng)'}</text>
    <rect x="64" y="106" width="26" height="26" rx="4" fill="#7fc29b"/>
    <rect x="96" y="106" width="26" height="26" rx="4" fill="#ca4754"/>
    <rect x="128" y="106" width="26" height="26" rx="4" fill="none" stroke="#e2b714" stroke-width="2"/>
    <rect x="160" y="106" width="26" height="26" rx="4" fill="none" stroke="#646669" stroke-width="1.5"/>
    <rect x="192" y="106" width="26" height="26" rx="4" fill="none" stroke="#646669" stroke-width="1.5"/>
    <text x="48" y="168" fill="#7fc29b" font-size="12.5">• Xanh: đúng cả Tự làm</text>
    <text x="48" y="194" fill="#ca4754" font-size="12.5">• Đỏ: sai</text>
    <text x="48" y="220" fill="#e2b714" font-size="12.5">• Viền vàng: câu hiện tại</text>
    <text x="48" y="258" fill="#d1d0c5" font-size="12.5">• M1–M3: Bài mẫu PDF</text>
    <text x="60" y="282" fill="#9c9b93" font-size="12">(bấm Lời giải từng ý)</text>

    <!-- 2. GÓC DƯỚI TRÁI: Thanh điều khiển cố định -->
    <text x="140" y="464" fill="#e2b714" font-size="13.5" font-weight="700" text-anchor="middle">2. ĐIỀU KHIỂN GHIM</text>
    <text x="36" y="488" fill="#d1d0c5" font-size="11.5">Hướng dẫn: mở sơ đồ này</text>
    <text x="36" y="508" fill="#e2b714" font-size="11.5">Loại đề: chọn GK2 / Cuối kỳ</text>
    <text x="36" y="528" fill="#d1d0c5" font-size="11.5">Đổi mức: chọn lại cấp độ</text>
    <text x="36" y="548" fill="#d1d0c5" font-size="11.5">Đặt lại: xóa tiến độ</text>
    <text x="36" y="568" fill="#8fa8d9" font-size="11.5">Nháp: mở bảng ghi chú</text>
    <text x="36" y="588" fill="#7fc29b" font-size="11.5">Âm thanh: bật / tắt giọng</text>
    <text x="36" y="608" fill="#e2b714" font-size="11.5">Tự học: bật / tắt hướng dẫn</text>
    <rect x="44" y="628" width="5" height="10" rx="2.5" fill="#e2b714"/>
    <rect x="54" y="622" width="5" height="16" rx="2.5" fill="#e2b714"/>
    <rect x="64" y="625" width="5" height="13" rx="2.5" fill="#e2b714"/>
    <rect x="74" y="620" width="5" height="18" rx="2.5" fill="#e2b714"/>
    <rect x="84" y="626" width="5" height="12" rx="2.5" fill="#e2b714"/>
    <text x="98" y="636" fill="#9c9b93" font-size="11">Sóng âm khi đang đọc</text>

    <!-- 3. VÙNG GIỮA TRÊN: Đề bài & lựa chọn -->
    <text x="288" y="58" fill="#e2b714" font-size="14" font-weight="700">3. ĐỀ BÀI &amp; CHỌN ĐÁP ÁN</text>
    <text x="288" y="92" fill="#d1d0c5" font-size="13">• Đề bài (bôi đen chữ bất kỳ để tự Highlight 4 màu, tự lưu)</text>
    <text x="288" y="124" fill="#d1d0c5" font-size="13">• Chọn phương án bằng phím 1–4 hoặc ô điền số + Enter</text>
    <text x="288" y="158" fill="#7fc29b" font-size="13">• Câu trước | Câu tương tự · Giải thích · Làm lại | Câu sau</text>
    <text x="288" y="190" fill="#e0707c" font-size="13">• Ở câu tương tự: có nút  ← Câu gốc  và  Làm lại</text>
    <text x="288" y="222" fill="#8fa8d9" font-size="12.5">• Bấm lại đoạn đã Highlight để đổi màu hoặc bấm Gỡ</text>

    <!-- 4. VÙNG GIỮA DƯỚI: Giải thích chi tiết -->
    <text x="288" y="302" fill="#7fc29b" font-size="14" font-weight="700">4. HƯỚNG DẪN GIẢI CHI TIẾT (TÍNH TAY)</text>
    <text x="288" y="340" fill="#d1d0c5" font-size="13.5">• Hiện từng bước rõ ràng, không làm tắt, đủ công thức</text>
    <text x="288" y="374" fill="#d1d0c5" font-size="13.5">• Chế độ Tự học: tự chạy khớp giọng đọc Hải Đăng</text>
    <text x="288" y="408" fill="#d1d0c5" font-size="13.5">• Tắt Tự học + bật Âm thanh: bấm từng bước để nghe</text>
    <text x="288" y="442" fill="#d1d0c5" font-size="13.5">• Ở câu Tự làm: trả lời đúng hay sai đều hiện lời giải</text>
    <text x="288" y="486" fill="#f2f1e9" font-size="13">• Viền trắng mảnh đánh dấu bước/ý đang được chọn</text>
    <text x="302" y="514" fill="#9c9b93" font-size="12">(giữ nguyên vị trí cuộn khi bấm chọn ý bên Lý thuyết)</text>

    <!-- 5. CỘT PHẢI TRÊN: Sân khấu SVG ghim cố định -->
    <text x="820" y="58" fill="#e8975a" font-size="14" font-weight="700">5. HÌNH SVG MINH HỌA (GHIM)</text>
    <text x="816" y="152" fill="#e8975a" font-size="28" font-weight="700">‹</text>
    <text x="1144" y="152" fill="#e8975a" font-size="28" font-weight="700">›</text>
    <text x="986" y="138" fill="#d1d0c5" font-size="13.5" text-anchor="middle">Minh họa trực quan theo dạng bài</text>
    <text x="986" y="168" fill="#9c9b93" font-size="12.5" text-anchor="middle">Tự sáng đúng chỗ &amp; tự lật slide ‹ ›</text>
    <text x="986" y="218" fill="#9c9b93" font-size="12" text-anchor="middle">Ghim cố định, không trôi khi cuộn</text>

    <!-- 6. CỘT PHẢI DƯỚI: Lý thuyết -->
    <text x="820" y="302" fill="#e0707c" font-size="14" font-weight="700">6. LÝ THUYẾT &amp; GỢI Ý</text>
    <text x="820" y="336" fill="#7fc29b" font-size="13">• Thẻ Áp dụng: công thức trọng tâm &amp;</text>
    <text x="832" y="360" fill="#7fc29b" font-size="13">nút Gợi ý cho câu đang làm (không lộ ĐA)</text>
    <text x="820" y="394" fill="#d1d0c5" font-size="13">• Bấm dòng bất kỳ để tô sáng SVG</text>
    <text x="832" y="418" fill="#d1d0c5" font-size="13">và nghe diễn giải thuần tiếng Việt</text>
    <text x="820" y="452" fill="#d1d0c5" font-size="13">• Bôi đen bất kỳ đoạn nào để Highlight</text>
    <text x="820" y="486" fill="#e2b714" font-size="13">• Mức Đã học hết: mũi tên dẹt mép</text>
    <text x="832" y="510" fill="#e2b714" font-size="13">phải để ẩn / mở cột Lý thuyết</text>

    <!-- 7. ĐÁY GIỮA: Phím cơ & phím tắt -->
    <text x="288" y="592" fill="#f2f1e9" font-size="14" font-weight="700">7. PHÍM TẮT &amp; THÔNG BÁO PHÍM CƠ (KHI BẬT TỰ HỌC)</text>
    <text x="288" y="620" fill="#d1d0c5" font-size="13">Space: xong công thức / mở tiếng   ·   Giữ Space 2s (hoặc Skip): bỏ qua lý thuyết</text>
    <text x="288" y="644" fill="#d1d0c5" font-size="13">j: đọc lại câu / lùi   ·   k: dừng / tiếp tục   ·   l: sang bước sau   ·   1–4: chọn đáp án</text>
  </svg>`;

  card.append(close, svg);
  ov.append(card);
  document.body.append(ov);
}

/* ---------- màn hình chọn Loại đề (Giữa kỳ 2 · mở / Cuối kỳ · khóa kiểu Lập trình nâng cao) ---------- */
function examArtSvg(id) {
  if (id === 'gk2') {
    /* Đường cong chuẩn + vùng bác bỏ kiểm định + cột tần số */
    return `<svg viewBox="0 0 240 180" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
      <path class="ol" d="M22 146 H224 M42 146 V122 H64 V146 M72 146 V98 H94 V146 M102 146 V68 H124 V146 M132 146 V86 H154 V146 M162 146 V118 H184 V146"/>
      <path class="fl" d="M168 146 C178 124 188 134 218 146 Z"/>
      <path class="ink" d="M22 146 H224 M30 144 C72 144 92 42 124 42 C156 42 176 144 218 144 M168 106 V146"/>
    </svg>`;
  }
  /* Cuối kỳ: phân tán + đường hồi quy + đường cong logistic S */
  return `<svg viewBox="0 0 240 180" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
    <path class="ol" d="M28 28 V148 H218 M28 118 H218 M28 88 H218 M28 58 H218"/>
    <path class="ink" d="M28 28 V148 H218 M38 138 C98 138 118 46 206 44 M46 134 L204 52"/>
    <circle class="dot" cx="62" cy="126" r="3.4"/><circle class="dot" cx="94" cy="108" r="3.4"/>
    <circle class="dot" cx="126" cy="92" r="3.4"/><circle class="dot" cx="158" cy="74" r="3.4"/>
    <circle class="dot" cx="188" cy="60" r="3.4"/>
  </svg>`;
}
function examLockOverlay() {
  return `<div class="ex-lock" aria-hidden="true">
    <svg class="ex-glitch" viewBox="0 0 320 200" preserveAspectRatio="none">
      <filter id="xstkTvStatic"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/></filter>
      <rect width="100%" height="100%" filter="url(#xstkTvStatic)" opacity="0.35"/>
    </svg>
    <div class="ex-lock-badge">
      <svg viewBox="0 0 36 36" fill="none">
        <path d="M11 16V11.5a7 7 0 0 1 14 0V16" stroke="var(--c)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="6" y="16" width="24" height="15" rx="3.5" fill="var(--c)" fill-opacity=".14" stroke="var(--c)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="18" cy="22.5" r="1.8" fill="var(--c)"/>
        <path d="M18 24.3v3.2" stroke="var(--c)" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </div>
  </div>`;
}
function ensureValidCursor() {
  const wks = activeWeeks();
  if (!wks.includes(W)) { W = wks[0]; I = 0; return; }
  const rw = R(W);
  if (I < 0 || I >= rw.length) I = 0;
}
function switchExam(id) {
  const target = findExam(id);
  if (!target || target.locked) return false;
  S.exam = target.id;
  routes = {};
  Object.keys(open).forEach(k => delete open[k]);
  clearWrongAnswersExcept(null);
  const wks = activeWeeks();
  if (!wks.includes(W)) { W = wks[0]; I = 0; }
  else {
    const rw = R(W);
    const prevU = S.at && S.at.u;
    const hit = prevU ? rw.findIndex(e => uid(e) === prevU) : -1;
    I = hit >= 0 ? hit : 0;
  }
  save();
  render();
  return true;
}
function openExamOverlay() {
  const old = document.querySelector('.fl-exam-ov');
  if (old) { old.remove(); return; }
  hideHlPop();
  document.body.classList.remove('side-open');
  const ov = el('div', 'fl-exam-ov');
  const box = el('div', 'fl-exam-box');
  const head = el('div', 'fl-exam-head');
  const titleWrap = el('div', 'fl-exam-tw');
  titleWrap.append(
    el('h2', null, 'Chọn loại đề'),
    el('p', 'fl-exam-sub', 'Giữa kỳ 2 đã lọc đúng 37 dạng trọng tâm; Cuối kỳ tạm khóa chờ chốt giới hạn.')
  );
  const close = el('button', 'fl-exam-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'Đóng chọn loại đề');
  const remove = () => { ov.remove(); document.removeEventListener('keydown', onEsc); };
  const onEsc = e => { if (e.key === 'Escape') { e.preventDefault(); remove(); } };
  close.onclick = remove;
  ov.onclick = e => { if (e.target === ov) remove(); };
  box.onclick = e => e.stopPropagation();
  document.addEventListener('keydown', onEsc);
  head.append(titleWrap, close);

  /* Bộ lọc nét vẽ bút bi giống Hub để icon khóa khớp 1:1 Lập trình nâng cao */
  const defs = document.createElement('div');
  defs.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
    <filter id="xstkPen" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </svg>`;

  const grid = el('div', 'fl-exam-grid');
  const active = curExam();
  EXAM_MODES.forEach(m => {
    const isAct = !m.locked && active.id === m.id;
    const card = el('article', 'ex-tile' + (m.locked ? ' locked' : '') + (isAct ? ' active' : ''));
    card.style.setProperty('--c', m.color);
    if (m.locked) card.setAttribute('aria-disabled', 'true');
    card.innerHTML = `<svg class="ex-frame" viewBox="0 0 360 230" preserveAspectRatio="none" aria-hidden="true">
        <rect class="ol" x="2" y="2" width="356" height="226" rx="7"/>
        <rect class="ink" x="2" y="2" width="356" height="226" rx="7" pathLength="1"/>
      </svg>
      <div class="ex-art" aria-hidden="true">${examArtSvg(m.id)}</div>`;

    const body = el('div', 'ex-body');
    const top = el('div', 'ex-top');
    const h3 = el('h3', 'cd', m.title);
    const badge = el('span', 'ex-badge' + (m.locked ? ' is-lock' : (isAct ? ' is-on' : '')),
      m.locked ? 'Đã khóa' : (isAct ? 'Đang chọn' : 'Mở'));
    top.append(h3, badge);
    body.append(top);
    body.append(el('div', 'ex-meta', m.subtitle));
    body.append(el('p', 'ex-desc', m.summary));
    if (m.scope && m.scope.length) {
      const ul = el('ul', 'ex-list');
      m.scope.forEach(line => ul.append(el('li', null, line)));
      body.append(ul);
    }
    card.append(body);
    if (m.locked) card.insertAdjacentHTML('beforeend', examLockOverlay());

    card.onclick = () => {
      if (m.locked) {
        card.classList.remove('glitch-burst');
        void card.offsetWidth;
        card.classList.add('glitch-burst');
        clearTimeout(card._gb);
        card._gb = setTimeout(() => card.classList.remove('glitch-burst'), 520);
        return;
      }
      if (m.id !== active.id) switchExam(m.id);
      remove();
    };
    grid.append(card);
  });

  box.append(defs, head, grid);
  ov.append(box);
  document.body.append(ov);
}

/* ---------- cột trái danh sách câu (icon giọng cố định ở đáy) ---------- */
const unlocked = w => {
  const wks = activeWeeks(), idx = wks.indexOf(w);
  return idx <= 0 || weekQs(wks[idx - 1]).every(q => S.done[q.id]);
};
function side() {
  const s = el('nav', 'fl-side');
  const sc = el('div', 'fl-side-scroll');
  const ex = curExam();
  ex.chang.forEach(c => {
    sc.append(el('div', 'fl-chn', c.name));
    c.weeks.forEach(w => {
      const qs = weekQs(w);
      const wrap = el('div', 'fl-wkw' + (S.level === 1 && !unlocked(w) ? ' lock' : '')),
        hd = el('button', 'fl-wkh' + (w === W ? ' cur' : ''), 'T' + w);
      hd.setAttribute('data-w', w);
      hd.append(el('small', null, qs.filter(q => S.done[q.id]).length + '/' + qs.length));
      const isOpen = open[w] === undefined ? w === W : open[w];
      hd.onclick = () => { open[w] = !isOpen; render(); };
      wrap.append(hd);
      if (isOpen) {
        const hasE = qs.some(q => q.part === 'e');
        const cells = el('div', 'fl-cells' + (hasE ? '' : ' cols-4')), cur = R(W)[I];
        qs.forEach((q, k) => {
          const st = S.done[q.id];
          const cls = (st === 'bad' ? 'wrong ' : (st ? 'done ' : '')) + (cur.q && cur.q.id === q.id ? 'cur' : '');
          const x = el('button', cls, k + 1);
          x.setAttribute('data-qid', q.id);
          x.title = `${q.w}.${q.g.topic}${q.part} · ${q.g.title}`;
          x.onclick = () => jump(w, q.id + (S.level === 3 ? '|sim|0' : '|prime|0'));
          cells.append(x);
        });
        weekSampleKeys(w).forEach(k => {
          const id = 'S' + k, g = grp(k);
          const x = el('button', (S.done[id] ? 'done ' : '') + (!cur.q && cur.key === k ? 'cur' : ''), 'M' + k.split('.')[1]);
          x.title = 'Bài mẫu ' + k + (g ? ' · ' + g.title : '');
          x.onclick = () => {
            const target = R(w).find(r => !r.q && r.key === k);
            if (target) jump(w, uid(target));
          };
          cells.append(x);
        });
        wrap.append(cells);
      }
      sc.append(wrap);
    });
  });
  const bot = el('div', 'fl-side-bot');
  const eq = createEq();
  mounted.eqEl = eq;
  const foot = el('div', 'fl-mf'), hlp = el('button', null, 'Hướng dẫn'), exBtn = el('button', 'fl-ex-toggle', 'Loại đề: ' + ex.short), lv = el('button', null, 'Đổi mức'), rs = el('button', null, 'Đặt lại');
  const scBtn = el('button', 'fl-sc-toggle' + (scratchOpen ? ' active' : ''), 'Nháp');
  const mutedW = isWeekMuted(W);
  const snd = el('button', null, isSoundOn() ? 'Âm thanh: Bật' : 'Âm thanh: Tắt');
  const modeBtn = el('button', null, isPaused() ? 'Tự học: Tắt' : 'Tự học: Bật');
  if (mutedW) {
    snd.disabled = true;
    modeBtn.disabled = true;
    snd.title = 'Tạm ngắt ở tuần 1–11';
    modeBtn.title = 'Tạm ngắt ở tuần 1–11';
  }
  hlp.onclick = openHelpOverlay;
  exBtn.onclick = openExamOverlay;
  scBtn.onclick = () => {
    scratchOpen = !scratchOpen;
    scBtn.classList.toggle('active', scratchOpen);
    document.body.classList.remove('side-open');
    if (scratchOpen && S.level === 3 && !thOpen) {
      const thBtn = document.querySelector('.fl-th-toggle');
      if (thBtn) thBtn.click();
    }
    const ov = document.querySelector('.fl-viz-stage .fl-scratch');
    if (ov) {
      ov.hidden = !scratchOpen;
      if (scratchOpen) {
        if (window.innerWidth <= 760) ov.parentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (ov._focus) ov._focus();
      }
    }
  };
  snd.onclick = () => {
    S.soundOn = !S.soundOn;
    save();
    snd.textContent = S.soundOn ? 'Âm thanh: Bật' : 'Âm thanh: Tắt';
    if (!S.soundOn && aud) { aud.onended = null; aud.onerror = null; aud.pause(); aud = null; setSpeaking(false); }
  };
  modeBtn.onclick = () => {
    S.paused = !S.paused;
    save();
    if (S.paused) {
      stop();
      setPrompt(null);
      if (mounted.skipEl) mounted.skipEl.hidden = true;
    }
    render();
  };
  lv.onclick = () => { clearWrongAnswersExcept(null); S.level = 0; routes = {}; save(); render(); };
  rs.onclick = () => {
    if (rs.dataset.sure) { S.done = {}; S.at = null; W = activeWeeks()[0]; I = 0; routes = {}; Object.keys(ANS).forEach(k => delete ANS[k]); save(); render(); }
    else { rs.dataset.sure = 1; rs.textContent = 'Xác nhận?'; }
  };
  foot.append(hlp, exBtn, lv, rs, scBtn, snd, modeBtn);
  bot.append(foot, eq);
  s.append(sc, bot);
  return s;
}

function render() {
  stop();
  hideHlPop();
  const app = $('#app'), old = $('.fl-side-scroll'), top = old ? old.scrollTop : 0;
  app.replaceChildren();
  mounted = { key: null, qid: null, solEl: null, qaEl: null, tagEl: null, thEl: null, eqEl: null, promptEl: null, skipEl: null, stemEl: null };
  if (!S.level) return onboard(app);
  ensureValidCursor();
  const r = R(W);
  if (I < 0 || I >= r.length) I = 0;
  const fl = el('div'); fl.id = 'fl';
  const sd = side(); fl.append(sd, main(r[I])); app.append(fl);
  const sc = sd.querySelector('.fl-side-scroll');
  if (sc) {
    sc.scrollTop = top;
    if (!old) {
      const curBtn = sc.querySelector('.fl-cells button.cur');
      if (curBtn) curBtn.scrollIntoView({ block: 'center' });
    }
  }
  remember();
  arm(r[I]);
}
function onboard(app) {
  const ex = curExam();
  const b = el('div', 'fl-ob');
  const exBar = el('div', 'fl-ob-exam');
  exBar.append(el('span', null, `Loại đề: ${ex.title} (${ex.subtitle})`));
  const chg = el('button', 'fl-textbtn', 'Đổi loại đề');
  chg.type = 'button';
  chg.onclick = openExamOverlay;
  exBar.append(chg);
  b.append(exBar, el('h1', null, 'Bạn đang ở mức nào?'));
  LEVELS.forEach((t, i) => {
    const x = el('button', 'fl-big', t);
    x.onclick = () => {
      const prevId = S.at && S.at.u ? S.at.u.split('|')[0] : null;
      S.level = i + 1; thOpen = false; routes = {};
      ensureValidCursor();
      const rw = R(W);
      if (prevId) {
        const hit = rw.findIndex(e => (e.q ? e.q.id : 'S' + e.key) === prevId);
        I = hit >= 0 ? hit : 0;
      } else {
        I = 0;
      }
      save(); render();
    };
    b.append(x);
  });
  app.append(b);
}

/* ---------- phím tắt j/k/l (lùi/dừng/tiến) & phím bấm kiểu game ---------- */
function toggleClipPause() {
  if (isPaused()) return;
  if (aud) {
    if (aud.paused) {
      clipPaused = false;
      setSpeaking(true);
      aud.play().catch(() => {});
    } else {
      clipPaused = true;
      setSpeaking(false);
      aud.pause();
    }
    return;
  }
  clipPaused = !clipPaused;
  if (clipPaused) { clearTimeout(timer); timer = null; setSpeaking(false); }
  else arm(R(W)[I]);
}

function rewindStep() {
  const now = performance.now();
  const cur = R(W)[I];
  const midSentence = aud && (aud.currentTime > 0.8 || (!aud.paused && !aud.ended));
  /* Đang nói giữa chừng -> đọc lại câu đó; bấm j lần 2 ngay sau đó -> lùi về câu trước */
  if (midSentence && (now - lastJTime > 1200)) {
    lastJTime = now;
    clipPaused = false;
    arm(cur);
    return;
  }
  lastJTime = now;
  go(-1);
}

function setHoldFill(p) {
  const rect = mounted.promptEl && mounted.promptEl.querySelector('.kp-fill-rect');
  if (!rect) return;
  const maxW = parseFloat(rect.getAttribute('data-maxw')) || 0;
  rect.setAttribute('width', (p * maxW).toFixed(1));
}
function clearHold() {
  cancelAnimationFrame(holdRaf); holdRaf = null; holdStart = 0;
  setHoldFill(0);
}
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || !S.level) return;
  if (document.querySelector('.fl-help-ov, .fl-exam-ov')) return;
  const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
  const cur = R(W)[I];

  if (e.key === 'j' || e.key === 'J') { e.preventDefault(); rewindStep(); return; }
  if (e.key === 'k' || e.key === 'K') { e.preventDefault(); toggleClipPause(); return; }
  if (e.key === 'l' || e.key === 'L') { e.preventDefault(); go(1); return; }

  if (waitingMode === 'unlock') {
    if (e.key === 'Escape' || e.key === 'Tab' || e.key.length > 1 && e.key !== 'Enter') return;
    e.preventDefault();
    const fn = pendingUnlock; pendingUnlock = null;
    if (fn) fn();
    return;
  }

  if (waitingMode === 'any') {
    if (/^(Shift|Control|Alt|Meta|CapsLock|Tab|Escape|F\d+|Audio|Media|Page|Home|End|Insert|Delete)/.test(e.key)) return;
    e.preventDefault();
    go(1);
    return;
  }

  if (e.key === ' ') {
    e.preventDefault();
    if (cur && cur.st === 'theory') {
      if (e.repeat) return;
      holdStart = performance.now();
      const tick = now => {
        if (!holdStart) return;
        const p = Math.min(1, (now - holdStart) / HOLD_MS);
        setHoldFill(p);
        if (p >= 1) { clearHold(); skipTheory(); return; }
        holdRaf = requestAnimationFrame(tick);
      };
      holdRaf = requestAnimationFrame(tick);
      return;
    }
    if (waitingMode === 'formula') { go(1); return; }
  }

  if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  else if (/^[1-4]$/.test(e.key)) { const o = document.querySelectorAll('.fl-opt')[+e.key - 1]; if (o && !o.disabled) o.click(); }
});

document.addEventListener('keyup', e => {
  if (e.key !== ' ' || !holdStart) return;
  const elapsed = performance.now() - holdStart;
  clearHold();
  if (elapsed < HOLD_MS && waitingMode === 'formula') {
    go(1);
  }
});

window.addEventListener('pagehide', () => { if (S.level) remember(); });
window.addEventListener('beforeunload', () => { if (S.level) remember(); });
W = activeWeeks()[0];
if (S.at && activeWeeks().includes(S.at.w)) {
  const rw = R(S.at.w);
  const hit = rw.findIndex(e => uid(e) === S.at.u);
  if (hit >= 0) { W = S.at.w; I = hit; }
}
if (S.level) clearWrongAnswersExcept(activeAnsKey(R(W)[I]));
render();
})();
