(() => {
  const TRAPS = [
    {
      id: 't1', ch: 'CH.1', chNum: 1, lesson: 'b1',
      title: '1. Có MẤY vấn đề cơ bản của triết học?',
      body: '<b>CHỈ CÓ 1</b> vấn đề cơ bản (mối quan hệ giữa Tư duy và Tồn tại), nhưng có <b>2 MẶT</b>: Mặt 1 (Bản thể luận: VC hay YT có trước?) và Mặt 2 (Nhận thức luận: có nhận thức được thế giới không?).',
      kw: ['vấn đề cơ bản', 'bản thể luận', 'nhận thức luận', 'mặt thứ nhất', 'mặt thứ hai', 'tư duy và tồn tại', 'nhất nguyên', 'nhị nguyên', 'khả tri', 'bất khả tri', 'vật tự nó', 'cantơ', 'hium']
    },
    {
      id: 't2', ch: 'CH.1', chNum: 1, lesson: 'b1',
      title: '2. Duy tâm CHỦ QUAN vs Duy tâm KHÁCH QUAN',
      body: '• <b>Chủ quan:</b> cảm giác, tri giác, ý chí của <i>cá nhân con người</i> (Béccli, Hium).<br>• <b>Khách quan:</b> tinh thần tồn tại <i>độc lập bên ngoài con người</i> (Ý niệm – Platôn; Ý niệm tuyệt đối – Hêghen; Trời/Chúa).',
      kw: ['duy tâm', 'béccli', 'platôn', 'ý niệm', 'ý niệm tuyệt đối', 'tinh thần thế giới', 'duy vật chất phác', 'duy vật siêu hình', 'siêu hình', 'talét', 'hêraclít', 'đêmôcrít', 'đất, nước', 'ngũ hành', 'nhà triết học cổ đại']
    },
    {
      id: 't3', ch: 'CH.1', chNum: 1, lesson: 'b1',
      title: '3. Thời điểm ra đời Triết học & Trình tự Thế giới quan',
      body: '• Ra đời khoảng <b>thế kỷ VIII – VI TCN</b> (KHÔNG cùng lúc với loài người!).<br>• Trình tự thế giới quan: <b>Thần thoại → Tôn giáo → Triết học</b> (Triết học là hạt nhân lý luận).',
      kw: ['ra đời', 'thế giới quan', 'philosophia', 'darshana', 'chiêm ngưỡng', 'thông thái', 'thần thoại', 'nguồn gốc nhận thức', 'nguồn gốc xã hội', 'nô tỳ', 'đối tượng']
    },
    {
      id: 't4', ch: 'CH.1', chNum: 1, lesson: 'b2',
      title: '4. Nguồn gốc lý luận trực tiếp & 3 phát minh KHTN',
      body: '• Trực tiếp nhất: <b>Triết học cổ điển Đức</b> (kế thừa <i>PBC</i> của Hêghen + <i>CNDV</i> của Phoiơbắc).<br>• 3 phát minh KHTN: <b>Bảo toàn năng lượng · Học thuyết tế bào · Thuyết tiến hóa Đácuyn</b>.<br>• Tác phẩm đánh dấu ra đời học thuyết hoàn chỉnh: <b>Tuyên ngôn ĐCS (2/1848)</b>.',
      kw: ['cổ điển đức', 'phoiơbắc', 'hêghen', 'bảo toàn', 'tế bào', 'tiến hóa', 'đácuyn', 'tuyên ngôn', 'chức năng', 'phương pháp luận', 'tiền đề', 'mác', 'ăngghen', 'lênin', 'bước ngoặt']
    },
    {
      id: 't5', ch: 'CH.2', chNum: 2, lesson: 'b3',
      title: '5. Thuộc tính cơ bản nhất của Vật chất (Lênin)',
      body: 'Là <b>THỰC TẠI KHÁCH QUAN</b> (tồn tại bên ngoài, độc lập với cảm giác) — ĐỪNG nhầm với "có khối lượng" hay "cầm nắm được"!',
      kw: ['định nghĩa vật chất', 'thực tại khách quan', 'phạm trù vật chất', 'rơnghen', 'béc cơ ren', 'tômxơn', 'điện tử', 'phóng xạ', 'tia x', 'khủng hoảng vật lý', 'vật chất là', 'thuộc tính cơ bản', 'chủ nghĩa kinh nghiệm phê phán']
    },
    {
      id: 't6', ch: 'CH.2', chNum: 2, lesson: 'b3',
      title: '6. Vận động vs Đứng im & Không gian – Thời gian',
      body: '• <b>Vận động</b> là <i>phương thức tồn tại</i>, thuộc tính cố hữu, <b>tuyệt đối</b>. 5 hình thức thấp→cao: <b>Cơ → Lý → Hóa → Sinh → Xã hội</b>.<br>• <b>Đứng im</b> là <b>tương đối, tạm thời</b> (chỉ trong 1 quan hệ & 1 hình thức vận động).<br>• <b>Không gian (3 chiều) – Thời gian (1 chiều)</b> là <i>hình thức tồn tại</i> của vật chất.',
      kw: ['vận động', 'đứng im', 'không gian', 'thời gian', 'hình thức tồn tại', 'phương thức tồn tại', 'tính thống nhất vật chất']
    },
    {
      id: 't7', ch: 'CH.2', chNum: 2, lesson: 'b3',
      title: '7. Nguồn gốc Ý thức & Yếu tố cốt lõi nhất',
      body: '• Nguồn gốc tự nhiên (điều kiện CẦN): Bộ óc người + Thế giới khách quan.<br>• Nguồn gốc xã hội (QUYẾT ĐỊNH TRỰC TIẾP): <b>Lao động</b> (quan trọng nhất) + <b>Ngôn ngữ</b> ("vỏ vật chất của tư duy").<br>• Kết cấu Ý thức: <b>TRI THỨC</b> là yếu tố cốt lõi, quan trọng nhất!',
      kw: ['ý thức', 'bộ óc', 'phản ánh', 'ngôn ngữ', 'vỏ vật chất', 'tri thức', 'tự ý thức', 'tiềm thức', 'vô thức', 'tình cảm', 'ý chí', 'vật chất quyết định']
    },
    {
      id: 't8', ch: 'CH.2', chNum: 2, lesson: 'b4',
      title: '8. Vị trí 3 Quy luật cơ bản PBCDV (cực dễ đổi chéo!)',
      body: '• <b>Lượng – Chất:</b> chỉ ra <b>CÁCH THỨC</b> phát triển (chống Tả khuynh nóng vội & Hữu khuynh bảo thủ).<br>• <b>Mâu thuẫn:</b> là <b>HẠT NHÂN</b> PBCDV, chỉ ra <b>NGUỒN GỐC & ĐỘNG LỰC</b> (thống nhất = tương đối; đấu tranh = tuyệt đối).<br>• <b>Phủ định của phủ định:</b> chỉ ra <b>KHUYNH HƯỚNG</b> phát triển theo <b>đường xoáy ốc</b>.',
      kw: ['mối liên hệ', 'toàn diện', 'lịch sử - cụ thể', 'phát triển', 'lượng', 'chất', 'điểm nút', 'bước nhảy', 'độ', 'tả khuynh', 'hữu khuynh', 'mâu thuẫn', 'mặt đối lập', 'hạt nhân', 'phủ định', 'xoáy ốc', 'kế thừa']
    },
    {
      id: 't9', ch: 'CH.2', chNum: 2, lesson: 'b5',
      title: '9. Bẫy 6 Cặp Phạm Trù',
      body: '• <b>Cái đơn nhất ↔ Cái chung</b> chuyển hóa cho nhau (KHÔNG phải Cái riêng → Cái chung!).<br>• <b>Cả Tất nhiên & Ngẫu nhiên ĐỀU có nguyên nhân</b>.<br>• <b>Giả tượng</b> vẫn là sự biểu hiện (xuyên tạc) của bản chất.<br>• Có trước thời gian CHƯA CHẮC là nguyên nhân (phân biệt Nguyên nhân / Nguyên cớ / Điều kiện).',
      kw: ['cái riêng', 'cái chung', 'đơn nhất', 'nguyên nhân', 'kết quả', 'nguyên cớ', 'tất nhiên', 'ngẫu nhiên', 'nội dung', 'hình thức', 'bản chất', 'hiện tượng', 'giả tượng', 'khả năng', 'hiện thực']
    },
    {
      id: 't10', ch: 'CH.2', chNum: 2, lesson: 'b6',
      title: '10. Thực tiễn & 2 giai đoạn Nhận thức',
      body: '• 3 hình thức Thực tiễn: <b>Sản xuất vật chất</b> (cơ bản nhất!) · Chính trị–XH · Thực nghiệm KH.<br>• <b>Cảm tính:</b> Cảm giác → Tri giác → <b>Biểu tượng</b> (bước chuyển tiếp).<br>• <b>Lý tính:</b> Khái niệm → Phán đoán → Suy lý.<br>• <b>Thực tiễn</b> là tiêu chuẩn <b>DUY NHẤT</b> kiểm tra chân lý (vừa tuyệt đối vừa tương đối).',
      kw: ['thực tiễn', 'cảm tính', 'lý tính', 'cảm giác', 'tri giác', 'biểu tượng', 'khái niệm', 'phán đoán', 'suy lý', 'trực quan sinh động', 'tư duy trừu tượng', 'chân lý', 'tiêu chuẩn']
    },
    {
      id: 't11', ch: 'CH.3', chNum: 3, lesson: 'b7',
      title: '11. Yếu tố quyết định & động nhất trong LLSX và QHSX',
      body: '• Trong <b>LLSX</b>: <b>Người lao động</b> = quyết định nhất; <b>Công cụ lao động</b> = động nhất, cách mạng nhất.<br>• Trong <b>QHSX</b>: <b>Quan hệ sở hữu về TLSX</b> = quyết định, xuất phát, trung tâm.',
      kw: ['lực lượng sản xuất', 'llsx', 'quan hệ sản xuất', 'qhsx', 'công cụ lao động', 'tư liệu sản xuất', 'tư liệu lao động', 'đối tượng lao động', 'sở hữu', 'phương thức sản xuất', 'sản xuất vật chất']
    },
    {
      id: 't12', ch: 'CH.3', chNum: 3, lesson: 'b7',
      title: '12. Bẫy SỐ 1 Chương 3: Cơ sở hạ tầng (CSHT) là gì?',
      body: '<b>CSHT KHÔNG PHẢI đường sá, cầu cống, điện nước!</b> CSHT là toàn bộ các <b>Quan hệ sản xuất (QHSX)</b> hợp thành cơ cấu kinh tế xã hội (trong đó QHSX thống trị giữ vai trò đặc trưng).',
      kw: ['cơ sở hạ tầng', 'csht', 'tàn dư', 'mầm mống', 'cơ cấu kinh tế']
    },
    {
      id: 't13', ch: 'CH.3', chNum: 3, lesson: 'b7',
      title: '13. Kiến trúc thượng tầng (KTTT) & Bộ phận mạnh nhất',
      body: 'KTTT gồm hệ thống <b>hình thái ý thức xã hội</b> + <b>các thiết chế CT–XH tương ứng</b>. Trong đó <b>NHÀ NƯỚC</b> là bộ phận có quyền lực mạnh nhất, tác động trực tiếp nhất đến CSHT.',
      kw: ['kiến trúc thượng tầng', 'kttt', 'thiết chế']
    },
    {
      id: 't14', ch: 'CH.3', chNum: 3, lesson: 'b7',
      title: '14. Hình thái KT–XH & "Bỏ qua chế độ TBCN" ở VN',
      body: '• 3 yếu tố HTKT–XH: <b>LLSX + QHSX (CSHT) + KTTT</b>.<br>• "Bỏ qua TBCN" = bỏ qua xác lập vị trí thống trị của QHSX & KTTT TBCN, <b>NHƯNG KẾ THỪA thành tựu KHKT & quản lý</b> nhân loại đạt được dưới CNTB.',
      kw: ['hình thái kinh tế', 'htkt', 'lịch sử - tự nhiên', 'bỏ qua', 'quá độ']
    },
    {
      id: 't15', ch: 'CH.3', chNum: 3, lesson: 'b8',
      title: '15. Giai cấp & 3 Đặc trưng của Nhà nước',
      body: '• Giai cấp ra đời sâu xa do LLSX phát triển, <b>trực tiếp do chế độ TƯ HỮU về TLSX</b>.<br>• Nhà nước ra đời trực tiếp khi <b>mâu thuẫn giai cấp không thể điều hòa</b>.<br>• 3 đặc trưng Nhà nước: ① Quản lý theo <b>lãnh thổ</b>, ② <b>Bộ máy quyền lực cưỡng chế chuyên nghiệp</b>, ③ <b>Hệ thống thuế khóa</b>.',
      kw: ['giai cấp', 'đấu tranh giai cấp', 'nhà nước', 'thuế khóa', 'lãnh thổ', 'cưỡng chế', 'dân tộc', 'bộ lạc', 'thị tộc', 'chuyên chính']
    },
    {
      id: 't16', ch: 'CH.3', chNum: 3, lesson: 'b8',
      title: '16. Cách mạng XH vs Tiến hóa / Cải cách / Đảo chính',
      body: '• Vấn đề cơ bản mọi CMXH: <b>CHÍNH QUYỀN NHÀ NƯỚC</b>.<br>• <i>CMXH</i> đổi căn bản về <b>chất</b> (lật đổ chế độ cũ); <i>Tiến hóa</i> đổi dần về <b>lượng</b>; <i>Cải cách</i> sửa bộ phận trong chế độ cũ; <i>Đảo chính</i> chỉ thay nhóm cầm quyền.',
      kw: ['cách mạng xã hội', 'cmxh', 'chính quyền', 'cải cách', 'đảo chính', 'tiến hóa xã hội', 'tình thế cách mạng']
    },
    {
      id: 't17', ch: 'CH.3', chNum: 3, lesson: 'b9',
      title: '17. Tồn tại XH & 5 biểu hiện Độc lập tương đối YTXH',
      body: '• TTXH gồm 3 yếu tố: <b>Phương thức SX vật chất</b> (quyết định nhất!) · Điều kiện tự nhiên · Dân số.<br>• 5 biểu hiện độc lập tương đối của YTXH: ① Thường lạc hậu hơn TTXH, ② Có thể vượt trước (tư tưởng KH), ③ Có tính kế thừa, ④ Tác động qua lại giữa các hình thái YTXH, ⑤ Tác động trở lại TTXH.',
      kw: ['tồn tại xã hội', 'ý thức xã hội', 'tâm lý xã hội', 'hệ tư tưởng', 'độc lập tương đối', 'lạc hậu hơn', 'vượt trước', 'dân số', 'hoàn cảnh địa lý', 'hình thái ý thức', 'đạo đức', 'thẩm mỹ', 'tôn giáo', 'pháp quyền']
    },
    {
      id: 't18', ch: 'CH.3', chNum: 3, lesson: 'b9',
      title: '18. Bản chất Con người & Quần chúng nhân dân',
      body: '• Mác: <i>“Bản chất con người là <b>tổng hòa những quan hệ xã hội</b>.”</i><br>• <b>Quần chúng nhân dân</b> (nòng cốt là người lao động SX vật chất) là chủ thể <b>sáng tạo chân chính ra lịch sử</b>; lãnh tụ không thay thế được quần chúng nhưng có thể thúc đẩy hoặc kìm hãm tiến trình lịch sử.',
      kw: ['con người', 'bản chất con người', 'tổng hòa', 'quần chúng', 'vĩ nhân', 'lãnh tụ', 'cá nhân', 'tha hóa', 'giải phóng con người', 'sinh học - xã hội']
    }
  ];

  const LESSON_META = {
    b1: { id: 'b1', idx: 0, ch: 1, short: 'Bài 1 · Khái lược & Vấn đề cơ bản' },
    b2: { id: 'b2', idx: 1, ch: 1, short: 'Bài 2 · Triết học Mác–Lênin & Vai trò' },
    b3: { id: 'b3', idx: 2, ch: 2, short: 'Bài 3 · Vật chất, Ý thức & Quan hệ BC' },
    b4: { id: 'b4', idx: 3, ch: 2, short: 'Bài 4 · 2 Nguyên lý & 3 Quy luật PBCDV' },
    b5: { id: 'b5', idx: 4, ch: 2, short: 'Bài 5 · 6 Cặp Phạm Trù PBCDV' },
    b6: { id: 'b6', idx: 5, ch: 2, short: 'Bài 6 · Lý luận Nhận thức DVBC' },
    b7: { id: 'b7', idx: 6, ch: 3, short: 'Bài 7 · Học thuyết Hình thái KT–XH' },
    b8: { id: 'b8', idx: 7, ch: 3, short: 'Bài 8 · Giai cấp, Nhà nước & CMXH' },
    b9: { id: 'b9', idx: 8, ch: 3, short: 'Bài 9 · Ý thức XH & Con người' }
  };

  function norm(s) {
    return String(s || '').normalize('NFC').toLowerCase();
  }

  // Khớp câu hỏi với Bẫy TTM & Bài học gần nhất (ưu tiên cùng chương + khớp từ khóa dài)
  function matchQuestion(q) {
    if (!q) return null;
    const ansText = (q.a || []).map(i => (q.o || [])[i] || '').join(' ');
    const hay = norm(`${q.q || ''} ${q.topic || ''} ${ansText}`);
    let best = null, bestScore = 0;

    for (const t of TRAPS) {
      let score = 0;
      for (const kw of t.kw) {
        if (hay.includes(kw)) {
          // Ưu tiên cụm từ cụ thể dài hơn + thưởng điểm nếu nằm đúng chương
          score += Math.min(18, kw.length) + (kw.includes(' ') ? 4 : 0);
        }
      }
      if (score > 0 && q.ch && t.chNum === q.ch) score += 16;
      if (score > bestScore) {
        bestScore = score;
        best = t;
      }
    }

    if (best && bestScore >= 6) {
      return { trap: best, lesson: LESSON_META[best.lesson] || null };
    }
    // Fallback theo chương nếu câu không trúng từ khóa cụ thể (chỉ gợi ý bài học, không gán bẫy sai)
    const fallbackLesson = q.ch === 1 ? LESSON_META.b1 : q.ch === 2 ? LESSON_META.b3 : q.ch === 3 ? LESSON_META.b7 : null;
    return fallbackLesson ? { trap: null, lesson: fallbackLesson } : null;
  }

  function render(filter = '') {
    const list = document.getElementById('hb-list');
    if (!list) return;
    const q = norm(filter).trim();
    const items = q ? TRAPS.filter(t => norm(t.title + ' ' + t.body + ' ' + t.ch + ' ' + t.kw.join(' ')).includes(q)) : TRAPS;
    if (!items.length) {
      list.innerHTML = '<div class="mut" style="text-align:center;padding:24px">Không tìm thấy từ khóa phù hợp.</div>';
      return;
    }
    list.innerHTML = items.map(t => {
      const cls = t.ch === 'CH.1' ? 'b1' : t.ch === 'CH.2' ? 'b2' : 'b5';
      const l = LESSON_META[t.lesson];
      return `<div class="hb-card">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap">
          <span class="k ${cls}">${t.ch}</span>
          <h4 style="margin:0">${t.title}</h4>
          ${l ? `<button type="button" class="hb-jump" data-hb-lesson="${l.id}" style="margin-left:auto">📖 ${l.short}</button>` : ''}
        </div>
        <div style="line-height:1.68">${t.body}</div>
      </div>`;
    }).join('');
    list.querySelectorAll('[data-hb-lesson]').forEach(btn => {
      btn.addEventListener('click', () => {
        dlg?.close();
        const qm = document.getElementById('qm');
        if (qm?.open) qm.close();
        window.TrietApp?.goLesson(btn.dataset.hbLesson);
      });
    });
  }

  const dlg = document.getElementById('hb');
  const inp = document.getElementById('hb-search');
  document.getElementById('hb-close')?.addEventListener('click', () => dlg.close());
  dlg?.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  inp?.addEventListener('input', () => render(inp.value));

  window.TrietHandbook = {
    TRAPS,
    LESSON_META,
    match: matchQuestion,
    open(initialFilter = '') {
      if (inp) inp.value = initialFilter;
      render(initialFilter);
      dlg.showModal();
      setTimeout(() => inp?.focus(), 40);
    }
  };
})();
