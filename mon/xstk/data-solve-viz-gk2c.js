// Minh họa trực quan cho phần Giải thích XSTK — Tuần 1, 2, 3, 4.
// Phong cách phẳng: KHÔNG khung lồng nhau, KHÔNG màu neon, KHÔNG xuyên thấu.
(function () {
  'use strict';

  const C = {
    bg: '#323437', track: '#434851', line: '#6c727c',
    white: '#ffffff', light: '#d7dbe2', dark: '#192028',
    red: '#e53935', sky: '#4da6ff', sun: '#ffd166', mint: '#4cc98b'
  };
  const svgWrap = (w, h, lbl, body) => `<svg class="fl-sv-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lbl}">${body}</svg>`;
  const hbar = (l1, w1, c1, v1, l2, w2, c2, v2, note) => svgWrap(500, note ? 108 : 88, 'Biểu đồ thanh so sánh', `
    <text x="150" y="32" fill="${C.light}" font-size="11.5" font-weight="700" text-anchor="end">${l1}</text>
    <rect x="164" y="18" width="224" height="20" rx="4" fill="${C.track}"/>
    <rect x="164" y="18" width="${(224*w1).toFixed(1)}" height="20" rx="4" fill="${c1}"/>
    <text x="400" y="33" fill="${C.white}" font-size="12" font-weight="800">${v1}</text>
    <text x="150" y="68" fill="${C.white}" font-size="11.5" font-weight="700" text-anchor="end">${l2}</text>
    <rect x="164" y="54" width="224" height="20" rx="4" fill="${C.track}"/>
    <rect x="164" y="54" width="${(224*w2).toFixed(1)}" height="20" rx="4" fill="${c2}"/>
    <text x="400" y="69" fill="${C.white}" font-size="12" font-weight="800">${v2}</text>
    ${note?`<text x="250" y="96" fill="${C.light}" font-size="10.6" text-anchor="middle">${note}</text>`:''}
  `);
  const flow3 = (b1, a1, b2, a2, b3) => svgWrap(500, 92, 'Sơ đồ các bước tính', `
    <rect x="8" y="20" width="124" height="58" rx="6" fill="${b1.bg}"/>
    <text x="70" y="42" fill="${b1.tc}" font-size="10.8" font-weight="700" text-anchor="middle">${b1.k}</text>
    <text x="70" y="64" fill="${b1.tc}" font-size="${b1.fs||15.5}" font-weight="800" text-anchor="middle">${b1.v}</text>
    <line x1="136" y1="49" x2="178" y2="49" stroke="${C.white}" stroke-width="2"/>
    <polygon points="182,49 174,44 174,54" fill="${C.white}"/>
    <text x="159" y="36" fill="${C.sun}" font-size="10.5" font-weight="700" text-anchor="middle">${a1}</text>
    <rect x="186" y="20" width="128" height="58" rx="6" fill="${b2.bg}"/>
    <text x="250" y="42" fill="${b2.tc}" font-size="10.8" font-weight="700" text-anchor="middle">${b2.k}</text>
    <text x="250" y="64" fill="${b2.tc}" font-size="${b2.fs||15.5}" font-weight="800" text-anchor="middle">${b2.v}</text>
    <line x1="318" y1="49" x2="360" y2="49" stroke="${C.white}" stroke-width="2"/>
    <polygon points="364,49 356,44 356,54" fill="${C.white}"/>
    <text x="341" y="36" fill="${C.mint}" font-size="10.5" font-weight="700" text-anchor="middle">${a2}</text>
    <rect x="368" y="20" width="124" height="58" rx="6" fill="${b3.bg}"/>
    <text x="430" y="42" fill="${b3.tc}" font-size="10.8" font-weight="700" text-anchor="middle">${b3.k}</text>
    <text x="430" y="64" fill="${b3.tc}" font-size="${b3.fs||16}" font-weight="800" text-anchor="middle">${b3.v}</text>
  `);
  const pinTbl = `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
    <thead><tr><th>Mã pin</th><th>Lượt đo</th><th>Khóa ghép</th></tr></thead>
    <tbody>
      <tr><td>P1</td><td>1, 2 (2 lượt)</td><td>(P1,1), (P1,2)</td></tr>
      <tr class="sv-row-hl"><td>P2</td><td>1, 2, 3, 4 (4 lượt)</td><td class="sv-hl">(P2,1)…(P2,4)</td></tr>
      <tr><td>P3</td><td>1 (1 lượt)</td><td>(P3,1)</td></tr>
    </tbody>
  </table></div>`;

  window.XSTK_SOLVE_VIZ = Object.assign(window.XSTK_SOLVE_VIZ || {}, {
    /* ==================== TUẦN 1: DỮ LIỆU & BIẾN ==================== */
    '1.1': {
      title: 'Khóa chính tổng hợp = (Mã pin, Thứ tự lượt đo)',
      html: pinTbl + `<div class="fl-sv-note">Mỗi cặp <b>(Mã pin, Lượt)</b> xác định duy nhất 1 trong 7 hàng</div>`
    },
    '1.2': {
      title: 'Mỗi lượt đo = 1 hàng → tổng 2 + 4 + 1 = 7 hàng',
      html: svgWrap(480, 96, 'Thanh số lượt đo của 3 pin P1, P2, P3', `
        <rect x="16" y="22" width="128" height="36" rx="5" fill="${C.sky}"/>
        <rect x="148" y="22" width="256" height="36" rx="5" fill="${C.red}"/>
        <rect x="408" y="22" width="56" height="36" rx="5" fill="${C.sun}"/>
        <text x="80" y="45" fill="${C.dark}" font-size="13" font-weight="800" text-anchor="middle">P1: 2</text>
        <text x="276" y="45" fill="${C.white}" font-size="13" font-weight="800" text-anchor="middle">P2: 4 lượt</text>
        <text x="436" y="45" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">P3: 1</text>
        <text x="240" y="80" fill="${C.light}" font-size="11.2" text-anchor="middle">Tổng số hàng bảng dài = 2 + 4 + 1 = 7 hàng</text>
      `)
    },
    '1.3': {
      title: 'Trung bình theo từng pin P1 = (10 + 14) / 2 = 12 °C',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'P1 (2 lượt)', v: '10°C, 14°C', fs: 13.5 }, 'tổng',
        { bg: C.sun, tc: C.dark, k: 'Tổng nhiệt độ', v: '24 °C', fs: 15.5 }, '÷ 2',
        { bg: C.red, tc: C.white, k: 'T̄ của P1', v: '12 °C', fs: 16 }
      )
    },
    '1.4': {
      title: 'Trọng số mỗi pin trong trung bình gộp (P2 gấp 4 lần P3)',
      html: svgWrap(480, 96, 'Tỉ trọng số lượt đo của 3 pin', `
        <rect x="16" y="22" width="128" height="34" rx="5" fill="${C.sky}"/>
        <rect x="148" y="22" width="256" height="34" rx="5" fill="${C.red}"/>
        <rect x="408" y="22" width="56" height="34" rx="5" fill="${C.sun}"/>
        <text x="80" y="44" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">P1: 2/7</text>
        <text x="276" y="44" fill="${C.white}" font-size="12.5" font-weight="800" text-anchor="middle">P2: 4/7 (nặng nhất)</text>
        <text x="436" y="44" fill="${C.dark}" font-size="12" font-weight="800" text-anchor="middle">P3: 1/7</text>
        <text x="240" y="79" fill="${C.light}" font-size="10.8" text-anchor="middle">Số lượt đo không đều nên P2 chi phối trung bình gộp</text>
      `)
    },
    '1.5': {
      title: 'Kích thước DataFrame: df.shape = (số hàng, số cột) = (7, 3)',
      html: svgWrap(480, 88, 'df.shape = (7, 3)', `
        <rect x="28" y="18" width="186" height="52" rx="6" fill="${C.sky}"/>
        <text x="121" y="40" fill="${C.dark}" font-size="11" font-weight="700" text-anchor="middle">Số hàng (7 lượt đo)</text>
        <text x="121" y="60" fill="${C.dark}" font-size="17" font-weight="800" text-anchor="middle">7</text>
        <rect x="266" y="18" width="186" height="52" rx="6" fill="${C.red}"/>
        <text x="359" y="40" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">Số cột (thuộc tính)</text>
        <text x="359" y="60" fill="${C.white}" font-size="17" font-weight="800" text-anchor="middle">3</text>
        <text x="240" y="51" fill="${C.white}" font-size="18" font-weight="800" text-anchor="middle">×</text>
      `)
    },
    '1.6': {
      title: 'Phân loại biến: Mã sinh viên là biến định danh (nominal)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Đặc điểm</th><th>Mã sinh viên</th><th>Kết luận</th></tr></thead>
        <tbody>
          <tr><td>Cộng/trừ có nghĩa?</td><td class="sv-hl">✗ Không</td><td rowspan="2" class="sv-okbg"><b>Định danh (nominal)</b></td></tr>
          <tr><td>Có thứ tự lớn/nhỏ?</td><td class="sv-hl">✗ Không</td></tr>
        </tbody>
      </table></div>`
    },
    '1.7': {
      title: 'Thang Likert 1–5 là biến thứ bậc (ordinal)',
      html: svgWrap(480, 92, 'Thang mức độ hài lòng từ 1 đến 5', `
        ${[1,2,3,4,5].map((n, i) => {
          const x = 24 + i * 90;
          const col = [C.red, C.sun, C.sky, C.mint, C.white][i];
          return `<rect x="${x}" y="22" width="68" height="40" rx="6" fill="${col}"/>
            <text x="${x+34}" y="47" fill="${C.dark}" font-size="16" font-weight="800" text-anchor="middle">${n}</text>
            ${i<4?`<text x="${x+79}" y="48" fill="${C.white}" font-size="14" font-weight="700" text-anchor="middle">&lt;</text>`:''}`;
        }).join('')}
        <text x="240" y="82" fill="${C.light}" font-size="10.8" text-anchor="middle">Có thứ tự rõ ràng nhưng khoảng cách tâm lý giữa các bậc không bằng nhau</text>
      `)
    },
    '1.8': {
      title: 'Phân biệt biến rời rạc (đếm) và liên tục (đo)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Biến</th><th>Nguồn gốc</th><th>Loại</th></tr></thead>
        <tbody>
          <tr><td>Số anh chị em ruột</td><td>Phép đếm (0, 1, 2, …)</td><td class="sv-okbg"><b>Rời rạc</b></td></tr>
          <tr><td>Nhiệt độ (°C)</td><td>Phép đo (nhận giá trị thực)</td><td class="sv-errbg"><b>Liên tục</b></td></tr>
        </tbody>
      </table></div>`
    },
    '1.9': {
      title: 'Số 0 khác hoàn toàn với dữ liệu bị thiếu (NaN)',
      html: svgWrap(480, 92, 'So sánh giá trị 0 và NaN', `
        <rect x="14" y="14" width="212" height="64" rx="7" fill="${C.mint}"/>
        <text x="120" y="39" fill="${C.dark}" font-size="15" font-weight="800" text-anchor="middle">Giá trị 0</text>
        <text x="120" y="61" fill="${C.dark}" font-size="11.2" font-weight="600" text-anchor="middle">Đã trả lời: thực sự không có</text>
        <rect x="254" y="14" width="212" height="64" rx="7" fill="${C.red}"/>
        <text x="360" y="39" fill="${C.white}" font-size="15" font-weight="800" text-anchor="middle">Ô trống (NaN)</text>
        <text x="360" y="61" fill="${C.white}" font-size="11.2" font-weight="600" text-anchor="middle">Không có thông tin / bỏ trống</text>
      `)
    },
    '1.10': {
      title: 'df.dtypes chỉ báo kiểu lưu trữ máy tính, không phải loại thống kê',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Cột</th><th>dtype (pandas)</th><th>Loại thống kê thực sự</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>student_id</code></td><td><code>int64</code></td><td class="sv-hl"><b>Định danh (không tính TB)</b></td></tr>
        </tbody>
      </table></div>`
    },
    '1.11': {
      title: 'Tỉ lệ tái phạm gộp cả hai nhóm: (2 + 9) / (20 + 30) = 0.22',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Nhóm</th><th>Tái phạm</th><th>Tổng</th><th>Tỉ lệ</th></tr></thead>
        <tbody>
          <tr><td>Boot camp</td><td>2</td><td>20</td><td>10%</td></tr>
          <tr><td>Không học</td><td>9</td><td>30</td><td>30%</td></tr>
          <tr class="sv-row-hl"><th>Gộp chung</th><td><b>11</b></td><td><b>50</b></td><td class="sv-hl"><b>22% (0.22)</b></td></tr>
        </tbody>
      </table></div>`
    },
    '1.12': {
      title: 'So sánh tỉ lệ tái phạm giữa hai nhóm',
      html: hbar('Boot camp (2/20)', 0.10, C.mint, '10% (0.10)', 'Không học (9/30)', 0.30, C.red, '30% (0.30)', 'Chênh lệch quan sát = 20 điểm phần trăm')
    },
    '1.13': {
      title: 'Từ khóa "làm giảm" hàm ý kết luận nhân quả',
      html: svgWrap(480, 86, 'Tương quan khác nhân quả', `
        <rect x="14" y="16" width="206" height="54" rx="7" fill="${C.sky}"/>
        <text x="117" y="40" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">Quan sát thấy</text>
        <text x="117" y="59" fill="${C.dark}" font-size="10.8" text-anchor="middle">10% &lt; 30% (liên hệ)</text>
        <text x="240" y="49" fill="${C.red}" font-size="20" font-weight="800" text-anchor="middle">≠</text>
        <rect x="260" y="16" width="206" height="54" rx="7" fill="${C.red}"/>
        <text x="363" y="40" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">Nhân quả</text>
        <text x="363" y="59" fill="${C.white}" font-size="10.8" text-anchor="middle">"Boot camp làm giảm"</text>
      `)
    },
    '1.14': {
      title: 'Biến nhiễu (động lực tự nguyện) ảnh hưởng cả 2 biến',
      html: svgWrap(480, 128, 'Sơ đồ biến gây nhiễu động lực tự nguyện', `
        <rect x="150" y="10" width="180" height="40" rx="7" fill="${C.sun}"/>
        <text x="240" y="35" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">Động lực / ý thức (nhiễu)</text>
        <line x1="196" y1="52" x2="112" y2="80" stroke="${C.red}" stroke-width="2.5"/>
        <polygon points="106,82 117,84 113,74" fill="${C.red}"/>
        <line x1="284" y1="52" x2="368" y2="80" stroke="${C.red}" stroke-width="2.5"/>
        <polygon points="374,82 367,74 363,84" fill="${C.red}"/>
        <rect x="24" y="80" width="148" height="38" rx="7" fill="${C.sky}"/>
        <text x="98" y="104" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">Tự chọn boot camp</text>
        <rect x="308" y="80" width="148" height="38" rx="7" fill="${C.mint}"/>
        <text x="382" y="104" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">Tỉ lệ tái phạm</text>
      `)
    },
    '1.15': {
      title: 'Với biến chỉ báo 0/1: .mean() chính là tỉ lệ phần tử bằng 1',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Cột tai_pham', v: '0 hoặc 1', fs: 14.5 }, 'tổng số 1',
        { bg: C.sun, tc: C.dark, k: 'Số tái phạm', v: '11 người', fs: 14.5 }, '÷ 50',
        { bg: C.red, tc: C.white, k: '.mean()', v: '0.22 (22%)', fs: 14.5 }
      )
    },

    /* ==================== TUẦN 2: BẢNG CHÉO, PHƯƠNG SAI & NGOẠI LAI ==================== */
    '2.1': {
      title: 'P(thuê nhà | chung) = 362 / 1495 (chia theo hàng Joint)',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Joint ∩ Rent', v: '362', fs: 16 }, 'chia hàng Joint',
        { bg: C.sun, tc: C.dark, k: 'Tổng Joint', v: '1 495', fs: 15.5 }, 'tỉ lệ',
        { bg: C.red, tc: C.white, k: 'P(Rent | Joint)', v: '≈ 0.242', fs: 15 }
      )
    },
    '2.2': {
      title: 'P(chung | thuê nhà) = 362 / 3858 (chia theo cột Rent)',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Joint ∩ Rent', v: '362', fs: 16 }, 'chia cột Rent',
        { bg: C.sun, tc: C.dark, k: 'Tổng Rent', v: '3 858', fs: 15.5 }, 'tỉ lệ',
        { bg: C.red, tc: C.white, k: 'P(Joint | Rent)', v: '≈ 0.094', fs: 15 }
      )
    },
    '2.3': {
      title: 'Hồ sơ chung KHÔNG thuê nhà: 1495 − 362 = 1133',
      html: svgWrap(480, 74, 'Thanh 362 thuê nhà và 1133 không thuê nhà trong nhóm Joint', `
        <rect x="16" y="14" width="108" height="30" rx="5" fill="${C.sky}"/>
        <rect x="128" y="14" width="336" height="30" rx="5" fill="${C.red}"/>
        <text x="70" y="34" fill="${C.dark}" font-size="12" font-weight="800" text-anchor="middle">Thuê: 362</text>
        <text x="296" y="34" fill="${C.white}" font-size="12.5" font-weight="800" text-anchor="middle">Không thuê: 1 133</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">Tổng số hồ sơ chung (Joint) = 1 495</text>
      `)
    },
    '2.4': {
      title: 'Đảo chiều điều kiện làm đổi mẫu số → hai tỉ lệ khác nhau hẳn',
      html: hbar('P(thuê | chung)', 0.242/0.3, C.red, '362/1495 ≈ 0.242', 'P(chung | thuê)', 0.094/0.3, C.sky, '362/3858 ≈ 0.094', 'Cùng tử số 362 nhưng khác mẫu số!')
    },
    '2.5': {
      title: 'Cấu trúc truy xuất hàng trong bảng chéo pandas',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Lệnh pandas</th><th>Trả về</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>t.loc['Joint']</code></td><td class="sv-hl">Hàng số đếm của hồ sơ Joint</td></tr>
          <tr><td><code>t.loc['Joint'].sum()</code></td><td>Tổng hàng Joint (1 495)</td></tr>
          <tr><td><code>t['Rent']</code></td><td>Cột số đếm thuê nhà</td></tr>
        </tbody>
      </table></div>`
    },
    '2.6': {
      title: 'Trung bình gộp của A (3,4,5) và B (2,4,6) = 24 / 6 = 4 kg',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Tổng nhóm A', v: '3+4+5 = 12', fs: 13.5 }, 'cộng B',
        { bg: C.sun, tc: C.dark, k: 'Tổng cả 6 số', v: '12+12 = 24', fs: 13.5 }, '÷ 6',
        { bg: C.red, tc: C.white, k: 'Trung bình gộp', v: '4 kg', fs: 16 }
      )
    },
    '2.7': {
      title: 'Phương sai mẫu nhóm A (3, 4, 5): s_A² = (1 + 0 + 1) / 2 = 1',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>xᵢ</th><th>3</th><th>4</th><th>5</th><th>Tổng</th><th>÷ (n−1=2)</th></tr></thead>
        <tbody>
          <tr><th>(xᵢ − 4)²</th><td>1</td><td>0</td><td>1</td><td>2</td><td class="sv-hl"><b>s_A² = 1</b></td></tr>
        </tbody>
      </table></div>`
    },
    '2.8': {
      title: 'Phương sai mẫu nhóm B (2, 4, 6): s_B² = (4 + 0 + 4) / 2 = 4',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>xᵢ</th><th>2</th><th>4</th><th>6</th><th>Tổng</th><th>÷ (n−1=2)</th></tr></thead>
        <tbody>
          <tr><th>(xᵢ − 4)²</th><td>4</td><td>0</td><td>4</td><td>8</td><td class="sv-hl"><b>s_B² = 4</b></td></tr>
        </tbody>
      </table></div>`
    },
    '2.9': {
      title: 'Cùng trung bình 4 nhưng nhóm B trải rộng gấp đôi nhóm A',
      html: svgWrap(480, 108, 'Trục so sánh độ trải của nhóm A và nhóm B', `
        <line x1="60" y1="36" x2="420" y2="36" stroke="${C.line}" stroke-width="2"/>
        <line x1="180" y1="36" x2="300" y2="36" stroke="${C.mint}" stroke-width="6"/>
        <circle cx="180" cy="36" r="5" fill="${C.mint}"/><circle cx="240" cy="36" r="5" fill="${C.white}"/><circle cx="300" cy="36" r="5" fill="${C.mint}"/>
        <text x="48" y="40" fill="${C.mint}" font-size="11.5" font-weight="800" text-anchor="end">A</text>
        <text x="434" y="40" fill="${C.mint}" font-size="11" font-weight="700">s² = 1</text>
        <line x1="60" y1="74" x2="420" y2="74" stroke="${C.line}" stroke-width="2"/>
        <line x1="120" y1="74" x2="360" y2="74" stroke="${C.red}" stroke-width="6"/>
        <circle cx="120" cy="74" r="5" fill="${C.red}"/><circle cx="240" cy="74" r="5" fill="${C.white}"/><circle cx="360" cy="74" r="5" fill="${C.red}"/>
        <text x="48" y="78" fill="${C.red}" font-size="11.5" font-weight="800" text-anchor="end">B</text>
        <text x="434" y="78" fill="${C.red}" font-size="11" font-weight="700">s² = 4</text>
        <text x="120" y="98" fill="${C.light}" font-size="10.5" text-anchor="middle">2</text>
        <text x="180" y="98" fill="${C.light}" font-size="10.5" text-anchor="middle">3</text>
        <text x="240" y="98" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">4 (TB)</text>
        <text x="300" y="98" fill="${C.light}" font-size="10.5" text-anchor="middle">5</text>
        <text x="360" y="98" fill="${C.light}" font-size="10.5" text-anchor="middle">6</text>
      `)
    },
    '2.10': {
      title: 'df.groupby("nhom").kg.var(ddof=1) tính phương sai mẫu từng nhóm',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Tham số ddof</th><th>Mẫu số</th><th>Tên gọi</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>ddof=1</code></td><td><code>n − 1</code></td><td class="sv-okbg"><b>Phương sai mẫu s²</b></td></tr>
          <tr><td><code>ddof=0</code></td><td><code>n</code></td><td>Phương sai tổng thể σ²</td></tr>
        </tbody>
      </table></div>`
    },
    '2.11': {
      title: 'Đổi 83 → 100 (+17) làm trung bình tăng +17/6 ≈ +2.83',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Chênh lệch tổng', v: '100 − 83 = +17', fs: 12.5 }, 'chia đều',
        { bg: C.sun, tc: C.dark, k: 'Cỡ mẫu n', v: '6 phần tử', fs: 14 }, '17 / 6',
        { bg: C.red, tc: C.white, k: 'Δx̄ tăng', v: '≈ +2.83', fs: 15.5 }
      )
    },
    '2.12': {
      title: 'Trung vị không đổi vì chỉ giá trị lớn nhất thay đổi',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Vị trí</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
        <tbody>
          <tr><th>Giá trị</th><td>72</td><td>73</td><td class="sv-okbg"><b>78</b></td><td class="sv-okbg"><b>79</b></td><td>82</td><td class="sv-hl">100</td></tr>
        </tbody>
      </table><div class="fl-sv-note">Trung vị = (78 + 79) / 2 = <b>78.5</b> (không bị 100 kéo lệch)</div></div>`
    },
    '2.13': {
      title: 'Tứ phân vị: Q₁ = 73, Q₃ = 82 → IQR = 9',
      html: svgWrap(480, 92, 'Khoảng tứ phân vị IQR từ 73 đến 82', `
        <line x1="36" y1="50" x2="444" y2="50" stroke="${C.line}" stroke-width="2"/>
        <rect x="130" y="34" width="170" height="32" rx="4" fill="${C.sky}"/>
        <line x1="224" y1="34" x2="224" y2="66" stroke="${C.white}" stroke-width="3"/>
        <circle cx="420" cy="50" r="6" fill="${C.red}"/>
        <text x="130" y="82" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">Q₁ = 73</text>
        <text x="224" y="24" fill="${C.sun}" font-size="11" font-weight="800" text-anchor="middle">IQR = 9</text>
        <text x="300" y="82" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">Q₃ = 82</text>
        <text x="420" y="82" fill="${C.red}" font-size="11" font-weight="800" text-anchor="middle">100 (ngoại lai)</text>
      `)
    },
    '2.14': {
      title: 'Rào trên Tukey: Q₃ + 1.5 × IQR = 82 + 13.5 = 95.5',
      html: svgWrap(480, 88, 'So sánh giá trị 100 với rào trên 95.5', `
        <line x1="36" y1="50" x2="444" y2="50" stroke="${C.line}" stroke-width="2"/>
        <line x1="340" y1="24" x2="340" y2="66" stroke="${C.sun}" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle cx="418" cy="50" r="6.5" fill="${C.red}"/>
        <text x="340" y="18" fill="${C.sun}" font-size="11" font-weight="800" text-anchor="middle">Rào trên = 95.5</text>
        <text x="418" y="74" fill="${C.red}" font-size="11.5" font-weight="800" text-anchor="middle">100 (&gt; 95.5)</text>
        <text x="180" y="40" fill="${C.mint}" font-size="11.5" font-weight="700" text-anchor="middle">Miền bình thường</text>
      `)
    },
    '2.15': {
      title: 'Hiệu trung vị np.median(y) − np.median(x) = 0',
      html: hbar('Trung vị mẫu cũ x', 0.85, C.sky, '78.5', 'Trung vị mẫu mới y', 0.85, C.mint, '78.5 (Δ = 0)', 'Trung vị bền vững với ngoại lai 100')
    },

    /* ==================== TUẦN 3: BIỂU ĐỒ & GỘP NHÓM ==================== */
    '3.1': {
      title: 'Tỉ số thực từ gốc 0: Adelie (35) / Chinstrap (15) = 7/3 ≈ 2.33',
      html: hbar('Chinstrap', 15/35, C.sky, '15 con', 'Adelie', 1.0, C.mint, '35 con (×2.33)', 'Gấp 2.33 lần khi bắt đầu từ gốc 0')
    },
    '3.2': {
      title: 'Cắt đáy trục y ở 10 phóng đại tỉ số giả lên 25 / 5 = 5 lần',
      html: hbar('Tỉ số thực (gốc 0)', 2.33/5, C.mint, '2.33× (35/15)', 'Tỉ số giả (gốc 10)', 1.0, C.red, '5.00× (25/5)', 'Cắt trục làm sai lệch nhận thức thị giác!')
    },
    '3.3': {
      title: 'Giải phương trình đáy cắt b để tỉ số nhìn thấy đúng bằng 3',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Phương trình', v: '35−b = 3(15−b)', fs: 11.5 }, 'khai triển',
        { bg: C.sun, tc: C.dark, k: 'Rút gọn', v: '2b = 10', fs: 15 }, '÷ 2',
        { bg: C.red, tc: C.white, k: 'Đáy cắt b', v: 'b = 5', fs: 16 }
      )
    },
    '3.4': {
      title: 'Cắt 10 đơn vị làm cột nhỏ mất phần trăm nhiều hơn cột lớn',
      html: hbar('Adelie (10/35)', 10/35, C.sky, 'Mất 28.6%', 'Chinstrap (10/15)', 10/15, C.red, 'Mất 66.7%', 'Cột càng nhỏ bị thiệt tỉ lệ càng nặng khi cắt trục')
    },
    '3.5': {
      title: 'plt.ylim(0, 40) khôi phục đúng tỉ lệ chiều cao 35 : 15',
      html: svgWrap(480, 108, 'Hai cột Adelie 35 và Chinstrap 15 bắt đầu từ y=0', `
        <line x1="60" y1="84" x2="420" y2="84" stroke="${C.white}" stroke-width="1.8"/>
        <rect x="132" y="24" width="74" height="60" rx="4" fill="${C.mint}"/>
        <rect x="274" y="58.3" width="74" height="25.7" rx="4" fill="${C.sky}"/>
        <text x="169" y="18" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">35</text>
        <text x="311" y="52" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">15</text>
        <text x="169" y="100" fill="${C.light}" font-size="11" font-weight="700" text-anchor="middle">Adelie</text>
        <text x="311" y="100" fill="${C.light}" font-size="11" font-weight="700" text-anchor="middle">Chinstrap</text>
        <text x="48" y="88" fill="${C.sun}" font-size="10.5" font-weight="800" text-anchor="end">y=0</text>
      `)
    },
    '3.6': {
      title: 'Ánh xạ 3 biến: x = bill, y = mass, màu/hình = species',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Biến dữ liệu</th><th>Loại biến</th><th>Kênh đồ họa tối ưu</th></tr></thead>
        <tbody>
          <tr><td>Chiều dài mỏ</td><td>Định lượng</td><td>Trục hoành (x)</td></tr>
          <tr><td>Cân nặng</td><td>Định lượng</td><td>Trục tung (y)</td></tr>
          <tr class="sv-row-hl"><td>Loài chim</td><td>Phân loại</td><td class="sv-okbg">Màu / hình dấu</td></tr>
        </tbody>
      </table></div>`
    },
    '3.7': {
      title: 'Trung bình chiều dài mỏ Adelie: (39.1 + 39.5) / 2 = 39.3 mm',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: '2 số đo Adelie', v: '39.1, 39.5', fs: 13.5 }, 'cộng',
        { bg: C.sun, tc: C.dark, k: 'Tổng', v: '78.6 mm', fs: 14.5 }, '÷ 2',
        { bg: C.red, tc: C.white, k: 'Trung bình', v: '39.3 mm', fs: 15 }
      )
    },
    '3.8': {
      title: 'Trung bình cân nặng Gentoo: (4500 + 5700) / 2 = 5100 g',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: '2 số đo Gentoo', v: '4500, 5700', fs: 13 }, 'cộng',
        { bg: C.sun, tc: C.dark, k: 'Tổng', v: '10 200 g', fs: 14.5 }, '÷ 2',
        { bg: C.red, tc: C.white, k: 'Trung bình', v: '5 100 g', fs: 15 }
      )
    },
    '3.9': {
      title: 'Chỉ 2 điểm mỗi loài không đủ bằng chứng vẽ đường xu hướng tin cậy',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Vấn đề</th><th>Nguyên nhân</th></tr></thead>
        <tbody>
          <tr><td>Không thể kiểm chứng độ cong</td><td>2 điểm luôn vẽ được 1 đường thẳng</td></tr>
          <tr class="sv-row-hl"><td>Không đánh giá được sai số</td><td class="sv-hl">Thiếu bậc tự do (n − 2 = 0)</td></tr>
        </tbody>
      </table></div>`
    },
    '3.10': {
      title: 'Ánh xạ tham số vẽ scatter: shape="species"',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Tham số</th><th>Cột dữ liệu</th><th>Vai trò</th></tr></thead>
        <tbody>
          <tr><td><code>x='bill'</code></td><td>Chiều dài mỏ</td><td>Trục ngang</td></tr>
          <tr><td><code>y='mass'</code></td><td>Cân nặng</td><td>Trục dọc</td></tr>
          <tr class="sv-row-hl"><td><code>shape='species'</code></td><td>Loài chim</td><td class="sv-hl">Hình dạng điểm</td></tr>
        </tbody>
      </table></div>`
    },
    '3.11': {
      title: 'Tỉ lệ chim nặng > 4000 g trên toàn mẫu: 172 / 342 ≈ 50.3%',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Loài</th><th>&gt; 4000 g</th><th>Tổng loài</th><th>Tỉ lệ</th></tr></thead>
        <tbody>
          <tr><td>Adelie</td><td>35</td><td>151</td><td>23.2%</td></tr>
          <tr><td>Chinstrap</td><td>15</td><td>68</td><td>22.1%</td></tr>
          <tr><td>Gentoo</td><td>122</td><td>123</td><td class="sv-okbg">99.2%</td></tr>
          <tr class="sv-row-hl"><th>Gộp chung</th><td><b>172</b></td><td><b>342</b></td><td class="sv-hl"><b>50.3%</b></td></tr>
        </tbody>
      </table></div>`
    },
    '3.12': {
      title: 'Bỏ Gentoo: tỉ lệ tụt mạnh từ 50.3% xuống 22.8% (50 / 219)',
      html: hbar('Có Gentoo (172/342)', 0.503, C.red, '50.3%', 'Bỏ Gentoo (50/219)', 0.228, C.sky, '22.8%', 'Gentoo kéo vọt tỉ lệ gộp do có tới 122/123 con nặng > 4000 g')
    },
    '3.13': {
      title: 'Trong 172 con > 4000 g, Gentoo chiếm 122 / 172 ≈ 70.9%',
      html: svgWrap(480, 74, 'Thành phần loài trong nhóm >4000g', `
        <rect x="16" y="14" width="318" height="30" rx="5" fill="${C.red}"/>
        <rect x="338" y="14" width="126" height="30" rx="5" fill="${C.sky}"/>
        <text x="175" y="34" fill="${C.white}" font-size="12.5" font-weight="800" text-anchor="middle">Gentoo: 122 (70.9%)</text>
        <text x="401" y="34" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">A+C: 50</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">P(Gentoo | nặng &gt; 4000 g) = 122 / 172 ≈ 0.709</text>
      `)
    },
    '3.14': {
      title: 'Trung bình cộng không trọng số khác tỉ lệ gộp khi cỡ nhóm lệch nhau',
      html: hbar('TB 3 tỉ lệ (đều)', 0.481, C.sun, '48.1%', 'Tỉ lệ gộp (172/342)', 0.503, C.red, '50.3%', 'Cỡ mẫu 151, 68, 123 khác nhau nên 2 số này khác nhau')
    },
    '3.15': {
      title: 'df.groupby("species").H.mean() trả về 3 tỉ lệ theo loài',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>species</th><th>Adelie</th><th>Chinstrap</th><th>Gentoo</th></tr></thead>
        <tbody>
          <tr><th><code>.H.mean()</code></th><td>0.232</td><td>0.221</td><td class="sv-okbg"><b>0.992</b></td></tr>
        </tbody>
      </table></div>`
    },

    /* ==================== TUẦN 4: HỒI QUY OLS & TƯƠNG TÁC ==================== */
    '4.1': {
      title: 'Tổng tích độ lệch S_xy = 16 quanh tâm (x̄ = 21, ȳ = 37)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>x</th><th>y</th><th>x − 21</th><th>y − 37</th><th>Tích</th></tr></thead>
        <tbody>
          <tr><td>22</td><td>42</td><td>+1</td><td>+5</td><td>+5</td></tr>
          <tr><td>20</td><td>34</td><td>−1</td><td>−3</td><td>+3</td></tr>
          <tr><td>20</td><td>32</td><td>−1</td><td>−5</td><td>+5</td></tr>
          <tr><td>22</td><td>40</td><td>+1</td><td>+3</td><td>+3</td></tr>
          <tr class="sv-row-hl"><th colspan="4">S_xy = Σ(x−x̄)(y−ȳ)</th><td class="sv-hl"><b>+16</b></td></tr>
        </tbody>
      </table></div>`
    },
    '4.2': {
      title: 'Hệ số góc OLS: β̂₁ = S_xy / S_xx = 16 / 4 = 4',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'S_xy', v: '16', fs: 16 }, '÷ S_xx',
        { bg: C.sun, tc: C.dark, k: 'S_xx = 1+1+1+1', v: '4', fs: 16 }, '16 / 4',
        { bg: C.red, tc: C.white, k: 'Độ dốc β̂₁', v: '4', fs: 17 }
      )
    },
    '4.3': {
      title: 'Hệ số chặn OLS: β̂₀ = ȳ − β̂₁·x̄ = 37 − 4×21 = −47',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Tâm ȳ', v: '37', fs: 16 }, '− β̂₁·x̄',
        { bg: C.sun, tc: C.dark, k: '4 × 21', v: '84', fs: 16 }, '37 − 84',
        { bg: C.red, tc: C.white, k: 'Hệ số chặn β̂₀', v: '−47', fs: 16 }
      )
    },
    '4.4': {
      title: 'Ý nghĩa độ dốc β̂₁ = 4: x tăng 1 → ŷ tăng 4',
      html: svgWrap(480, 96, 'Minh họa độ dốc 4', `
        <line x1="60" y1="74" x2="400" y2="26" stroke="${C.red}" stroke-width="3"/>
        <line x1="160" y1="60" x2="290" y2="60" stroke="${C.sun}" stroke-width="2.2" stroke-dasharray="4 3"/>
        <line x1="290" y1="60" x2="290" y2="41.7" stroke="${C.mint}" stroke-width="2.8"/>
        <circle cx="160" cy="60" r="4.5" fill="${C.white}"/>
        <circle cx="290" cy="41.7" r="4.5" fill="${C.white}"/>
        <text x="225" y="76" fill="${C.sun}" font-size="11.5" font-weight="800" text-anchor="middle">Δx = +1</text>
        <text x="334" y="54" fill="${C.mint}" font-size="11.5" font-weight="800">Δŷ = +4</text>
      `)
    },
    '4.5': {
      title: 'Thứ tự đầu ra np.polyfit(x, y, 1) = [độ dốc, hệ số chặn]',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Vị trí</th><th>Ý nghĩa</th><th>Giá trị</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td>Phần tử <code>[0]</code></td><td>Hệ số góc <code>a</code> (bậc cao trước)</td><td class="sv-hl"><b>4</b></td></tr>
          <tr><td>Phần tử <code>[1]</code></td><td>Hệ số chặn <code>b</code></td><td><b>−47</b></td></tr>
        </tbody>
      </table></div>`
    },
    '4.6': {
      title: 'Độ dốc sách bìa cứng qua (1, 4) và (3, 8) bằng 2',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Δy = 8 − 4', v: '4', fs: 16 }, '÷ Δx',
        { bg: C.sun, tc: C.dark, k: 'Δx = 3 − 1', v: '2', fs: 16 }, '4 / 2',
        { bg: C.red, tc: C.white, k: 'Độ dốc cứng', v: 'b = 2', fs: 15.5 }
      )
    },
    '4.7': {
      title: 'So sánh 2 đường thẳng: bìa cứng (2 + 2x) và bìa mềm (1 + x)',
      html: svgWrap(480, 128, 'Hai đường thẳng khác độ dốc', `
        <line x1="60" y1="104" x2="420" y2="104" stroke="${C.line}" stroke-width="1.6"/>
        <line x1="90" y1="72" x2="350" y2="20" stroke="${C.red}" stroke-width="3"/>
        <line x1="90" y1="88" x2="350" y2="62" stroke="${C.sky}" stroke-width="3"/>
        <circle cx="90" cy="72" r="4.5" fill="${C.white}"/><circle cx="350" cy="20" r="4.5" fill="${C.white}"/>
        <circle cx="90" cy="88" r="4.5" fill="${C.sun}"/><circle cx="350" cy="62" r="4.5" fill="${C.sun}"/>
        <text x="364" y="25" fill="${C.red}" font-size="11.2" font-weight="800">Bìa cứng: 2 + 2x</text>
        <text x="364" y="67" fill="${C.sky}" font-size="11.2" font-weight="800">Bìa mềm: 1 + x</text>
        <text x="240" y="120" fill="${C.light}" font-size="10.4" text-anchor="middle">Hai đường không song song (độ dốc 2 ≠ 1)</text>
      `)
    },
    '4.8': {
      title: 'Hệ số tương tác d = (độ dốc I=1) − (độ dốc I=0)',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Bìa cứng (I=0)', v: 'b = 2', fs: 15 }, 'so sánh',
        { bg: C.sun, tc: C.dark, k: 'Bìa mềm (I=1)', v: 'b+d = 1', fs: 14.5 }, '1 − 2',
        { bg: C.red, tc: C.white, k: 'Tương tác d', v: 'd = −1', fs: 15.5 }
      )
    },
    '4.9': {
      title: 'Phải có số hạng tương tác I·x vì 2 đường không song song',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Mô hình</th><th>Độ dốc I=0</th><th>Độ dốc I=1</th><th>Khớp?</th></tr></thead>
        <tbody>
          <tr><td><code>a + bx + cI</code></td><td>b</td><td>b (ép song song)</td><td class="sv-hl">✗ Sai</td></tr>
          <tr class="sv-row-hl"><td><code>a + bx + cI + dI·x</code></td><td>2</td><td>2 + (−1) = 1</td><td class="sv-okbg">✓ Khớp</td></tr>
        </tbody>
      </table></div>`
    },
    '4.10': {
      title: 'Thay I = 1 vào y = 2 + 2x − I − I·x → y = 1 + x',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Hằng số', v: '2 − 1 = 1', fs: 14 }, '+',
        { bg: C.sun, tc: C.dark, k: 'Hệ số của x', v: '2 − 1 = 1', fs: 14 }, 'ghép',
        { bg: C.red, tc: C.white, k: 'Bìa mềm (I=1)', v: 'y = 1 + x', fs: 14.5 }
      )
    },
    '4.11': {
      title: 'Bảng 5 điểm đối xứng y = 180 + x² → ȳ = 182',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>x</th><th>−2</th><th>−1</th><th>0</th><th>1</th><th>2</th><th>TB ȳ</th></tr></thead>
        <tbody>
          <tr><th>y = 180+x²</th><td>184</td><td>181</td><td>180</td><td>181</td><td>184</td><td class="sv-hl"><b>182</b></td></tr>
        </tbody>
      </table></div>`
    },
    '4.12': {
      title: 'S_xy = 0 do đối xứng trái–phải hoàn hảo',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>x</th><th>−2</th><th>−1</th><th>0</th><th>1</th><th>2</th><th>Tổng S_xy</th></tr></thead>
        <tbody>
          <tr><th>x·(y−182)</th><td class="sv-errbg">−4</td><td class="sv-okbg">+1</td><td>0</td><td class="sv-errbg">−1</td><td class="sv-okbg">+4</td><td class="sv-hl"><b>0</b></td></tr>
        </tbody>
      </table></div>`
    },
    '4.13': {
      title: 'Đường OLS nằm ngang y = 182 vì S_xy = 0',
      html: svgWrap(500, 124, 'Parabol y=180+x^2 và đường OLS ngang y=182', `
        <line x1="48" y1="100" x2="404" y2="100" stroke="${C.line}" stroke-width="1.5"/>
        <line x1="68" y1="54" x2="388" y2="54" stroke="${C.red}" stroke-width="2.6" stroke-dasharray="5 3"/>
        <path d="M 88 24 Q 228 144 368 24" fill="none" stroke="${C.sky}" stroke-width="2.5"/>
        <circle cx="88" cy="24" r="4.5" fill="${C.sun}"/>
        <circle cx="158" cy="69" r="4.5" fill="${C.sun}"/>
        <circle cx="228" cy="84" r="4.5" fill="${C.sun}"/>
        <circle cx="298" cy="69" r="4.5" fill="${C.sun}"/>
        <circle cx="368" cy="24" r="4.5" fill="${C.sun}"/>
        <text x="396" y="58" fill="${C.red}" font-size="11" font-weight="800">OLS: y = 182</text>
        <text x="228" y="116" fill="${C.light}" font-size="10.4" text-anchor="middle">Liên hệ cong rõ rệt nhưng tương quan tuyến tính r = 0</text>
      `)
    },
    '4.14': {
      title: 'r = 0 KHÔNG có nghĩa X và Y độc lập',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Nhận xét</th><th>Đúng?</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td>Không có liên hệ <b>tuyến tính</b> (r = 0)</td><td class="sv-okbg">✓ Đúng</td></tr>
          <tr><td>X và Y độc lập hoàn toàn</td><td class="sv-hl">✗ Sai (y = 180 + x²)</td></tr>
        </tbody>
      </table></div>`
    },
    '4.15': {
      title: 'Đoạn code vẽ đường cong chữ U cùng đường hồi quy ngang y = 182',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Lệnh Python</th><th>Kết quả</th></tr></thead>
        <tbody>
          <tr><td><code>x = np.arange(-2, 3)</code></td><td><code>[-2, -1, 0, 1, 2]</code></td></tr>
          <tr><td><code>y = 180 + x**2</code></td><td><code>[184, 181, 180, 181, 184]</code></td></tr>
          <tr class="sv-row-hl"><td>Đường OLS</td><td class="sv-hl"><b>y = 182 (hệ số góc 0)</b></td></tr>
        </tbody>
      </table></div>`
    }
  });
})();
