/* ==========================================================================
   xstk-shell.js — Giao diện Nhà nước & Pháp luật đại cương (THL1057), chuẩn 1:1 XSTK / Triết học
   - Quiz phẳng không khung; nút Giải thích KHÔNG tự chọn đáp án / KHÔNG khóa câu.
   - Hiển thị lời giải chi tiết sẵn có (q.e của bộ Đúng/Sai & câu chú thích) + Sổ bẫy PldcHandbook.
   - Thi thử 40 câu / 60 phút (đúng chuẩn cấu trúc Đề thi hết học phần THL1057 ĐHQGHN).
   - Cột phải 3 tab: Theo câu quiz | Xem tự do (B1–B6) | Sổ bẫy (tìm kiếm trực tiếp).
   - Cuộn chuột chuyển câu, phím tắt đầy đủ (1-6, ←/→, Space, R, S, H, V).
   ========================================================================== */
(() => {
  const DATA = window.PLDC_QUIZ_DATA;
  const MOD_TH = window.PLDC_MODERN_THEORY || {};
  if (!DATA) return;

  const STORE_ANS = 'pldc-lanos-quiz-ans-v1';
  const STORE_WRONG = 'pldc-lanos-quiz-wrong-v1';
  const STORE_STAR = 'pldc-lanos-quiz-star-v1';
  const STORE_SHELL = 'pldc-lanos-shell-v1';

  const SRCS = [
    ['450', '450'],
    ['lms', 'LMS'],
    ['minhhoa', 'Minh họa'],
    ['ds', 'Đúng/Sai'],
    ['all', 'Tất cả']
  ];
  const CH_ORDER = [
    [1, 'Bài 1'],
    [2, 'Bài 2'],
    [3, 'Bài 3'],
    [4, 'Bài 4'],
    [5, 'Bài 5'],
    [6, 'Bài 6']
  ];
  const LESSON_IDS = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'];
  const LESSON_SHORT = { b1: 'B1', b2: 'B2', b3: 'B3', b4: 'B4', b5: 'B5', b6: 'B6' };

  const loadJSON = (k, fb) => {
    try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; }
    catch { return fb; }
  };
  const el = (t, c, h) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (h != null) e.textContent = h;
    return e;
  };
  const fmtRich = s => String(s || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\*([^*]+)\*/g, '<i>$1</i>');
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const fmtTime = sec => {
    sec = Math.max(0, Math.floor(sec));
    return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  };
  const norm = s => String(s || '').normalize('NFC').toLowerCase();

  let savedAns = loadJSON(STORE_ANS, {});
  let wrongPool = new Set(loadJSON(STORE_WRONG, []));
  let savedStar = new Set(loadJSON(STORE_STAR, []));
  let sh = Object.assign({
    src: '450',
    idx: 0,
    thOpen: true,
    thMode: 'follow', // 'follow' | 'free' | 'hb'
    freeLesson: 'b1'
  }, loadJSON(STORE_SHELL, {}));

  const saveShell = () => { try { localStorage.setItem(STORE_SHELL, JSON.stringify(sh)); } catch {} };
  const saveAns = () => { try { localStorage.setItem(STORE_ANS, JSON.stringify(savedAns)); } catch {} };
  const saveWrong = () => { try { localStorage.setItem(STORE_WRONG, JSON.stringify([...wrongPool])); } catch {} };
  const saveStar = () => { try { localStorage.setItem(STORE_STAR, JSON.stringify([...savedStar])); } catch {} };

  // Di chuyển câu sai cũ sang wrongPool để khi mở lại câu sẽ trống làm lại được
  let migratedWrong = false;
  for (const [id, st] of Object.entries(savedAns)) {
    if (st && !st.ok) {
      wrongPool.add(id);
      delete savedAns[id];
      migratedWrong = true;
    }
  }
  if (migratedWrong) { saveAns(); saveWrong(); }

  const ALL_QS = Object.values(DATA.banks).flat();
  let pool = [];
  let sessionWrong = {}; // q.id -> { picked, ok: false } (tự xóa khi chuyển sang câu khác)
  let wrongMode = false;
  let wrongIdx = 0;
  let multiPicks = new Set();
  let expOpenIds = new Set();
  let openCh = {};
  let hbQuery = '';

  function clearSessionWrong(keepId = null) {
    for (const id of Object.keys(sessionWrong)) {
      if (id !== keepId) {
        delete sessionWrong[id];
        expOpenIds.delete(id);
      }
    }
  }

  /* ---- Trạng thái chế độ Thi thử 40 câu / 60 phút ---- */
  let exam = null; // { qs, picks: {id: [oi]}, idx, submitted, leftSec, timerId, score }

  function rebuildPool() {
    const base = wrongMode
      ? ALL_QS.filter(q => wrongPool.has(q.id))
      : (sh.src === 'all' ? ALL_QS : (DATA.banks[sh.src] || []));
    pool = base.slice().sort((a, b) => {
      const ca = a.ch || 9;
      const cb = b.ch || 9;
      return ca - cb || (a.n || 0) - (b.n || 0);
    });
    if (wrongMode) {
      if (wrongIdx >= pool.length) wrongIdx = Math.max(0, pool.length - 1);
      if (wrongIdx < 0) wrongIdx = 0;
    } else {
      if (sh.idx >= pool.length) sh.idx = Math.max(0, pool.length - 1);
      if (sh.idx < 0) sh.idx = 0;
    }
  }

  function matchLessonId(q) {
    if (!q) return 'b1';
    if (q.ch >= 1 && q.ch <= 6) return 'b' + q.ch;
    const m = window.PldcHandbook?.match?.(q);
    return (m && m.lesson && m.lesson.id) || 'b1';
  }

  function curList() { return exam ? exam.qs : pool; }
  function curIndex() { return exam ? exam.idx : (wrongMode ? wrongIdx : sh.idx); }
  function setIndex(i) {
    if (exam) exam.idx = i;
    else if (wrongMode) wrongIdx = i;
    else { sh.idx = i; saveShell(); }
  }

  /* ---- Dựng DOM chính ---- */
  const shell = el('div');
  shell.id = 'th-shell';

  const side = el('aside', 'th-side');
  const sideScroll = el('div', 'th-side-scroll');
  const sideBot = el('div', 'th-side-bot');
  side.append(sideScroll, sideBot);

  const main = el('div', 'th-main' + (sh.thOpen ? '' : ' no-th'));
  const quizPane = el('section', 'th-quiz-pane');
  const theoryPane = el('aside', 'th-theory-pane');
  theoryPane.hidden = !sh.thOpen;

  const thHead = el('div', 'th-th-head');
  const thTop = el('div', 'th-th-top');
  const thTitleEl = el('span', 'th-th-title', 'Lý thuyết');
  const modeSeg = el('div', 'th-mode-seg');
  const mFollow = el('button', '', 'Theo câu quiz');
  const mFree = el('button', '', 'Xem tự do');
  const mHb = el('button', '', 'Sổ bẫy');
  mFollow.type = mFree.type = mHb.type = 'button';
  modeSeg.append(mFollow, mFree, mHb);
  thTop.append(thTitleEl, modeSeg);

  const syncLbl = el('div', 'th-sync-lbl');
  const lessonBar = el('div', 'th-lesson-bar');
  const hbSearch = document.createElement('input');
  hbSearch.type = 'search';
  hbSearch.className = 'th-hb-search';
  hbSearch.placeholder = 'Lọc từ khóa: chế tài, án lệ, lỗi vô ý...';
  hbSearch.addEventListener('input', () => { hbQuery = hbSearch.value; renderTheory(); });
  hbSearch.addEventListener('keydown', e => e.stopPropagation());
  thHead.append(thTop, syncLbl, lessonBar, hbSearch);

  const theoryBody = el('div', 'th-theory-body');
  theoryPane.append(thHead, theoryBody);

  main.append(quizPane, theoryPane);
  shell.append(side, main);

  const thToggle = el('button', 'th-th-toggle', sh.thOpen ? '›' : '‹');
  thToggle.type = 'button';
  thToggle.setAttribute('aria-label', sh.thOpen ? 'Ẩn lý thuyết' : 'Mở lý thuyết');

  const mobileBtn = el('button', 'th-sidebtn', 'Câu');
  mobileBtn.type = 'button';
  mobileBtn.onclick = e => { e.stopPropagation(); document.body.classList.toggle('th-side-open'); };

  /* Chạm ra ngoài (vào vùng chính) hoặc bấm Esc sẽ đóng ngăn kéo mobile */
  main.addEventListener('click', e => {
    if (document.body.classList.contains('th-side-open')) {
      e.preventDefault();
      e.stopPropagation();
      document.body.classList.remove('th-side-open');
    }
  }, true);

  document.body.append(shell, thToggle, mobileBtn);

  /* ---- Nút đáy cột trái ---- */
  const curSrcLabel = () => (SRCS.find(s => s[0] === sh.src) || SRCS[0])[1];
  const bSrc = el('button', 'th-src-cycle', 'Bộ đề: ' + curSrcLabel());
  const bWrong = el('button', '', '');
  const bExam = el('button', 'accent', 'Thi thử 40c');
  const bHb = el('button', '', 'Sổ bẫy (H)');
  const bTh = el('button', '', sh.thOpen ? 'Lý thuyết: Hiện' : 'Lý thuyết: Ẩn');
  const bUi = el('button', '', 'Đổi giao diện');
  bSrc.type = bWrong.type = bExam.type = bHb.type = bTh.type = bUi.type = 'button';

  function updateWrongBtn() {
    const n = wrongPool.size;
    bWrong.textContent = wrongMode ? `← Thoát sai (${n})` : `Ôn câu sai (${n})`;
    bWrong.classList.toggle('warn', n > 0 || wrongMode);
  }
  updateWrongBtn();

  bSrc.onclick = () => {
    if (exam) exitExam();
    clearSessionWrong();
    wrongMode = false;
    const i = SRCS.findIndex(s => s[0] === sh.src);
    const next = SRCS[(i + 1) % SRCS.length];
    sh.src = next[0];
    sh.idx = 0;
    multiPicks.clear();
    saveShell();
    bSrc.textContent = 'Bộ đề: ' + next[1];
    rebuildPool();
    openCh = {};
    updateWrongBtn();
    renderAll();
  };
  bWrong.onclick = () => {
    if (exam) exitExam();
    clearSessionWrong();
    wrongMode = !wrongMode;
    wrongIdx = 0;
    multiPicks.clear();
    rebuildPool();
    openCh = {};
    updateWrongBtn();
    document.body.classList.remove('th-side-open');
    renderAll();
  };
  bExam.onclick = () => {
    if (exam) exitExam();
    else startExam();
  };
  bHb.onclick = () => openHandbookInPanel();
  bUi.onclick = () => { location.href = 'phap-luat.html'; };

  function setTheoryOpen(open) {
    sh.thOpen = open;
    saveShell();
    theoryPane.hidden = !open;
    main.classList.toggle('no-th', !open);
    thToggle.textContent = open ? '›' : '‹';
    thToggle.setAttribute('aria-label', open ? 'Ẩn lý thuyết' : 'Mở lý thuyết');
    bTh.textContent = open ? 'Lý thuyết: Hiện' : 'Lý thuyết: Ẩn';
    if (open) renderTheory();
  }
  bTh.onclick = () => setTheoryOpen(!sh.thOpen);
  thToggle.onclick = () => setTheoryOpen(!sh.thOpen);

  sideBot.append(bSrc, bWrong, bExam, bHb, bTh, bUi);

  /* ---- Chế độ Thi thử 40 câu / 60 phút (chuẩn đề thi cuối kỳ THL1057 ĐHQGHN) ---- */
  function stopExamTimer() {
    if (exam && exam.timerId) { clearInterval(exam.timerId); exam.timerId = null; }
  }
  function submitExam() {
    if (!exam || exam.submitted) return;
    stopExamTimer();
    exam.submitted = true;
    let ok = 0;
    exam.qs.forEach(q => {
      const p = (exam.picks[q.id] || []).slice().sort((a, b) => a - b);
      const a = q.a.slice().sort((x, y) => x - y);
      const right = p.length && p.length === a.length && p.every((v, i) => v === a[i]);
      if (right) {
        ok++;
        savedAns[q.id] = { picked: p, ok: true };
        wrongPool.delete(q.id);
      } else {
        wrongPool.add(q.id);
      }
    });
    exam.score = ok;
    saveAns();
    saveWrong();
    updateWrongBtn();
    renderAll();
  }
  function buildExamQuestions() {
    // Gộp 3 nguồn trắc nghiệm (450 + LMS B1–B6 + Đề minh họa), loại trùng câu hỏi, phân bổ đều 6 Bài (40 câu)
    const mcqPool = [
      ...(DATA.banks.minhhoa || []),
      ...(DATA.banks.lms || []),
      ...(DATA.banks['450'] || [])
    ];
    const seen = new Set();
    const uniq = [];
    for (const q of shuffle(mcqPool)) {
      const k = norm(q.q).replace(/[^a-z0-9à-ỹ]+/g, '');
      if (!seen.has(k)) { seen.add(k); uniq.push(q); }
    }
    // Tỉ lệ bám sát cấu trúc đề thi cuối kỳ THL1057: B1:8, B2:6, B3:6, B4:6, B5:7, B6:7 (=40 câu)
    const quotas = { 1: 8, 2: 6, 3: 6, 4: 6, 5: 7, 6: 7 };
    const picked = [];
    const pickedIds = new Set();
    for (const ch of [1, 2, 3, 4, 5, 6]) {
      const chQs = uniq.filter(q => q.ch === ch).slice(0, quotas[ch]);
      chQs.forEach(q => { picked.push(q); pickedIds.add(q.id); });
    }
    if (picked.length < 40) {
      for (const q of uniq) {
        if (!pickedIds.has(q.id)) { picked.push(q); pickedIds.add(q.id); }
        if (picked.length >= 40) break;
      }
    }
    return shuffle(picked).slice(0, 40);
  }
  function startExam() {
    const qs = buildExamQuestions();
    exam = { qs, picks: {}, idx: 0, submitted: false, leftSec: 60 * 60, timerId: null, score: 0 };
    bExam.textContent = 'Thoát thi';
    exam.timerId = setInterval(() => {
      if (!exam || exam.submitted) return;
      exam.leftSec--;
      const timerEl = document.getElementById('th-exam-timer');
      if (timerEl) timerEl.textContent = fmtTime(exam.leftSec);
      if (exam.leftSec <= 0) submitExam();
    }, 1000);
    document.body.classList.remove('th-side-open');
    renderAll();
  }
  function exitExam() {
    stopExamTimer();
    exam = null;
    bExam.textContent = 'Thi thử 40c';
    multiPicks.clear();
    renderAll();
  }

  /* ---- 3 chế độ trong cột phải: Theo câu quiz | Xem tự do | Sổ bẫy ---- */
  function setThMode(mode) {
    sh.thMode = mode;
    saveShell();
    mFollow.classList.toggle('on', mode === 'follow');
    mFree.classList.toggle('on', mode === 'free');
    mHb.classList.toggle('on', mode === 'hb');
    thTitleEl.textContent = mode === 'hb' ? 'Sổ bẫy' : 'Lý thuyết';
    lessonBar.hidden = mode !== 'free';
    syncLbl.hidden = mode !== 'follow';
    hbSearch.hidden = mode !== 'hb';
    if (sh.thOpen) renderTheory();
  }
  mFollow.onclick = () => setThMode('follow');
  mFree.onclick = () => setThMode('free');
  mHb.onclick = () => setThMode('hb');

  function openHandbookInPanel() {
    if (!sh.thOpen) setTheoryOpen(true);
    setThMode('hb');
    setTimeout(() => hbSearch.focus(), 20);
  }

  function renderLessonBar(activeId) {
    lessonBar.replaceChildren();
    LESSON_IDS.forEach(id => {
      const btn = el('button', id === activeId ? 'on' : '', LESSON_SHORT[id]);
      btn.type = 'button';
      btn.onclick = () => {
        sh.freeLesson = id;
        saveShell();
        renderTheory();
        theoryBody.scrollTop = 0;
      };
      lessonBar.append(btn);
    });
  }

  function renderTheory() {
    theoryBody.replaceChildren();
    if (sh.thMode === 'hb') {
      const traps = (window.PldcHandbook && window.PldcHandbook.TRAPS) || [];
      const q = norm(hbQuery).trim();
      const list = q ? traps.filter(t => norm(t.title + ' ' + t.body + ' ' + t.ch + ' ' + (t.kw || []).join(' ')).includes(q)) : traps;
      if (!list.length) {
        theoryBody.append(el('p', 'th-empty', 'Không tìm thấy từ khóa phù hợp.'));
        return;
      }
      list.forEach(t => {
        const item = el('div', 'th-item');
        const meta = el('div', 'th-hb-meta');
        meta.append(el('span', 'th-hb-ch', t.ch));
        if (t.lesson && MOD_TH[t.lesson]) {
          const jl = el('button', 'th-textbtn', 'Xem lý thuyết');
          jl.type = 'button';
          jl.onclick = () => { sh.freeLesson = t.lesson; setThMode('free'); theoryBody.scrollTop = 0; };
          meta.append(jl);
        }
        const h = el('div', 'th-item-h', t.title);
        const p = el('p', 'th-item-p');
        p.innerHTML = t.body;
        item.append(meta, h, p);
        theoryBody.append(item);
      });
      return;
    }

    const q = curList()[curIndex()];
    const lessonId = sh.thMode === 'follow' ? matchLessonId(q) : (sh.freeLesson || 'b1');
    const data = MOD_TH[lessonId];
    if (sh.thMode === 'follow') {
      syncLbl.textContent = data ? data.title : '';
      lessonBar.hidden = true;
      syncLbl.hidden = false;
    } else {
      syncLbl.hidden = true;
      lessonBar.hidden = false;
      renderLessonBar(lessonId);
    }
    if (!data) return;
    if (sh.thMode === 'free') {
      theoryBody.append(el('div', 'th-item-h', data.title));
    }
    data.items.forEach(([h, p]) => {
      const item = el('div', 'th-item');
      item.append(el('div', 'th-item-h', h));
      const pe = el('p', 'th-item-p');
      pe.innerHTML = fmtRich(p);
      item.append(pe);
      theoryBody.append(item);
    });
  }

  /* ---- Render Sidebar ---- */
  function renderSide() {
    const prevTop = sideScroll.scrollTop;
    sideScroll.replaceChildren();

    if (exam) {
      const answered = exam.qs.filter(q => exam.picks[q.id] && exam.picks[q.id].length).length;
      const hd = el('div', 'th-chh cur');
      hd.append(el('span', '', exam.submitted ? 'Kết quả' : 'Đề thi'), el('small', '', `${answered}/${exam.qs.length}`));
      sideScroll.append(hd);

      const grid = el('div', 'th-cells');
      exam.qs.forEach((q, i) => {
        const picked = exam.picks[q.id] || [];
        let cls = '';
        if (exam.submitted) {
          const corr = q.a.slice().sort((x, y) => x - y);
          const pk = picked.slice().sort((x, y) => x - y);
          const ok = pk.length && pk.length === corr.length && pk.every((v, k) => v === corr[k]);
          cls = ok ? 'done ' : 'wrong ';
        } else if (picked.length) {
          cls = 'picked ';
        }
        if (i === exam.idx) cls += 'cur';
        const btn = el('button', cls.trim(), String(i + 1));
        btn.type = 'button';
        btn.onclick = () => {
          exam.idx = i;
          document.body.classList.remove('th-side-open');
          renderAll();
        };
        grid.append(btn);
      });
      sideScroll.append(grid);
      sideScroll.scrollTop = prevTop;
      return;
    }

    const curQ = pool[curIndex()];
    if (wrongMode) {
      const hd = el('div', 'th-chh cur');
      hd.append(el('span', '', 'Ôn câu sai'), el('small', '', `${pool.length}`));
      sideScroll.append(hd);
      const grid = el('div', 'th-cells');
      pool.forEach((q, gi) => {
        const a = savedAns[q.id] || sessionWrong[q.id];
        const cls = (a ? (a.ok ? 'done ' : 'wrong ') : 'wrong ') + (gi === wrongIdx ? 'cur ' : '') + (savedStar.has(q.id) ? 'star' : '');
        const btn = el('button', cls.trim(), String(gi + 1));
        btn.type = 'button';
        btn.onclick = () => {
          clearSessionWrong();
          wrongIdx = gi;
          multiPicks.clear();
          document.body.classList.remove('th-side-open');
          renderAll();
        };
        grid.append(btn);
      });
      sideScroll.append(grid);
      sideScroll.scrollTop = prevTop;
      return;
    }

    CH_ORDER.forEach(([chKey, chLabel]) => {
      const items = [];
      pool.forEach((q, gi) => { if (q.ch === chKey) items.push([q, gi]); });
      if (!items.length) return;

      const isCurCh = curQ && curQ.ch === chKey;
      const isOpen = openCh[chKey] !== undefined ? openCh[chKey] : isCurCh;
      const doneCount = items.filter(([q]) => savedAns[q.id]?.ok).length;

      const hd = el('button', 'th-chh' + (isCurCh ? ' cur' : ''));
      hd.type = 'button';
      hd.append(el('span', '', chLabel), el('small', '', `${doneCount}/${items.length}`));
      hd.onclick = () => { openCh[chKey] = !isOpen; renderSide(); };
      sideScroll.append(hd);

      if (isOpen) {
        const grid = el('div', 'th-cells');
        items.forEach(([q, gi], localIdx) => {
          const ok = savedAns[q.id]?.ok;
          const bad = Boolean(sessionWrong[q.id] || wrongPool.has(q.id));
          const cls = (ok ? 'done ' : (bad ? 'wrong ' : '')) + (gi === sh.idx ? 'cur ' : '') + (savedStar.has(q.id) ? 'star' : '');
          const btn = el('button', cls.trim(), String(localIdx + 1));
          btn.type = 'button';
          btn.onclick = () => {
            clearSessionWrong();
            sh.idx = gi;
            multiPicks.clear();
            saveShell();
            document.body.classList.remove('th-side-open');
            renderAll();
          };
          grid.append(btn);
        });
        sideScroll.append(grid);
      }
    });
    sideScroll.scrollTop = prevTop;
  }

  /* ---- Render Quiz pane (cả Luyện tập lẫn Thi thử) ---- */
  function gradePractice(q, pickedArr) {
    const corr = q.a.slice().sort((x, y) => x - y);
    const pick = pickedArr.slice().sort((x, y) => x - y);
    const ok = corr.length === pick.length && corr.every((v, i) => v === pick[i]);
    if (savedAns[q.id] && savedAns[q.id].ok && !ok) return;
    if (ok) {
      savedAns[q.id] = { picked: pick, ok: true };
      delete sessionWrong[q.id];
      wrongPool.delete(q.id);
      if (q.e) expOpenIds.add(q.id);
    } else {
      sessionWrong[q.id] = { picked: pick, ok: false };
      wrongPool.add(q.id);
      expOpenIds.add(q.id);
    }
    saveAns();
    saveWrong();
    updateWrongBtn();
    renderAll(false);
  }

  function renderQuiz() {
    quizPane.replaceChildren();
    const list = curList();
    if (!list.length) {
      const msg = wrongMode
        ? 'Tuyệt vời! Bạn đã làm đúng hết các câu từng sai (không còn câu sai nào cần ôn lại).'
        : 'Không có câu hỏi nào.';
      quizPane.append(el('p', 'th-empty', msg));
      if (wrongMode) {
        const back = el('button', 'th-btn-main', '← Quay lại bộ đề chính');
        back.type = 'button';
        back.onclick = () => bWrong.click();
        quizPane.append(back);
      }
      return;
    }
    const idx = curIndex();
    const q = list[idx];
    const isMulti = q.a.length > 1;
    const match = window.PldcHandbook?.match?.(q);

    // Chế độ Thi thử
    if (exam) {
      const tag = el('div', 'th-tag');
      tag.append(el('span', '', `Thi thử THL1057 · Câu ${idx + 1}/${exam.qs.length}`));
      const tBadge = el('span', 'th-tag-badge', exam.submitted ? 'Đã nộp' : fmtTime(exam.leftSec));
      tBadge.id = 'th-exam-timer';
      tag.append(tBadge);
      quizPane.append(tag);

      if (exam.submitted) {
        const pt = (exam.score / exam.qs.length * 10).toFixed(2);
        const sc = el('div', 'th-exam-score' + (exam.score >= exam.qs.length * 0.5 ? '' : ' bad'),
          `Kết quả: ${exam.score}/${exam.qs.length} câu đúng (${pt}/10 điểm)`);
        quizPane.append(sc);
      }

      quizPane.append(el('p', 'th-stem', q.q));
      if (isMulti && !exam.submitted) {
        quizPane.append(el('p', 'th-multi-note', `Chọn ${q.a.length} đáp án.`));
      }

      const picked = exam.picks[q.id] || [];
      const optsBox = el('div', 'th-opts');
      q.o.forEach((txt, oi) => {
        const btn = el('button', 'th-opt', `${oi + 1}. ${txt}`);
        btn.type = 'button';
        if (exam.submitted) {
          btn.disabled = true;
          if (q.a.includes(oi)) btn.classList.add('ok');
          else if (picked.includes(oi)) btn.classList.add('bad');
        } else if (picked.includes(oi)) {
          btn.classList.add('picked');
        }
        btn.onclick = () => {
          if (exam.submitted) return;
          if (isMulti) {
            const s = new Set(exam.picks[q.id] || []);
            if (s.has(oi)) s.delete(oi); else s.add(oi);
            exam.picks[q.id] = [...s];
          } else {
            exam.picks[q.id] = [oi];
          }
          renderSide();
          renderQuiz();
        };
        optsBox.append(btn);
      });
      quizPane.append(optsBox);

      const foot = el('div', 'th-qfoot');
      const left = el('div', 'th-fg');
      const prev = el('button', 'th-textbtn', 'Câu trước');
      prev.type = 'button'; prev.disabled = idx <= 0;
      prev.onclick = () => step(-1);
      left.append(prev);

      const center = exam.submitted
        ? el('button', 'th-textbtn', 'Thi lại')
        : el('button', 'th-textbtn on', 'Nộp bài');
      center.type = 'button';
      center.onclick = () => { if (exam.submitted) { exitExam(); startExam(); } else submitExam(); };

      const right = el('div', 'th-fg th-fg-r');
      const next = el('button', 'th-textbtn', 'Câu sau');
      next.type = 'button'; next.disabled = idx >= exam.qs.length - 1;
      next.onclick = () => step(1);
      right.append(next);

      foot.append(left, center, right);
      quizPane.append(foot);

      if (exam.submitted && (q.e || match)) renderExplainBox(q, match);
      return;
    }

    // Chế độ Luyện tập
    const ans = savedAns[q.id] || sessionWrong[q.id] || null;
    const isLocked = !!ans;
    const showExp = expOpenIds.has(q.id);

    const tag = el('div', 'th-tag');
    const chTxt = q.ch ? `Bài ${q.ch}` : 'Tổng hợp';
    const scopeTxt = wrongMode ? `Ôn câu sai · ${chTxt}` : `${chTxt} · ${curSrcLabel()}`;
    tag.append(
      el('span', '', `${scopeTxt} · Câu ${idx + 1}/${pool.length}`),
      el('span', 'th-tag-badge', LESSON_SHORT[matchLessonId(q)] || '')
    );
    quizPane.append(tag);
    quizPane.append(el('p', 'th-stem', q.q));
    if (isMulti && !isLocked) {
      quizPane.append(el('p', 'th-multi-note', `Chọn ${q.a.length} đáp án đúng rồi bấm Kiểm tra.`));
    }

    const optsBox = el('div', 'th-opts');
    q.o.forEach((txt, oi) => {
      const btn = el('button', 'th-opt', `${oi + 1}. ${txt}`);
      btn.type = 'button';
      if (isLocked) {
        btn.disabled = true;
        if (q.a.includes(oi)) btn.classList.add('ok');
        else if (ans.picked && ans.picked.includes(oi)) btn.classList.add('bad');
      } else if (isMulti && multiPicks.has(oi)) {
        btn.classList.add('picked');
      }
      btn.onclick = () => {
        if (isLocked) return;
        if (isMulti) {
          if (multiPicks.has(oi)) multiPicks.delete(oi);
          else multiPicks.add(oi);
          btn.classList.toggle('picked', multiPicks.has(oi));
        } else {
          gradePractice(q, [oi]);
        }
      };
      optsBox.append(btn);
    });
    quizPane.append(optsBox);

    if (isMulti && !isLocked) {
      const row = el('div', 'th-check-row');
      const ck = el('button', 'th-btn-main', 'Kiểm tra');
      ck.type = 'button';
      ck.onclick = () => { if (multiPicks.size) gradePractice(q, [...multiPicks]); };
      row.append(ck);
      quizPane.append(row);
    }

    // Thanh nút đáy: (trái) Câu trước · Gắn sao | (giữa) Giải thích | (phải) Làm lại · Câu sau
    const foot = el('div', 'th-qfoot');
    const left = el('div', 'th-fg');
    const prev = el('button', 'th-textbtn', 'Câu trước');
    prev.type = 'button'; prev.disabled = idx <= 0;
    prev.onclick = () => step(-1);
    const star = el('button', 'th-textbtn' + (savedStar.has(q.id) ? ' on' : ''), savedStar.has(q.id) ? 'Đã sao' : 'Gắn sao');
    star.type = 'button';
    star.onclick = () => {
      if (savedStar.has(q.id)) savedStar.delete(q.id); else savedStar.add(q.id);
      saveStar();
      renderAll(false);
    };
    left.append(prev, star);

    // Nút Giải thích KHÔNG tự chọn đáp án & KHÔNG khóa câu
    const center = el('button', 'th-textbtn' + (showExp ? ' on' : ''), showExp ? 'Ẩn giải thích' : 'Giải thích');
    center.type = 'button';
    center.onclick = () => {
      if (expOpenIds.has(q.id)) expOpenIds.delete(q.id);
      else expOpenIds.add(q.id);
      renderQuiz();
    };

    const right = el('div', 'th-fg th-fg-r');
    const retry = el('button', 'th-textbtn', 'Làm lại');
    retry.type = 'button';
    retry.disabled = !ans || !!ans.ok;
    retry.onclick = () => {
      if (savedAns[q.id] && savedAns[q.id].ok) return;
      delete savedAns[q.id];
      delete sessionWrong[q.id];
      expOpenIds.delete(q.id);
      multiPicks.clear();
      saveAns();
      renderAll(false);
    };
    const next = el('button', 'th-textbtn', 'Câu sau');
    next.type = 'button'; next.disabled = idx >= pool.length - 1;
    next.onclick = () => step(1);
    right.append(retry, next);

    foot.append(left, center, right);
    quizPane.append(foot);

    if (showExp) {
      if (q.e || match) renderExplainBox(q, match);
      else {
        const empty = el('div', 'th-explain');
        empty.append(el('div', 'th-exp-body', 'Chưa có gợi ý riêng cho câu này — bấm "Xem tự do" ở khung Lý thuyết để đối chiếu.'));
        quizPane.append(empty);
      }
    }
  }

  function renderExplainBox(q, match) {
    const box = el('div', 'th-explain');
    const head = el('div', 'th-exp-head');
    const title = q.e
      ? 'Giải thích chi tiết'
      : (match && match.trap ? match.trap.title : 'Gợi ý lý thuyết');
    head.append(el('span', '', title));
    const lessonObj = match && match.lesson;
    if (lessonObj) {
      const jl = el('button', 'th-textbtn', 'Xem lý thuyết');
      jl.type = 'button';
      jl.onclick = () => {
        sh.freeLesson = lessonObj.id;
        if (!sh.thOpen) setTheoryOpen(true);
        setThMode('free');
        theoryBody.scrollTop = 0;
      };
      head.append(jl);
    }
    box.append(head);

    if (q.e) {
      const qb = el('div', 'th-exp-body');
      qb.innerHTML = fmtRich(q.e);
      box.append(qb);
    }
    if (match && match.trap && match.trap.body) {
      if (q.e) {
        const sub = el('div', 'th-exp-head');
        sub.style.marginTop = '6px';
        sub.append(el('span', '', match.trap.title));
        box.append(sub);
      }
      const body = el('div', 'th-exp-body');
      body.innerHTML = match.trap.body;
      box.append(body);
    }
    quizPane.append(box);
  }

  function step(dir) {
    const list = curList();
    const nextIdx = curIndex() + dir;
    if (nextIdx < 0 || nextIdx >= list.length) return;
    clearSessionWrong();
    if (wrongMode && !exam) {
      const curQ = list[curIndex()];
      if (curQ && !wrongPool.has(curQ.id)) {
        // Câu vừa làm đúng đã ra khỏi wrongPool → cập nhật lại danh sách câu sai
        rebuildPool();
        wrongIdx = Math.min(Math.max(0, nextIdx - (dir > 0 ? 1 : 0)), Math.max(0, pool.length - 1));
        multiPicks.clear();
        renderAll();
        return;
      }
    }
    setIndex(nextIdx);
    multiPicks.clear();
    renderAll();
  }

  function renderAll(doSync = true) {
    renderSide();
    renderQuiz();
    if (doSync && sh.thOpen && sh.thMode === 'follow') renderTheory();
  }

  /* ---- Cuộn chuột chuyển câu (chỉ trong vùng câu quiz, KHÔNG chạy khi đang lướt đọc giải thích) ---- */
  let lastWheelAt = 0;
  quizPane.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) < 12) return;
    if (e.target && e.target.closest && e.target.closest('.th-explain')) return;
    const now = Date.now();
    if (now - lastWheelAt < 200) return;
    lastWheelAt = now;
    e.preventDefault();
    step(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  /* ---- Vuốt trái/phải mượt trên điện thoại để chuyển câu ---- */
  let touchX = 0, touchY = 0, touchLock = null, swipeCard = null;
  const inHScrollPane = el => {
    for (let n = el; n && n !== quizPane; n = n.parentElement) {
      if (n.scrollWidth > n.clientWidth + 4) {
        const ov = getComputedStyle(n).overflowX;
        if (ov === 'auto' || ov === 'scroll') return true;
      }
    }
    return false;
  };
  const resetSwipeCard = () => {
    if (!swipeCard) return;
    swipeCard.style.transition = 'transform .18s ease, opacity .18s ease';
    swipeCard.style.transform = '';
    swipeCard.style.opacity = '';
    swipeCard = null;
  };
  quizPane.addEventListener('touchstart', e => {
    if (e.touches.length !== 1 || document.body.classList.contains('th-side-open')) return;
    if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
    const x = e.touches[0].clientX;
    if (x < 24 || x > window.innerWidth - 24) return;
    if (inHScrollPane(e.target)) return;
    touchX = x; touchY = e.touches[0].clientY; touchLock = null;
    swipeCard = quizPane.querySelector('.th-qcard') || quizPane.firstElementChild;
    if (swipeCard) swipeCard.style.transition = 'none';
  }, { passive: true });
  quizPane.addEventListener('touchmove', e => {
    if (!touchX || e.touches.length !== 1 || !swipeCard) return;
    const dx = e.touches[0].clientX - touchX;
    const dy = e.touches[0].clientY - touchY;
    if (touchLock === null) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      touchLock = Math.abs(dx) > Math.abs(dy) * 1.35 ? 'h' : 'v';
    }
    if (touchLock !== 'h') return;
    const shift = Math.max(-130, Math.min(130, dx * 0.65));
    swipeCard.style.transform = `translateX(${shift}px)`;
    swipeCard.style.opacity = String(Math.max(0.55, 1 - Math.abs(shift) / 340));
  }, { passive: true });
  quizPane.addEventListener('touchend', e => {
    if (!touchX || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    const wasH = touchLock === 'h';
    touchX = 0; touchY = 0; touchLock = null;
    if (wasH && Math.abs(dx) >= 54 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      swipeCard = null;
      step(dx < 0 ? 1 : -1);
    } else {
      resetSwipeCard();
    }
  }, { passive: true });
  quizPane.addEventListener('touchcancel', () => { touchX = 0; touchY = 0; touchLock = null; resetSwipeCard(); }, { passive: true });

  /* ---- Phím tắt ---- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('th-side-open')) {
      document.body.classList.remove('th-side-open');
      return;
    }
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    const q = curList()[curIndex()];

    if (k === 'h' || k === 'H') { e.preventDefault(); openHandbookInPanel(); return; }
    if (k === 'v' || k === 'V') { e.preventDefault(); setTheoryOpen(!sh.thOpen); return; }
    if (k === 'ArrowRight') { e.preventDefault(); step(1); return; }
    if (k === 'ArrowLeft') { e.preventDefault(); step(-1); return; }
    if (!q) return;

    if (/^[1-6]$/.test(k)) {
      const btn = quizPane.querySelectorAll('.th-opt:not(:disabled)')[Number(k) - 1];
      if (btn) { e.preventDefault(); btn.click(); }
      return;
    }
    if (k === ' ') {
      if (!exam) {
        e.preventDefault();
        if (expOpenIds.has(q.id)) expOpenIds.delete(q.id);
        else expOpenIds.add(q.id);
        renderQuiz();
      }
    } else if ((k === 'r' || k === 'R') && !exam) {
      if (!(savedAns[q.id] && savedAns[q.id].ok)) {
        e.preventDefault();
        delete savedAns[q.id];
        delete sessionWrong[q.id];
        expOpenIds.delete(q.id);
        multiPicks.clear();
        saveAns();
        renderAll(false);
      }
    } else if ((k === 's' || k === 'S') && !exam) {
      e.preventDefault();
      if (savedStar.has(q.id)) savedStar.delete(q.id); else savedStar.add(q.id);
      saveStar();
      renderAll(false);
    }
  });

  rebuildPool();
  setThMode(sh.thMode);
  renderAll(true);
})();
