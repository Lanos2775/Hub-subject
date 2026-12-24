// Minh họa trực quan cho phần Giải thích XSTK — Tuần 6, 7, 8, 14.
// Phong cách phẳng: KHÔNG khung lồng nhau, KHÔNG màu neon, KHÔNG xuyên thấu.
(function () {
  'use strict';

  const C = {
    bg: '#323437', track: '#434851', line: '#6c727c',
    white: '#ffffff', light: '#d7dbe2', dark: '#192028',
    red: '#e53935', sky: '#4da6ff', sun: '#ffd166', mint: '#4cc98b'
  };
  const svgWrap = (w, h, lbl, body) => `<svg class="fl-sv-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lbl}">${body}</svg>`;
  const bellPath = (cx, sy, baseY, sigma, df, xMin, xMax, steps) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = xMin + (xMax - xMin) * (i / steps);
      const y = df ? Math.pow(1 + (t * t) / df, -(df + 1) / 2) : Math.exp(-0.5 * t * t);
      pts.push([cx + t * sigma, baseY - y * sy]);
    }
    return pts;
  };
  const polyD = (pts, closeY) => {
    if (!pts.length) return '';
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) d += ` L ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
    if (closeY !== undefined) d += ` L ${pts[pts.length - 1][0].toFixed(1)} ${closeY} L ${pts[0][0].toFixed(1)} ${closeY} Z`;
    return d;
  };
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
  const diceGrid = mode => {
    // mode: 'le3' (6.1), 'eq4' (6.2), 'le4' (6.3), 'all' (6.4)
    let rows = '';
    for (let i = 1; i <= 6; i++) {
      let cells = `<th>${i}</th>`;
      for (let j = 1; j <= 6; j++) {
        const m = Math.max(i, j);
        let cls = '';
        if (mode === 'le3' && m <= 3) cls = 'sv-okbg';
        else if (mode === 'eq4' && m === 4) cls = 'sv-hl';
        else if (mode === 'eq4' && m <= 3) cls = 'sv-row-even';
        else if (mode === 'le4' && m <= 4) cls = 'sv-okbg';
        else if (mode === 'all' && m % 2 === 0) cls = 'sv-errbg';
        cells += `<td class="${cls}">${m}</td>`;
      }
      rows += `<tr>${cells}</tr>`;
    }
    return `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
      <thead><tr><th>X₁\\X₂</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>`;
  };
  const hbar = (label1, w1, c1, val1, label2, w2, c2, val2, note) => svgWrap(500, note ? 108 : 88, 'Biểu đồ thanh so sánh', `
    <text x="150" y="32" fill="${C.light}" font-size="11.5" font-weight="700" text-anchor="end">${label1}</text>
    <rect x="164" y="18" width="224" height="20" rx="4" fill="${C.track}"/>
    <rect x="164" y="18" width="${(224*w1).toFixed(1)}" height="20" rx="4" fill="${c1}"/>
    <text x="400" y="33" fill="${C.white}" font-size="12" font-weight="800">${val1}</text>
    <text x="150" y="68" fill="${C.white}" font-size="11.5" font-weight="700" text-anchor="end">${label2}</text>
    <rect x="164" y="54" width="224" height="20" rx="4" fill="${C.track}"/>
    <rect x="164" y="54" width="${(224*w2).toFixed(1)}" height="20" rx="4" fill="${c2}"/>
    <text x="400" y="69" fill="${C.white}" font-size="12" font-weight="800">${val2}</text>
    ${note?`<text x="250" y="96" fill="${C.light}" font-size="10.6" text-anchor="middle">${note}</text>`:''}
  `);

  window.XSTK_SOLVE_VIZ = Object.assign(window.XSTK_SOLVE_VIZ || {}, {
    /* ==================== TUẦN 6: RỜI RẠC, SIÊU BỘI, POISSON ==================== */
    '6.1': {
      title: 'Lưới 36 cặp (X₁, X₂): M = max(X₁, X₂) ≤ 3 (9 ô xanh)',
      html: diceGrid('le3') + `<div class="fl-sv-note">Có 3 × 3 = <b>9 ô</b> trong 36 ô → P(M ≤ 3) = <b>9/36 = 1/4 = 0.25</b></div>`
    },
    '6.2': {
      title: 'Tách vòng chữ L: P(M = 4) = F(4) − F(3)',
      html: diceGrid('eq4') + `<div class="fl-sv-note">16 − 9 = <b>7 ô đỏ</b> có M = 4 → P(M = 4) = <b>7/36 ≈ 0.1944</b></div>`
    },
    '6.3': {
      title: 'M chỉ nhận số nguyên nên F(4.5) = F(4) = 16/36',
      html: diceGrid('le4') + `<div class="fl-sv-note">Không có giá trị nguyên nào giữa 4 và 4.5 → <b>16/36 = 4/9</b></div>`
    },
    '6.4': {
      title: 'Số cặp ứng với từng giá trị M = 1..6 (quy luật 2k − 1)',
      html: svgWrap(500, 128, 'Biểu đồ cột phân phối cực đại 2 xúc xắc', `
        ${[1,3,5,7,9,11].map((cnt, i) => {
          const x = 44 + i * 72, h = cnt * 6.8;
          return `<rect x="${x}" y="${92-h}" width="44" height="${h}" rx="3" fill="${cnt===11?C.red:cnt>=7?C.sun:C.sky}"/>
            <text x="${x+22}" y="${86-h}" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">${cnt}/36</text>
            <text x="${x+22}" y="110" fill="${C.light}" font-size="11" font-weight="700" text-anchor="middle">M = ${i+1}</text>`;
        }).join('')}
        <line x1="26" y1="92" x2="474" y2="92" stroke="${C.line}" stroke-width="1.5"/>
        <text x="250" y="124" fill="${C.light}" font-size="10.2" text-anchor="middle">Tổng 1 + 3 + 5 + 7 + 9 + 11 = 36 cặp</text>
      `)
    },
    '6.5': {
      title: 'So sánh np.maximum(a, b) và np.max(a)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Hàm NumPy</th><th>Đầu ra</th><th>Ý nghĩa</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>np.maximum(a, b)</code></td><td>Mảng cùng cỡ</td><td class="sv-hl">Lấy max từng cặp (M)</td></tr>
          <tr><td><code>np.max(a)</code></td><td>1 số duy nhất</td><td>Lấy max cả mảng</td></tr>
        </tbody>
      </table></div>`
    },
    '6.6': {
      title: 'Tổng thể hữu hạn 5 người (3 SV, 2 GV), chọn không hoàn lại 2 người',
      html: svgWrap(480, 92, 'Nhóm 3 sinh viên và 2 giáo viên', `
        <text x="18" y="24" fill="${C.white}" font-size="11.5" font-weight="700">Tổng thể N = 5 người (chọn n = 2 không hoàn lại → Siêu bội):</text>
        ${['SV','SV','SV','GV','GV'].map((t, i) => {
          const x = 18 + i * 74, isSV = t === 'SV';
          return `<rect x="${x}" y="36" width="60" height="44" rx="6" fill="${isSV?C.sky:C.sun}"/>
            <text x="${x+30}" y="63" fill="${C.dark}" font-size="13.5" font-weight="800" text-anchor="middle">${t}</text>`;
        }).join('')}
        <text x="436" y="63" fill="${C.red}" font-size="12" font-weight="800" text-anchor="middle">C(5,2)=10</text>
      `)
    },
    '6.7': {
      title: 'Phân phối Siêu bội H(N=5, K=3, n=2): P(X = 1)',
      html: svgWrap(500, 122, 'Biểu đồ PMF siêu bội cho k=0, 1, 2', `
        ${[[0,1,'1/10'],[1,6,'6/10 = 0.6'],[2,3,'3/10']].map(([k,num,lbl], i) => {
          const x = 86 + i * 124, h = num * 10;
          return `<rect x="${x}" y="${86-h}" width="80" height="${h}" rx="4" fill="${k===1?C.red:C.sky}"/>
            <text x="${x+40}" y="${78-h}" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">${lbl}</text>
            <text x="${x+40}" y="106" fill="${C.light}" font-size="11.5" font-weight="700" text-anchor="middle">X = ${k} SV</text>`;
        }).join('')}
        <line x1="36" y1="86" x2="464" y2="86" stroke="${C.line}" stroke-width="1.6"/>
      `)
    },
    '6.8': {
      title: 'Nhị thức B(2, 0.6) khi chọn CÓ hoàn lại',
      html: hbar('Siêu bội (không hoàn lại)', 0.6, C.sky, '0.60', 'Nhị thức (có hoàn lại)', 0.48, C.red, '0.48', '2 × 0.6 × 0.4 = 0.48 (thấp hơn vì có thể lặp lại cùng 1 người)')
    },
    '6.9': {
      title: 'Xác suất lượt 2 thay đổi theo kết quả lượt 1 (không độc lập)',
      html: svgWrap(480, 96, 'So sánh xác suất chọn SV ở lượt 2', `
        <rect x="14" y="14" width="212" height="68" rx="7" fill="${C.sky}"/>
        <text x="120" y="37" fill="${C.dark}" font-size="11" font-weight="700" text-anchor="middle">Nếu lượt 1 là SV (còn 2 SV / 4)</text>
        <text x="120" y="65" fill="${C.dark}" font-size="18" font-weight="800" text-anchor="middle">P = 2/4 = 0.50</text>
        <rect x="254" y="14" width="212" height="68" rx="7" fill="${C.red}"/>
        <text x="360" y="37" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">Nếu lượt 1 là GV (còn 3 SV / 4)</text>
        <text x="360" y="65" fill="${C.white}" font-size="18" font-weight="800" text-anchor="middle">P = 3/4 = 0.75</text>
      `)
    },
    '6.10': {
      title: 'Ánh xạ tham số hypergeom.pmf(k, M, n, N)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Tham số scipy</th><th>Giá trị</th><th>Ý nghĩa trong bài</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>k</code></td><td class="sv-hl"><b>0</b></td><td>Số SV cần tính xác suất</td></tr>
          <tr><td><code>M</code></td><td>5</td><td>Tổng số người (3 SV + 2 GV)</td></tr>
          <tr><td><code>n</code></td><td>3</td><td>Số SV trong tổng thể</td></tr>
          <tr><td><code>N</code></td><td>2</td><td>Số người chọn ra</td></tr>
        </tbody>
      </table></div>`
    },
    '6.11': {
      title: 'Poisson(λ = 2): P(X = 0) = e⁻² = a',
      html: svgWrap(500, 114, 'Các cột xác suất Poisson lambda=2', `
        ${[['0',1,'a'],['1',2,'2a'],['2',2,'2a'],['3',1.33,'4a/3'],['4',0.67,'2a/3']].map(([k,h,lbl], i) => {
          const x = 44 + i * 86, px = h * 26;
          return `<rect x="${x}" y="${82-px}" width="54" height="${px}" rx="4" fill="${k==='0'?C.red:C.sky}"/>
            <text x="${x+27}" y="${74-px}" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">${lbl}</text>
            <text x="${x+27}" y="102" fill="${C.light}" font-size="11" font-weight="700" text-anchor="middle">k = ${k}</text>`;
        }).join('')}
        <line x1="26" y1="82" x2="474" y2="82" stroke="${C.line}" stroke-width="1.5"/>
      `)
    },
    '6.12': {
      title: 'Cộng 2 cột đầu: P(X ≤ 1) = a + 2a = 3a',
      html: svgWrap(500, 114, 'Tổng P(X=0) và P(X=1)', `
        ${[['0',1,'a'],['1',2,'2a'],['2',2,'2a'],['3',1.33,'4a/3'],['4',0.67,'2a/3']].map(([k,h,lbl], i) => {
          const x = 44 + i * 86, px = h * 26;
          const sel = k === '0' || k === '1';
          return `<rect x="${x}" y="${82-px}" width="54" height="${px}" rx="4" fill="${sel?C.red:C.track}"/>
            <text x="${x+27}" y="${74-px}" fill="${sel?C.white:C.light}" font-size="11.5" font-weight="800" text-anchor="middle">${lbl}</text>
            <text x="${x+27}" y="102" fill="${sel?C.sun:C.light}" font-size="11" font-weight="700" text-anchor="middle">k = ${k}</text>`;
        }).join('')}
        <line x1="26" y1="82" x2="474" y2="82" stroke="${C.line}" stroke-width="1.5"/>
        <text x="114" y="16" fill="${C.sun}" font-size="11" font-weight="800" text-anchor="middle">a + 2a = 3a</text>
      `)
    },
    '6.13': {
      title: 'Phân phối cụt X ≥ 1: chia cho phần bù 1 − a',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Tử số P(X = 1)', v: '2a', fs: 16 }, '÷ P(X ≥ 1)',
        { bg: C.sun, tc: C.dark, k: 'Mẫu số P(X ≥ 1)', v: '1 − a', fs: 15 }, 'tỉ số',
        { bg: C.red, tc: C.white, k: 'Kết quả', v: '2a / (1−a)', fs: 14 }
      )
    },
    '6.14': {
      title: 'Kỳ vọng có điều kiện: loại các giờ có 0 cuộc gọi',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'E[X] ban đầu', v: 'λ = 2', fs: 15.5 }, 'giữ tổng',
        { bg: C.sun, tc: C.dark, k: 'Tỉ lệ giờ X ≥ 1', v: '1 − a', fs: 15 }, 'chia',
        { bg: C.red, tc: C.white, k: 'E[X | X ≥ 1]', v: '2 / (1−a)', fs: 14 }
      )
    },
    '6.15': {
      title: 'poisson.sf(1, 2) = P(X > 1) = P(X ≥ 2)',
      html: svgWrap(500, 96, 'Hàm sống sót poisson.sf(1, 2)', `
        ${['0','1','2','3','4','5+'].map((k, i) => {
          const x = 36 + i * 74, hi = i >= 2;
          return `<rect x="${x}" y="30" width="56" height="40" rx="6" fill="${hi?C.red:C.track}"/>
            <text x="${x+28}" y="55" fill="${hi?C.white:C.light}" font-size="13.5" font-weight="800" text-anchor="middle">${k}</text>`;
        }).join('')}
        <text x="110" y="20" fill="${C.light}" font-size="10.8" text-anchor="middle">cdf(1, 2) = P(X ≤ 1)</text>
        <text x="330" y="20" fill="${C.red}" font-size="11" font-weight="800" text-anchor="middle">sf(1, 2) = P(X ≥ 2) = 1 − 3a</text>
      `)
    },

    /* ==================== TUẦN 7: LIÊN TỤC, CHUẨN & CLT ==================== */
    '7.1': {
      title: 'Diện tích tam giác mật độ f(x) = cx trên (0, 1) bằng 1',
      html: svgWrap(480, 138, 'Tam giác mật độ f(x)=2x trên đoạn 0 đến 1', `
        <polygon points="90,108 350,108 350,24" fill="${C.sky}"/>
        <line x1="60" y1="108" x2="390" y2="108" stroke="${C.white}" stroke-width="1.8"/>
        <line x1="90" y1="18" x2="90" y2="112" stroke="${C.line}" stroke-width="1.5"/>
        <line x1="90" y1="108" x2="350" y2="24" stroke="${C.red}" stroke-width="2.8"/>
        <text x="90" y="126" fill="${C.white}" font-size="11.5" font-weight="700" text-anchor="middle">0</text>
        <text x="350" y="126" fill="${C.white}" font-size="11.5" font-weight="700" text-anchor="middle">1</text>
        <text x="366" y="28" fill="${C.sun}" font-size="11.5" font-weight="800">c = 2</text>
        <text x="272" y="84" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">Diện tích = ½·1·c = 1</text>
      `)
    },
    '7.2': {
      title: 'P(X < 0.5) = diện tích tam giác nhỏ từ 0 đến 0.5',
      html: svgWrap(480, 138, 'Vùng tô đỏ từ 0 đến 0.5 dưới f(x)=2x', `
        <polygon points="90,108 350,108 350,24" fill="${C.track}"/>
        <polygon points="90,108 220,108 220,66" fill="${C.red}"/>
        <line x1="60" y1="108" x2="390" y2="108" stroke="${C.white}" stroke-width="1.8"/>
        <line x1="90" y1="108" x2="350" y2="24" stroke="${C.white}" stroke-width="2.2"/>
        <text x="90" y="126" fill="${C.white}" font-size="11.5" text-anchor="middle">0</text>
        <text x="220" y="126" fill="${C.sun}" font-size="11.5" font-weight="800" text-anchor="middle">0.5</text>
        <text x="350" y="126" fill="${C.white}" font-size="11.5" text-anchor="middle">1</text>
        <text x="200" y="54" fill="${C.red}" font-size="12" font-weight="800" text-anchor="middle">0.5² = 0.25</text>
      `)
    },
    '7.3': {
      title: 'Trọng tâm của tam giác mật độ f(x) = 2x nằm ở x = 2/3',
      html: svgWrap(480, 134, 'Trọng tâm tam giác ở 2/3', `
        <polygon points="90,104 350,104 350,22" fill="${C.sky}"/>
        <line x1="60" y1="104" x2="390" y2="104" stroke="${C.white}" stroke-width="1.8"/>
        <line x1="263.3" y1="30" x2="263.3" y2="104" stroke="${C.red}" stroke-width="2.8" stroke-dasharray="5 3"/>
        <circle cx="263.3" cy="104" r="5.5" fill="${C.sun}"/>
        <text x="90" y="123" fill="${C.white}" font-size="11.5" text-anchor="middle">0</text>
        <text x="263.3" y="123" fill="${C.sun}" font-size="12" font-weight="800" text-anchor="middle">E(X) = 2/3</text>
        <text x="350" y="123" fill="${C.white}" font-size="11.5" text-anchor="middle">1</text>
      `)
    },
    '7.4': {
      title: 'Mật độ f(0.75) = 1.5 > 1 hoàn toàn hợp lệ (tổng diện tích = 1)',
      html: svgWrap(480, 134, 'Giá trị mật độ tại x=0.75 bằng 1.5', `
        <polygon points="90,104 350,104 350,22" fill="${C.mint}"/>
        <line x1="60" y1="104" x2="390" y2="104" stroke="${C.white}" stroke-width="1.8"/>
        <line x1="285" y1="42.5" x2="285" y2="104" stroke="${C.red}" stroke-width="2.6"/>
        <circle cx="285" cy="42.5" r="5" fill="${C.red}"/>
        <text x="285" y="28" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">f(0.75) = 1.5</text>
        <text x="285" y="123" fill="${C.sun}" font-size="11.5" font-weight="700" text-anchor="middle">0.75</text>
      `)
    },
    '7.5': {
      title: 'Luật số lớn: np.mean(X**2) hội tụ về E(X²)',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Mẫu mô phỏng', v: 'X₁, …, Xₙ', fs: 13.5 }, 'bình phương',
        { bg: C.sun, tc: C.dark, k: 'Mảng X**2', v: 'X₁², …, Xₙ²', fs: 13.5 }, 'mean()',
        { bg: C.red, tc: C.white, k: 'Ước lượng', v: 'E(X²)', fs: 16 }
      )
    },
    '7.6': {
      title: 'Phân phối đều U(1200, 1210): P(X > 1208) = 2 / 10 = 0.2',
      html: svgWrap(480, 114, 'Hình chữ nhật phân phối đều từ 1200 đến 1210', `
        <rect x="60" y="34" width="288" height="48" fill="${C.sky}"/>
        <rect x="348" y="34" width="72" height="48" fill="${C.red}"/>
        <line x1="40" y1="82" x2="440" y2="82" stroke="${C.white}" stroke-width="1.8"/>
        <text x="60" y="100" fill="${C.white}" font-size="11.5" text-anchor="middle">1200</text>
        <text x="348" y="100" fill="${C.sun}" font-size="11.5" font-weight="800" text-anchor="middle">1208</text>
        <text x="420" y="100" fill="${C.white}" font-size="11.5" text-anchor="middle">1210</text>
        <text x="204" y="63" fill="${C.dark}" font-size="12" font-weight="800" text-anchor="middle">8 / 10 = 0.80</text>
        <text x="384" y="63" fill="${C.white}" font-size="12" font-weight="800" text-anchor="middle">0.20</text>
        <text x="240" y="22" fill="${C.light}" font-size="11" text-anchor="middle">Chiều cao f(x) = 1 / 10 = 0.1</text>
      `)
    },
    '7.7': {
      title: 'Chuẩn hóa điểm z: z = (0.5 − 0.4) / 0.05 = 2',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Độ lệch y − μ', v: '0.5 − 0.4 = 0.1', fs: 12.5 }, '÷ σ',
        { bg: C.sun, tc: C.dark, k: 'Độ lệch chuẩn σ', v: '0.05', fs: 15.5 }, '0.1 / 0.05',
        { bg: C.red, tc: C.white, k: 'Điểm chuẩn z', v: 'z = 2', fs: 16.5 }
      )
    },
    '7.8': {
      title: 'Chuẩn tắc N(0, 1): P(Y > 0.45) = 1 − Φ(1)',
      html: (() => {
        const base = 116, cx = 250, sg = 52, sy = 76;
        const all = bellPath(cx, sy, base, sg, 0, -3.2, 3.2, 80);
        const rt = bellPath(cx, sy, base, sg, 0, 1, 3.2, 30);
        return svgWrap(500, 146, 'Đuôi phải chuẩn tắc từ z=1', `
          <path d="${polyD(all, base)}" fill="${C.sky}"/>
          <path d="${polyD(rt, base)}" fill="${C.red}"/>
          <path d="${polyD(all)}" fill="none" stroke="${C.white}" stroke-width="2"/>
          <line x1="30" y1="${base}" x2="470" y2="${base}" stroke="${C.line}" stroke-width="1.5"/>
          <line x1="${cx+sg}" y1="26" x2="${cx+sg}" y2="${base}" stroke="${C.sun}" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="${cx}" y="86" fill="${C.dark}" font-size="13" font-weight="800" text-anchor="middle">Φ(1) ≈ 0.841</text>
          <text x="${cx+sg}" y="135" fill="${C.sun}" font-size="11.5" font-weight="800" text-anchor="middle">z = 1 (0.45)</text>
          <text x="404" y="82" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">1 − Φ(1)</text>
          <line x1="382" y1="88" x2="340" y2="108" stroke="${C.red}" stroke-width="1.5"/>
        `);
      })()
    },
    '7.9': {
      title: 'Biến liên tục: diện tích tại đúng 1 điểm luôn bằng 0',
      html: svgWrap(480, 108, 'Vạch thẳng rộng 0 có diện tích bằng 0', `
        <rect x="60" y="34" width="360" height="44" fill="${C.sky}"/>
        <line x1="240" y1="24" x2="240" y2="78" stroke="${C.red}" stroke-width="3.5"/>
        <text x="240" y="18" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">P(X = 1205) = 0</text>
        <text x="240" y="96" fill="${C.light}" font-size="10.8" text-anchor="middle">Mật độ f(1205) = 0.1 &gt; 0 nhưng độ rộng dx = 0 nên diện tích = 0</text>
      `)
    },
    '7.10': {
      title: 'Ánh xạ lệnh norm.sf(0.45, 0.4, 0.05)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Lệnh scipy.stats.norm</th><th>Ý nghĩa</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>norm.sf(0.45, 0.4, 0.05)</code></td><td class="sv-hl"><b>P(Y &gt; 0.45)</b> — đuôi phải</td></tr>
          <tr><td><code>norm.cdf(0.45, 0.4, 0.05)</code></td><td>P(Y ≤ 0.45) — đuôi trái</td></tr>
        </tbody>
      </table></div>`
    },
    '7.11': {
      title: 'Phương sai của trung bình mẫu: Var(X̄) = σ² / n',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Phương sai gốc σ²', v: '25', fs: 16 }, '÷ n',
        { bg: C.sun, tc: C.dark, k: 'Cỡ mẫu n', v: '100', fs: 16 }, '25 / 100',
        { bg: C.red, tc: C.white, k: 'Var(X̄)', v: '0.25', fs: 16 }
      )
    },
    '7.12': {
      title: 'Sai số chuẩn của X̄: SE = σ / √n = 5 / 10 = 0.5',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'σ = √25', v: '5', fs: 16 }, '÷ √100',
        { bg: C.sun, tc: C.dark, k: 'Căn cỡ mẫu √n', v: '10', fs: 16 }, '5 / 10',
        { bg: C.red, tc: C.white, k: 'Sai số chuẩn SE', v: '0.5', fs: 16 }
      )
    },
    '7.13': {
      title: 'CLT: P(X̄ > 101) = 1 − Φ(2)',
      html: (() => {
        const base = 116, cx = 250, sg = 48, sy = 76;
        const all = bellPath(cx, sy, base, sg, 0, -3.2, 3.2, 80);
        const rt = bellPath(cx, sy, base, sg, 0, 2, 3.2, 24);
        return svgWrap(500, 146, 'CLT đuôi phải tại z=2', `
          <path d="${polyD(all, base)}" fill="${C.mint}"/>
          <path d="${polyD(rt, base)}" fill="${C.red}"/>
          <path d="${polyD(all)}" fill="none" stroke="${C.white}" stroke-width="2"/>
          <line x1="30" y1="${base}" x2="470" y2="${base}" stroke="${C.line}" stroke-width="1.5"/>
          <line x1="${cx+2*sg}" y1="26" x2="${cx+2*sg}" y2="${base}" stroke="${C.sun}" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="${cx}" y="86" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">Φ(2) ≈ 0.977</text>
          <text x="${cx+2*sg}" y="135" fill="${C.sun}" font-size="11.2" font-weight="800" text-anchor="middle">101 (z = 2)</text>
          <text x="424" y="82" fill="${C.white}" font-size="11.2" font-weight="800" text-anchor="middle">≈ 0.023</text>
          <line x1="406" y1="88" x2="368" y2="112" stroke="${C.red}" stroke-width="1.5"/>
        `);
      })()
    },
    '7.14': {
      title: 'Tăng n làm X̄ co hẹp quanh μ = 100 (σ từng quan sát không đổi)',
      html: hbar('SE khi n = 25', 1.0, C.sky, '1.0', 'SE khi n = 100', 0.5, C.red, '0.5 (giảm một nửa)', 'Trung bình mẫu ngày càng tập trung sát quanh μ = 100')
    },
    '7.15': {
      title: 'Chiều tính toán của x.mean(axis=1) trên ma trận (500, 100)',
      html: svgWrap(480, 96, 'Ma trận 500 hàng x 100 cột lấy trung bình theo hàng', `
        <rect x="26" y="18" width="176" height="58" rx="6" fill="${C.sky}"/>
        <text x="114" y="42" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">Ma trận x (500 × 100)</text>
        <text x="114" y="61" fill="${C.dark}" font-size="10.5" text-anchor="middle">mỗi hàng = 1 mẫu 100 số</text>
        <line x1="210" y1="47" x2="262" y2="47" stroke="${C.white}" stroke-width="2"/>
        <polygon points="266,47 258,42 258,52" fill="${C.white}"/>
        <text x="236" y="34" fill="${C.sun}" font-size="10.5" font-weight="700" text-anchor="middle">axis = 1</text>
        <rect x="274" y="18" width="180" height="58" rx="6" fill="${C.red}"/>
        <text x="364" y="42" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">Mảng 1 chiều (500,)</text>
        <text x="364" y="61" fill="${C.white}" font-size="10.5" text-anchor="middle">500 trung bình mẫu</text>
      `)
    },

    /* ==================== TUẦN 8: THỐNG KÊ MÔ TẢ, BAYES & CLT ==================== */
    '8.1': {
      title: 'Tần số 10 thẻ và trung bình cộng = 19 / 10 = 1.9',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Giá trị x</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>Tổng</th></tr></thead>
        <tbody>
          <tr><th>Số thẻ</th><td>2</td><td>3</td><td>1</td><td>2</td><td>2</td><td><b>10</b></td></tr>
          <tr><th>Tích x·f</th><td>0</td><td>3</td><td>2</td><td>6</td><td>8</td><td class="sv-hl"><b>19</b></td></tr>
        </tbody>
      </table><div class="fl-sv-note">Trung bình cộng = 19 / 10 = <b>1.9</b></div></div>`
    },
    '8.2': {
      title: 'Trung vị của 10 số đã sắp xếp là trung bình 2 vị trí giữa',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Vị trí</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead>
        <tbody>
          <tr><th>Giá trị</th><td>0</td><td>0</td><td>1</td><td>1</td><td class="sv-hl"><b>1</b></td><td class="sv-hl"><b>2</b></td><td>3</td><td>3</td><td>4</td><td>4</td></tr>
        </tbody>
      </table><div class="fl-sv-note">Trung vị = (1 + 2) / 2 = <b>1.5</b></div></div>`
    },
    '8.3': {
      title: 'Xác suất chọn được thẻ ≥ 3: 4 / 10 = 0.4',
      html: svgWrap(480, 74, 'Thanh tỉ lệ 4 thẻ >=3 trên 10 thẻ', `
        <rect x="16" y="14" width="264" height="30" rx="5" fill="${C.sky}"/>
        <rect x="284" y="14" width="180" height="30" rx="5" fill="${C.red}"/>
        <text x="148" y="34" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">6 thẻ &lt; 3 (0,0,1,1,1,2)</text>
        <text x="374" y="34" fill="${C.white}" font-size="12.5" font-weight="800" text-anchor="middle">4 thẻ ≥ 3 (3,3,4,4)</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">P(X ≥ 3) = 4 / 10 = 0.40</text>
      `)
    },
    '8.4': {
      title: 'Phân phối tần suất thực nghiệm: số 1 xuất hiện nhiều nhất',
      html: svgWrap(500, 120, 'Biểu đồ tần suất 5 giá trị 0..4', `
        ${[[0,2],[1,3],[2,1],[3,2],[4,2]].map(([v,c], i) => {
          const x = 58 + i * 82, h = c * 20;
          return `<rect x="${x}" y="${84-h}" width="50" height="${h}" rx="4" fill="${v===1?C.red:v===2?C.sun:C.sky}"/>
            <text x="${x+25}" y="${76-h}" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">${c*10}%</text>
            <text x="${x+25}" y="104" fill="${C.light}" font-size="11.5" font-weight="700" text-anchor="middle">x = ${v}</text>`;
        }).join('')}
        <line x1="30" y1="84" x2="470" y2="84" stroke="${C.line}" stroke-width="1.5"/>
      `)
    },
    '8.5': {
      title: 'np.mean(x == 1) tính tỉ lệ 3 vị trí bằng 1 trên 10 thẻ',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>x</th><th>0</th><th>0</th><th>1</th><th>1</th><th>1</th><th>2</th><th>3</th><th>3</th><th>4</th><th>4</th></tr></thead>
        <tbody>
          <tr><th>x==1</th><td>F</td><td>F</td><td class="sv-hl">T</td><td class="sv-hl">T</td><td class="sv-hl">T</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td></tr>
        </tbody>
      </table><div class="fl-sv-note">3 giá trị True / 10 phần tử = <b>0.30</b></div></div>`
    },
    '8.6': {
      title: 'Xác suất toàn phần: 100 bản phần mềm (20 lỗi, 80 tốt)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Loại bản</th><th>Nhận tin</th><th>Không nhận tin</th><th>Tổng</th></tr></thead>
        <tbody>
          <tr><th>Lỗi</th><td>0</td><td class="sv-errbg"><b>20</b></td><td>20</td></tr>
          <tr><th>Tốt</th><td class="sv-okbg"><b>40</b></td><td>40</td><td>80</td></tr>
          <tr><th>Tổng</th><td class="sv-okbg"><b>40 (0.4)</b></td><td class="sv-hl"><b>60 (0.6)</b></td><td>100</td></tr>
        </tbody>
      </table></div>`
    },
    '8.7': {
      title: 'Không nhận tin đến từ 2 nguồn: 0.2 (lỗi) + 0.4 (tốt) = 0.6',
      html: hbar('Lỗi & không tin', 0.2, C.red, '0.20 (20 bản)', 'Tốt & không tin', 0.4, C.sky, '0.40 (40 bản)', 'Tổng P(không nhận tin) = 0.20 + 0.40 = 0.60')
    },
    '8.8': {
      title: 'Định lý Bayes: P(lỗi | không nhận tin) = 20 / 60 = 1/3',
      html: flow3(
        { bg: C.red, tc: C.white, k: 'Lỗi & không tin', v: '0.20', fs: 15.5 }, '÷ tổng không tin',
        { bg: C.sky, tc: C.dark, k: 'Tổng không tin', v: '0.60', fs: 15.5 }, '0.2 / 0.6',
        { bg: C.mint, tc: C.dark, k: 'P(lỗi | không tin)', v: '1/3 ≈ 0.333', fs: 13.5 }
      )
    },
    '8.9': {
      title: 'Trong 60 bản không nhận tin, bản tốt (40) gấp đôi bản lỗi (20)',
      html: svgWrap(480, 74, 'Thanh 20 lỗi và 40 tốt trong 60 bản không nhận tin', `
        <rect x="16" y="14" width="148" height="30" rx="5" fill="${C.red}"/>
        <rect x="168" y="14" width="296" height="30" rx="5" fill="${C.sky}"/>
        <text x="90" y="34" fill="${C.white}" font-size="12.5" font-weight="800" text-anchor="middle">20 bản lỗi (1/3)</text>
        <text x="316" y="34" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">40 bản tốt (2/3)</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">Không nhận tin ≠ chắc chắn lỗi</text>
      `)
    },
    '8.10': {
      title: 'Ý nghĩa của biểu thức Boolean loi[~tin].mean()',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Biểu thức</th><th>Xác suất ước lượng</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>loi[~tin].mean()</code></td><td class="sv-hl"><b>P(lỗi | không nhận tin)</b> = 1/3</td></tr>
          <tr><td><code>(~tin)[loi].mean()</code></td><td>P(không nhận tin | lỗi) = 1</td></tr>
          <tr><td><code>(loi &amp; ~tin).mean()</code></td><td>P(lỗi ∩ không nhận tin) = 0.2</td></tr>
        </tbody>
      </table></div>`
    },
    '8.11': {
      title: 'Kỳ vọng lãi của 1 máy: E(X) = 1×0.8 + (−2)×0.2 = +0.4',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Trạng thái</th><th>Lãi X (triệu)</th><th>Xác suất</th><th>X · P(X)</th></tr></thead>
        <tbody>
          <tr><td>Máy đạt</td><td class="sv-okbg">+1</td><td>0.8</td><td>+0.8</td></tr>
          <tr><td>Máy hỏng</td><td class="sv-hl">−2</td><td>0.2</td><td>−0.4</td></tr>
          <tr class="sv-row-hl"><th colspan="3">Kỳ vọng E(X)</th><td class="sv-okbg"><b>+0.4 triệu</b></td></tr>
        </tbody>
      </table></div>`
    },
    '8.12': {
      title: 'Phương sai lãi 1 máy: Var(X) = E(X²) − [E(X)]² = 1.44',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'E(X²)', v: '0.8 + 0.8 = 1.6', fs: 13 }, '− [E(X)]²',
        { bg: C.sun, tc: C.dark, k: '0.4²', v: '0.16', fs: 15.5 }, '1.6 − 0.16',
        { bg: C.red, tc: C.white, k: 'Var(X)', v: '1.44', fs: 16 }
      )
    },
    '8.13': {
      title: 'Tổng lãi 100 máy: P(S < 28) = Φ(−1)',
      html: (() => {
        const base = 116, cx = 250, sg = 52, sy = 76;
        const all = bellPath(cx, sy, base, sg, 0, -3.2, 3.2, 80);
        const lt = bellPath(cx, sy, base, sg, 0, -3.2, -1, 30);
        return svgWrap(500, 146, 'Đuôi trái tại z=-1', `
          <path d="${polyD(all, base)}" fill="${C.sky}"/>
          <path d="${polyD(lt, base)}" fill="${C.red}"/>
          <path d="${polyD(all)}" fill="none" stroke="${C.white}" stroke-width="2"/>
          <line x1="30" y1="${base}" x2="470" y2="${base}" stroke="${C.line}" stroke-width="1.5"/>
          <line x1="${cx-sg}" y1="26" x2="${cx-sg}" y2="${base}" stroke="${C.sun}" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="${cx-sg}" y="135" fill="${C.sun}" font-size="11.2" font-weight="800" text-anchor="middle">28 (z = −1)</text>
          <text x="108" y="84" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">Φ(−1) ≈ 0.159</text>
          <line x1="126" y1="90" x2="162" y2="110" stroke="${C.red}" stroke-width="1.5"/>
          <text x="${cx+22}" y="86" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">E(S) = 40</text>
        `);
      })()
    },
    '8.14': {
      title: 'Tổng lãi theo số máy hỏng K: S = 100 − 3K',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Số máy hỏng K</th><th>Số máy đạt (100−K)</th><th>Tổng lãi S = 100 − 3K</th></tr></thead>
        <tbody>
          <tr><td>0</td><td>100</td><td>+100 triệu</td></tr>
          <tr><td>20 (kỳ vọng)</td><td>80</td><td class="sv-okbg"><b>+40 triệu</b></td></tr>
          <tr class="sv-row-hl"><td>K tổng quát</td><td>100 − K</td><td class="sv-hl"><b>100 − 3K</b></td></tr>
        </tbody>
      </table></div>`
    },
    '8.15': {
      title: 'Mô phỏng 10 000 đợt bán: ((100 - 3*k) < 28).mean()',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'rng.binomial', v: '10 000 giá trị k', fs: 12 }, '100 − 3*k',
        { bg: C.sun, tc: C.dark, k: 'Tổng lãi S', v: '10 000 số lãi', fs: 12.5 }, '(< 28).mean()',
        { bg: C.red, tc: C.white, k: 'Ước lượng', v: 'P(S < 28)', fs: 14 }
      )
    },

    /* ==================== TUẦN 14: TƯƠNG QUAN, R² & RSE ==================== */
    '14.1': {
      title: 'Bậc tự do kiểm định tương quan Pearson: df = n − 2 = 10',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Số cặp (x, y)', v: 'n = 12', fs: 15 }, 'trừ 2 tham số',
        { bg: C.sun, tc: C.dark, k: 'Hệ số hồi quy', v: 'β₀ và β₁', fs: 14 }, 'n − 2',
        { bg: C.red, tc: C.white, k: 'Bậc tự do', v: 'df = 10', fs: 16 }
      )
    },
    '14.2': {
      title: 'Tính thống kê t² cho r = 0.6, n = 12',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'r² = 0.6²', v: '0.36', fs: 15.5 }, '× (12−2)',
        { bg: C.sun, tc: C.dark, k: 'Tử / Mẫu', v: '3.6 / 0.64', fs: 14 }, 'r²(n−2)/(1−r²)',
        { bg: C.red, tc: C.white, k: 't² (df = 10)', v: '5.625', fs: 15.5 }
      )
    },
    '14.3': {
      title: 'Kiểm định hai phía: |t| = 2.37 > t₀.₀₂₅;₁₀ = 2.228',
      html: (() => {
        const base = 120, cx = 250, sg = 48, sy = 76;
        const all = bellPath(cx, sy, base, sg, 10, -3.4, 3.4, 80);
        const lt = bellPath(cx, sy, base, sg, 10, -3.4, -2.228, 22);
        const rt = bellPath(cx, sy, base, sg, 10, 2.228, 3.4, 22);
        const xc = cx + 2.228 * sg, xt = cx + 2.37 * sg;
        return svgWrap(500, 150, 'Kiểm định tương quan hai phía df=10', `
          <path d="${polyD(all, base)}" fill="${C.sky}"/>
          <path d="${polyD(lt, base)}" fill="${C.red}"/>
          <path d="${polyD(rt, base)}" fill="${C.red}"/>
          <path d="${polyD(all)}" fill="none" stroke="${C.white}" stroke-width="2"/>
          <line x1="28" y1="${base}" x2="472" y2="${base}" stroke="${C.line}" stroke-width="1.6"/>
          <line x1="${xc.toFixed(1)}" y1="28" x2="${xc.toFixed(1)}" y2="${base}" stroke="${C.sun}" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="${xt.toFixed(1)}" cy="${base}" r="5.5" fill="${C.white}" stroke="${C.red}" stroke-width="2"/>
          <text x="${xc.toFixed(1)}" y="21" fill="${C.sun}" font-size="11" font-weight="800" text-anchor="middle">±2.228</text>
          <text x="${cx}" y="88" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">95% giữ H₀</text>
          <text x="${xt.toFixed(1)}" y="140" fill="${C.white}" font-size="11" font-weight="800" text-anchor="middle">t ≈ 2.37 (Bác bỏ H₀)</text>
        `);
      })()
    },
    '14.4': {
      title: 'Phân biệt ý nghĩa bác bỏ H₀: ρ = 0',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Phát biểu</th><th>Đúng?</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><b>Có bằng chứng liên hệ tuyến tính</b></td><td class="sv-okbg">✓ Đúng</td></tr>
          <tr><td>Chứng minh X gây ra Y (nhân quả)</td><td class="sv-hl">✗ Quá lời</td></tr>
          <tr><td>Mọi điểm đều nằm đúng trên 1 đường thẳng</td><td class="sv-hl">✗ Sai</td></tr>
        </tbody>
      </table></div>`
    },
    '14.5': {
      title: 'p-value hai phía: 2 * t.sf(abs(u), 10)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Hàm Python</th><th>Vùng xác suất</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>2 * t.sf(abs(u), 10)</code></td><td class="sv-hl"><b>Hai đuôi P(|T₁₀| ≥ |u|)</b></td></tr>
          <tr><td><code>t.sf(u, 10)</code></td><td>Chỉ 1 đuôi phải P(T₁₀ ≥ u)</td></tr>
          <tr><td><code>t.cdf(u, 10)</code></td><td>Chỉ 1 đuôi trái P(T₁₀ ≤ u)</td></tr>
        </tbody>
      </table></div>`
    },
    '14.6': {
      title: 'Mô hình A: RSS = 60 trên TSS = 300 → R² = 0.80',
      html: svgWrap(480, 74, 'Phân rã TSS=300 của mô hình A', `
        <rect x="16" y="14" width="352" height="32" rx="5" fill="${C.mint}"/>
        <rect x="372" y="14" width="92" height="32" rx="5" fill="${C.red}"/>
        <text x="192" y="35" fill="${C.dark}" font-size="13" font-weight="800" text-anchor="middle">Giải thích được: 240 (R² = 0.80)</text>
        <text x="418" y="35" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">RSS: 60</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">Tổng biến thiên TSS = 300</text>
      `)
    },
    '14.7': {
      title: 'Mô hình B: RSS = 90 trên TSS = 300 → R² = 0.70',
      html: svgWrap(480, 74, 'Phân rã TSS=300 của mô hình B', `
        <rect x="16" y="14" width="308" height="32" rx="5" fill="${C.sky}"/>
        <rect x="328" y="14" width="136" height="32" rx="5" fill="${C.red}"/>
        <text x="170" y="35" fill="${C.dark}" font-size="13" font-weight="800" text-anchor="middle">Giải thích được: 210 (R² = 0.70)</text>
        <text x="396" y="35" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">RSS: 90</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">Tổng biến thiên TSS = 300</text>
      `)
    },
    '14.8': {
      title: 'Đổi đơn vị kg → g (×1000): RSS nhân 10⁶ nhưng R² giữ nguyên',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Đại lượng</th><th>Đổi kg → g (×1000)</th><th>Thay đổi</th></tr></thead>
        <tbody>
          <tr><td>Phần dư <code>eᵢ</code></td><td>1000 · eᵢ</td><td>× 10³</td></tr>
          <tr><td><code>RSS</code> &amp; <code>TSS</code></td><td>10⁶ · RSS, 10⁶ · TSS</td><td>× 10⁶</td></tr>
          <tr class="sv-row-hl"><td><b><code>R² = 1 − RSS/TSS</code></b></td><td>10⁶ triệt tiêu</td><td class="sv-okbg"><b>Không đổi</b></td></tr>
        </tbody>
      </table></div>`
    },
    '14.9': {
      title: 'Cùng TSS = 300: mô hình A tốt hơn (R² lớn hơn, RSS nhỏ hơn)',
      html: hbar('Mô hình A (RSS=60)', 0.8, C.mint, 'R² = 0.80', 'Mô hình B (RSS=90)', 0.7, C.sky, 'R² = 0.70', 'R² cao hơn đồng nghĩa sai số RSS nhỏ hơn')
    },
    '14.10': {
      title: 'Ánh xạ dòng code 1 - rss/tss sang công thức R²',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Thành phần code</th><th>Ký hiệu toán</th></tr></thead>
        <tbody>
          <tr><td><code>sum((y - y_hat)**2)</code></td><td>RSS (tổng bình phương phần dư)</td></tr>
          <tr><td><code>sum((y - y.mean())**2)</code></td><td>TSS (tổng biến thiên quanh trung bình)</td></tr>
          <tr class="sv-row-hl"><td><code>1 - rss/tss</code></td><td class="sv-hl"><b>R² (hệ số xác định)</b></td></tr>
        </tbody>
      </table></div>`
    },
    '14.11': {
      title: 'RSE mô hình A (n = 32, RSS = 120): √(120/30) = 2 kg',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'df = n − 2', v: '32 − 2 = 30', fs: 13.5 }, 'RSS / df',
        { bg: C.sun, tc: C.dark, k: 'Phương sai s²', v: '120 / 30 = 4', fs: 13.5 }, '√',
        { bg: C.red, tc: C.white, k: 'RSE mô hình A', v: '2 kg', fs: 16 }
      )
    },
    '14.12': {
      title: 'RSE mô hình B (n = 12, RSS = 90): √(90/10) = 3 kg',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'df = n − 2', v: '12 − 2 = 10', fs: 13.5 }, 'RSS / df',
        { bg: C.sun, tc: C.dark, k: 'Phương sai s²', v: '90 / 10 = 9', fs: 13.5 }, '√',
        { bg: C.red, tc: C.white, k: 'RSE mô hình B', v: '3 kg', fs: 16 }
      )
    },
    '14.13': {
      title: 'So sánh sai số dự đoán điển hình: RSE_B − RSE_A = 1 kg',
      html: hbar('Mô hình A (n=32)', 2/3, C.mint, '2 kg', 'Mô hình B (n=12)', 1.0, C.red, '3 kg (+1 kg)', 'B có RSS nhỏ hơn (90 < 120) nhưng RSE lại lớn hơn vì n nhỏ hơn nhiều')
    },
    '14.14': {
      title: 'Không so trực tiếp RSS khi cỡ mẫu n khác nhau',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Mô hình</th><th>n</th><th>RSS</th><th>df = n−2</th><th>RSE = √(RSS/df)</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><b>A</b></td><td>32</td><td>120</td><td>30</td><td class="sv-okbg"><b>2 kg (tốt hơn)</b></td></tr>
          <tr><td>B</td><td>12</td><td>90</td><td>10</td><td class="sv-hl">3 kg</td></tr>
        </tbody>
      </table></div>`
    },
    '14.15': {
      title: 'Công thức code tính RSE: chia cho (n − 2), không chia n',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Lệnh Python</th><th>Đúng?</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>np.sqrt(rss / (n - 2))</code></td><td class="sv-okbg">✓ Đúng (có hiệu chỉnh df)</td></tr>
          <tr><td><code>np.sqrt(rss / n)</code></td><td class="sv-hl">✗ Thiếu hiệu chỉnh 2 tham số</td></tr>
          <tr><td><code>rss / (n - 2)</code></td><td class="sv-hl">✗ Thiếu căn bậc hai (ra RSE²)</td></tr>
        </tbody>
      </table></div>`
    }
  });
})();
