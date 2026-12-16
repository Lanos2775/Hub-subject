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
  let topic = 'all';
  const inGroup = q => (topic === 'all' || (topic === 'code' ? q.code : q.week === +topic)) &&
    (!kind.value || kind.value === (q.choices ? 'choice' : 'number'));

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

  function applyFilters() {
    for (const tab of tabs.children) tab.setAttribute('aria-pressed', tab.dataset.topic === topic);
    let count = 0;
    for (const [id, q] of questions) {
      q.card.hidden = !inGroup(q) || (filter.ariaPressed === 'true' && answers[id]?.correct);
      if (!q.card.hidden) count++;
    }
    byId('fq-empty').hidden = !!count;
    updateScore();
    page.scrollTop = 0;
  }

  function renderQuestion(id, reveal = false) {
    const { card, jump, question, choices, answer, exercise, hint, principle, steps } = questions.get(id);
    const result = answers[id];
    const status = !result ? '' : result.correct ? 'ok' : 'bad';
    jump.className = status;
    jump.title = 'Câu ' + id + (result ? result.correct ? ' · Đúng' : ' · Sai' : '');
    const options = choices;
    const fields = options ? options.map((option, i) => {
      const mark = !result ? '' : option === answer ? 'ok' : option === result.value ? 'bad' : '';
      return `<button type="button" class="${mark}" ${result ? 'disabled' : ''}>${'ABCD'[i]}. ${option}</button>`;
    }).join('') : `<input aria-label="Đáp số câu ${id}" placeholder="Nhập đáp số" autocomplete="off" inputmode="decimal" ${result ? 'disabled' : ''}>
      ${result ? '' : '<button type="button" class="fq-primary">Kiểm tra</button><small>Số, phân số hoặc %. Làm tròn đến 4 chữ số thập phân nếu cần.</small>'}`;
    const display = choices ? answer : answer.toLocaleString('vi-VN', {maximumFractionDigits:4, useGrouping:false});
    card.innerHTML = `
      <div class="fq-caption"><b>${id}</b> Bài ${exercise}
        <button type="button" class="fq-reset" title="Làm lại câu ${id}" aria-label="Làm lại câu ${id}">↻</button></div>
      <div class="fq-stem">${question}</div>
      <div class="${choices ? 'fq-options' : 'fq-number'}" data-controls>${fields}</div>
      <div class="fq-error" role="alert"></div>
      <details><summary>Gợi ý</summary>${hint}</details>
      ${result ? `<div class="fq-feedback" role="status"><b class="${status}">${result.correct ? '✓ Đúng' : '✗ Chưa đúng'}</b> · Đáp án <b>${display}</b></div>
      <details ${reveal ? "open" : ""} class="fq-ex"><summary>Giải thích</summary>
        <b>Bản chất</b><div>${principle}</div>
        <b>Giải</b><ol>${steps.map(s => '<li>' + s + '</li>').join('')}</ol>
      </details>` : ''}`;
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
  }
  function build() {
    tabs.innerHTML = '<button data-topic="all">Tất cả</button><button data-topic="code">Code · Tuần 1–3</button>';
    for (const week of weeks) {
      const title = XSTK_LESSONS.find(l => l.id === String(week)).title.replace(/^Tuần \d+: /, '');
      tabs.insertAdjacentHTML('beforeend', `<button data-topic="${week}">${week}. ${title}</button>`);
      rail.insertAdjacentHTML('beforeend', `<small>Tuần ${week}</small>`);
      bank.filter(q => q.week === week).forEach((q, index) => {
        const id = week + '.' + (index + 1);
        const card = document.createElement('article');
        card.tabIndex = -1;
        body.append(card);
        const jump = document.createElement('button');
        jump.textContent = index + 1;
        jump.setAttribute('aria-label', 'Câu ' + id);
        rail.append(jump);
        questions.set(id, {...q, choices: q.choices && shuffle(q.choices), card, jump});
        renderQuestion(id);
        jump.onclick = () => {
          if (card.hidden) {
            topic = 'all';
            kind.value = '';
            filter.ariaPressed = 'false';
            applyFilters();
          }
          setMenu(false);
          card.focus({preventScroll:true});
          card.scrollIntoView({block:'start'});
        };
      });
    }
    applyFilters();
  }

  tabs.onclick = event => {
    if (!event.target.dataset.topic) return;
    topic = event.target.dataset.topic;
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
    save();
    for (const id of questions.keys()) renderQuestion(id);
    applyFilters();
  };
  byId('fq-menu').onclick = () => setMenu(!rail.classList.contains('open'));
  page.addEventListener('click', () => setMenu(false));
  function toggle() {
    if (dialog.open) return dialog.close();
    if (byId('quiz-overlay')?.open) window.closeQuiz();
    if (!byId('video-modal-overlay').hidden) closeVideo();
    if (!questions.size) build();
    dialog.showModal();
    postVbar('hide');
  }
  dialog.addEventListener('close', () => {
    setMenu(false);
    postVbar('show');
  });
  byId('tb-final').onclick = toggle;
  byId('pick-final').onclick = toggle;
  byId('final-close').onclick = () => dialog.close();
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing ||
        event.target.closest?.('input,textarea,select,[contenteditable]')) return;
    if (event.key.toLowerCase() === 'm') {
      event.preventDefault();
      if (!event.repeat) toggle();
    }
  });
})();
