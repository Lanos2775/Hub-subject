(() => {
  const dialog = document.querySelector('#qm');
  const openButton = document.querySelector('#tb-quiz');
  const bank = window.TRR_QUIZ;
  if (!dialog || !openButton || !Array.isArray(bank) || !bank.length) return;

  const storageKey = 'trr.quiz-m.v2';
  const letters = 'ABCD';
  const weekIds = [...new Set(bank.map(q => q.week))].sort((a, b) => a - b);

  let saved = {};
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey));
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) saved = raw;
  } catch {}
  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch {}
  };

  function postVbar(state) {
    if (window.parent !== window) {
      try { window.parent.postMessage({ hubVbar: state }, '*'); } catch {}
    }
  }

  function shuffle(items) {
    const list = items.slice();
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function parseNumber(raw) {
    const s = String(raw ?? '').trim().replaceAll(',', '.').replaceAll('−', '-');
    const frac = s.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*\/\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))$/);
    if (frac) {
      const d = Number(frac[2]);
      return d === 0 ? NaN : Number(frac[1]) / d;
    }
    return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s) ? Number(s) : NaN;
  }

  function normText(raw) {
    return String(raw ?? '').trim().toLowerCase().replace(/\s+/g, ' ').replaceAll('−', '-');
  }

  function wrapMath(text) {
    return String(text ?? '').replace(/\$([^$]+)\$/g, (whole, expr) => {
      if (expr.length < 28 || /[{}][^{}]*=[^{}]*}/.test(expr)) return whole;
      return '$' + expr.split('=').join('$ <wbr>$={}') + '$';
    });
  }

  function typeset(nodes) {
    const list = (Array.isArray(nodes) ? nodes : [nodes]).filter(Boolean);
    if (!list.length) return;
    if (window.MathJax?.typesetPromise) {
      if (window.MathJax.startup?.document) {
        try { MathJax.typesetClear(list); } catch {}
      }
      MathJax.startup.promise = MathJax.startup.promise
        .then(() => MathJax.typesetPromise(list))
        .catch(() => {});
    } else {
      const sc = document.getElementById('MathJax-script');
      if (sc && !sc.dataset.qmBound) {
        sc.dataset.qmBound = '1';
        sc.addEventListener('load', () => typesetVisible(), { once: true });
      }
    }
  }

  function weekTitle(w) {
    const list = window.TRR_LESSONS || [];
    const hit = list.find(l => String(l.id) === String(w));
    return hit ? hit.title.replace(/^Phần\s+\d+:\s*/, '') : `Tuần ${w}`;
  }

  function jumpToLesson(lesson) {
    if (!lesson?.id) return;
    if (dialog.open) dialog.close();
    document.getElementById('lesson-picker')?.remove();
    if (typeof window.loadLesson === 'function') window.loadLesson(String(lesson.id), { skipScroll: true });
    const scrollTarget = () => {
      const root = document.getElementById('app-content');
      if (!root) return;
      const needle = (lesson.heading || '').replace(/\s+/g, ' ').trim().toLowerCase();
      let match = null;
      if (needle) {
        match = [...root.querySelectorAll('h2, h3')].find(el =>
          el.textContent.replace(/\s+/g, ' ').trim().toLowerCase().includes(needle));
      }
      if (!match && lesson.section != null) {
        match = [...root.querySelectorAll('h2')].find(el =>
          el.textContent.trim().startsWith(`${lesson.section}.`));
      }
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

  let built = false;
  let mode = 'list';
  let activeWeek = 'all';
  let activeKind = '';
  let onlyUnsolved = false;
  let currentKey = null;
  let popupKey = null;

  const entries = new Map();
  const allKeys = [];
  let rail, page, tabs, kindSelect, scoreEl, unsolvedBtn, listEl, emptyEl, menuBtn, popMenuBtn;

  function setMenu(open) {
    rail.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    popMenuBtn.setAttribute('aria-expanded', String(open));
  }

  function inGroup(entry) {
    const weekMatch = activeWeek === 'all' || entry.week === Number(activeWeek);
    const kindMatch = !activeKind || activeKind === (entry.q.choices ? 'choice' : 'fill');
    return weekMatch && kindMatch;
  }

  function updateScore() {
    let total = 0, done = 0, right = 0;
    for (const [key, entry] of entries) {
      if (mode === 'list' && !inGroup(entry)) continue;
      total++;
      const st = saved[key];
      if (st?.submitted) {
        done++;
        if (st.right) right++;
      }
    }
    scoreEl.innerHTML = `<b>${right}</b>/${done} · ${total}`;
  }

  function syncRailButton(key) {
    const entry = entries.get(key);
    if (!entry) return;
    const st = saved[key];
    const btn = entry.jump;
    btn.classList.toggle('qm-ok', !!(st?.submitted && st.right));
    btn.classList.toggle('qm-bad', !!(st?.submitted && !st.right));
    btn.classList.toggle('qm-cur', key === currentKey);
    const status = st?.submitted ? (st.right ? 'Đúng' : 'Sai') : 'Chưa làm';
    btn.title = `Câu ${entry.code} · ${status}`;
  }

  function setCurrent(key) {
    const prev = currentKey;
    currentKey = key;
    if (prev && prev !== key) syncRailButton(prev);
    if (key) syncRailButton(key);
  }

  function typesetVisible() {
    const todo = [];
    for (const entry of entries.values()) {
      if (entry.card.hidden) continue;
      if (!entry.mjBase) {
        entry.mjBase = true;
        todo.push(entry.promptEl);
        if (entry.choicesEl) todo.push(entry.choicesEl);
      }
      if (!entry.solEl.hidden && entry.solEl.innerHTML && !entry.mjSol) {
        entry.mjSol = true;
        todo.push(entry.solEl);
      }
    }
    if (todo.length) typeset(todo);
  }

  function applyFilters(resetScroll = true) {
    dialog.dataset.mode = mode;
    if (mode === 'popup') {
      if (!popupKey || !entries.has(popupKey)) {
        popupKey = allKeys.find(k => !saved[k]?.submitted) || allKeys[0];
      }
      const activeEntry = entries.get(popupKey);
      const targetWeek = activeEntry.week;
      for (const entry of entries.values()) {
        entry.card.hidden = entry.week !== targetWeek;
      }
      emptyEl.hidden = true;
      setCurrent(popupKey);
      activeEntry.jump.scrollIntoView({ block: 'nearest' });
      updateScore();
      typesetVisible();
      if (resetScroll) {
        if (activeEntry.index === 0) page.scrollTop = 0;
        else activeEntry.card.scrollIntoView({ block: 'start' });
      }
      return;
    }
    for (const btn of tabs.children) {
      btn.setAttribute('aria-pressed', String(btn.dataset.week === String(activeWeek)));
    }
    unsolvedBtn.setAttribute('aria-pressed', String(onlyUnsolved));
    let visible = 0;
    for (const [key, entry] of entries) {
      const st = saved[key];
      const hide = !inGroup(entry) || (onlyUnsolved && !!(st?.submitted && st.right));
      entry.card.hidden = hide;
      if (!hide) visible++;
    }
    emptyEl.hidden = visible > 0;
    updateScore();
    if (resetScroll) page.scrollTop = 0;
    typesetVisible();
  }

  function formatDisplayAnswer(q) {
    if (q.choices) return q.answer;
    if (q.textAnswer) return q.textAnswer.text;
    if (Number.isInteger(q.answer)) return String(q.answer);
    return Number(q.answer).toLocaleString('vi-VN', { maximumFractionDigits: 4, useGrouping: false });
  }

  function populateSolution(entry) {
    if (entry.solEl.innerHTML) return;
    const { q } = entry;
    const refBtn = q.lesson
      ? `<button type="button" class="qm-lesson-link" data-jump-lesson>📖 Xem bài học: ${q.lesson.label} →</button>`
      : '';
    entry.solEl.innerHTML = `
      <h3>Bản chất</h3>
      <p>${wrapMath(q.principle)}</p>
      ${refBtn}
      <h3>Giải</h3>
      <ol>${q.steps.map(step => '<li>' + wrapMath(step) + '</li>').join('')}</ol>`;
    if (q.diagram) {
      const link = document.createElement('a');
      link.href = 'hinh/' + q.diagram.file;
      link.target = '_blank';
      link.rel = 'noopener';
      link.className = 'solution-diagram';
      const img = new Image();
      img.alt = q.diagram.alt;
      img.src = link.href;
      link.append(img);
      entry.solEl.append(link);
    }
    const btn = entry.solEl.querySelector('[data-jump-lesson]');
    if (btn) btn.onclick = () => jumpToLesson(q.lesson);
  }

  function setSolutionVisible(entry, show) {
    if (show) {
      populateSolution(entry);
      entry.solEl.hidden = false;
      if (!entry.mjSol) {
        entry.mjSol = true;
        typeset(entry.solEl);
      }
    } else {
      entry.solEl.hidden = true;
    }
    entry.explainBtn.setAttribute('aria-expanded', String(show));
  }

  function syncCard(entry, revealSolution = false) {
    const { key, q, card } = entry;
    const st = saved[key];
    const submitted = !!st?.submitted;

    entry.retryBtn.hidden = !submitted;
    entry.errEl.textContent = '';

    if (q.choices) {
      const picked = st?.value;
      entry.choiceBtns.forEach((btn, i) => {
        btn.disabled = submitted;
        const opt = entry.shuffled[i];
        const isAnswer = opt === q.answer;
        const isPicked = picked === opt;
        btn.classList.toggle('qm-good', submitted && isAnswer);
        btn.classList.toggle('qm-bad', submitted && isPicked && !isAnswer);
      });
    } else {
      entry.input.value = st?.value ?? '';
      entry.input.disabled = submitted;
      entry.input.classList.remove('qm-invalid');
      entry.input.classList.toggle('qm-good', submitted && st.right);
      entry.input.classList.toggle('qm-bad', submitted && !st.right);
      entry.checkBtn.hidden = submitted;
      entry.tipEl.hidden = submitted;
    }

    entry.resultRow.hidden = !submitted;
    if (submitted) {
      entry.statusEl.className = 'qm-status ' + (st.right ? 'qm-ok' : 'qm-bad');
      const disp = q.choices
        ? letters[entry.shuffled.indexOf(q.answer)]
        : formatDisplayAnswer(q);
      entry.statusEl.textContent = (st.right ? '✓ Chính xác' : '✗ Chưa đúng') + ` · Đáp án: ${disp}`;
      setSolutionVisible(entry, revealSolution);
    } else {
      entry.statusEl.textContent = '';
      setSolutionVisible(entry, false);
    }

    card.dataset.submitted = submitted ? 'true' : 'false';
    syncRailButton(key);
  }

  function gradeChoice(entry, idx) {
    if (saved[entry.key]?.submitted) return;
    const picked = entry.shuffled[idx];
    setCurrent(entry.key);
    saved[entry.key] = { value: picked, submitted: true, right: picked === entry.q.answer };
    save();
    syncCard(entry, true);
    updateScore();
  }

  function gradeFill(entry) {
    if (saved[entry.key]?.submitted) return;
    const raw = entry.input.value;
    const { q } = entry;
    let right = false;
    if (q.textAnswer) {
      const n = normText(raw);
      if (!n) {
        entry.input.classList.add('qm-invalid');
        entry.errEl.textContent = 'Hãy nhập đáp án trước khi kiểm tra.';
        entry.input.focus();
        return;
      }
      const allowed = (q.textAnswer.accept || [q.textAnswer.text]).map(normText);
      right = allowed.includes(n);
    } else {
      const val = parseNumber(raw);
      if (!Number.isFinite(val)) {
        entry.input.classList.add('qm-invalid');
        entry.errEl.textContent = 'Nhập số hợp lệ (số nguyên, thập phân hoặc phân số có mẫu khác 0).';
        entry.input.focus();
        return;
      }
      const tol = Number.isInteger(q.answer) ? 1e-9 : Math.max(Math.abs(q.answer) * 0.005, 1e-4);
      right = Math.abs(val - q.answer) <= tol;
    }
    setCurrent(entry.key);
    saved[entry.key] = { value: raw, submitted: true, right };
    save();
    syncCard(entry, true);
    updateScore();
  }

  function resetQuestion(entry) {
    delete saved[entry.key];
    save();
    syncCard(entry, false);
    updateScore();
    (entry.input || entry.choiceBtns?.[0])?.focus({ preventScroll: true });
  }

  function build() {
    built = true;
    dialog.innerHTML = `
      <button type="button" class="qm-pop-menu" aria-controls="qm-rail" aria-expanded="false" aria-label="Danh sách câu">☰</button>
      <button type="button" class="qm-pop-close" data-close title="Đóng Quiz (M hoặc Esc)" aria-label="Đóng Quiz">✕</button>
      <header class="qm-head">
        <button type="button" class="qm-menu" aria-controls="qm-rail" aria-expanded="false" aria-label="Danh sách câu">☰</button>
        <span class="qm-badge">Bài 0</span>
        <h2 class="qm-title">Quiz Toán Rời Rạc · Tuần 1–15</h2>
        <button type="button" class="qm-close" data-close title="Đóng Quiz (M hoặc Esc)" aria-label="Đóng Quiz">✕</button>
      </header>
      <div class="qm-layout">
        <nav id="qm-rail" class="qm-rail" aria-label="Đi tới câu hỏi"></nav>
        <div class="qm-page">
          <div class="qm-tabs" aria-label="Lọc theo tuần"></div>
          <div class="qm-tools">
            <select class="qm-kind" aria-label="Dạng câu hỏi">
              <option value="">Cả hai dạng</option>
              <option value="choice">Trắc nghiệm</option>
              <option value="fill">Điền đáp án</option>
            </select>
            <output class="qm-score" aria-live="polite"></output>
            <button type="button" class="qm-unsolved" aria-pressed="false" title="Chỉ hiện câu chưa làm hoặc làm sai">Chưa đúng</button>
            <button type="button" class="qm-clear" title="Xoá toàn bộ kết quả đã lưu">↺ Xoá</button>
          </div>
          <div class="qm-list"></div>
          <p class="qm-empty" hidden>Không có câu nào khớp bộ lọc hiện tại.</p>
        </div>
      </div>`;

    rail = dialog.querySelector('#qm-rail');
    page = dialog.querySelector('.qm-page');
    tabs = dialog.querySelector('.qm-tabs');
    kindSelect = dialog.querySelector('.qm-kind');
    scoreEl = dialog.querySelector('.qm-score');
    unsolvedBtn = dialog.querySelector('.qm-unsolved');
    listEl = dialog.querySelector('.qm-list');
    emptyEl = dialog.querySelector('.qm-empty');
    menuBtn = dialog.querySelector('.qm-menu');
    popMenuBtn = dialog.querySelector('.qm-pop-menu');

    tabs.innerHTML = `<button type="button" data-week="all" aria-pressed="true">Tất cả</button>` +
      weekIds.map(w => `<button type="button" data-week="${w}" aria-pressed="false">${w}. ${weekTitle(w)}</button>`).join('');

    for (const w of weekIds) {
      rail.insertAdjacentHTML('beforeend', `<div class="qm-rgrp">Tuần ${w}</div>`);
      const items = bank.filter(q => q.week === w);
      items.forEach((q, i) => {
        const key = `${w}-${i}`;
        const code = `${w}.${i + 1}`;
        const shuffled = q.choices ? shuffle(q.choices) : null;

        const jump = document.createElement('button');
        jump.type = 'button';
        jump.className = 'qm-rb';
        jump.dataset.jump = key;
        jump.textContent = String(i + 1);
        jump.setAttribute('aria-label', `Câu ${code}`);
        rail.append(jump);

        const card = document.createElement('article');
        card.className = 'qm-card';
        card.dataset.key = key;
        card.tabIndex = -1;

        const controlsHtml = shuffled
          ? `<div class="qm-choices" role="group" aria-label="Phương án câu ${code}">
              ${shuffled.map((c, idx) => `<button type="button" class="qm-choice" data-choice="${idx}">
                <span class="qm-letter">${letters[idx]}</span>
                <span class="qm-choice-text">${wrapMath(c)}</span>
              </button>`).join('')}
            </div>`
          : `<div class="qm-fill-row">
              <input type="text" class="qm-input" maxlength="80" autocomplete="off" spellcheck="false"
                inputmode="${q.textAnswer ? 'text' : 'decimal'}"
                placeholder="${q.textAnswer ? 'Nhập đáp án' : 'Nhập số hoặc phân số'}">
              <button type="button" class="qm-primary" data-check>Kiểm tra</button>
              <span class="qm-tip">${q.textAnswer ? 'Nhập ngắn gọn theo đúng yêu cầu đề.' : 'Hỗ trợ số nguyên, thập phân hoặc phân số.'}</span>
            </div>`;

        card.innerHTML = `
          <div class="qm-card-head">
            <span class="qm-code">${code}</span>
            <span class="qm-card-ex">${q.exercise ? 'Bài ' + q.exercise : ''}</span>
            <span class="qm-tag">${shuffled ? 'Trắc nghiệm' : 'Điền đáp án'}</span>
            <button type="button" class="qm-retry" data-retry title="Làm lại câu ${code}" aria-label="Làm lại câu ${code}" hidden>↺</button>
          </div>
          <p class="qm-prompt">${wrapMath(q.question)}</p>
          ${controlsHtml}
          <div class="qm-error" role="alert"></div>
          <div class="qm-result-row" hidden>
            <span class="qm-status" role="status"></span>
            <button type="button" class="qm-explain" data-explain aria-expanded="false">Giải thích</button>
          </div>
          <div class="qm-solution" hidden></div>`;

        listEl.append(card);

        const entry = {
          key, week: w, index: i, code, q, shuffled, card, jump,
          promptEl: card.querySelector('.qm-prompt'),
          choicesEl: card.querySelector('.qm-choices'),
          choiceBtns: [...card.querySelectorAll('[data-choice]')],
          input: card.querySelector('.qm-input'),
          checkBtn: card.querySelector('[data-check]'),
          tipEl: card.querySelector('.qm-tip'),
          errEl: card.querySelector('.qm-error'),
          resultRow: card.querySelector('.qm-result-row'),
          statusEl: card.querySelector('.qm-status'),
          explainBtn: card.querySelector('[data-explain]'),
          retryBtn: card.querySelector('[data-retry]'),
          solEl: card.querySelector('.qm-solution'),
          mjBase: false, mjSol: false,
        };
        entries.set(key, entry);
        allKeys.push(key);

        entry.choiceBtns.forEach((btn, idx) => {
          btn.onclick = () => gradeChoice(entry, idx);
        });
        if (entry.checkBtn && entry.input) {
          entry.checkBtn.onclick = () => gradeFill(entry);
          entry.input.addEventListener('input', () => {
            entry.input.classList.remove('qm-invalid');
            entry.errEl.textContent = '';
          });
          entry.input.addEventListener('keydown', e => {
            if (e.key === 'Enter' && !e.isComposing) {
              e.preventDefault();
              gradeFill(entry);
            }
          });
        }

        entry.retryBtn.onclick = () => resetQuestion(entry);
        entry.explainBtn.onclick = () => setSolutionVisible(entry, entry.solEl.hidden);
        jump.onclick = () => {
          if (mode === 'popup') {
            popupKey = key;
            setMenu(false);
            applyFilters(true);
            return;
          }
          setCurrent(key);
          activeWeek = String(w);
          if (activeKind && activeKind !== (q.choices ? 'choice' : 'fill')) {
            activeKind = '';
            kindSelect.value = '';
          }
          if (onlyUnsolved && saved[key]?.submitted && saved[key]?.right) {
            onlyUnsolved = false;
          }
          applyFilters(false);
          setMenu(false);
          card.focus({ preventScroll: true });
          card.scrollIntoView({ block: 'start' });
        };

        syncCard(entry, false);
      });
    }

    dialog.querySelectorAll('[data-close]').forEach(btn => { btn.onclick = () => dialog.close(); });
    menuBtn.onclick = () => setMenu(!rail.classList.contains('open'));
    popMenuBtn.onclick = () => setMenu(!rail.classList.contains('open'));
    page.addEventListener('click', () => {
      if (rail.classList.contains('open')) setMenu(false);
    });

    tabs.onclick = e => {
      const btn = e.target.closest('[data-week]');
      if (!btn) return;
      activeWeek = btn.dataset.week;
      applyFilters(true);
    };
    kindSelect.onchange = () => {
      activeKind = kindSelect.value;
      applyFilters(true);
    };
    unsolvedBtn.onclick = () => {
      onlyUnsolved = !onlyUnsolved;
      applyFilters(true);
    };
    dialog.querySelector('.qm-clear').onclick = () => {
      if (!confirm('Xoá toàn bộ kết quả đã lưu của Quiz Toán rời rạc?')) return;
      saved = {};
      currentKey = null;
      popupKey = null;
      save();
      for (const entry of entries.values()) syncCard(entry, false);
      applyFilters(true);
    };
    dialog.addEventListener('close', () => {
      setMenu(false);
      postVbar('show');
    });

    applyFilters(true);
  }

  function openQuiz(targetMode = 'popup') {
    mode = targetMode;
    if (!built) build();
    if (!dialog.open) dialog.showModal();
    applyFilters(true);
    postVbar('hide');
    const closeSel = mode === 'popup' ? '.qm-pop-close' : '.qm-close';
    dialog.querySelector(closeSel)?.focus();
  }

  window.TrrQuizUI = {
    openList: () => openQuiz('list'),
    openPopup: () => openQuiz('popup'),
    close: () => { if (dialog.open) dialog.close(); },
  };

  openButton.onclick = () => {
    if (dialog.open) dialog.close();
    else openQuiz('popup');
  };

  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    const typing = !!e.target.closest?.('input,textarea,select,[contenteditable]');
    if (!typing && e.key?.toLowerCase() === 'm') {
      e.preventDefault();
      if (e.repeat) return;
      if (dialog.open) dialog.close();
      else openQuiz('popup');
      return;
    }
    if (!dialog.open || mode !== 'popup' || typing) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const idx = Math.max(0, allKeys.indexOf(popupKey));
      popupKey = allKeys[(idx + (e.key === 'ArrowRight' ? 1 : -1) + allKeys.length) % allKeys.length];
      applyFilters(true);
    } else if (/^[1-4]$/.test(e.key) && !e.repeat) {
      const entry = entries.get(popupKey);
      if (entry?.q.choices && !saved[popupKey]?.submitted) {
        e.preventDefault();
        gradeChoice(entry, Number(e.key) - 1);
      }
    }
  });
})();
