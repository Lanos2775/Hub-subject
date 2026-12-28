/* ==========================================================================
   Trình làm 5 Đề mẫu GK2 (UET.MAT1052 — 901..905)
   - Phần I: Chọn đáp án A / B / C / D (20 câu × 0,25đ = 5,00đ)
   - Phần II: Nhập đáp số ngắn (a), (b) + Chọn Đúng/Sai & gõ giải thích ngắn (c)
   - Hai chế độ: Luyện từng câu (chấm ngay) & Thi thử 120 phút (nộp bài chấm thang 10)
   - Lưu tiến độ vào localStorage key `xstk.demau.v1` (tự động đồng bộ cloud-sync)
   ========================================================================== */
(() => {
  'use strict';

  const STORE_KEY = 'xstk.demau.v1';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const INLINE_RE = /(`[^`]+`|\$[^$]+\$|\*\*([^\n*]+?)\*\*)/g;

  const el = (t, c, x) => {
    const n = document.createElement(t);
    if (c) n.className = c;
    if (x != null) n.textContent = x;
    return n;
  };

  function fillInline(parent, text) {
    const str = String(text == null ? '' : text);
    let last = 0, m;
    const re = new RegExp(INLINE_RE.source, 'g');
    while ((m = re.exec(str)) !== null) {
      if (m.index > last) parent.append(str.slice(last, m.index));
      const tok = m[0];
      if (tok[0] === '`') {
        parent.append(el('code', null, tok.slice(1, -1)));
      } else if (tok[0] === '$') {
        const expr = tok.slice(1, -1);
        const sp = el('span', 'dm-im');
        try {
          sp.innerHTML = window.temml
            ? window.temml.renderToString(expr, { displayMode: false, throwOnError: false })
            : expr;
        } catch {
          sp.textContent = expr;
        }
        parent.append(sp);
      } else if (tok.startsWith('**')) {
        const st = el('strong');
        fillInline(st, m[2] != null ? m[2] : tok.slice(2, -2));
        parent.append(st);
      }
      last = m.index + tok.length;
    }
    if (last < str.length) parent.append(str.slice(last));
    return parent;
  }

  function renderTable(tbl) {
    const wrap = el('div', 'dm-tbl-wrap');
    const t = el('table', 'dm-tbl');
    if (tbl.headers && tbl.headers.length) {
      const thead = el('thead');
      const tr = el('tr');
      tbl.headers.forEach(h => tr.append(fillInline(el('th'), h)));
      thead.append(tr);
      t.append(thead);
    }
    const tbody = el('tbody');
    (tbl.rows || []).forEach(r => {
      const tr = el('tr');
      r.forEach(cell => tr.append(fillInline(el('td'), cell)));
      tbody.append(tr);
    });
    t.append(tbody);
    wrap.append(t);
    return wrap;
  }

  function fmtNum(v) {
    if (typeof v !== 'number' || !isFinite(v)) return String(v ?? '');
    return String(+v.toFixed(4)).replace('.', ',');
  }

  function fmtScore(v) {
    return (Math.round(v * 100) / 100).toFixed(2).replace('.', ',');
  }

  function parseUserNum(raw, unit) {
    let s = String(raw == null ? '' : raw).trim();
    if (!s) return NaN;
    s = s.replace(/\u2212|\u2013|\u2014/g, '-').replace(/\s+/g, '');
    if (unit === '%' && s.endsWith('%')) s = s.slice(0, -1);
    s = s.replace(/,/g, '.');
    const frac = s.match(/^([+-]?\d*\.?\d+)\/([+-]?\d*\.?\d+)$/);
    if (frac) {
      const a = Number(frac[1]), b = Number(frac[2]);
      return b !== 0 ? a / b : NaN;
    }
    return Number(s);
  }

  function checkNumEqual(raw, ans, unit) {
    const x = parseUserNum(raw, unit);
    if (!isFinite(x)) return { valid: false, ok: false, val: NaN };
    const ok = Math.abs(x - ans) <= 1e-4;
    const pctHint = !ok && unit === '%' && Math.abs(x * 100 - ans) <= 1e-3;
    return { valid: true, ok, val: x, pctHint };
  }

  /* ---- Persistent State ---- */
  function defaultExamState() {
    return {
      mode: 'practice', // 'practice' | 'exam'
      submitted: false,
      mcq: {},          // { [n]: { pick: 0..3, checked: bool } }
      ess: {},          // { ['1.a']: { raw, checked, ok }, ['1.c']: { tf: true|false|null, text: '', checked: bool, selfOk: bool } }
      openSol: {},      // { ['tn:1']: bool, ['tl:1.a']: bool }
      showAllSol: false,
      secLeft: 120 * 60,
      paused: false
    };
  }

  let store = { curId: '901', exams: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (saved && typeof saved === 'object') {
      if (saved.curId) store.curId = String(saved.curId);
      if (saved.exams && typeof saved.exams === 'object') store.exams = saved.exams;
    }
  } catch {}

  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch {}
  }

  function getExamState(id) {
    if (!store.exams[id]) store.exams[id] = defaultExamState();
    const st = store.exams[id];
    if (!st.mcq) st.mcq = {};
    if (!st.ess) st.ess = {};
    if (!st.openSol) st.openSol = {};
    if (typeof st.secLeft !== 'number') st.secLeft = 120 * 60;
    return st;
  }

  function getExams() {
    return Array.isArray(window.XSTK_DEMAU_GK2) ? window.XSTK_DEMAU_GK2 : [];
  }

  function currentExam() {
    const list = getExams();
    return list.find(e => e.id === store.curId) || list[0] || null;
  }

  /* ---- Scoring Engine (Exact 10-point UET.MAT1052 Rubric) ---- */
  function computeStats(exam, st) {
    let tnPts = 0, tnDone = 0, tnOk = 0, tnBad = 0;
    let tlPts = 0, tlDone = 0, tlOk = 0, tlBad = 0;
    const isGraded = itemChecked => st.mode === 'practice' ? !!itemChecked : !!st.submitted;

    exam.mcqs.forEach(q => {
      const a = st.mcq[q.n];
      const hasPick = a && a.pick !== undefined && a.pick !== null;
      if (hasPick) tnDone++;
      if (hasPick && isGraded(a.checked)) {
        if (a.pick === q.ans) { tnPts += 0.25; tnOk++; }
        else tnBad++;
      }
    });

    exam.essays.forEach(es => {
      es.parts.forEach(pt => {
        const key = `${es.n}.${pt.k}`;
        const a = st.ess[key] || {};
        if (pt.type === 'num') {
          const hasVal = String(a.raw || '').trim() !== '';
          if (hasVal) tlDone++;
          if (hasVal && isGraded(a.checked)) {
            const res = checkNumEqual(a.raw, pt.ans, pt.unit);
            if (res.ok) { tlPts += pt.pts; tlOk++; }
            else tlBad++;
          }
        } else {
          const hasTf = a.tf === true || a.tf === false;
          const hasTxt = String(a.text || '').trim() !== '';
          if (hasTf || hasTxt) tlDone++;
          if (hasTf && isGraded(a.checked)) {
            if (a.tf === pt.ans) {
              tlPts += 0.25 + (a.selfOk ? 0.25 : 0);
              tlOk++;
            } else {
              tlBad++;
            }
          }
        }
      });
    });

    const totalDone = tnDone + tlDone;
    const totalItems = exam.mcqs.length + exam.essays.reduce((s, e) => s + e.parts.length, 0);
    return {
      tnPts, tlPts, totalPts: tnPts + tlPts,
      tnDone, tnOk, tnBad,
      tlDone, tlOk, tlBad,
      totalDone, totalItems
    };
  }

  /* ---- DOM / UI State ---- */
  let ov = null;
  let filter = 'all'; // 'all' | 'tn' | 'tl' | 'todo' | 'wrong'
  let timerId = null;

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function syncTimer() {
    stopTimer();
    if (!ov || ov.hidden) return;
    const exam = currentExam();
    if (!exam) return;
    const st = getExamState(exam.id);
    const btn = ov.querySelector('#dmTimer');
    if (!btn) return;
    if (st.mode !== 'exam') {
      btn.hidden = true;
      return;
    }
    btn.hidden = false;
    const paintTime = () => {
      btn.textContent = (st.paused ? '⏸ ' : '⏱ ') + fmtTime(st.secLeft);
      btn.classList.toggle('warn', st.secLeft <= 600 && !st.submitted);
      btn.classList.toggle('paused', !!st.paused || !!st.submitted);
      btn.title = st.submitted ? 'Đã nộp bài' : (st.paused ? 'Bấm để tiếp tục đếm giờ' : 'Bấm để tạm dừng giờ');
    };
    paintTime();
    if (st.submitted || st.paused) return;
    timerId = setInterval(() => {
      if (!ov || ov.hidden || st.mode !== 'exam' || st.submitted || st.paused) {
        stopTimer();
        return;
      }
      if (st.secLeft > 0) {
        st.secLeft--;
        if (st.secLeft % 5 === 0) saveStore();
        paintTime();
      } else {
        st.submitted = true;
        saveStore();
        stopTimer();
        renderAll(false);
      }
    }, 1000);
  }

  function partStatus(exam, st, es, pt) {
    const key = `${es.n}.${pt.k}`;
    const a = st.ess[key] || {};
    const graded = st.mode === 'practice' ? !!a.checked : !!st.submitted;
    if (pt.type === 'num') {
      const hasVal = String(a.raw || '').trim() !== '';
      if (!hasVal) return graded ? 'bad' : '';
      if (!graded) return 'picked';
      return checkNumEqual(a.raw, pt.ans, pt.unit).ok ? 'ok' : 'bad';
    }
    const hasTf = a.tf === true || a.tf === false;
    const hasTxt = String(a.text || '').trim() !== '';
    if (!hasTf) return graded ? 'bad' : (hasTxt ? 'picked' : '');
    if (!graded) return 'picked';
    if (a.tf !== pt.ans) return 'bad';
    return a.selfOk ? 'ok' : 'partial';
  }

  function mcqStatus(st, q) {
    const a = st.mcq[q.n];
    const hasPick = a && a.pick !== undefined && a.pick !== null;
    const graded = st.mode === 'practice' ? !!(a && a.checked) : !!st.submitted;
    if (!hasPick) return graded ? 'bad' : '';
    if (!graded) return 'picked';
    return a.pick === q.ans ? 'ok' : 'bad';
  }

  function renderTabs() {
    const wrap = ov.querySelector('#dmTabs');
    if (!wrap) return;
    wrap.replaceChildren();
    getExams().forEach(ex => {
      const st = getExamState(ex.id);
      const stats = computeStats(ex, st);
      const b = el('button', 'dm-tab' + (ex.id === store.curId ? ' on' : ''));
      b.type = 'button';
      b.append(`Đề ${ex.code}`);
      if (st.submitted || (st.mode === 'practice' && stats.totalDone > 0)) {
        const tag = st.submitted ? `${fmtScore(stats.totalPts)}` : `${stats.totalDone}/${stats.totalItems}`;
        b.append(el('small', null, tag));
      }
      b.onclick = () => {
        if (store.curId === ex.id) return;
        store.curId = ex.id;
        filter = 'all';
        saveStore();
        renderAll(true);
      };
      wrap.append(b);
    });
  }

  function renderModeBar() {
    const exam = currentExam();
    if (!exam) return;
    const st = getExamState(exam.id);
    ov.querySelectorAll('[data-dm-mode]').forEach(btn => {
      btn.classList.toggle('on', btn.dataset.dmMode === st.mode);
    });
    syncTimer();
  }

  function renderRail() {
    const exam = currentExam();
    if (!exam) return;
    const st = getExamState(exam.id);
    const stats = computeStats(exam, st);

    const scoreBox = ov.querySelector('#dmScore');
    if (scoreBox) {
      const showPts = st.mode === 'practice' || st.submitted;
      const pct = showPts ? (stats.totalPts / 10) * 100 : (stats.totalDone / stats.totalItems) * 100;
      scoreBox.innerHTML = `
        <div class="dm-score-top">
          <span class="dm-score-lbl">${st.mode === 'exam' && !st.submitted ? 'Tiến độ làm bài' : 'Điểm tạm tính'}</span>
          <span class="dm-score-val">${showPts ? fmtScore(stats.totalPts) : stats.totalDone}<small>/${showPts ? '10' : stats.totalItems}</small></span>
        </div>
        <div class="dm-score-sub">
          <span>TN: ${showPts ? fmtScore(stats.tnPts) + '/5' : stats.tnDone + '/20'}</span>
          <span>TL: ${showPts ? fmtScore(stats.tlPts) + '/5' : stats.tlDone + '/9'}</span>
        </div>
        <div class="dm-score-bar"><i style="width:${Math.min(100, pct).toFixed(1)}%"></i></div>`;
    }

    const railScroll = ov.querySelector('#dmRailScroll');
    if (railScroll) {
      railScroll.replaceChildren();

      const secTn = el('div', 'dm-rail-sec');
      secTn.innerHTML = `<h4><span>Phần I · TN</span><span>${stats.tnDone}/20</span></h4>`;
      const grid = el('div', 'dm-grid-tn');
      exam.mcqs.forEach(q => {
        const a = st.mcq[q.n];
        const status = mcqStatus(st, q);
        const btn = el('button', 'dm-cell' + (status ? ' ' + status : ''));
        btn.type = 'button';
        btn.append(String(q.n));
        if (a && a.pick !== undefined && a.pick !== null) {
          btn.append(el('em', null, LETTERS[a.pick]));
        }
        btn.title = `Câu ${q.n} (${q.ref})`;
        btn.onclick = () => scrollToItem(`dm-tn-${q.n}`, 'tn');
        grid.append(btn);
      });
      secTn.append(grid);
      railScroll.append(secTn);

      const secTl = el('div', 'dm-rail-sec');
      secTl.innerHTML = `<h4><span>Phần II · TL</span><span>${stats.tlDone}/9</span></h4>`;
      const tlNav = el('div', 'dm-tl-nav');
      exam.essays.forEach(es => {
        const row = el('div', 'dm-tl-row');
        row.append(el('span', 'dm-tl-lbl', `Bài ${es.n}`));
        es.parts.forEach(pt => {
          const status = partStatus(exam, st, es, pt);
          const btn = el('button', 'dm-cell' + (status ? ' ' + status : ''), pt.k);
          btn.type = 'button';
          btn.title = `Bài ${es.n}(${pt.k}) · ${fmtNum(pt.pts)}đ`;
          btn.onclick = () => scrollToItem(`dm-tl-${es.n}-${pt.k}`, 'tl');
          row.append(btn);
        });
        tlNav.append(row);
      });
      secTl.append(tlNav);
      railScroll.append(secTl);
    }

    const foot = ov.querySelector('#dmRailFoot');
    if (foot) {
      foot.replaceChildren();
      if (st.mode === 'exam' && !st.submitted) {
        const sub = el('button', 'dm-primary', 'Nộp bài & Chấm điểm');
        sub.type = 'button';
        sub.onclick = () => {
          st.submitted = true;
          saveStore();
          ov.classList.remove('rail-open');
          renderAll(true);
        };
        foot.append(sub);
      } else {
        const solBtn = el('button', 'dm-secondary', st.showAllSol ? 'Ẩn tất cả lời giải' : 'Hiện tất cả lời giải');
        solBtn.type = 'button';
        solBtn.onclick = () => {
          st.showAllSol = !st.showAllSol;
          saveStore();
          renderPaper(false);
          renderRail();
        };
        foot.append(solBtn);
        if (st.mode === 'exam' && st.submitted) {
          const redo = el('button', 'dm-primary', 'Làm lại đề này');
          redo.type = 'button';
          redo.onclick = () => resetCurrentExam('exam');
          foot.append(redo);
        }
      }
    }
  }

  function scrollToItem(domId, section) {
    ov.classList.remove('rail-open');
    let node = ov.querySelector('#' + domId);
    if (!node) {
      filter = 'all';
      renderPaper(false);
      node = ov.querySelector('#' + domId);
    }
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function resetCurrentExam(keepMode) {
    const exam = currentExam();
    if (!exam) return;
    const prevMode = keepMode || getExamState(exam.id).mode;
    store.exams[exam.id] = defaultExamState();
    store.exams[exam.id].mode = prevMode;
    saveStore();
    renderAll(true);
  }

  function buildMcqCard(exam, st, q) {
    const a = st.mcq[q.n] || {};
    const hasPick = a.pick !== undefined && a.pick !== null;
    const graded = st.mode === 'practice' ? !!a.checked : !!st.submitted;
    const isOk = graded && hasPick && a.pick === q.ans;
    const isBad = graded && (!hasPick || a.pick !== q.ans);

    const card = el('article', 'dm-card' + (isOk ? ' is-ok' : (isBad ? ' is-bad' : '')));
    card.id = `dm-tn-${q.n}`;

    const head = el('div', 'dm-qhead');
    head.append(el('span', 'dm-qnum', `Câu ${q.n}`));
    if (q.ref) head.append(el('span', 'dm-ref', `[${q.ref}]`));
    if (isOk) head.append(el('span', 'dm-badge ok', 'Đúng · +0,25đ'));
    else if (isBad) head.append(el('span', 'dm-badge bad', hasPick ? `Sai · Đáp án ${LETTERS[q.ans]}` : `Bỏ trống · Đáp án ${LETTERS[q.ans]}`));
    else if (hasPick) head.append(el('span', 'dm-badge picked', `Đã chọn ${LETTERS[a.pick]}`));
    head.append(el('span', 'dm-pts', '0,25đ'));
    card.append(head);

    card.append(fillInline(el('p', 'dm-stem'), q.stem));
    if (q.table) card.append(renderTable(q.table));

    const longOpt = q.opts.some(o => o.length > 52);
    const grid = el('div', 'dm-opts' + (longOpt ? ' single-col' : ''));

    q.opts.forEach((optText, oi) => {
      const btn = el('button', 'dm-opt');
      btn.type = 'button';
      if (graded) {
        if (oi === q.ans) btn.classList.add('ok');
        else if (hasPick && oi === a.pick) btn.classList.add('bad');
        btn.disabled = true;
      } else if (hasPick && oi === a.pick) {
        btn.classList.add('picked');
      }
      btn.append(el('span', 'dm-opt-k', LETTERS[oi]));
      btn.append(fillInline(el('span', 'dm-opt-v'), optText));

      btn.onclick = () => {
        if (graded) return;
        if (st.mode === 'practice') {
          st.mcq[q.n] = { pick: oi, checked: true };
          if (oi !== q.ans) st.openSol['tn:' + q.n] = true;
        } else {
          if (hasPick && a.pick === oi) delete st.mcq[q.n];
          else st.mcq[q.n] = { pick: oi, checked: false };
        }
        saveStore();
        const fresh = buildMcqCard(exam, st, q);
        card.replaceWith(fresh);
        renderRail();
        renderTabs();
      };
      grid.append(btn);
    });
    card.append(grid);

    const canSeeSol = st.mode === 'practice' || st.submitted;
    const solOpen = canSeeSol && (st.showAllSol || !!st.openSol['tn:' + q.n]);

    if (canSeeSol) {
      const foot = el('div', 'dm-qfoot');
      const fl = el('div', 'dm-qfoot-l');
      const fr = el('div', 'dm-qfoot-r');

      const solBtn = el('button', 'dm-linkbtn', solOpen ? 'Ẩn lời giải' : 'Xem lời giải');
      solBtn.type = 'button';
      solBtn.onclick = () => {
        if (st.showAllSol) {
          st.showAllSol = false;
          st.openSol['tn:' + q.n] = false;
        } else {
          st.openSol['tn:' + q.n] = !st.openSol['tn:' + q.n];
        }
        saveStore();
        card.replaceWith(buildMcqCard(exam, st, q));
        renderRail();
      };
      fl.append(solBtn);

      if (st.mode === 'practice' && isBad) {
        const retry = el('button', 'dm-linkbtn', 'Làm lại câu này');
        retry.type = 'button';
        retry.onclick = () => {
          delete st.mcq[q.n];
          st.openSol['tn:' + q.n] = false;
          saveStore();
          card.replaceWith(buildMcqCard(exam, st, q));
          renderRail();
          renderTabs();
        };
        fr.append(retry);
      }

      foot.append(fl, fr);
      card.append(foot);

      const solBox = el('div', 'dm-sol');
      solBox.hidden = !solOpen;
      solBox.append(el('div', 'dm-sol-h', `Lời giải · Đáp án ${LETTERS[q.ans]}`));
      solBox.append(fillInline(el('div'), q.sol));
      card.append(solBox);
    }

    return card;
  }

  function buildEssayPart(exam, st, es, pt) {
    const key = `${es.n}.${pt.k}`;
    const a = st.ess[key] || {};
    const graded = st.mode === 'practice' ? !!a.checked : !!st.submitted;
    const status = partStatus(exam, st, es, pt);
    const canSeeSol = st.mode === 'practice' || st.submitted;
    const solKey = 'tl:' + key;
    const solOpen = canSeeSol && (st.showAllSol || !!st.openSol[solKey]);

    const box = el('div', 'dm-part' + (status === 'ok' ? ' is-ok' : (status === 'bad' ? ' is-bad' : (status === 'partial' ? ' is-partial' : ''))));
    box.id = `dm-tl-${es.n}-${pt.k}`;

    const head = el('div', 'dm-qhead');
    head.append(el('span', 'dm-qnum', `Ý (${pt.k})`));
    if (pt.ref) head.append(el('span', 'dm-ref', `[${pt.ref}]`));

    if (pt.type === 'num') {
      if (graded) {
        const res = checkNumEqual(a.raw, pt.ans, pt.unit);
        if (res.ok) head.append(el('span', 'dm-badge ok', `Đúng · +${fmtScore(pt.pts)}đ`));
        else head.append(el('span', 'dm-badge bad', `Sai · Đáp án: ${fmtNum(pt.ans)}${pt.unit ? ' ' + pt.unit : ''}`));
      } else if (String(a.raw || '').trim()) {
        head.append(el('span', 'dm-badge picked', 'Đã nhập'));
      }
      head.append(el('span', 'dm-pts', `${fmtScore(pt.pts)}đ`));
      box.append(head);

      box.append(fillInline(el('p', 'dm-part-q'), pt.q));

      const row = el('div', 'dm-num-row');
      const grp = el('div', 'dm-num-group' + (graded ? (status === 'ok' ? ' ok' : ' bad') : ''));
      const inp = el('input', 'dm-num-in');
      inp.type = 'text';
      inp.inputMode = 'decimal';
      inp.autocomplete = 'off';
      inp.spellcheck = false;
      inp.placeholder = pt.unit ? `Nhập số (${pt.unit})...` : 'Nhập đáp số...';
      inp.value = a.raw || '';
      inp.disabled = graded;

      grp.append(inp);
      if (pt.unit) grp.append(el('span', 'dm-num-unit', pt.unit));
      row.append(grp);

      const fb = el('div', 'dm-fb');

      const doCheckNum = () => {
        const raw = inp.value.trim();
        if (!raw) {
          fb.className = 'dm-fb bad';
          fb.textContent = 'Bạn hãy nhập đáp số trước khi kiểm tra.';
          inp.focus();
          return;
        }
        const res = checkNumEqual(raw, pt.ans, pt.unit);
        if (!res.valid) {
          fb.className = 'dm-fb bad';
          fb.textContent = 'Định dạng số chưa hợp lệ (nhập số thập phân dấu , hoặc . — ví dụ: 2,85).';
          inp.focus();
          return;
        }
        st.ess[key] = { raw, checked: true, ok: res.ok };
        if (!res.ok) st.openSol[solKey] = true;
        saveStore();
        box.replaceWith(buildEssayPart(exam, st, es, pt));
        renderRail();
        renderTabs();
      };

      if (st.mode === 'practice' && !graded) {
        const chkBtn = el('button', 'dm-check-btn', 'Kiểm tra');
        chkBtn.type = 'button';
        chkBtn.onclick = doCheckNum;
        inp.addEventListener('keydown', ev => {
          if (ev.key === 'Enter') { ev.preventDefault(); doCheckNum(); }
        });
        row.append(chkBtn);
      } else if (st.mode === 'exam' && !st.submitted) {
        inp.addEventListener('input', () => {
          st.ess[key] = { raw: inp.value, checked: false, ok: false };
          saveStore();
          renderRail();
          renderTabs();
        });
      }

      box.append(row);

      if (graded) {
        const res = checkNumEqual(a.raw, pt.ans, pt.unit);
        if (res.ok) {
          fb.className = 'dm-fb ok';
          fb.textContent = `Chính xác! Đáp số: ${fmtNum(pt.ans)}${pt.unit ? ' ' + pt.unit : ''}.`;
        } else if (res.pctHint) {
          fb.className = 'dm-fb bad';
          fb.textContent = `Chú ý đơn vị % — bạn nhập dạng thập phân (${a.raw}), đáp số theo % là ${fmtNum(pt.ans)} %.`;
        } else {
          fb.className = 'dm-fb bad';
          fb.textContent = `Đáp số đúng: ${fmtNum(pt.ans)}${pt.unit ? ' ' + pt.unit : ''}.`;
        }
        box.append(fb);
      } else {
        box.append(fb);
      }

      if (canSeeSol) {
        const foot = el('div', 'dm-qfoot');
        const fl = el('div', 'dm-qfoot-l');
        const fr = el('div', 'dm-qfoot-r');
        const solBtn = el('button', 'dm-linkbtn', solOpen ? 'Ẩn lời giải' : 'Xem lời giải');
        solBtn.type = 'button';
        solBtn.onclick = () => {
          if (st.showAllSol) { st.showAllSol = false; st.openSol[solKey] = false; }
          else st.openSol[solKey] = !st.openSol[solKey];
          saveStore();
          box.replaceWith(buildEssayPart(exam, st, es, pt));
          renderRail();
        };
        fl.append(solBtn);
        if (st.mode === 'practice' && graded && status !== 'ok') {
          const retry = el('button', 'dm-linkbtn', 'Làm lại ý này');
          retry.type = 'button';
          retry.onclick = () => {
            delete st.ess[key];
            st.openSol[solKey] = false;
            saveStore();
            const fresh = buildEssayPart(exam, st, es, pt);
            box.replaceWith(fresh);
            const ni = fresh.querySelector('.dm-num-in');
            if (ni) ni.focus();
            renderRail();
            renderTabs();
          };
          fr.append(retry);
        }
        foot.append(fl, fr);
        box.append(foot);

        const solBox = el('div', 'dm-sol');
        solBox.hidden = !solOpen;
        solBox.append(el('div', 'dm-sol-h', `Cách giải · Đáp số ${fmtNum(pt.ans)}${pt.unit ? ' ' + pt.unit : ''}`));
        solBox.append(fillInline(el('div'), pt.sol));
        box.append(solBox);
      }
      return box;
    }

    /* ---- Type 'tf': Pick Đúng/Sai + Short Explanation ---- */
    const hasTf = a.tf === true || a.tf === false;
    const tfRight = graded && hasTf && a.tf === pt.ans;
    const tfWrong = graded && (!hasTf || a.tf !== pt.ans);

    if (tfRight) {
      const earned = 0.25 + (a.selfOk ? 0.25 : 0);
      head.append(el('span', 'dm-badge ' + (a.selfOk ? 'ok' : 'partial'),
        a.selfOk ? `Đủ ý · +${fmtScore(earned)}đ` : `Đúng nhận định (+0,25đ) · tự chấm giải thích`));
    } else if (tfWrong) {
      head.append(el('span', 'dm-badge bad', `Sai · Đáp án: ${pt.ans ? 'Đúng' : 'Sai'}`));
    } else if (hasTf || String(a.text || '').trim()) {
      head.append(el('span', 'dm-badge picked', hasTf ? `Đã chọn ${a.tf ? 'Đúng' : 'Sai'}` : 'Đã viết ý'));
    }
    head.append(el('span', 'dm-pts', '0,50đ'));
    box.append(head);

    box.append(fillInline(el('p', 'dm-part-q'), pt.q));
    if (pt.quote) box.append(fillInline(el('blockquote', 'dm-quote'), pt.quote));

    const tfRow = el('div', 'dm-tf-row');
    [
      { val: true, lbl: '✓ Đúng' },
      { val: false, lbl: '✕ Sai' }
    ].forEach(opt => {
      const b = el('button', 'dm-tf-btn', opt.lbl);
      b.type = 'button';
      if (graded) {
        if (opt.val === pt.ans) b.classList.add('ok');
        else if (hasTf && a.tf === opt.val) b.classList.add('bad');
        b.disabled = true;
      } else if (hasTf && a.tf === opt.val) {
        b.classList.add('picked');
      }
      b.onclick = () => {
        if (graded) return;
        const cur = st.ess[key] || { tf: null, text: '', checked: false, selfOk: false };
        cur.tf = (cur.tf === opt.val) ? null : opt.val;
        st.ess[key] = cur;
        saveStore();
        box.replaceWith(buildEssayPart(exam, st, es, pt));
        renderRail();
        renderTabs();
      };
      tfRow.append(b);
    });
    box.append(tfRow);

    const sw = el('div', 'dm-short-wrap');
    sw.append(el('label', 'dm-short-lbl', 'Giải thích ngắn (1–3 câu chốt ý chính như ghi lên phiếu):'));
    const ta = el('textarea', 'dm-short-ta');
    ta.placeholder = 'Nhập lập luận ngắn gọn (ví dụ: so sánh giá trị, nêu công thức hoặc chỉ ra biến gây nhiễu)...';
    ta.value = a.text || '';
    ta.disabled = st.mode === 'exam' && st.submitted;
    ta.addEventListener('input', () => {
      const cur = st.ess[key] || { tf: null, text: '', checked: false, selfOk: false };
      const hadTxt = String(cur.text || '').trim() !== '';
      cur.text = ta.value;
      const hasTxt = String(cur.text || '').trim() !== '';
      st.ess[key] = cur;
      saveStore();
      if (hadTxt !== hasTxt) {
        renderRail();
        renderTabs();
      }
    });
    sw.append(ta);
    box.append(sw);

    const fb = el('div', 'dm-fb');
    if (st.mode === 'practice' && !graded) {
      const actRow = el('div', 'dm-num-row');
      const chkBtn = el('button', 'dm-check-btn', 'Kiểm tra ý (c)');
      chkBtn.type = 'button';
      chkBtn.onclick = () => {
        const cur = st.ess[key] || { tf: null, text: ta.value, checked: false, selfOk: false };
        cur.text = ta.value;
        if (cur.tf !== true && cur.tf !== false) {
          fb.className = 'dm-fb bad';
          fb.textContent = 'Bạn hãy chọn Đúng hoặc Sai trước khi kiểm tra.';
          return;
        }
        cur.checked = true;
        st.ess[key] = cur;
        st.openSol[solKey] = true;
        saveStore();
        box.replaceWith(buildEssayPart(exam, st, es, pt));
        renderRail();
        renderTabs();
      };
      actRow.append(chkBtn);
      box.append(actRow, fb);
    }

    const showRubric = (st.mode === 'practice' && (graded || solOpen)) || st.submitted;
    if (canSeeSol) {
      const foot = el('div', 'dm-qfoot');
      const fl = el('div', 'dm-qfoot-l');
      const fr = el('div', 'dm-qfoot-r');
      const solBtn = el('button', 'dm-linkbtn', showRubric ? 'Ẩn gợi ý chấm & câu mẫu' : 'Xem gợi ý chấm & câu mẫu');
      solBtn.type = 'button';
      solBtn.onclick = () => {
        if (st.showAllSol) { st.showAllSol = false; st.openSol[solKey] = false; }
        else st.openSol[solKey] = !showRubric;
        saveStore();
        box.replaceWith(buildEssayPart(exam, st, es, pt));
        renderRail();
      };
      if (!graded) fl.append(solBtn);
      if (st.mode === 'practice' && graded) {
        const retry = el('button', 'dm-linkbtn', 'Làm lại ý này');
        retry.type = 'button';
        retry.onclick = () => {
          delete st.ess[key];
          st.openSol[solKey] = false;
          saveStore();
          box.replaceWith(buildEssayPart(exam, st, es, pt));
          renderRail();
          renderTabs();
        };
        fr.append(retry);
      }
      if (fl.childNodes.length || fr.childNodes.length) {
        foot.append(fl, fr);
        box.append(foot);
      }
    }

    if (showRubric) {
      const rub = el('div', 'dm-rubric');
      rub.append(el('div', 'dm-rubric-h', `Đáp án chuẩn: ${pt.ans ? 'ĐÚNG' : 'SAI'} · Gợi ý trả lời ngắn`));
      rub.append(fillInline(el('p', 'dm-rubric-model'), pt.shortAns));
      if (pt.rubric && pt.rubric.length) {
        const ul = el('ul', 'dm-rubric-list');
        pt.rubric.forEach(item => ul.append(fillInline(el('li'), item)));
        rub.append(ul);
      }
      if (tfRight) {
        const lbl = el('label', 'dm-selfchk' + (a.selfOk ? ' on' : ''));
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = !!a.selfOk;
        cb.onchange = () => {
          const cur = st.ess[key] || { tf: pt.ans, text: ta.value, checked: true, selfOk: false };
          cur.selfOk = cb.checked;
          st.ess[key] = cur;
          saveStore();
          box.replaceWith(buildEssayPart(exam, st, es, pt));
          renderRail();
          renderTabs();
        };
        lbl.append(cb, 'Giải thích của tôi đã chạm đủ ý chính (+0,25đ)');
        rub.append(lbl);
      }
      box.append(rub);
    }

    return box;
  }

  function buildEssayCard(exam, st, es) {
    const card = el('article', 'dm-card dm-ecard');
    card.id = `dm-bai-${es.n}`;
    const head = el('div', 'dm-qhead');
    head.append(el('span', 'dm-qnum', `Bài ${es.n}`));
    head.append(el('h4', 'dm-etitle', es.title));
    head.append(el('span', 'dm-pts', `${fmtScore(es.pts)} điểm`));
    card.append(head);

    card.append(fillInline(el('p', 'dm-stem'), es.stem));
    if (es.table) card.append(renderTable(es.table));

    es.parts.forEach(pt => card.append(buildEssayPart(exam, st, es, pt)));
    return card;
  }

  function renderPaper(scrollTop) {
    const paper = ov.querySelector('#dmPaper');
    const exam = currentExam();
    if (!paper || !exam) return;
    const st = getExamState(exam.id);
    const stats = computeStats(exam, st);

    const inner = el('div', 'dm-inner');

    /* Banner tiêu đề đề */
    const banner = el('div', 'dm-banner');
    banner.append(
      el('div', 'dm-banner-kicker', 'Trường Đại học Công nghệ – ĐHQGHN · UET.MAT1052 · Xác suất Thống kê'),
      el('h2', null, `${exam.title} — Mã đề ${exam.code}`),
      el('p', null, exam.note)
    );
    inner.append(banner);

    /* Bảng tổng kết sau khi Nộp bài ở chế độ Thi thử */
    if (st.mode === 'exam' && st.submitted) {
      const res = el('div', 'dm-result');
      const left = el('div', 'dm-result-main');
      left.append(
        el('div', 'dm-result-score', `Tổng điểm: ${fmtScore(stats.totalPts)} / 10`),
        el('div', 'dm-result-detail',
          `Phần I (Trắc nghiệm): ${stats.tnOk}/20 câu đúng (${fmtScore(stats.tnPts)}/5,00đ) · Phần II (Tự luận): ${fmtScore(stats.tlPts)}/5,00đ`),
        el('div', 'dm-result-note',
          'Mẹo: Ở các ý (c) bạn chọn đúng Đúng/Sai, hãy đọc gợi ý chấm và tích chọn “đủ ý chính” để cộng thêm 0,25đ giải thích.')
      );
      const redo = el('button', 'dm-check-btn', 'Làm lại đề này');
      redo.type = 'button';
      redo.onclick = () => resetCurrentExam('exam');
      res.append(left, redo);
      inner.append(res);
    }

    /* Thanh lọc nhanh */
    const filters = el('div', 'dm-filters');
    [
      ['all', 'Tất cả'],
      ['tn', 'Phần I · TN (20)'],
      ['tl', 'Phần II · TL (3 bài)'],
      ['todo', 'Chưa làm'],
      ['wrong', 'Làm sai']
    ].forEach(([fid, lbl]) => {
      const b = el('button', 'dm-flt' + (filter === fid ? ' on' : ''), lbl);
      b.type = 'button';
      b.onclick = () => { filter = fid; renderPaper(false); };
      filters.append(b);
    });
    inner.append(filters);

    let shownCount = 0;

    /* Phần I: Trắc nghiệm */
    if (filter !== 'tl') {
      const mcqs = exam.mcqs.filter(q => {
        const status = mcqStatus(st, q);
        if (filter === 'todo') return !status;
        if (filter === 'wrong') return status === 'bad';
        return true;
      });
      if (mcqs.length) {
        const sh = el('div', 'dm-sec-head');
        sh.append(el('h3', null, 'Phần I. Trắc nghiệm'), el('span', null, '20 câu × 0,25 điểm = 5,00 điểm'));
        inner.append(sh);
        mcqs.forEach(q => {
          inner.append(buildMcqCard(exam, st, q));
          shownCount++;
        });
      }
    }

    /* Phần II: Tự luận */
    if (filter !== 'tn') {
      const essays = exam.essays.filter(es => {
        if (filter === 'all' || filter === 'tl') return true;
        return es.parts.some(pt => {
          const s = partStatus(exam, st, es, pt);
          return filter === 'todo' ? !s : s === 'bad';
        });
      });
      if (essays.length) {
        const sh = el('div', 'dm-sec-head');
        sh.append(el('h3', null, 'Phần II. Tự luận ngắn'), el('span', null, '3 bài = 5,00 điểm · (a),(b) điền số · (c) Đúng/Sai + ý ngắn'));
        inner.append(sh);
        essays.forEach(es => {
          inner.append(buildEssayCard(exam, st, es));
          shownCount++;
        });
      }
    }

    if (!shownCount) {
      inner.append(el('div', 'dm-empty',
        filter === 'wrong'
          ? 'Chưa có câu nào bị làm sai ở đề này.'
          : 'Không có câu nào khớp bộ lọc hiện tại.'));
    }

    paper.replaceChildren(inner);
    if (scrollTop) paper.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderAll(scrollTop) {
    if (!ov) return;
    renderTabs();
    renderModeBar();
    renderRail();
    renderPaper(scrollTop);
  }

  function buildOverlay() {
    if (ov) return ov;
    ov = el('div');
    ov.id = 'dmOv';
    ov.hidden = true;
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', '5 Đề mẫu GK2 Xác suất Thống kê');

    ov.innerHTML = `
      <header class="dm-top">
        <div class="dm-top-row1">
          <button type="button" class="dm-rail-toggle" id="dmRailBtn">Phiếu</button>
          <div class="dm-brand">Đề mẫu GK2 <span class="dm-brand-tag">MAT1052</span></div>
          <div class="dm-tabs" id="dmTabs"></div>
          <div class="dm-sp"></div>
          <div class="dm-mode" role="group" aria-label="Chế độ làm bài">
            <button type="button" data-dm-mode="practice">Luyện từng câu</button>
            <button type="button" data-dm-mode="exam">Thi thử 120p</button>
          </div>
          <button type="button" class="dm-timer" id="dmTimer" hidden></button>
          <div class="dm-acts">
            <button type="button" class="dm-tbtn accent" id="dmA4Btn" title="Mở Tờ A4 công thức GK2">Tờ A4</button>
            <button type="button" class="dm-tbtn danger" id="dmResetBtn">Đặt lại</button>
            <button type="button" class="dm-close" id="dmCloseBtn" aria-label="Đóng">×</button>
          </div>
        </div>
      </header>
      <div class="dm-body">
        <aside class="dm-rail">
          <div class="dm-score" id="dmScore"></div>
          <div class="dm-rail-scroll" id="dmRailScroll"></div>
          <div class="dm-rail-foot" id="dmRailFoot"></div>
        </aside>
        <div class="dm-paper" id="dmPaper"></div>
      </div>`;

    document.body.append(ov);

    ov.querySelector('#dmCloseBtn').onclick = close;
    ov.querySelector('#dmRailBtn').onclick = () => ov.classList.toggle('rail-open');
    ov.querySelector('#dmPaper').addEventListener('click', ev => {
      if (ov.classList.contains('rail-open') && ev.target === ov.querySelector('#dmPaper')) {
        ov.classList.remove('rail-open');
      }
    });

    const a4Btn = ov.querySelector('#dmA4Btn');
    if (window.XSTK_A4_GK2) {
      a4Btn.onclick = () => window.XSTK_A4_GK2.open();
    } else {
      a4Btn.hidden = true;
    }

    const resetBtn = ov.querySelector('#dmResetBtn');
    let resetTimer = null;
    resetBtn.onclick = () => {
      if (resetBtn.dataset.sure) {
        delete resetBtn.dataset.sure;
        resetBtn.textContent = 'Đặt lại';
        clearTimeout(resetTimer);
        resetCurrentExam();
      } else {
        resetBtn.dataset.sure = '1';
        resetBtn.textContent = 'Xác nhận?';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          delete resetBtn.dataset.sure;
          resetBtn.textContent = 'Đặt lại';
        }, 3500);
      }
    };

    ov.querySelectorAll('[data-dm-mode]').forEach(btn => {
      btn.onclick = () => {
        const exam = currentExam();
        if (!exam) return;
        const st = getExamState(exam.id);
        const nextMode = btn.dataset.dmMode;
        if (st.mode === nextMode) return;
        st.mode = nextMode;
        if (nextMode === 'exam' && st.secLeft <= 0) st.secLeft = exam.duration * 60;
        saveStore();
        renderAll(false);
      };
    });

    ov.querySelector('#dmTimer').onclick = () => {
      const exam = currentExam();
      if (!exam) return;
      const st = getExamState(exam.id);
      if (st.mode !== 'exam' || st.submitted) return;
      st.paused = !st.paused;
      saveStore();
      syncTimer();
    };

    window.addEventListener('keydown', ev => {
      if (!ov || ov.hidden) return;
      if (ev.key === 'Escape') {
        const a4 = document.getElementById('a4Ov');
        if (a4 && !a4.hidden) return;
        if (ov.classList.contains('rail-open')) {
          ov.classList.remove('rail-open');
          return;
        }
        close();
      }
    });

    return ov;
  }

  function open(examCode) {
    if (!getExams().length) return;
    if (examCode) {
      const hit = getExams().find(e => e.id === String(examCode) || e.code === String(examCode));
      if (hit) store.curId = hit.id;
    }
    const o = buildOverlay();
    o.hidden = false;
    document.documentElement.setAttribute('data-hub-hide-vbar', '');
    document.body.classList.remove('side-open');
    renderAll(true);
    requestAnimationFrame(() => o.classList.add('open'));
  }

  function close() {
    if (!ov || ov.hidden) return;
    stopTimer();
    ov.classList.remove('open', 'rail-open');
    const a4 = document.getElementById('a4Ov');
    if (!a4 || a4.hidden) {
      document.documentElement.removeAttribute('data-hub-hide-vbar');
    }
    setTimeout(() => { if (ov) ov.hidden = true; }, 160);
  }

  window.XSTK_DEMAU_UI = { open, close };
})();
