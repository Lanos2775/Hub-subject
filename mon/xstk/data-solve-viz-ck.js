// Minh họa trực quan cho phần Giải thích XSTK — Tuần 13 & Tuần 15 (Cuối kỳ).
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

  window.XSTK_SOLVE_VIZ = Object.assign(window.XSTK_SOLVE_VIZ || {}, {
    /* ==================== TUẦN 13: THỰC NGHIỆM, A/B & DỊCH TỄ ==================== */
    '13.1': {
      title: 'Gán ngẫu nhiên cân bằng: 20 người chia đều 10 / 10',
      html: svgWrap(480, 90, 'Chia đều 20 người thành 2 nhóm 10 người', `
        <rect x="16" y="16" width="212" height="58" rx="7" fill="${C.red}"/>
        <text x="122" y="40" fill="${C.white}" font-size="12" font-weight="800" text-anchor="middle">Nhóm điều trị</text>
        <text x="122" y="61" fill="${C.white}" font-size="15" font-weight="800" text-anchor="middle">n₁ = 10 người</text>
        <rect x="252" y="16" width="212" height="58" rx="7" fill="${C.sky}"/>
        <text x="358" y="40" fill="${C.dark}" font-size="12" font-weight="800" text-anchor="middle">Nhóm đối chứng</text>
        <text x="358" y="61" fill="${C.dark}" font-size="15" font-weight="800" text-anchor="middle">n₂ = 10 người</text>
      `)
    },
    '13.2': {
      title: 'Chọn mẫu ngẫu nhiên (không gán nhóm) → mạnh về suy rộng',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Yếu tố</th><th>Có?</th><th>Ý nghĩa</th></tr></thead>
        <tbody>
          <tr><td>Chọn mẫu ngẫu nhiên</td><td class="sv-okbg">✓ Có</td><td>Suy rộng cho tổng thể</td></tr>
          <tr class="sv-row-hl"><td>Gán nhóm ngẫu nhiên</td><td class="sv-hl">✗ Không</td><td>Không chứng minh nhân quả</td></tr>
        </tbody>
      </table></div>`
    },
    '13.3': {
      title: 'Ma trận 2 mục tiêu: suy rộng vs nhân quả',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Mục tiêu</th><th>Cơ chế bắt buộc</th></tr></thead>
        <tbody>
          <tr><td>Suy rộng cho tổng thể đích</td><td class="sv-okbg"><b>Chọn mẫu ngẫu nhiên</b></td></tr>
          <tr class="sv-row-hl"><td>Kết luận nhân quả</td><td class="sv-hl"><b>Gán nhóm ngẫu nhiên</b></td></tr>
        </tbody>
      </table></div>`
    },
    '13.4': {
      title: 'Quy trình 2 bước của nghiên cứu tình nguyện + gán ngẫu nhiên',
      html: flow3(
        { bg: C.sun, tc: C.dark, k: 'Tổng thể', v: 'Tự nguyện', fs: 13.5 }, 'không NN',
        { bg: C.sky, tc: C.dark, k: 'Mẫu nghiên cứu', v: 'Gán nhóm NN', fs: 12.5 }, 'bảo vệ',
        { bg: C.mint, tc: C.dark, k: 'Kết luận', v: 'Nhân quả ✓', fs: 13.5 }
      )
    },
    '13.5': {
      title: 'rng.permutation(ids)[:10] xáo trộn và chọn 10 người điều trị',
      html: svgWrap(480, 88, 'Xáo trộn ids rồi chia đôi 10/10', `
        <rect x="16" y="18" width="128" height="52" rx="6" fill="${C.sun}"/>
        <text x="80" y="40" fill="${C.dark}" font-size="11" font-weight="800" text-anchor="middle">20 mã ids</text>
        <text x="80" y="59" fill="${C.dark}" font-size="10.2" text-anchor="middle">permutation()</text>
        <text x="164" y="50" fill="${C.white}" font-size="18" text-anchor="middle">→</text>
        <rect x="184" y="18" width="134" height="52" rx="6" fill="${C.red}"/>
        <text x="251" y="40" fill="${C.white}" font-size="11" font-weight="800" text-anchor="middle">[:10]</text>
        <text x="251" y="59" fill="${C.white}" font-size="10.2" text-anchor="middle">Điều trị (10)</text>
        <rect x="330" y="18" width="134" height="52" rx="6" fill="${C.sky}"/>
        <text x="397" y="40" fill="${C.dark}" font-size="11" font-weight="800" text-anchor="middle">[10:]</text>
        <text x="397" y="59" fill="${C.dark}" font-size="10.2" text-anchor="middle">Đối chứng (10)</text>
      `)
    },
    '13.6': {
      title: 'Trong tầng ≤ 65 tuổi: huyết áp mới (130) − cũ (138) = −8 mmHg',
      html: hbar('Thuốc cũ (n=50)', 138/150, C.sky, '138 mmHg', 'Thuốc mới (n=50)', 130/150, C.mint, '130 (−8)', 'Hiệu trong tầng ≤ 65 tuổi là −8 mmHg')
    },
    '13.7': {
      title: 'Tỉ lệ người > 65 tuổi trong nhóm thuốc cũ: 40 / 90 ≈ 44.4%',
      html: svgWrap(480, 74, 'Thành phần tuổi trong 90 người dùng thuốc cũ', `
        <rect x="16" y="14" width="248" height="30" rx="5" fill="${C.sky}"/>
        <rect x="268" y="14" width="196" height="30" rx="5" fill="${C.red}"/>
        <text x="140" y="34" fill="${C.dark}" font-size="12" font-weight="800" text-anchor="middle">≤ 65 tuổi: 50</text>
        <text x="366" y="34" fill="${C.white}" font-size="12" font-weight="800" text-anchor="middle">&gt; 65 tuổi: 40 (44.4%)</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">Tổng nhóm thuốc cũ = 50 + 40 = 90 người</text>
      `)
    },
    '13.8': {
      title: 'Bảng cỡ mẫu theo tầng tuổi × loại thuốc (lộ ô 0)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Tầng tuổi</th><th>Thuốc mới</th><th>Thuốc cũ</th><th>Chồng lấn?</th></tr></thead>
        <tbody>
          <tr><th>≤ 65 tuổi</th><td>50</td><td>50</td><td class="sv-okbg">✓ Đủ</td></tr>
          <tr class="sv-row-hl"><th>&gt; 65 tuổi</th><td class="sv-hl"><b>0</b></td><td>40</td><td class="sv-hl">✗ Vi phạm</td></tr>
        </tbody>
      </table></div>`
    },
    '13.9': {
      title: 'Thiếu dữ liệu thuốc mới ở tầng > 65 tuổi → không ước lượng được ATE chung',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Tầng</th><th>Mới</th><th>Cũ</th><th>Ước lượng Δ?</th></tr></thead>
        <tbody>
          <tr><td>≤ 65 tuổi</td><td>130</td><td>138</td><td class="sv-okbg">−8 mmHg</td></tr>
          <tr class="sv-row-hl"><td>&gt; 65 tuổi</td><td class="sv-hl">? (0 người)</td><td>150</td><td class="sv-hl">Không tính được</td></tr>
        </tbody>
      </table></div>`
    },
    '13.10': {
      title: 'pd.crosstab(df.tuoi_nhom, df.thuoc) làm lộ ngay ô 0',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>tuoi_nhom \\ thuoc</th><th>mới</th><th>cũ</th></tr></thead>
        <tbody>
          <tr><th>≤ 65</th><td>50</td><td>50</td></tr>
          <tr class="sv-row-hl"><th>&gt; 65</th><td class="sv-hl"><b>0</b></td><td>40</td></tr>
        </tbody>
      </table></div>`
    },
    '13.11': {
      title: 'Hiệu điều trị ở khối thấp: 60 − 62 = −2',
      html: hbar('Cũ (khối thấp)', 62/80, C.sky, '62', 'Mới (khối thấp)', 60/80, C.red, '60 (−2)', 'Ở khối thấp, phương pháp mới lại cho điểm thấp hơn 2')
    },
    '13.12': {
      title: 'ATE gộp có trọng số theo cỡ khối (30, 50, 20)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Khối</th><th>Mới</th><th>Cũ</th><th>Δₖ</th><th>Trọng số wₖ</th></tr></thead>
        <tbody>
          <tr><td>Cao</td><td>78</td><td>72</td><td>+6</td><td>30%</td></tr>
          <tr><td>Vừa</td><td>72</td><td>68</td><td>+4</td><td>50%</td></tr>
          <tr><td>Thấp</td><td>60</td><td>62</td><td>−2</td><td>20%</td></tr>
          <tr class="sv-row-hl"><th colspan="4">ATE = 0.3(6)+0.5(4)+0.2(−2)</th><td class="sv-okbg"><b>+3.4</b></td></tr>
        </tbody>
      </table></div>`
    },
    '13.13': {
      title: 'So sánh trung bình đều (1/3) và trung bình theo trọng số khối',
      html: hbar('TB đều (6+4−2)/3', 2.67/4, C.sun, '2.67', 'TB trọng số khối', 3.4/4, C.red, '3.40', 'Khác nhau vì tỉ lệ 3 khối là 30% / 50% / 20% chứ không đều')
    },
    '13.14': {
      title: 'ATE chuẩn hóa theo quần thể đích mới: w = (50%, 30%, 20%)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Khối</th><th>Δₖ</th><th>w mới</th><th>wₖ · Δₖ</th></tr></thead>
        <tbody>
          <tr><td>Cao</td><td>+6</td><td>0.5</td><td>+3.0</td></tr>
          <tr><td>Vừa</td><td>+4</td><td>0.3</td><td>+1.2</td></tr>
          <tr><td>Thấp</td><td>−2</td><td>0.2</td><td>−0.4</td></tr>
          <tr class="sv-row-hl"><th colspan="3">ATE quần thể đích</th><td class="sv-hl"><b>+3.8</b></td></tr>
        </tbody>
      </table></div>`
    },
    '13.15': {
      title: 'Chuẩn hóa mảng trọng số: w / w.sum() = [0.3, 0.5, 0.2]',
      html: svgWrap(480, 74, 'Thanh chuẩn hóa trọng số 3, 5, 2 thành 30%, 50%, 20%', `
        <rect x="16" y="14" width="132" height="32" rx="5" fill="${C.sky}"/>
        <rect x="152" y="14" width="220" height="32" rx="5" fill="${C.mint}"/>
        <rect x="376" y="14" width="88" height="32" rx="5" fill="${C.sun}"/>
        <text x="82" y="35" fill="${C.dark}" font-size="12" font-weight="800" text-anchor="middle">0.3 (30%)</text>
        <text x="262" y="35" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">0.5 (50%)</text>
        <text x="420" y="35" fill="${C.dark}" font-size="12" font-weight="800" text-anchor="middle">0.2</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">Chia cho tổng 3 + 5 + 2 = 10 để tổng trọng số = 1</text>
      `)
    },
    '13.16': {
      title: 'Thử nghiệm A/B: p̂_B (10.5%) − p̂_A (7.5%) = +3.0%',
      html: hbar('Nhóm A (90/1200)', 0.075/0.12, C.sky, '7.5%', 'Nhóm B (126/1200)', 0.105/0.12, C.red, '10.5% (+3.0%)', 'Chênh lệch tỉ lệ chuyển đổi = 0.03 (3 điểm phần trăm)')
    },
    '13.17': {
      title: 'Tỉ lệ gộp dưới H₀: p̂_pool = (90 + 126) / 2400 = 0.09',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Tổng chuyển đổi', v: '90+126 = 216', fs: 12.5 }, '÷ tổng n',
        { bg: C.sun, tc: C.dark, k: 'Tổng người dùng', v: '2 400', fs: 15 }, '216 / 2400',
        { bg: C.red, tc: C.white, k: 'p̂ gộp (H₀)', v: '0.09 (9%)', fs: 14.5 }
      )
    },
    '13.18': {
      title: 'Thống kê z kiểm định hai tỉ lệ: z ≈ 2.57',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Hiệu p̂_B − p̂_A', v: '0.03', fs: 15.5 }, '÷ SE_gộp',
        { bg: C.sun, tc: C.dark, k: 'SE_gộp (H₀)', v: '0.01168', fs: 14 }, '0.03/0.01168',
        { bg: C.red, tc: C.white, k: 'Thống kê z', v: 'z ≈ 2.57', fs: 15.5 }
      )
    },
    '13.19': {
      title: 'Kết luận: |z| = 2.57 > 1.96 → Bác bỏ H₀ (p_A ≠ p_B)',
      html: svgWrap(500, 88, 'So sánh z=2.57 với mốc 1.96', `
        <line x1="36" y1="50" x2="464" y2="50" stroke="${C.line}" stroke-width="3"/>
        <line x1="286" y1="50" x2="464" y2="50" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="286" cy="50" r="6.5" fill="${C.sun}"/>
        <circle cx="386" cy="50" r="7" fill="${C.white}" stroke="${C.red}" stroke-width="2.5"/>
        <text x="286" y="26" fill="${C.sun}" font-size="11.5" font-weight="800" text-anchor="middle">z₀.₀₂₅ = 1.96</text>
        <text x="386" y="26" fill="${C.white}" font-size="12" font-weight="800" text-anchor="middle">z ≈ 2.57</text>
        <text x="250" y="76" fill="${C.red}" font-size="11.5" font-weight="800" text-anchor="middle">Khác biệt có ý nghĩa thống kê ở mức α = 5%</text>
      `)
    },
    '13.20': {
      title: '100 * np.diff(p)[0] tính hiệu theo điểm phần trăm = +3',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Mảng p', v: '[0.075, 0.105]', fs: 12 }, 'np.diff',
        { bg: C.sun, tc: C.dark, k: 'Hiệu', v: '0.03', fs: 15.5 }, '× 100',
        { bg: C.red, tc: C.white, k: 'Điểm %', v: '3.0', fs: 16 }
      )
    },
    '13.21': {
      title: 'Phân biệt nghiên cứu Thuần tập (cohort) và Bệnh–chứng (case–control)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Nghiên cứu</th><th>Cách chọn mẫu</th><th>Thiết kế</th></tr></thead>
        <tbody>
          <tr><td>I (600 / 400)</td><td>Theo phơi nhiễm → theo dõi bệnh</td><td class="sv-okbg"><b>Thuần tập (Cohort)</b></td></tr>
          <tr class="sv-row-hl"><td>II (100 / 150)</td><td>Theo ca bệnh / chứng → hỏi ngược</td><td class="sv-hl"><b>Bệnh–chứng</b></td></tr>
        </tbody>
      </table></div>`
    },
    '13.22': {
      title: 'Tỉ số nguy cơ RR (Cohort): 8% / 4% = 2.0',
      html: hbar('Không phơi nhiễm', 0.04/0.10, C.sky, 'R₀ = 4% (16/400)', 'Phơi nhiễm', 0.08/0.10, C.red, 'R₁ = 8% (48/600)', 'RR = R₁ / R₀ = 0.08 / 0.04 = 2.0')
    },
    '13.23': {
      title: 'Bảng 2×2 nghiên cứu Bệnh–chứng (100 ca, 150 chứng)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th></th><th>Phơi nhiễm</th><th>Không phơi nhiễm</th><th>Tổng</th></tr></thead>
        <tbody>
          <tr><th>Ca bệnh</th><td>a = <b>60</b></td><td>b = <b>40</b></td><td>100</td></tr>
          <tr><th>Chứng</th><td>c = <b>45</b></td><td>d = <b>105</b></td><td>150</td></tr>
        </tbody>
      </table></div>`
    },
    '13.24': {
      title: 'Bệnh–chứng không tính được nguy cơ R₁, R₀ trực tiếp (chỉ dùng OR)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Chỉ số</th><th>Cohort</th><th>Bệnh–chứng</th></tr></thead>
        <tbody>
          <tr><td>Nguy cơ / RR</td><td class="sv-okbg">✓ Hợp lệ</td><td class="sv-hl">✗ Sai (tỉ lệ ca cố định)</td></tr>
          <tr class="sv-row-hl"><td>Tỉ số Odds (OR)</td><td class="sv-okbg">✓ Hợp lệ</td><td class="sv-okbg"><b>✓ Hợp lệ</b></td></tr>
        </tbody>
      </table></div>`
    },
    '13.25': {
      title: 'Tỉ số Odds (OR) = (a·d) / (b·c) = 6300 / 1800 = 3.5',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Tích chéo a·d', v: '60×105 = 6300', fs: 12 }, '÷ (b·c)',
        { bg: C.sun, tc: C.dark, k: 'Tích chéo b·c', v: '40×45 = 1800', fs: 12 }, '6300 / 1800',
        { bg: C.red, tc: C.white, k: 'Odds Ratio', v: 'OR = 3.5', fs: 15.5 }
      )
    },

    /* ==================== TUẦN 15: QUÁ KHỚP, LOGISTIC & NGƯỠNG ==================== */
    '15.1': {
      title: 'Chọn bậc đa thức theo RMSE kiểm tra: bậc 4 thấp nhất (0.25)',
      html: svgWrap(500, 128, 'Biểu đồ cột RMSE kiểm tra của bậc 2, 4, 8', `
        ${[['Bậc 2',0.47,C.sky],['Bậc 4 (tốt nhất)',0.25,C.mint],['Bậc 8 (quá khớp)',1.90,C.red]].map(([lbl,v,col], i) => {
          const x = 44 + i * 150, h = Math.max(12, v * 42);
          return `<rect x="${x}" y="${92-h}" width="102" height="${h}" rx="4" fill="${col}"/>
            <text x="${x+51}" y="${85-h}" fill="${C.white}" font-size="12" font-weight="800" text-anchor="middle">${v.toFixed(2)}</text>
            <text x="${x+51}" y="112" fill="${C.light}" font-size="11" font-weight="700" text-anchor="middle">${lbl}</text>`;
        }).join('')}
        <line x1="24" y1="92" x2="476" y2="92" stroke="${C.line}" stroke-width="1.6"/>
      `)
    },
    '15.2': {
      title: 'Khoảng cách Train–Test của bậc 8: 1.90 − 0.09 = 1.81 (quá khớp nặng)',
      html: hbar('RMSE train (bậc 8)', 0.09/1.90, C.mint, '0.09', 'RMSE test (bậc 8)', 1.0, C.red, '1.90 (lệch 1.81)', 'Học thuộc nhiễu trên train nhưng sai rất lớn trên test')
    },
    '15.3': {
      title: 'Đảo công thức RMSE: RSS = n × RMSE² = 100 × 0.25² = 6.25',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'RMSE²', v: '0.25² = 0.0625', fs: 12 }, '× n',
        { bg: C.sun, tc: C.dark, k: 'Số điểm test', v: 'n = 100', fs: 15 }, '100 × 0.0625',
        { bg: C.red, tc: C.white, k: 'RSS test', v: '6.25', fs: 16 }
      )
    },
    '15.4': {
      title: 'Diễn biến Train vs Test: Bậc 2 (thiếu khớp) → 4 (cân bằng) → 8 (quá khớp)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Bậc</th><th>RMSE train</th><th>RMSE test</th><th>Trạng thái</th></tr></thead>
        <tbody>
          <tr><td>2</td><td>0.41</td><td>0.47</td><td>Thiếu khớp (underfit)</td></tr>
          <tr class="sv-row-hl"><td><b>4</b></td><td>0.22</td><td><b>0.25</b></td><td class="sv-okbg"><b>Tối ưu</b></td></tr>
          <tr><td>8</td><td>0.09</td><td>1.90</td><td class="sv-hl">Quá khớp (overfit)</td></tr>
        </tbody>
      </table></div>`
    },
    '15.5': {
      title: 'np.argmin([0.47, 0.25, 1.9]) = 1 → chọn b[1] = 4',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Chỉ số</th><th>0</th><th>1</th><th>2</th></tr></thead>
        <tbody>
          <tr><th>Bậc <code>b</code></th><td>2</td><td class="sv-okbg"><b>4</b></td><td>8</td></tr>
          <tr><th>RMSE test</th><td>0.47</td><td class="sv-okbg"><b>0.25 (nhỏ nhất)</b></td><td>1.90</td></tr>
        </tbody>
      </table></div>`
    },
    '15.6': {
      title: 'Hàm sigmoid tại η = 0 luôn cho xác suất p = 0.5',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'x = 50', v: 'η = −4+0.08·50', fs: 11.5 }, 'tính η',
        { bg: C.sun, tc: C.dark, k: 'Log-odds η', v: '0', fs: 16.5 }, '1/(1+e⁰)',
        { bg: C.red, tc: C.white, k: 'Xác suất p', v: '0.50', fs: 16 }
      )
    },
    '15.7': {
      title: 'Tăng x thêm 10 → log-odds +0.8 → odds nhân e^0.8',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Δx = +10', v: 'b₁ = 0.08', fs: 14 }, '× 10',
        { bg: C.sun, tc: C.dark, k: 'Δ log-odds', v: '+0.8', fs: 15.5 }, 'lấy exp()',
        { bg: C.red, tc: C.white, k: 'Tỉ số Odds', v: 'e⁰·⁸ ≈ 2.23', fs: 14 }
      )
    },
    '15.8': {
      title: 'Điều kiện p ≥ 0.75 tương đương odds ≥ 3 và log-odds ≥ ln(3)',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Xác suất', v: 'p ≥ 0.75', fs: 14 }, 'p/(1−p)',
        { bg: C.sun, tc: C.dark, k: 'Odds', v: '≥ 3', fs: 16 }, 'ln()',
        { bg: C.red, tc: C.white, k: 'Log-odds', v: '≥ ln(3) ≈ 1.10', fs: 12.5 }
      )
    },
    '15.9': {
      title: 'Hệ số góc logistic b₁ = 0.08 là mức tăng log-odds khi x tăng 1',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Đại lượng khi Δx = +1</th><th>Thay đổi</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><b>Log-odds η</b></td><td class="sv-hl"><b>+0.08 (tuyến tính)</b></td></tr>
          <tr><td>Odds</td><td>× e⁰·⁰⁸ ≈ 1.083</td></tr>
          <tr><td>Xác suất p</td><td>Phi tuyến (phụ thuộc vị trí x)</td></tr>
        </tbody>
      </table></div>`
    },
    '15.10': {
      title: 'Hàm ngược log-odds → xác suất: 1 / (1 + np.exp(-eta))',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Log-odds η</th><th>−∞</th><th>0</th><th>+∞</th></tr></thead>
        <tbody>
          <tr><th>Sigmoid p</th><td>0</td><td class="sv-okbg"><b>0.5</b></td><td>1</td></tr>
        </tbody>
      </table></div>`
    },
    '15.11': {
      title: 'Phân loại nhị phân tại ngưỡng τ = 0.5',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Mẫu</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
        <tbody>
          <tr><th>Xác suất p</th><td>0.20</td><td>0.35</td><td>0.55</td><td>0.80</td></tr>
          <tr><th>Dự đoán (τ=0.5)</th><td>0</td><td>0</td><td class="sv-hl"><b>1</b></td><td class="sv-hl"><b>1</b></td></tr>
        </tbody>
      </table></div>`
    },
    '15.12': {
      title: 'Đối chiếu dự đoán (τ = 0.5) với nhãn thật y = [0, 1, 0, 1]',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Mẫu</th><th>1 (p=.20)</th><th>2 (p=.35)</th><th>3 (p=.55)</th><th>4 (p=.80)</th></tr></thead>
        <tbody>
          <tr><th>Dự đoán</th><td>0</td><td>0</td><td>1</td><td>1</td></tr>
          <tr><th>Nhãn thật</th><td>0</td><td>1</td><td>0</td><td>1</td></tr>
          <tr><th>Kết quả</th><td class="sv-okbg">TN</td><td class="sv-hl">FN</td><td class="sv-errbg">FP</td><td class="sv-okbg">TP</td></tr>
        </tbody>
      </table></div>`
    },
    '15.13': {
      title: 'Hạ ngưỡng xuống τ = 0.3 → dự đoán [0, 1, 1, 1]',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Mẫu</th><th>1 (p=.20)</th><th>2 (p=.35)</th><th>3 (p=.55)</th><th>4 (p=.80)</th></tr></thead>
        <tbody>
          <tr><th>Dự đoán (τ=0.3)</th><td>0</td><td class="sv-okbg"><b>1</b></td><td>1</td><td>1</td></tr>
          <tr><th>Nhãn thật</th><td>0</td><td>1</td><td>0</td><td>1</td></tr>
          <tr><th>Kết quả</th><td class="sv-okbg">TN</td><td class="sv-okbg"><b>TP (đổi!)</b></td><td class="sv-errbg">FP</td><td class="sv-okbg">TP</td></tr>
        </tbody>
      </table></div>`
    },
    '15.14': {
      title: 'Hạ ngưỡng 0.5 → 0.3: chỉ điểm 2 (p=0.35) đổi nhãn từ FN → TP',
      html: hbar('Ngưỡng τ = 0.5', 0.5, C.sky, 'TP=1, FN=1 (Rec=50%)', 'Ngưỡng τ = 0.3', 1.0, C.mint, 'TP=2, FN=0 (Rec=100%)', 'Tăng Recall (giảm bỏ sót), đổi lại có thể tăng FP')
    },
    '15.15': {
      title: '((p >= 0.3) & (y == 1)).sum() đếm số Dương thật (TP)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Mẫu</th><th>1</th><th>2</th><th>3</th><th>4</th><th>Tổng</th></tr></thead>
        <tbody>
          <tr><th><code>p &gt;= 0.3</code></th><td>F</td><td>T</td><td>T</td><td>T</td><td>3</td></tr>
          <tr><th><code>y == 1</code></th><td>F</td><td>T</td><td>F</td><td>T</td><td>2</td></tr>
          <tr><th><code>AND (TP)</code></th><td>F</td><td class="sv-okbg"><b>T</b></td><td>F</td><td class="sv-okbg"><b>T</b></td><td class="sv-hl"><b>2</b></td></tr>
        </tbody>
      </table></div>`
    }
  });
})();
