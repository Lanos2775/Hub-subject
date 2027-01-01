(() => {
  const dialog = document.querySelector('#qm');
  const openButton = document.querySelector('#tb-quiz');
  const weeks = window.QuizM || {};
  if (!dialog || !openButton) return;

  const LETTERS = ['A', 'B', 'C', 'D'];
  const WEEK_NAMES = {
    9: 'Vận chuyển hạt tải',
    10: 'Hạt tải mất cân bằng',
    11: 'Chuyển tiếp pn',
    12: 'Diode pn',
    13: 'Schottky và dị thể',
    14: 'Transistor trường FET',
    15: 'Transistor lưỡng cực BJT',
  };
  const essayWeekIds = Object.keys(weeks).map(Number).filter(w => w >= 9 && w <= 15).sort((a, b) => a - b);

  // Storage keys (tuân thủ prefix `ban-dan.` để tự đồng bộ Supabase cloud-sync)
  const STORE_ESSAY = 'ban-dan.quiz-m.v1';
  const STORE_MCQ = 'ban-dan.quiz-mcq.v1';
  const STORE_WRONG = 'ban-dan.quiz-wrong.v1';
  const STORE_SPECIAL = 'ban-dan.quiz-special.v1';
  const STORE_EXAMS = 'ban-dan.quiz-exams.v1';

  const loadJSON = (k, fb) => {
    try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; }
    catch { return fb; }
  };
  const saveJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  let essaySaved = loadJSON(STORE_ESSAY, {});
  if (!essaySaved || typeof essaySaved !== 'object' || Array.isArray(essaySaved)) essaySaved = {};
  let mcqSaved = loadJSON(STORE_MCQ, {});
  if (!mcqSaved || typeof mcqSaved !== 'object' || Array.isArray(mcqSaved)) mcqSaved = {};
  let wrongPool = new Set(Array.isArray(loadJSON(STORE_WRONG, [])) ? loadJSON(STORE_WRONG, []) : []);
  let specialSaved = loadJSON(STORE_SPECIAL, {});
  if (!specialSaved || typeof specialSaved !== 'object' || Array.isArray(specialSaved)) specialSaved = {};
  let examHistory = loadJSON(STORE_EXAMS, []);
  if (!Array.isArray(examHistory)) examHistory = [];

  // Dọn đáp án sai cũ từ phiên trước khi khởi tạo (chỉ giữ câu đã làm đúng)
  let essayDirty = false;
  for (const [k, st] of Object.entries(essaySaved)) {
    if (st?.submitted && !st.right) { delete essaySaved[k]; essayDirty = true; }
  }
  if (essayDirty) saveJSON(STORE_ESSAY, essaySaved);

  let mcqDirty = false;
  for (const [id, st] of Object.entries(mcqSaved)) {
    if (st && !st.ok) { wrongPool.add(id); delete mcqSaved[id]; mcqDirty = true; }
  }
  if (mcqDirty) { saveJSON(STORE_MCQ, mcqSaved); saveJSON(STORE_WRONG, [...wrongPool]); }

  // Đáp án sai tạm thời trong phiên cho câu đang xem (tự xóa khi chuyển sang câu khác / đóng popup)
  let mcqSessionWrong = {};
  let essaySessionWrong = {};
  let specialCheckWrong = {};

  function postVbar(state) {
    if (window.parent !== window) {
      try { window.parent.postMessage({ hubVbar: state }, '*'); } catch {}
    }
  }

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function normStr(s) {
    return String(s ?? '').normalize('NFC').toLowerCase();
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function parseNumber(text) {
    const s = String(text ?? '').trim().replace(/−/g, '-').replace(',', '.')
      .replace(/\s*[×x*]\s*10\s*\^\s*/i, 'e');
    return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s) ? Number(s) : NaN;
  }

  function wrapMath(text) {
    return String(text ?? '').replace(/\$([^$]+)\$/g, (whole, expr) => {
      if (expr.length < 22 || /[{}][^{}]*=[^{}]*}/.test(expr)) return whole;
      return '$' + expr.split('=').join('$ <wbr>$={}') + '$';
    });
  }

  function formatLabel(label) {
    return String(label ?? '').replace(/_([A-Za-z0-9,]+)/g, '<sub>$1</sub>');
  }

  function formatExpected(value) {
    return String(value).replace('.', ',');
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function fmtDate(ts) {
    try {
      const d = new Date(ts);
      return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    } catch { return ''; }
  }

  let mjObserver = null;
  function typesetCard(card) {
    if (!card || card.dataset.mjDone === '1') return;
    card.dataset.mjDone = '1';
    const parts = [];
    const q = card.querySelector('.qm-question');
    if (q) parts.push(q);
    const res = card.querySelector('.qm-result-row');
    if (res) parts.push(res);
    const sol = card.querySelector('.qm-solution');
    if (sol) parts.push(sol);
    card.querySelectorAll('details[open]').forEach(d => {
      d.dataset.mjDone = '1';
      parts.push(d);
    });
    if (parts.length) typeset(parts);
  }

  function typesetVisible(container) {
    if (!container) return;
    if (mjObserver) { mjObserver.disconnect(); mjObserver = null; }
    const cards = [...container.querySelectorAll('.qm-card')];
    if (!cards.length) return;
    if (cards.length <= 4 || typeof IntersectionObserver === 'undefined') {
      cards.forEach(typesetCard);
      return;
    }
    const root = container.closest('.qm-scroll') || null;
    mjObserver = new IntersectionObserver((entries) => {
      for (const ent of entries) {
        if (ent.isIntersecting) {
          mjObserver?.unobserve(ent.target);
          typesetCard(ent.target);
        }
      }
    }, { root, rootMargin: '400px 0px' });
    cards.forEach(c => mjObserver.observe(c));
  }

  function typeset(nodes) {
    const list = (Array.isArray(nodes) ? nodes : [nodes]).filter(Boolean);
    if (!list.length) return;
    if (window.MathJax?.typesetPromise) {
      if (window.MathJax.startup?.document) {
        try { MathJax.typesetClear(list); } catch {}
      }
      MathJax.startup.promise = (MathJax.startup.promise || Promise.resolve())
        .then(() => MathJax.typesetPromise(list))
        .catch(() => {});
    } else {
      const sc = document.getElementById('MathJax-script');
      if (sc && !sc.dataset.qmBound) {
        sc.dataset.qmBound = '1';
        sc.addEventListener('load', () => typesetVisible(dialog.querySelector('.qm-page')), { once: true });
      }
    }
  }

  function jumpToLesson(lesson) {
    if (!lesson?.id) return;
    if (dialog.open) dialog.close();
    document.getElementById('lesson-picker')?.remove();
    if (typeof window.loadLesson === 'function') window.loadLesson(String(lesson.id));
    if (typeof window.renderLS === 'function') window.renderLS(String(lesson.id));
    const scrollTarget = () => {
      const root = document.getElementById('app-content');
      if (!root) return;
      const needle = (lesson.heading || '').replace(/\s+/g, ' ').trim().toLowerCase();
      const heads = [...root.querySelectorAll('h2, h3')];
      const match = needle && heads.find(el => el.textContent.replace(/\s+/g, ' ').trim().toLowerCase().includes(needle));
      const target = match ? (match.tagName === 'H2' ? (match.closest('section') || match) : match) : root;
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      const flashEl = match || target;
      flashEl.classList.remove('qm-jump-flash');
      void flashEl.offsetWidth;
      flashEl.classList.add('qm-jump-flash');
      setTimeout(() => flashEl.classList.remove('qm-jump-flash'), 2400);
    };
    requestAnimationFrame(() => requestAnimationFrame(() => {
      scrollTarget();
      const root = document.getElementById('app-content');
      if (window.MathJax?.typesetPromise && root) {
        MathJax.typesetPromise([root]).then(() => requestAnimationFrame(scrollTarget)).catch(() => {});
      }
    }));
  }

  // Lấy dữ liệu động từ window (hỗ trợ cả trường hợp nạp sau)
  const getMcqs = () => Array.isArray(window.QuizMMcq) ? window.QuizMMcq : [];
  const getSpecials = () => Array.isArray(window.QuizMSpecial) ? window.QuizMSpecial : [];

  // Đảo phương án thông minh (giữ nguyên các phương án tham chiếu chữ cái hoặc "Cả A, B, C")
  const SUBSET_LETTER_RE = /\b(cả\s+[a-d]\s*(và|&)\s*[a-d]\b(?!\s*[,và&]\s*[a-d])|(?:câu|ý|phương án|đáp án)\s+[a-d]\b|\b[a-d]\s*(?:và|&)\s*[a-d]\b)/i;
  const PIN_BOTTOM_RE = /\b(cả\s+[a-d]\s*,\s*[a-d]|cả\s+(?:ba|bốn|hai|2|3|4)|tất cả|đều đúng|đều sai|phương án trên|đáp án trên|không có (?:câu|đáp án|phương án))/i;
  const choiceOrderMap = new Map();

  function getOptOrder(id, choices, shuffleOn) {
    const n = choices.length;
    const idOrder = Array.from({ length: n }, (_, i) => i);
    if (!shuffleOn) return idOrder;
    const key = id + ':shuf';
    if (choiceOrderMap.has(key)) return choiceOrderMap.get(key);
    if (choices.some(opt => SUBSET_LETTER_RE.test(normStr(opt)))) {
      choiceOrderMap.set(key, idOrder);
      return idOrder;
    }
    const free = [], pinned = [];
    for (let i = 0; i < n; i++) {
      if (PIN_BOTTOM_RE.test(normStr(choices[i]))) pinned.push(i);
      else free.push(i);
    }
    const ord = free.length > 1 ? [...shuffleArr(free), ...pinned] : idOrder;
    choiceOrderMap.set(key, ord);
    return ord;
  }

  function renderFormulaRef(fids) {
    const map = window.QuizMFormulas || {};
    const valid = (fids || []).filter(fid => map[fid]);
    if (!valid.length) return '';
    const inner = valid.map(fid => {
      const f = map[fid];
      const label = f.title.includes('·') ? f.title.slice(f.title.indexOf('·') + 1).trim() : f.title;
      return `<div class="qm-ref-item">
        <b>${label}</b>
        <p>${f.formula.split(' • ').join('<br>')}</p>
        <a target="_blank" rel="noopener" href="quiz/formulas.html#${fid}" data-a4-ref="${fid}">${fid === 'sat' ? 'Cơ sở mô hình' : 'Xem chứng minh'}</a>
      </div>`;
    }).join('');
    return `<details class="qm-reference"><summary>Công thức</summary>${inner}</details>`;
  }

  function renderDiagramHtml(filename, title) {
    if (!filename) return '';
    return `<a class="qm-eb-link" href="diagrams/${filename}" target="_blank" rel="noopener" title="Bấm để mở hình phóng to ở tab mới"><img class="qm-eb-img" src="diagrams/${filename}" alt="Sơ đồ 2D · ${esc(title || '')}" loading="lazy"><span>Bấm vào hình để mở kích thước lớn (đối chiếu đại lượng &amp; công thức)</span></a>`;
  }

  const CONSTS_HTML = `
    <details class="qm-consts">
      <summary>Hằng số &amp; quy ước đơn vị (300 K)</summary>
      <div>
        300 K · q = 1,6 × 10⁻¹⁹ C · V<sub>T</sub> = 0,0259 V · ε₀ = 8,85 × 10⁻¹⁴ F/cm<br>
        Si / GaAs · ε<sub>r</sub> = 11,7 / 13,1 · n<sub>i</sub> = 1,5 × 10¹⁰ / 1,8 × 10⁶ cm⁻³ · Si có N<sub>c</sub> = 2,8 × 10¹⁹ cm⁻³ và χ = 4,01 V.<br>
        Nồng độ tính theo cm⁻³, độ linh động theo cm²/(V·s). Sai số chấm số cho phép 1%.
      </div>
    </details>`;

  // =========================================================================
  // TRẠNG THÁI CHUNG CHO 3 CHẾ ĐỘ (mcq | essay | exam)
  // =========================================================================
  const MCQ_PAGE_SIZE = 30;

  let activeSection = 'mcq'; // 'mcq' | 'essay' | 'exam'
  let railOpen = false;

  // State Phần 1: Trắc nghiệm 300 câu
  const mcqState = {
    week: 'all',        // 'all' | '9'..'15'
    type: 'all',        // 'all' | 'theory' | 'calc'
    status: 'all',      // 'all' | 'unseen' | 'wrong'
    view: 'focus',      // 'focus' | 'list'
    shuffled: false,
    shuffleOpts: false,
    search: '',
    pool: [],
    curIdx: 0,
    page: 0,
    openExp: new Set(),
  };

  // State Phần 2: Tự luận (Tuần 9–15 + Tuần đặc biệt 20 câu)
  const essayState = {
    week: 'all',        // 'all' | '9'..'15' | 'special'
    kind: '',           // '' | 'choice' | 'number'
    onlyUnsolved: false,
    currentKey: null,
    openSol: new Set(),
    hintCount: {},      // sp.id -> số gợi ý đã mở
    openSpecialSol: new Set(),
  };

  // State Phần 3: Đề thi thử
  const examState = {
    preset: '8+3',      // '8+3' (8 TN + 2 TT + 1 PH) | '8+4' (8 TN + 3 TT + 1 PH)
    durationMin: 60,    // 60 | 90 | 0 (không giới hạn)
    active: null,       // { id, preset, durationMin, leftSec, timerId, submitted, mcqs, cores, special, mcqPicks, coreVals, notes, spRubric, curAnchor }
  };

  function stopExamTimer() {
    if (examState.active?.timerId) {
      clearInterval(examState.active.timerId);
      examState.active.timerId = null;
    }
  }

  function clearAllSessionWrong(keepMcqId = null, keepEssayKey = null, keepSpId = null) {
    for (const id of Object.keys(mcqSessionWrong)) {
      if (id !== keepMcqId) { delete mcqSessionWrong[id]; mcqState.openExp.delete(id); }
    }
    let essayPartialSaved = false;
    for (const k of Object.keys(essaySessionWrong)) {
      if (k !== keepEssayKey) {
        const prev = essaySessionWrong[k];
        if (prev?.keptValues?.some(Boolean)) {
          essaySaved[k] = { values: prev.keptValues, submitted: false, right: false };
          essayPartialSaved = true;
        } else if (essaySaved[k] && !essaySaved[k].submitted) {
          delete essaySaved[k];
          essayPartialSaved = true;
        }
        delete essaySessionWrong[k];
        essayState.openSol.delete(k);
      }
    }
    if (essayPartialSaved) saveJSON(STORE_ESSAY, essaySaved);
    for (const id of Object.keys(specialCheckWrong)) {
      if (id !== keepSpId) delete specialCheckWrong[id];
    }
  }

  // =========================================================================
  // PHẦN 1: TRẮC NGHIỆM (300 CÂU TUẦN 9–15)
  // =========================================================================
  function rebuildMcqPool(keepOrder = true) {
    clearAllSessionWrong();
    if (!keepOrder) choiceOrderMap.clear();
    let list = getMcqs().slice();
    if (mcqState.week !== 'all') list = list.filter(q => q.week === Number(mcqState.week));
    if (mcqState.type !== 'all') list = list.filter(q => q.type === mcqState.type);
    if (mcqState.status === 'unseen') list = list.filter(q => !mcqSaved[q.id]?.ok);
    else if (mcqState.status === 'wrong') list = list.filter(q => wrongPool.has(q.id));
    if (mcqState.search.trim()) {
      const kw = normStr(mcqState.search.trim());
      list = list.filter(q =>
        normStr(q.title).includes(kw) ||
        normStr(q.prompt).includes(kw) ||
        (q.choices || []).some(c => normStr(c).includes(kw))
      );
    }
    if (mcqState.shuffled) list = shuffleArr(list);
    mcqState.pool = list;
    mcqState.curIdx = 0;
    mcqState.page = 0;
  }

  function renderMcqCard(q, num, isFocus) {
    const order = getOptOrder(q.id, q.choices, mcqState.shuffleOpts);
    const st = mcqSaved[q.id] || mcqSessionWrong[q.id] || null;
    const locked = !!st;
    const expOpen = mcqState.openExp.has(q.id);
    const inWrong = wrongPool.has(q.id);

    const choicesHtml = order.map((origIdx, dispIdx) => {
      let cls = 'qm-choice';
      if (locked) {
        if (origIdx === q.answer) cls += ' qm-good';
        else if (st.picked === origIdx) cls += ' qm-bad';
      }
      return `<button type="button" class="${cls}" data-mcq-pick="${q.id}" data-orig="${origIdx}" ${locked ? 'disabled' : ''}>
        <span class="qm-letter">${LETTERS[dispIdx]}</span>
        <span class="qm-choice-text">${wrapMath(q.choices[origIdx])}</span>
      </button>`;
    }).join('');

    const ansDisp = LETTERS[order.indexOf(q.answer)];
    const typeLbl = q.type === 'calc' ? 'Tính nhanh' : 'Lý thuyết';
    const refHtml = renderFormulaRef(q.formulaKeys);

    const statusHtml = locked ? `
      <div class="qm-result-row">
        <span class="qm-status ${st.ok ? 'qm-ok' : 'qm-bad'}">${st.ok ? `✓ Chính xác · Đáp án ${ansDisp}` : `✗ Chưa đúng · Đáp án ${ansDisp} (đã thêm vào Ôn câu sai — rời câu sẽ tự xóa đáp án sai)`}</span>
        <button type="button" class="qm-explain" data-mcq-exp="${q.id}" aria-expanded="${expOpen ? 'true' : 'false'}">${expOpen ? 'Ẩn giải thích' : 'Giải thích'}</button>
      </div>` : '';

    const solHtml = (locked && expOpen) ? `
      <div class="qm-solution">
        <h3>Giải thích</h3>
        <p>${wrapMath(q.explain)}</p>
        ${renderDiagramHtml(q.diagram, q.title)}
      </div>` : '';

    return `
      <article class="qm-card ${isFocus ? 'qm-card-focus' : ''}" data-mcq-id="${q.id}">
        <div class="qm-question">
          <div class="qm-card-head">
            <span class="qm-code">TN ${num}</span>
            <span class="qm-card-title">${esc(q.title)}</span>
            <span class="qm-tag">Tuần ${q.week}</span>
            <span class="qm-tag ${q.type === 'calc' ? 'qm-tag-calc' : 'qm-tag-th'}">${typeLbl}</span>
            ${inWrong ? `<span class="qm-tag qm-tag-wrong">Từng sai</span>` : ''}
            ${locked ? `<button type="button" class="qm-retry" data-mcq-retry="${q.id}">Làm lại</button>` : ''}
          </div>
          <p class="qm-prompt">${wrapMath(q.prompt)}</p>
          <div class="qm-choices" role="group" aria-label="Phương án câu ${num}">${choicesHtml}</div>
        </div>
        ${refHtml ? `<div class="qm-helpers">${refHtml}</div>` : ''}
        ${statusHtml}
        ${solHtml}
      </article>`;
  }

  function renderMcqMode(railEl, pageEl) {
    const all = getMcqs();
    if (!mcqState.pool.length && !mcqState.search && mcqState.week === 'all' && mcqState.type === 'all' && mcqState.status === 'all') {
      rebuildMcqPool();
    }
    const list = mcqState.pool;
    const total = list.length;
    const isFocus = mcqState.view === 'focus';

    mcqState.curIdx = Math.max(0, Math.min(Math.max(0, total - 1), mcqState.curIdx));
    const totalPages = Math.max(1, Math.ceil(total / MCQ_PAGE_SIZE));
    if (isFocus) mcqState.page = Math.floor(mcqState.curIdx / MCQ_PAGE_SIZE);
    else if (mcqState.page >= totalPages) mcqState.page = totalPages - 1;

    const startIdx = mcqState.page * MCQ_PAGE_SIZE;
    const endIdx = Math.min(total, startIdx + MCQ_PAGE_SIZE);
    const pageItems = list.slice(startIdx, endIdx);

    const okTotal = all.filter(q => mcqSaved[q.id]?.ok).length;
    const wrongTotal = all.filter(q => wrongPool.has(q.id)).length;

    // Rail
    let railHtml = `<div class="qm-rgrp">Trang ${mcqState.page + 1}/${totalPages} (${total ? startIdx + 1 : 0}–${endIdx})</div>`;
    pageItems.forEach((q, idx) => {
      const gIdx = startIdx + idx;
      let cls = 'qm-rb';
      if (mcqSaved[q.id]?.ok) cls += ' qm-ok';
      else if (mcqSessionWrong[q.id] || wrongPool.has(q.id)) cls += ' qm-bad';
      if (isFocus && gIdx === mcqState.curIdx) cls += ' qm-cur';
      railHtml += `<button type="button" class="${cls}" data-mcq-jump="${gIdx}" title="Câu ${gIdx + 1} · Tuần ${q.week} · ${esc(q.title)}">${gIdx + 1}</button>`;
    });
    railEl.innerHTML = railHtml;

    const weekOpts = `<option value="all" ${mcqState.week === 'all' ? 'selected' : ''}>Tất cả tuần 9–15 (${all.length})</option>` +
      essayWeekIds.map(w => {
        const cnt = all.filter(q => q.week === w).length;
        return `<option value="${w}" ${mcqState.week === String(w) ? 'selected' : ''}>Tuần ${w} · ${WEEK_NAMES[w]} (${cnt})</option>`;
      }).join('');

    const pageOpts = totalPages > 1
      ? Array.from({ length: totalPages }, (_, i) => `<option value="${i}" ${i === mcqState.page ? 'selected' : ''}>Trang ${i + 1}/${totalPages} (${i * MCQ_PAGE_SIZE + 1}–${Math.min(total, (i + 1) * MCQ_PAGE_SIZE)})</option>`).join('')
      : '';

    const toolsHtml = `
      <div class="qm-tools qm-tools-mcq">
        <select id="qm-mcq-week" aria-label="Lọc tuần trắc nghiệm">${weekOpts}</select>
        <select id="qm-mcq-type" aria-label="Lọc dạng câu">
          <option value="all" ${mcqState.type === 'all' ? 'selected' : ''}>Lý thuyết &amp; Tính nhanh</option>
          <option value="theory" ${mcqState.type === 'theory' ? 'selected' : ''}>Chỉ Lý thuyết</option>
          <option value="calc" ${mcqState.type === 'calc' ? 'selected' : ''}>Chỉ Tính nhanh</option>
        </select>
        <div class="qm-seg">
          <button type="button" data-mcq-status="all" aria-pressed="${mcqState.status === 'all'}">Tất cả</button>
          <button type="button" data-mcq-status="unseen" aria-pressed="${mcqState.status === 'unseen'}">Chưa đúng</button>
          <button type="button" data-mcq-status="wrong" class="${wrongTotal ? 'qm-btn-warn' : ''}" aria-pressed="${mcqState.status === 'wrong'}">Ôn câu sai (${wrongTotal})</button>
        </div>
        <div class="qm-seg">
          <button type="button" data-mcq-view="focus" aria-pressed="${isFocus}">Từng câu</button>
          <button type="button" data-mcq-view="list" aria-pressed="${!isFocus}">Danh sách</button>
        </div>
        <button type="button" id="qm-mcq-shuf" aria-pressed="${mcqState.shuffled}">Xáo câu</button>
        <button type="button" id="qm-mcq-shufopt" aria-pressed="${mcqState.shuffleOpts}">Đảo A–D</button>
        <input type="search" id="qm-mcq-search" class="qm-search" value="${esc(mcqState.search)}" placeholder="Tìm từ khóa...">
        <output class="qm-score"><b>${okTotal}</b>/${all.length} đúng</output>
        <button type="button" id="qm-mcq-reset" title="Xóa tiến độ 300 câu trắc nghiệm">Xoá</button>
      </div>
      ${CONSTS_HTML}`;

    let bodyHtml = '';
    if (!total) {
      bodyHtml = `<div class="qm-empty">
        <p>${mcqState.status === 'wrong' ? 'Tuyệt vời — bạn không còn câu trắc nghiệm sai nào cần ôn lại!' : 'Không có câu hỏi nào khớp bộ lọc hiện tại.'}</p>
        <button type="button" class="qm-primary" id="qm-mcq-clear-flt">Hiện tất cả câu hỏi</button>
      </div>`;
    } else if (isFocus) {
      const q = list[mcqState.curIdx];
      bodyHtml = `
        <div class="qm-mcq-focus-wrap">
          <div class="qm-focus-bar">
            <span class="qm-focus-pos">Câu <b>${mcqState.curIdx + 1}</b> / ${total}</span>
            <div class="qm-focus-nav">
              ${pageOpts ? `<select class="qm-page-sel" aria-label="Chọn trang">${pageOpts}</select>` : ''}
              <button type="button" id="qm-mcq-prev" ${mcqState.curIdx <= 0 ? 'disabled' : ''}>← Câu trước</button>
              <button type="button" class="qm-primary" id="qm-mcq-next" ${mcqState.curIdx >= total - 1 ? 'disabled' : ''}>Câu tiếp →</button>
            </div>
          </div>
          ${renderMcqCard(q, mcqState.curIdx + 1, true)}
          <div class="qm-kbd-hint">Phím tắt: <kbd>1</kbd>–<kbd>4</kbd> / <kbd>A</kbd>–<kbd>D</kbd> chọn đáp án · <kbd>←</kbd> <kbd>→</kbd> chuyển câu · <kbd>F</kbd> bật/tắt tờ Công thức A4 · Đáp án sai tự xóa khi chuyển câu và lưu vào <b>Ôn câu sai</b>.</div>
        </div>`;
    } else {
      const pager = total > MCQ_PAGE_SIZE ? `
        <div class="qm-pager">
          <span>Hiển thị câu <b>${startIdx + 1}–${endIdx}</b> / ${total}</span>
          <div class="qm-focus-nav">
            <button type="button" data-mcq-pg="prev" ${mcqState.page <= 0 ? 'disabled' : ''}>← Trang trước</button>
            <select class="qm-page-sel" aria-label="Chọn trang">${pageOpts}</select>
            <button type="button" data-mcq-pg="next" ${mcqState.page >= totalPages - 1 ? 'disabled' : ''}>Trang sau →</button>
          </div>
        </div>` : '';
      bodyHtml = `${pager}<div class="qm-list">${pageItems.map((q, i) => renderMcqCard(q, startIdx + i + 1, false)).join('')}</div>${pager}`;
    }

    pageEl.innerHTML = toolsHtml + bodyHtml;
    const tb = dialog.querySelector('#qm-mcq-thumb');
    if (tb) {
      const showThumb = isFocus && total > 0;
      tb.hidden = !showThumb;
      if (showThumb) {
        tb.querySelector('[data-mcq-thumb-prev]').disabled = mcqState.curIdx <= 0;
        tb.querySelector('[data-mcq-thumb-next]').disabled = mcqState.curIdx >= total - 1;
        tb.querySelector('[data-mcq-thumb-rail]').textContent = `${mcqState.curIdx + 1} / ${total}`;
      }
    }

    // Bind events
    pageEl.querySelector('#qm-mcq-week')?.addEventListener('change', e => { mcqState.week = e.target.value; rebuildMcqPool(); render(); });
    pageEl.querySelector('#qm-mcq-type')?.addEventListener('change', e => { mcqState.type = e.target.value; rebuildMcqPool(); render(); });
    pageEl.querySelectorAll('[data-mcq-status]').forEach(b => b.onclick = () => { mcqState.status = b.dataset.mcqStatus; rebuildMcqPool(); render(); });
    pageEl.querySelectorAll('[data-mcq-view]').forEach(b => b.onclick = () => {
      clearAllSessionWrong();
      mcqState.view = b.dataset.mcqView;
      render();
    });
    pageEl.querySelector('#qm-mcq-shuf')?.addEventListener('click', () => { mcqState.shuffled = !mcqState.shuffled; rebuildMcqPool(); render(); });
    pageEl.querySelector('#qm-mcq-shufopt')?.addEventListener('click', () => { mcqState.shuffleOpts = !mcqState.shuffleOpts; choiceOrderMap.clear(); render(); });
    const srch = pageEl.querySelector('#qm-mcq-search');
    if (srch) {
      srch.addEventListener('input', () => {
        mcqState.search = srch.value;
        rebuildMcqPool();
        render(false);
        const s2 = dialog.querySelector('#qm-mcq-search');
        if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
      });
    }
    pageEl.querySelector('#qm-mcq-clear-flt')?.addEventListener('click', () => {
      mcqState.week = 'all'; mcqState.type = 'all'; mcqState.status = 'all'; mcqState.search = '';
      rebuildMcqPool(); render();
    });
    pageEl.querySelector('#qm-mcq-reset')?.addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ tiến độ & danh sách câu sai của phần Trắc nghiệm (300 câu)?')) return;
      mcqSaved = {};
      wrongPool.clear();
      clearAllSessionWrong();
      saveJSON(STORE_MCQ, mcqSaved);
      saveJSON(STORE_WRONG, []);
      rebuildMcqPool();
      render();
    });
    const goMcqPrev = () => {
      if (mcqState.curIdx > 0) { clearAllSessionWrong(); mcqState.curIdx--; render(); return true; }
      return false;
    };
    const goMcqNext = () => {
      if (mcqState.curIdx < total - 1) { clearAllSessionWrong(); mcqState.curIdx++; render(); return true; }
      return false;
    };
    pageEl.querySelector('#qm-mcq-prev')?.addEventListener('click', goMcqPrev);
    pageEl.querySelector('#qm-mcq-next')?.addEventListener('click', goMcqNext);
    const tbBind = dialog.querySelector('#qm-mcq-thumb');
    if (tbBind) {
      tbBind.querySelector('[data-mcq-thumb-prev]').onclick = goMcqPrev;
      tbBind.querySelector('[data-mcq-thumb-next]').onclick = goMcqNext;
      tbBind.querySelector('[data-mcq-thumb-rail]').onclick = () => {
        railOpen = !railOpen;
        dialog.querySelector('#qm-rail')?.classList.toggle('open', railOpen);
      };
      tbBind.querySelector('[data-mcq-thumb-a4]').onclick = () => toggleA4Pane();
    }

    // Vuốt trái/phải mượt ở chế độ Từng câu (Trắc nghiệm 300 câu)
    const focusWrap = pageEl.querySelector('.qm-mcq-focus-wrap');
    if (isFocus && focusWrap) {
      let sx = 0, sy = 0, locked = null, cardEl = null;
      const inHScroll = el => {
        for (let n = el; n && n !== focusWrap; n = n.parentElement) {
          if (n.scrollWidth > n.clientWidth + 4) {
            const ov = getComputedStyle(n).overflowX;
            if (ov === 'auto' || ov === 'scroll') return true;
          }
        }
        return false;
      };
      const resetCard = () => {
        if (!cardEl) return;
        cardEl.style.transition = 'transform .18s ease, opacity .18s ease';
        cardEl.style.transform = '';
        cardEl.style.opacity = '';
        cardEl = null;
      };
      focusWrap.addEventListener('touchstart', e => {
        if (e.touches.length !== 1 || railOpen || a4Open) return;
        if (e.target.closest?.('input,textarea,select,[contenteditable],.qm-thumb-bar')) return;
        const x = e.touches[0].clientX;
        if (x < 24 || x > window.innerWidth - 24) return;
        if (inHScroll(e.target)) return;
        sx = x; sy = e.touches[0].clientY; locked = null;
        cardEl = focusWrap.querySelector('.qm-card-focus');
        if (cardEl) cardEl.style.transition = 'none';
      }, { passive: true });
      focusWrap.addEventListener('touchmove', e => {
        if (!sx || e.touches.length !== 1 || !cardEl) return;
        const dx = e.touches[0].clientX - sx;
        const dy = e.touches[0].clientY - sy;
        if (locked === null) {
          if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
          locked = Math.abs(dx) > Math.abs(dy) * 1.35 ? 'h' : 'v';
        }
        if (locked !== 'h') return;
        const atEdge = (dx > 0 && mcqState.curIdx <= 0) || (dx < 0 && mcqState.curIdx >= total - 1);
        const shift = atEdge ? dx * 0.22 : Math.max(-130, Math.min(130, dx * 0.65));
        cardEl.style.transform = `translateX(${shift}px)`;
        cardEl.style.opacity = String(Math.max(0.55, 1 - Math.abs(shift) / 340));
      }, { passive: true });
      focusWrap.addEventListener('touchend', e => {
        if (!sx || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        sx = 0; sy = 0;
        const wasH = locked === 'h';
        locked = null;
        if (wasH && Math.abs(dx) >= 54 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          cardEl = null;
          if (dx < 0) goMcqNext(); else goMcqPrev();
        } else {
          resetCard();
        }
      }, { passive: true });
      focusWrap.addEventListener('touchcancel', () => { sx = 0; sy = 0; locked = null; resetCard(); }, { passive: true });
    }
    pageEl.querySelectorAll('[data-mcq-pg]').forEach(b => b.onclick = () => {
      clearAllSessionWrong();
      mcqState.page += b.dataset.mcqPg === 'next' ? 1 : -1;
      mcqState.curIdx = mcqState.page * MCQ_PAGE_SIZE;
      render();
    });
    pageEl.querySelectorAll('.qm-page-sel').forEach(sel => sel.onchange = () => {
      clearAllSessionWrong();
      mcqState.page = Number(sel.value);
      mcqState.curIdx = mcqState.page * MCQ_PAGE_SIZE;
      render();
    });

    railEl.querySelectorAll('[data-mcq-jump]').forEach(b => b.onclick = () => {
      clearAllSessionWrong();
      const idx = Number(b.dataset.mcqJump);
      railOpen = false;
      if (isFocus) {
        mcqState.curIdx = idx;
        render();
      } else {
        dialog.querySelector('#qm-rail')?.classList.remove('open');
        const q = list[idx];
        pageEl.querySelector(`[data-mcq-id="${q?.id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    const visibleList = isFocus && total ? [list[mcqState.curIdx]] : pageItems;
    const visibleMap = new Map(visibleList.map((q, i) => [q.id, { q, num: isFocus ? mcqState.curIdx + 1 : startIdx + i + 1 }]));

    function updateMcqScoreAndRail(ids) {
      const done = getMcqs().filter(q => mcqSaved[q.id]?.ok).length;
      const sc = pageEl.querySelector('.qm-score');
      if (sc) sc.innerHTML = `Đúng <b>${done}</b>/${getMcqs().length} · Sai Pool <b>${wrongPool.size}</b>`;
      ids.forEach(id => {
        const rb = railEl.querySelector(`[data-mcq-jump][data-mcq-id="${id}"]`) ||
          (() => { const idx = list.findIndex(x => x.id === id); return idx >= 0 ? railEl.querySelector(`[data-mcq-jump="${idx}"]`) : null; })();
        if (!rb) return;
        rb.classList.remove('qm-ok', 'qm-bad');
        if (mcqSaved[id]?.ok) rb.classList.add('qm-ok');
        else if (mcqSessionWrong[id] || wrongPool.has(id)) rb.classList.add('qm-bad');
      });
    }

    function bindMcqCard(card) {
      if (!card) return;
      card.querySelectorAll('[data-mcq-pick]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.mcqPick;
        const orig = Number(btn.dataset.orig);
        const entry = visibleMap.get(id);
        const q = entry?.q;
        if (!q || mcqSaved[id]?.ok || mcqSessionWrong[id]) return;
        const prevWrong = Object.keys(mcqSessionWrong).filter(k => k !== id);
        clearAllSessionWrong(id);
        const ok = orig === q.answer;
        if (ok) {
          mcqSaved[id] = { picked: orig, ok: true };
          delete mcqSessionWrong[id];
          wrongPool.delete(id);
          mcqState.openExp.add(id);
        } else {
          mcqSessionWrong[id] = { picked: orig, ok: false };
          wrongPool.add(id);
          mcqState.openExp.add(id);
        }
        saveJSON(STORE_MCQ, mcqSaved);
        saveJSON(STORE_WRONG, [...wrongPool]);
        prevWrong.forEach(refreshMcqCard);
        refreshMcqCard(id);
        updateMcqScoreAndRail([...prevWrong, id]);
      });

      card.querySelectorAll('[data-mcq-exp]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.mcqExp;
        if (mcqState.openExp.has(id)) mcqState.openExp.delete(id);
        else mcqState.openExp.add(id);
        refreshMcqCard(id);
      });

      card.querySelectorAll('[data-mcq-retry]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.mcqRetry;
        delete mcqSaved[id];
        delete mcqSessionWrong[id];
        mcqState.openExp.delete(id);
        saveJSON(STORE_MCQ, mcqSaved);
        refreshMcqCard(id);
        updateMcqScoreAndRail([id]);
      });

      card.querySelectorAll('details.qm-reference').forEach(d => {
        d.addEventListener('toggle', () => {
          if (d.open && d.dataset.mjDone !== '1') { d.dataset.mjDone = '1'; typeset(d); }
        });
      });
    }

    function refreshMcqCard(id) {
      const entry = visibleMap.get(id);
      const oldCard = pageEl.querySelector(`.qm-card[data-mcq-id="${CSS.escape(id)}"]`);
      if (!entry || !oldCard) return;
      const tmp = document.createElement('div');
      tmp.innerHTML = renderMcqCard(entry.q, entry.num, isFocus).trim();
      const newCard = tmp.firstElementChild;
      if (!newCard) return;
      oldCard.replaceWith(newCard);
      bindMcqCard(newCard);
      typesetCard(newCard);
    }

    pageEl.querySelectorAll('.qm-card[data-mcq-id]').forEach(bindMcqCard);
    typesetVisible(pageEl);
  }

  // =========================================================================
  // PHẦN 2: TỰ LUẬN (TUẦN 9–15 TRỌNG TÂM + TUẦN ĐẶC BIỆT 20 CÂU PHÂN HÓA)
  // =========================================================================
  function getEssayAllItems() {
    const out = [];
    for (const w of essayWeekIds) {
      (weeks[w]?.items || []).forEach((task, i) => {
        out.push({ kind: 'core', key: `${w}-${i}`, week: w, index: i, code: `${w}.${i + 1}`, task });
      });
    }
    getSpecials().forEach((sp, i) => {
      out.push({ kind: 'special', key: sp.id, week: 'special', origWeek: sp.week, index: i, code: `ĐB.${i + 1}`, sp });
    });
    return out;
  }

  function isSpecialDone(sp) {
    const st = specialSaved[sp.id];
    if (!st) return false;
    const rubric = sp.rubric || [];
    const totalPt = rubric.reduce((s, r) => s + (r.point || 0), 0);
    const gotPt = rubric.reduce((s, r, i) => s + (st.rubric?.[i] ? (r.point || 0) : 0), 0);
    return Boolean(st.done || (totalPt > 0 && gotPt >= totalPt * 0.75));
  }

  function renderCoreEssayCard(item) {
    const { key, code, task } = item;
    const st = essaySessionWrong[key] || essaySaved[key] || null;
    const submitted = !!st?.submitted;
    const solOpen = essayState.openSol.has(key);

    const symData = window.QuizMSymbols?.[key];
    const renderSymGroup = (heading, items, isAsk = false) => items?.length
      ? `<div class="qm-sym-group${isAsk ? ' qm-sym-ask' : ''}">
          <h4>${heading}</h4>
          <dl class="qm-sym-list">${items.map(it => `<div class="qm-sym-item">
            <dt><span class="qm-sym-code">${it.sym}</span>${it.unit && it.unit !== '—' ? `<span class="qm-sym-unit">${it.unit}</span>` : ''}</dt>
            <dd><b class="qm-sym-name">${it.name}</b><p>${wrapMath(it.desc)}</p></dd>
          </div>`).join('')}</dl>
        </div>`
      : '';
    const symbolsHtml = symData
      ? `<details class="qm-symbols"><summary>Chú thích ký hiệu</summary>
          ${renderSymGroup(symData.askTitle || 'Đại lượng cần tính', symData.ask, true)}
          ${renderSymGroup('Ký hiệu trong đề &amp; công thức', symData.ctx, false)}
        </details>`
      : '';

    let controlsHtml = '';
    let rightCount = 0;
    if (task.choices) {
      const picked = st?.values?.[0];
      controlsHtml = `<div class="qm-choices" role="group" aria-label="Phương án bài ${code}">
        ${task.choices.map((c, idx) => {
          let cls = 'qm-choice';
          if (submitted) {
            if (idx === task.answer) cls += ' qm-good';
            else if (picked === String(idx)) cls += ' qm-bad';
          }
          return `<button type="button" class="${cls}" data-core-choice="${key}" data-idx="${idx}" ${submitted ? 'disabled' : ''}>
            <span class="qm-letter">${LETTERS[idx]}</span>
            <span class="qm-choice-text">${wrapMath(c)}</span>
          </button>`;
        }).join('')}
      </div>`;
    } else {
      controlsHtml = `<div class="qm-fields">
        ${task.fields.map((f, idx) => {
          const valStr = st?.values?.[idx] ?? '';
          let cls = 'qm-field';
          let note = '';
          if (submitted) {
            const tol = Math.max(Math.abs(f.value) * 0.01, 1e-12);
            const ok = Math.abs(parseNumber(valStr) - f.value) <= tol;
            cls += ok ? ' qm-good' : ' qm-bad';
            note = (ok ? 'Đúng · ' : 'Đáp án · ') + formatExpected(f.value);
            if (ok) rightCount++;
          } else if (valStr !== '') {
            const tol = Math.max(Math.abs(f.value) * 0.01, 1e-12);
            if (Math.abs(parseNumber(valStr) - f.value) <= tol) {
              cls += ' qm-good';
              note = 'Đã đúng';
            }
          }
          return `<label class="${cls}">
            <span class="qm-flabel">${formatLabel(f.label)}</span>
            <input type="text" data-core-input="${key}" data-fidx="${idx}" value="${esc(valStr)}" maxlength="60" autocomplete="off" spellcheck="false" inputmode="decimal" placeholder="Nhập số" ${submitted ? 'disabled' : ''}>
            <small class="qm-fnote">${note}</small>
          </label>`;
        }).join('')}
      </div>
      ${submitted ? '' : `<div class="qm-check-row">
        <button type="button" class="qm-primary" data-core-check="${key}">Kiểm tra</button>
        <span class="qm-tip">Nhập số như 1,25 hoặc 2.5e-6 · Sai số 1%</span>
      </div>`}`;
    }

    const resultHtml = submitted ? `
      <div class="qm-result-row">
        <span class="qm-status ${st.right ? 'qm-ok' : 'qm-bad'}">${st.right ? '✓ Chính xác' : '✗ Chưa đúng (rời câu sẽ tự xóa đáp án sai)'}${task.fields ? ` · ${rightCount}/${task.fields.length} ô đúng` : ` · Đáp án ${LETTERS[task.answer]}`}</span>
        <button type="button" class="qm-explain" data-core-exp="${key}" aria-expanded="${solOpen ? 'true' : 'false'}">${solOpen ? 'Ẩn giải thích' : 'Giải thích'}</button>
      </div>` : '';

    const solHtml = (submitted && solOpen) ? `
      <div class="qm-solution">
        <h3>Bản chất</h3>
        <p>${wrapMath(task.idea)}</p>
        ${task.lesson ? `<button type="button" class="qm-lesson-link" data-jump-core="${key}">Xem bài học: ${esc(task.lesson.label)}</button>` : ''}
        <h3>Giải</h3>
        <ol>${task.steps.map(s => '<li>' + wrapMath(s) + '</li>').join('')}</ol>
        ${renderDiagramHtml(task.diagram, task.title)}
      </div>` : '';

    return `
      <article class="qm-card" data-key="${key}" id="essay-card-${key}" tabindex="-1">
        <div class="qm-question">
          <div class="qm-card-head">
            <span class="qm-code">${code}</span>
            <span class="qm-card-title">${esc(task.title)}</span>
            <span class="qm-tag">${task.choices ? 'Trắc nghiệm' : `Điền số · ${task.fields.length} ô`}</span>
            ${submitted ? `<button type="button" class="qm-retry" data-core-retry="${key}">Làm lại</button>` : ''}
          </div>
          <p class="qm-prompt">${wrapMath(task.prompt)}</p>
          ${controlsHtml}
          <div class="qm-error" data-core-err="${key}" role="alert"></div>
        </div>
        <div class="qm-helpers">
          ${renderFormulaRef(task.formulas)}
          ${symbolsHtml}
        </div>
        ${resultHtml}
        ${solHtml}
      </article>`;
  }

  function renderSpecialCard(item) {
    const { code, sp } = item;
    const st = specialSaved[sp.id] || {};
    const hints = sp.hints || [];
    const shownHints = essayState.hintCount[sp.id] || 0;
    const solOpen = essayState.openSpecialSol.has(sp.id);
    const done = isSpecialDone(sp);

    const rubric = sp.rubric || [];
    const totalPt = rubric.reduce((s, r) => s + (r.point || 0), 0);
    const gotPt = rubric.reduce((s, r, i) => s + (st.rubric?.[i] ? (r.point || 0) : 0), 0);

    const hintsHtml = shownHints > 0 ? `
      <div class="qm-sp-hints">
        ${hints.slice(0, shownHints).map((h, i) => `<div class="qm-sp-hint-item"><b>Gợi ý ${i + 1}:</b> ${wrapMath(h)}</div>`).join('')}
      </div>` : '';

    // Quick verification check (optional)
    let checkHtml = '';
    if (sp.check && Array.isArray(sp.check.choices)) {
      const ckSt = st.checkOk ? { picked: sp.check.answer, ok: true } : (specialCheckWrong[sp.id] || null);
      const ckLocked = !!ckSt;
      checkHtml = `
        <div class="qm-sp-check">
          <div class="qm-sp-check-h">Kiểm chứng nhanh kết quả phân tích:</div>
          <p class="qm-sp-check-p">${wrapMath(sp.check.prompt)}</p>
          <div class="qm-choices">
            ${sp.check.choices.map((c, idx) => {
              let cls = 'qm-choice';
              if (ckLocked) {
                if (idx === sp.check.answer) cls += ' qm-good';
                else if (ckSt.picked === idx) cls += ' qm-bad';
              }
              return `<button type="button" class="${cls}" data-sp-check="${sp.id}" data-idx="${idx}" ${ckLocked ? 'disabled' : ''}>
                <span class="qm-letter">${LETTERS[idx]}</span>
                <span class="qm-choice-text">${wrapMath(c)}</span>
              </button>`;
            }).join('')}
          </div>
          ${ckLocked ? `<div class="qm-status ${ckSt.ok ? 'qm-ok' : 'qm-bad'}" style="margin-top:6px">${ckSt.ok ? '✓ Khớp đúng biểu thức phân tích!' : '✗ Chưa khớp — kiểm tra lại bước biến đổi (rời bài sẽ xóa lựa chọn sai)'}</div>` : ''}
        </div>`;
    }

    const solHtml = solOpen ? `
      <div class="qm-solution qm-sp-sol">
        <h3>Trả lời tự luận chi tiết</h3>
        <div class="qm-sp-sol-body">${wrapMath(sp.solution)}</div>
        ${renderDiagramHtml(sp.diagram, sp.title)}
        ${rubric.length ? `
          <div class="qm-rubric">
            <div class="qm-rubric-head">
              <b>Tự chấm theo biểu điểm (${gotPt.toFixed(2)} / ${totalPt.toFixed(2)} điểm)</b>
              <button type="button" class="qm-retry" data-sp-markdone="${sp.id}">${done ? '✓ Đã thành thạo' : 'Đánh dấu đã nắm vững'}</button>
            </div>
            ${rubric.map((r, i) => `
              <label class="qm-rubric-row">
                <input type="checkbox" data-sp-rubric="${sp.id}" data-ridx="${i}" ${st.rubric?.[i] ? 'checked' : ''}>
                <span class="qm-rubric-pt">+${r.point}đ</span>
                <span>${wrapMath(r.text)}</span>
              </label>`).join('')}
          </div>` : ''}
      </div>` : '';

    return `
      <article class="qm-card qm-card-special" data-key="${sp.id}" id="essay-card-${sp.id}" tabindex="-1">
        <div class="qm-question">
          <div class="qm-card-head">
            <span class="qm-code qm-code-sp">${code}</span>
            <span class="qm-card-title">${esc(sp.title)}</span>
            <span class="qm-tag">Tuần ${sp.week}</span>
            <span class="qm-tag qm-tag-sp">${esc(sp.tag || 'Phân hóa')}</span>
            ${done ? `<span class="qm-tag qm-tag-ok">✓ Đạt</span>` : ''}
          </div>
          <p class="qm-prompt">${wrapMath(sp.prompt)}</p>
          ${hintsHtml}
          <div class="qm-sp-actions">
            ${shownHints < hints.length ? `<button type="button" data-sp-hint="${sp.id}">💡 Gợi ý bước ${shownHints + 1}/${hints.length}</button>` : ''}
            ${shownHints > 0 ? `<button type="button" data-sp-hidehint="${sp.id}">Ẩn gợi ý</button>` : ''}
            <button type="button" class="qm-explain" data-sp-sol="${sp.id}" aria-expanded="${solOpen ? 'true' : 'false'}">${solOpen ? 'Ẩn lời giải &amp; biểu điểm' : 'Xem lời giải chứng minh'}</button>
          </div>
          ${checkHtml}
        </div>
        ${sp.formulaKeys?.length ? `<div class="qm-helpers">${renderFormulaRef(sp.formulaKeys)}</div>` : ''}
        ${solHtml}
      </article>`;
  }

  function renderEssayMode(railEl, pageEl) {
    const allItems = getEssayAllItems();
    const specials = getSpecials();

    // Left rail
    let railHtml = '';
    for (const w of essayWeekIds) {
      railHtml += `<div class="qm-rgrp">Tuần ${w}</div>`;
      (weeks[w]?.items || []).forEach((task, i) => {
        const key = `${w}-${i}`;
        const st = essaySessionWrong[key] || essaySaved[key];
        let cls = 'qm-rb';
        if (st?.submitted) cls += st.right ? ' qm-ok' : ' qm-bad';
        if (essayState.currentKey === key) cls += ' qm-cur';
        railHtml += `<button type="button" class="${cls}" data-essay-jump="${key}" data-essay-week="${w}" title="Bài ${w}.${i + 1} · ${esc(task.title)}">${i + 1}</button>`;
      });
    }
    if (specials.length) {
      railHtml += `<div class="qm-rgrp qm-rgrp-bonus">Đặc biệt · Phân hóa</div>`;
      specials.forEach((sp, i) => {
        const done = isSpecialDone(sp);
        let cls = 'qm-rb';
        if (done) cls += ' qm-ok';
        else if (specialCheckWrong[sp.id]) cls += ' qm-bad';
        if (essayState.currentKey === sp.id) cls += ' qm-cur';
        railHtml += `<button type="button" class="${cls}" data-essay-jump="${sp.id}" data-essay-week="special" title="ĐB.${i + 1} · Tuần ${sp.week} · ${esc(sp.title)}">${i + 1}</button>`;
      });
    }
    railEl.innerHTML = railHtml;

    // Filter visible items
    const visible = allItems.filter(it => {
      if (essayState.week === 'special' && it.kind !== 'special') return false;
      if (essayState.week !== 'all' && essayState.week !== 'special' && it.week !== Number(essayState.week)) return false;
      if (it.kind === 'core' && essayState.kind) {
        if (essayState.kind === 'choice' && !it.task.choices) return false;
        if (essayState.kind === 'number' && it.task.choices) return false;
      }
      if (essayState.onlyUnsolved) {
        if (it.kind === 'core' && essaySaved[it.key]?.right) return false;
        if (it.kind === 'special' && isSpecialDone(it.sp)) return false;
      }
      return true;
    });

    const coreDone = allItems.filter(it => it.kind === 'core' && essaySaved[it.key]?.right).length;
    const coreTotal = allItems.filter(it => it.kind === 'core').length;
    const spDone = specials.filter(isSpecialDone).length;

    const weekOpts = `
      <option value="all" ${essayState.week === 'all' ? 'selected' : ''}>Tất cả (Tuần 9–15 + Đặc biệt)</option>
      ${essayWeekIds.map(w => `<option value="${w}" ${essayState.week === String(w) ? 'selected' : ''}>Tuần ${w} · ${WEEK_NAMES[w]}</option>`).join('')}
      <option value="special" ${essayState.week === 'special' ? 'selected' : ''}>★ Tuần đặc biệt · Phân hóa (${specials.length} câu)</option>`;

    const spBanner = essayState.week === 'special' ? `
      <div class="qm-sp-banner">
        <b>Tuần đặc biệt · 20 câu Tự luận phân hóa (Tuần 9–15)</b>
        <p>Tập trung vào các câu khó phân hóa điểm 9–10 trong đề thi cuối kỳ: chứng minh công thức từ phương trình cơ sở (Poisson, liên tục, lưỡng cực, Boltzmann, Shockley, Anderson, MOS, JFET, BJT), suy dẫn vật lý và bài toán thiết kế tổng hợp. Mở từng gợi ý nếu cần và tự chấm theo biểu điểm 2,0 điểm.</p>
      </div>` : '';

    pageEl.innerHTML = `
      <div class="qm-tools">
        <select id="qm-essay-week" aria-label="Lọc tuần tự luận">${weekOpts}</select>
        ${essayState.week !== 'special' ? `
          <select id="qm-essay-kind" aria-label="Dạng bài">
            <option value="" ${essayState.kind === '' ? 'selected' : ''}>Mọi dạng</option>
            <option value="number" ${essayState.kind === 'number' ? 'selected' : ''}>Điền số</option>
            <option value="choice" ${essayState.kind === 'choice' ? 'selected' : ''}>Trắc nghiệm trọng tâm</option>
          </select>` : ''}
        <output class="qm-score">Trọng tâm <b>${coreDone}</b>/${coreTotal} · Phân hóa <b>${spDone}</b>/${specials.length}</output>
        <button type="button" id="qm-essay-unsolved" aria-pressed="${essayState.onlyUnsolved}">Chưa đạt</button>
        <button type="button" id="qm-essay-clear">Xoá</button>
      </div>
      ${CONSTS_HTML}
      ${spBanner}
      <div class="qm-list">
        ${visible.length ? visible.map(it => it.kind === 'core' ? renderCoreEssayCard(it) : renderSpecialCard(it)).join('') : '<p class="qm-empty">Không có bài nào khớp bộ lọc hiện tại.</p>'}
      </div>`;

    // Attach 3D QuizLabs to core essay cards
    const coreByKey = new Map(allItems.filter(i => i.kind === 'core').map(i => [i.key, i]));
    const spById = new Map(specials.map(s => [s.id, s]));
    if (window.QuizLabs?.attach) {
      pageEl.querySelectorAll('.qm-card[data-key]').forEach(card => {
        const it = coreByKey.get(card.dataset.key);
        if (it) window.QuizLabs.attach(card, it.task);
      });
    }

    // Bind controls
    const allByKey = new Map(allItems.map(i => [i.kind === 'core' ? i.key : i.sp.id, i]));

    function updateEssayScoreAndRail(keys) {
      const cDone = allItems.filter(it => it.kind === 'core' && essaySaved[it.key]?.right).length;
      const sDone = specials.filter(isSpecialDone).length;
      const sc = pageEl.querySelector('.qm-score');
      if (sc) sc.innerHTML = `Trọng tâm <b>${cDone}</b>/${coreTotal} · Phân hóa <b>${sDone}</b>/${specials.length}`;
      railEl.querySelectorAll('.qm-rb.qm-cur').forEach(el => el.classList.remove('qm-cur'));
      if (essayState.currentKey) {
        railEl.querySelector(`[data-essay-jump="${CSS.escape(essayState.currentKey)}"]`)?.classList.add('qm-cur');
      }
      keys.forEach(k => {
        const rb = railEl.querySelector(`[data-essay-jump="${CSS.escape(k)}"]`);
        if (!rb) return;
        rb.classList.remove('qm-ok', 'qm-bad');
        const it = allByKey.get(k);
        if (!it) return;
        if (it.kind === 'core') {
          const st = essaySessionWrong[k] || essaySaved[k];
          if (st?.submitted) rb.classList.add(st.right ? 'qm-ok' : 'qm-bad');
        } else {
          if (isSpecialDone(it.sp)) rb.classList.add('qm-ok');
          else if (specialCheckWrong[k]) rb.classList.add('qm-bad');
        }
      });
    }

    function submitCoreNumeric(key) {
      const it = coreByKey.get(key);
      if (!it || essaySaved[key]?.submitted || essaySessionWrong[key]?.submitted) return;
      const inputs = [...pageEl.querySelectorAll(`input[data-core-input="${key}"]`)];
      const errEl = pageEl.querySelector(`[data-core-err="${key}"]`);
      const values = inputs.map(i => i.value);
      let firstBad = null;
      inputs.forEach((inp, i) => {
        const ok = Number.isFinite(parseNumber(values[i]));
        inp.classList.toggle('qm-invalid', !ok);
        if (!ok && !firstBad) firstBad = { inp, label: it.task.fields[i].label };
      });
      if (firstBad) {
        if (errEl) errEl.textContent = `Nhập số hợp lệ cho "${firstBad.label}" (vd: 0,0259 hoặc 1.5e10).`;
        firstBad.inp.focus();
        return;
      }
      const prevCleared = [
        ...Object.keys(essaySessionWrong).filter(k => k !== key),
        ...Object.keys(specialCheckWrong)
      ];
      clearAllSessionWrong(null, key, null);
      essayState.currentKey = key;
      const keptValues = it.task.fields.map((f, i) => {
        const tol = Math.max(Math.abs(f.value) * 0.01, 1e-12);
        return Math.abs(parseNumber(values[i]) - f.value) <= tol ? values[i] : '';
      });
      const rightCount = keptValues.filter(Boolean).length;
      const right = rightCount === it.task.fields.length;
      const payload = { values, keptValues, submitted: true, right };
      if (right) {
        essaySaved[key] = payload;
        delete essaySessionWrong[key];
        saveJSON(STORE_ESSAY, essaySaved);
      } else {
        essaySessionWrong[key] = payload;
      }
      essayState.openSol.add(key);
      prevCleared.forEach(refreshEssayCard);
      refreshEssayCard(key);
      updateEssayScoreAndRail([...prevCleared, key]);
    }

    function bindEssayCard(card) {
      if (!card) return;
      if (card.dataset.key && window.QuizLabs?.attach) {
        const it = coreByKey.get(card.dataset.key);
        if (it) window.QuizLabs.attach(card, it.task);
      }

      card.querySelectorAll('[data-core-choice]').forEach(btn => btn.onclick = () => {
        const key = btn.dataset.coreChoice;
        const idx = Number(btn.dataset.idx);
        const it = coreByKey.get(key);
        if (!it || essaySaved[key]?.submitted || essaySessionWrong[key]?.submitted) return;
        const prevCleared = [
          ...Object.keys(essaySessionWrong).filter(k => k !== key),
          ...Object.keys(specialCheckWrong)
        ];
        clearAllSessionWrong(null, key, null);
        essayState.currentKey = key;
        const right = idx === it.task.answer;
        const payload = { values: [String(idx)], submitted: true, right };
        if (right) {
          essaySaved[key] = payload;
          delete essaySessionWrong[key];
          saveJSON(STORE_ESSAY, essaySaved);
        } else {
          essaySessionWrong[key] = payload;
        }
        essayState.openSol.add(key);
        prevCleared.forEach(refreshEssayCard);
        refreshEssayCard(key);
        updateEssayScoreAndRail([...prevCleared, key]);
      });

      card.querySelectorAll('[data-core-check]').forEach(btn => btn.onclick = () => submitCoreNumeric(btn.dataset.coreCheck));
      card.querySelectorAll('input[data-core-input]').forEach(inp => {
        inp.addEventListener('keydown', e => {
          if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); submitCoreNumeric(inp.dataset.coreInput); }
        });
      });
      card.querySelectorAll('[data-core-exp]').forEach(btn => btn.onclick = () => {
        const key = btn.dataset.coreExp;
        if (essayState.openSol.has(key)) essayState.openSol.delete(key);
        else essayState.openSol.add(key);
        refreshEssayCard(key);
      });
      card.querySelectorAll('[data-core-retry]').forEach(btn => btn.onclick = () => {
        const key = btn.dataset.coreRetry;
        delete essaySaved[key];
        delete essaySessionWrong[key];
        essayState.openSol.delete(key);
        saveJSON(STORE_ESSAY, essaySaved);
        refreshEssayCard(key);
        updateEssayScoreAndRail([key]);
      });
      card.querySelectorAll('[data-jump-core]').forEach(btn => btn.onclick = () => {
        const it = coreByKey.get(btn.dataset.jumpCore);
        if (it?.task?.lesson) jumpToLesson(it.task.lesson);
      });

      card.querySelectorAll('[data-sp-hint]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.spHint;
        essayState.hintCount[id] = (essayState.hintCount[id] || 0) + 1;
        refreshEssayCard(id);
      });
      card.querySelectorAll('[data-sp-hidehint]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.spHidehint;
        essayState.hintCount[id] = 0;
        refreshEssayCard(id);
      });
      card.querySelectorAll('[data-sp-sol]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.spSol;
        if (essayState.openSpecialSol.has(id)) essayState.openSpecialSol.delete(id);
        else essayState.openSpecialSol.add(id);
        refreshEssayCard(id);
      });
      card.querySelectorAll('[data-sp-check]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.spCheck;
        const idx = Number(btn.dataset.idx);
        const sp = spById.get(id);
        if (!sp?.check) return;
        const prevCleared = [
          ...Object.keys(essaySessionWrong),
          ...Object.keys(specialCheckWrong).filter(k => k !== id)
        ];
        clearAllSessionWrong(null, null, id);
        essayState.currentKey = id;
        const ok = idx === sp.check.answer;
        if (ok) {
          specialSaved[id] = Object.assign({}, specialSaved[id], { checkOk: true });
          delete specialCheckWrong[id];
          saveJSON(STORE_SPECIAL, specialSaved);
        } else {
          specialCheckWrong[id] = { picked: idx, ok: false };
        }
        prevCleared.forEach(refreshEssayCard);
        refreshEssayCard(id);
        updateEssayScoreAndRail([...prevCleared, id]);
      });
      card.querySelectorAll('[data-sp-rubric]').forEach(cb => cb.onchange = () => {
        const id = cb.dataset.spRubric;
        const ridx = Number(cb.dataset.ridx);
        const cur = specialSaved[id] || {};
        const arr = Array.isArray(cur.rubric) ? cur.rubric.slice() : [];
        arr[ridx] = cb.checked;
        specialSaved[id] = Object.assign({}, cur, { rubric: arr });
        saveJSON(STORE_SPECIAL, specialSaved);
        refreshEssayCard(id);
        updateEssayScoreAndRail([id]);
      });
      card.querySelectorAll('[data-sp-markdone]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.spMarkdone;
        const sp = spById.get(id);
        const cur = specialSaved[id] || {};
        const nextDone = !isSpecialDone(sp);
        const rubric = (sp?.rubric || []).map(() => nextDone);
        specialSaved[id] = Object.assign({}, cur, { done: nextDone, rubric });
        saveJSON(STORE_SPECIAL, specialSaved);
        refreshEssayCard(id);
        updateEssayScoreAndRail([id]);
      });

      card.querySelectorAll('details.qm-reference, details.qm-symbols').forEach(d => {
        d.addEventListener('toggle', () => {
          if (d.open && d.dataset.mjDone !== '1') { d.dataset.mjDone = '1'; typeset(d); }
        });
      });
    }

    function refreshEssayCard(key) {
      const it = allByKey.get(key);
      const oldCard = pageEl.querySelector(`#essay-card-${CSS.escape(key)}`);
      if (!it || !oldCard) return;
      const tmp = document.createElement('div');
      tmp.innerHTML = (it.kind === 'core' ? renderCoreEssayCard(it) : renderSpecialCard(it)).trim();
      const newCard = tmp.firstElementChild;
      if (!newCard) return;
      oldCard.replaceWith(newCard);
      bindEssayCard(newCard);
      typesetCard(newCard);
    }

    pageEl.querySelector('#qm-essay-week')?.addEventListener('change', e => { clearAllSessionWrong(); essayState.week = e.target.value; render(); });
    pageEl.querySelector('#qm-essay-kind')?.addEventListener('change', e => { clearAllSessionWrong(); essayState.kind = e.target.value; render(); });
    pageEl.querySelector('#qm-essay-unsolved')?.addEventListener('click', () => { clearAllSessionWrong(); essayState.onlyUnsolved = !essayState.onlyUnsolved; render(); });
    pageEl.querySelector('#qm-essay-clear')?.addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ tiến độ phần Tự luận (Tuần 9–15 & Tuần đặc biệt)?')) return;
      essaySaved = {};
      specialSaved = {};
      clearAllSessionWrong();
      essayState.openSol.clear();
      essayState.openSpecialSol.clear();
      saveJSON(STORE_ESSAY, essaySaved);
      saveJSON(STORE_SPECIAL, specialSaved);
      render();
    });

    railEl.querySelectorAll('[data-essay-jump]').forEach(b => b.onclick = () => {
      const key = b.dataset.essayJump;
      const w = b.dataset.essayWeek;
      const prevCleared = [
        ...Object.keys(essaySessionWrong).filter(k => k !== key),
        ...Object.keys(specialCheckWrong).filter(k => k !== key)
      ];
      clearAllSessionWrong(null, key, key);
      essayState.currentKey = key;
      const needFilterReset = (essayState.week !== 'all' && essayState.week !== w) || essayState.onlyUnsolved;
      if (needFilterReset) {
        if (essayState.week !== 'all' && essayState.week !== w) essayState.week = w;
        if (essayState.onlyUnsolved) essayState.onlyUnsolved = false;
      }
      railOpen = false;
      const existingCard = !needFilterReset ? pageEl.querySelector(`#essay-card-${CSS.escape(key)}`) : null;
      if (existingCard) {
        dialog.querySelector('#qm-rail')?.classList.remove('open');
        prevCleared.forEach(refreshEssayCard);
        updateEssayScoreAndRail(prevCleared);
        requestAnimationFrame(() => {
          const card = dialog.querySelector(`#essay-card-${CSS.escape(key)}`);
          card?.focus({ preventScroll: true });
          card?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      } else {
        render(false);
        requestAnimationFrame(() => {
          const card = dialog.querySelector(`#essay-card-${CSS.escape(key)}`);
          card?.focus({ preventScroll: true });
          card?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    });

    pageEl.querySelectorAll('.qm-card').forEach(bindEssayCard);
    typesetVisible(pageEl);
  }

  // =========================================================================
  // PHẦN 3: TẠO ĐỀ THI THỬ (8 TN + 3 hoặc 4 TỰ LUẬN)
  // =========================================================================
  function generateMockExam(preset, durationMin) {
    stopExamTimer();
    const allMcq = getMcqs();
    const specials = getSpecials();
    const numCore = preset === '8+4' ? 3 : 2;

    // 1. Chọn 8 câu Trắc nghiệm phủ đều 7 tuần (9–15): mỗi tuần ít nhất 1 câu + 1 câu ngẫu nhiên thêm, cân bằng lý thuyết & tính toán
    const pickedMcqs = [];
    const usedIds = new Set();
    const weeksShuf = shuffleArr(essayWeekIds);
    // 4 tuần lấy lý thuyết, 3 tuần lấy tính nhanh (hoặc ngược lại)
    weeksShuf.forEach((w, idx) => {
      const wantType = idx < 4 ? 'theory' : 'calc';
      let cand = allMcq.filter(q => q.week === w && q.type === wantType && !usedIds.has(q.id));
      if (!cand.length) cand = allMcq.filter(q => q.week === w && !usedIds.has(q.id));
      if (cand.length) {
        const pick = cand[Math.floor(Math.random() * cand.length)];
        pickedMcqs.push(pick);
        usedIds.add(pick.id);
      }
    });
    const extraPool = shuffleArr(allMcq.filter(q => !usedIds.has(q.id)));
    while (pickedMcqs.length < 8 && extraPool.length) {
      const pick = extraPool.pop();
      pickedMcqs.push(pick);
      usedIds.add(pick.id);
    }
    const mcqs = shuffleArr(pickedMcqs);

    // 2. Chọn 2 hoặc 3 câu Tự luận trọng tâm (khác tuần nhau, ưu tiên bài điền số tính toán cốt lõi)
    const coreWeeks = shuffleArr(essayWeekIds);
    const cores = [];
    for (const w of coreWeeks) {
      if (cores.length >= numCore) break;
      const items = (weeks[w]?.items || []).map((task, i) => ({ key: `${w}-${i}`, week: w, code: `${w}.${i + 1}`, task }));
      const numItems = items.filter(it => !it.task.choices);
      const pool = numItems.length ? numItems : items;
      if (pool.length) {
        cores.push(pool[Math.floor(Math.random() * pool.length)]);
      }
    }

    // 3. Chọn 1 câu Tự luận phân hóa từ Tuần đặc biệt (ưu tiên khác tuần với câu trọng tâm nếu được)
    const coreWSet = new Set(cores.map(c => c.week));
    let spPool = specials.filter(s => !coreWSet.has(s.week));
    if (!spPool.length) spPool = specials;
    const special = spPool.length ? spPool[Math.floor(Math.random() * spPool.length)] : null;

    const ex = {
      id: 'BD-' + String(Math.floor(1000 + Math.random() * 9000)),
      preset,
      durationMin,
      leftSec: durationMin > 0 ? durationMin * 60 : 0,
      timerId: null,
      submitted: false,
      mcqs,
      cores,
      special,
      mcqPicks: {},     // mcq.id -> origIdx
      coreVals: {},     // core.key -> [string...]
      notes: {},        // key -> scratch text
      spRubric: special ? (special.rubric || []).map(() => false) : [],
      coreManualPt: {}, // core.key -> override điểm nếu muốn
      savedToHist: false,
    };

    examState.active = ex;
    if (durationMin > 0) {
      ex.timerId = setInterval(() => {
        if (!dialog.open || activeSection !== 'exam' || !examState.active || examState.active.submitted) {
          stopExamTimer();
          return;
        }
        ex.leftSec--;
        const tEl = dialog.querySelector('#qm-exam-timer');
        if (tEl) tEl.textContent = fmtTime(ex.leftSec);
        if (ex.leftSec <= 0) submitMockExam(true);
      }, 1000);
    }
    render();
  }

  function computeExamScore(ex) {
    const is4TL = ex.preset === '8+4';
    const mcqEach = 0.5;                // 8 * 0.5 = 4.0đ
    const coreEach = is4TL ? 1.5 : 2.0; // 2*2.0=4.0đ hoặc 3*1.5=4.5đ
    const spMax = is4TL ? 1.5 : 2.0;    // 2.0đ hoặc 1.5đ -> Tổng luôn = 10.0đ

    let mcqRight = 0;
    ex.mcqs.forEach(q => { if (ex.mcqPicks[q.id] === q.answer) mcqRight++; });
    const mcqScore = mcqRight * mcqEach;

    let coreScore = 0;
    const coreDetails = ex.cores.map(c => {
      const vals = ex.coreVals[c.key] || [];
      let ratio = 0;
      if (c.task.choices) {
        ratio = vals[0] === String(c.task.answer) ? 1 : 0;
      } else {
        let hit = 0;
        c.task.fields.forEach((f, i) => {
          const tol = Math.max(Math.abs(f.value) * 0.01, 1e-12);
          if (Math.abs(parseNumber(vals[i]) - f.value) <= tol) hit++;
        });
        ratio = c.task.fields.length ? hit / c.task.fields.length : 0;
      }
      const pt = +(ratio * coreEach).toFixed(2);
      coreScore += pt;
      return { key: c.key, pt, max: coreEach, ratio };
    });

    let spScore = 0;
    if (ex.special) {
      const rubric = ex.special.rubric || [];
      const rTotal = rubric.reduce((s, r) => s + (r.point || 0), 0) || 2;
      const rGot = rubric.reduce((s, r, i) => s + (ex.spRubric[i] ? (r.point || 0) : 0), 0);
      spScore = +((rGot / rTotal) * spMax).toFixed(2);
    }

    const total = +(mcqScore + coreScore + spScore).toFixed(2);
    return { mcqRight, mcqScore, mcqMax: 4.0, coreScore: +coreScore.toFixed(2), coreMax: +(coreEach * ex.cores.length).toFixed(2), coreDetails, spScore, spMax, total };
  }

  function submitMockExam(force = false) {
    const ex = examState.active;
    if (!ex || ex.submitted) return;
    if (!force) {
      const mcqDone = ex.mcqs.filter(q => ex.mcqPicks[q.id] !== undefined).length;
      if (mcqDone < ex.mcqs.length && !confirm(`Bạn mới trả lời ${mcqDone}/${ex.mcqs.length} câu Trắc nghiệm. Vẫn nộp bài ngay chứ?`)) return;
    }
    stopExamTimer();
    ex.submitted = true;

    // Cập nhật wrongPool cho các câu TN sai & lưu các câu TN đúng
    ex.mcqs.forEach(q => {
      if (ex.mcqPicks[q.id] === q.answer) {
        mcqSaved[q.id] = { picked: q.answer, ok: true };
        wrongPool.delete(q.id);
      } else {
        wrongPool.add(q.id);
      }
    });
    saveJSON(STORE_MCQ, mcqSaved);
    saveJSON(STORE_WRONG, [...wrongPool]);

    const sc = computeExamScore(ex);
    if (!ex.savedToHist) {
      ex.savedToHist = true;
      examHistory.unshift({
        ts: Date.now(),
        id: ex.id,
        preset: ex.preset,
        mcqRight: sc.mcqRight,
        mcqTotal: ex.mcqs.length,
        total: sc.total,
      });
      examHistory = examHistory.slice(0, 12);
      saveJSON(STORE_EXAMS, examHistory);
    }
    render();
  }

  function renderExamMode(railEl, pageEl) {
    const ex = examState.active;
    if (!ex) {
      railEl.innerHTML = `<div class="qm-rgrp">Đề thi thử</div><p class="qm-rail-note">Chọn cấu trúc đề ở khung bên phải rồi bấm Bắt đầu.</p>`;
      const histHtml = examHistory.length ? `
        <div class="qm-exam-hist-box">
          <h3>Lịch sử đề thi thử gần đây</h3>
          <div class="qm-exam-hist-list">
            ${examHistory.slice(0, 6).map(h => `
              <div class="qm-exam-hist-row">
                <span class="qm-code">${esc(h.id)}</span>
                <span>Cấu trúc ${esc(h.preset)}</span>
                <span>TN: <b>${h.mcqRight}/${h.mcqTotal}</b></span>
                <span>Tổng: <b style="color:var(--main)">${Number(h.total).toFixed(2)}/10</b></span>
                <span class="qm-tip">${fmtDate(h.ts)}</span>
              </div>`).join('')}
          </div>
        </div>` : '';

      pageEl.innerHTML = `
        <div class="qm-exam-setup">
          <h2>Tạo Đề Thi Thử · Vật Lý Bán Dẫn (ENP2209)</h2>
          <p class="qm-tip" style="margin:4px 0 16px;font-size:14px">Sinh đề chuẩn cấu trúc thi hết học phần từ Tuần 9 đến Tuần 15: <b>8 câu Trắc nghiệm</b> (từ kho ${getMcqs().length} câu) + <b>2–3 câu Tự luận trọng tâm</b> (từ 46 bài Tuần 9–15) + <b>1 câu Phân hóa</b> (từ ${getSpecials().length} câu Tuần đặc biệt).</p>

          <div class="qm-exam-opts">
            <div class="qm-exam-opt-grp">
              <div class="qm-exam-opt-lbl">1. Cấu trúc đề thi</div>
              <div class="qm-exam-cards">
                <button type="button" class="qm-ex-card ${examState.preset === '8+3' ? 'active' : ''}" data-ex-preset="8+3">
                  <b>Đề chuẩn · 8 TN + 3 TL (10 điểm)</b>
                  <span>• Phần I: 8 câu Trắc nghiệm (4,0 đ)<br>• Phần II: 2 câu Tự luận trọng tâm Tuần 9–15 (4,0 đ)<br>• Phần III: 1 câu Phân hóa — chứng minh / thiết kế (2,0 đ)</span>
                </button>
                <button type="button" class="qm-ex-card ${examState.preset === '8+4' ? 'active' : ''}" data-ex-preset="8+4">
                  <b>Đề mở rộng · 8 TN + 4 TL (10 điểm)</b>
                  <span>• Phần I: 8 câu Trắc nghiệm (4,0 đ)<br>• Phần II: 3 câu Tự luận trọng tâm Tuần 9–15 (4,5 đ)<br>• Phần III: 1 câu Phân hóa — chứng minh / thiết kế (1,5 đ)</span>
                </button>
              </div>
            </div>

            <div class="qm-exam-opt-grp">
              <div class="qm-exam-opt-lbl">2. Thời gian làm bài</div>
              <div class="qm-seg">
                <button type="button" data-ex-dur="60" aria-pressed="${examState.durationMin === 60}">60 phút</button>
                <button type="button" data-ex-dur="90" aria-pressed="${examState.durationMin === 90}">90 phút</button>
                <button type="button" data-ex-dur="0" aria-pressed="${examState.durationMin === 0}">Không giới hạn</button>
              </div>
            </div>
          </div>

          <div class="qm-exam-start-row">
            <button type="button" class="qm-primary qm-big-btn" id="qm-ex-start">⚡ Tạo đề &amp; Bắt đầu thi thử</button>
          </div>
          ${histHtml}
        </div>`;

      pageEl.querySelectorAll('[data-ex-preset]').forEach(b => b.onclick = () => { examState.preset = b.dataset.exPreset; render(); });
      pageEl.querySelectorAll('[data-ex-dur]').forEach(b => b.onclick = () => { examState.durationMin = Number(b.dataset.exDur); render(); });
      pageEl.querySelector('#qm-ex-start')?.addEventListener('click', () => generateMockExam(examState.preset, examState.durationMin));
      return;
    }

    // Active Mock Exam view
    const sc = ex.submitted ? computeExamScore(ex) : null;
    const is4TL = ex.preset === '8+4';
    const coreEach = is4TL ? 1.5 : 2.0;
    const spMax = is4TL ? 1.5 : 2.0;

    // Left rail
    let railHtml = `<div class="qm-rgrp">Phần I · TN (1–8)</div>`;
    ex.mcqs.forEach((q, i) => {
      let cls = 'qm-rb';
      if (ex.submitted) cls += ex.mcqPicks[q.id] === q.answer ? ' qm-ok' : ' qm-bad';
      else if (ex.mcqPicks[q.id] !== undefined) cls += ' qm-picked';
      railHtml += `<button type="button" class="${cls}" data-ex-jump="ex-mcq-${i}">${i + 1}</button>`;
    });
    railHtml += `<div class="qm-rgrp">Phần II · Tự luận</div>`;
    ex.cores.forEach((c, i) => {
      const vals = ex.coreVals[c.key] || [];
      const hasAny = vals.some(v => String(v || '').trim() !== '');
      let cls = 'qm-rb';
      if (ex.submitted) {
        const d = sc.coreDetails[i];
        cls += d.ratio >= 0.99 ? ' qm-ok' : (d.ratio > 0 ? ' qm-picked' : ' qm-bad');
      } else if (hasAny) cls += ' qm-picked';
      railHtml += `<button type="button" class="${cls}" data-ex-jump="ex-core-${i}">B${i + 1}</button>`;
    });
    if (ex.special) {
      railHtml += `<div class="qm-rgrp qm-rgrp-bonus">Phần III · Phân hóa</div>`;
      const spHas = ex.spRubric.some(Boolean);
      railHtml += `<button type="button" class="qm-rb ${ex.submitted && spHas ? 'qm-ok' : ''}" data-ex-jump="ex-special">PH</button>`;
    }
    railEl.innerHTML = railHtml;

    const mcqDone = ex.mcqs.filter(q => ex.mcqPicks[q.id] !== undefined).length;
    const wrongMcqCount = ex.submitted ? ex.mcqs.filter(q => ex.mcqPicks[q.id] !== q.answer).length : 0;

    const bannerHtml = ex.submitted ? `
      <div class="qm-exam-res">
        <div class="qm-exam-res-top">
          <div>
            <h3>Kết quả Đề ${esc(ex.id)}: <span style="color:var(--main)">${sc.total.toFixed(2)} / 10,00 điểm</span></h3>
            <div class="qm-tip" style="margin-top:3px">
              Phần I (Trắc nghiệm): <b>${sc.mcqRight}/8</b> (${sc.mcqScore.toFixed(2)}/${sc.mcqMax.toFixed(1)}đ) ·
              Phần II (Tự luận trọng tâm): <b>${sc.coreScore.toFixed(2)}/${sc.coreMax.toFixed(1)}đ</b> ·
              Phần III (Phân hóa — tự chấm theo rubric): <b>${sc.spScore.toFixed(2)}/${sc.spMax.toFixed(1)}đ</b>
            </div>
          </div>
          <div class="qm-focus-nav">
            ${wrongMcqCount ? `<button type="button" class="qm-primary" id="qm-ex-drill-wrong">🔥 Ôn ${wrongMcqCount} câu TN sai</button>` : ''}
            <button type="button" id="qm-ex-print">🖨 In đề</button>
            <button type="button" id="qm-ex-new">Tạo đề mới</button>
          </div>
        </div>
      </div>` : `
      <div class="qm-exam-bar">
        <div class="qm-exam-meta">
          <span class="qm-code">Đề ${esc(ex.id)}</span>
          <span>Cấu trúc ${esc(ex.preset)}</span>
          <span>TN: <b>${mcqDone}/8</b></span>
          ${ex.durationMin > 0 ? `<span class="qm-timer" id="qm-exam-timer">${fmtTime(ex.leftSec)}</span>` : `<span class="qm-tag">Không giới hạn</span>`}
        </div>
        <div class="qm-focus-nav">
          <button type="button" id="qm-ex-print">🖨 In đề</button>
          <button type="button" class="qm-primary" id="qm-ex-submit">Nộp bài &amp; Chấm điểm</button>
          <button type="button" id="qm-ex-exit">Đổi cấu trúc</button>
        </div>
      </div>`;

    // Phần I: 8 câu Trắc nghiệm
    const part1Html = `
      <h3 class="qm-ex-sec">PHẦN I · TRẮC NGHIỆM (8 câu × 0,5 điểm = 4,0 điểm)</h3>
      ${ex.mcqs.map((q, i) => {
        const picked = ex.mcqPicks[q.id];
        return `<article class="qm-card" id="ex-mcq-${i}">
          <div class="qm-card-head">
            <span class="qm-code">Câu ${i + 1}</span>
            <span class="qm-card-title">${esc(q.title)}</span>
            <span class="qm-tag">Tuần ${q.week}</span>
            <span class="qm-tag">${q.type === 'calc' ? 'Tính nhanh' : 'Lý thuyết'}</span>
          </div>
          <p class="qm-prompt">${wrapMath(q.prompt)}</p>
          <div class="qm-choices">
            ${q.choices.map((c, ci) => {
              let cls = 'qm-choice';
              if (ex.submitted) {
                if (ci === q.answer) cls += ' qm-good';
                else if (picked === ci) cls += ' qm-bad';
              } else if (picked === ci) cls += ' qm-picked';
              return `<button type="button" class="${cls}" data-ex-mcq="${q.id}" data-ci="${ci}" ${ex.submitted ? 'disabled' : ''}>
                <span class="qm-letter">${LETTERS[ci]}</span>
                <span class="qm-choice-text">${wrapMath(c)}</span>
              </button>`;
            }).join('')}
          </div>
          ${ex.submitted ? `
            <div class="qm-result-row">
              <span class="qm-status ${picked === q.answer ? 'qm-ok' : 'qm-bad'}">${picked === q.answer ? `✓ Đúng (+0,5đ)` : (picked === undefined ? `○ Bỏ trống · Đáp án ${LETTERS[q.answer]}` : `✗ Sai · Đáp án ${LETTERS[q.answer]}`)}</span>
            </div>
            <div class="qm-solution">
              <h3>Giải thích</h3>
              <p>${wrapMath(q.explain)}</p>
              ${renderDiagramHtml(q.diagram, q.title)}
            </div>` : ''}
        </article>`;
      }).join('')}`;

    // Phần II: 2 hoặc 3 câu Tự luận trọng tâm
    const part2Html = `
      <h3 class="qm-ex-sec">PHẦN II · TỰ LUẬN TRỌNG TÂM TUẦN 9–15 (${ex.cores.length} bài × ${coreEach.toFixed(1).replace('.', ',')} điểm = ${(ex.cores.length * coreEach).toFixed(1).replace('.', ',')} điểm)</h3>
      ${ex.cores.map((c, i) => {
        const vals = ex.coreVals[c.key] || [];
        let ctrl = '';
        if (c.task.choices) {
          ctrl = `<div class="qm-choices">${c.task.choices.map((ch, ci) => {
            let cls = 'qm-choice';
            if (ex.submitted) {
              if (ci === c.task.answer) cls += ' qm-good';
              else if (vals[0] === String(ci)) cls += ' qm-bad';
            } else if (vals[0] === String(ci)) cls += ' qm-picked';
            return `<button type="button" class="${cls}" data-ex-corechoice="${c.key}" data-ci="${ci}" ${ex.submitted ? 'disabled' : ''}>
              <span class="qm-letter">${LETTERS[ci]}</span>
              <span class="qm-choice-text">${wrapMath(ch)}</span>
            </button>`;
          }).join('')}</div>`;
        } else {
          ctrl = `<div class="qm-fields">${c.task.fields.map((f, fi) => {
            const v = vals[fi] ?? '';
            let cls = 'qm-field';
            let note = '';
            if (ex.submitted) {
              const tol = Math.max(Math.abs(f.value) * 0.01, 1e-12);
              const ok = Math.abs(parseNumber(v) - f.value) <= tol;
              cls += ok ? ' qm-good' : ' qm-bad';
              note = (ok ? 'Đúng · ' : 'Đáp án · ') + formatExpected(f.value);
            }
            return `<label class="${cls}">
              <span class="qm-flabel">${formatLabel(f.label)}</span>
              <input type="text" data-ex-corein="${c.key}" data-fi="${fi}" value="${esc(v)}" inputmode="decimal" placeholder="Nhập đáp số" ${ex.submitted ? 'disabled' : ''}>
              <small class="qm-fnote">${note}</small>
            </label>`;
          }).join('')}</div>`;
        }
        const det = sc ? sc.coreDetails[i] : null;
        return `<article class="qm-card" id="ex-core-${i}">
          <div class="qm-card-head">
            <span class="qm-code">Bài ${i + 1}</span>
            <span class="qm-card-title">${esc(c.task.title)}</span>
            <span class="qm-tag">Tuần ${c.week} · ${coreEach.toFixed(1).replace('.', ',')}đ</span>
            ${det ? `<span class="qm-tag ${det.ratio >= 0.99 ? 'qm-tag-ok' : 'qm-tag-wrong'}">${det.pt.toFixed(2)}/${det.max.toFixed(1)}đ</span>` : ''}
          </div>
          <p class="qm-prompt">${wrapMath(c.task.prompt)}</p>
          ${ctrl}
          <textarea class="qm-ex-note" data-ex-note="${c.key}" rows="2" placeholder="Ghi nháp / các bước lập luận tự luận (tùy chọn)..." ${ex.submitted ? 'readonly' : ''}>${esc(ex.notes[c.key] || '')}</textarea>
          ${ex.submitted ? `
            <div class="qm-solution">
              <h3>Bản chất &amp; Lời giải chi tiết</h3>
              <p>${wrapMath(c.task.idea)}</p>
              <ol>${c.task.steps.map(s => '<li>' + wrapMath(s) + '</li>').join('')}</ol>
              ${renderDiagramHtml(c.task.diagram, c.task.title)}
            </div>` : ''}
        </article>`;
      }).join('')}`;

    // Phần III: 1 câu Phân hóa
    const sp = ex.special;
    const part3Html = sp ? `
      <h3 class="qm-ex-sec qm-ex-sec-sp">PHẦN III · CÂU PHÂN HÓA (${spMax.toFixed(1).replace('.', ',')} điểm)</h3>
      <article class="qm-card qm-card-special" id="ex-special">
        <div class="qm-card-head">
          <span class="qm-code qm-code-sp">Bài ${ex.cores.length + 1} · Phân hóa</span>
          <span class="qm-card-title">${esc(sp.title)}</span>
          <span class="qm-tag">Tuần ${sp.week}</span>
          <span class="qm-tag qm-tag-sp">${esc(sp.tag || 'Phân hóa')}</span>
        </div>
        <p class="qm-prompt">${wrapMath(sp.prompt)}</p>
        <textarea class="qm-ex-note" data-ex-note="special" rows="4" placeholder="Ghi dàn ý chứng minh / công thức trung gian hoặc làm ra giấy rồi đối chiếu biểu điểm sau khi nộp bài..." ${ex.submitted ? 'readonly' : ''}>${esc(ex.notes.special || '')}</textarea>
        ${ex.submitted ? `
          <div class="qm-solution qm-sp-sol">
            <h3>Trả lời tự luận chi tiết</h3>
            <div class="qm-sp-sol-body">${wrapMath(sp.solution)}</div>
            ${renderDiagramHtml(sp.diagram, sp.title)}
            <div class="qm-rubric">
              <div class="qm-rubric-head">
                <b>Tự chấm câu Phân hóa (tích các ý bạn đã chứng minh đúng: ${sc.spScore.toFixed(2)} / ${sc.spMax.toFixed(2)} điểm)</b>
              </div>
              ${(sp.rubric || []).map((r, ri) => `
                <label class="qm-rubric-row">
                  <input type="checkbox" data-ex-rubric="${ri}" ${ex.spRubric[ri] ? 'checked' : ''}>
                  <span class="qm-rubric-pt">+${r.point}đ</span>
                  <span>${wrapMath(r.text)}</span>
                </label>`).join('')}
            </div>
          </div>` : ''}
      </article>` : '';

    pageEl.innerHTML = `${bannerHtml}${CONSTS_HTML}<div class="qm-list qm-exam-sheet">${part1Html}${part2Html}${part3Html}</div>`;

    // Bind exam events
    railEl.querySelectorAll('[data-ex-jump]').forEach(b => b.onclick = () => {
      railOpen = false;
      dialog.querySelector('#qm-rail')?.classList.remove('open');
      pageEl.querySelector('#' + b.dataset.exJump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    pageEl.querySelector('#qm-ex-submit')?.addEventListener('click', () => submitMockExam(false));
    pageEl.querySelector('#qm-ex-print')?.addEventListener('click', () => window.print());
    pageEl.querySelector('#qm-ex-exit')?.addEventListener('click', () => {
      if (!ex.submitted && !confirm('Thoát đề hiện tại để đổi cấu trúc đề?')) return;
      stopExamTimer();
      examState.active = null;
      render();
    });
    pageEl.querySelector('#qm-ex-new')?.addEventListener('click', () => {
      stopExamTimer();
      examState.active = null;
      render();
    });
    pageEl.querySelector('#qm-ex-drill-wrong')?.addEventListener('click', () => {
      activeSection = 'mcq';
      mcqState.week = 'all';
      mcqState.type = 'all';
      mcqState.status = 'wrong';
      mcqState.view = 'focus';
      rebuildMcqPool();
      render();
    });

    pageEl.querySelectorAll('[data-ex-mcq]').forEach(b => b.onclick = () => {
      if (ex.submitted) return;
      ex.mcqPicks[b.dataset.exMcq] = Number(b.dataset.ci);
      render(false);
    });
    pageEl.querySelectorAll('[data-ex-corechoice]').forEach(b => b.onclick = () => {
      if (ex.submitted) return;
      ex.coreVals[b.dataset.exCorechoice] = [b.dataset.ci];
      render(false);
    });
    pageEl.querySelectorAll('[data-ex-corein]').forEach(inp => {
      inp.addEventListener('input', () => {
        const k = inp.dataset.exCorein;
        const fi = Number(inp.dataset.fi);
        const arr = ex.coreVals[k] || [];
        arr[fi] = inp.value;
        ex.coreVals[k] = arr;
      });
    });
    pageEl.querySelectorAll('[data-ex-note]').forEach(ta => {
      ta.addEventListener('input', () => { ex.notes[ta.dataset.exNote] = ta.value; });
    });
    pageEl.querySelectorAll('[data-ex-rubric]').forEach(cb => cb.onchange = () => {
      ex.spRubric[Number(cb.dataset.exRubric)] = cb.checked;
      // Cập nhật lịch sử gần nhất với điểm tự chấm mới
      if (examHistory[0] && examHistory[0].id === ex.id) {
        examHistory[0].total = computeExamScore(ex).total;
        saveJSON(STORE_EXAMS, examHistory);
      }
      render(false);
    });

    typeset(pageEl);
  }

  // =========================================================================
  // RENDER KHUNG CHÍNH CỦA DIALOG #qm
  // =========================================================================
  let built = false;
  let a4Open = false;
  let a4Loaded = false;
  let constOpen = false;
  let activeNumInput = null;

  function setA4Pane(open, hash = '') {
    a4Open = !!open;
    const pane = dialog.querySelector('#qm-a4-pane');
    const btn = dialog.querySelector('#qm-a4-btn');
    const frame = dialog.querySelector('#qm-a4-frame');
    if (!pane || !btn) return;
    pane.hidden = !a4Open;
    dialog.classList.toggle('qm-a4-open', a4Open);
    btn.setAttribute('aria-pressed', String(a4Open));
    if (a4Open && frame) {
      const targetUrl = hash ? `quiz/formulas.html#${hash}` : 'quiz/formulas.html';
      if (!a4Loaded) {
        a4Loaded = true;
        frame.src = targetUrl;
      } else if (hash) {
        try {
          if (frame.contentWindow) frame.contentWindow.location.hash = '#' + hash;
          else frame.src = targetUrl;
        } catch {
          frame.src = targetUrl;
        }
      }
    }
  }

  function toggleA4Pane(hash = '') {
    if (hash) { setA4Pane(true, hash); return; }
    setA4Pane(!a4Open);
  }

  function setConstPop(open) {
    constOpen = !!open;
    const pop = dialog.querySelector('#qm-const-pop');
    const btn = dialog.querySelector('#qm-const-btn');
    if (pop) pop.hidden = !constOpen;
    if (btn) btn.setAttribute('aria-pressed', String(constOpen));
  }

  function insertIntoNumInput(token) {
    const inp = activeNumInput;
    if (!inp || inp.disabled) return;
    const start = inp.selectionStart ?? inp.value.length;
    const end = inp.selectionEnd ?? inp.value.length;
    const cur = inp.value;
    inp.value = cur.slice(0, start) + token + cur.slice(end);
    const pos = start + token.length;
    try { inp.setSelectionRange(pos, pos); } catch {}
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.focus();
  }

  function buildShell() {
    built = true;
    dialog.dataset.mode = 'list';
    const mcqCount = getMcqs().length;
    const spCount = getSpecials().length;
    dialog.innerHTML = `
      <header class="qm-head">
        <button type="button" class="qm-menu" id="qm-menu-btn" aria-controls="qm-rail" aria-expanded="false" aria-label="Danh sách câu">☰</button>
        <span class="tb-badge">Quiz M</span>
        <nav class="qm-mode-tabs" role="tablist" aria-label="Chế độ luyện tập Bán dẫn">
          <button type="button" role="tab" class="qm-mode-tab" data-section="mcq">1. Trắc nghiệm (${mcqCount || 300})</button>
          <button type="button" role="tab" class="qm-mode-tab" data-section="essay">2. Tự luận (9–15 + ${spCount || 20} ĐB)</button>
          <button type="button" role="tab" class="qm-mode-tab" data-section="exam">3. Đề thi thử</button>
        </nav>
        <div class="qm-head-tools">
          <button type="button" class="qm-const-btn" id="qm-const-btn" aria-pressed="false" title="Tra nhanh hằng số 300 K ở bất kỳ câu nào">Hằng số</button>
          <button type="button" class="qm-a4" id="qm-a4-btn" aria-pressed="false" title="Mở tờ Công thức A4 ngay bên cạnh không cần đổi tab (Phím F)">Công thức A4</button>
          <button type="button" class="qm-close" data-close title="Đóng Quiz M (M hoặc Esc)" aria-label="Đóng Quiz M">✕</button>
        </div>
      </header>
      <div id="qm-const-pop" class="qm-const-pop" hidden>
        <div>
          <b>300 K:</b> q = 1,6×10⁻¹⁹ C · V<sub>T</sub> = 0,0259 V · kT = 0,0259 eV · ε₀ = 8,85×10⁻¹⁴ F/cm · 1 µm = 10⁻⁴ cm · 1 nm = 10⁻⁷ cm · 1 µs = 10⁻⁶ s<br>
          <b>Si / GaAs:</b> ε<sub>r</sub> = 11,7 / 13,1 · n<sub>i</sub> = 1,5×10¹⁰ / 1,8×10⁶ cm⁻³ · N<sub>c</sub> = 2,8×10¹⁹ / 4,7×10¹⁷ cm⁻³ · χ = 4,01 / 4,07 V · Sai số 1%
        </div>
        <button type="button" class="qm-const-close" id="qm-const-close" aria-label="Đóng hằng số">✕</button>
      </div>
      <div class="qm-layout">
        <nav id="qm-rail" class="qm-rail" aria-label="Điều hướng nhanh"></nav>
        <div class="qm-page" id="qm-page"></div>
        <aside id="qm-a4-pane" class="qm-a4-pane" aria-label="Tờ công thức A4 ENP2209" hidden>
          <div class="qm-a4-bar">
            <b>Tờ công thức A4 · ENP2209</b>
            <div class="qm-a4-actions">
              <button type="button" data-a4-jump="top" title="Lên tờ A4 2 mặt">Tờ A4</button>
              <button type="button" data-a4-jump="proofs" title="Tới mục Chứng minh công thức">Chứng minh</button>
              <a href="quiz/formulas.html" target="_blank" rel="noopener" title="Mở tab mới để in A4">Tab mới ↗</a>
              <button type="button" id="qm-a4-close" aria-label="Đóng tờ A4">✕</button>
            </div>
          </div>
          <iframe id="qm-a4-frame" class="qm-a4-frame" title="Bảng công thức A4 ENP2209"></iframe>
        </aside>
      </div>
      <div id="qm-mcq-thumb" class="qm-thumb-bar" role="navigation" aria-label="Điều hướng câu nhanh trên điện thoại" hidden>
        <button type="button" class="qm-tb-nav" data-mcq-thumb-prev>← Trước</button>
        <button type="button" class="qm-tb-pos" data-mcq-thumb-rail title="Mở danh sách câu"></button>
        <button type="button" class="qm-tb-a4" data-mcq-thumb-a4 title="Mở tờ Công thức A4 ngay trong bài">A4</button>
        <button type="button" class="qm-tb-nav qm-primary" data-mcq-thumb-next>Sau →</button>
      </div>
      <div id="qm-numpad" class="qm-numpad" hidden aria-label="Phím chèn nhanh ký tự số khoa học">
        <span class="qm-np-lbl">Chèn nhanh:</span>
        <button type="button" data-np="−">−</button>
        <button type="button" data-np="e">e</button>
        <button type="button" data-np="e-">e−</button>
        <button type="button" data-np=",">,</button>
        <button type="button" data-np=".">.</button>
        <button type="button" class="qm-np-done" id="qm-np-hide">Ẩn</button>
      </div>`;

    dialog.querySelectorAll('[data-close]').forEach(b => b.onclick = () => dialog.close());
    dialog.querySelector('#qm-menu-btn')?.addEventListener('click', () => {
      railOpen = !railOpen;
      dialog.querySelector('#qm-rail')?.classList.toggle('open', railOpen);
    });
    dialog.querySelector('#qm-a4-btn')?.addEventListener('click', () => toggleA4Pane());
    dialog.querySelector('#qm-a4-close')?.addEventListener('click', () => setA4Pane(false));
    dialog.querySelectorAll('[data-a4-jump]').forEach(b => b.onclick = () => setA4Pane(true, b.dataset.a4Jump));
    dialog.querySelector('#qm-const-btn')?.addEventListener('click', () => setConstPop(!constOpen));
    dialog.querySelector('#qm-const-close')?.addEventListener('click', () => setConstPop(false));

    dialog.querySelectorAll('[data-section]').forEach(b => b.onclick = () => {
      if (activeSection === b.dataset.section) return;
      clearAllSessionWrong();
      activeSection = b.dataset.section;
      railOpen = false;
      render(true);
    });
    dialog.querySelector('#qm-page')?.addEventListener('click', e => {
      const refLink = e.target.closest?.('a[data-a4-ref]');
      if (refLink && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
        e.preventDefault();
        setA4Pane(true, refLink.dataset.a4Ref);
        return;
      }
      if (railOpen) {
        railOpen = false;
        dialog.querySelector('#qm-rail')?.classList.remove('open');
      }
    });

    const numpad = dialog.querySelector('#qm-numpad');
    dialog.addEventListener('focusin', e => {
      const inp = e.target.closest?.('input[data-core-input], input[data-ex-corein]');
      if (inp && !inp.disabled) {
        activeNumInput = inp;
        if (numpad) numpad.hidden = false;
      } else if (numpad && !numpad.contains(e.target)) {
        activeNumInput = null;
        numpad.hidden = true;
      }
    });
    dialog.addEventListener('focusout', () => {
      setTimeout(() => {
        const ae = document.activeElement;
        if (!ae?.matches?.('input[data-core-input], input[data-ex-corein]') && !numpad?.contains(ae)) {
          activeNumInput = null;
          if (numpad) numpad.hidden = true;
        }
      }, 60);
    });
    numpad?.querySelectorAll('[data-np]').forEach(btn => {
      btn.addEventListener('pointerdown', e => {
        e.preventDefault();
        insertIntoNumInput(btn.dataset.np === '−' ? '-' : btn.dataset.np);
      });
    });
    dialog.querySelector('#qm-np-hide')?.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (numpad) numpad.hidden = true;
    });

    dialog.addEventListener('cancel', e => {
      if (a4Open) {
        e.preventDefault();
        setA4Pane(false);
      }
    });
    dialog.addEventListener('close', () => {
      clearAllSessionWrong();
      railOpen = false;
      setConstPop(false);
      if (numpad) numpad.hidden = true;
      activeNumInput = null;
      dialog.querySelector('#qm-rail')?.classList.remove('open');
      postVbar('show');
    });
  }

  function render(resetScroll = true) {
    if (!built) buildShell();
    const railEl = dialog.querySelector('#qm-rail');
    const pageEl = dialog.querySelector('#qm-page');
    const prevPageScroll = resetScroll ? 0 : (pageEl?.scrollTop || 0);
    const prevRailScroll = resetScroll ? 0 : (railEl?.scrollTop || 0);

    dialog.querySelectorAll('[data-section]').forEach(b => {
      const on = b.dataset.section === activeSection;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    railEl.classList.toggle('open', railOpen);

    if (activeSection === 'mcq') renderMcqMode(railEl, pageEl);
    else {
      const tb = dialog.querySelector('#qm-mcq-thumb');
      if (tb) tb.hidden = true;
      if (activeSection === 'essay') renderEssayMode(railEl, pageEl);
      else renderExamMode(railEl, pageEl);
    }

    if (!resetScroll) {
      pageEl.scrollTop = prevPageScroll;
      railEl.scrollTop = prevRailScroll;
    } else {
      pageEl.scrollTop = 0;
    }
  }

  function openQuiz(targetSection = null) {
    if (targetSection) activeSection = targetSection;
    if (!built) buildShell();
    clearAllSessionWrong();
    render(true);
    if (!dialog.open) dialog.showModal();
    postVbar('hide');
  }

  window.QuizMUI = {
    openList: () => openQuiz('essay'),
    openPopup: () => openQuiz('mcq'),
    openMcq: () => openQuiz('mcq'),
    openEssay: () => openQuiz('essay'),
    openSpecial: () => { essayState.week = 'special'; openQuiz('essay'); },
    openExam: () => openQuiz('exam'),
    openWeek: (w) => {
      essayState.week = w === 16 ? 'special' : String(w);
      essayState.kind = '';
      essayState.onlyUnsolved = false;
      openQuiz('essay');
    },
    close: () => { if (dialog.open) dialog.close(); },
  };

  openButton.onclick = () => {
    if (dialog.open) dialog.close();
    else openQuiz(activeSection || 'mcq');
  };

  document.addEventListener('keydown', e => {
    if (document.querySelector('.qm-lab-host[open]')) return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    const typing = !!e.target.closest?.('input,textarea,select,[contenteditable]');
    if (!typing && e.key?.toLowerCase() === 'm') {
      e.preventDefault();
      if (e.repeat) return;
      if (dialog.open) dialog.close();
      else openQuiz(activeSection || 'mcq');
      return;
    }
    if (!dialog.open || typing) return;
    if (e.key?.toLowerCase() === 'f' && !e.repeat) {
      e.preventDefault();
      toggleA4Pane();
      return;
    }
    if (activeSection !== 'mcq' || mcqState.view !== 'focus') return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      dialog.querySelector('#qm-mcq-next')?.click();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      dialog.querySelector('#qm-mcq-prev')?.click();
    } else if (/^[1-4]$/.test(e.key) || /^[a-dA-D]$/.test(e.key)) {
      if (e.repeat) return;
      const idx = /^[1-4]$/.test(e.key) ? Number(e.key) - 1 : LETTERS.indexOf(e.key.toUpperCase());
      const btns = dialog.querySelectorAll('.qm-card-focus .qm-choice:not(:disabled)');
      if (btns[idx]) { e.preventDefault(); btns[idx].click(); }
    }
  });
})();
