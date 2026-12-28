/* XSTK · giao diện luyện tập & ôn thi (đã bỏ âm thanh và chế độ hướng dẫn học tự động).
   Khóa: câu = "tuần.thứ_tự_trong_tuần" (khớp XSTK_EXPLANATIONS); dạng/bài mẫu/lý thuyết = "tuần.dạng". */
(() => {
'use strict';
const KEY = 'xstk.v2';
const P = window.XSTK_PORTAL, E = window.XSTK_EXPLANATIONS, G = window.XSTK_GUIDES;
const SIM = window.XSTK_SIMILAR || {}, SMP = window.XSTK_SAMPLES || {}, TH = window.XSTK_THEORY || {};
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
const LEVELS = ['Chưa học gì', 'Đã học một số phần', 'Đã học hết, chỉ luyện đề'];

let S = { level: 0, exam: 'gk2', done: {}, ans: {}, at: null };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
delete S.soundOn;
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
const ANS = S.ans, open = {}, vizIdx = {}, thSel = {};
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
let W = 1, I = 0, routes = {};
let mounted = { key: null, qid: null, solEl: null, qaEl: null, tagEl: null, thEl: null };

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
const lineItem = l => Array.isArray(l) ? { p: l[0], tex: l[1], exp: l[2] } : { p: l };

/* ---------- tô màu vàng thuật ngữ chính (giới hạn ranh giới từ nghiêm ngặt, ưu tiên cụm đầy đủ) ---------- */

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
  if (document.querySelector('.fl-exam-ov')) { hideHlPop(); return; }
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
  if (s.exp) d.append(richInline('fl-exp', s.exp, false));
  if (s.opts) { const o = el('ul', 'fl-opts'); s.opts.forEach(x => o.append(fillInline(el('li'), x, false))); d.append(o); }
  if (hlKey) setHlKey(d, hlKey);
  return d;
}
const MERGED_WEEKS = {
  '7': 'Tuần 7 · Biến ngẫu nhiên liên tục',
  '8': 'Tuần 8 · Dữ liệu, Bayes và quyết định',
  '9': 'Tuần 9 · Khoảng tin cậy',
  '10': 'Tuần 10 · Bootstrap và kiểm định giả thuyết',
  '11': 'Tuần 11 · Kiểm định t, z và hai loại sai lầm',
  '12': 'Tuần 12 · Nguyên nhân và tác động'
};
function theoryItems(key) {
  const wk = String(key).split('.')[0];
  if (MERGED_WEEKS[wk]) {
    const out = [];
    [wk + '.1', wk + '.2', wk + '.3'].forEach(k => {
      if (TH[k] && TH[k].length) TH[k].forEach(it => out.push(lineItem(it)));
    });
    if (out.length) return out;
  }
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
const sampleStates = w => weekSampleKeys(w).map(k => ({ key: k, pi: -1, n: 0 }));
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
  return e.q.id;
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

function go(d) {
  const r = R(W), prev = r[I], n = I + d;
  if (d > 0 && !prev.q) {
    const nx = r[n];
    if (!nx || qid(nx) !== qid(prev)) { S.done[qid(prev)] = 'ok'; save(); }
  }
  const wks = activeWeeks(), wi = wks.indexOf(W);
  if (n < 0) { if (wi > 0) { W = wks[wi - 1]; I = R(W).length - 1; } else return; }
  else if (n >= r.length) { if (wi >= 0 && wi < wks.length - 1) { W = wks[wi + 1]; I = 0; } else { save(); return; } }
  else I = n;
  clearWrongAnswersExcept(activeAnsKey(R(W)[I]));
  remember();
  render();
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
  const stemEl = fillInline(el('p', 'fl-stem'), stem, false);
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
    solEl.append(blk(s, silent ? '' : 'new', false, pref + idx));
  });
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
  '7.1': { src: 'video/xstk-t7.html', dur: '9:43', title: 'Tuần 7 · Biến ngẫu nhiên liên tục' },
  '7.2': { src: 'video/xstk-t7.html', dur: '9:43', title: 'Tuần 7 · Biến ngẫu nhiên liên tục' },
  '7.3': { src: 'video/xstk-t7.html', dur: '9:43', title: 'Tuần 7 · Biến ngẫu nhiên liên tục' },
  '8.1': { src: 'video/xstk-t8.html', dur: '6:27', title: 'Tuần 8 · Dữ liệu, Bayes và quyết định' },
  '8.2': { src: 'video/xstk-t8.html', dur: '6:27', title: 'Tuần 8 · Dữ liệu, Bayes và quyết định' },
  '8.3': { src: 'video/xstk-t8.html', dur: '6:27', title: 'Tuần 8 · Dữ liệu, Bayes và quyết định' },
  '9.1': { src: 'video/xstk-t9.html', dur: '8:05', title: 'Tuần 9 · Khoảng tin cậy' },
  '9.2': { src: 'video/xstk-t9.html', dur: '8:05', title: 'Tuần 9 · Khoảng tin cậy' },
  '9.3': { src: 'video/xstk-t9.html', dur: '8:05', title: 'Tuần 9 · Khoảng tin cậy' },
  '10.1': { src: 'video/xstk-t10.html', dur: '7:22', title: 'Tuần 10 · Bootstrap và kiểm định giả thuyết' },
  '10.2': { src: 'video/xstk-t10.html', dur: '7:22', title: 'Tuần 10 · Bootstrap và kiểm định giả thuyết' },
  '10.3': { src: 'video/xstk-t10.html', dur: '7:22', title: 'Tuần 10 · Bootstrap và kiểm định giả thuyết' },
  '11.1': { src: 'video/xstk-t11.html', dur: '4:05', title: 'Tuần 11 · Kiểm định t, z và hai loại sai lầm' },
  '11.2': { src: 'video/xstk-t11.html', dur: '4:05', title: 'Tuần 11 · Kiểm định t, z và hai loại sai lầm' },
  '11.3': { src: 'video/xstk-t11.html', dur: '4:05', title: 'Tuần 11 · Kiểm định t, z và hai loại sai lầm' },
  '12.1': { src: 'video/xstk-t12.html', dur: '6:57', title: 'Tuần 12 · Nguyên nhân và tác động' },
  '12.2': { src: 'video/xstk-t12.html', dur: '6:57', title: 'Tuần 12 · Nguyên nhân và tác động' },
  '12.3': { src: 'video/xstk-t12.html', dur: '6:57', title: 'Tuần 12 · Nguyên nhân và tác động' },
  '13.1': { src: 'video/xstk-t13-1.html', dur: '2:00', title: '13.1 · Hai loại ngẫu nhiên' },
  '13.2': { src: 'video/xstk-t13-2.html', dur: '1:56', title: '13.2 · Chồng lấn và cân bằng biến nền' },
  '13.3': { src: 'video/xstk-t13-3.html', dur: '2:03', title: '13.3 · Thí nghiệm phân khối' },
  '13.4': { src: 'video/xstk-t13-4.html', dur: '2:04', title: '13.4 · A/B test hai tỷ lệ' },
  '13.5': { src: 'video/xstk-t13-5.html', dur: '2:00', title: '13.5 · Thuần tập và bệnh–chứng' },
  '14.1': { src: 'video/xstk-t14-1.html', dur: '1:56', title: '14.1 · Kiểm định t cho hệ số tương quan' },
  '14.2': { src: 'video/xstk-t14-2.html', dur: '2:04', title: '14.2 · Hệ số xác định R²' },
  '14.3': { src: 'video/xstk-t14-3.html', dur: '2:07', title: '14.3 · Sai số chuẩn phần dư RSE' },
  '15.1': { src: 'video/xstk-t15-1.html', dur: '2:00', title: '15.1 · Quá khớp và chọn mô hình' },
  '15.2': { src: 'video/xstk-t15-2.html', dur: '2:01', title: '15.2 · Hồi quy logistic' },
  '15.3': { src: 'video/xstk-t15-3.html', dur: '2:05', title: '15.3 · Ngưỡng và ma trận nhầm lẫn' }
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
  const thWk = String(thKey).split('.')[0];
  const thHead = el('div', 'fl-th-head');
  thHead.append(el('div', 'fl-h', MERGED_WEEKS[thWk] ? `Lý thuyết · ${MERGED_WEEKS[thWk]}` : (g ? `Lý thuyết · ${thKey} ${g.title}` : 'Lý thuyết')));
  const tv = TH_VIDEOS[thKey];
  const hubItem = curExam().id === 'gk2' && window.XSTK_GK2_HUB && window.XSTK_GK2_HUB[thKey];
  if (tv || hubItem) {
    const acts = el('div', 'fl-th-actions');
    if (hubItem) {
      const hb = el('button', 'fl-th-hubbtn', 'Đề thầy (TL)');
      hb.type = 'button';
      hb.title = `Xem bài tự luận mẫu & cách trình bày dạng ${thKey}`;
      hb.onclick = e => { e.stopPropagation(); openHubModal(thKey); };
      acts.append(hb);
    }
    if (tv) {
      const vb = el('button', 'fl-th-vidbtn', `Video ${tv.dur}`);
      vb.type = 'button';
      vb.title = `Mở đoạn video ${tv.title}`;
      vb.onclick = e => { e.stopPropagation(); openThVideo(thKey); };
      acts.append(vb);
    }
    thHead.append(acts);
  }
  list.append(thHead);

  theoryItems(thKey).forEach((item, idx) => {
    const isAct = idx === effIdx;
    const cls = 'fl-th-item' + (isAct ? ' active' : '');
    const b = blk(item, cls, true, 'th:' + thKey + ':item:' + idx);
    b.onclick = () => {
      if (hasSelText()) return;
      const opening = thSel[thKey] !== idx;
      thSel[thKey] = opening ? idx : -1;
      paintTheoryPanel(thEl, thKey, -1, false, curQ, isSim);
    };
    list.append(b);
  });
  thEl.append(list);

  /* Giữ nguyên vị trí cuộn khi người dùng bấm chọn ý */
  list.scrollTop = prevScroll;

  const active = list.querySelector('.active');
  if (active && activeIdx >= 0) active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function fillStep(e) {
  const { solEl, qaEl, tagEl, thEl } = mounted;
  if (e.q) {
    const stageLabel = e.useOrig ? 'Luyện đề' : (e.st === 'sim' ? 'Tự làm' : 'Luyện tập');
    tagEl.textContent = `${curExam().short} · ${e.q.w}.${e.q.g.topic}${e.q.part} · ${stageLabel}`;
    const thKey = e.q.w + '.' + e.q.g.topic;

    if (e.st === 'sim') {
      qaEl.replaceChildren();
      solEl.replaceChildren();
      const item = e.useOrig ? e.q.it : SIM[e.q.id];
      const ansKey = e.useOrig ? e.q.id : e.q.id + 's';
      let expOpen = !!ANS[ansKey];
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
      const simLeft = el('div', 'fl-fg');
      simLeft.append(simPrev);
      if (!e.useOrig) {
        const backBtn = el('button', 'fl-textbtn', '← Câu gốc');
        backBtn.type = 'button';
        backBtn.onclick = () => jump(e.q.w, e.q.id + '|prime|0');
        simLeft.append(backBtn);
      }
      let simCenter = null;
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
      const simRetryBtn = el('button', 'fl-textbtn', 'Làm lại');
      simRetryBtn.type = 'button';
      simRetryBtn.disabled = !!(ANS[ansKey] && ANS[ansKey].ok);
      simRetryBtn.onclick = () => {
        if (ANS[ansKey] && ANS[ansKey].ok) return;
        delete ANS[ansKey];
        save();
        solEl.replaceChildren();
        fillStep(e);
      };
      const simRight = el('div', 'fl-fg fl-fg-r');
      simRight.append(simRetryBtn, simNext);
      renderQuiz(qaEl, {
        item, key: ansKey, hlPrefix: (e.useOrig ? 'q:' : 'sim:') + e.q.id, markId: e.q.id, readOnly: false,
        extraAction: true, footLeft: simLeft, footCenter: simCenter, footRight: simRight, retryBtn: simRetryBtn,
        onAnswer: () => {
          revealSimGuide(e.q, e.useOrig, false);
          if (simCenter) simCenter.textContent = 'Ẩn giải thích';
          if (e.useOrig) expOpen = true;
        }
      });
      if (ANS[ansKey]) {
        revealSimGuide(e.q, e.useOrig, true);
        if (simCenter) simCenter.textContent = 'Ẩn giải thích';
      }
      if (thEl) paintTheoryPanel(thEl, thKey, -1, false, e.q, !e.useOrig);
      solEl.scrollTop = solEl.scrollHeight;
      return;
    }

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
    const showExp = () => {
      expOpen = true;
      expBtn.textContent = 'Ẩn giải thích';
      solEl.replaceChildren();
      solveItems(e.q).forEach((s, idx) => {
        solEl.append(blk(s, 'new', false, 'q:' + e.q.id + ':sol:' + idx));
      });
      if (thEl) showStageSolveViz(thEl, e.q.id);
      solEl.scrollTop = 0;
    };
    expBtn.onclick = () => {
      if (expOpen) {
        expOpen = false;
        expBtn.textContent = 'Giải thích';
        solEl.replaceChildren();
        if (thEl) paintTheoryPanel(thEl, thKey, -1, false, e.q, false);
      } else {
        showExp();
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
      fillStep(e);
    };
    const footRight = el('div', 'fl-fg fl-fg-r');
    footRight.append(retryBtn, nextBtn);

    renderQuiz(qaEl, {
      item: e.q.it, key: e.q.id, hlPrefix: 'q:' + e.q.id, markId: e.q.id, readOnly: false,
      extraAction: true, footLeft, footCenter: expBtn, footRight, retryBtn,
      onAnswer: ans => {
        if (!ans.ok && !expOpen) showExp();
      }
    });
    if (thEl) paintTheoryPanel(thEl, thKey, -1, false, e.q, false);
    if (ANS[e.q.id] && !ANS[e.q.id].ok) showExp();
    solEl.scrollTop = 0;
    return;
  }

  const sm = SMP[e.key], parts = sampleParts(e.key);
  tagEl.textContent = `${curExam().short} · Tuần ${W} · Bài mẫu ${e.key}`;
  qaEl.replaceChildren(blk({ h: sm.title, p: sm.stem, pre: sm.pre }, '', false, 'smp:' + e.key + ':stem'));
  solEl.replaceChildren();
  parts.forEach(pt => {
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
  if (thEl) paintTheoryPanel(thEl, e.key, -1, false, null, false);
  solEl.scrollTop = 0;
}

/* ---------- màn hình chính ---------- */
function main(e) {
  const m = el('div', 'fl-main'), cols = el('div', 'fl-cols'), left = el('div', 'fl-left'),
    tag = el('div', 'fl-tag'), qa = el('div', 'fl-quiz'), sol = el('div', 'fl-sol');
  left.append(tag, qa, sol);
  let lastWheelAt = 0;
  left.addEventListener('wheel', ev => {
    if (Math.abs(ev.deltaY) < 12) return;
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

  const sb = el('button', 'fl-sidebtn', 'Câu');
  sb.onclick = ev => { ev.stopPropagation(); document.body.classList.toggle('side-open'); };
  m.addEventListener('click', ev => {
    if (document.body.classList.contains('side-open') && ev.target === m) {
      document.body.classList.remove('side-open');
    }
  });

  m.append(cols, thBtn, sb);
  mounted = { key: uid(e), qid: qid(e), solEl: sol, qaEl: qa, tagEl: tag, thEl: showTh ? rt : null };
  fillStep(e);
  return m;
}

/* ---------- modal Đề tự luận mẫu (kho đề thầy) & Sinh đề GK2 ngẫu nhiên ---------- */
function renderHubEssayCard(hubData, label, showAll) {
  const card = el('div', 'fl-gen-q');
  card.append(el('div', 'fl-h', `${label} · Dạng ${hubData.dang} — ${hubData.title || ''}`));
  if (hubData.stem) {
    const st = fillInline(el('p', 'fl-gen-stem'), hubData.stem, false);
    card.append(st);
  }
  (hubData.parts || []).forEach((pt, idx) => {
    const pw = el('div', 'fl-gen-part');
    pw.append(fillInline(el('p', 'fl-gen-stem'), `${'abcde'[idx]}) ${pt.q}`, false));
    if (pt.a) {
      const ans = fillInline(el('div', 'fl-gen-ans'), pt.a, false);
      ans.hidden = !showAll;
      const btn = el('button', 'fl-textbtn', showAll ? 'Ẩn trình bày mẫu' : 'Xem trình bày mẫu');
      btn.type = 'button';
      btn.style.alignSelf = 'flex-start';
      btn.onclick = () => {
        ans.hidden = !ans.hidden;
        btn.textContent = ans.hidden ? 'Xem trình bày mẫu' : 'Ẩn trình bày mẫu';
      };
      pw.append(btn, ans);
    }
    card.append(pw);
  });
  return card;
}

function openHubModal(thKey) {
  const hub = window.XSTK_GK2_HUB && window.XSTK_GK2_HUB[thKey];
  if (!hub) return;
  const old = document.querySelector('.fl-gen-ov');
  if (old) old.remove();
  const ov = el('div', 'fl-gen-ov');
  const box = el('div', 'fl-gen-box');
  const head = el('div', 'fl-gen-head');
  head.append(el('h2', null, `Đề tự luận mẫu · Dạng ${thKey}`));
  const tools = el('div', 'fl-gen-tools');
  let showAll = false;
  const toggleBtn = el('button', 'fl-textbtn', 'Hiện hết đáp án');
  toggleBtn.type = 'button';
  const body = el('div', 'fl-gen-body');
  const draw = () => { body.replaceChildren(renderHubEssayCard(hub, 'Bài mẫu kho đề thầy', showAll)); };
  toggleBtn.onclick = () => { showAll = !showAll; toggleBtn.textContent = showAll ? 'Ẩn hết đáp án' : 'Hiện hết đáp án'; draw(); };
  const close = el('button', 'fl-textbtn', '× Đóng');
  close.type = 'button';
  const remove = () => { ov.remove(); document.removeEventListener('keydown', onEsc); };
  const onEsc = e => { if (e.key === 'Escape') remove(); };
  close.onclick = remove;
  ov.onclick = e => { if (e.target === ov) remove(); };
  document.addEventListener('keydown', onEsc);
  tools.append(toggleBtn, close);
  head.append(tools);
  box.append(head, body);
  ov.append(box);
  document.body.append(ov);
  draw();
}

function pickRandom(arr, n) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(n, copy.length));
}

function openGenExamModal() {
  const old = document.querySelector('.fl-gen-ov');
  if (old) old.remove();
  const ov = el('div', 'fl-gen-ov');
  const box = el('div', 'fl-gen-box');
  const head = el('div', 'fl-gen-head');
  head.append(el('h2', null, 'Đề luyện GK2 ngẫu nhiên (10 TN + 3 Tự luận mẫu)'));
  const tools = el('div', 'fl-gen-tools');
  const regenBtn = el('button', 'fl-textbtn', '↻ Sinh đề khác');
  regenBtn.type = 'button';
  let showAll = false;
  const toggleBtn = el('button', 'fl-textbtn', 'Hiện hết đáp án');
  toggleBtn.type = 'button';
  const close = el('button', 'fl-textbtn', '× Đóng');
  close.type = 'button';
  const remove = () => { ov.remove(); document.removeEventListener('keydown', onEsc); };
  const onEsc = e => { if (e.key === 'Escape') remove(); };
  close.onclick = remove;
  ov.onclick = e => { if (e.target === ov) remove(); };
  document.addEventListener('keydown', onEsc);
  tools.append(regenBtn, toggleBtn, close);
  head.append(tools);
  const body = el('div', 'fl-gen-body');
  box.append(head, body);
  ov.append(box);
  document.body.append(ov);

  const mcqPool = activeWeeks().flatMap(w => weekQs(w).filter(q => Array.isArray(q.it[1])));
  const hubObj = window.XSTK_GK2_HUB || {};
  const hubPool = wks => wks.flatMap(w => Object.values(hubObj).filter(h => h.week === w));

  let curMcqs = [], curEssays = [], score = { ok: 0, done: 0 };
  const generate = () => {
    // Ưu tiên trọng tâm thi GK2: 7 câu từ T5–T11, 3 câu từ T1–T4/T12/T14
    const core = mcqPool.filter(q => q.w >= 5 && q.w <= 11);
    const rest = mcqPool.filter(q => q.w < 5 || q.w >= 12);
    curMcqs = pickRandom([...pickRandom(core, 7), ...pickRandom(rest, 3)], 10);
    const e1 = pickRandom(hubPool([5, 6, 7, 8]), 1);
    const e2 = pickRandom(hubPool([9, 10, 11]), 1);
    const e3 = pickRandom(hubPool([12, 14]), 1);
    curEssays = [...e1, ...e2, ...e3];
    score = { ok: 0, done: 0 };
    draw();
    body.scrollTop = 0;
  };

  const draw = () => {
    body.replaceChildren();
    const s1 = el('div', 'fl-gen-sec');
    const scoreLbl = el('h3', 'fl-gen-sh', `Phần I · Trắc nghiệm (${score.ok}/${curMcqs.length} đúng)`);
    s1.append(scoreLbl);
    curMcqs.forEach((q, idx) => {
      const card = el('div', 'fl-gen-q');
      card.append(el('div', 'fl-h', `Câu ${idx + 1} · Dạng ${q.w}.${q.g.topic}${q.part}`));
      card.append(fillInline(el('p', 'fl-gen-stem'), q.it[0], false));
      const opts = el('div', 'fl-gen-opts');
      const val = q.it[1];
      const ord = order(val.length, 'gen:' + idx + ':' + q.id);
      const ansDiv = el('div', 'fl-gen-ans');
      ansDiv.hidden = !showAll;
      fillInline(ansDiv, `Đáp án đúng: ${val[0]}${q.it[2] ? '\n' + q.it[2] : ''}`, false);
      const btns = [];
      ord.forEach((oi, k) => {
        const b = el('button', 'fl-gen-opt');
        b.type = 'button';
        b.append(`${'ABCD'[k]}. `);
        fillInline(b, val[oi], false);
        b.onclick = () => {
          score.done++;
          if (oi === 0) score.ok++;
          btns.forEach(([bt, o]) => { bt.disabled = true; if (o === 0) bt.classList.add('ok'); else if (o === oi) bt.classList.add('bad'); });
          ansDiv.hidden = false;
          scoreLbl.textContent = `Phần I · Trắc nghiệm (${score.ok}/${curMcqs.length} đúng · đã làm ${score.done}/${curMcqs.length})`;
        };
        btns.push([b, oi]);
        opts.append(b);
      });
      card.append(opts, ansDiv);
      s1.append(card);
    });
    body.append(s1);

    if (curEssays.length) {
      const s2 = el('div', 'fl-gen-sec');
      s2.append(el('h3', 'fl-gen-sh', 'Phần II · Tự luận mẫu (từ kho đề thầy — kèm cách trình bày chuẩn)'));
      curEssays.forEach((h, i) => s2.append(renderHubEssayCard(h, `Bài ${i + 1}`, showAll)));
      body.append(s2);
    }
  };

  regenBtn.onclick = generate;
  toggleBtn.onclick = () => { showAll = !showAll; toggleBtn.textContent = showAll ? 'Ẩn hết đáp án' : 'Hiện hết đáp án'; draw(); };
  generate();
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

/* ---------- cột trái danh sách câu ---------- */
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
  const foot = el('div', 'fl-mf'), exBtn = el('button', 'fl-ex-toggle', 'Loại đề: ' + ex.short), lv = el('button', null, 'Đổi mức'), rs = el('button', null, 'Đặt lại');
  const scBtn = el('button', 'fl-sc-toggle' + (scratchOpen ? ' active' : ''), 'Nháp');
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
  lv.onclick = () => { clearWrongAnswersExcept(null); S.level = 0; routes = {}; save(); render(); };
  rs.onclick = () => {
    if (rs.dataset.sure) { S.done = {}; S.at = null; W = activeWeeks()[0]; I = 0; routes = {}; Object.keys(ANS).forEach(k => delete ANS[k]); save(); render(); }
    else { rs.dataset.sure = 1; rs.textContent = 'Xác nhận?'; }
  };
  foot.append(exBtn, lv, rs, scBtn);
  if (ex.id === 'gk2' && window.XSTK_A4_GK2) {
    const a4Btn = el('button', 'fl-a4-toggle', 'Tờ A4 GK2');
    a4Btn.title = 'Mở tờ A4 viết tay tóm tắt ôn thi Giữa kỳ 2';
    a4Btn.onclick = () => window.XSTK_A4_GK2.open();
    foot.append(a4Btn);
  }
  if (ex.id === 'gk2') {
    const genBtn = el('button', 'fl-a4-toggle', 'Sinh đề GK2');
    genBtn.title = 'Sinh đề luyện GK2 ngẫu nhiên (10 TN + 3 bài tự luận mẫu có lời giải trình bày)';
    genBtn.onclick = () => openGenExamModal();
    foot.append(genBtn);
  }
  bot.append(foot);
  s.append(sc, bot);
  return s;
}

function render() {
  hideHlPop();
  const app = $('#app'), old = $('.fl-side-scroll'), top = old ? old.scrollTop : 0;
  app.replaceChildren();
  mounted = { key: null, qid: null, solEl: null, qaEl: null, tagEl: null, thEl: null };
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

/* ---------- phím tắt điều hướng nhanh ---------- */
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || !S.level) return;
  if (document.querySelector('.fl-exam-ov')) return;
  const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;

  if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  else if (/^[1-4]$/.test(e.key)) { const o = document.querySelectorAll('.fl-opt')[+e.key - 1]; if (o && !o.disabled) o.click(); }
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
