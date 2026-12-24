// Minh họa trực quan (sơ đồ, bảng biểu, biểu đồ) cho phần Giải thích XSTK — Tuần 10, 11, 12.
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
  const ciLine = (low, mid, high, E, extra) => svgWrap(500, 124, 'Trục khoảng tin cậy', `
    <line x1="28" y1="68" x2="472" y2="68" stroke="${C.line}" stroke-width="2"/>
    <line x1="112" y1="68" x2="388" y2="68" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="112" cy="68" r="6" fill="${C.white}" stroke="${C.red}" stroke-width="2.5"/>
    <circle cx="388" cy="68" r="6" fill="${C.white}" stroke="${C.red}" stroke-width="2.5"/>
    <circle cx="250" cy="68" r="6.5" fill="${C.sun}"/>
    <line x1="116" y1="36" x2="244" y2="36" stroke="${C.sun}" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="256" y1="36" x2="384" y2="36" stroke="${C.sun}" stroke-width="1.8" stroke-dasharray="4 3"/>
    <text x="180" y="22" fill="${C.sun}" font-size="11.2" font-weight="700" text-anchor="middle">−${E}</text>
    <text x="320" y="22" fill="${C.sun}" font-size="11.2" font-weight="700" text-anchor="middle">+${E}</text>
    <text x="112" y="96" fill="${C.white}" font-size="12.5" font-weight="700" text-anchor="middle">${low}</text>
    <text x="250" y="96" fill="${C.sun}" font-size="13" font-weight="800" text-anchor="middle">${mid}</text>
    <text x="388" y="96" fill="${C.white}" font-size="12.5" font-weight="700" text-anchor="middle">${high}</text>
    <text x="250" y="116" fill="${C.light}" font-size="10.6" text-anchor="middle">${extra}</text>
  `);
  const poTable = hl => `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
    <thead><tr><th>Người</th><th>Z</th><th>Y(1) mới</th><th>Y(0) cũ</th><th>τ = Y(1)−Y(0)</th></tr></thead>
    <tbody>
      <tr class="${hl==='att'||hl==='all'?'sv-row-hl':''}"><td>1</td><td>1</td><td>72</td><td>70</td><td class="${hl==='att'||hl==='all'?'sv-okbg':''}"><b>+2</b></td></tr>
      <tr class="${hl==='att'||hl==='all'?'sv-row-hl':''}"><td>2</td><td>1</td><td>75</td><td>72</td><td class="${hl==='att'||hl==='all'?'sv-okbg':''}"><b>+3</b></td></tr>
      <tr class="${hl==='i3'||hl==='atc'||hl==='all'?'sv-row-hl':''}"><td>3</td><td>0</td><td>71</td><td>75</td><td class="${hl==='i3'||hl==='atc'||hl==='all'?'sv-hl':''}"><b>−4</b></td></tr>
      <tr class="${hl==='atc'||hl==='all'?'sv-row-hl':''}"><td>4</td><td>0</td><td>74</td><td>80</td><td class="${hl==='atc'||hl==='all'?'sv-hl':''}"><b>−6</b></td></tr>
    </tbody>
  </table></div>`;

  window.XSTK_SOLVE_VIZ = Object.assign(window.XSTK_SOLVE_VIZ || {}, {
    /* ==================== TUẦN 10: BOOTSTRAP & KIỂM ĐỊNH ==================== */
    '10.1': {
      title: 'Số mẫu bootstrap có thứ tự khi rút có hoàn lại từ n = 4',
      html: svgWrap(500, 96, '4 lượt rút có hoàn lại mỗi lượt 4 cách', `
        ${[0,1,2,3].map(i => {
          const x = 18 + i * 94;
          return `<rect x="${x}" y="18" width="66" height="48" rx="6" fill="${i===0?C.sky:i===1?C.sun:i===2?C.mint:C.red}"/>
            <text x="${x+33}" y="38" fill="${i===3?C.white:C.dark}" font-size="10.2" font-weight="700" text-anchor="middle">Lượt ${i+1}</text>
            <text x="${x+33}" y="58" fill="${i===3?C.white:C.dark}" font-size="16" font-weight="800" text-anchor="middle">4 cách</text>
            ${i<3?`<text x="${x+80}" y="48" fill="${C.white}" font-size="18" font-weight="800" text-anchor="middle">×</text>`:''}`;
        }).join('')}
        <text x="412" y="42" fill="${C.white}" font-size="13" font-weight="700" text-anchor="middle">= 4⁴</text>
        <text x="444" y="64" fill="${C.sun}" font-size="19" font-weight="800" text-anchor="middle">= 256</text>
        <text x="250" y="88" fill="${C.light}" font-size="10.6" text-anchor="middle">Có hoàn lại nên mỗi lượt vẫn chọn đủ 4 vị trí gốc</text>
      `)
    },
    '10.2': {
      title: 'Ánh xạ vị trí [1, 1, 3, 4] sang giá trị trong mẫu gốc',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Lượt rút</th><th>1</th><th>2</th><th>3</th><th>4</th><th>Trung bình x̄*</th></tr></thead>
        <tbody>
          <tr><th>Vị trí</th><td>1</td><td>1</td><td>3</td><td>4</td><td rowspan="2" class="sv-hl"><b>10.5</b></td></tr>
          <tr><th>Giá trị</th><td class="sv-errbg">8</td><td class="sv-errbg">8</td><td class="sv-okbg">12</td><td class="sv-okbg">14</td></tr>
        </tbody>
      </table><div class="fl-sv-note">Mẫu gốc <code>[8, 10, 12, 14]</code> → x̄* = (8 + 8 + 12 + 14) / 4 = <b>42 / 4 = 10.5</b></div></div>`
    },
    '10.3': {
      title: 'Xác suất vị trí 1 không xuất hiện trong 4 lượt rút',
      html: svgWrap(500, 96, 'Xác suất né vị trí 1 qua 4 lượt rút', `
        ${[0,1,2,3].map(i => {
          const x = 18 + i * 94;
          return `<rect x="${x}" y="18" width="66" height="48" rx="6" fill="${C.sky}"/>
            <text x="${x+33}" y="38" fill="${C.dark}" font-size="10.2" font-weight="700" text-anchor="middle">Lượt ${i+1}</text>
            <text x="${x+33}" y="58" fill="${C.dark}" font-size="15.5" font-weight="800" text-anchor="middle">3 / 4</text>
            ${i<3?`<text x="${x+80}" y="48" fill="${C.white}" font-size="18" font-weight="800" text-anchor="middle">×</text>`:''}`;
        }).join('')}
        <text x="442" y="42" fill="${C.white}" font-size="13" font-weight="700" text-anchor="middle">= (3/4)⁴</text>
        <text x="442" y="64" fill="${C.red}" font-size="15" font-weight="800" text-anchor="middle">81/256 ≈ 0.3164</text>
      `)
    },
    '10.4': {
      title: 'Rút KHÔNG hoàn lại luôn cho đúng 4 giá trị cũ → x̄* không đổi',
      html: svgWrap(500, 100, 'So sánh có hoàn lại và không hoàn lại trong bootstrap', `
        <rect x="12" y="12" width="224" height="76" rx="7" fill="${C.sun}"/>
        <text x="124" y="34" fill="${C.dark}" font-size="11.2" font-weight="800" text-anchor="middle">KHÔNG hoàn lại (sai)</text>
        <text x="124" y="55" fill="${C.dark}" font-size="11" text-anchor="middle">Mọi mẫu là hoán vị {8,10,12,14}</text>
        <text x="124" y="77" fill="${C.dark}" font-size="14" font-weight="800" text-anchor="middle">x̄* luôn = 11 (SE = 0)</text>
        <rect x="264" y="12" width="224" height="76" rx="7" fill="${C.red}"/>
        <text x="376" y="34" fill="${C.white}" font-size="11.2" font-weight="800" text-anchor="middle">CÓ hoàn lại (bootstrap)</text>
        <text x="376" y="55" fill="${C.white}" font-size="11" text-anchor="middle">Cho phép lặp phần tử gốc</text>
        <text x="376" y="77" fill="${C.white}" font-size="14" font-weight="800" text-anchor="middle">x̄* dao động tạo SE &gt; 0</text>
      `)
    },
    '10.5': {
      title: 'Vai trò từng dòng trong đoạn code bootstrap',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Lệnh Python</th><th>Kết quả trả về</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>rng.choice(x, 4, replace=True)</code></td><td class="sv-hl"><b>Một mẫu bootstrap</b> (4 số)</td></tr>
          <tr><td><code>rng.choice(x, 4, replace=True).mean()</code></td><td>Một trung bình bootstrap x̄*</td></tr>
          <tr><td><code>[...mean() for _ in range(B)]</code></td><td>Phân phối bootstrap (B giá trị)</td></tr>
        </tbody>
      </table></div>`
    },
    '10.6': {
      title: 'Sai số chuẩn bootstrap là độ lệch chuẩn của B trung bình x̄*',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'B mẫu bootstrap', v: 'x*₁, …, x*B', fs: 13.5 }, 'lấy .mean()',
        { bg: C.sun, tc: C.dark, k: 'B trung bình', v: 'x̄*₁, …, x̄*B', fs: 13.5 }, 'std()',
        { bg: C.red, tc: C.white, k: 'SE bootstrap', v: 'std(x̄*)', fs: 14.5 }
      )
    },
    '10.7': {
      title: 'Khoảng phân vị (percentile) 95% của phân phối bootstrap',
      html: (() => {
        const base = 122, cx = 250, sg = 52, sy = 76;
        const all = bellPath(cx, sy, base, sg, 0, -3.2, 3.2, 80);
        const mid = bellPath(cx, sy, base, sg, 0, -1.96, 1.96, 60);
        const lt = bellPath(cx, sy, base, sg, 0, -3.2, -1.96, 20);
        const rt = bellPath(cx, sy, base, sg, 0, 1.96, 3.2, 20);
        return svgWrap(500, 152, 'Phân vị 2.5% và 97.5% của bootstrap', `
          <path d="${polyD(mid, base)}" fill="${C.mint}"/>
          <path d="${polyD(lt, base)}" fill="${C.red}"/>
          <path d="${polyD(rt, base)}" fill="${C.red}"/>
          <path d="${polyD(all)}" fill="none" stroke="${C.white}" stroke-width="2"/>
          <line x1="30" y1="${base}" x2="470" y2="${base}" stroke="${C.line}" stroke-width="1.6"/>
          <text x="${cx}" y="92" fill="${C.dark}" font-size="14" font-weight="800" text-anchor="middle">95% ở giữa</text>
          <text x="96" y="88" fill="${C.white}" font-size="10.8" font-weight="700" text-anchor="middle">2,5%</text>
          <line x1="104" y1="94" x2="132" y2="114" stroke="${C.red}" stroke-width="1.5"/>
          <text x="404" y="88" fill="${C.white}" font-size="10.8" font-weight="700" text-anchor="middle">2,5%</text>
          <line x1="396" y1="94" x2="368" y2="114" stroke="${C.red}" stroke-width="1.5"/>
          <text x="${(cx-1.96*sg).toFixed(0)}" y="142" fill="${C.sun}" font-size="11.5" font-weight="800" text-anchor="middle">q₀.₀₂₅ = 396.5</text>
          <text x="${(cx+1.96*sg).toFixed(0)}" y="142" fill="${C.sun}" font-size="11.5" font-weight="800" text-anchor="middle">q₀.₉₇₅ = 428.0</text>
        `);
      })()
    },
    '10.8': {
      title: 'Khoảng tin cậy SE bootstrap: x̄ ± 2 × SE_boot',
      html: ciLine('395.6', '412', '428.4', '16.4', 'E = 2 × 8.2 = 16.4 giờ → cận dưới = 412 − 16.4 = 395.6 giờ')
    },
    '10.9': {
      title: 'Tăng số lượt lặp B chỉ giảm dao động mô phỏng',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Hành động</th><th>Giảm sai số mô phỏng?</th><th>Giảm sai số mẫu gốc?</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td>Tăng <code>B</code> (500 → 10000)</td><td class="sv-okbg">✓ Có</td><td class="sv-errbg">✗ Không</td></tr>
          <tr><td>Tăng cỡ mẫu thật <code>n</code></td><td class="sv-na">—</td><td class="sv-okbg">✓ Có</td></tr>
        </tbody>
      </table></div>`
    },
    '10.10': {
      title: 'So sánh hàm phân vị np.quantile cho khoảng 95% hai phía',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Lệnh NumPy</th><th>Vùng giữa thu được</th><th>Đúng?</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>np.quantile(m, [.025, .975])</code></td><td>97,5% − 2,5% = <b>95%</b></td><td class="sv-okbg">✓ Đúng</td></tr>
          <tr><td><code>np.quantile(m, [.05, .95])</code></td><td>95% − 5% = 90%</td><td class="sv-errbg">✗ Sai</td></tr>
          <tr><td><code>np.percentile(m, [.025, .975])</code></td><td>Nhầm đơn vị (0–100)</td><td class="sv-errbg">✗ Sai</td></tr>
        </tbody>
      </table></div>`
    },
    '10.11': {
      title: 'Cặp giả thuyết kiểm định tỉ lệ lỗi giảm xuống dưới 0.30',
      html: svgWrap(500, 92, 'Mốc H0 và miền đối thuyết H1 bên trái', `
        <line x1="36" y1="54" x2="464" y2="54" stroke="${C.line}" stroke-width="3"/>
        <line x1="36" y1="54" x2="250" y2="54" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="250" cy="54" r="7" fill="${C.sun}"/>
        <text x="250" y="28" fill="${C.sun}" font-size="12" font-weight="800" text-anchor="middle">H₀: p = 0.30</text>
        <text x="142" y="34" fill="${C.red}" font-size="12" font-weight="800" text-anchor="middle">← H₁: p &lt; 0.30</text>
        <text x="358" y="34" fill="${C.light}" font-size="11" text-anchor="middle">Không xét phía này</text>
        <text x="250" y="80" fill="${C.light}" font-size="10.8" text-anchor="middle">Kiểm định một phía trái theo câu hỏi "tỉ lệ lỗi có giảm không?"</text>
      `)
    },
    '10.12': {
      title: 'Số lỗi kỳ vọng dưới H₀ (n = 20, p₀ = 0.30)',
      html: svgWrap(500, 92, 'So sánh kỳ vọng 6 lỗi và quan sát 4 lỗi', `
        <text x="116" y="34" fill="${C.sky}" font-size="11.5" font-weight="700" text-anchor="end">Kỳ vọng E₀[K]</text>
        <rect x="132" y="20" width="260" height="20" rx="4" fill="${C.track}"/>
        <rect x="132" y="20" width="156" height="20" rx="4" fill="${C.sky}"/>
        <text x="404" y="35" fill="${C.sky}" font-size="12.5" font-weight="800">20 × 0.3 = 6 lỗi</text>
        <text x="116" y="70" fill="${C.white}" font-size="11.5" font-weight="700" text-anchor="end">Quan sát mẫu</text>
        <rect x="132" y="56" width="260" height="20" rx="4" fill="${C.track}"/>
        <rect x="132" y="56" width="104" height="20" rx="4" fill="${C.red}"/>
        <text x="404" y="71" fill="${C.white}" font-size="12.5" font-weight="800">4 lỗi</text>
      `)
    },
    '10.13': {
      title: 'So sánh p-value = 0.238 với mức ý nghĩa α = 0.05',
      html: svgWrap(500, 92, 'So sánh p-value với alpha', `
        <text x="116" y="34" fill="${C.red}" font-size="11.5" font-weight="700" text-anchor="end">Ngưỡng α</text>
        <rect x="132" y="20" width="260" height="20" rx="4" fill="${C.track}"/>
        <rect x="132" y="20" width="43" height="20" rx="4" fill="${C.red}"/>
        <text x="404" y="35" fill="${C.red}" font-size="12.5" font-weight="800">0.05</text>
        <text x="116" y="70" fill="${C.mint}" font-size="11.5" font-weight="700" text-anchor="end">p-value</text>
        <rect x="132" y="56" width="260" height="20" rx="4" fill="${C.track}"/>
        <rect x="132" y="56" width="206" height="20" rx="4" fill="${C.mint}"/>
        <text x="404" y="71" fill="${C.mint}" font-size="12.5" font-weight="800">0.238 (&gt; α)</text>
      `)
    },
    '10.14': {
      title: 'Kiểm tra điều kiện xấp xỉ chuẩn dưới H₀',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Điều kiện</th><th>Giá trị</th><th>Đạt ≥ 10?</th></tr></thead>
        <tbody>
          <tr><td><code>n·p₀</code></td><td>20 × 0.30 = <b>6</b></td><td class="sv-hl">✗ Không đạt</td></tr>
          <tr><td><code>n·(1 − p₀)</code></td><td>20 × 0.70 = <b>14</b></td><td class="sv-okbg">✓ Đạt</td></tr>
        </tbody>
      </table><div class="fl-sv-note">Vì <code>n·p₀ = 6 &lt; 10</code> → phải dùng <b>kiểm định Nhị thức chính xác</b></div></div>`
    },
    '10.15': {
      title: 'p-value Nhị thức đuôi trái: P₀(K ≤ 4)',
      html: svgWrap(500, 96, 'Các giá trị K từ 0 đến 4 trong binom.cdf', `
        ${[0,1,2,3,4,5,6,7,8].map(k => {
          const x = 34 + k * 48;
          const inTail = k <= 4;
          const h = [2,6,14,28,42,50,52,44,30][k];
          return `<rect x="${x}" y="${70-h}" width="34" height="${h}" rx="3" fill="${inTail?C.red:C.sky}"/>
            <text x="${x+17}" y="86" fill="${inTail?C.white:C.light}" font-size="11" font-weight="700" text-anchor="middle">${k}</text>`;
        }).join('')}
        <line x1="20" y1="70" x2="480" y2="70" stroke="${C.line}" stroke-width="1.5"/>
        <text x="148" y="18" fill="${C.red}" font-size="11" font-weight="800" text-anchor="middle">binom.cdf(4, 20, 0.3) = P(K ≤ 4)</text>
      `)
    },

    /* ==================== TUẦN 11: KIỂM ĐỊNH t, z & LỖI I/II ==================== */
    '11.1': {
      title: 'Quy đổi đơn vị về giây trước khi lập giả thuyết',
      html: svgWrap(500, 88, 'Mốc H0 360s và trung bình mẫu 370s', `
        <line x1="36" y1="50" x2="464" y2="50" stroke="${C.line}" stroke-width="3"/>
        <line x1="220" y1="50" x2="464" y2="50" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="220" cy="50" r="7" fill="${C.sun}"/>
        <circle cx="330" cy="50" r="6" fill="${C.white}"/>
        <text x="220" y="26" fill="${C.sun}" font-size="11.5" font-weight="800" text-anchor="middle">H₀: μ = 360s (6 phút)</text>
        <text x="372" y="26" fill="${C.red}" font-size="11.5" font-weight="800" text-anchor="middle">H₁: μ &gt; 360s →</text>
        <text x="330" y="74" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">x̄ = 370s</text>
      `)
    },
    '11.2': {
      title: 'Tính thống kê t một mẫu (df = 24)',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Sai số chuẩn SE', v: '25 / √25 = 5', fs: 13.5 }, 't = (x̄−μ₀)/SE',
        { bg: C.sun, tc: C.dark, k: 'Hiệu x̄ − μ₀', v: '370−360 = 10', fs: 13 }, '10 / 5',
        { bg: C.red, tc: C.white, k: 'Thống kê t', v: 't = 2.0', fs: 16 }
      )
    },
    '11.3': {
      title: 'Miền bác bỏ một phía phải: t = 2.0 > 1.711',
      html: (() => {
        const base = 122, cx = 230, sg = 50, sy = 76;
        const all = bellPath(cx, sy, base, sg, 24, -3.2, 3.2, 80);
        const rej = bellPath(cx, sy, base, sg, 24, 1.711, 3.2, 25);
        const xc = cx + 1.711 * sg, xt = cx + 2.0 * sg;
        return svgWrap(500, 152, 'Kiểm định một phía phải df=24', `
          <path d="${polyD(all, base)}" fill="${C.sky}"/>
          <path d="${polyD(rej, base)}" fill="${C.red}"/>
          <path d="${polyD(all)}" fill="none" stroke="${C.white}" stroke-width="2"/>
          <line x1="28" y1="${base}" x2="472" y2="${base}" stroke="${C.line}" stroke-width="1.6"/>
          <line x1="${xc.toFixed(1)}" y1="28" x2="${xc.toFixed(1)}" y2="${base}" stroke="${C.sun}" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="${xt.toFixed(1)}" cy="${base}" r="5.5" fill="${C.white}" stroke="${C.red}" stroke-width="2"/>
          <text x="${xc.toFixed(1)}" y="22" fill="${C.sun}" font-size="11" font-weight="800" text-anchor="middle">t₀.₀₅;₂₄ = 1.711</text>
          <text x="${xt.toFixed(1)+14}" y="142" fill="${C.white}" font-size="11" font-weight="800" text-anchor="middle">t = 2.0 (Bác bỏ H₀)</text>
          <text x="${cx}" y="92" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">Chưa bác bỏ</text>
          <text x="398" y="88" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">α = 5%</text>
          <line x1="388" y1="94" x2="352" y2="112" stroke="${C.red}" stroke-width="1.5"/>
        `);
      })()
    },
    '11.4': {
      title: 'Hậu quả của việc lén đổi đuôi sau khi xem dữ liệu',
      html: svgWrap(500, 96, 'Tỉ lệ sai loại I tăng gấp đôi từ 5% lên 10%', `
        <text x="148" y="34" fill="${C.mint}" font-size="11.5" font-weight="700" text-anchor="end">Chốt trước (đúng)</text>
        <rect x="164" y="20" width="240" height="20" rx="4" fill="${C.track}"/>
        <rect x="164" y="20" width="84" height="20" rx="4" fill="${C.mint}"/>
        <text x="416" y="35" fill="${C.mint}" font-size="12.5" font-weight="800">α = 5%</text>
        <text x="148" y="70" fill="${C.red}" font-size="11.5" font-weight="700" text-anchor="end">Đổi đuôi sau (sai)</text>
        <rect x="164" y="56" width="240" height="20" rx="4" fill="${C.track}"/>
        <rect x="164" y="56" width="168" height="20" rx="4" fill="${C.red}"/>
        <text x="416" y="71" fill="${C.red}" font-size="12.5" font-weight="800">2α = 10% (×2)</text>
      `)
    },
    '11.5': {
      title: 'Liên hệ giữa t.cdf và t.sf cho đuôi phải',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Hàm scipy.stats.t</th><th>Ý nghĩa vùng xác suất</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>t.sf(2, 24)</code></td><td class="sv-hl"><b>P(T₂₄ ≥ 2)</b> — đuôi phải (p-value)</td></tr>
          <tr><td><code>t.cdf(2, 24)</code></td><td>P(T₂₄ ≤ 2) — đuôi trái</td></tr>
          <tr><td><code>2 * t.sf(2, 24)</code></td><td>p-value hai phía</td></tr>
        </tbody>
      </table></div>`
    },
    '11.6': {
      title: 'Tỉ lệ mẫu: 300 / 1000 khách thích công thức mới',
      html: svgWrap(480, 74, 'Thanh tỉ lệ 300 thích và 700 không thích', `
        <rect x="16" y="12" width="134" height="32" rx="5" fill="${C.red}"/>
        <rect x="154" y="12" width="310" height="32" rx="5" fill="${C.sky}"/>
        <text x="83" y="33" fill="${C.white}" font-size="12" font-weight="800" text-anchor="middle">300 (p̂ = 0.30)</text>
        <text x="309" y="33" fill="${C.dark}" font-size="12.5" font-weight="800" text-anchor="middle">700 khách khác (0.70)</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">Tổng mẫu n = 1000 khách hàng</text>
      `)
    },
    '11.7': {
      title: 'Số lượng kỳ vọng dưới H₀: p₀ = 0.24',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Đại lượng</th><th>Công thức</th><th>Giá trị</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td>Số thích kỳ vọng</td><td><code>n · p₀</code></td><td class="sv-hl"><b>240</b> (≥ 10)</td></tr>
          <tr><td>Số không thích kỳ vọng</td><td><code>n · (1 − p₀)</code></td><td class="sv-okbg">760 (≥ 10)</td></tr>
        </tbody>
      </table></div>`
    },
    '11.8': {
      title: 'Thống kê z kiểm định tỉ lệ',
      html: flow3(
        { bg: C.sky, tc: C.dark, k: 'Hiệu p̂ − p₀', v: '0.30−0.24 = 0.06', fs: 12 }, '÷ SE₀',
        { bg: C.sun, tc: C.dark, k: 'SE₀ dưới H₀', v: '0.0135', fs: 15 }, '0.06 / 0.0135',
        { bg: C.red, tc: C.white, k: 'Thống kê z', v: 'z ≈ 4.44', fs: 15.5 }
      )
    },
    '11.9': {
      title: 'Quyết định kiểm định: z = 4.44 vượt xa mốc 1.645',
      html: svgWrap(500, 88, 'So sánh z=4.44 với mốc 1.645', `
        <line x1="32" y1="50" x2="468" y2="50" stroke="${C.line}" stroke-width="3"/>
        <line x1="185" y1="50" x2="468" y2="50" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="185" cy="50" r="6.5" fill="${C.sun}"/>
        <circle cx="430" cy="50" r="7" fill="${C.white}" stroke="${C.red}" stroke-width="2.5"/>
        <text x="185" y="26" fill="${C.sun}" font-size="11.5" font-weight="800" text-anchor="middle">z₀.₀₅ = 1.645</text>
        <text x="415" y="26" fill="${C.white}" font-size="12" font-weight="800" text-anchor="middle">z ≈ 4.44</text>
        <text x="326" y="76" fill="${C.red}" font-size="11.5" font-weight="800" text-anchor="middle">Nằm sâu trong miền bác bỏ → Bác bỏ H₀</text>
      `)
    },
    '11.10': {
      title: 'Sai số chuẩn SE₀ dùng p₀ (không dùng p̂)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Trường hợp</th><th>Công thức</th><th>Code Python</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><b>Kiểm định (dùng p₀ = 0.24)</b></td><td>√(0.24 × 0.76 / 1000)</td><td class="sv-hl"><code>np.sqrt(.24*.76/1000)</code></td></tr>
          <tr><td>Khoảng tin cậy (dùng p̂ = 0.30)</td><td>√(0.30 × 0.70 / 1000)</td><td><code>np.sqrt(.30*.70/1000)</code></td></tr>
        </tbody>
      </table></div>`
    },
    '11.11': {
      title: 'Ma trận quyết định: sai loại I (α = 0.05)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Thực tế \\ Quyết định</th><th>Báo động (bác bỏ H₀)</th><th>Không báo động</th></tr></thead>
        <tbody>
          <tr><th>μ = 150°F (H₀ đúng)</th><td class="sv-hl"><b>α = 5% (Sai loại I)</b></td><td class="sv-okbg">95% (Đúng)</td></tr>
          <tr><th>μ = 155°F (H₀ sai)</th><td>80% (Lực 1−β)</td><td>20% (Sai loại II)</td></tr>
        </tbody>
      </table></div>`
    },
    '11.12': {
      title: 'Ma trận quyết định: sai loại II (β = 1 − 0.80 = 0.20)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Thực tế \\ Quyết định</th><th>Báo động (bác bỏ H₀)</th><th>Không báo động</th></tr></thead>
        <tbody>
          <tr><th>μ = 150°F (H₀ đúng)</th><td>5% (Sai loại I)</td><td>95% (Đúng)</td></tr>
          <tr><th>μ = 155°F (H₀ sai)</th><td class="sv-okbg">80% (Lực 1−β)</td><td class="sv-hl"><b>β = 20% (Sai loại II)</b></td></tr>
        </tbody>
      </table></div>`
    },
    '11.13': {
      title: 'Lực kiểm định (Power) tại μ = 155°F',
      html: svgWrap(480, 74, 'Thanh lực kiểm định 80% và sai loại II 20%', `
        <rect x="16" y="12" width="352" height="32" rx="5" fill="${C.mint}"/>
        <rect x="372" y="12" width="92" height="32" rx="5" fill="${C.red}"/>
        <text x="192" y="33" fill="${C.dark}" font-size="13" font-weight="800" text-anchor="middle">Lực (1 − β) = 0.80</text>
        <text x="418" y="33" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">β = 0.20</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">Khi thực tế μ = 155°F, báo động đúng 80% số lần</text>
      `)
    },
    '11.14': {
      title: 'Diễn giải sai loại II trong ngữ cảnh báo động nhiệt',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Sai lầm</th><th>Ký hiệu</th><th>Trong bài nước nóng</th></tr></thead>
        <tbody>
          <tr><td>Sai loại I</td><td>α</td><td>Báo động giả khi nước an toàn (150°F)</td></tr>
          <tr class="sv-row-hl"><td><b>Sai loại II</b></td><td><b>β</b></td><td class="sv-hl"><b>Bỏ sót khi nước quá nóng (155°F)</b></td></tr>
        </tbody>
      </table></div>`
    },
    '11.15': {
      title: 'Đảo mảng Boolean ~alarm để ước lượng β',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Biểu thức (khi μ = 155°F)</th><th>Ý nghĩa xác suất</th><th>Xấp xỉ</th></tr></thead>
        <tbody>
          <tr><td><code>alarm.mean()</code></td><td>Lực kiểm định (1 − β)</td><td>0.80</td></tr>
          <tr class="sv-row-hl"><td><code>(~alarm).mean()</code></td><td class="sv-hl"><b>Sai loại II (β)</b></td><td class="sv-hl"><b>0.20</b></td></tr>
        </tbody>
      </table></div>`
    },

    /* ==================== TUẦN 12: SUY LUẬN NHÂN QUẢ ==================== */
    '12.1': {
      title: 'Tác động cá thể của người thứ 3: τ₃ = 71 − 75 = −4',
      html: poTable('i3') + `<div class="fl-sv-note">Hàng 3: Y₃(1) = 71, Y₃(0) = 75 → <b>τ₃ = −4</b></div>`
    },
    '12.2': {
      title: 'ATE = trung bình tác động cá thể trên cả 4 người',
      html: poTable('all') + `<div class="fl-sv-note"><b>ATE</b> = (2 + 3 − 4 − 6) / 4 = −5 / 4 = <b>−1.25</b></div>`
    },
    '12.3': {
      title: 'ATT = trung bình tác động trên nhóm nhận can thiệp (Z = 1)',
      html: poTable('att') + `<div class="fl-sv-note"><b>ATT</b> = (2 + 3) / 2 = 5 / 2 = <b>+2.5</b></div>`
    },
    '12.4': {
      title: 'Mối liên hệ ATE = p·ATT + (1−p)·ATC',
      html: svgWrap(500, 96, 'So sánh ATT, ATE và ATC', `
        <rect x="14" y="16" width="142" height="58" rx="6" fill="${C.mint}"/>
        <text x="85" y="38" fill="${C.dark}" font-size="11" font-weight="700" text-anchor="middle">ATT (Z = 1)</text>
        <text x="85" y="61" fill="${C.dark}" font-size="17" font-weight="800" text-anchor="middle">+2.5</text>
        <rect x="179" y="16" width="142" height="58" rx="6" fill="${C.sun}"/>
        <text x="250" y="38" fill="${C.dark}" font-size="11" font-weight="700" text-anchor="middle">ATE (cả 4)</text>
        <text x="250" y="61" fill="${C.dark}" font-size="17" font-weight="800" text-anchor="middle">−1.25</text>
        <rect x="344" y="16" width="142" height="58" rx="6" fill="${C.red}"/>
        <text x="415" y="38" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">ATC (Z = 0)</text>
        <text x="415" y="61" fill="${C.white}" font-size="17" font-weight="800" text-anchor="middle">−5.0</text>
        <text x="250" y="89" fill="${C.light}" font-size="10.6" text-anchor="middle">0.5 × (+2.5) + 0.5 × (−5.0) = −1.25</text>
      `)
    },
    '12.5': {
      title: 'Chỉ mục Boolean d[z==0].mean() tính ATC',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Người</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
        <tbody>
          <tr><th><code>z</code></th><td>1</td><td>1</td><td class="sv-hl">0</td><td class="sv-hl">0</td></tr>
          <tr><th><code>d</code></th><td class="sv-na">+2</td><td class="sv-na">+3</td><td class="sv-hl">−4</td><td class="sv-hl">−6</td></tr>
        </tbody>
      </table><div class="fl-sv-note"><code>d[z==0].mean()</code> = (−4 − 6) / 2 = <b>−5 = ATC</b></div></div>`
    },
    '12.6': {
      title: 'Vi phạm SUTVA: hiệu ứng lan truyền từ hàng xóm',
      html: svgWrap(480, 96, 'Minh họa hiệu ứng can nhiễu giữa hai người', `
        <rect x="26" y="22" width="136" height="52" rx="7" fill="${C.sky}"/>
        <text x="94" y="45" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">Hàng xóm j</text>
        <text x="94" y="63" fill="${C.dark}" font-size="10.5" text-anchor="middle">nhận can thiệp Zⱼ</text>
        <line x1="168" y1="48" x2="296" y2="48" stroke="${C.red}" stroke-width="3" stroke-dasharray="5 3"/>
        <polygon points="302,48 292,42 292,54" fill="${C.red}"/>
        <text x="234" y="36" fill="${C.red}" font-size="11" font-weight="800" text-anchor="middle">can nhiễu (spillover)</text>
        <rect x="308" y="22" width="146" height="52" rx="7" fill="${C.red}"/>
        <text x="381" y="45" fill="${C.white}" font-size="11.5" font-weight="800" text-anchor="middle">Kết quả người i</text>
        <text x="381" y="63" fill="${C.white}" font-size="10.5" text-anchor="middle">bị thay đổi theo Zⱼ</text>
      `)
    },
    '12.7': {
      title: 'Đồ thị nhân quả: biến nhiễu chưa đo mở đường giả',
      html: svgWrap(480, 132, 'Sơ đồ biến nhiễu chưa đo', `
        <rect x="160" y="10" width="160" height="42" rx="7" fill="${C.sun}"/>
        <text x="240" y="36" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">Mức bệnh (chưa đo)</text>
        <line x1="196" y1="54" x2="112" y2="82" stroke="${C.red}" stroke-width="2.5"/>
        <polygon points="106,84 117,86 113,76" fill="${C.red}"/>
        <line x1="284" y1="54" x2="368" y2="82" stroke="${C.red}" stroke-width="2.5"/>
        <polygon points="374,84 367,76 363,86" fill="${C.red}"/>
        <rect x="24" y="84" width="148" height="40" rx="7" fill="${C.sky}"/>
        <text x="98" y="109" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">Chọn thuốc (Z)</text>
        <rect x="308" y="84" width="148" height="40" rx="7" fill="${C.mint}"/>
        <text x="382" y="109" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">Kết quả (Y)</text>
      `)
    },
    '12.8': {
      title: 'Vi phạm chồng lấn (positivity): P(Z = 1 | tầng) = 0',
      html: svgWrap(480, 88, 'Tầng bị cấm dùng thuốc mới có xác suất Z=1 bằng 0', `
        <text x="150" y="32" fill="${C.light}" font-size="11.5" font-weight="700" text-anchor="end">Tầng bình thường</text>
        <rect x="166" y="18" width="210" height="20" rx="4" fill="${C.sky}"/>
        <rect x="276" y="18" width="100" height="20" rx="4" fill="${C.mint}"/>
        <text x="392" y="33" fill="${C.mint}" font-size="11.5" font-weight="800">Đủ Z=0, Z=1</text>
        <text x="150" y="68" fill="${C.white}" font-size="11.5" font-weight="700" text-anchor="end">Tầng bị cấm</text>
        <rect x="166" y="54" width="210" height="20" rx="4" fill="${C.red}"/>
        <text x="271" y="69" fill="${C.white}" font-size="11" font-weight="800" text-anchor="middle">100% Z = 0</text>
        <text x="392" y="69" fill="${C.red}" font-size="11.5" font-weight="800">P(Z=1) = 0</text>
      `)
    },
    '12.9': {
      title: 'Tăng cỡ mẫu n không sửa được lỗi cấu trúc P = 0',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Cỡ mẫu n</th><th>P(Z = 1 | tầng cấm)</th><th>P(có ≥ 1 người dùng thuốc mới)</th></tr></thead>
        <tbody>
          <tr><td>n = 100</td><td>0</td><td>1 − 1¹⁰⁰ = <b>0</b></td></tr>
          <tr><td>n = 10 000</td><td>0</td><td>1 − 1¹⁰⁰⁰⁰ = <b>0</b></td></tr>
          <tr class="sv-row-hl"><td>Mọi n hữu hạn</td><td>0</td><td class="sv-hl"><b>Vẫn bằng 0</b></td></tr>
        </tbody>
      </table></div>`
    },
    '12.10': {
      title: 'Ý nghĩa khi df.groupby("tang").Z.mean() trả về 0',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Giá trị .Z.mean()</th><th>Nhận xét</th><th>Chồng lấn?</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><b>0</b></td><td>Mọi người trong tầng đều Z = 0</td><td class="sv-hl">✗ Vi phạm</td></tr>
          <tr><td>0.45</td><td>Có cả Z = 0 lẫn Z = 1</td><td class="sv-okbg">✓ Đạt</td></tr>
          <tr><td>1</td><td>Mọi người trong tầng đều Z = 1</td><td class="sv-hl">✗ Vi phạm</td></tr>
        </tbody>
      </table></div>`
    },
    '12.11': {
      title: 'Thiết kế bắt chéo (crossover): 20 người = 20 cặp tự đối chứng',
      html: svgWrap(480, 96, 'Mỗi vận động viên bơi 2 lượt', `
        <rect x="24" y="18" width="144" height="58" rx="7" fill="${C.sky}"/>
        <text x="96" y="42" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">20 vận động viên</text>
        <text x="96" y="61" fill="${C.dark}" font-size="10.8" text-anchor="middle">Mỗi người 2 lượt</text>
        <text x="196" y="54" fill="${C.white}" font-size="20" text-anchor="middle">→</text>
        <rect x="224" y="18" width="232" height="58" rx="7" fill="${C.mint}"/>
        <text x="340" y="42" fill="${C.dark}" font-size="11.5" font-weight="800" text-anchor="middle">20 cặp (áo nano, áo thường)</text>
        <text x="340" y="61" fill="${C.dark}" font-size="10.8" text-anchor="middle">Loại bỏ khác biệt thể lực giữa người</text>
      `)
    },
    '12.12': {
      title: 'Hiệu trong cặp luôn giữ cố định thứ tự: nano − thường',
      html: svgWrap(480, 90, 'Tính hiệu thời gian bơi nano trừ thường', `
        <rect x="18" y="18" width="130" height="52" rx="6" fill="${C.sky}"/>
        <text x="83" y="38" fill="${C.dark}" font-size="10.8" font-weight="700" text-anchor="middle">Áo nano (lượt 1)</text>
        <text x="83" y="59" fill="${C.dark}" font-size="16" font-weight="800" text-anchor="middle">58 giây</text>
        <text x="168" y="52" fill="${C.white}" font-size="22" font-weight="800" text-anchor="middle">−</text>
        <rect x="188" y="18" width="130" height="52" rx="6" fill="${C.sun}"/>
        <text x="253" y="38" fill="${C.dark}" font-size="10.8" font-weight="700" text-anchor="middle">Áo thường (lượt 2)</text>
        <text x="253" y="59" fill="${C.dark}" font-size="16" font-weight="800" text-anchor="middle">60 giây</text>
        <text x="338" y="52" fill="${C.white}" font-size="22" font-weight="800" text-anchor="middle">=</text>
        <rect x="358" y="18" width="104" height="52" rx="6" fill="${C.red}"/>
        <text x="410" y="38" fill="${C.white}" font-size="10.8" font-weight="700" text-anchor="middle">Hiệu dᵢ</text>
        <text x="410" y="59" fill="${C.white}" font-size="17" font-weight="800" text-anchor="middle">−2 giây</text>
      `)
    },
    '12.13': {
      title: 'Thiết kế AB/BA cân bằng: chia đều 20 người cho 2 thứ tự',
      html: svgWrap(480, 92, 'Chia đều 10 người mỗi thứ tự AB và BA', `
        <rect x="16" y="14" width="214" height="64" rx="7" fill="${C.sky}"/>
        <text x="123" y="39" fill="${C.dark}" font-size="12" font-weight="800" text-anchor="middle">Thứ tự AB (10 người)</text>
        <text x="123" y="61" fill="${C.dark}" font-size="11.2" font-weight="600" text-anchor="middle">Nano trước → Thường sau</text>
        <rect x="250" y="14" width="214" height="64" rx="7" fill="${C.mint}"/>
        <text x="357" y="39" fill="${C.dark}" font-size="12" font-weight="800" text-anchor="middle">Thứ tự BA (10 người)</text>
        <text x="357" y="61" fill="${C.dark}" font-size="11.2" font-weight="600" text-anchor="middle">Thường trước → Nano sau</text>
      `)
    },
    '12.14': {
      title: 'Ngẫu nhiên hóa thứ tự để triệt tiêu hiệu ứng mỏi/lượt',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Cách sắp xếp</th><th>Hiệu ứng lượt bơi</th><th>Tách được tác động áo?</th></tr></thead>
        <tbody>
          <tr><td>Luôn nano trước</td><td>Bị cộng dồn vào áo</td><td class="sv-hl">✗ Trộn lẫn</td></tr>
          <tr class="sv-row-hl"><td><b>Cân bằng AB/BA</b></td><td>Triệt tiêu lẫn nhau</td><td class="sv-okbg">✓ Tách sạch</td></tr>
        </tbody>
      </table></div>`
    },
    '12.15': {
      title: 'rng.permutation(ids)[:10] chọn 10 người ngẫu nhiên cho thứ tự 1',
      html: svgWrap(480, 90, 'Cắt 10 mã đầu sau khi xáo trộn ngẫu nhiên 20 mã', `
        <rect x="16" y="18" width="128" height="52" rx="6" fill="${C.sun}"/>
        <text x="80" y="40" fill="${C.dark}" font-size="11" font-weight="800" text-anchor="middle">20 mã ids</text>
        <text x="80" y="59" fill="${C.dark}" font-size="10.2" text-anchor="middle">permutation()</text>
        <text x="164" y="51" fill="${C.white}" font-size="18" text-anchor="middle">→</text>
        <rect x="184" y="18" width="134" height="52" rx="6" fill="${C.red}"/>
        <text x="251" y="40" fill="${C.white}" font-size="11" font-weight="800" text-anchor="middle">[:10] (10 mã)</text>
        <text x="251" y="59" fill="${C.white}" font-size="10.2" text-anchor="middle">Thứ tự AB</text>
        <rect x="330" y="18" width="134" height="52" rx="6" fill="${C.sky}"/>
        <text x="397" y="40" fill="${C.dark}" font-size="11" font-weight="800" text-anchor="middle">[10:] (10 mã)</text>
        <text x="397" y="59" fill="${C.dark}" font-size="10.2" text-anchor="middle">Thứ tự BA</text>
      `)
    }
  });
})();
