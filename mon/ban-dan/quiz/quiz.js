(() => {
  const dialog = document.querySelector('#qm');
  const openButton = document.querySelector('#tb-quiz');
  const weeks = window.QuizM;
  if (!dialog || !openButton || !weeks) return;

  const storageKey = 'ban-dan.quiz-m.v1';
  const letters = 'ABCD';
  const weekIds = Object.keys(weeks).map(Number);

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

  function parseNumber(text) {
    const s = String(text ?? '').trim().replace(/−/g, '-').replace(',', '.')
      .replace(/\s*[×x*]\s*10\s*\^\s*/i, 'e');
    return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s) ? Number(s) : NaN;
  }

  // Let long substitutions wrap between equalities without splitting TeX groups.
  function wrapMath(text) {
    return text.replace(/\$([^$]+)\$/g, (whole, expr) => {
      if (expr.length < 22 || /[{}][^{}]*=[^{}]*}/.test(expr)) return whole;
      return '$' + expr.split('=').join('$ <wbr>$={}') + '$';
    });
  }

  function formatLabel(label) {
    return label.replace(/_([A-Za-z0-9,]+)/g, '<sub>$1</sub>');
  }

  function formatExpected(value) {
    return String(value).replace('.', ',');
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

  let built = false;
  let mode = 'list'; // 'list' (Bài 0) | 'popup' (phím M giống THHT)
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
    const kindMatch = !activeKind || activeKind === (entry.task.choices ? 'choice' : 'number');
    return weekMatch && kindMatch;
  }

  function updateScore() {
    let total = 0, done = 0, right = 0;
    for (const [key, entry] of entries) {
      if (!inGroup(entry)) continue;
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
    const st = saved[key];
    const btn = entry.jump;
    btn.classList.toggle('qm-ok', !!(st?.submitted && st.right));
    btn.classList.toggle('qm-bad', !!(st?.submitted && !st.right));
    btn.classList.toggle('qm-cur', key === currentKey);
    const status = st?.submitted ? (st.right ? 'Đúng' : 'Sai') : 'Chưa nộp';
    btn.title = `Bài ${entry.code} · ${entry.task.title} · ${status}`;
  }

  function setCurrent(key) {
    const prev = currentKey;
    currentKey = key;
    if (prev && prev !== key && entries.has(prev)) syncRailButton(prev);
    if (key && entries.has(key)) syncRailButton(key);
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
      if (entry.refEl.open && !entry.mjRef) {
        entry.mjRef = true;
        todo.push(entry.refEl);
      }
      if (entry.symEl?.open && !entry.mjSym) {
        entry.mjSym = true;
        todo.push(entry.symEl);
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
    tabs.value = activeWeek;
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

  function populateSolution(entry) {
    if (entry.solEl.innerHTML) return;
    const { key, task } = entry;
    const refBtn = task.lesson
      ? `<button type="button" class="qm-lesson-link" data-jump-lesson>Xem bài học: ${task.lesson.label}</button>`
      : '';
    const diagramHtml = task.diagram
      ? `<a class="qm-eb-link" href="diagrams/${task.diagram}" target="_blank" rel="noopener" title="Bấm để mở hình phóng to ở tab mới"><img class="qm-eb-img" src="diagrams/${task.diagram}" alt="Giản đồ năng lượng 2D · ${task.title}" loading="lazy"><span>Bấm vào hình để mở kích thước lớn (đối chiếu nét vẽ &amp; nhãn thi)</span></a>`
      : '';
    entry.solEl.innerHTML = `
      <h3>Bản chất</h3>
      <p>${wrapMath(task.idea)}</p>
      ${refBtn}
      <h3>Giải</h3>
      <ol>${task.steps.map(step => '<li>' + wrapMath(step) + '</li>').join('')}</ol>
      ${diagramHtml}
      ${key === '15-1' ? '<img src="quiz/profile.svg" alt="Phân bố hạt thiểu số qua ba vùng emitter, base và collector">' : ''}`;
    const btn = entry.solEl.querySelector('[data-jump-lesson]');
    if (btn) btn.onclick = () => jumpToLesson(task.lesson);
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
    const { key, task, card } = entry;
    const st = saved[key];
    const submitted = !!st?.submitted;

    entry.retryBtn.hidden = !submitted;
    entry.errEl.textContent = '';

    if (task.choices) {
      const picked = st?.values?.[0];
      entry.choiceBtns.forEach((btn, i) => {
        btn.disabled = submitted;
        const isAnswer = i === task.answer;
        const isPicked = picked === String(i);
        btn.classList.toggle('qm-good', submitted && isAnswer);
        btn.classList.toggle('qm-bad', submitted && isPicked && !isAnswer);
      });
    } else {
      let correctCount = 0;
      entry.inputs.forEach((input, i) => {
        const valStr = st?.values?.[i] ?? '';
        input.value = valStr;
        input.disabled = submitted;
        input.classList.remove('qm-invalid');
        const wrap = input.closest('.qm-field');
        const note = wrap.querySelector('.qm-fnote');
        if (submitted) {
          const expected = task.fields[i].value;
          const tol = Math.max(Math.abs(expected) * 0.01, 1e-12);
          const ok = Math.abs(parseNumber(valStr) - expected) <= tol;
          wrap.classList.toggle('qm-good', ok);
          wrap.classList.toggle('qm-bad', !ok);
          note.textContent = (ok ? 'Đúng · ' : 'Đáp án · ') + formatExpected(expected);
          if (ok) correctCount++;
        } else {
          wrap.classList.remove('qm-good', 'qm-bad');
          note.textContent = '';
        }
      });
      entry.checkRow.hidden = submitted;
      entry.correctCount = correctCount;
    }

    entry.resultRow.hidden = !submitted;
    if (submitted) {
      entry.statusEl.className = 'qm-status ' + (st.right ? 'qm-ok' : 'qm-bad');
      entry.statusEl.textContent = (st.right ? 'Chính xác' : 'Chưa đúng') +
        (task.fields ? ` · ${entry.correctCount}/${task.fields.length} ô đúng` : ` · Đáp án ${letters[task.answer]}`);
      setSolutionVisible(entry, revealSolution);
    } else {
      entry.statusEl.textContent = '';
      setSolutionVisible(entry, false);
    }

    card.dataset.submitted = submitted ? 'true' : 'false';
    syncRailButton(key);
  }

  function gradeChoice(entry, choiceIndex) {
    if (saved[entry.key]?.submitted) return;
    setCurrent(entry.key);
    saved[entry.key] = {
      values: [String(choiceIndex)],
      submitted: true,
      right: choiceIndex === entry.task.answer,
    };
    save();
    syncCard(entry, true);
    updateScore();
  }

  function gradeNumeric(entry) {
    if (saved[entry.key]?.submitted) return;
    const values = entry.inputs.map(input => input.value);
    let firstInvalid = null;
    entry.inputs.forEach((input, i) => {
      const valid = Number.isFinite(parseNumber(values[i]));
      input.classList.toggle('qm-invalid', !valid);
      if (!valid && !firstInvalid) firstInvalid = { input, label: entry.task.fields[i].label };
    });
    if (firstInvalid) {
      entry.errEl.textContent = `Nhập số hợp lệ cho "${firstInvalid.label}" (vd: 0,0259 hoặc 1.5e10).`;
      firstInvalid.input.focus();
      return;
    }
    let rightCount = 0;
    entry.task.fields.forEach((f, i) => {
      const tol = Math.max(Math.abs(f.value) * 0.01, 1e-12);
      if (Math.abs(parseNumber(values[i]) - f.value) <= tol) rightCount++;
    });
    setCurrent(entry.key);
    saved[entry.key] = {
      values,
      submitted: true,
      right: rightCount === entry.task.fields.length,
    };
    save();
    syncCard(entry, true);
    updateScore();
  }

  function resetQuestion(entry, focusInput = true) {
    delete saved[entry.key];
    save();
    syncCard(entry, false);
    updateScore();
    if (focusInput) {
      const target = entry.inputs?.[0] || entry.choiceBtns?.[0];
      target?.focus({ preventScroll: true });
    }
  }

  function build() {
    built = true;
    dialog.innerHTML = `
      <button type="button" class="qm-pop-menu" aria-controls="qm-rail" aria-expanded="false" aria-label="Danh sách bài">☰</button>
      <button type="button" class="qm-pop-close" data-close title="Đóng Quiz M (M hoặc Esc)" aria-label="Đóng Quiz M">✕</button>
      <header class="qm-head">
        <button type="button" class="qm-menu" aria-controls="qm-rail" aria-expanded="false" aria-label="Danh sách bài">☰</button>
        <span class="tb-badge">Bài 0</span>
        <h2 class="qm-title">Bán dẫn · Tuần 9–16 (Bonus giản đồ)</h2>
        <a class="qm-a4" href="quiz/formulas.html" target="_blank" rel="noopener">Công thức A4</a>
        <button type="button" class="qm-close" data-close title="Đóng Quiz M (M hoặc Esc)" aria-label="Đóng Quiz M">✕</button>
      </header>
      <div class="qm-layout">
        <nav id="qm-rail" class="qm-rail" aria-label="Đi tới bài tập"></nav>
        <div class="qm-page">
          <div class="qm-tools">
            <select class="qm-tabs" aria-label="Lọc theo tuần"></select>
            <select class="qm-kind" aria-label="Dạng bài">
              <option value="">Cả hai dạng</option>
              <option value="choice">Trắc nghiệm</option>
              <option value="number">Điền số</option>
            </select>
            <output class="qm-score" aria-live="polite"></output>
            <button type="button" class="qm-unsolved" aria-pressed="false" title="Chỉ hiện bài chưa làm hoặc làm sai">Chưa đúng</button>
            <button type="button" class="qm-clear" title="Xoá toàn bộ kết quả đã lưu">Xoá</button>
          </div>
          <details class="qm-consts">
            <summary>Hằng số &amp; quy ước đơn vị (300 K)</summary>
            <div>
              300 K · q = 1,6 × 10⁻¹⁹ C · V<sub>T</sub> = 0,0259 V · ε₀ = 8,85 × 10⁻¹⁴ F/cm<br>
              Si / GaAs · ε<sub>r</sub> = 11,7 / 13,1 · n<sub>i</sub> = 1,5 × 10¹⁰ / 1,8 × 10⁶ cm⁻³ · Si có N<sub>c</sub> = 2,8 × 10¹⁹ cm⁻³ và χ = 4,01 V.<br>
              Nồng độ tính theo cm⁻³, độ linh động theo cm²/(V·s). Sai số chấm số cho phép 1%.
            </div>
          </details>
          <div class="qm-list"></div>
          <p class="qm-empty" hidden>Không có bài nào khớp bộ lọc hiện tại.</p>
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

    tabs.innerHTML = `<option value="all">Tất cả tuần</option>` +
      weekIds.map(w => `<option value="${w}">${w}. ${weeks[w].name}</option>`).join('');

    for (const w of weekIds) {
      const grpCls = w === 16 ? 'qm-rgrp qm-rgrp-bonus' : 'qm-rgrp';
      const grpTxt = `Tuần ${w}`;
      rail.insertAdjacentHTML('beforeend', `<div class="${grpCls}">${grpTxt}</div>`);
      weeks[w].items.forEach((task, i) => {
        const key = `${w}-${i}`;
        const code = `${w}.${i + 1}`;

        const jump = document.createElement('button');
        jump.type = 'button';
        jump.className = 'qm-rb';
        jump.dataset.jump = key;
        jump.textContent = String(i + 1);
        jump.setAttribute('aria-label', `Bài ${code}`);
        rail.append(jump);

        const card = document.createElement('article');
        card.className = 'qm-card';
        card.dataset.key = key;
        card.tabIndex = -1;

        const formulaHtml = task.formulas.map(fid => {
          const f = window.QuizMFormulas[fid];
          const label = f.title.slice(f.title.indexOf('·') + 1).trim();
          return `<div class="qm-ref-item">
            <b>${label}</b>
            <p>${f.formula.split(' • ').join('<br>')}</p>
            <a target="_blank" rel="noopener" href="quiz/formulas.html#${fid}">${fid === 'sat' ? 'Cơ sở mô hình' : 'Xem chứng minh'}</a>
          </div>`;
        }).join('');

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
          ? `<details class="qm-symbols">
              <summary>Chú thích ký hiệu</summary>
              ${renderSymGroup(symData.askTitle || 'Đại lượng cần tính', symData.ask, true)}
              ${renderSymGroup('Ký hiệu trong đề &amp; công thức', symData.ctx, false)}
            </details>`
          : '';

        const controlsHtml = task.choices
          ? `<div class="qm-choices" role="group" aria-label="Phương án bài ${code}">
              ${task.choices.map((c, idx) => `<button type="button" class="qm-choice" data-choice="${idx}">
                <span class="qm-letter">${letters[idx]}</span>
                <span class="qm-choice-text">${wrapMath(c)}</span>
              </button>`).join('')}
            </div>`
          : `<div class="qm-fields">
              ${task.fields.map((f, idx) => `<label class="qm-field">
                <span class="qm-flabel">${formatLabel(f.label)}</span>
                <input type="text" data-field="${idx}" maxlength="60" autocomplete="off" spellcheck="false" inputmode="decimal" placeholder="Nhập số">
                <small class="qm-fnote"></small>
              </label>`).join('')}
            </div>
            <div class="qm-check-row">
              <button type="button" class="qm-primary" data-check>Kiểm tra</button>
              <span class="qm-tip">Nhập số như 1,25 hoặc 2.5e-6 · Sai số 1%</span>
            </div>`;

        card.innerHTML = `
          <div class="qm-question">
            <div class="qm-card-head">
              <span class="qm-code">${code}</span>
              <span class="qm-card-title">${task.title}</span>
              <span class="qm-tag">${task.choices ? 'Trắc nghiệm' : `Điền số · ${task.fields.length} ô`}</span>
              <button type="button" class="qm-retry" data-retry title="Làm lại bài ${code}" aria-label="Làm lại bài ${code}" hidden>Làm lại</button>
            </div>
            <p class="qm-prompt">${wrapMath(task.prompt)}</p>
            ${controlsHtml}
            <div class="qm-error" role="alert"></div>
          </div>
          <div class="qm-helpers">
            <details class="qm-reference">
              <summary>Công thức</summary>
              ${formulaHtml}
            </details>
            ${symbolsHtml}
          </div>
          <div class="qm-result-row" hidden>
            <span class="qm-status" role="status"></span>
            <button type="button" class="qm-explain" data-explain aria-expanded="false">Giải thích</button>
          </div>
          <div class="qm-solution" hidden></div>`;

        listEl.append(card);
        window.QuizLabs.attach(card, task);

        const entry = {
          key, week: w, index: i, code, task, card, jump,
          promptEl: card.querySelector('.qm-prompt'),
          choicesEl: card.querySelector('.qm-choices'),
          choiceBtns: [...card.querySelectorAll('[data-choice]')],
          inputs: [...card.querySelectorAll('input[data-field]')],
          checkRow: card.querySelector('.qm-check-row'),
          checkBtn: card.querySelector('[data-check]'),
          errEl: card.querySelector('.qm-error'),
          refEl: card.querySelector('.qm-reference'),
          symEl: card.querySelector('.qm-symbols'),
          resultRow: card.querySelector('.qm-result-row'),
          statusEl: card.querySelector('.qm-status'),
          explainBtn: card.querySelector('[data-explain]'),
          retryBtn: card.querySelector('[data-retry]'),
          solEl: card.querySelector('.qm-solution'),
          mjBase: false, mjRef: false, mjSym: false, mjSol: false,
        };
        entries.set(key, entry);
        allKeys.push(key);

        entry.choiceBtns.forEach((btn, idx) => {
          btn.onclick = () => gradeChoice(entry, idx);
        });

        if (entry.checkBtn) {
          entry.checkBtn.onclick = () => gradeNumeric(entry);
        }

        entry.inputs.forEach(input => {
          input.addEventListener('input', () => {
            input.classList.remove('qm-invalid');
            entry.errEl.textContent = '';
            const st = saved[key] ||= { values: [] };
            st.values = entry.inputs.map(el => el.value);
            save();
          });
          input.addEventListener('keydown', e => {
            if (e.key === 'Enter' && !e.isComposing) {
              e.preventDefault();
              gradeNumeric(entry);
            }
          });
        });

        entry.retryBtn.onclick = () => resetQuestion(entry, true);

        entry.explainBtn.onclick = () => {
          setSolutionVisible(entry, entry.solEl.hidden);
        };

        entry.refEl.addEventListener('toggle', () => {
          if (entry.refEl.open && !entry.mjRef) {
            entry.mjRef = true;
            typeset(entry.refEl);
          }
        });

        entry.symEl?.addEventListener('toggle', () => {
          if (entry.symEl.open && !entry.mjSym) {
            entry.mjSym = true;
            typeset(entry.symEl);
          }
        });

        jump.onclick = () => {
          if (mode === 'popup') {
            popupKey = key;
            setMenu(false);
            applyFilters(true);
            return;
          }
          setCurrent(key);
          activeWeek = String(w);
          if (activeKind && activeKind !== (task.choices ? 'choice' : 'number')) {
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

    tabs.onchange = () => {
      activeWeek = tabs.value;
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
      if (!confirm('Xoá toàn bộ kết quả và bài đang nhập của Quiz M?')) return;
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
    applyFilters(true);
    if (!dialog.open) dialog.showModal();
    postVbar('hide');
    const closeSel = mode === 'popup' ? '.qm-pop-close' : '.qm-close';
    dialog.querySelector(closeSel)?.focus();
  }

  window.QuizMUI = {
    openList: () => openQuiz('list'),
    openPopup: () => openQuiz('popup'),
    openWeek: (w) => {
      mode = 'list';
      if (!built) build();
      activeWeek = String(w);
      activeKind = '';
      onlyUnsolved = false;
      tabs.value = activeWeek;
      kindSelect.value = '';
      applyFilters(true);
      if (!dialog.open) dialog.showModal();
      postVbar('hide');
      dialog.querySelector('.qm-close')?.focus();
    },
    close: () => { if (dialog.open) dialog.close(); },
  };

  openButton.onclick = () => {
    if (dialog.open) dialog.close();
    else openQuiz('popup');
  };

  document.addEventListener('keydown', e => {
    if (document.querySelector(".qm-lab-host[open]")) return;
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
      if (entry?.task.choices && !saved[popupKey]?.submitted) {
        e.preventDefault();
        gradeChoice(entry, Number(e.key) - 1);
      }
    }
  });
})();
