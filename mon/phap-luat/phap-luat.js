(() => {
  const $ = id => document.getElementById(id);

  const LESSONS = [
    { id: 'b1', ch: 1, badge: 'BÀI 1', title: 'Nhà nước & Bộ máy Nhà nước CHXHCN Việt Nam', sub: 'Nguồn gốc, 5 đặc trưng, Chính thể & Cấu trúc, Bộ máy NN Hiến pháp 2013 + Lab 1', qCh: 1 },
    { id: 'b2', ch: 2, badge: 'BÀI 2', title: 'Bản chất, Thuộc tính, Nguồn & Hệ thống Pháp luật', sub: '3 thuộc tính, Tập quán pháp · Án lệ · VBQPPL, thứ bậc hiệu lực & hồi tố', qCh: 2 },
    { id: 'b3', ch: 3, badge: 'BÀI 3', title: 'Quy phạm Pháp luật (Cơ cấu & Phân loại)', sub: 'Giả định – Quy định – Chế tài, bẫy điều luật ẩn bộ phận + Lab 2', qCh: 3 },
    { id: 'b4', ch: 4, badge: 'BÀI 4', title: 'Quan hệ Pháp luật & Sự kiện Pháp lý', sub: '3 điều kiện phát sinh, NLPL vs NLHV (Cá nhân ≠ Pháp nhân), Sự biến vs Hành vi', qCh: 4 },
    { id: 'b5', ch: 5, badge: 'BÀI 5', title: 'Thực hiện PL, Vi phạm PL & Trách nhiệm Pháp lý', sub: '4 hình thức Thực hiện PL, 4 dấu hiệu VPPL, 4 hình thức Lỗi & 4 loại TNPL + Lab 3', qCh: 5 },
    { id: 'b6', ch: 6, badge: 'BÀI 6', title: 'Các ngành luật chuyên ngành Việt Nam', sub: 'Hiến pháp, Hành chính, Hình sự, Dân sự – HN&GĐ, Lao động, Tố tụng & PCTN', qCh: 6 }
  ];

  const STORE_DONE = 'pldc-lanos-done-v1';
  const STORE_LAST = 'pldc-lanos-last-v1';
  let doneSet = new Set(JSON.parse(localStorage.getItem(STORE_DONE) || '[]'));
  let currentIdx = 0;

  function saveDone() {
    try { localStorage.setItem(STORE_DONE, JSON.stringify([...doneSet])); } catch {}
  }

  function renderLesson(idx) {
    currentIdx = Math.max(0, Math.min(LESSONS.length - 1, idx));
    const L = LESSONS[currentIdx];
    try { localStorage.setItem(STORE_LAST, L.id); } catch {}

    const tpl = $('tpl-' + L.id);
    const main = $('app-content');
    main.innerHTML = '';
    if (tpl) main.appendChild(tpl.content.cloneNode(true));

    const nav = document.createElement('div');
    nav.className = 'lesson-nav';
    const isDone = doneSet.has(L.id);
    nav.innerHTML = `
      <div class="btn-row" style="margin:0">
        <button class="btn" id="nav-prev" ${currentIdx === 0 ? 'disabled' : ''}>← Bài trước</button>
        <button class="btn" id="nav-next" ${currentIdx === LESSONS.length - 1 ? 'disabled' : ''}>Bài sau →</button>
      </div>
      <div class="btn-row" style="margin:0">
        <button class="btn ${isDone ? 'primary' : ''}" id="nav-done">${isDone ? '✓ Đã học xong bài này' : 'Đánh dấu đã học'}</button>
        <button class="btn primary" id="nav-quiz-ch">Luyện Quiz Bài ${L.qCh} (M)</button>
      </div>`;
    main.appendChild(nav);

    $('nav-prev')?.addEventListener('click', () => { renderLesson(currentIdx - 1); window.scrollTo(0, 0); });
    $('nav-next')?.addEventListener('click', () => { renderLesson(currentIdx + 1); window.scrollTo(0, 0); });
    $('nav-done')?.addEventListener('click', () => {
      if (doneSet.has(L.id)) doneSet.delete(L.id); else doneSet.add(L.id);
      saveDone();
      const b = $('nav-done');
      const d = doneSet.has(L.id);
      b.classList.toggle('primary', d);
      b.textContent = d ? '✓ Đã học xong bài này' : 'Đánh dấu đã học';
      renderMenuAndPicker();
    });
    $('nav-quiz-ch')?.addEventListener('click', () => {
      if (window.PldcQuiz) window.PldcQuiz.open({ ch: L.qCh });
    });

    $('tb-badge').textContent = L.badge;
    $('tb-title').textContent = L.title;
    $('tb-prev').disabled = currentIdx === 0;
    $('tb-next').disabled = currentIdx === LESSONS.length - 1;

    main.querySelectorAll('.mini-q').forEach(box => {
      const ans = +box.dataset.ans;
      const fb = box.querySelector('.mq-fb');
      const opts = box.querySelectorAll('.mq-opt');
      opts.forEach(btn => {
        btn.addEventListener('click', () => {
          const i = +btn.dataset.i;
          opts.forEach(o => {
            o.disabled = true;
            if (+o.dataset.i === ans) o.classList.add('ok');
          });
          if (i !== ans) btn.classList.add('bad');
          fb.innerHTML = (i === ans ? '<b style="color:var(--c2)">✓ Chính xác!</b> ' : '<b style="color:var(--c4)">✕ Chưa đúng.</b> ') + (box.dataset.fb || '');
        });
      });
    });

    initLab1();
    initLab2();
    initLab3();

    renderMenuAndPicker();
    buildTOC();
  }

  function renderMenuAndPicker() {
    const ls = $('ls');
    let html = '<div class="mn-sec-title">6 Bài học trọng tâm THL1057</div>';
    LESSONS.forEach((L, idx) => {
      const done = doneSet.has(L.id);
      html += `<button type="button" class="mn-item ${idx === currentIdx ? 'active' : ''}" data-idx="${idx}">
        <span class="mn-num">B${idx + 1}</span>
        <span>${L.title}</span>
        ${done ? '<span class="mn-done">✓</span>' : ''}
      </button>`;
    });
    ls.innerHTML = html;
    ls.querySelectorAll('[data-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        renderLesson(+btn.dataset.idx);
        closeMenu();
        window.scrollTo(0, 0);
      });
    });

    const lp = $('lesson-picker');
    const totalQ = window.PLDC_QUIZ_DATA ? window.PLDC_QUIZ_DATA.meta.total : 815;
    const qs = window.PldcQuiz?.getStats?.() || { total: totalQ, done: 0, ok: 0, wrong: 0, unseen: totalQ, starred: 0, lastExam: null };
    const okPct = qs.total ? (qs.ok / qs.total) * 100 : 0;
    const wrongPct = qs.total ? (qs.wrong / qs.total) * 100 : 0;
    const examChip = qs.lastExam
      ? `<span class="k b2">Thi thử gần nhất: ${qs.lastExam.score}/${qs.lastExam.total} (${qs.lastExam.pct}%)</span>`
      : `<span class="k b1">Chưa thi thử</span>`;

    let cards = `
      <div class="study-dash">
        <div class="sd-head">
          <div>
            <div class="sd-kicker">BẢNG ĐIỀU KHIỂN ÔN THI · ${qs.total.toLocaleString('vi-VN')} CÂU THL1057</div>
            <div class="sd-stats">
              Đúng <b style="color:var(--c2)">${qs.ok}</b> ·
              Cần ôn lại (sai) <b style="color:var(--c4)">${qs.wrong}</b> ·
              ★ Đánh dấu <b style="color:var(--main)">${qs.starred}</b> ·
              Bài học <b>${doneSet.size}/${LESSONS.length}</b>
            </div>
          </div>
          ${examChip}
        </div>
        <div class="sd-bar" title="Đúng ${qs.ok} · Cần ôn lại ${qs.wrong} · Chưa làm ${qs.unseen}">
          <span class="sd-bar-ok" style="width:${okPct.toFixed(2)}%"></span>
          <span class="sd-bar-bad" style="width:${wrongPct.toFixed(2)}%"></span>
        </div>
        <div class="sd-actions">
          <button type="button" class="btn primary" id="sd-continue">🎯 Cày tiếp (Chưa làm)</button>
          <button type="button" class="btn ${qs.wrong ? 'sd-danger' : ''}" id="sd-wrong" ${qs.wrong ? '' : 'disabled'}>🔥 Ôn lại ${qs.wrong} câu sai</button>
          <button type="button" class="btn" id="sd-mh">⭐ Đề minh họa (20c)</button>
          <button type="button" class="btn" id="sd-exam">⚡ Thi thử 40c / 60p</button>
          <button type="button" class="btn" id="sd-hb">📖 Sổ 20 bẫy (H)</button>
          <button type="button" class="btn" id="sd-modern">⇄ Giao diện Hiện đại</button>
        </div>
      </div>

      <div class="lp-head">
        <h2>Lộ trình 6 Bài THL1057 (${doneSet.size}/${LESSONS.length} bài đã học)</h2>
        <span class="mut" style="font-size:12.5px">Phím tắt: <code>M</code> Quiz · <code>H</code> Sổ bẫy · <code>T</code> Theme · <code>←/→</code> Đổi bài</span>
      </div>
      <div class="lp-grid">
        <button type="button" class="lp-card quiz-hero" id="lp-open-quiz">
          <div class="lp-top"><span class="k b3">QUIZ M · THL1057</span><span class="k b2">${totalQ.toLocaleString('vi-VN')} câu</span></div>
          <div class="lp-title">Ngân hàng ${totalQ} câu + Ôn câu sai + Thi thử 40 câu / 60p</div>
          <div class="lp-sub">450 cuối kỳ · LMS tình huống B1–B6 · Đề minh họa · Đúng/Sai giải thích chi tiết · Tự xóa đáp án sai khi chuyển câu và lưu vào danh sách Ôn câu sai.</div>
        </button>`;
    LESSONS.forEach((L, idx) => {
      const chCls = L.ch <= 2 ? 'b1' : L.ch <= 4 ? 'b2' : 'b5';
      const done = doneSet.has(L.id);
      cards += `<button type="button" class="lp-card ${idx === currentIdx ? 'active' : ''}" data-pick="${idx}">
        <div class="lp-top"><span class="k ${chCls}">${L.badge}</span>${done ? '<span style="color:var(--c2);font:700 11.5px Roboto Mono,monospace">✓ ĐÃ HỌC</span>' : ''}</div>
        <div class="lp-title">${L.title}</div>
        <div class="lp-sub">${L.sub}</div>
      </button>`;
    });
    cards += '</div>';
    lp.innerHTML = cards;

    $('lp-open-quiz')?.addEventListener('click', () => window.PldcQuiz?.open());
    $('sd-continue')?.addEventListener('click', () => window.PldcQuiz?.open({ status: 'unseen', view: 'focus' }));
    $('sd-wrong')?.addEventListener('click', () => window.PldcQuiz?.open({ src: 'all', ch: -1, status: 'wrong', view: 'focus' }));
    $('sd-mh')?.addEventListener('click', () => window.PldcQuiz?.open({ src: 'minhhoa', ch: -1, status: 'all', view: 'focus' }));
    $('sd-exam')?.addEventListener('click', () => window.PldcQuiz?.open({ startExam: true }));
    $('sd-hb')?.addEventListener('click', () => window.PldcHandbook?.open());
    $('sd-modern')?.addEventListener('click', () => { location.href = 'modern.html'; });
    lp.querySelectorAll('[data-pick]').forEach(btn => {
      btn.addEventListener('click', () => { renderLesson(+btn.dataset.pick); window.scrollTo(0, 0); });
    });
  }

  function buildTOC() {
    const toc = $('toc-links');
    const heads = [...document.querySelectorAll('#app-content h2')];
    if (!heads.length) { toc.innerHTML = ''; return; }
    let html = '<div class="mn-sec-title" style="margin-top:12px">Mục lục bài hiện tại</div>';
    heads.forEach((h, i) => {
      if (!h.id) h.id = 'sec-' + i;
      html += `<a class="mn-toc-a" href="#${h.id}">${h.textContent}</a>`;
    });
    toc.innerHTML = html;
    toc.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  function closeMenu() {
    $('mn').hidden = true;
    $('mb').setAttribute('aria-expanded', 'false');
  }

  function initLab1() {
    const tabsEl = $('pl-lab1-tabs'), outEl = $('pl-lab1-out');
    if (!tabsEl || !outEl) return;
    const CASES = [
      { label: 'Việt Nam', tag: 'CH XHCN · Đơn nhất', cls: 'b2', body: '• Chính thể: <b>Cộng hòa XHCN</b> (quyền lực NN thống nhất, phân công – phối hợp – kiểm soát).<br>• Cấu trúc: <b>Nhà nước đơn nhất</b> (1 Hiến pháp, 1 hệ thống PL, địa phương không có chủ quyền riêng).' },
      { label: 'Hoa Kỳ (Mỹ)', tag: 'CH Tổng thống · Liên bang', cls: 'b1', body: '• Chính thể: <b>Cộng hòa Tổng thống</b> (Tổng thống vừa là nguyên thủ vừa đứng đầu hành pháp).<br>• Cấu trúc: <b>Nhà nước liên bang</b> (2 hệ thống PL liên bang &amp; bang, các bang có chủ quyền riêng).' },
      { label: 'Pháp', tag: 'CH Lưỡng tính · Đơn nhất', cls: 'b4', body: '• Chính thể: <b>Cộng hòa Lưỡng tính (Hỗn hợp)</b> — Bẫy cực hay thi: Pháp KHÔNG phải CH Tổng thống!<br>• Cấu trúc: <b>Nhà nước đơn nhất</b>.' },
      { label: 'Anh · Nhật · Thái Lan', tag: 'Quân chủ lập hiến · Đơn nhất', cls: 'b3', body: '• Chính thể: <b>Quân chủ hạn chế / lập hiến</b> (Vua/Nhật hoàng là nguyên thủ biểu tượng, Nghị viện &amp; Thủ tướng nắm quyền lập pháp/hành pháp).' },
      { label: 'Đức · Nga', tag: 'Liên bang (Đức: Đại nghị · Nga: Lưỡng tính)', cls: 'b5', body: '• <b>Đức:</b> Cộng hòa Đại nghị + Cấu trúc Liên bang.<br>• <b>Nga:</b> Cộng hòa Lưỡng tính + Cấu trúc Liên bang.' }
    ];
    tabsEl.innerHTML = CASES.map((c, i) => `<button type="button" class="sim-tab ${i === 0 ? 'active' : ''}" data-c="${i}">${c.label}</button>`).join('');
    const show = i => {
      const c = CASES[i];
      tabsEl.querySelectorAll('.sim-tab').forEach((b, j) => b.classList.toggle('active', j === i));
      outEl.innerHTML = `<div style="margin-bottom:6px"><span class="k ${c.cls}">${c.tag}</span></div><div>${c.body}</div>`;
    };
    tabsEl.querySelectorAll('.sim-tab').forEach(b => b.addEventListener('click', () => show(+b.dataset.c)));
    show(0);
  }

  function initLab2() {
    const tabsEl = $('pl-lab2-tabs'), outEl = $('pl-lab2-out');
    if (!tabsEl || !outEl) return;
    const CASES = [
      { label: 'Điều 123 BLHS (Giết người)', parts: '• <b>Giả định:</b> "Người nào giết người..."<br>• <b>Quy định (ẨN):</b> Cấm giết người.<br>• <b>Chế tài:</b> "...thì bị phạt tù từ 12 năm đến 20 năm, tù chung thân hoặc tử hình." (Chế tài hình sự, không cố định).', tip: 'Bẫy: Điều luật chỉ hiện 2 bộ phận (Giả định + Chế tài), chứng minh 1 QPPL không nhất thiết hiện đủ 3 bộ phận!' },
      { label: 'Đóng thuế theo luật định', parts: '• <b>Giả định:</b> "Mọi công dân, tổ chức có thu nhập chịu thuế..."<br>• <b>Quy định:</b> "...có nghĩa vụ nộp thuế theo luật định." (QP bắt buộc, dứt khoát).<br>• <b>Chế tài:</b> Nằm ở văn bản xử phạt VPHC về thuế / BLHS.', tip: 'Khi thực hiện nghĩa vụ nộp thuế → hình thức <b>Thi hành (Chấp hành) pháp luật</b>.' },
      { label: 'Quyền tự do kinh doanh', parts: '• <b>Giả định:</b> "Mọi người..."<br>• <b>Quy định:</b> "...có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm." (QP cho phép, tùy nghi).<br>• <b>Chế tài:</b> Quy định ở điều luật xử lý hành vi cản trở hoặc kinh doanh ngành cấm.', tip: 'Khi mở doanh nghiệp hợp pháp → hình thức <b>Sử dụng pháp luật</b>.' }
    ];
    tabsEl.innerHTML = CASES.map((c, i) => `<button type="button" class="sim-tab ${i === 0 ? 'active' : ''}" data-c="${i}">${c.label}</button>`).join('');
    const show = i => {
      const c = CASES[i];
      tabsEl.querySelectorAll('.sim-tab').forEach((b, j) => b.classList.toggle('active', j === i));
      outEl.innerHTML = `<div>${c.parts}</div><div style="margin-top:6px;color:var(--main)"><b>★ Lưu ý thi:</b> ${c.tip}</div>`;
    };
    tabsEl.querySelectorAll('.sim-tab').forEach(b => b.addEventListener('click', () => show(+b.dataset.c)));
    show(0);
  }

  function initLab3() {
    const tabsEl = $('pl-lab3-tabs'), outEl = $('pl-lab3-out');
    if (!tabsEl || !outEl) return;
    const CASES = [
      { label: 'Chăng điện bẫy chuột chết người', res: 'LỖI CỐ Ý GIÁN TIẾP', cls: 'b4', body: 'Thấy trước hậu quả chết người có thể xảy ra, tuy không mong muốn nhưng <b>có ý thức để mặc</b> hậu quả xảy ra.' },
      { label: 'Vượt ẩu tin vào tay lái lụa', res: 'LỖI VÔ Ý VÌ QUÁ TỰ TIN', cls: 'b3', body: 'Thấy trước hành vi có thể gây tai nạn nhưng <b>tự tin cho rằng sẽ không xảy ra hoặc ngăn ngừa được</b>.' },
      { label: 'Bác sĩ tiêm nhầm thuốc do không đọc nhãn', res: 'LỖI VÔ Ý DO CẨU THẢ', cls: 'b3', body: '<b>Không thấy trước</b> hậu quả mặc dù theo nghĩa vụ nghề nghiệp <b>phải thấy trước và có thể thấy trước</b>.' },
      { label: 'CSGT ra quyết định xử phạt', res: 'ÁP DỤNG PHÁP LUẬT', cls: 'b1', body: 'Chỉ cơ quan NN / người có thẩm quyền thực hiện thông qua <b>văn bản áp dụng pháp luật cá biệt</b> (dùng 1 lần).' },
      { label: 'Công dân không buôn lậu', res: 'TUÂN THỦ PHÁP LUẬT', cls: 'b2', body: 'Kiềm chế <b>KHÔNG thực hiện</b> hành vi bị quy phạm cấm đoán ngăn cấm.' }
    ];
    tabsEl.innerHTML = CASES.map((c, i) => `<button type="button" class="sim-tab ${i === 0 ? 'active' : ''}" data-c="${i}">${c.label}</button>`).join('');
    const show = i => {
      const c = CASES[i];
      tabsEl.querySelectorAll('.sim-tab').forEach((b, j) => b.classList.toggle('active', j === i));
      outEl.innerHTML = `<div style="margin-bottom:6px"><span class="k ${c.cls}">${c.res}</span></div><div>${c.body}</div>`;
    };
    tabsEl.querySelectorAll('.sim-tab').forEach(b => b.addEventListener('click', () => show(+b.dataset.c)));
    show(0);
  }

  $('mb').addEventListener('click', () => {
    const mn = $('mn');
    mn.hidden = !mn.hidden;
    $('mb').setAttribute('aria-expanded', String(!mn.hidden));
  });
  document.addEventListener('click', e => {
    const mn = $('mn');
    if (!mn.hidden && !mn.contains(e.target) && !$('mb').contains(e.target)) closeMenu();
  });

  $('tb-prev').addEventListener('click', () => { if (currentIdx > 0) { renderLesson(currentIdx - 1); window.scrollTo(0, 0); } });
  $('tb-next').addEventListener('click', () => { if (currentIdx < LESSONS.length - 1) { renderLesson(currentIdx + 1); window.scrollTo(0, 0); } });
  $('tb-quiz').addEventListener('click', () => { if (window.PldcQuiz) window.PldcQuiz.open(); });
  $('tb-hb').addEventListener('click', () => { if (window.PldcHandbook) window.PldcHandbook.open(); });
  $('tb-modern').addEventListener('click', () => { location.href = 'modern.html'; });
  $('tb-theme').addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'github-dark' ? 'serika-dark' : 'github-dark';
    if (next === 'github-dark') root.dataset.theme = next;
    else root.removeAttribute('data-theme');
    try { localStorage.setItem('hub-subject-theme', next); } catch {}
  });

  document.addEventListener('keydown', e => {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const qmOpen = $('qm')?.open;
    const hbOpen = $('hb')?.open;
    if (e.key === 'Escape') {
      closeMenu();
      if (hbOpen) $('hb').close();
      return;
    }
    if (qmOpen || hbOpen) return;
    if (e.key === 'm' || e.key === 'M') { e.preventDefault(); window.PldcQuiz?.open(); }
    else if (e.key === 'h' || e.key === 'H') { e.preventDefault(); window.PldcHandbook?.open(); }
    else if (e.key === 't' || e.key === 'T') { e.preventDefault(); $('tb-theme').click(); }
    else if (e.key === 'ArrowLeft' && currentIdx > 0) { renderLesson(currentIdx - 1); window.scrollTo(0, 0); }
    else if (e.key === 'ArrowRight' && currentIdx < LESSONS.length - 1) { renderLesson(currentIdx + 1); window.scrollTo(0, 0); }
  });

  window.PldcApp = {
    goLesson(id) {
      const idx = LESSONS.findIndex(l => l.id === id);
      if (idx >= 0) {
        renderLesson(idx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };
  window.addEventListener('pldc-quiz-updated', renderMenuAndPicker);

  const params = new URLSearchParams(location.search);
  const reqLesson = params.get('lesson') || (location.hash ? location.hash.slice(1) : '') || localStorage.getItem(STORE_LAST);
  const startIdx = Math.max(0, LESSONS.findIndex(l => l.id === reqLesson));
  if (params.get('theme') === 'github-dark') document.documentElement.setAttribute('data-theme', 'github-dark');
  renderLesson(startIdx);
  if (params.get('open') === 'quiz') setTimeout(() => window.PldcQuiz?.open(), 60);
  if (params.get('open') === 'hb') setTimeout(() => window.PldcHandbook?.open(), 60);
})();
