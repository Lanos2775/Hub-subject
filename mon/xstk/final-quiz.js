(() => {
  const bank = window.XSTK_FINAL;
  const byId = id => document.getElementById(id);
  function shuffle(items) {
    const list = items.slice();
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function parseAnswer(raw) {
    const match = raw.trim().replaceAll(',', '.').replaceAll('−', '-')
      .match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:\s*\/\s*(\d+(?:\.\d*)?|\.\d+))?\s*(%)?$/);
    if (!match) return NaN;
    return Number(match[1]) / Number(match[2] ?? 1) / (match[3] ? 100 : 1);
  }

  function postVbar(state) {
    if (window.parent !== window) {
      try { window.parent.postMessage({ hubVbar: state }, '*'); } catch {}
    }
  }

  function jumpToLesson(lesson) {
    if (!lesson?.id) return;
    if (dialog.open) dialog.close();
    byId('lesson-picker')?.remove();
    if (typeof window.loadLesson === 'function') window.loadLesson(String(lesson.id));
    if (typeof window.renderLS === 'function') window.renderLS(String(lesson.id));
    const scrollTarget = () => {
      const root = byId('app-content');
      if (!root) return;
      const needle = (lesson.heading || '').replace(/\s+/g, ' ').trim().toLowerCase();
      const heads = [...root.querySelectorAll('h2, h3')];
      const match = lesson.section
        ? heads.find(el => el.tagName === 'H2' && el.textContent.trim().startsWith(lesson.section + '.'))
        : needle && heads.find(el => el.textContent.replace(/\s+/g, ' ').trim().toLowerCase().includes(needle));
      const target = match ? (match.tagName === 'H2' ? (match.closest('.card, section') || match) : match) : root;
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      const flashEl = match || target;
      flashEl.classList.remove('fq-jump-flash');
      void flashEl.offsetWidth;
      flashEl.classList.add('fq-jump-flash');
      setTimeout(() => flashEl.classList.remove('fq-jump-flash'), 2400);
    };
    requestAnimationFrame(() => requestAnimationFrame(() => {
      scrollTarget();
      const root = byId('app-content');
      if (window.MathJax?.typesetPromise && root) {
        MathJax.typesetPromise([root]).then(() => requestAnimationFrame(scrollTarget)).catch(() => {});
      }
    }));
  }

  const dialog = byId('final-quiz');
  const body = byId('final-body');
  const page = byId('fq-page');
  const rail = byId('fq-rail');
  const tabs = byId('fq-tabs');
  const kind = byId('final-kind');
  const filter = byId('fq-filter');
  const storageKey = 'xstk-final-v1';
  let answers = {};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) answers = saved;
  } catch {}
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(answers)); } catch {}
  }

  const weeks = [...new Set(bank.map(q => q.week))];
  const questions = new Map();
  let mode = 'list'; // 'list' (Bài 0) | 'popup' (phím M giống THHT)
  let topic = 'all';
  let selectedWeek = null;
  let currentId = null;
  let popupId = null;
  const topics = {
    all: q => !q.extra,
    focus: q => q.week >= 9 && q.week <= 11,
    priority: q => q.priority,
    code: q => q.code && !q.extra,
    extra: q => q.extra
  };
  const inTopic = q => topics[topic] ? topics[topic](q) : !q.extra && q.week === +topic;
  const matchesKind = q => !kind.value || kind.value === (q.choices ? 'choice' : 'number');
  const inGroup = q => inTopic(q) && matchesKind(q) && (!selectedWeek || q.week === selectedWeek);
  const mainIds = [];
  function syncRailVisibility() {
    const visibleWeeks = new Set();
    for (const q of questions.values()) {
      // Keep other weeks accessible in the rail while reading one week.
      const inRail = topics[topic] ? inTopic(q) : !q.extra;
      q.jump.hidden = mode === 'popup' ? !!q.extra : !inRail || !matchesKind(q);
      if (!q.jump.hidden) visibleWeeks.add(q.week);
    }
    for (const label of rail.querySelectorAll('small')) {
      label.hidden = !visibleWeeks.has(Number(label.dataset.week));
    }
  }

  function syncRailButton(id) {
    const q = questions.get(id);
    if (!q) return;
    const result = answers[id];
    const status = !result ? '' : result.correct ? 'ok' : 'bad';
    q.jump.className = status + (id === currentId ? (status ? ' cur' : 'cur') : '');
    q.jump.title = 'Câu ' + id + (q.priority ? ' · Trọng tâm dự kiến' : '') + (result ? result.correct ? ' · Đúng' : ' · Sai' : '');
  }

  function setCurrent(id) {
    const prev = currentId;
    currentId = id;
    if (prev && prev !== id) syncRailButton(prev);
    if (id) syncRailButton(id);
  }

  function updateScore() {
    let total = 0, done = 0, right = 0;
    for (const [id, q] of questions) {
      if (!inGroup(q)) continue;
      total++;
      if (answers[id]) done++;
      if (answers[id]?.correct) right++;
    }
    byId('fq-score').textContent = right + ' đúng · ' + done + '/' + total;
  }

  function applyFilters(resetScroll = true) {
    dialog.dataset.mode = mode;
    syncRailVisibility();
    if (mode === 'popup') {
      if (!popupId || !questions.has(popupId)) {
        popupId = mainIds.find(id => !answers[id]) || mainIds[0];
      }
      const activeQ = questions.get(popupId);
      const targetWeek = activeQ.week;
      for (const q of questions.values()) {
        q.card.hidden = q.extra || q.week !== targetWeek;
      }
      byId('fq-empty').hidden = true;
      setCurrent(popupId);
      activeQ.jump.scrollIntoView({ block: 'nearest' });
      updateScore();
      if (resetScroll) {
        if (popupId.endsWith('.1')) page.scrollTop = 0;
        else activeQ.card.scrollIntoView({ block: 'start' });
      }
      return;
    }
    tabs.querySelector('[value="selected-week"]')?.remove();
    if (selectedWeek && topics[topic]) {
      const label = tabs.querySelector('[value="' + topic + '"]').textContent;
      tabs.add(new Option(label + ' · Tuần ' + selectedWeek, 'selected-week', false, true));
    } else {
      tabs.value = topic;
    }
    let count = 0;
    for (const [id, q] of questions) {
      q.card.hidden = !inGroup(q) || (filter.ariaPressed === 'true' && answers[id]?.correct);
      if (!q.card.hidden) count++;
    }
    byId('fq-empty').hidden = !!count;
    updateScore();
    if (resetScroll) page.scrollTop = 0;
  }

  // Keep the original card and any unsubmitted input in the DOM.
  const trail = [];
  const back = byId('fq-back');
  function updateBack() {
    back.hidden = !trail.length;
    back.textContent = trail.length ? '← Quay lại câu ' + trail.at(-1).id : '';
  }
  function practice(id, target, button) {
    const q = questions.get(target);
    trail.push({ id, button, topic, selectedWeek, kind: kind.value, filter: filter.ariaPressed,
      popupId, scroll: page.scrollTop, railScroll: rail.scrollTop });
    updateBack();
    if (mode === 'popup') popupId = target;
    else {
      topic = String(q.week);
      kind.value = '';
      filter.ariaPressed = 'false';
    }
    q.jump.click();
    setCurrent(target);
    q.jump.scrollIntoView({ block: 'nearest' });
    q.card.focus({ preventScroll: true });
  }
  function restore(previous) {
    topic = previous.topic;
    selectedWeek = previous.selectedWeek;
    kind.value = previous.kind;
    filter.ariaPressed = previous.filter;
    popupId = mode === 'popup' ? previous.id : previous.popupId;
    updateBack();
    applyFilters(false);
    setCurrent(previous.id);
    page.scrollTop = previous.scroll;
    rail.scrollTop = previous.railScroll;
    previous.button.focus({ preventScroll: true });
  }
  back.onclick = () => restore(trail.pop());

  // Typeset accents as math so the bar/hat stays attached to its letter.
  const accents = { 'x̄':'\\bar x', 'X̄':'\\bar X', 'ȳ':'\\bar y', 'd̄':'\\bar d',
    'p̂':'\\hat p', 'θ̂':'\\hat \\theta', 'ŷ':'\\hat y' };
  function writeMathText(node, text) {
    node.replaceChildren();
    for (const part of text.split(/(x̄|X̄|ȳ|d̄|p̂|θ̂|ŷ)/u)) {
      if (!Object.hasOwn(accents, part)) node.append(part);
      else {
        const inline = document.createElement('span');
        temml.render(accents[part], inline);
        node.append(inline);
      }
    }
  }

  function renderQuestion(id, reveal = false) {
    const { card, choices, answer, exercise, hint, principle, lesson, steps, question, priority, formula, legend, machine, input: entry, result: reading } = questions.get(id);
    const result = answers[id];
    const status = !result ? '' : result.correct ? 'ok' : 'bad';
    syncRailButton(id);
    const options = choices;
    const fields = options ? options.map((option, i) => {
      const mark = !result ? '' : option === answer ? 'ok' : option === result.value ? 'bad' : '';
      return `<button type="button" class="${mark}" ${result ? 'disabled' : ''}>${'ABCD'[i]}. ${option}</button>`;
    }).join('') : `<input aria-label="Đáp số câu ${id}" placeholder="Nhập đáp số" autocomplete="off" inputmode="decimal" ${result ? 'disabled' : ''}>
      ${result ? '' : '<button type="button" class="fq-primary">Kiểm tra</button><small>Số, phân số hoặc %. Làm tròn đến 4 chữ số thập phân nếu cần.</small>'}`;
    const display = choices ? answer : answer.toLocaleString('vi-VN', {maximumFractionDigits:4, useGrouping:false});
    const refBtn = lesson
      ? `<button type="button" class="fq-lesson-link" data-jump-lesson>📖 Xem bài học: ${lesson.label} →</button>`
      : '';
    const notes = window.XSTK_SYMBOLS?.get(id);
    const notesOpen = card.querySelector('.fq-notes')?.open;
    const keepOpen = card.querySelector('.fq-formula')?.open;
    const label = typeof exercise === 'number' || /^\d/.test(exercise) ? 'Bài ' + exercise : exercise;
    card.innerHTML = `
      <div class="fq-caption"><b>${id}</b> ${label}
        ${priority ? '<span class="fq-tag" title="Dự đoán theo trọng tâm bài học">Trọng tâm</span>' : ''}
        <button type="button" class="fq-reset" title="Làm lại câu ${id}" aria-label="Làm lại câu ${id}">↻</button></div>
      <div class="fq-stem">${question}</div>
      <div class="${choices ? 'fq-options' : 'fq-number'}" data-controls>${fields}</div>
      <div class="fq-error" role="alert"></div>
      ${formula ? `<details class="fq-formula" ${keepOpen ? 'open' : ''}>
        <summary>Công thức <span>· Casio fx-580VN X</span></summary>
        <div class="fq-rule"></div>
        <p class="fq-notation"><strong>Chú thích</strong> <span></span></p>
        <div class="fq-casio">
          <h4><strong>Casio</strong> <span></span></h4>
          <ol><li></li><li></li></ol>
        </div>
      </details>` : ''}
      ${notes?.length ? `<details class="fq-notes" ${notesOpen ? 'open' : ''}>
        <summary>Ghi chú ký hiệu</summary>
      </details>` : ''}
      <details><summary>Gợi ý</summary>${hint}</details>
      ${result ? `<div class="fq-feedback" role="status"><b class="${status}">${result.correct ? '✓ Đúng' : '✗ Chưa đúng'}</b> · Đáp án <b>${display}</b></div>
      <details ${reveal ? "open" : ""} class="fq-ex"><summary>Giải thích</summary>
        <b>Bản chất</b><div>${principle}</div>${refBtn}
        <b>Giải</b><ol>${steps.map(s => '<li>' + s + '</li>').join('')}</ol>
      </details>` : ''}`;
    if (formula) {
      const panel = card.querySelector('.fq-formula');
      const rule = panel.querySelector('.fq-rule');
      const typeset = () => {
        if (!panel.open || rule.childElementCount) return;
        for (const tex of formula.split(';')) {
          const line = document.createElement('div');
          temml.render(tex, line, { displayMode: true, throwOnError: false });
          rule.append(line);
        }
      };
      panel.addEventListener('toggle', typeset);
      typeset();
      writeMathText(panel.querySelector('.fq-notation span'), legend);
      panel.querySelector('.fq-casio h4 span').textContent = machine;
      const [first, second] = panel.querySelectorAll('li');
      if (/^[0-9(−√Ae]/.test(entry) && !entry.endsWith('.')) {
        first.append('Nhập ');
        const keys = document.createElement('code');
        keys.textContent = entry;
        first.append(keys, ' rồi bấm =.');
      } else {
        writeMathText(first, entry);
      }
      writeMathText(second, reading);
    }
    const notePanel = card.querySelector('.fq-notes');
    if (notePanel) {
      const showNotes = () => {
        if (!notePanel.open || notePanel.childElementCount > 1) return;
        const intro = document.createElement('section');
        intro.className = 'fq-purpose';
        const heading = document.createElement('strong');
        heading.textContent = 'Dùng trong câu này';
        const purpose = document.createElement('p');
        writeMathText(purpose, id === '9.1'
          ? 'Tìm cỡ mẫu để biên sai số không vượt 25 điểm. Chọn mốc chuẩn, tính ngưỡng của n rồi làm tròn lên.'
          : principle);
        intro.append(heading, purpose);
        if (legend && legend !== principle && id !== '9.1') {
          const context = document.createElement('p');
          writeMathText(context, legend);
          intro.append(context);
        }
        notePanel.append(intro);
        for (const note of notes) {
          const item = document.createElement('div');
          if (note.tex) {
            const symbol = document.createElement('span');
            temml.render(note.tex, symbol, { throwOnError: false });
            item.append(symbol);
          }
          const title = document.createElement('strong');
          title.textContent = note.name;
          const explanation = document.createElement('p');
          writeMathText(explanation, note.text);
          item.append(title, explanation);
          const target = note.lesson || lesson;
          if (target) {
            const link = document.createElement('button');
            link.type = 'button';
            link.className = 'fq-lesson-link';
            writeMathText(link, target.label + ' →');
            link.onclick = () => jumpToLesson(target);
            item.append(link);
          }
          if (note.practice) {
            const exercise = document.createElement('button');
            exercise.type = 'button';
            exercise.className = 'fq-practice';
            exercise.textContent = 'Luyện câu ' + note.practice + ' →';
            exercise.title = questions.get(note.practice).question;
            exercise.onclick = () => practice(id, note.practice, exercise);
            item.append(exercise);
          }
          notePanel.append(item);
        }
      };
      notePanel.addEventListener('toggle', showNotes);
      showNotes();
    }
    const jumpLessonBtn = card.querySelector('[data-jump-lesson]');
    if (jumpLessonBtn && lesson) jumpLessonBtn.onclick = () => jumpToLesson(lesson);
    const controls = card.querySelector('[data-controls]');
    const input = controls.querySelector('input');
    const errEl = card.querySelector('.fq-error');
    if (input && result) input.value = result.value;
    card.querySelector('.fq-reset').onclick = () => {
      delete answers[id];
      save();
      renderQuestion(id);
      updateScore();
      card.querySelector('[data-controls] input, [data-controls] button')?.focus({preventScroll:true});
    };
    if (result) return;
    function grade(value, correct) {
      answers[id] = {value, correct};
      save();
      renderQuestion(id, true);
      updateScore();
      card.querySelector('.fq-ex summary')?.focus({preventScroll:true});
    }
    if (options) {
      controls.querySelectorAll('button').forEach((button, i) => {
        button.onclick = () => grade(options[i], options[i] === answer);
      });
    } else {
      const submitNumeric = () => {
        const value = parseAnswer(input.value);
        if (!Number.isFinite(value)) {
          input.classList.add('fq-invalid');
          errEl.textContent = 'Nhập số, phần trăm hoặc phân số có mẫu khác 0.';
          input.focus();
          return;
        }
        grade(input.value, Math.abs(value - answer) <= 0.00005 + 1e-12);
      };
      input.oninput = () => {
        input.classList.remove('fq-invalid');
        errEl.textContent = '';
      };
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.isComposing) {
          event.preventDefault();
          submitNumeric();
        }
      });
      controls.querySelector('.fq-primary').onclick = submitNumeric;
    }
  }

  function setMenu(open) {
    rail.classList.toggle('open', open);
    byId('fq-menu').setAttribute('aria-expanded', open);
    byId('fq-pop-menu')?.setAttribute('aria-expanded', open);
  }
  function build() {
    tabs.innerHTML = `<option value="all">Ôn cuối kỳ</option>
      <option value="focus">Tuần 9–11 · Ưu tiên</option>
      <option value="priority">Trọng tâm dự kiến</option>
      <option value="code">Code · Plotnine</option>
      <option value="extra">Ôn thêm · Pandas</option>`;
    rail.insertAdjacentHTML('afterbegin', '<div class="fq-legend" title="Dự đoán theo bài học, ưu tiên tuần 9–11">* Trọng tâm</div>');
    for (const week of weeks) {
      const title = XSTK_LESSONS.find(l => l.id === String(week)).title.replace(/^Tuần \d+: /, '');
      tabs.insertAdjacentHTML('beforeend', `<option value="${week}">${week}. ${title}</option>`);
      rail.insertAdjacentHTML('beforeend', `<small data-week="${week}">Tuần ${week}</small>`);
      bank.filter(q => q.week === week).forEach((q, index) => {
        const id = week + '.' + (index + 1);
        const card = document.createElement('article');
        card.tabIndex = -1;
        body.append(card);
        const jump = document.createElement('button');
        jump.type = 'button';
        jump.textContent = index + 1;
        jump.setAttribute('aria-label', 'Câu ' + id + (q.priority ? ' · Trọng tâm' : ''));
        if (q.priority) {
          jump.dataset.priority = 'true';
          card.classList.add('fq-priority');
        }
        rail.append(jump);
        questions.set(id, {...q, choices: q.choices && shuffle(q.choices), card, jump});
        if (!q.extra) mainIds.push(id);
        renderQuestion(id);
        jump.onclick = () => {
          if (mode === 'popup') {
            popupId = id;
            setMenu(false);
            applyFilters(true);
            return;
          }
          setCurrent(id);
          selectedWeek = week;
          if (!q.extra && (topic === 'all' || !topics[topic])) topic = String(week);
          if (filter.ariaPressed === 'true' && answers[id]?.correct) {
            filter.ariaPressed = 'false';
          }
          applyFilters(false);
          setMenu(false);
          card.focus({preventScroll:true});
          jump.scrollIntoView({block:'nearest'});
          card.scrollIntoView({block:'start'});
        };
      });
    }
  }

  tabs.onchange = () => {
    selectedWeek = null;
    topic = tabs.value;
    rail.scrollTop = 0;
    applyFilters();
  };
  kind.onchange = applyFilters;
  filter.onclick = () => {
    filter.ariaPressed = String(filter.ariaPressed !== 'true');
    applyFilters();
  };
  byId('fq-clear').onclick = () => {
    if (!confirm('Xóa kết quả và câu đang nhập của toàn bộ quiz cuối kỳ?')) return;
    answers = {};
    currentId = null;
    popupId = null;
    save();
    for (const id of questions.keys()) renderQuestion(id);
    applyFilters();
  };
  byId('fq-menu').onclick = () => setMenu(!rail.classList.contains('open'));
  byId('fq-pop-menu').onclick = () => setMenu(!rail.classList.contains('open'));
  page.addEventListener('click', () => setMenu(false));
  function openMode(targetMode) {
    mode = targetMode;
    if (byId('quiz-overlay')?.open) window.closeQuiz();
    if (!byId('video-modal-overlay').hidden) closeVideo();
    if (!questions.size) build();
    if (targetMode === 'popup') rail.scrollTop = 0;
    if (!dialog.open) dialog.showModal();
    applyFilters();
    postVbar('hide');
    byId(mode === 'popup' ? 'fq-pop-close' : 'final-close')?.focus();
  }
  function togglePopup() {
    if (dialog.open) return dialog.close();
    openMode('popup');
  }
  window.XstkFinalQuiz = {
    openList: () => openMode('list'),
    openPopup: () => openMode('popup'),
    close: () => { if (dialog.open) dialog.close(); },
  };
  dialog.addEventListener('close', () => {
    if (trail.length) {
      const [original] = trail.splice(0);
      restore(original);
    }
    setMenu(false);
    postVbar('show');
  });
  function openLinkedTopic() {
    const target = location.hash.match(/^#quiz-m-(focus|priority|code|extra|[1-79]|1[0-5])$/)?.[1];
    if (!target) return;
    selectedWeek = null;
    topic = target;
    kind.value = '';
    filter.ariaPressed = 'false';
    rail.scrollTop = 0;
    openMode('list');
  }
  window.addEventListener('hashchange', openLinkedTopic);
  openLinkedTopic();
  byId('tb-final').onclick = togglePopup;
  byId('pick-final').onclick = () => openMode('list');
  byId('final-close').onclick = () => dialog.close();
  byId('fq-pop-close').onclick = () => dialog.close();
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    const typing = !!event.target.closest?.('input,textarea,select,[contenteditable]');
    if (!typing && event.key.toLowerCase() === 'm') {
      event.preventDefault();
      if (!event.repeat) togglePopup();
      return;
    }
    if (!dialog.open || mode !== 'popup' || typing) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const idx = Math.max(0, mainIds.indexOf(popupId));
      popupId = mainIds[(idx + (event.key === 'ArrowRight' ? 1 : -1) + mainIds.length) % mainIds.length];
      applyFilters();
    } else if (/^[1-4]$/.test(event.key) && !event.repeat) {
      const q = questions.get(popupId);
      if (q?.choices && !answers[popupId]) {
        event.preventDefault();
        q.card.querySelectorAll('[data-controls] button')[Number(event.key) - 1]?.click();
      }
    }
  });
})();
