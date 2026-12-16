(() => {
  const bank = window.XSTK_FINAL;
  const byId = id => document.getElementById(id);
  const dialog = byId('final-quiz');
  const body = byId('final-body');
  const week = byId('final-week');
  const kind = byId('final-kind');
  week.add(new Option('Code · Tuần 1–3', 'code'));
  for (const w of new Set(bank.map(q => q.week))) {
    week.add(new Option('Tuần ' + w, w));
  }

  function shuffle(items) {
    const list = items.slice();
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function parseAnswer(raw) {
    const match = raw.trim().replaceAll(',', '.').replace('−', '-')
      .match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:\s*\/\s*(\d+(?:\.\d*)?|\.\d+))?\s*(%)?$/);
    if (!match) return NaN;
    return Number(match[1]) / Number(match[2] ?? 1) / (match[3] ? 100 : 1);
  }

  // Keep each selection intact when switching filters or returning to the lesson.
  const sessions = new Map();
  let session;
  const key = () => week.value + '/' + kind.value;
  function start(items) {
    session = { deck: shuffle(items), index: 0, wrong: [] };
    sessions.set(key(), session);
    render();
  }
  function selectDeck() {
    session = sessions.get(key());
    if (session) return render();
    const inScope = q => week.value === 'code' ? q.code : !week.value || q.week === Number(week.value);
    start(bank.filter(q => inScope(q) &&
      (!kind.value || kind.value === (q.choices ? 'choice' : 'number'))));
  }

  function render() {
    dialog.scrollTop = 0;
    const { deck, index, wrong } = session;
    const q = deck[index];
    if (!q) {
      body.innerHTML = `<h3>Đúng ${deck.length - wrong.length}/${deck.length} câu</h3>
        <div class="fq-actions">
        ${wrong.length ? '<button id="fq-retry">Làm lại câu sai</button>' : ''}
        <button class="fq-main" id="fq-reset">Làm lại bộ đã chọn</button></div>`;
      byId('fq-retry')?.addEventListener('click', () => start(wrong));
      byId('fq-reset').onclick = () => { sessions.delete(key()); selectDeck(); };
      return;
    }
    session.options ??= q.choices && shuffle(q.choices);
    const fields = q.choices ? session.options.map((option, i) =>
      `<label><input type="radio" name="pick" value="${i}" required>
        <span>${'ABCD'[i]}.</span> ${option}</label>`).join('') :
      `<input name="answer" type="text" aria-label="Đáp án" placeholder="Nhập đáp án" autocomplete="off" required>
       <small>Nhập số, phân số hoặc %. Nếu cần làm tròn, giữ 4 chữ số sau dấu phẩy.</small>`;
    body.innerHTML = `
      <div class="fq-meta">Tuần ${q.week} · Bài ${q.exercise} <span>Câu ${index + 1}/${deck.length}</span></div>
      <progress max="${deck.length}" value="${index}" aria-label="Số câu đã làm"></progress>
      <form><fieldset><legend>${q.question}</legend>${fields}</fieldset>
        <details><summary>Gợi ý</summary>${q.hint}</details>
        <button class="fq-main">Kiểm tra</button>
      </form><div id="fq-result"></div>`;
    const form = body.querySelector('form');
    const input = form.elements.answer;
    if (input) {
      input.value = session.draft ?? '';
      input.oninput = () => { input.setCustomValidity(''); session.draft = input.value; };
    } else {
      if (session.draft != null) form.elements.pick.value = session.draft;
      form.onchange = () => { session.draft = form.elements.pick.value; };
    }
    form.onsubmit = e => {
      e.preventDefault();
      if (session.graded) return;
      const answer = input ? parseAnswer(input.value) : session.options[form.elements.pick.value];
      if (input && !Number.isFinite(answer)) {
        input.setCustomValidity('Hãy nhập một số, phần trăm hoặc phân số có mẫu khác 0.');
        input.reportValidity();
        return;
      }
      const correct = input ? Math.abs(answer - q.answer) <= 0.00005 + 1e-12 : answer === q.answer;
      if (!correct) wrong.push(q);
      session.graded = true;
      session.correct = correct;
      showResult();
      byId('fq-result').focus({ preventScroll: true });
      byId('fq-result').scrollIntoView({ block: 'nearest' });
    };
    function showResult() {
      form.querySelector('fieldset').disabled = true;
      form.querySelector('button').hidden = true;
      body.querySelector('progress').value = index + 1;
      const result = byId('fq-result');
      const answer = q.choices ? 'ABCD'[session.options.indexOf(q.answer)] + '. ' + q.answer :
        q.answer.toLocaleString('vi-VN', { maximumFractionDigits: 4, useGrouping: false });
      result.tabIndex = -1;
      result.innerHTML = `<strong class="${session.correct ? 'fq-ok' : 'fq-miss'}">${session.correct ? 'Chính xác' : 'Chưa đúng'}</strong>
        <div>Đáp án <b>${answer}</b></div>
        <h3>Bản chất</h3>${q.principle}
        <h3>Giải</h3><ol>${q.steps.map(step => '<li>' + step + '</li>').join('')}</ol>
        <button class="fq-main">${index + 1 === deck.length ? 'Xem kết quả' : 'Câu tiếp theo'} →</button>`;
      result.querySelector('button').onclick = () => {
        session.index++;
        session.graded = false;
        session.draft = session.options = null;
        render();
        body.querySelector('input, button')?.focus({ preventScroll: true });
      };
    }
    if (session.graded) showResult();
  }

  function toggle() {
    if (dialog.open) return dialog.close();
    if (byId('quiz-overlay')?.open) window.closeQuiz();
    if (!byId('video-modal-overlay').hidden) closeVideo();
    if (!session) selectDeck();
    dialog.showModal();
  }
  week.onchange = kind.onchange = selectDeck;
  byId('tb-final').onclick = toggle;
  byId('pick-final').onclick = toggle;
  byId('final-close').onclick = () => dialog.close();
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing ||
        event.target.isContentEditable || (!dialog.open && event.target.matches?.('textarea,select,input'))) return;
    if (event.key.toLowerCase() === 'm') {
      event.preventDefault();
      if (!event.repeat) toggle();
    }
  });
})();
