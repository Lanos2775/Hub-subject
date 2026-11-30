/* ==========================================================================
   TRÌNH QUIZZ & HYDRATE CÂU HỎI TRONG BÀI (TÁCH RIÊNG KHỎI FILE HTML CHÍNH)
   ========================================================================== */
(function quizModule() {
  const $q = id => document.getElementById(id);

  const ICON_UNTIMED = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/></svg>';
  const ICON_TIMED = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/><path d="M12 2v3"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg>';

  const questionCache = {};
  const sessions = {};
  let preferredMode = 'untimed';
  let rafId = 0;
  let lastTick = 0;
  let advanceTimer = 0;
  let renderGen = 0;
  let spaceHeld = false;
  let spaceHoldMs = 0;
  let lastSpaceTapAt = 0;
  let typeRafId = 0;
  let lastWheelNavAt = 0;

  function activeLessonId() {
    return String(window.currentLessonId || '1');
  }

  function ensureQuizOverlay() {
    if ($q('quiz-overlay')) return;
    const dlg = document.createElement('dialog');
    dlg.id = 'quiz-overlay';
    dlg.className = 'quiz-overlay';
    dlg.setAttribute('aria-label', 'Quizz ôn tập');
    dlg.innerHTML =
      '<div id="quiz-timer-track" class="qz-timer" hidden><div id="quiz-timer-fill" class="qz-timer-fill"></div></div>' +
      '<div id="quiz-counter" class="qz-counter"></div>' +
      '<div id="quiz-controls" class="qz-top">' +
        '<button type="button" id="quiz-reset-btn" class="qz-ico" aria-label="Làm lại từ đầu" title="Làm lại từ đầu">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>' +
        '</button>' +
        '<button type="button" id="quiz-mode-btn" class="qz-ico" aria-label="Đổi chế độ có / không thời gian" title="Đổi chế độ"></button>' +
        '<button type="button" id="quiz-pause-btn" class="qz-ico" aria-label="Tạm dừng / Tiếp tục" title="Tạm dừng" hidden></button>' +
        '<button type="button" id="quiz-close-btn" class="qz-ico" aria-label="Đóng Quizz (Esc / Q)" title="Đóng Quizz (Esc / Q)">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
      '</div>' +
      '<div id="quiz-stage" class="qz-shell">' +
        '<div id="quiz-precount" class="qz-precount" hidden></div>' +
        '<div id="quiz-question" class="qz-question"></div>' +
        '<div id="quiz-options" class="qz-options"></div>' +
        '<div id="quiz-solution" class="qz-solution" hidden></div>' +
        '<div id="quiz-done" class="qz-done" hidden></div>' +
      '</div>' +
      '<div id="quiz-pause-layer" class="qz-pause-layer" hidden>' +
        '<div class="qz-pause-text">ĐANG TẠM DỪNG!</div>' +
      '</div>';
    document.body.appendChild(dlg);
  }

  function hydrateInlineMCQs(rootEl) {
    if (!rootEl || !window.XSTK_INLINE_QUIZZES) return;
    rootEl.querySelectorAll('.mcq-slot[data-mcq]').forEach(slot => {
      const ref = (slot.getAttribute('data-mcq') || '').split(':');
      const lid = ref[0], idx = Number(ref[1]);
      const bank = window.XSTK_INLINE_QUIZZES[lid];
      const item = bank && bank[idx];
      if (!item) return;

      const frag = document.createDocumentFragment();
      const p = document.createElement('p');
      p.innerHTML = item.inlineStem;
      frag.appendChild(p);

      const optsDiv = document.createElement('div');
      optsDiv.className = 'mcq-opts';
      (item.inlineOpts || []).forEach(opt => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mcq-opt';
        b.innerHTML = opt.html;
        b.onclick = () => {
          if (window.checkMCQ) window.checkMCQ(b, opt.isCorrect, opt.feedback);
        };
        optsDiv.appendChild(b);
      });
      frag.appendChild(optsDiv);

      const fb = document.createElement('div');
      fb.className = 'mcq-fb';
      fb.setAttribute('aria-live', 'polite');
      frag.appendChild(fb);

      slot.replaceWith(frag);
    });
  }

  const els = () => ({
    dialog: $q('quiz-overlay'),
    btn: $q('tb-quiz'),
    counter: $q('quiz-counter'),
    resetBtn: $q('quiz-reset-btn'),
    modeBtn: $q('quiz-mode-btn'),
    pauseBtn: $q('quiz-pause-btn'),
    closeBtn: $q('quiz-close-btn'),
    timerTrack: $q('quiz-timer-track'),
    timerFill: $q('quiz-timer-fill'),
    stage: $q('quiz-stage'),
    precount: $q('quiz-precount'),
    question: $q('quiz-question'),
    options: $q('quiz-options'),
    solution: $q('quiz-solution'),
    done: $q('quiz-done'),
    pauseLayer: $q('quiz-pause-layer')
  });

  function resetSpaceBoost() {
    spaceHeld = false;
    spaceHoldMs = 0;
    const { timerFill } = els();
    if (timerFill) timerFill.classList.remove('is-turbo');
  }

  function isCalcSolution(solText) {
    return /(=|\\approx|\\frac|\\binom|\\sqrt|\\sum|\\Phi|\\cdot|\\times|\d+\s*\/\s*\d+|\d+\s*[×+\-*]\s*\d+|\\iff|nhân\s+\d+|chia\s+\d+)/.test(solText)
      && !/\\varnothing/.test(solText)
      && !/H_0:\s*p\s*=\s*0\.50/.test(solText);
  }

  function extractQuestions(lessonId) {
    const lid = String(lessonId);
    if (questionCache[lid]) return questionCache[lid];
    const list = [];
    const inlineArr = (window.XSTK_INLINE_QUIZZES && window.XSTK_INLINE_QUIZZES[lid]) || [];
    const extraArr = (window.XSTK_EXTRA_QUIZZES && window.XSTK_EXTRA_QUIZZES[lid]) || [];
    inlineArr.concat(extraArr).forEach(item => {
      if (!item || !Array.isArray(item.o) || item.o.length !== 4) return;
      const stemHtml = String(item.q || '').trim();
      const options = item.o.map((optText, idx) => ({ html: String(optText), isCorrect: idx === item.a }));
      const solutionHtml = String(item.s || '').trim();
      const plainWords = stemHtml.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
      const durationMs = Math.min(28000, Math.max(15000, 12000 + plainWords * 220));
      const isCalculation = typeof item.calc === 'boolean' ? item.calc : (!!solutionHtml && isCalcSolution(solutionHtml));
      list.push({ stemHtml, options, durationMs, solutionHtml, isCalculation });
    });
    questionCache[lid] = list;
    return list;
  }

  function stopTimers() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (typeRafId) {
      cancelAnimationFrame(typeRafId);
      typeRafId = 0;
    }
    if (advanceTimer) {
      clearTimeout(advanceTimer);
      advanceTimer = 0;
    }
    lastTick = 0;
    resetSpaceBoost();
  }

  function cloneDeck(lessonId) {
    return extractQuestions(lessonId).map(q => ({
      stemHtml: q.stemHtml,
      options: q.options,
      durationMs: q.durationMs,
      solutionHtml: q.solutionHtml,
      isCalculation: q.isCalculation,
      missed: false,
      solved: false
    }));
  }

  function getSession(lessonId) {
    const lid = String(lessonId || activeLessonId());
    if (!sessions[lid]) {
      const questions = cloneDeck(lid);
      sessions[lid] = {
        lessonId: lid,
        mode: preferredMode,
        questions,
        total: questions.length,
        mastered: 0,
        firstTryCorrect: 0,
        index: 0,
        selectedOpt: -1,
        phase: preferredMode === 'timed' ? 'precount' : 'revealing',
        preRemainingMs: 3000,
        remainingMs: questions[0] ? questions[0].durationMs : 15000,
        paused: false
      };
    }
    return sessions[lid];
  }

  function syncTopControls(s) {
    const { counter, modeBtn, pauseBtn, timerTrack, pauseLayer } = els();
    const isTimed = s.mode === 'timed';
    if (counter) {
      counter.hidden = s.total <= 0;
      counter.textContent = `${s.mastered}/${s.total}`;
    }
    if (modeBtn) {
      modeBtn.innerHTML = isTimed ? ICON_TIMED : ICON_UNTIMED;
      modeBtn.classList.toggle('on', isTimed);
      modeBtn.setAttribute('title', isTimed ? 'Chế độ: Có thời gian đếm ngược (nhấn để đổi)' : 'Chế độ: Không thời gian (nhấn để đổi)');
    }
    if (pauseBtn) {
      pauseBtn.hidden = !isTimed || s.phase === 'done';
      pauseBtn.innerHTML = s.paused ? ICON_PLAY : ICON_PAUSE;
      pauseBtn.setAttribute('title', s.paused ? 'Tiếp tục' : 'Tạm dừng');
      pauseBtn.classList.toggle('on', s.paused);
    }
    if (timerTrack) {
      timerTrack.hidden = !isTimed || s.phase === 'done' || s.phase === 'precount';
    }
    if (pauseLayer) {
      pauseLayer.hidden = !(isTimed && s.paused && s.phase !== 'done');
    }
  }

  function setTimerBar(ratio) {
    const { timerFill } = els();
    if (!timerFill) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    timerFill.style.transform = `scaleX(${clamped})`;
    timerFill.classList.toggle('is-low', clamped <= 0.25);
  }

  function renderDoneScreen(s) {
    const { precount, question, options, solution, done, timerTrack, pauseLayer, stage } = els();
    renderGen++;
    stopTimers();
    s.phase = 'done';
    s.paused = false;
    if (stage) {
      stage.classList.remove('is-solution');
      stage.style.setProperty('--qz-scale', '1');
    }
    if (precount) precount.hidden = true;
    if (question) question.hidden = true;
    if (options) options.hidden = true;
    if (solution) solution.hidden = true;
    if (timerTrack) timerTrack.hidden = true;
    if (pauseLayer) pauseLayer.hidden = true;
    if (done) {
      done.hidden = false;
      done.innerHTML = `<div class="qz-score">${s.firstTryCorrect} / ${s.total}</div><button type="button" class="qz-replay">Làm lại</button>`;
      const replayBtn = done.querySelector('.qz-replay');
      if (replayBtn) replayBtn.onclick = () => restartSession(s);
    }
    syncTopControls(s);
  }

  function restartSession(s) {
    renderGen++;
    stopTimers();
    s.questions = cloneDeck(s.lessonId);
    s.total = s.questions.length;
    s.mastered = 0;
    s.firstTryCorrect = 0;
    s.index = 0;
    s.selectedOpt = -1;
    s.paused = false;
    s.typedChars = 0;
    s.preRemainingMs = 3000;
    s.remainingMs = s.questions[0] ? s.questions[0].durationMs : 15000;
    s.phase = s.mode === 'timed' ? 'precount' : 'revealing';
    runActiveSession();
  }

  function fitStageToViewport() {
    const { dialog, stage } = els();
    if (!dialog || !stage || !dialog.open || stage.classList.contains('is-solution')) return;
    stage.style.setProperty('--qz-scale', '1');
    const availH = Math.max(240, dialog.clientHeight - 88);
    const sh = stage.scrollHeight;
    if (sh > availH) {
      const nextScale = Math.max(0.72, Math.floor((availH / sh) * 96) / 100);
      stage.style.setProperty('--qz-scale', String(nextScale));
    }
  }

  function requeueMissedQuestion(s, q) {
    q.missed = true;
    const remCount = s.questions.length - (s.index + 1);
    if (remCount <= 0) {
      return false;
    }
    s.questions.splice(s.index, 1);
    const minPos = s.index + 1;
    const maxPos = s.questions.length;
    const insertAt = minPos + Math.floor(Math.random() * (maxPos - minPos + 1));
    s.questions.splice(insertAt, 0, q);
    return true;
  }

  function prepareTypewriter(container) {
    const chars = [];
    function walk(node) {
      if (node.nodeType === 1) {
        if (node.tagName === 'MJX-CONTAINER') {
          node.classList.add('qz-ch', 'qz-math');
          chars.push(node);
          return;
        }
        [...node.childNodes].forEach(walk);
        return;
      }
      if (node.nodeType !== 3 || !node.nodeValue) return;
      const tokens = node.nodeValue.split(/(\s+)/);
      if (!tokens.length) return;
      const frag = document.createDocumentFragment();
      tokens.forEach(tok => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) {
          frag.appendChild(document.createTextNode(tok));
          return;
        }
        const wordWrap = document.createElement('span');
        wordWrap.className = 'qz-w';
        for (const ch of tok) {
          const sp = document.createElement('span');
          sp.className = 'qz-ch';
          sp.textContent = ch;
          wordWrap.appendChild(sp);
          chars.push(sp);
        }
        frag.appendChild(wordWrap);
      });
      node.parentNode.replaceChild(frag, node);
    }
    [...container.childNodes].forEach(walk);
    return chars;
  }

  function runTypewriter(chars, s, gen) {
    if (!chars.length || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      chars.forEach(c => c.classList.add('is-shown'));
      s.typedChars = chars.length;
      return Promise.resolve(true);
    }
    const startCount = Math.max(0, Math.min(chars.length, s.typedChars || 0));
    for (let i = 0; i < startCount; i++) chars[i].classList.add('is-shown');
    if (startCount >= chars.length) return Promise.resolve(true);

    const perCharMs = Math.min(22, Math.max(9, 3000 / chars.length));
    return new Promise(resolve => {
      let shown = startCount;
      let startTs = 0;
      const step = now => {
        const { dialog } = els();
        if (!dialog || !dialog.open || gen !== renderGen || (s.mode === 'timed' && s.paused)) {
          typeRafId = 0;
          resolve(false);
          return;
        }
        if (!startTs) startTs = now;
        const target = Math.min(chars.length, startCount + Math.floor((now - startTs) / perCharMs) + 1);
        while (shown < target) {
          chars[shown].classList.add('is-shown');
          shown++;
        }
        s.typedChars = shown;
        if (shown >= chars.length) {
          typeRafId = 0;
          resolve(true);
          return;
        }
        typeRafId = requestAnimationFrame(step);
      };
      typeRafId = requestAnimationFrame(step);
    });
  }

  function waitAnimationsFinished(stageEl) {
    if (!stageEl || typeof stageEl.getAnimations !== 'function') return Promise.resolve();
    const anims = [];
    stageEl.querySelectorAll('.qz-question, .qz-opt').forEach(el => {
      if (typeof el.getAnimations === 'function') {
        el.getAnimations().forEach(a => anims.push(a.finished.catch(() => {})));
      }
    });
    if (!anims.length) return Promise.resolve();
    return Promise.all(anims);
  }

  function tickLoop(now) {
    const { dialog, timerFill } = els();
    const s = getSession(activeLessonId());
    if (!dialog || !dialog.open || s.paused || s.mode !== 'timed') {
      rafId = 0;
      resetSpaceBoost();
      return;
    }
    if (!lastTick) lastTick = now;
    const rawDt = Math.min(100, now - lastTick);
    lastTick = now;

    if (s.phase === 'precount') {
      const prevDigit = Math.ceil(s.preRemainingMs / 1000);
      s.preRemainingMs = Math.max(0, s.preRemainingMs - rawDt);
      const nextDigit = Math.ceil(s.preRemainingMs / 1000);
      if (s.preRemainingMs <= 0) {
        s.phase = 'revealing';
        showCurrentQuestion(s, true);
        return;
      }
      if (nextDigit !== prevDigit && nextDigit >= 1) {
        renderPrecountDigit(nextDigit);
      }
      rafId = requestAnimationFrame(tickLoop);
      return;
    }

    if (s.phase === 'active') {
      const q = s.questions[s.index];
      if (!q) return;
      let dt = rawDt;
      if (spaceHeld && s.selectedOpt >= 0) {
        spaceHoldMs += rawDt;
        const holdSec = spaceHoldMs / 1000;
        const mult = 1 + Math.min(24, 3.5 + holdSec * 14 + holdSec * holdSec * 18);
        dt = rawDt * mult;
        if (timerFill) timerFill.classList.add('is-turbo');
      } else if (timerFill) {
        timerFill.classList.remove('is-turbo');
      }
      s.remainingMs = Math.max(0, s.remainingMs - dt);
      setTimerBar(s.remainingMs / q.durationMs);
      if (s.remainingMs <= 0) {
        finalizeTimedQuestion(s);
        return;
      }
      rafId = requestAnimationFrame(tickLoop);
    }
  }

  function startRaf() {
    if (rafId) cancelAnimationFrame(rafId);
    lastTick = 0;
    rafId = requestAnimationFrame(tickLoop);
  }

  function renderPrecountDigit(digit) {
    const { precount, stage } = els();
    if (!precount) return;
    if (stage) stage.style.setProperty('--qz-scale', '1');
    precount.hidden = false;
    precount.innerHTML = `<span>${String(digit)}</span>`;
    precount.classList.remove('is-pop');
    void precount.offsetWidth;
    precount.classList.add('is-pop');
  }

  function showPrecount(s) {
    const { precount, question, options, solution, done, stage } = els();
    renderGen++;
    stopTimers();
    s.phase = 'precount';
    if (stage) {
      stage.classList.remove('is-solution');
      stage.style.setProperty('--qz-scale', '1');
    }
    if (question) question.hidden = true;
    if (options) options.hidden = true;
    if (solution) solution.hidden = true;
    if (done) done.hidden = true;
    if (precount) precount.hidden = false;
    syncTopControls(s);
    const digit = Math.max(1, Math.min(3, Math.ceil(s.preRemainingMs / 1000)));
    renderPrecountDigit(digit);
    if (!s.paused) startRaf();
  }

  async function showCurrentQuestion(s, resetTime) {
    const { dialog, stage, precount, question, options, solution, done } = els();
    const q = s.questions[s.index];
    if (!q) {
      renderDoneScreen(s);
      return;
    }

    const gen = ++renderGen;
    stopTimers();
    if (resetTime) {
      s.selectedOpt = -1;
      s.remainingMs = q.durationMs;
      s.typedChars = 0;
    }

    if (precount) precount.hidden = true;
    if (done) done.hidden = true;

    if (s.mode === 'untimed' && q.solved) {
      s.phase = 'active';
      if (stage) stage.style.setProperty('--qz-scale', '1');
      if (q.isCalculation && q.solutionHtml) {
        if (stage) stage.classList.add('is-solution');
        if (options) {
          options.hidden = true;
          options.classList.remove('is-waiting');
        }
        if (question) {
          question.hidden = false;
          question.classList.remove('is-enter');
          question.innerHTML = q.stemHtml;
        }
        if (solution) {
          solution.hidden = false;
          solution.classList.remove('is-enter');
          solution.innerHTML = q.solutionHtml;
          void solution.offsetWidth;
          solution.classList.add('is-enter');
          solution.scrollTop = 0;
        }
        syncTopControls(s);
        if (window.MathJax && MathJax.typesetPromise && stage) {
          await MathJax.typesetPromise([stage]).catch(() => {});
        }
        return;
      }

      if (stage) stage.classList.remove('is-solution');
      if (solution) solution.hidden = true;
      if (question) {
        question.hidden = false;
        question.classList.remove('is-enter');
        question.innerHTML = q.stemHtml;
      }
      if (options) {
        options.hidden = false;
        options.classList.remove('is-waiting');
        options.innerHTML = q.options.map((o, idx) =>
          `<button type="button" class="qz-opt${o.isCorrect ? ' is-ok' : ''}" data-idx="${idx}" disabled><span class="qz-num">${idx + 1}.</span><span class="qz-opt-txt">${o.html}</span></button>`
        ).join('');
      }
      syncTopControls(s);
      if (window.MathJax && MathJax.typesetPromise && stage) {
        await MathJax.typesetPromise([stage]).catch(() => {});
      }
      if (!dialog || !dialog.open || gen !== renderGen) return;
      fitStageToViewport();
      return;
    }

    if (stage) stage.classList.remove('is-solution');
    if (solution) solution.hidden = true;
    s.phase = 'revealing';

    if (question) {
      question.hidden = false;
      question.classList.remove('is-enter');
      question.innerHTML = q.stemHtml;
    }
    if (options) {
      options.hidden = false;
      options.classList.add('is-waiting');
      options.innerHTML = q.options.map((o, idx) =>
        `<button type="button" class="qz-opt${s.selectedOpt === idx ? ' is-picked' : ''}" data-idx="${idx}" style="--d:${idx * 70}ms"><span class="qz-num">${idx + 1}.</span><span class="qz-opt-txt">${o.html}</span></button>`
      ).join('');
      options.querySelectorAll('.qz-opt').forEach(btn => {
        btn.onclick = () => handleOptionSelect(Number(btn.dataset.idx));
      });
    }

    if (s.mode === 'timed') {
      setTimerBar(s.remainingMs / q.durationMs);
    }
    syncTopControls(s);

    if (window.MathJax && MathJax.typesetPromise && stage) {
      await MathJax.typesetPromise([stage]).catch(() => {});
    }
    if (!dialog || !dialog.open || gen !== renderGen) return;

    fitStageToViewport();

    if (question) {
      const chars = prepareTypewriter(question);
      const typedDone = await runTypewriter(chars, s, gen);
      if (!typedDone || !dialog || !dialog.open || gen !== renderGen) return;
    }

    if (options) {
      options.classList.remove('is-waiting');
      options.querySelectorAll('.qz-opt').forEach(b => {
        b.classList.remove('is-enter');
        void b.offsetWidth;
        b.classList.add('is-enter');
      });
    }

    await waitAnimationsFinished(options);
    if (!dialog || !dialog.open || gen !== renderGen) return;

    fitStageToViewport();
    s.phase = 'active';
    syncTopControls(s);
    if (s.mode === 'timed' && !s.paused) {
      startRaf();
    }
  }

  function advanceAfterResolve(s, isRight) {
    if (isRight) s.index += 1;
    s.selectedOpt = -1;
    s.typedChars = 0;
    s.pendingRight = null;
    if (s.index >= s.questions.length) {
      renderDoneScreen(s);
    } else {
      showCurrentQuestion(s, true);
    }
  }

  function finalizeTimedQuestion(s) {
    const { options } = els();
    const q = s.questions[s.index];
    if (!q || !options) return;
    stopTimers();
    s.phase = 'resolving';
    setTimerBar(0);

    const btns = [...options.querySelectorAll('.qz-opt')];
    btns.forEach(b => {
      b.disabled = true;
      b.classList.remove('is-picked');
    });

    const isRight = s.selectedOpt >= 0 && q.options[s.selectedOpt] && q.options[s.selectedOpt].isCorrect;
    if (isRight) {
      q.solved = true;
      s.mastered += 1;
      if (!q.missed) s.firstTryCorrect += 1;
      if (btns[s.selectedOpt]) btns[s.selectedOpt].classList.add('is-ok');
    } else {
      if (s.selectedOpt >= 0 && btns[s.selectedOpt]) {
        btns[s.selectedOpt].classList.add('is-no');
      }
      requeueMissedQuestion(s, q);
    }
    s.pendingRight = !!isRight;
    syncTopControls(s);

    advanceTimer = setTimeout(() => {
      advanceTimer = 0;
      const { dialog } = els();
      if (dialog && dialog.open && getSession(activeLessonId()) === s) {
        advanceAfterResolve(s, isRight);
      } else {
        if (isRight) s.index += 1;
        s.selectedOpt = -1;
        s.typedChars = 0;
        s.pendingRight = null;
        s.phase = s.index >= s.questions.length ? 'done' : 'revealing';
        if (s.questions[s.index]) s.remainingMs = s.questions[s.index].durationMs;
      }
    }, 680);
  }

  function handleOptionSelect(optIdx) {
    const s = getSession(activeLessonId());
    const { options } = els();
    const q = s.questions[s.index];
    if (!q || !options || q.solved || s.paused || s.phase !== 'active') return;

    const btns = [...options.querySelectorAll('.qz-opt')];
    if (!btns[optIdx]) return;

    if (s.mode === 'timed') {
      if (s.remainingMs <= 0) return;
      s.selectedOpt = optIdx;
      btns.forEach((b, i) => {
        b.classList.remove('is-picked');
        if (i === optIdx) {
          void b.offsetWidth;
          b.classList.add('is-picked');
        }
      });
      return;
    }

    s.phase = 'resolving';
    s.selectedOpt = optIdx;
    btns.forEach(b => { b.disabled = true; });
    const pickedOpt = q.options[optIdx];
    const isRight = !!(pickedOpt && pickedOpt.isCorrect);
    if (isRight) {
      q.solved = true;
      s.mastered += 1;
      if (!q.missed) s.firstTryCorrect += 1;
      btns[optIdx].classList.add('is-ok');
    } else {
      btns[optIdx].classList.add('is-no');
      requeueMissedQuestion(s, q);
    }
    s.pendingRight = isRight;
    syncTopControls(s);

    advanceTimer = setTimeout(() => {
      advanceTimer = 0;
      const { dialog } = els();
      if (dialog && dialog.open && getSession(activeLessonId()) === s) {
        advanceAfterResolve(s, isRight);
      } else {
        if (isRight) s.index += 1;
        s.selectedOpt = -1;
        s.typedChars = 0;
        s.pendingRight = null;
        s.phase = s.index >= s.questions.length ? 'done' : 'revealing';
      }
    }, 650);
  }

  function runActiveSession() {
    const s = getSession(activeLessonId());
    if (!s.questions.length) {
      renderDoneScreen(s);
      return;
    }
    if (s.phase === 'done') {
      renderDoneScreen(s);
      return;
    }
    if (s.mode === 'timed' && s.phase === 'precount') {
      showPrecount(s);
      return;
    }
    const isFresh = s.mode === 'timed' && s.remainingMs <= 0;
    showCurrentQuestion(s, isFresh);
  }

  function openQuiz() {
    ensureQuizOverlay();
    const { dialog, btn } = els();
    if (!dialog) return;
    if (window.closeVideo) window.closeVideo();
    const nav = $q('mn'), mb = $q('mb');
    if (nav && !nav.hidden) {
      nav.hidden = true;
      if (mb) mb.setAttribute('aria-expanded', 'false');
    }
    if (!dialog.open) {
      dialog.showModal();
    }
    if (btn) {
      btn.classList.add('on');
      btn.setAttribute('aria-pressed', 'true');
    }
    runActiveSession();
  }

  function closeQuiz() {
    const { dialog, btn } = els();
    const s = sessions[activeLessonId()];
    renderGen++;
    stopTimers();
    if (s && s.phase === 'resolving' && s.pendingRight !== null) {
      if (s.pendingRight) s.index += 1;
      s.selectedOpt = -1;
      s.typedChars = 0;
      s.pendingRight = null;
      s.phase = s.index >= s.questions.length ? 'done' : 'revealing';
      if (s.questions[s.index]) s.remainingMs = s.questions[s.index].durationMs;
    }
    if (s && s.mode === 'timed' && (s.phase === 'active' || s.phase === 'precount' || s.phase === 'revealing')) {
      s.paused = true;
    }
    if (dialog && dialog.open) {
      dialog.close();
    }
    if (btn) {
      btn.classList.remove('on');
      btn.setAttribute('aria-pressed', 'false');
    }
  }

  function toggleQuiz() {
    ensureQuizOverlay();
    const { dialog } = els();
    if (dialog && dialog.open) closeQuiz();
    else openQuiz();
  }

  function toggleQuizPause() {
    const s = getSession(activeLessonId());
    if (s.mode !== 'timed' || s.phase === 'done') return;
    if (s.paused) {
      s.paused = false;
      syncTopControls(s);
      if (s.phase === 'precount' || s.phase === 'active') {
        startRaf();
      } else if (s.phase === 'revealing') {
        showCurrentQuestion(s, false);
      }
    } else {
      s.paused = true;
      renderGen++;
      stopTimers();
      syncTopControls(s);
    }
  }

  function toggleQuizMode() {
    const s = getSession(activeLessonId());
    renderGen++;
    stopTimers();
    s.mode = s.mode === 'timed' ? 'untimed' : 'timed';
    preferredMode = s.mode;
    s.paused = false;
    s.selectedOpt = -1;
    s.typedChars = 0;
    if (s.phase === 'done') {
      restartSession(s);
      return;
    }
    if (s.mode === 'timed') {
      if (s.questions[s.index] && s.questions[s.index].solved) {
        const nextUnsolved = s.questions.findIndex(x => !x.solved);
        if (nextUnsolved < 0) {
          renderDoneScreen(s);
          return;
        }
        s.index = nextUnsolved;
      }
      s.preRemainingMs = 3000;
      if (s.questions[s.index]) s.remainingMs = s.questions[s.index].durationMs;
      showPrecount(s);
    } else {
      showCurrentQuestion(s, false);
    }
  }

  function handleQuizWheel(e) {
    const { dialog, solution } = els();
    if (!dialog || !dialog.open) return;
    const s = getSession(activeLessonId());
    if (s.mode !== 'untimed' || s.paused || s.phase === 'resolving') return;
    if (Math.abs(e.deltaY) < 4) return;

    if (solution && !solution.hidden && solution.scrollHeight > solution.clientHeight + 2) {
      const atTop = solution.scrollTop <= 1;
      const atBottom = solution.scrollTop + solution.clientHeight >= solution.scrollHeight - 2;
      if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) return;
    }

    e.preventDefault();
    const now = performance.now();
    if (now - lastWheelNavAt < 240) return;

    if (e.deltaY < 0) {
      if (s.phase === 'done' && s.questions.length > 0) {
        lastWheelNavAt = now;
        s.index = s.questions.length - 1;
        showCurrentQuestion(s, true);
      } else if (s.index > 0) {
        lastWheelNavAt = now;
        s.index -= 1;
        showCurrentQuestion(s, true);
      }
    } else if (e.deltaY > 0 && s.phase !== 'done') {
      if (s.index + 1 < s.questions.length) {
        lastWheelNavAt = now;
        s.index += 1;
        showCurrentQuestion(s, true);
      } else if (s.questions.length > 0 && s.questions.every(q => q.solved)) {
        lastWheelNavAt = now;
        renderDoneScreen(s);
      }
    }
  }

  function bindQuizControls() {
    ensureQuizOverlay();
    const { dialog, resetBtn, modeBtn, pauseBtn, closeBtn, pauseLayer } = els();
    if (resetBtn) resetBtn.onclick = () => restartSession(getSession(activeLessonId()));
    if (modeBtn) modeBtn.onclick = toggleQuizMode;
    if (pauseBtn) pauseBtn.onclick = toggleQuizPause;
    if (closeBtn) closeBtn.onclick = closeQuiz;
    if (pauseLayer) pauseLayer.onclick = toggleQuizPause;
    if (dialog) {
      dialog.addEventListener('cancel', e => {
        e.preventDefault();
        closeQuiz();
      });
      dialog.addEventListener('wheel', handleQuizWheel, { passive: false });
    }
    document.addEventListener('keydown', e => {
      const { dialog: dlg } = els();
      if (!dlg || !dlg.open) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeQuiz();
        return;
      }
      const s = getSession(activeLessonId());
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        const keyDigit = /^[1-4]$/.test(e.key)
          ? Number(e.key)
          : /^(?:Digit|Numpad)([1-4])$/.test(e.code)
            ? Number(e.code.slice(-1))
            : 0;
        if (keyDigit >= 1 && keyDigit <= 4) {
          e.preventDefault();
          handleOptionSelect(keyDigit - 1);
          return;
        }
        if (e.code === 'Space') {
          e.preventDefault();
          if (s.mode === 'timed' && s.paused) {
            if (!e.repeat) toggleQuizPause();
            return;
          }
          if (s.mode === 'timed' && s.phase === 'active' && !s.paused && s.selectedOpt >= 0 && !e.repeat) {
            const now = performance.now();
            if (lastSpaceTapAt && now - lastSpaceTapAt <= 320) {
              lastSpaceTapAt = 0;
              resetSpaceBoost();
              s.remainingMs = 0;
              finalizeTimedQuestion(s);
              return;
            }
            lastSpaceTapAt = now;
            spaceHeld = true;
            spaceHoldMs = 0;
          }
        }
      }
    });
    document.addEventListener('keyup', e => {
      if (e.code === 'Space') resetSpaceBoost();
    });
    window.addEventListener('blur', resetSpaceBoost);
    window.addEventListener('resize', fitStageToViewport);
  }

  bindQuizControls();
  window.hydrateInlineMCQs = hydrateInlineMCQs;
  window.openQuiz = openQuiz;
  window.closeQuiz = closeQuiz;
  window.toggleQuiz = toggleQuiz;
  window.toggleQuizMode = toggleQuizMode;
  window.toggleQuizPause = toggleQuizPause;
  window.selectQuizOption = handleOptionSelect;
  window.getQuizSession = getSession;
})();
