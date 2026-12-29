(() => {
  const $ = id => document.getElementById(id);

  const LESSONS = [
    { id: 'b1', ch: 1, badge: 'CH.1 · B1', title: 'Khái lược & Vấn đề cơ bản của Triết học', sub: 'Nguồn gốc, đối tượng, 2 mặt vấn đề cơ bản, CNDV/CNDT, PBC/PSH + Lab 1', qCh: 1 },
    { id: 'b2', ch: 1, badge: 'CH.1 · B2', title: 'Triết học Mác–Lênin & Vai trò xã hội', sub: '3 nguồn gốc lý luận, 3 tiền đề KHTN, bước ngoặt CM & 2 chức năng', qCh: 1 },
    { id: 'b3', ch: 2, badge: 'CH.2 · B3', title: 'Vật chất, Ý thức & Quan hệ biện chứng', sub: 'Định nghĩa Vật chất Lênin, 5 hình thức vận động, nguồn gốc Ý thức', qCh: 2 },
    { id: 'b4', ch: 2, badge: 'CH.2 · B4', title: '2 Nguyên lý & 3 Quy luật cơ bản PBCDV', sub: 'Liên hệ phổ biến, Phát triển, Lượng–Chất, Mâu thuẫn, Phủ định + Lab 2', qCh: 2 },
    { id: 'b5', ch: 2, badge: 'CH.2 · B5', title: '6 Cặp Phạm Trù cơ bản của PBCDV', sub: 'Riêng–Chung, Nhân–Quả, Tất–Ngẫu, ND–HT, Bản chất–HT, KN–HT + Lab 3', qCh: 2 },
    { id: 'b6', ch: 2, badge: 'CH.2 · B6', title: 'Lý luận Nhận thức duy vật biện chứng', sub: 'Thực tiễn & 3 hình thức, Cảm tính → Lý tính → Thực tiễn, 4 tính chất Chân lý', qCh: 2 },
    { id: 'b7', ch: 3, badge: 'CH.3 · B7', title: 'Học thuyết Hình thái Kinh tế – Xã hội', sub: 'LLSX–QHSX, CSHT–KTTT, quá trình LS–tự nhiên & bỏ qua TBCN + Lab 4', qCh: 3 },
    { id: 'b8', ch: 3, badge: 'CH.3 · B8', title: 'Giai cấp, Dân tộc, Nhà nước & CMXH', sub: 'Định nghĩa giai cấp Lênin, 3 đặc trưng Nhà nước, CMXH vs Cải cách', qCh: 3 },
    { id: 'b9', ch: 3, badge: 'CH.3 · B9', title: 'Ý thức xã hội & Triết học về Con người', sub: 'TTXH–YTXH, 5 biểu hiện độc lập tương đối, bản chất con người, QCND', qCh: 3 }
  ];

  const STORE_DONE = 'triet-lanos-done-v1';
  const STORE_LAST = 'triet-lanos-last-v1';
  let doneSet = new Set(JSON.parse(localStorage.getItem(STORE_DONE) || '[]'));
  let currentIdx = 0;

  function saveDone() {
    localStorage.setItem(STORE_DONE, JSON.stringify([...doneSet]));
  }

  function renderLesson(idx) {
    currentIdx = Math.max(0, Math.min(LESSONS.length - 1, idx));
    const L = LESSONS[currentIdx];
    localStorage.setItem(STORE_LAST, L.id);

    const tpl = $('tpl-' + L.id);
    const main = $('app-content');
    main.innerHTML = '';
    if (tpl) main.appendChild(tpl.content.cloneNode(true));

    // Bottom lesson nav + mark done + launch chapter quiz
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
        <button class="btn primary" id="nav-quiz-ch">Luyện Quiz Chương ${L.qCh} (M)</button>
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
      if (window.TrietQuiz) window.TrietQuiz.open({ ch: L.qCh });
    });

    // Update topbar
    $('tb-badge').textContent = L.badge;
    $('tb-title').textContent = L.title;
    $('tb-prev').disabled = currentIdx === 0;
    $('tb-next').disabled = currentIdx === LESSONS.length - 1;

    // Bind inline mini-quizzes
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

    // Init interactive Labs if present in current lesson
    initLab1();
    initLab2();
    initLab3();
    initLab4();

    // Update menu & TOC & picker
    renderMenuAndPicker();
    buildTOC();
  }

  function renderMenuAndPicker() {
    // 1. Slide-out menu lesson list
    const ls = $('ls');
    let html = '<div class="mn-sec-title">3 Chương · 9 Bài học trọng tâm</div>';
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

    // 2. Study Dashboard + Bottom lesson picker grid (Lanos signature)
    const lp = $('lesson-picker');
    const totalQ = window.TRIET_QUIZ_DATA ? window.TRIET_QUIZ_DATA.meta.total : 2232;
    const qs = window.TrietQuiz?.getStats?.() || { total: totalQ, done: 0, ok: 0, wrong: 0, unseen: totalQ, starred: 0, lastExam: null };
    const okPct = qs.total ? (qs.ok / qs.total) * 100 : 0;
    const wrongPct = qs.total ? (qs.wrong / qs.total) * 100 : 0;
    const examChip = qs.lastExam
      ? `<span class="k b2">Thi thử gần nhất: ${qs.lastExam.score}/${qs.lastExam.total} (${qs.lastExam.pct}%)</span>`
      : `<span class="k b1">Chưa thi thử</span>`;

    let cards = `
      <div class="study-dash">
        <div class="sd-head">
          <div>
            <div class="sd-kicker">BẢNG ĐIỀU KHIỂN ÔN THI · ${qs.total.toLocaleString('vi-VN')} CÂU</div>
            <div class="sd-stats">
              Đúng <b style="color:var(--c2)">${qs.ok}</b> ·
              Đang sai <b style="color:var(--c4)">${qs.wrong}</b> ·
              ★ Đánh dấu <b style="color:var(--main)">${qs.starred}</b> ·
              Bài học <b>${doneSet.size}/${LESSONS.length}</b>
            </div>
          </div>
          ${examChip}
        </div>
        <div class="sd-bar" title="Đúng ${qs.ok} · Sai ${qs.wrong} · Chưa làm ${qs.unseen}">
          <span class="sd-bar-ok" style="width:${okPct.toFixed(2)}%"></span>
          <span class="sd-bar-bad" style="width:${wrongPct.toFixed(2)}%"></span>
        </div>
        <div class="sd-actions">
          <button type="button" class="btn primary" id="sd-continue">🎯 Cày tiếp (Chưa làm)</button>
          <button type="button" class="btn ${qs.wrong ? 'sd-danger' : ''}" id="sd-wrong" ${qs.wrong ? '' : 'disabled'}>🔥 Diệt ${qs.wrong} câu sai</button>
          <button type="button" class="btn" id="sd-core">⭐ 120 câu Trọng tâm</button>
          <button type="button" class="btn" id="sd-exam">⚡ Thi thử 60c / 45p</button>
          <button type="button" class="btn" id="sd-hb">📖 Sổ bẫy 3 chương (H)</button>
        </div>
      </div>

      <div class="lp-head">
        <h2>Lộ trình 3 Chương (${doneSet.size}/${LESSONS.length} bài đã học)</h2>
        <span class="mut" style="font-size:12.5px">Phím tắt: <code>M</code> Quiz · <code>H</code> Sổ bẫy · <code>T</code> Theme · <code>←/→</code> Đổi bài</span>
      </div>
      <div class="lp-grid">
        <button type="button" class="lp-card quiz-hero" id="lp-open-quiz">
          <div class="lp-top"><span class="k b3">QUIZ M · TTM</span><span class="k b2">${totalQ.toLocaleString('vi-VN')} câu</span></div>
          <div class="lp-title">Ngân hàng 2.232 câu + Thi thử 60 câu / 45p</div>
          <div class="lp-sub">Học từng câu (phím 1–4) hoặc danh sách · Tự hiện mẹo bẫy khi sai · Đảo A/B/C/D chống học vẹt.</div>
        </button>`;
    LESSONS.forEach((L, idx) => {
      const chCls = L.ch === 1 ? 'b1' : L.ch === 2 ? 'b2' : 'b5';
      const done = doneSet.has(L.id);
      cards += `<button type="button" class="lp-card ${idx === currentIdx ? 'active' : ''}" data-pick="${idx}">
        <div class="lp-top"><span class="k ${chCls}">${L.badge}</span>${done ? '<span style="color:var(--c2);font:700 11.5px Roboto Mono,monospace">✓ ĐÃ HỌC</span>' : ''}</div>
        <div class="lp-title">${L.title}</div>
        <div class="lp-sub">${L.sub}</div>
      </button>`;
    });
    cards += '</div>';
    lp.innerHTML = cards;

    $('lp-open-quiz')?.addEventListener('click', () => window.TrietQuiz?.open());
    $('sd-continue')?.addEventListener('click', () => window.TrietQuiz?.open({ status: 'unseen', view: 'focus' }));
    $('sd-wrong')?.addEventListener('click', () => window.TrietQuiz?.open({ src: 'all', ch: -1, status: 'wrong', view: 'focus' }));
    $('sd-core')?.addEventListener('click', () => window.TrietQuiz?.open({ src: 'core', ch: -1, status: 'all', view: 'focus' }));
    $('sd-exam')?.addEventListener('click', () => window.TrietQuiz?.open({ startExam: true }));
    $('sd-hb')?.addEventListener('click', () => window.TrietHandbook?.open());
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

  // ===== LAB 1: PHÂN LOẠI TRƯỜNG PHÁI TRIẾT HỌC =====
  function initLab1() {
    const tabsEl = $('lab1-tabs'), outEl = $('lab1-out');
    if (!tabsEl || !outEl) return;
    const CASES = [
      {
        label: '“Tồn tại là được tri giác” (Béccli)',
        school: 'Chủ nghĩa Duy tâm CHỦ QUAN',
        badge: 'b4',
        m1: 'Coi cảm giác/tri giác của <b>cá nhân con người</b> có trước và quyết định sự tồn tại của sự vật.',
        m2: 'Phủ nhận thực tại khách quan bên ngoài ý thức.',
        tip: 'Gặp từ khóa: <i>cảm giác, tâm trạng, cái tôi, ý chí cá nhân</i> → chọn ngay <b>Duy tâm chủ quan</b>!'
      },
      {
        label: '“Ý niệm tuyệt đối” (Hêghen)',
        school: 'Chủ nghĩa Duy tâm KHÁCH QUAN',
        badge: 'b4',
        m1: 'Thừa nhận 1 thực thể tinh thần tồn tại <b>độc lập bên ngoài con người</b> sinh ra tự nhiên và xã hội.',
        m2: 'Khả tri (nhưng đứng trên lập trường duy tâm).',
        tip: 'Gặp từ khóa: <i>Ý niệm (Platôn), Ý niệm tuyệt đối (Hêghen), Trời/Thượng đế/Số mệnh</i> → <b>Duy tâm khách quan</b>!'
      },
      {
        label: '“Vũ trụ sinh ra từ Lửa” (Hêraclít)',
        school: 'Duy vật CHẤT PHÁC (Cổ đại) + Biện chứng tự phát',
        badge: 'b2',
        m1: 'Lấy vật chất (lửa) làm bản nguyên đầu tiên, nhưng <b>đồng nhất vật chất với 1 vật thể cụ thể</b>.',
        m2: 'Khả tri; nổi tiếng với câu <i>“Không ai tắm hai lần trên một dòng sông”</i> (biện chứng!).',
        tip: 'Talét (nước), Anaximen (không khí), Hêraclít (lửa), Đêmôcrít (nguyên tử) đều là <b>Duy vật chất phác cổ đại</b>.'
      },
      {
        label: '“Vật tự nó không thể nhận thức” (Cantơ)',
        school: 'Thuyết BẤT KHẢ TRI (Nhị nguyên)',
        badge: 'b3',
        m1: 'Dao động giữa duy vật và duy tâm (thừa nhận có "vật tự nó" nhưng tách rời hiện tượng).',
        m2: 'Cho rằng con người chỉ biết hiện tượng, <b>không bao giờ nhận thức được bản chất</b> của "vật tự nó".',
        tip: 'Nhắc đến <b>Cantơ ("vật tự nó")</b> hoặc <b>Hium (hoài nghi)</b> ở mặt thứ hai → <b>Bất khả tri</b>!'
      },
      {
        label: '“Thế giới như cỗ máy cơ học bất biến”',
        school: 'Chủ nghĩa Duy vật SIÊU HÌNH (TK XVII–XVIII)',
        badge: 'b1',
        m1: 'Thừa nhận vật chất có trước (tích cực chống thần học).',
        m2: 'Nhưng xem sự vật <b>cô lập, bất biến</b>, quy mọi vận động về cơ học, nguyên nhân biến đổi ở bên ngoài.',
        tip: 'Thấy chữ <i>máy móc, cô lập, không phát triển, chỉ tăng giảm về lượng</i> → <b>Duy vật siêu hình</b>.'
      },
      {
        label: '“Có thực mới vực được đạo” (Tục ngữ)',
        school: 'Lập trường DUY VẬT',
        badge: 'b2',
        m1: 'Đời sống vật chất ("thực") có trước và quyết định đời sống tinh thần ("đạo").',
        m2: 'Phản ánh đúng quan điểm vật chất quyết định ý thức.',
        tip: 'Ngược lại, câu <i>“Người buồn cảnh có vui đâu bao giờ”</i> mang sắc thái duy tâm chủ quan nếu tuyệt đối hóa cảm xúc!'
      }
    ];
    tabsEl.innerHTML = CASES.map((c, i) => `<button type="button" class="sim-tab ${i === 0 ? 'active' : ''}" data-c="${i}">${c.label}</button>`).join('');
    function show(i) {
      const c = CASES[i];
      tabsEl.querySelectorAll('.sim-tab').forEach((b, j) => b.classList.toggle('active', j === i));
      outEl.innerHTML = `
        <div style="margin-bottom:6px"><span class="k ${c.badge}">KẾT LUẬN: ${c.school}</span></div>
        <div><b>• Phân tích Mặt 1 (Bản thể luận):</b> ${c.m1}</div>
        <div><b>• Phân tích Mặt 2 / Phương pháp:</b> ${c.m2}</div>
        <div style="margin-top:6px;color:var(--main)"><b>★ Mẹo bắt từ khóa TTM:</b> ${c.tip}</div>`;
    }
    tabsEl.querySelectorAll('.sim-tab').forEach(b => b.addEventListener('click', () => show(+b.dataset.c)));
    show(0);
  }

  // ===== LAB 2: QUY LUẬT LƯỢNG - CHẤT =====
  function initLab2() {
    const sl = $('l2-slider'), svg = $('l2-svg'), out = $('l2-out'), valEl = $('l2-val'), stEl = $('l2-status'), lblEl = $('l2-lbl');
    if (!sl || !svg) return;
    let mode = 'water';

    const MODES = {
      water: {
        min: -20, max: 120, init: 25, unit: '°C', label: 'Nhiệt độ (LƯỢNG):',
        n1: 0, n2: 100,
        q1: 'THỂ RẮN (Băng)', q2: 'THỂ LỎNG (Nước)', q3: 'THỂ KHÍ (Hơi nước)',
        d1: 'Độ 1 (< 0°C)', d2: 'Độ 2 (0°C → 100°C)', d3: 'Độ 3 (> 100°C)',
        desc: v => {
          if (v === 0 || v === 100) return `<b style="color:var(--c4)">⚡ CHẠM ĐIỂM NÚT (${v}°C) → XẢY RA BƯỚC NHẢY!</b> Lượng tích lũy đến giới hạn làm phá vỡ Độ cũ, chuyển hóa căn bản về Chất (${v === 0 ? 'Rắn ↔ Lỏng' : 'Lỏng ↔ Khí'}).`;
          if (v < 0) return `Đang nằm trong <b>Độ 1</b> (< 0°C): nhiệt độ tăng/giảm nhưng nước <b>vẫn giữ Chất Rắn</b>.`;
          if (v < 100) return `Đang nằm trong <b>Độ 2</b> (0°C → 100°C): nhiệt độ đổi từ 1°C đến 99°C nhưng <b>Chất vẫn là Lỏng</b>. Nếu muốn sôi ở 60°C là bệnh <b>Tả khuynh (nóng vội)</b>!`;
          return `Đã vượt điểm nút 100°C → <b>Chất mới (Thể Khí)</b> hình thành và tiếp tục quy định tốc độ biến đổi lượng mới!`;
        }
      },
      study: {
        min: 0, max: 600, init: 220, unit: ' câu', label: 'Số câu trắc nghiệm đã làm & chữa (LƯỢNG):',
        n1: 200, n2: 450,
        q1: 'MỚI NHẬP MÔN (Dễ nhầm bẫy)', q2: 'HIỂU KHUNG (Đạt 7–8đ)', q3: 'PHẢN XẠ TTM (8.5–10đ)',
        d1: 'Độ 1 (0–200c)', d2: 'Độ 2 (200–450c)', d3: 'Độ 3 (450–600c)',
        desc: v => {
          if (Math.abs(v - 200) <= 8 || Math.abs(v - 450) <= 8) return `<b style="color:var(--c4)">⚡ ĐIỂM NÚT (${v} câu) → BƯỚC NHẢY VỀ CHẤT!</b> Tư duy phản xạ từ khóa bẫy đột phá sang tầng cao hơn.`;
          if (v < 200) return `Đang tích lũy <b>Lượng</b> (0–200 câu): chưa thấy tăng điểm ngay — đừng nản (tránh <b>Tả khuynh nóng vội</b> muốn 1 đêm thuộc 3 chương)!`;
          if (v < 450) return `Vượt điểm nút 200 câu: đã nắm chắc 2 nguyên lý, 3 quy luật, 6 cặp phạm trù. Tiếp tục chữa sổ lỗi để tiến tới điểm nút 450 câu!`;
          return `Vượt điểm nút 450 câu: <b>Chất mới (Phản xạ chuẩn TTM)</b> — không dừng lại trì trệ (tránh <b>Hữu khuynh bảo thủ</b>), chuyển sang thi thử bấm giờ 60 câu/45p!`;
        }
      }
    };

    function draw() {
      const M = MODES[mode];
      const v = +sl.value;
      valEl.textContent = v + M.unit;
      const pct = (v - M.min) / (M.max - M.min);
      const p1 = (M.n1 - M.min) / (M.max - M.min);
      const p2 = (M.n2 - M.min) / (M.max - M.min);
      const x = 40 + pct * 660;
      const x1 = 40 + p1 * 660;
      const x2 = 40 + p2 * 660;
      const isNode = Math.abs(v - M.n1) <= (mode === 'water' ? 1 : 8) || Math.abs(v - M.n2) <= (mode === 'water' ? 1 : 8);
      const curQ = v < M.n1 ? M.q1 : (v < M.n2 ? M.q2 : M.q3);
      const curCol = isNode ? 'var(--c4)' : (v < M.n1 ? 'var(--c1)' : (v < M.n2 ? 'var(--c2)' : 'var(--main)'));

      stEl.innerHTML = `Trạng thái hiện tại: <b style="color:${curCol}">${isNode ? '⚡ BƯỚC NHẢY TẠI ĐIỂM NÚT' : curQ}</b>`;
      svg.innerHTML = `
        <rect x="40" y="54" width="${x1-40}" height="28" rx="4" fill="rgba(110,160,255,.22)" stroke="var(--c1)"/>
        <rect x="${x1}" y="54" width="${x2-x1}" height="28" rx="4" fill="rgba(56,217,169,.22)" stroke="var(--c2)"/>
        <rect x="${x2}" y="54" width="${700-x2}" height="28" rx="4" fill="rgba(226,183,20,.22)" stroke="var(--main)"/>
        <text x="${(40+x1)/2}" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--c1)">${M.d1}</text>
        <text x="${(x1+x2)/2}" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--c2)">${M.d2}</text>
        <text x="${(x2+700)/2}" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--main)">${M.d3}</text>
        <line x1="${x1}" y1="30" x2="${x1}" y2="115" stroke="var(--c4)" stroke-width="2" stroke-dasharray="4,3"/>
        <circle cx="${x1}" cy="68" r="6" fill="var(--c4)"/>
        <text x="${x1}" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="var(--c4)">Điểm nút 1 (${M.n1}${M.unit})</text>
        <line x1="${x2}" y1="30" x2="${x2}" y2="115" stroke="var(--c4)" stroke-width="2" stroke-dasharray="4,3"/>
        <circle cx="${x2}" cy="68" r="6" fill="var(--c4)"/>
        <text x="${x2}" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="var(--c4)">Điểm nút 2 (${M.n2}${M.unit})</text>
        <line x1="${x}" y1="44" x2="${x}" y2="128" stroke="${curCol}" stroke-width="3"/>
        <circle cx="${x}" cy="68" r="9" fill="${curCol}" stroke="var(--bg)" stroke-width="2.5"/>
        <rect x="${Math.min(545, Math.max(25, x-85))}" y="128" width="170" height="26" rx="5" fill="${curCol}"/>
        <text x="${Math.min(630, Math.max(110, x))}" y="145" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d1117">${v}${M.unit} · ${isNode ? 'BƯỚC NHẢY!' : curQ.split('(')[0].trim()}</text>
      `;
      out.innerHTML = M.desc(v);
    }

    $('lab2-tabs')?.querySelectorAll('.sim-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        $('lab2-tabs').querySelectorAll('.sim-tab').forEach(b => b.classList.toggle('active', b === btn));
        const M = MODES[mode];
        lblEl.textContent = M.label;
        sl.min = M.min; sl.max = M.max; sl.value = M.init;
        draw();
      });
    });
    sl.addEventListener('input', draw);
    draw();
  }

  // ===== LAB 3: 6 CẶP PHẠM TRÙ TƯƠNG TÁC =====
  function initLab3() {
    const tabsEl = $('lab3-tabs'), svg = $('lab3-svg'), out = $('lab3-out');
    if (!tabsEl || !svg) return;
    const CATS = [
      {
        tab: '1. Riêng – Chung',
        a: 'CÁI RIÊNG', b: 'CÁI CHUNG', rel: 'Cái chung nằm TRONG cái riêng',
        def: '<b>Cái riêng</b> = 1 sự vật trọn vẹn (= Cái chung + Cái đơn nhất). <b>Cái chung</b> = thuộc tính lặp lại ở nhiều cái riêng. <b>Cái đơn nhất</b> = chỉ có ở 1 cái riêng.',
        ex: 'Mỗi sinh viên UET là 1 <i>Cái riêng</i>; đều học Triết học là <i>Cái chung</i>; dấu vân tay/MSV là <i>Cái đơn nhất</i>.',
        trap: '<b>Cái đơn nhất ↔ Cái chung</b> chuyển hóa cho nhau (sáng kiến mới ban đầu là đơn nhất → phổ biến thành chung). Đừng chọn "Cái riêng thành Cái chung"!'
      },
      {
        tab: '2. Nhân – Quả',
        a: 'NGUYÊN NHÂN', b: 'KẾT QUẢ', rel: 'Sinh ra nhau · Tác động ngược lại',
        def: '<b>Nguyên nhân</b> là sự tương tác giữa các mặt tạo ra biến đổi. <b>Kết quả</b> là biến đổi xuất hiện do nguyên nhân sinh ra.',
        ex: 'Tác động qua lại giữa việc ôn chủ động + chữa lỗi (Nguyên nhân) → Điểm cao TTM (Kết quả).',
        trap: 'Phân biệt <b>Nguyên nhân</b> (trực tiếp sinh ra KQ) với <b>Điều kiện</b> (môi trường hỗ trợ) &amp; <b>Nguyên cớ</b> (cái cớ bề ngoài). Có trước thời gian CHƯA CHẮC là nguyên nhân!'
      },
      {
        tab: '3. Tất – Ngẫu',
        a: 'TẤT NHIÊN', b: 'NGẪU NHIÊN', rel: 'Tất nhiên biểu hiện qua Ngẫu nhiên',
        def: '<b>Tất nhiên</b> do nguyên nhân bên trong, bản chất quyết định. <b>Ngẫu nhiên</b> do nguyên nhân bên ngoài, hoàn cảnh ngẫu hợp quyết định.',
        ex: 'Gieo hạt giống tốt đủ nước thì <i>tất nhiên</i> nảy mầm; ra đúng bao nhiêu lá non là <i>ngẫu nhiên</i>.',
        trap: '<b>Cả tất nhiên và ngẫu nhiên ĐỀU CÓ NGUYÊN NHÂN!</b> Phải dựa vào cái tất nhiên, nhưng luôn có phương án dự phòng cho cái ngẫu nhiên.'
      },
      {
        tab: '4. ND – HT',
        a: 'NỘI DUNG', b: 'HÌNH THỨC', rel: 'Nội dung quyết định Hình thức',
        def: '<b>Nội dung</b> = tổng thể các yếu tố, quá trình tạo nên sự vật. <b>Hình thức</b> = phương thức tồn tại, kết cấu liên kết bên trong &amp; vẻ ngoài của nội dung.',
        ex: 'Cùng 1 kiến thức Triết 3 chương (Nội dung) có thể thể hiện qua Giáo trình giấy, Slide, hoặc Web Lanos (nhiều Hình thức).',
        trap: 'Nội dung luôn <b>biến đổi trước</b>; hình thức ổn định hơn nên dễ lạc hậu → cần chủ động đổi mới hình thức phù hợp nội dung.'
      },
      {
        tab: '5. Bản chất – HT',
        a: 'BẢN CHẤT', b: 'HIỆN TƯỢNG', rel: 'Bản chất bộc lộ qua Hiện tượng',
        def: '<b>Bản chất</b> = tổng thể các mối liên hệ tất nhiên, tương đối ổn định bên trong. <b>Hiện tượng</b> = sự biểu hiện ra bên ngoài của bản chất.',
        ex: 'Khúc xạ ánh sáng làm chiếc đũa trong cốc nước trông như bị gãy (<i>Giả tượng</i> — vẫn phản ánh bản chất vật lý quang học!).',
        trap: 'Không bao giờ có bản chất "thuần túy" không bộc lộ qua hiện tượng; phải xuyên qua nhiều hiện tượng mới nắm được bản chất.'
      },
      {
        tab: '6. KN – HT',
        a: 'KHẢ NĂNG', b: 'HIỆN THỰC', rel: 'Đủ điều kiện → KN thành Hiện thực',
        def: '<b>Hiện thực</b> = cái đang tồn tại thực sự. <b>Khả năng</b> = cái chưa xảy ra nhưng sẽ xảy ra khi có đủ điều kiện thích hợp.',
        ex: 'Tài liệu + 2.232 câu quiz sẵn có tạo ra <i>khả năng</i> đạt A+; hành động học &amp; bấm làm bài biến nó thành <i>hiện thực</i>.',
        trap: 'Trong hoạt động xã hội, <b>nhân tố chủ quan (hoạt động thực tiễn con người)</b> giữ vai trò quyết định biến khả năng thành hiện thực.'
      }
    ];
    tabsEl.innerHTML = CATS.map((c, i) => `<button type="button" class="sim-tab ${i === 0 ? 'active' : ''}" data-c="${i}">${c.tab}</button>`).join('');
    function show(i) {
      const c = CATS[i];
      tabsEl.querySelectorAll('.sim-tab').forEach((b, j) => b.classList.toggle('active', j === i));
      svg.innerHTML = `
        <rect x="45" y="34" width="210" height="82" rx="10" fill="var(--bg)" stroke="var(--c2)" stroke-width="2.5"/>
        <text x="150" y="80" text-anchor="middle" font-size="15" font-weight="800" fill="var(--c2)">${c.a}</text>
        <rect x="485" y="34" width="210" height="82" rx="10" fill="var(--bg)" stroke="var(--main)" stroke-width="2.5"/>
        <text x="590" y="80" text-anchor="middle" font-size="15" font-weight="800" fill="var(--main)">${c.b}</text>
        <path d="M 258 60 Q 370 28 480 60" fill="none" stroke="var(--c2)" stroke-width="2.5"/>
        <polygon points="475,54 485,61 473,65" fill="var(--c2)"/>
        <path d="M 482 90 Q 370 122 260 90" fill="none" stroke="var(--main)" stroke-width="2.5"/>
        <polygon points="265,85 255,89 267,96" fill="var(--main)"/>
        <text x="370" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${c.rel}</text>
        <text x="370" y="142" text-anchor="middle" font-size="11" fill="var(--mut)">Thống nhất biện chứng · Tác động qua lại · Có thể chuyển hóa khi đủ điều kiện</text>
      `;
      out.innerHTML = `
        <div><b>• Khái niệm:</b> ${c.def}</div>
        <div style="margin-top:5px"><b>• Ví dụ dễ nhớ:</b> ${c.ex}</div>
        <div style="margin-top:6px;color:var(--c4)"><b>★ Bẫy trắc nghiệm TTM:</b> ${c.trap}</div>`;
    }
    tabsEl.querySelectorAll('.sim-tab').forEach(b => b.addEventListener('click', () => show(+b.dataset.c)));
    show(0);
  }

  // ===== LAB 4: ĐỘNG LỰC HÌNH THÁI KT-XH =====
  function initLab4() {
    const sL = $('l4-llsx'), sQ = $('l4-qhsx'), svg = $('l4-svg'), out = $('l4-out');
    if (!sL || !sQ || !svg) return;
    const ERAS = {
      1: { tool: 'Đồ đá thô sơ', ht: 'Cộng sản nguyên thủy', own: 'Công hữu sơ khai', kttt: 'Thị tộc · Bộ lạc (chưa có Nhà nước)' },
      2: { tool: 'Công cụ đồng/sắt thủ công', ht: 'Chiếm hữu nô lệ', own: 'Chủ nô sở hữu TLSX & nô lệ', kttt: 'Nhà nước chủ nô' },
      3: { tool: 'Cày sắt · Sức kéo động vật', ht: 'Phong kiến', own: 'Địa chủ sở hữu ruộng đất', kttt: 'Nhà nước quân chủ phong kiến' },
      4: { tool: 'Máy móc cơ khí · Đại công nghiệp', ht: 'Tư bản chủ nghĩa', own: 'Tư hữu TBCN về TLSX', kttt: 'Nhà nước tư sản · Pháp quyền tư sản' },
      5: { tool: 'Tự động hóa · AI · KHTN thành LLSX trực tiếp', ht: 'Xã hội chủ nghĩa → CSCN', own: 'Công hữu về TLSX chủ yếu', kttt: 'Nhà nước pháp quyền XHCN của nhân dân' }
    };
    const FITS = {
      1: { name: 'Lạc hậu hơn LLSX', col: 'var(--c4)', msg: 'QHSX trở thành <b>xiềng xích kìm hãm LLSX</b> → Mâu thuẫn gay gắt tất yếu dẫn tới <b>Cách mạng xã hội</b> xóa bỏ QHSX cũ, kéo theo biến đổi CSHT và KTTT!' },
      2: { name: 'Phù hợp trình độ LLSX', col: 'var(--c2)', msg: 'QHSX mở đường và <b>thúc đẩy LLSX phát triển mạnh mẽ</b>, CSHT ổn định và KTTT phát huy vai trò bảo vệ, định hướng kinh tế.' },
      3: { name: 'Vượt trước giả tạo (duy ý chí)', col: 'var(--c4)', msg: 'Cưỡng ép áp đặt QHSX vượt quá trình độ LLSX (chủ quan duy ý chí) → cũng <b>kìm hãm sản xuất</b> (bài học lịch sử trước Đổi mới 1986 ở VN!).' }
    };
    function draw() {
      const e = ERAS[+sL.value];
      const f = FITS[+sQ.value];
      $('l4-llsx-lbl').textContent = e.tool;
      $('l4-qhsx-lbl').textContent = f.name;
      $('l4-qhsx-lbl').style.color = f.col;

      svg.innerHTML = `
        <rect x="20" y="18" width="205" height="145" rx="8" fill="var(--bg)" stroke="var(--c2)" stroke-width="2.2"/>
        <text x="122" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="var(--c2)">① LỰC LƯỢNG SẢN XUẤT</text>
        <text x="122" y="68" text-anchor="middle" font-size="11.5" font-weight="700">${e.tool}</text>
        <text x="122" y="92" text-anchor="middle" font-size="10.5" fill="var(--mut)">Yếu tố động nhất:</text>
        <text x="122" y="109" text-anchor="middle" font-size="10.5" fill="var(--mut)">Công cụ lao động</text>
        <text x="122" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--main)">HTKT–XH: ${e.ht}</text>

        <line x1="226" y1="90" x2="262" y2="90" stroke="${f.col}" stroke-width="3"/>
        <polygon points="258,84 268,90 258,96" fill="${f.col}"/>

        <rect x="268" y="18" width="205" height="145" rx="8" fill="var(--bg)" stroke="${f.col}" stroke-width="2.2"/>
        <text x="370" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="${f.col}">② QHSX (= CƠ SỞ HẠ TẦNG)</text>
        <text x="370" y="68" text-anchor="middle" font-size="11" font-weight="700">${e.own}</text>
        <rect x="288" y="88" width="165" height="28" rx="5" fill="${f.col}"/>
        <text x="370" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#0d1117">${f.name}</text>
        <text x="370" y="142" text-anchor="middle" font-size="10.5" fill="var(--mut)">Sở hữu TLSX là quyết định!</text>

        <line x1="474" y1="90" x2="510" y2="90" stroke="var(--c5)" stroke-width="3"/>
        <polygon points="506,84 516,90 506,96" fill="var(--c5)"/>

        <rect x="516" y="18" width="205" height="145" rx="8" fill="var(--bg)" stroke="var(--c5)" stroke-width="2.2"/>
        <text x="618" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="var(--c5)">③ KIẾN TRÚC THƯỢNG TẦNG</text>
        <text x="618" y="72" text-anchor="middle" font-size="11" font-weight="700">${e.kttt}</text>
        <text x="618" y="100" text-anchor="middle" font-size="10.5" fill="var(--mut)">Ý thức XH + Thiết chế CT–XH</text>
        <text x="618" y="122" text-anchor="middle" font-size="10.5" fill="var(--mut)">(Nhà nước mạnh nhất!)</text>
        <text x="618" y="146" text-anchor="middle" font-size="10.5" fill="var(--c5)">Tác động ngược lại CSHT</text>
      `;
      out.innerHTML = `<b>Trạng thái hiện tại (${e.ht} · ${f.name}):</b> ${f.msg}`;
    }
    sL.addEventListener('input', draw);
    sQ.addEventListener('input', draw);
    draw();
  }

  // ===== TOPBAR & GLOBAL SHORTCUTS =====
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
  $('tb-quiz').addEventListener('click', () => { if (window.TrietQuiz) window.TrietQuiz.open(); });
  $('tb-hb').addEventListener('click', () => { if (window.TrietHandbook) window.TrietHandbook.open(); });
  $('tb-modern')?.addEventListener('click', () => { location.href = 'modern.html'; });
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
    if (e.key === 'm' || e.key === 'M') { e.preventDefault(); window.TrietQuiz?.open(); }
    else if (e.key === 'h' || e.key === 'H') { e.preventDefault(); window.TrietHandbook?.open(); }
    else if (e.key === 't' || e.key === 'T') { e.preventDefault(); $('tb-theme').click(); }
    else if (e.key === 'ArrowLeft' && currentIdx > 0) { renderLesson(currentIdx - 1); window.scrollTo(0, 0); }
    else if (e.key === 'ArrowRight' && currentIdx < LESSONS.length - 1) { renderLesson(currentIdx + 1); window.scrollTo(0, 0); }
  });

  window.TrietApp = {
    goLesson(id) {
      const idx = LESSONS.findIndex(l => l.id === id);
      if (idx >= 0) {
        renderLesson(idx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };
  window.addEventListener('triet-quiz-updated', renderMenuAndPicker);

  // Boot lesson from URL param (?lesson=b1..b9) or last opened lesson
  const params = new URLSearchParams(location.search);
  const reqLesson = params.get('lesson') || (location.hash ? location.hash.slice(1) : '') || localStorage.getItem(STORE_LAST);
  const startIdx = Math.max(0, LESSONS.findIndex(l => l.id === reqLesson));
  if (params.get('theme') === 'github-dark') document.documentElement.setAttribute('data-theme', 'github-dark');
  renderLesson(startIdx);
  if (params.get('open') === 'quiz') setTimeout(() => window.TrietQuiz?.open(), 60);
  if (params.get('open') === 'hb') setTimeout(() => window.TrietHandbook?.open(), 60);
})();
