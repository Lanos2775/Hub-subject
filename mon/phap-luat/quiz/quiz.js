(() => {
  const dlg = document.getElementById('qm');
  const DATA = window.PLDC_QUIZ_DATA;
  if (!dlg || !DATA) return;

  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const CH_LABELS = { 0: 'Tổng hợp', 1: 'Bài 1', 2: 'Bài 2', 3: 'Bài 3', 4: 'Bài 4', 5: 'Bài 5', 6: 'Bài 6' };
  const PAGE_SIZE = 40;

  const STORE_ANS = 'pldc-lanos-quiz-ans-v1';
  const STORE_WRONG = 'pldc-lanos-quiz-wrong-v1';
  const STORE_STAR = 'pldc-lanos-quiz-star-v1';
  const STORE_PREFS = 'pldc-lanos-quiz-prefs-v1';
  const STORE_EXAMS = 'pldc-lanos-quiz-exams-v1';

  const loadJSON = (k, fallback) => {
    try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fallback; }
    catch { return fallback; }
  };

  let savedAns = loadJSON(STORE_ANS, {});
  let wrongPool = new Set(loadJSON(STORE_WRONG, []));
  let savedStar = new Set(loadJSON(STORE_STAR, []));
  let prefs = Object.assign(
    { view: 'focus', autoNext: true, shuffleOpts: false, streakBest: 0 },
    loadJSON(STORE_PREFS, {})
  );
  let examHistory = loadJSON(STORE_EXAMS, []);

  // Di chuyển mọi đáp án sai cũ vào wrongPool và xóa đáp án sai đang ghim để làm lại sạch sẽ
  let migrated = false;
  for (const [id, st] of Object.entries(savedAns)) {
    if (st && !st.ok) {
      wrongPool.add(id);
      delete savedAns[id];
      migrated = true;
    }
  }
  if (migrated) {
    try {
      localStorage.setItem(STORE_ANS, JSON.stringify(savedAns));
      localStorage.setItem(STORE_WRONG, JSON.stringify([...wrongPool]));
    } catch {}
  }

  // Đáp án sai tạm thời cho câu hiện tại (tự xóa khi chuyển sang câu khác hoặc đóng popup)
  let sessionWrong = {};

  const ALL_QS = Object.values(DATA.banks).flat();

  const SUBSET_LETTER_RE = /\b(cả\s+[a-d]\s*(và|&)\s*[a-d]\b(?!\s*[,và&]\s*[a-d])|(?:câu|ý|phương án|đáp án)\s+[a-d]\b|\b[a-d]\s*(?:và|&)\s*[a-d]\b)/i;
  const PIN_BOTTOM_RE = /\b(cả\s+[a-d]\s*,\s*[a-d]|cả\s+(?:ba|bốn|hai|2|3|4)|tất cả|đều đúng|đều sai|phương án trên|đáp án trên|ý trên|câu trên|không có (?:câu|đáp án|phương án))/i;

  let choiceOrderMap = new Map();
  let autoNextTimer = null;

  let state = {
    mode: 'practice',
    view: prefs.view === 'list' ? 'list' : 'focus',
    src: '450',
    ch: -1,
    status: 'all', // 'all' | 'unseen' | 'wrong' | 'star'
    shuffled: false,
    shuffleOpts: Boolean(prefs.shuffleOpts),
    autoNext: Boolean(prefs.autoNext),
    peekMode: false,
    search: '',
    pool: [],
    curIdx: 0,
    page: 0,
    streak: 0,
    railOpen: false,
    filtersOpen: false,
    hintOpenIds: new Set(),
    revealedIds: new Set(),
    customIds: null,
    customLabel: '',
    examQs: [],
    examPicks: {},
    examSubmitted: false,
    examLeftSec: 60 * 60,
    examTimerId: null,
    examCurIdx: 0
  };

  function persist() {
    try {
      localStorage.setItem(STORE_ANS, JSON.stringify(savedAns));
      localStorage.setItem(STORE_WRONG, JSON.stringify([...wrongPool]));
      localStorage.setItem(STORE_STAR, JSON.stringify([...savedStar]));
      localStorage.setItem(STORE_PREFS, JSON.stringify({
        view: state.view,
        autoNext: state.autoNext,
        shuffleOpts: state.shuffleOpts,
        streakBest: prefs.streakBest || 0
      }));
      localStorage.setItem(STORE_EXAMS, JSON.stringify(examHistory.slice(0, 10)));
    } catch {}
    window.dispatchEvent(new CustomEvent('pldc-quiz-updated'));
  }

  function clearSessionWrong(keepId = null) {
    for (const id of Object.keys(sessionWrong)) {
      if (id !== keepId) {
        delete sessionWrong[id];
        state.hintOpenIds.delete(id);
      }
    }
  }

  function clearAutoNext() {
    if (autoNextTimer) { clearTimeout(autoNextTimer); autoNextTimer = null; }
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    const sa = [...a].sort((x, y) => x - y);
    const sb = [...b].sort((x, y) => x - y);
    return sa.every((v, i) => v === sb[i]);
  }

  function normStr(s) {
    return String(s || '').normalize('NFC').toLowerCase();
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function fmtRich(s) {
    return esc(s)
      .replace(/\n/g, '<br>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\*([^*]+)\*/g, '<i>$1</i>');
  }

  function getBankList(srcId) {
    if (srcId === 'all') return ALL_QS;
    return DATA.banks[srcId] || [];
  }

  function getOptOrder(q) {
    const n = q.o.length;
    const idOrder = Array.from({ length: n }, (_, i) => i);
    if (!state.shuffleOpts) return idOrder;
    if (choiceOrderMap.has(q.id)) return choiceOrderMap.get(q.id);
    if (q.o.some(opt => SUBSET_LETTER_RE.test(normStr(opt)))) {
      choiceOrderMap.set(q.id, idOrder);
      return idOrder;
    }
    const free = [], pinned = [];
    for (let i = 0; i < n; i++) {
      if (PIN_BOTTOM_RE.test(normStr(q.o[i]))) pinned.push(i);
      else free.push(i);
    }
    const order = free.length > 1 ? [...shuffleArr(free), ...pinned] : idOrder;
    choiceOrderMap.set(q.id, order);
    return order;
  }

  function rebuildPool({ keepChoiceOrder = true } = {}) {
    clearAutoNext();
    clearSessionWrong();
    if (!keepChoiceOrder) choiceOrderMap.clear();
    let list = state.customIds
      ? ALL_QS.filter(q => state.customIds.has(q.id))
      : getBankList(state.src).slice();

    if (!state.customIds && state.ch !== -1) list = list.filter(q => q.ch === state.ch);
    if (state.status === 'unseen') list = list.filter(q => !savedAns[q.id]);
    else if (state.status === 'wrong') list = list.filter(q => wrongPool.has(q.id));
    else if (state.status === 'star') list = list.filter(q => savedStar.has(q.id));

    if (state.search.trim()) {
      const kw = normStr(state.search.trim());
      list = list.filter(q => normStr(q.q).includes(kw) || q.o.some(o => normStr(o).includes(kw)));
    }
    if (state.shuffled) list = shuffleArr(list);

    state.pool = list;
    state.curIdx = 0;
    state.page = 0;
    state.revealedIds.clear();
  }

  function stopTimer() {
    if (state.examTimerId) { clearInterval(state.examTimerId); state.examTimerId = null; }
  }

  function buildExamQuestions() {
    const mcqPool = [
      ...(DATA.banks.minhhoa || []),
      ...(DATA.banks.lms || []),
      ...(DATA.banks['450'] || [])
    ];
    const seen = new Set();
    const uniq = [];
    for (const q of shuffleArr(mcqPool)) {
      const k = normStr(q.q).replace(/[^a-z0-9à-ỹ]+/g, '');
      if (!seen.has(k)) { seen.add(k); uniq.push(q); }
    }
    const quotas = { 1: 8, 2: 6, 3: 6, 4: 6, 5: 7, 6: 7 };
    const picked = [];
    const pickedIds = new Set();
    for (const ch of [1, 2, 3, 4, 5, 6]) {
      uniq.filter(q => q.ch === ch).slice(0, quotas[ch]).forEach(q => { picked.push(q); pickedIds.add(q.id); });
    }
    if (picked.length < 40) {
      for (const q of uniq) {
        if (!pickedIds.has(q.id)) { picked.push(q); pickedIds.add(q.id); }
        if (picked.length >= 40) break;
      }
    }
    return shuffleArr(picked).slice(0, 40);
  }

  function startExam() {
    clearAutoNext();
    clearSessionWrong();
    stopTimer();
    choiceOrderMap.clear();
    state.examQs = buildExamQuestions();
    state.examPicks = {};
    state.examSubmitted = false;
    state.examLeftSec = 60 * 60;
    state.examCurIdx = 0;
    state.mode = 'exam';
    render({ resetScroll: true });
    state.examTimerId = setInterval(() => {
      if (!dlg.open || state.mode !== 'exam' || state.examSubmitted) { stopTimer(); return; }
      state.examLeftSec--;
      const el = document.getElementById('qm-timer');
      if (el) el.textContent = fmtTime(state.examLeftSec);
      if (state.examLeftSec <= 0) submitExam(true);
    }, 1000);
  }

  function submitExam(force = false) {
    if (!force) {
      const unanswered = state.examQs.filter(q => !(state.examPicks[q.id] && state.examPicks[q.id].length)).length;
      if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} câu chưa chọn đáp án. Vẫn nộp bài ngay chứ?`)) return;
    }
    stopTimer();
    state.examSubmitted = true;

    let correct = 0;
    const byCh = { 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0], 5: [0, 0], 6: [0, 0] };
    state.examQs.forEach(q => {
      const p = state.examPicks[q.id] || [];
      const ok = sameSet(p, q.a);
      if (ok) {
        correct++;
        savedAns[q.id] = { picked: p, ok: true };
        wrongPool.delete(q.id);
      } else {
        wrongPool.add(q.id);
      }
      if (byCh[q.ch]) { byCh[q.ch][1]++; if (ok) byCh[q.ch][0]++; }
    });

    const pct = Math.round((correct / state.examQs.length) * 100);
    examHistory.unshift({ ts: Date.now(), score: correct, total: state.examQs.length, pct, byCh });
    examHistory = examHistory.slice(0, 10);
    persist();
    render({ resetScroll: true });
  }

  function fmtTime(sec) {
    const s = Math.max(0, sec);
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function fmtDate(ts) {
    try {
      const d = new Date(ts);
      return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    } catch { return ''; }
  }

  function computeStats(bankList) {
    let ok = 0, wrong = 0, starred = 0;
    const byCh = {};
    for (let c = 1; c <= 6; c++) byCh[c] = { ok: 0, done: 0, total: 0 };
    for (const q of bankList) {
      const isOk = Boolean(savedAns[q.id]?.ok);
      const isWrong = wrongPool.has(q.id);
      if (isOk) ok++;
      if (isWrong) wrong++;
      if (savedStar.has(q.id)) starred++;
      if (byCh[q.ch]) {
        byCh[q.ch].total++;
        if (isOk) { byCh[q.ch].done++; byCh[q.ch].ok++; }
      }
    }
    const total = bankList.length;
    return { total, done: ok, ok, wrong, unseen: total - ok, starred, byCh };
  }

  function buildHintHtml(q, autoExpand) {
    const match = window.PldcHandbook?.match?.(q);
    if (!q.e && (!match || (!match.trap && !match.lesson))) return '';
    const isOpen = autoExpand || state.hintOpenIds.has(q.id);
    const lessonBtn = match?.lesson
      ? `<button type="button" class="qm-lesson-jump" data-go-lesson="${match.lesson.id}">📖 Xem lại ${esc(match.lesson.short)}</button>`
      : '';

    if (!q.e && !match?.trap) {
      return `<div class="qm-hint-bar">${lessonBtn}</div>`;
    }
    if (!isOpen) {
      return `<div class="qm-hint-bar">
        <button type="button" class="qm-hint-toggle" data-toggle-hint="${q.id}">💡 Xem giải thích${match?.trap ? ` (${esc(match.trap.ch)})` : ''}</button>
        ${lessonBtn}
      </div>`;
    }
    const title = q.e ? 'Giải thích chi tiết' : (match.trap ? match.trap.title : 'Gợi ý lý thuyết');
    const bodyParts = [];
    if (q.e) bodyParts.push(`<div>${fmtRich(q.e)}</div>`);
    if (match?.trap?.body) {
      bodyParts.push(`${q.e ? `<div style="margin-top:8px;font-weight:700;color:var(--main)">${esc(match.trap.title)}</div>` : ''}<div>${match.trap.body}</div>`);
    }
    return `
      <div class="qm-hint-box">
        <div class="qm-hint-head">
          ${match?.trap ? `<span class="qm-tag">${esc(match.trap.ch)}</span>` : ''}
          <b>💡 ${esc(title)}</b>
          <div style="margin-left:auto;display:flex;gap:6px;align-items:center">
            ${lessonBtn}
            <button type="button" class="qm-hint-toggle" data-toggle-hint="${q.id}">Ẩn</button>
          </div>
        </div>
        <div class="qm-hint-body">${bodyParts.join('')}</div>
      </div>`;
  }

  function renderCard(q, num, isExam, isFocus) {
    const order = getOptOrder(q);
    const isMulti = q.a.length > 1;
    const st = isExam ? null : (savedAns[q.id] || sessionWrong[q.id] || null);
    const isRevealed = !isExam && (state.peekMode || state.revealedIds.has(q.id));
    const picked = isExam ? (state.examPicks[q.id] || []) : (st ? st.picked : []);
    const locked = isExam ? state.examSubmitted : (Boolean(st) || isRevealed);
    const starOn = savedStar.has(q.id);
    const inWrongPool = !isExam && wrongPool.has(q.id);

    const optsHtml = order.map((origIdx, dispIdx) => {
      let ocls = 'qm-opt';
      if (locked) {
        if (q.a.includes(origIdx)) ocls += ' ok';
        else if (picked.includes(origIdx)) ocls += ' bad';
      } else if (picked.includes(origIdx)) {
        ocls += ' picked';
      }
      const keyHint = isFocus && !locked && dispIdx < 6 ? `title="Phím ${dispIdx + 1} hoặc ${LETTERS[dispIdx]}"` : '';
      return `<button type="button" class="${ocls}" data-qid="${q.id}" data-orig="${origIdx}" ${locked ? 'disabled' : ''} ${keyHint}>
        <span class="qm-opt-key">${LETTERS[dispIdx] || dispIdx + 1}</span>
        <span>${esc(q.o[origIdx])}</span>
      </button>`;
    }).join('');

    const ansDisplayLetters = order
      .map((origIdx, dispIdx) => q.a.includes(origIdx) ? LETTERS[dispIdx] : null)
      .filter(Boolean)
      .join(', ');

    let fbHtml = '';
    let hintHtml = '';
    if (isExam && state.examSubmitted) {
      const isOk = sameSet(picked, q.a);
      fbHtml = `<div class="qm-fb ${isOk ? 'ok' : 'bad'}">${isOk ? `✓ Chính xác! Đáp án: ${ansDisplayLetters}` : (picked.length ? `✕ Chưa đúng. Đáp án đúng là: ${ansDisplayLetters}` : `○ Bỏ trống. Đáp án đúng là: ${ansDisplayLetters}`)}</div>`;
      hintHtml = buildHintHtml(q, !isOk);
    } else if (!isExam && st) {
      const isOk = st.ok;
      fbHtml = `<div class="qm-fb ${isOk ? 'ok' : 'bad'}">${isOk ? `✓ Chính xác! Đáp án: ${ansDisplayLetters}` : `✕ Chưa đúng. Đáp án đúng là: ${ansDisplayLetters} · (Đã thêm vào Ôn câu sai — rời câu sẽ tự xóa đáp án sai)`}</div>`;
      hintHtml = buildHintHtml(q, !isOk || Boolean(q.e));
    } else if (!isExam && isRevealed) {
      fbHtml = `<div class="qm-fb peek">👁 Đáp án đúng: <b>${ansDisplayLetters}</b></div>`;
      hintHtml = buildHintHtml(q, isFocus);
    } else if (isMulti && !isExam) {
      fbHtml = `<div style="margin-top:10px"><button type="button" class="qm-primary" data-check-multi="${q.id}">Kiểm tra (chọn ${q.a.length} ý)</button></div>`;
    }

    return `
      <article class="qm-card ${isFocus ? 'qm-card-focus' : ''}" id="qcard-${q.id}">
        <div class="qm-card-head">
          <span class="qm-code">Câu ${num}</span>
          <span class="qm-tag">${CH_LABELS[q.ch] || 'Tổng hợp'}</span>
          ${inWrongPool ? `<span class="qm-tag" style="color:var(--qm-bad);border-color:var(--qm-bad)">Từng sai</span>` : ''}
          ${isMulti ? `<span class="qm-tag qm-tag-multi">Chọn ${q.a.length} đáp án</span>` : ''}
          ${!isExam ? `<button type="button" class="qm-star-btn ${starOn ? 'on' : ''}" data-star="${q.id}" title="Đánh dấu câu hay nhầm (Phím S)">${starOn ? '★ Đã dấu' : '☆ Đánh dấu'}</button>` : ''}
          ${(!isExam && (st || state.revealedIds.has(q.id))) ? `<button type="button" class="qm-retry-btn" data-retry="${q.id}" title="Làm lại câu này (Phím R)">↺ Làm lại</button>` : ''}
          ${(!isExam && !st && !isRevealed && isFocus) ? `<button type="button" class="qm-retry-btn" data-reveal="${q.id}" title="Lật nhanh đáp án (Phím Space)" style="margin-left:auto">👁 Xem đáp án</button>` : ''}
        </div>
        <div class="qm-prompt">${esc(q.q)}</div>
        <div class="qm-opts">${optsHtml}</div>
        ${fbHtml}
        ${hintHtml}
      </article>`;
  }

  function render({ resetScroll = false } = {}) {
    const isExam = state.mode === 'exam';
    const isFocus = state.view === 'focus';
    const list = isExam ? state.examQs : state.pool;
    const total = list.length;

    if (isExam) {
      state.examCurIdx = Math.max(0, Math.min(Math.max(0, total - 1), state.examCurIdx));
    } else {
      state.curIdx = Math.max(0, Math.min(Math.max(0, total - 1), state.curIdx));
      if (isFocus) state.page = Math.floor(state.curIdx / PAGE_SIZE);
    }

    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (!isExam && state.page >= totalPages) state.page = totalPages - 1;
    const startIdx = isExam ? 0 : state.page * PAGE_SIZE;
    const endIdx = isExam ? total : Math.min(total, startIdx + PAGE_SIZE);
    const pageItems = list.slice(startIdx, endIdx);

    const curBank = state.customIds ? ALL_QS.filter(q => state.customIds.has(q.id)) : getBankList(state.src);
    const bankStats = computeStats(curBank);
    const chScopedBank = (!state.customIds && state.ch !== -1) ? curBank.filter(q => q.ch === state.ch) : curBank;
    const scopeStats = computeStats(chScopedBank);

    const examAnswered = isExam ? state.examQs.filter(q => (state.examPicks[q.id] || []).length > 0).length : 0;

    const headHtml = `
      <div class="qm-head">
        <button type="button" id="qm-rail-toggle" class="qm-rail-btn" title="Mở/ẩn bảng số câu">☰</button>
        <span class="qm-badge">${isExam ? 'THI THỬ THL1057' : 'QUIZ M'}</span>
        <h2 class="qm-title">${isExam ? `Thi thử 40 câu (${examAnswered}/40 đã chọn)` : 'Luyện thi Nhà nước & Pháp luật đại cương'}</h2>
        ${isExam ? `<span class="qm-timer" id="qm-timer">${fmtTime(state.examLeftSec)}</span>` : ''}
        <div class="qm-seg" role="group" aria-label="Chế độ xem">
          <button type="button" class="${isFocus ? 'active' : ''}" data-view="focus" title="Học tập trung 1 câu + phím tắt 1-4, ←/→ (Phím V)">🎯 Từng câu</button>
          <button type="button" class="${!isFocus ? 'active' : ''}" data-view="list" title="Xem danh sách 40 câu/trang (Phím V)">📋 Danh sách</button>
        </div>
        ${!isExam ? `<button type="button" id="qm-filter-toggle" class="qm-filter-btn ${state.filtersOpen ? 'active' : ''}" title="Mở/ẩn bộ lọc">⚙ Bộ lọc</button>` : ''}
        <div class="qm-head-r">
          ${isExam
            ? (!state.examSubmitted
                ? `<button type="button" class="qm-primary" id="qm-submit-exam">Nộp bài (${examAnswered}/40)</button>`
                : `<button type="button" class="qm-primary" id="qm-new-exam">Làm đề mới (40c)</button>`)
              + `<button type="button" id="qm-back-practice">← Luyện tập</button>`
            : `<button type="button" class="qm-primary" id="qm-start-exam">⚡ Thi thử 40c / 60p</button>
               <button type="button" id="qm-open-hb" title="Mở Sổ tay 20 bẫy">Sổ bẫy (H)</button>`
          }
          <button type="button" id="qm-close" aria-label="Đóng">✕</button>
        </div>
      </div>`;

    let filtersHtml = '';
    if (!isExam) {
      const srcBtns = [
        ...DATA.meta.sources,
        { id: 'all', name: `Tất cả (${ALL_QS.length})` }
      ].map(s =>
        `<button type="button" class="${!state.customIds && state.src === s.id ? 'active' : ''}" data-src="${s.id}">${esc(s.name)}</button>`
      ).join('');

      const chBtns = [
        { id: -1, lbl: 'Mọi bài' },
        { id: 1, lbl: 'Bài 1' },
        { id: 2, lbl: 'Bài 2' },
        { id: 3, lbl: 'Bài 3' },
        { id: 4, lbl: 'Bài 4' },
        { id: 5, lbl: 'Bài 5' },
        { id: 6, lbl: 'Bài 6' }
      ].map(c => `<button type="button" class="${state.ch === c.id ? 'active' : ''}" data-ch="${c.id}" ${state.customIds ? 'disabled' : ''}>${c.lbl}</button>`).join('');

      const okPct = bankStats.total ? (bankStats.ok / bankStats.total) * 100 : 0;
      const wrongPct = bankStats.total ? (bankStats.wrong / bankStats.total) * 100 : 0;

      const chMastery = [1, 2, 3, 4, 5, 6].map(c => {
        const st = bankStats.byCh[c];
        if (!st || !st.total) return '';
        return `<button type="button" class="qm-ch-chip" data-ch="${c}" title="Lọc nhanh Bài ${c}">B${c}: ${st.ok}/${st.total}</button>`;
      }).filter(Boolean).join('');

      filtersHtml = `
        <div class="qm-filters ${state.filtersOpen ? 'open' : ''}">
          <div class="qm-frow">
            ${srcBtns}
            <span class="qm-sep"></span>
            ${chBtns}
            ${state.customIds ? `<button type="button" class="active" id="qm-clear-custom">✕ Thoát "${esc(state.customLabel)}"</button>` : ''}
          </div>
          <div class="qm-frow">
            <button type="button" class="${state.status === 'all' ? 'active' : ''}" data-status="all">Tất cả (${scopeStats.total})</button>
            <button type="button" class="${state.status === 'unseen' ? 'active' : ''}" data-status="unseen">Chưa làm (${scopeStats.unseen})</button>
            <button type="button" class="${state.status === 'wrong' ? 'active qm-btn-bad' : (scopeStats.wrong ? 'qm-btn-bad-soft' : '')}" data-status="wrong">🔥 Ôn câu sai (${scopeStats.wrong})</button>
            <button type="button" class="${state.status === 'star' ? 'active' : ''}" data-status="star">★ Đánh dấu (${scopeStats.starred})</button>
            <span class="qm-sep"></span>
            <button type="button" class="${state.shuffled ? 'active' : ''}" id="qm-f-shuf">Xáo câu</button>
            ${state.shuffled ? `<button type="button" id="qm-f-reshuf">↻ Xáo lại</button>` : ''}
            <button type="button" class="${state.shuffleOpts ? 'active' : ''}" id="qm-f-shufopt">Đảo A/B/C/D</button>
            ${isFocus
              ? `<button type="button" class="${state.autoNext ? 'active' : ''}" id="qm-f-autonext">Tự chuyển</button>`
              : `<button type="button" class="${state.peekMode ? 'active' : ''}" id="qm-f-peek">👁 Hiện đáp án</button>`
            }
            <input type="search" class="qm-search" id="qm-search" value="${esc(state.search)}" placeholder="Tìm câu / từ khóa...">
            ${state.status === 'wrong' && scopeStats.wrong ? `<button type="button" id="qm-clear-wrong" title="Xóa danh sách câu sai đang lọc">✕ Xóa ds sai</button>` : ''}
            <button type="button" id="qm-reset-src" title="Xóa kết quả đã làm của bộ đang chọn">↺ Xóa tiến độ</button>
          </div>
          <div class="qm-mastery">
            <div class="qm-mbar" title="Đúng ${bankStats.ok} · Cần ôn lại ${bankStats.wrong} · Chưa làm ${bankStats.unseen}">
              <span class="qm-mbar-ok" style="width:${okPct.toFixed(2)}%"></span>
              <span class="qm-mbar-bad" style="width:${wrongPct.toFixed(2)}%"></span>
            </div>
            <div class="qm-mstats">
              <span>Đúng <b style="color:var(--qm-ok)">${bankStats.ok}</b> · Câu sai <b style="color:var(--qm-bad)">${bankStats.wrong}</b> / ${bankStats.total}</span>
              ${state.streak >= 2 ? `<span class="qm-streak">🔥 Chuỗi ${state.streak}${prefs.streakBest > state.streak ? ` (max ${prefs.streakBest})` : ''}</span>` : ''}
              <span class="qm-ch-chips">${chMastery}</span>
            </div>
          </div>
        </div>`;
    }

    const activeGlobalIdx = isExam ? state.examCurIdx : state.curIdx;
    let railHtml = `<div class="qm-rgrp">${isExam ? '40 câu thi thử' : `Trang ${state.page + 1}/${totalPages} (${total ? startIdx + 1 : 0}–${endIdx})`}</div>`;
    pageItems.forEach((q, idx) => {
      const globalIdx = startIdx + idx;
      const globalNum = globalIdx + 1;
      let cls = 'qm-rb';
      if (isFocus && globalIdx === activeGlobalIdx) cls += ' qm-cur';
      if (isExam) {
        const p = state.examPicks[q.id] || [];
        if (state.examSubmitted) cls += sameSet(p, q.a) ? ' qm-ok' : ' qm-bad';
        else if (p.length) cls += ' qm-picked';
      } else {
        if (savedAns[q.id]?.ok) cls += ' qm-ok';
        else if (sessionWrong[q.id] || wrongPool.has(q.id)) cls += ' qm-bad';
        if (savedStar.has(q.id)) cls += ' qm-star';
      }
      railHtml += `<button type="button" class="${cls}" data-jump-idx="${globalIdx}" data-jump-id="${q.id}">${globalNum}</button>`;
    });

    let examBanner = '';
    if (isExam && state.examSubmitted) {
      let correct = 0;
      const wrongIds = [];
      const byCh = { 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0], 5: [0, 0], 6: [0, 0] };
      state.examQs.forEach(q => {
        const ok = sameSet(state.examPicks[q.id] || [], q.a);
        if (ok) correct++;
        else wrongIds.push(q.id);
        if (byCh[q.ch]) { byCh[q.ch][1]++; if (ok) byCh[q.ch][0]++; }
      });
      const pct = Math.round((correct / state.examQs.length) * 100);
      const score10 = ((correct / state.examQs.length) * 10).toFixed(2);
      const ready = pct >= 85;
      const histHtml = examHistory.length > 1
        ? `<div class="qm-exam-hist">Lịch sử gần đây: ${examHistory.slice(0, 5).map(h => `<span>${fmtDate(h.ts)}: <b>${h.score}/${h.total}</b> (${h.pct}%)</span>`).join(' · ')}</div>`
        : '';
      const chLine = [1, 2, 3, 4, 5, 6].map(c => `Bài ${c}: <b style="color:var(--ink)">${byCh[c][0]}/${byCh[c][1]}</b>`).join(' · ');
      examBanner = `
        <div class="qm-exam-res">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
            <h3>Kết quả Thi thử: ${correct}/${state.examQs.length} câu (${pct}% · ${score10}/10 điểm) ${ready ? '— ★ ĐẠT CHUẨN ĐI THI (≥85%)!' : '— Rà lại câu sai bên dưới!'}</h3>
            ${wrongIds.length ? `<button type="button" class="qm-primary" id="qm-drill-exam-wrong">🔥 Ôn ngay ${wrongIds.length} câu vừa sai</button>` : ''}
          </div>
          <div style="font:600 13px/1.6 var(--qm-font-ui);color:var(--mut);margin-top:4px">${chLine}</div>
          ${histHtml}
        </div>`;
    }

    const pageOptions = totalPages > 1
      ? Array.from({ length: totalPages }, (_, i) => `<option value="${i}" ${i === state.page ? 'selected' : ''}>Trang ${i + 1}/${totalPages} (${i * PAGE_SIZE + 1}–${Math.min(total, (i + 1) * PAGE_SIZE)})</option>`).join('')
      : '';

    const pagerHtml = (!isExam && !isFocus && total > PAGE_SIZE) ? `
      <div class="qm-pager">
        <span>Hiển thị câu <b>${startIdx + 1}–${endIdx}</b> / <b>${total}</b> câu khớp bộ lọc</span>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
          <button type="button" data-page-nav="prev" ${state.page === 0 ? 'disabled' : ''}>← Trang trước</button>
          <select class="qm-page-sel" aria-label="Chọn trang">${pageOptions}</select>
          <button type="button" data-page-nav="next" ${state.page >= totalPages - 1 ? 'disabled' : ''}>Trang sau →</button>
        </div>
      </div>` : '';

    let mainBodyHtml = '';
    let thumbBarHtml = '';
    if (!total) {
      mainBodyHtml = `<div class="qm-empty">
        <div style="font-size:17px;font-weight:700;color:var(--ink);margin-bottom:6px">Không có câu nào khớp bộ lọc hiện tại</div>
        <div class="mut">${state.status === 'wrong' ? 'Tuyệt vời — bạn đã vượt qua hết các câu từng làm sai trong phạm vi này!' : 'Thử chuyển sang "Tất cả" hoặc xóa từ khóa tìm kiếm.'}</div>
        <button type="button" class="qm-primary" id="qm-reset-filters" style="margin-top:12px">Hiện tất cả câu hỏi</button>
      </div>`;
    } else if (isFocus) {
      const idx = activeGlobalIdx;
      const q = list[idx];
      const hasPrev = idx > 0;
      const hasNext = idx < total - 1;
      const pageJumpMini = (!isExam && totalPages > 1)
        ? `<select class="qm-page-sel" aria-label="Nhảy nhanh trang">${pageOptions}</select>`
        : '';
      mainBodyHtml = `
        <div class="qm-focus-wrap">
          <div class="qm-focus-top">
            <span class="qm-focus-pos">Câu <b>${idx + 1}</b> / ${total}${state.shuffled ? ' · Đã xáo' : ''}${state.shuffleOpts ? ' · Đảo A-D' : ''}</span>
            <div class="qm-focus-top-nav" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              ${pageJumpMini}
              <button type="button" id="qm-focus-prev" ${!hasPrev ? 'disabled' : ''}>← Câu trước</button>
              <button type="button" class="qm-primary" id="qm-focus-next" ${!hasNext ? 'disabled' : ''}>Câu tiếp →</button>
            </div>
          </div>
          ${renderCard(q, idx + 1, isExam, true)}
          <div class="qm-kbd-bar">
            <span><kbd>1</kbd>–<kbd>4</kbd> / <kbd>A</kbd>–<kbd>D</kbd> Chọn</span>
            <span><kbd>←</kbd> <kbd>→</kbd> / <kbd>Enter</kbd> Chuyển câu</span>
            ${!isExam ? `<span><kbd>Space</kbd> Xem đáp án / Tiếp</span><span><kbd>H</kbd> Sổ bẫy</span><span><kbd>S</kbd> ★ Đánh dấu</span><span><kbd>R</kbd> Làm lại</span>` : ''}
            <span><kbd>V</kbd> Đổi Từng câu ↔ Danh sách</span>
          </div>
        </div>`;
      thumbBarHtml = `
        <div class="qm-thumb-bar" role="navigation" aria-label="Điều hướng câu nhanh trên điện thoại">
          <button type="button" class="qm-tb-nav" data-thumb-prev ${!hasPrev ? 'disabled' : ''}>← Trước</button>
          <button type="button" class="qm-tb-pos" data-thumb-rail title="Mở danh sách số câu">${idx + 1} / ${total}</button>
          ${!isExam ? `<button type="button" class="qm-tb-hb" data-thumb-hb title="Mở Sổ bẫy ngay trong bài">Sổ bẫy</button>` : ''}
          <button type="button" class="qm-tb-nav qm-primary" data-thumb-next ${!hasNext ? 'disabled' : ''}>Sau →</button>
        </div>`;
    } else {
      mainBodyHtml = `
        ${pagerHtml}
        <div class="qm-list">${pageItems.map((q, idx) => renderCard(q, startIdx + idx + 1, isExam, false)).join('')}</div>
        ${pagerHtml}`;
    }

    const prevScroll = resetScroll ? 0 : (dlg.querySelector('.qm-page')?.scrollTop || 0);
    const prevRailScroll = resetScroll ? 0 : (dlg.querySelector('.qm-rail')?.scrollTop || 0);

    dlg.innerHTML = `
      ${headHtml}
      ${filtersHtml}
      <div class="qm-layout">
        <aside class="qm-rail ${state.railOpen ? 'open' : ''}" aria-label="Điều hướng nhanh câu hỏi">${railHtml}</aside>
        <div class="qm-page">
          ${examBanner}
          ${mainBodyHtml}
        </div>
      </div>
      ${thumbBarHtml}`;

    bindEvents(isExam, isFocus, list, total, totalPages, pageItems);

    if (dlg.querySelector('.qm-page') && !resetScroll) dlg.querySelector('.qm-page').scrollTop = prevScroll;
    if (dlg.querySelector('.qm-rail') && !resetScroll) dlg.querySelector('.qm-rail').scrollTop = prevRailScroll;
    if (isFocus) dlg.querySelector('.qm-rb.qm-cur')?.scrollIntoView({ block: 'nearest' });
  }

  function answerPractice(q, pickedOrigIndices) {
    clearAutoNext();
    // Xóa đáp án sai tạm của các câu khác nếu đang ở List view
    clearSessionWrong(q.id);
    const ok = sameSet(pickedOrigIndices, q.a);
    state.revealedIds.delete(q.id);
    if (ok) {
      savedAns[q.id] = { picked: pickedOrigIndices, ok: true };
      delete sessionWrong[q.id];
      wrongPool.delete(q.id);
      state.streak++;
      if (state.streak > (prefs.streakBest || 0)) prefs.streakBest = state.streak;
    } else {
      sessionWrong[q.id] = { picked: pickedOrigIndices, ok: false };
      wrongPool.add(q.id);
      state.streak = 0;
    }
    persist();
    render();

    if (state.view === 'focus' && state.autoNext && ok && state.curIdx < state.pool.length - 1) {
      const targetIdx = state.curIdx + 1;
      autoNextTimer = setTimeout(() => {
        autoNextTimer = null;
        if (!dlg.open || state.mode !== 'practice' || state.view !== 'focus') return;
        clearSessionWrong();
        state.curIdx = targetIdx;
        render({ resetScroll: true });
      }, 750);
    }
  }

  function bindEvents(isExam, isFocus, list, total, totalPages, pageItems) {
    document.getElementById('qm-close')?.addEventListener('click', () => { clearAutoNext(); clearSessionWrong(); stopTimer(); dlg.close(); });
    document.getElementById('qm-rail-toggle')?.addEventListener('click', () => {
      state.railOpen = !state.railOpen;
      dlg.querySelector('.qm-rail')?.classList.toggle('open', state.railOpen);
    });
    document.getElementById('qm-filter-toggle')?.addEventListener('click', () => {
      state.filtersOpen = !state.filtersOpen;
      document.getElementById('qm-filter-toggle')?.classList.toggle('active', state.filtersOpen);
      dlg.querySelector('.qm-filters')?.classList.toggle('open', state.filtersOpen);
    });
    document.getElementById('qm-start-exam')?.addEventListener('click', startExam);
    document.getElementById('qm-new-exam')?.addEventListener('click', startExam);
    document.getElementById('qm-submit-exam')?.addEventListener('click', () => submitExam(false));
    document.getElementById('qm-back-practice')?.addEventListener('click', () => {
      clearAutoNext(); clearSessionWrong(); stopTimer();
      state.mode = 'practice';
      if (!state.pool.length) rebuildPool();
      render({ resetScroll: true });
    });
    document.getElementById('qm-open-hb')?.addEventListener('click', () => {
      clearAutoNext(); window.PldcHandbook?.open();
    });

    dlg.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => {
      clearAutoNext(); clearSessionWrong();
      const v = b.dataset.view;
      if (state.view === v) return;
      state.view = v;
      if (v === 'focus' && !isExam) state.curIdx = Math.min(Math.max(0, total - 1), state.page * PAGE_SIZE);
      else if (v === 'list' && !isExam) state.page = Math.floor(state.curIdx / PAGE_SIZE);
      persist();
      render({ resetScroll: true });
    }));

    dlg.querySelectorAll('[data-src]').forEach(b => b.addEventListener('click', () => {
      state.customIds = null; state.customLabel = '';
      state.src = b.dataset.src;
      rebuildPool();
      render({ resetScroll: true });
    }));
    dlg.querySelectorAll('[data-ch]').forEach(b => b.addEventListener('click', () => {
      if (state.customIds) return;
      state.ch = +b.dataset.ch;
      rebuildPool();
      render({ resetScroll: true });
    }));
    dlg.querySelectorAll('[data-status]').forEach(b => b.addEventListener('click', () => {
      state.status = b.dataset.status;
      rebuildPool();
      render({ resetScroll: true });
    }));
    document.getElementById('qm-clear-custom')?.addEventListener('click', () => {
      state.customIds = null; state.customLabel = '';
      rebuildPool();
      render({ resetScroll: true });
    });
    document.getElementById('qm-reset-filters')?.addEventListener('click', () => {
      state.customIds = null; state.customLabel = '';
      state.status = 'all'; state.ch = -1; state.search = '';
      rebuildPool();
      render({ resetScroll: true });
    });

    document.getElementById('qm-f-shuf')?.addEventListener('click', () => {
      state.shuffled = !state.shuffled;
      rebuildPool();
      render({ resetScroll: true });
    });
    document.getElementById('qm-f-reshuf')?.addEventListener('click', () => {
      rebuildPool({ keepChoiceOrder: false });
      render({ resetScroll: true });
    });
    document.getElementById('qm-f-shufopt')?.addEventListener('click', () => {
      state.shuffleOpts = !state.shuffleOpts;
      choiceOrderMap.clear();
      persist();
      render();
    });
    document.getElementById('qm-f-autonext')?.addEventListener('click', () => {
      clearAutoNext();
      state.autoNext = !state.autoNext;
      persist();
      render();
    });
    document.getElementById('qm-f-peek')?.addEventListener('click', () => {
      state.peekMode = !state.peekMode;
      render();
    });

    document.getElementById('qm-clear-wrong')?.addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ danh sách câu sai đang lọc?')) return;
      state.pool.forEach(q => wrongPool.delete(q.id));
      clearSessionWrong();
      persist();
      rebuildPool();
      render({ resetScroll: true });
    });

    document.getElementById('qm-reset-src')?.addEventListener('click', () => {
      const targetList = state.customIds ? ALL_QS.filter(q => state.customIds.has(q.id)) : getBankList(state.src);
      const label = state.customIds ? state.customLabel : (state.src === 'all' ? `toàn bộ ${ALL_QS.length} câu` : (DATA.meta.sources.find(s => s.id === state.src)?.name || state.src));
      if (!confirm(`Xóa toàn bộ kết quả đã làm của "${label}" để luyện lại từ đầu?`)) return;
      targetList.forEach(q => { delete savedAns[q.id]; wrongPool.delete(q.id); });
      clearSessionWrong();
      state.streak = 0;
      persist();
      if (state.status === 'unseen' || state.status === 'wrong') rebuildPool();
      render();
    });

    document.getElementById('qm-drill-exam-wrong')?.addEventListener('click', () => {
      const wrongIds = new Set(state.examQs.filter(q => !sameSet(state.examPicks[q.id] || [], q.a)).map(q => q.id));
      if (!wrongIds.size) return;
      stopTimer();
      clearSessionWrong();
      state.mode = 'practice';
      state.view = 'focus';
      state.status = 'all';
      state.search = '';
      state.customIds = wrongIds;
      state.customLabel = `${wrongIds.size} câu sai đề thi thử`;
      wrongIds.forEach(id => { delete savedAns[id]; wrongPool.add(id); });
      persist();
      rebuildPool();
      render({ resetScroll: true });
    });

    const srch = document.getElementById('qm-search');
    if (srch) {
      srch.addEventListener('input', () => {
        state.search = srch.value;
        rebuildPool();
        render({ resetScroll: true });
        const s2 = document.getElementById('qm-search');
        if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
      });
    }

    dlg.querySelectorAll('[data-page-nav="prev"]').forEach(b => b.addEventListener('click', () => {
      if (state.page > 0) { clearSessionWrong(); state.page--; state.curIdx = state.page * PAGE_SIZE; render({ resetScroll: true }); }
    }));
    dlg.querySelectorAll('[data-page-nav="next"]').forEach(b => b.addEventListener('click', () => {
      if (state.page < totalPages - 1) { clearSessionWrong(); state.page++; state.curIdx = state.page * PAGE_SIZE; render({ resetScroll: true }); }
    }));
    dlg.querySelectorAll('.qm-page-sel').forEach(sel => sel.addEventListener('change', () => {
      clearAutoNext(); clearSessionWrong();
      state.page = +sel.value;
      state.curIdx = state.page * PAGE_SIZE;
      render({ resetScroll: true });
    }));

    const goPrevFocus = () => {
      clearAutoNext(); clearSessionWrong();
      if (isExam && state.examCurIdx > 0) { state.examCurIdx--; render({ resetScroll: true }); return true; }
      if (!isExam && state.curIdx > 0) { state.curIdx--; render({ resetScroll: true }); return true; }
      return false;
    };
    const goNextFocus = () => {
      clearAutoNext(); clearSessionWrong();
      if (isExam && state.examCurIdx < total - 1) { state.examCurIdx++; render({ resetScroll: true }); return true; }
      if (!isExam && state.curIdx < total - 1) { state.curIdx++; render({ resetScroll: true }); return true; }
      return false;
    };
    document.getElementById('qm-focus-prev')?.addEventListener('click', goPrevFocus);
    document.getElementById('qm-focus-next')?.addEventListener('click', goNextFocus);
    dlg.querySelector('[data-thumb-prev]')?.addEventListener('click', goPrevFocus);
    dlg.querySelector('[data-thumb-next]')?.addEventListener('click', goNextFocus);
    dlg.querySelector('[data-thumb-rail]')?.addEventListener('click', () => {
      state.railOpen = !state.railOpen;
      dlg.querySelector('.qm-rail')?.classList.toggle('open', state.railOpen);
    });
    dlg.querySelector('[data-thumb-hb]')?.addEventListener('click', () => {
      clearAutoNext(); window.PldcHandbook?.open();
    });

    // Vuốt trái/phải mượt để chuyển câu trên điện thoại (chế độ Từng câu)
    const focusWrap = dlg.querySelector('.qm-focus-wrap');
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
        if (e.touches.length !== 1 || state.railOpen) return;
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
        const idx = isExam ? state.examCurIdx : state.curIdx;
        const atEdge = (dx > 0 && idx <= 0) || (dx < 0 && idx >= total - 1);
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
          if (dx < 0) goNextFocus(); else goPrevFocus();
        } else {
          resetCard();
        }
      }, { passive: true });
      focusWrap.addEventListener('touchcancel', () => { sx = 0; sy = 0; locked = null; resetCard(); }, { passive: true });
    }

    dlg.querySelectorAll('[data-jump-idx]').forEach(b => b.addEventListener('click', () => {
      clearAutoNext(); clearSessionWrong();
      const idx = +b.dataset.jumpIdx;
      state.railOpen = false;
      if (isFocus) {
        if (isExam) state.examCurIdx = idx;
        else state.curIdx = idx;
        render({ resetScroll: true });
      } else {
        dlg.querySelector('.qm-rail')?.classList.remove('open');
        document.getElementById('qcard-' + b.dataset.jumpId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }));

    dlg.querySelectorAll('[data-star]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.star;
      if (savedStar.has(id)) savedStar.delete(id); else savedStar.add(id);
      persist();
      render();
    }));
    dlg.querySelectorAll('[data-retry]').forEach(b => b.addEventListener('click', () => {
      clearAutoNext();
      const id = b.dataset.retry;
      delete savedAns[id];
      delete sessionWrong[id];
      state.revealedIds.delete(id);
      persist();
      render();
    }));
    dlg.querySelectorAll('[data-reveal]').forEach(b => b.addEventListener('click', () => {
      clearAutoNext();
      state.revealedIds.add(b.dataset.reveal);
      render();
    }));
    dlg.querySelectorAll('[data-toggle-hint]').forEach(b => b.addEventListener('click', () => {
      clearAutoNext();
      const id = b.dataset.toggleHint;
      if (state.hintOpenIds.has(id)) state.hintOpenIds.delete(id);
      else state.hintOpenIds.add(id);
      render();
    }));
    dlg.querySelectorAll('[data-go-lesson]').forEach(b => b.addEventListener('click', () => {
      clearAutoNext(); clearSessionWrong();
      dlg.close();
      window.PldcApp?.goLesson(b.dataset.goLesson);
    }));

    const visibleQs = isFocus && total ? [list[isExam ? state.examCurIdx : state.curIdx]] : pageItems;
    const byId = new Map(visibleQs.map(q => [q.id, q]));

    dlg.querySelectorAll('.qm-opt').forEach(b => b.addEventListener('click', () => {
      const q = byId.get(b.dataset.qid);
      if (!q) return;
      const origIdx = +b.dataset.orig;
      if (isExam) {
        if (q.a.length > 1) {
          const cur = new Set(state.examPicks[q.id] || []);
          if (cur.has(origIdx)) cur.delete(origIdx); else cur.add(origIdx);
          state.examPicks[q.id] = [...cur];
        } else {
          state.examPicks[q.id] = [origIdx];
        }
        render();
      } else {
        if (q.a.length > 1) b.classList.toggle('picked');
        else answerPractice(q, [origIdx]);
      }
    }));

    dlg.querySelectorAll('[data-check-multi]').forEach(b => b.addEventListener('click', () => {
      const q = byId.get(b.dataset.checkMulti);
      if (!q) return;
      const card = document.getElementById('qcard-' + q.id);
      const picked = [...card.querySelectorAll('.qm-opt.picked')].map(el => +el.dataset.orig);
      if (!picked.length) return;
      answerPractice(q, picked);
    }));
  }

  document.addEventListener('keydown', e => {
    if (!dlg.open || document.getElementById('hb')?.open) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const k = e.key;
    if (k === 'v' || k === 'V') {
      e.preventDefault();
      dlg.querySelector(`[data-view="${state.view === 'focus' ? 'list' : 'focus'}"]`)?.click();
      return;
    }
    if ((k === 'h' || k === 'H') && state.mode !== 'exam') {
      e.preventDefault();
      clearAutoNext();
      window.PldcHandbook?.open();
      return;
    }

    if (state.view !== 'focus') return;
    const isExam = state.mode === 'exam';
    const list = isExam ? state.examQs : state.pool;
    if (!list.length) return;
    const curIdx = isExam ? state.examCurIdx : state.curIdx;
    const q = list[curIdx];
    if (!q) return;

    let optDispIdx = -1;
    if (/^[1-6]$/.test(k)) optDispIdx = Number(k) - 1;
    else if (/^[a-fA-F]$/.test(k)) optDispIdx = LETTERS.indexOf(k.toUpperCase());

    if (optDispIdx >= 0) {
      const btns = dlg.querySelectorAll('.qm-card-focus .qm-opt:not(:disabled)');
      if (btns[optDispIdx]) { e.preventDefault(); btns[optDispIdx].click(); }
      return;
    }

    if (k === 'ArrowRight') {
      e.preventDefault();
      document.getElementById('qm-focus-next')?.click();
    } else if (k === 'ArrowLeft') {
      e.preventDefault();
      document.getElementById('qm-focus-prev')?.click();
    } else if (k === 'Enter') {
      const checkBtn = dlg.querySelector('.qm-card-focus [data-check-multi]');
      if (checkBtn) { e.preventDefault(); checkBtn.click(); }
      else if (isExam || savedAns[q.id] || sessionWrong[q.id] || state.revealedIds.has(q.id)) {
        e.preventDefault();
        document.getElementById('qm-focus-next')?.click();
      }
    } else if (k === ' ') {
      if (!isExam) {
        e.preventDefault();
        if (!savedAns[q.id] && !sessionWrong[q.id] && !state.revealedIds.has(q.id)) {
          state.revealedIds.add(q.id);
          render();
        } else {
          document.getElementById('qm-focus-next')?.click();
        }
      }
    } else if ((k === 's' || k === 'S') && !isExam) {
      e.preventDefault();
      dlg.querySelector('.qm-card-focus [data-star]')?.click();
    } else if ((k === 'r' || k === 'R') && !isExam) {
      e.preventDefault();
      dlg.querySelector('.qm-card-focus [data-retry]')?.click();
    }
  });

  dlg.addEventListener('close', () => { clearAutoNext(); clearSessionWrong(); stopTimer(); });

  window.PldcQuiz = {
    getStats() {
      const all = computeStats(ALL_QS);
      return {
        ...all,
        streakBest: prefs.streakBest || 0,
        lastExam: examHistory[0] || null,
        examCount: examHistory.length
      };
    },
    open(opts = {}) {
      clearAutoNext();
      clearSessionWrong();
      if (opts.startExam) {
        startExam();
        if (!dlg.open) dlg.showModal();
        return;
      }
      let needRebuild = !state.pool.length;
      if (opts.src !== undefined) { state.mode = 'practice'; state.src = opts.src; state.customIds = null; state.customLabel = ''; needRebuild = true; }
      if (opts.ch !== undefined) { state.mode = 'practice'; state.ch = opts.ch; state.customIds = null; state.customLabel = ''; needRebuild = true; }
      if (opts.status !== undefined) { state.mode = 'practice'; state.status = opts.status; state.customIds = null; state.customLabel = ''; needRebuild = true; }
      if (opts.view === 'focus' || opts.view === 'list') { state.view = opts.view; }
      if (needRebuild) rebuildPool();
      render({ resetScroll: needRebuild });
      if (!dlg.open) dlg.showModal();
    }
  };

  window.dispatchEvent(new CustomEvent('pldc-quiz-updated'));
})();
