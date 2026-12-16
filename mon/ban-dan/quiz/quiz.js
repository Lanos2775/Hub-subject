(() => {
  const dialog = document.querySelector('#qm');
  const openButton = document.querySelector('#tb-quiz');
  const storageKey = 'ban-dan.quiz-m.v1';
  const weeks = window.QuizM;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
  let week, index, previousLesson;
  const get = selector => dialog.querySelector(selector);
  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch {}
  };

  function number(text) {
    const s = text.trim().replace(/−/g, '-').replace(',', '.')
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

  function typeset(node) {
    if (window.MathJax?.typesetPromise) {
      MathJax.startup.promise = MathJax.startup.promise.then(() => MathJax.typesetPromise([node]));
    }
  }

  function progress() {
    let done = 0, right = 0;
    weeks[week].items.forEach((_, i) => {
      const state = saved[week + '-' + i];
      const button = get('[data-index="' + i + '"]');
      const result = state?.submitted ? (state.right ? 'Đúng' : 'Sai') : '';
      button.dataset.result = result;
      button.title = 'Bài ' + (i + 1) + ' · ' + (result || 'Chưa nộp');
      if (result) done++;
      if (state?.right) right++;
    });
    get('.qm-score').textContent = right + ' đúng · ' + done + '/' + weeks[week].items.length + ' đã nộp';
  }

  function render() {
    const { name, items } = weeks[week];
    const task = items[index];
    const key = week + '-' + index;
    const state = saved[key] ||= { values: [] };
    const letters = 'ABCD';
    if (window.MathJax?.startup?.document) MathJax.typesetClear([dialog]);
    dialog.innerHTML = `
      <div class="qm-bar">
        <b>Quiz M</b>
        <a href="quiz/formulas.html" target="_blank" rel="noopener">Công thức A4 ↗</a>
        <button type="button" data-close aria-label="Đóng Quiz M">✕</button>
      </div>
      <div class="qm-body">
        <div class="qm-weeks" aria-label="Chọn tuần">
          ${Object.keys(weeks).map(id => `<button data-week="${id}" aria-pressed="${+id === week}">Tuần ${id}</button>`).join('')}
        </div>
        <div class="qm-heading"><span>${name}</span><small class="qm-score"></small></div>
        <div class="qm-items" aria-label="Chọn bài">
          ${items.map((_, i) => `<button data-index="${i}" aria-pressed="${i === index}">${i+1}</button>`).join('')}
        </div>
        <h2>Bài ${index+1} · ${task.title}</h2>
        <p>${wrapMath(task.prompt)}</p>
        <details class="qm-reference"><summary>Công thức</summary>
          ${task.formulas.map(id => {
            const f = QuizMFormulas[id];
            return `<div><b>${f.title.slice(f.title.indexOf('·')+1)}</b><p>${f.formula.split(' • ').join('<br>')}</p>
              <a target="_blank" rel="noopener" href="quiz/formulas.html#${id}">${id === 'sat' ? 'Cơ sở mô hình' : 'Xem chứng minh'} ↗</a></div>`;
          }).join('')}
        </details>
        <small class="qm-units">300 K · q = 1,6 × 10⁻¹⁹ C · Vₜ = 0,0259 V · ε₀ = 8,85 × 10⁻¹⁴ F/cm<br>
          Si / GaAs · εᵣ = 11,7 / 13,1 · nᵢ = 1,5 × 10¹⁰ / 1,8 × 10⁶ cm⁻³ · Si có N<sub>c</sub> = 2,8 × 10¹⁹ cm⁻³ và χ = 4,01 V.<br>
          Nồng độ tính theo cm⁻³, độ linh động theo cm²/(V·s).</small>
        <form>
          <b>${task.choices ? 'Chọn một đáp án' : 'Điền đáp án'}</b>
          ${task.choices ? task.choices.map((choice, i) => `<label class="qm-option">
            <input type="radio" name="answer" required value="${i}"><b>${letters[i]}</b><span>${choice}</span></label>`).join('') :
            `<small class="qm-tip">Nhập số theo đơn vị bên dưới, ví dụ 1,25 hoặc 2.5e-6. Sai số cho phép 1%.</small>
            <div class="qm-fields">${task.fields.map(f => `<label>${f.label.replace(/_([A-Za-z0-9,]+)/g, '<sub>$1</sub>')}<input required type="text" maxlength="60" autocomplete="off" spellcheck="false"><small></small></label>`).join('')}</div>`}
          <div class="qm-actions"><button class="qm-submit">Kiểm tra</button>
          <span role="status"></span></div>
        </form>
        <div class="qm-solution" hidden></div>
        <div class="qm-actions">
          <button data-prev ${week === 9 && !index ? 'disabled' : ''}>← Bài trước</button>
          <button data-next ${week === 15 && index === items.length-1 ? 'disabled' : ''}>Bài sau →</button>
        </div>
        <small class="qm-source">ENP2209 · Bài tập trọng tâm buổi ${week} · Bài ${index+1}</small>
      </div>`;

    const form = get('form');
    const inputs = [...form.querySelectorAll('input')];
    const submit = get('.qm-submit');
    const solution = get('.qm-solution');
    inputs.forEach((input, i) => {
      if (task.choices) input.checked = state.values[0] === input.value;
      else input.value = state.values[i] || '';
    });
    const readValues = () => task.choices ? [form.elements.answer.value] : inputs.map(input => input.value);
    form.oninput = e => {
      e.target.setCustomValidity('');
      state.values = readValues();
      save();
    };

    function grade() {
      let count = 0;
      inputs.forEach((input, i) => {
        const expected = task.fields?.[i].value;
        const correct = task.choices ? i === task.answer :
          Math.abs(number(input.value) - expected) <= Math.abs(expected) * 0.01;
        input.disabled = true;
        if (correct || input.checked || task.fields) input.parentElement.classList.add(correct ? 'qm-good' : 'qm-bad');
        if (task.fields) {
          input.nextElementSibling.textContent = (correct ? '✓ ' : '✗ Đáp án · ') + String(expected).replace('.', ',');
        }
        if (correct && (task.fields || input.checked)) count++;
      });
      state.submitted = true;
      state.right = count === (task.fields?.length || 1);
      submit.textContent = 'Làm lại';
      get('[role=status]').textContent = (state.right ? 'Chính xác' : 'Chưa đúng') +
        (task.fields ? ' · ' + count + '/' + inputs.length + ' ô đúng' : ' · Đáp án ' + letters[task.answer]);
      solution.innerHTML = `<h3>Bản chất</h3><p>${task.idea}</p>
        <h3>Giải</h3><ol>${task.steps.map(step => '<li>' + wrapMath(step) + '</li>').join('')}</ol>
        ${key === '15-1' ? '<img src="quiz/profile.svg" alt="Phân bố hạt thiểu số qua ba vùng emitter, base và collector">' : ''}`;
      solution.hidden = false;
    }

    form.onsubmit = event => {
      event.preventDefault();
      if (state.submitted) {
        delete saved[key];
        save();
        render();
        get('input').focus();
        return;
      }
      if (task.fields) {
        const invalid = inputs.find(input => !Number.isFinite(number(input.value)));
        if (invalid) {
          invalid.setCustomValidity('Nhập một số, ví dụ 0,0259 hoặc 1.5e10.');
          invalid.reportValidity();
          return;
        }
      }
      state.values = readValues();
      grade();
      save();
      progress();
      typeset(solution);
      get('.qm-actions').scrollIntoView({ block: 'start' });
    };
    if (state.submitted) grade();
    progress();
    typeset(dialog);
    dialog.scrollTop = 0;
    get('[data-close]').onclick = () => dialog.close();
    dialog.querySelectorAll('[data-week]').forEach(b => b.onclick = () => {
      week = +b.dataset.week;
      index = 0;
      render();
    });
    dialog.querySelectorAll('[data-index]').forEach(b => b.onclick = () => {
      index = +b.dataset.index;
      render();
    });
    get('[data-prev]').onclick = () => {
      if (--index < 0) index = weeks[--week].items.length - 1;
      render();
    };
    get('[data-next]').onclick = () => {
      if (++index === items.length) { week++; index = 0; }
      render();
    };
  }

  openButton.onclick = () => {
    if (dialog.open) return;
    // The site numbers lessons 7–13, the course worksheets use weeks 9–15.
    const current = 2 + Number(document.querySelector('#tb-badge').textContent.match(/\d+/)?.[0]);
    if (!week || (weeks[current] && current !== previousLesson)) {
      week = weeks[current] ? current : 9;
      index = 0;
    }
    previousLesson = current;
    dialog.showModal();
    render();
    get('[data-close]').focus();
  };
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.isComposing) return;
    if (e.key?.toLowerCase() !== 'm' || e.target.closest('input,textarea,select,[contenteditable]')) return;
    e.preventDefault();
    if (dialog.open) dialog.close();
    else openButton.click();
  });
})();
