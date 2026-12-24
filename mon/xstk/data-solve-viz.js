// Minh họa trực quan (sơ đồ, bảng biểu, biểu đồ) cho phần Giải thích XSTK.
// Phong cách phẳng: KHÔNG khung lồng nhau, KHÔNG màu neon, KHÔNG xuyên thấu.
// Bộ màu: Đỏ (#e53935) & Trắng (#ffffff) kết hợp màu tươi sáng tương phản đặc:
// Xanh trời (#4da6ff), Vàng nắng (#ffd166), Xanh lá tươi (#4cc98b), Chữ xám sáng (#d7dbe2).
// Bản thử nghiệm: Tuần 5 (Xác suất) & Tuần 9 (Khoảng tin cậy).
(function () {
  'use strict';

  const C = {
    bg: '#323437',      // nền trang
    track: '#434851',   // nền thanh trống đặc
    line: '#6c727c',    // trục & đường chia rõ
    white: '#ffffff',   // trắng tinh
    light: '#d7dbe2',   // chữ phụ sáng rõ
    dark: '#192028',    // chữ tối trên nền vàng/xanh lá/xanh trời sáng
    red: '#e53935',     // đỏ chủ đạo
    sky: '#4da6ff',     // xanh trời tươi
    sun: '#ffd166',     // vàng nắng tươi
    mint: '#4cc98b'     // xanh lá tươi
  };

  function svgWrap(w, h, label, body) {
    return `<svg class="fl-sv-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  }

  /* Đường cong bell chuẩn tắc & t */
  function bellPath(cx, sy, baseY, sigma, df, xMin, xMax, steps) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = xMin + (xMax - xMin) * (i / steps);
      const y = df
        ? Math.pow(1 + (t * t) / df, -(df + 1) / 2)
        : Math.exp(-0.5 * t * t);
      pts.push([cx + t * sigma, baseY - y * sy]);
    }
    return pts;
  }

  function polyD(pts, closeBaseY) {
    if (!pts.length) return '';
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) d += ` L ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
    if (closeBaseY !== undefined) {
      d += ` L ${pts[pts.length - 1][0].toFixed(1)} ${closeBaseY} L ${pts[0][0].toFixed(1)} ${closeBaseY} Z`;
    }
    return d;
  }

  /* Cây xác suất Joe đi mưa/khô -> muộn/không muộn (nới thoáng, không đè chữ) */
  function joeTree(hl) {
    // hl: 'rm' (5.11), 'all' (5.12), 'nm' (5.13), 'post' (5.14)
    const cL1 = (hl === 'rm' || hl === 'post' || hl === 'nm' || hl === 'all') ? C.sky : C.line;
    const cL2 = (hl === 'all' || hl === 'nm' || hl === 'post') ? C.sun : C.line;
    const cRM = (hl === 'rm' || hl === 'post' || hl === 'all') ? C.red : C.line;
    const cRN = (hl === 'nm' || hl === 'all') ? C.mint : C.line;
    const cDM = hl === 'post' ? C.red : (hl === 'all' ? C.red : C.line);
    const cDN = (hl === 'nm' || hl === 'all') ? C.mint : C.line;
    return svgWrap(520, 198, 'Cây xác suất thời tiết và đi muộn', `
      <!-- Gốc & nhánh cấp 1 -->
      <circle cx="28" cy="100" r="5.5" fill="${C.white}"/>
      <line x1="33" y1="100" x2="128" y2="52" stroke="${cL1}" stroke-width="2.4"/>
      <line x1="33" y1="100" x2="128" y2="148" stroke="${cL2}" stroke-width="2.4"/>
      <text x="68" y="58" fill="${cL1 === C.line ? C.light : C.sky}" font-size="11.5" font-weight="700" text-anchor="middle">Mưa · 0,7</text>
      <text x="68" y="152" fill="${cL2 === C.line ? C.light : C.sun}" font-size="11.5" font-weight="700" text-anchor="middle">Khô · 0,3</text>
      <circle cx="132" cy="52" r="5" fill="${cL1}"/>
      <circle cx="132" cy="148" r="5" fill="${cL2}"/>

      <!-- Nhánh cấp 2 (chữ đặt tách hẳn trên/dưới đường nối) -->
      <line x1="137" y1="52" x2="274" y2="30" stroke="${cRM}" stroke-width="${hl==='rm'||hl==='post'?3.2:2.2}"/>
      <line x1="137" y1="52" x2="274" y2="74" stroke="${cRN}" stroke-width="${hl==='nm'?3.2:2.2}"/>
      <text x="206" y="25" fill="${cRM===C.line?C.light:C.white}" font-size="11" font-weight="700" text-anchor="middle">Muộn · 0,3</text>
      <text x="206" y="84" fill="${cRN===C.line?C.light:C.white}" font-size="11" font-weight="700" text-anchor="middle">Đúng giờ · 0,7</text>

      <line x1="137" y1="148" x2="274" y2="126" stroke="${cDM}" stroke-width="${hl==='post'?2.8:2.2}"/>
      <line x1="137" y1="148" x2="274" y2="170" stroke="${cDN}" stroke-width="${hl==='nm'?2.8:2.2}"/>
      <text x="206" y="121" fill="${cDM===C.line?C.light:C.white}" font-size="11" font-weight="700" text-anchor="middle">Muộn · 0,1</text>
      <text x="206" y="180" fill="${cDN===C.line?C.light:C.white}" font-size="11" font-weight="700" text-anchor="middle">Đúng giờ · 0,9</text>

      <!-- Kết quả nhân -->
      <text x="286" y="34" fill="${hl==='rm'||hl==='post'||hl==='all'?C.red:C.light}" font-size="11.5" font-weight="700">0,7 × 0,3 = 0,21</text>
      <text x="286" y="78" fill="${hl==='nm'||hl==='all'?C.mint:C.light}" font-size="11.5" font-weight="700">0,7 × 0,7 = 0,49</text>
      <text x="286" y="130" fill="${hl==='post'||hl==='all'?C.red:C.light}" font-size="11.5" font-weight="700">0,3 × 0,1 = 0,03</text>
      <text x="286" y="174" fill="${hl==='nm'||hl==='all'?C.mint:C.light}" font-size="11.5" font-weight="700">0,3 × 0,9 = 0,27</text>

      <line x1="414" y1="16" x2="414" y2="182" stroke="${C.line}"/>
      ${hl === 'rm' ? `<text x="468" y="32" fill="${C.red}" font-size="14" font-weight="800" text-anchor="middle">0,21</text><text x="468" y="49" fill="${C.light}" font-size="10.5" text-anchor="middle">mưa ∩ muộn</text>` : ''}
      ${hl === 'all' ? `<text x="468" y="64" fill="${C.red}" font-size="11" font-weight="700" text-anchor="middle">Muộn</text><text x="468" y="82" fill="${C.red}" font-size="14" font-weight="800" text-anchor="middle">0,24</text><text x="468" y="118" fill="${C.mint}" font-size="11" font-weight="700" text-anchor="middle">Không muộn</text><text x="468" y="136" fill="${C.mint}" font-size="14" font-weight="800" text-anchor="middle">0,76</text>` : ''}
      ${hl === 'nm' ? `<text x="468" y="70" fill="${C.mint}" font-size="14" font-weight="800" text-anchor="middle">0,49</text><text x="468" y="87" fill="${C.light}" font-size="10.5" text-anchor="middle">mưa ∩ đ.giờ</text><text x="468" y="124" fill="${C.white}" font-size="10.8" font-weight="700" text-anchor="middle">Tổng đ.giờ</text><text x="468" y="142" fill="${C.mint}" font-size="12" font-weight="800" text-anchor="middle">0,49 + 0,27</text><text x="468" y="158" fill="${C.white}" font-size="12.5" font-weight="800" text-anchor="middle">= 0,76</text>` : ''}
      ${hl === 'post' ? `<text x="468" y="60" fill="${C.red}" font-size="12" font-weight="700" text-anchor="middle">0,21 / 0,24</text><text x="468" y="80" fill="${C.white}" font-size="14" font-weight="800" text-anchor="middle">= 7 / 8</text><text x="468" y="98" fill="${C.light}" font-size="11" text-anchor="middle">(0,875)</text>` : ''}
    `);
  }

  /* Sơ đồ Venn 100 mối hàn (màu đặc tươi, chữ tách hẳn khỏi đường tròn) */
  function weldVenn(mode) {
    const fillA = mode === 'cond' ? C.sky : C.sun;
    const fillB = mode === 'onlyB' ? C.red : C.mint;
    const fillI = (mode === 'inter' || mode === 'cond') ? C.red : C.white;
    const txtA = C.dark;
    const txtB = mode === 'onlyB' ? C.white : C.dark;
    const txtI = (mode === 'inter' || mode === 'cond') ? C.white : C.dark;
    const hlText = mode === 'inter'
      ? `|A ∩ B| = 20 + 30 − 44 = 6`
      : mode === 'onlyB'
        ? `|B \\ A| = 30 − 6 = 24  ⇒  24 / 100 = 0,24`
        : `Chỉ xét vòng A (20):  6 / 20 = 0,30`;
    return svgWrap(480, 186, 'Sơ đồ Venn 100 mối hàn', `
      <text x="16" y="20" fill="${C.white}" font-size="11.2" font-weight="700">Ω = 100 mối hàn</text>
      <text x="464" y="20" fill="${C.light}" font-size="11.2" text-anchor="end">Ngoài A ∪ B: 56</text>
      <text x="160" y="39" fill="${C.white}" font-size="12" font-weight="700" text-anchor="middle">A (20)</text>
      <text x="320" y="39" fill="${mode==='onlyB'?C.red:C.white}" font-size="12" font-weight="700" text-anchor="middle">B (30)</text>
      <defs>
        <clipPath id="sv-venn-a-${mode}"><circle cx="204" cy="99" r="52"/></clipPath>
      </defs>
      <circle cx="204" cy="99" r="52" fill="${fillA}" stroke="${C.white}" stroke-width="2.2"/>
      <circle cx="276" cy="99" r="52" fill="${fillB}" stroke="${C.white}" stroke-width="2.2"/>
      <circle cx="276" cy="99" r="52" fill="${fillI}" clip-path="url(#sv-venn-a-${mode})" stroke="${C.white}" stroke-width="1.6"/>
      <circle cx="204" cy="99" r="52" fill="none" stroke="${C.white}" stroke-width="2.2"/>
      <text x="180" y="105" fill="${txtA}" font-size="16" font-weight="800" text-anchor="middle">14</text>
      <text x="240" y="105" fill="${txtI}" font-size="17" font-weight="800" text-anchor="middle">6</text>
      <text x="300" y="105" fill="${txtB}" font-size="16" font-weight="800" text-anchor="middle">24</text>
      <text x="240" y="175" fill="${C.white}" font-size="12" font-weight="700" text-anchor="middle">${hlText}</text>
    `);
  }

  /* Trục khoảng tin cậy đối xứng (rộng rãi, không đè chữ) */
  function ciLine(opts) {
    const u = opts.unit ? ' ' + opts.unit : '';
    return svgWrap(500, 126, opts.label || 'Trục khoảng tin cậy', `
      <line x1="28" y1="68" x2="472" y2="68" stroke="${C.line}" stroke-width="2"/>
      <line x1="112" y1="68" x2="388" y2="68" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="112" cy="68" r="6" fill="${C.white}" stroke="${C.red}" stroke-width="2.5"/>
      <circle cx="388" cy="68" r="6" fill="${C.white}" stroke="${C.red}" stroke-width="2.5"/>
      <circle cx="250" cy="68" r="6.5" fill="${C.sun}"/>

      <line x1="116" y1="36" x2="244" y2="36" stroke="${C.sun}" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="256" y1="36" x2="384" y2="36" stroke="${C.sun}" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="112" y1="28" x2="112" y2="56" stroke="${C.light}" stroke-width="1.2"/>
      <line x1="250" y1="28" x2="250" y2="56" stroke="${C.sun}" stroke-width="1.4"/>
      <line x1="388" y1="28" x2="388" y2="56" stroke="${C.light}" stroke-width="1.2"/>
      <text x="181" y="21" fill="${C.sun}" font-size="11.5" font-weight="700" text-anchor="middle">−E = −${opts.E}</text>
      <text x="319" y="21" fill="${C.sun}" font-size="11.5" font-weight="700" text-anchor="middle">+E = +${opts.E}</text>

      <text x="112" y="96" fill="${C.white}" font-size="12.5" font-weight="700" text-anchor="middle">${opts.low}${u}</text>
      <text x="250" y="96" fill="${C.sun}" font-size="13" font-weight="800" text-anchor="middle">${opts.mid}${u}</text>
      <text x="388" y="96" fill="${C.white}" font-size="12.5" font-weight="700" text-anchor="middle">${opts.high}${u}</text>
      ${opts.extra ? `<text x="250" y="118" fill="${C.light}" font-size="10.8" text-anchor="middle">${opts.extra}</text>` : ''}
    `);
  }

  /* ---------- dữ liệu minh họa cho từng câu ---------- */
  window.XSTK_SOLVE_VIZ = {
    /* ==================== TUẦN 5: XÁC SUẤT ==================== */
    '5.1': {
      title: 'Sơ đồ Venn: phần giao bị đếm lặp',
      html: weldVenn('inter')
    },
    '5.2': {
      title: 'Sơ đồ Venn: chỉ B đánh dấu (B \\ A)',
      html: weldVenn('onlyB')
    },
    '5.3': {
      title: 'Thu hẹp không gian mẫu về vòng A',
      html: weldVenn('cond')
    },
    '5.4': {
      title: 'Bảng xác suất 2×2 kiểm tra độc lập',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th></th><th>B (đánh dấu)</th><th>Bᶜ (không)</th><th>Tổng biên</th></tr></thead>
        <tbody>
          <tr><th>A (đánh dấu)</th><td class="sv-hl">0,06</td><td>0,14</td><td><b>0,20</b></td></tr>
          <tr><th>Aᶜ (không)</th><td>0,24</td><td>0,56</td><td><b>0,80</b></td></tr>
          <tr><th>Tổng biên</th><td><b>0,30</b></td><td><b>0,70</b></td><td><b>1,00</b></td></tr>
        </tbody>
      </table><div class="fl-sv-note">P(A)·P(B) = 0,20 × 0,30 = <b>0,06</b> = P(A ∩ B) → <span class="sv-ok">Độc lập</span> · P(A ∩ B) ≠ 0 → <span class="sv-err">Không xung khắc</span></div></div>`
    },
    '5.5': {
      title: 'So sánh phép toán Boolean trên 100 phần tử',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Biểu thức NumPy</th><th>Ý nghĩa</th><th>Số True</th><th>.mean()</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>A &amp; B</code></td><td>Cả hai cùng đánh dấu</td><td>6</td><td class="sv-hl">0,06</td></tr>
          <tr><td><code>A | B</code></td><td>Ít nhất một người</td><td>44</td><td>0,44</td></tr>
          <tr><td><code>~A &amp; B</code></td><td>Chỉ B đánh dấu</td><td>24</td><td>0,24</td></tr>
          <tr><td><code>A + B</code></td><td>Cộng đếm lặp giao</td><td>50</td><td>0,50</td></tr>
        </tbody>
      </table></div>`
    },
    '5.6': {
      title: 'Rút không hoàn lại: biết thẻ đầu là 2',
      html: svgWrap(480, 110, 'Các thẻ còn lại sau khi rút thẻ 2', `
        <text x="43" y="22" fill="${C.light}" font-size="11" text-anchor="middle">Đã rút lượt 1</text>
        <rect x="18" y="34" width="50" height="54" rx="6" fill="${C.track}" stroke="${C.line}" stroke-dasharray="4 3"/>
        <text x="43" y="68" fill="${C.light}" font-size="20" font-weight="700" text-anchor="middle">2</text>
        <text x="98" y="66" fill="${C.white}" font-size="20" text-anchor="middle">→</text>
        <text x="224" y="22" fill="${C.white}" font-size="11.2" font-weight="700" text-anchor="middle">Lượt 2 còn 3 thẻ (X₂ ≥ 1 tô đỏ)</text>
        <rect x="130" y="34" width="54" height="54" rx="6" fill="${C.sky}"/>
        <text x="157" y="68" fill="${C.dark}" font-size="20" font-weight="800" text-anchor="middle">0</text>
        <rect x="197" y="34" width="54" height="54" rx="6" fill="${C.red}"/>
        <text x="224" y="68" fill="${C.white}" font-size="20" font-weight="800" text-anchor="middle">1</text>
        <rect x="264" y="34" width="54" height="54" rx="6" fill="${C.red}"/>
        <text x="291" y="68" fill="${C.white}" font-size="20" font-weight="800" text-anchor="middle">3</text>
        <text x="404" y="59" fill="${C.white}" font-size="21" font-weight="800" text-anchor="middle">2 / 3</text>
        <text x="404" y="79" fill="${C.sun}" font-size="11.5" font-weight="700" text-anchor="middle">≈ 0,6667</text>
      `)
    },
    '5.7': {
      title: 'Lưới 12 cặp không gian mẫu (rút không hoàn lại)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>X₁ \\ X₂</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead>
        <tbody>
          <tr class="sv-row-even"><th>0 (chẵn)</th><td class="sv-na">—</td><td class="sv-okbg">(0,1)</td><td class="sv-okbg">(0,2)</td><td class="sv-okbg">(0,3)</td></tr>
          <tr><th>1 (lẻ)</th><td>(1,0)</td><td class="sv-na">—</td><td>(1,2)</td><td>(1,3)</td></tr>
          <tr class="sv-row-even"><th>2 (chẵn)</th><td class="sv-errbg">(2,0)</td><td class="sv-okbg">(2,1)</td><td class="sv-na">—</td><td class="sv-okbg">(2,3)</td></tr>
          <tr><th>3 (lẻ)</th><td>(3,0)</td><td>(3,1)</td><td>(3,2)</td><td class="sv-na">—</td></tr>
        </tbody>
      </table><div class="fl-sv-note">5 ô xanh lá (X₁ chẵn &amp; X₂ ≥ 1) trên tổng 12 ô hợp lệ → <b>5/12 ≈ 0,4167</b></div></div>`
    },
    '5.8': {
      title: 'Chỉ lọc 6 cặp có thẻ đầu chẵn (X₁ ∈ {0, 2})',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>X₁ chẵn</th><th>Các cặp khả dĩ</th><th>X₂ ≥ 1?</th></tr></thead>
        <tbody>
          <tr><th>X₁ = 0</th><td><span class="sv-ok">(0,1), (0,2), (0,3)</span></td><td class="sv-ok">3 / 3 đạt</td></tr>
          <tr><th>X₁ = 2</th><td><span class="sv-err">(2,0)</span> · <span class="sv-ok">(2,1), (2,3)</span></td><td class="sv-hl">2 / 3 đạt</td></tr>
        </tbody>
      </table><div class="fl-sv-note">Tổng cộng <b>5 / 6 ≈ 0,8333</b></div></div>`
    },
    '5.9': {
      title: 'Không hoàn lại vs Có hoàn lại',
      html: svgWrap(480, 106, 'So sánh không hoàn lại và có hoàn lại', `
        <rect x="12" y="10" width="214" height="86" rx="7" fill="${C.sky}"/>
        <text x="119" y="34" fill="${C.dark}" font-size="11.2" font-weight="800" text-anchor="middle">KHÔNG hoàn lại</text>
        <text x="119" y="56" fill="${C.dark}" font-size="11.5" font-weight="500" text-anchor="middle">Lượt 2 phụ thuộc lượt 1</text>
        <text x="119" y="83" fill="${C.dark}" font-size="18.5" font-weight="800" text-anchor="middle">5 / 6 ≈ 0,833</text>
        <rect x="254" y="10" width="214" height="86" rx="7" fill="${C.red}"/>
        <text x="361" y="34" fill="${C.white}" font-size="11.2" font-weight="800" text-anchor="middle">CÓ hoàn lại (câu này)</text>
        <text x="361" y="56" fill="${C.white}" font-size="11.5" font-weight="500" text-anchor="middle">Luôn còn đủ {0, 1, 2, 3}</text>
        <text x="361" y="83" fill="${C.white}" font-size="19" font-weight="800" text-anchor="middle">3 / 4 = 0,75</text>
      `)
    },
    '5.10': {
      title: 'Kiểm tra từng mẫu của rng.choice(a=4, size=2, replace=False)',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Mẫu</th><th>Thuộc {0,1,2,3}?</th><th>Không lặp?</th><th>Kết luận</th></tr></thead>
        <tbody>
          <tr class="sv-row-hl"><td><code>[2, 0]</code></td><td class="sv-ok">✓</td><td class="sv-ok">✓</td><td class="sv-hl">Hợp lệ</td></tr>
          <tr><td><code>[2, 2]</code></td><td class="sv-ok">✓</td><td class="sv-err">✗</td><td class="sv-err">Lặp phần tử</td></tr>
          <tr><td><code>[3, 3]</code></td><td class="sv-ok">✓</td><td class="sv-err">✗</td><td class="sv-err">Lặp phần tử</td></tr>
          <tr><td><code>[0, 4]</code></td><td class="sv-err">✗ (có 4)</td><td class="sv-ok">✓</td><td class="sv-err">Ngoài miền</td></tr>
        </tbody>
      </table></div>`
    },
    '5.11': {
      title: 'Cây xác suất: nhánh Mưa → Muộn',
      html: joeTree('rm')
    },
    '5.12': {
      title: 'Cây xác suất toàn phần (cả 4 nhánh)',
      html: joeTree('all')
    },
    '5.13': {
      title: 'Định lý Bayes trên tập con Đúng giờ (0,76)',
      html: joeTree('nm') + `<div class="fl-sv-note" style="margin-top:6px">Tỉ trọng mưa trong 0,76 ngày đúng giờ: <b>0,49 / 0,76 = 49/76 ≈ 0,64474</b></div>`
    },
    '5.14': {
      title: 'Cập nhật Bayes: xác suất mưa tăng khi thấy Joe muộn',
      html: svgWrap(500, 114, 'So sánh xác suất tiên nghiệm và hậu nghiệm', `
        <text x="192" y="34" fill="${C.light}" font-size="11.5" font-weight="600" text-anchor="end">Tiên nghiệm P(mưa)</text>
        <rect x="206" y="19" width="186" height="22" rx="4" fill="${C.track}"/>
        <rect x="206" y="19" width="130.2" height="22" rx="4" fill="${C.sky}"/>
        <text x="404" y="35" fill="${C.sky}" font-size="12.5" font-weight="800">0,700</text>
        <text x="192" y="72" fill="${C.white}" font-size="11.5" font-weight="700" text-anchor="end">Hậu nghiệm P(mưa | muộn)</text>
        <rect x="206" y="57" width="186" height="22" rx="4" fill="${C.track}"/>
        <rect x="206" y="57" width="162.8" height="22" rx="4" fill="${C.red}"/>
        <text x="404" y="73" fill="${C.white}" font-size="12.5" font-weight="800">0,875 (7/8)</text>
        <text x="250" y="102" fill="${C.sun}" font-size="11" font-weight="700" text-anchor="middle">Bằng chứng "Joe muộn" kéo xác suất mưa tăng +0,175 (0,70 → 0,875)</text>
      `)
    },
    '5.15': {
      title: 'Cơ chế lọc mảng Boolean M[T].mean()',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Ngày</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
        <tbody>
          <tr><th>M (mưa)</th><td class="sv-okbg">T</td><td class="sv-na">F</td><td class="sv-okbg">T</td><td class="sv-okbg">T</td><td class="sv-na">F</td><td class="sv-na">F</td></tr>
          <tr><th>T (muộn)</th><td class="sv-errbg">T</td><td>F</td><td class="sv-errbg">T</td><td>F</td><td class="sv-errbg">T</td><td>F</td></tr>
        </tbody>
      </table><div class="fl-sv-note"><code>M[T]</code> chỉ giữ các cột <b>T = True</b> (cột 1, 3, 5) → <code>.mean()</code> ước lượng <b>P(mưa | muộn)</b></div></div>`
    },

    /* ==================== TUẦN 9: KHOẢNG TIN CẬY ==================== */
    '9.1': {
      title: 'Tâm của khoảng tin cậy đối xứng là trung bình mẫu',
      html: ciLine({ low: '18.985', mid: '20', high: '21.015', E: '1.015', extra: 'x̄ = (18.985 + 21.015) / 2 = 20' })
    },
    '9.2': {
      title: 'Độ rộng w = 2.03 gấp đôi biên sai số E = 1.015',
      html: ciLine({ low: '18.985', mid: '20', high: '21.015', E: '1.015', extra: 'Toàn khoảng w = 21.015 − 18.985 = 2.03  ⇒  E = w / 2 = 1.015' })
    },
    '9.3': {
      title: 'Sơ đồ giải ngược tìm độ lệch chuẩn mẫu s',
      html: svgWrap(500, 90, 'Sơ đồ giải ngược tìm s từ biên sai số E', `
        <rect x="8" y="18" width="114" height="58" rx="6" fill="${C.sky}"/>
        <text x="65" y="40" fill="${C.dark}" font-size="11" font-weight="700" text-anchor="middle">Biên sai số E</text>
        <text x="65" y="62" fill="${C.dark}" font-size="16" font-weight="800" text-anchor="middle">1.015</text>
        <line x1="126" y1="47" x2="180" y2="47" stroke="${C.white}" stroke-width="2"/>
        <polygon points="184,47 176,42 176,52" fill="${C.white}"/>
        <text x="154" y="34" fill="${C.sun}" font-size="10.8" font-weight="700" text-anchor="middle">÷ t* (2.03)</text>
        <rect x="188" y="18" width="122" height="58" rx="6" fill="${C.sun}"/>
        <text x="249" y="40" fill="${C.dark}" font-size="11" font-weight="700" text-anchor="middle">Sai số chuẩn SE</text>
        <text x="249" y="62" fill="${C.dark}" font-size="16" font-weight="800" text-anchor="middle">0.5</text>
        <line x1="314" y1="47" x2="366" y2="47" stroke="${C.white}" stroke-width="2"/>
        <polygon points="370,47 362,42 362,52" fill="${C.white}"/>
        <text x="340" y="34" fill="${C.mint}" font-size="10.8" font-weight="700" text-anchor="middle">× √36 (6)</text>
        <rect x="374" y="18" width="118" height="58" rx="6" fill="${C.red}"/>
        <text x="433" y="40" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">Độ lệch chuẩn s</text>
        <text x="433" y="62" fill="${C.white}" font-size="17" font-weight="800" text-anchor="middle">3</text>
      `)
    },
    '9.4': {
      title: 'Phân phối t đuôi dày hơn chuẩn Z vì phải ước lượng σ bằng s',
      html: (() => {
        const zPts = bellPath(250, 82, 130, 56, 0, -3.5, 3.5, 80);
        const tPts = bellPath(250, 70, 130, 56, 3, -3.5, 3.5, 80);
        return svgWrap(500, 158, 'So sánh đường cong chuẩn Z và phân phối t', `
          <!-- Chú giải nằm hẳn phía trên đỉnh đường cong, không đè hình -->
          <line x1="90" y1="18" x2="118" y2="18" stroke="${C.sky}" stroke-width="2.5" stroke-dasharray="5 3"/>
          <text x="125" y="22" fill="${C.white}" font-size="11.2" font-weight="700">Z (biết σ): z* = 1.96</text>
          <line x1="278" y1="18" x2="306" y2="18" stroke="${C.red}" stroke-width="2.8"/>
          <text x="313" y="22" fill="${C.white}" font-size="11.2" font-weight="700">t (dùng s): t*₃₅ = 2.03</text>
          <line x1="30" y1="130" x2="470" y2="130" stroke="${C.line}" stroke-width="1.6"/>
          <path d="${polyD(zPts)}" fill="none" stroke="${C.sky}" stroke-width="2.4" stroke-dasharray="5 3"/>
          <path d="${polyD(tPts)}" fill="none" stroke="${C.red}" stroke-width="2.8"/>
          <text x="250" y="150" fill="${C.light}" font-size="10.4" text-anchor="middle">Đường t phóng nhẹ độ dày đuôi để dễ thấy vì sao |t*| &gt; |z*|</text>
        `);
      })()
    },
    '9.5': {
      title: 'Phân vị hai phía t.ppf(0.975, df = 35)',
      html: (() => {
        const base = 126, cx = 250, sg = 52, sy = 80;
        const all = bellPath(cx, sy, base, sg, 35, -3.5, 3.5, 90);
        const mid = bellPath(cx, sy, base, sg, 35, -2.03, 2.03, 60);
        const lt = bellPath(cx, sy, base, sg, 35, -3.5, -2.03, 25);
        const rt = bellPath(cx, sy, base, sg, 35, 2.03, 3.5, 25);
        const xr = cx + 2.03 * sg;
        return svgWrap(500, 160, 'Phân phối t với 95% ở giữa và 2.5% mỗi đuôi', `
          <text x="195" y="18" fill="${C.sun}" font-size="11.2" font-weight="700" text-anchor="middle">← Bên trái mốc: 2,5% + 95% = 97,5% (0.975)</text>
          <path d="${polyD(mid, base)}" fill="${C.mint}"/>
          <path d="${polyD(lt, base)}" fill="${C.red}"/>
          <path d="${polyD(rt, base)}" fill="${C.red}"/>
          <path d="${polyD(all)}" fill="none" stroke="${C.white}" stroke-width="2"/>
          <line x1="30" y1="${base}" x2="470" y2="${base}" stroke="${C.line}" stroke-width="1.6"/>
          <line x1="${xr.toFixed(1)}" y1="28" x2="${xr.toFixed(1)}" y2="${base}" stroke="${C.sun}" stroke-width="2.2" stroke-dasharray="4 3"/>
          <text x="${cx}" y="94" fill="${C.dark}" font-size="15" font-weight="800" text-anchor="middle">95%</text>
          <!-- Nhãn hai đuôi đặt hẳn phía ngoài kèm đường chỉ mảnh, không đè đường cong -->
          <text x="90" y="90" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">2,5%</text>
          <line x1="95" y1="96" x2="118" y2="116" stroke="${C.red}" stroke-width="1.5"/>
          <text x="410" y="90" fill="${C.white}" font-size="11" font-weight="700" text-anchor="middle">2,5%</text>
          <line x1="405" y1="96" x2="382" y2="116" stroke="${C.red}" stroke-width="1.5"/>
          <text x="${xr.toFixed(1)}" y="146" fill="${C.sun}" font-size="11.5" font-weight="800" text-anchor="middle">t* = 2.03</text>
        `);
      })()
    },
    '9.6': {
      title: 'Tỉ lệ mẫu: 80 vi mạch đạt / 100 kiểm tra',
      html: svgWrap(480, 74, 'Thanh tỉ lệ 80 đạt và 20 trượt', `
        <rect x="16" y="12" width="352" height="32" rx="5" fill="${C.red}"/>
        <rect x="372" y="12" width="92" height="32" rx="5" fill="${C.sky}"/>
        <text x="192" y="33" fill="${C.white}" font-size="13" font-weight="800" text-anchor="middle">Đạt: 80 (p̂ = 0.80)</text>
        <text x="418" y="33" fill="${C.dark}" font-size="12" font-weight="800" text-anchor="middle">Trượt: 20</text>
        <text x="240" y="64" fill="${C.light}" font-size="10.8" text-anchor="middle">Tổng mẫu n = 100 vi mạch</text>
      `)
    },
    '9.7': {
      title: 'Chuỗi tính sai số chuẩn SE cho tỉ lệ',
      html: svgWrap(500, 90, 'Chuỗi tính sai số chuẩn Wald', `
        <rect x="8" y="18" width="132" height="58" rx="6" fill="${C.sky}"/>
        <text x="74" y="40" fill="${C.dark}" font-size="10.6" font-weight="700" text-anchor="middle">p̂(1−p̂) = 0.8×0.2</text>
        <text x="74" y="62" fill="${C.dark}" font-size="15.5" font-weight="800" text-anchor="middle">0.16</text>
        <line x1="144" y1="47" x2="188" y2="47" stroke="${C.white}" stroke-width="2"/>
        <polygon points="192,47 184,42 184,52" fill="${C.white}"/>
        <text x="167" y="34" fill="${C.sun}" font-size="10.8" font-weight="700" text-anchor="middle">÷ 100</text>
        <rect x="196" y="18" width="118" height="58" rx="6" fill="${C.sun}"/>
        <text x="255" y="40" fill="${C.dark}" font-size="10.8" font-weight="700" text-anchor="middle">Phương sai SE²</text>
        <text x="255" y="62" fill="${C.dark}" font-size="15.5" font-weight="800" text-anchor="middle">0.0016</text>
        <line x1="318" y1="47" x2="362" y2="47" stroke="${C.white}" stroke-width="2"/>
        <polygon points="366,47 358,42 358,52" fill="${C.white}"/>
        <text x="341" y="34" fill="${C.mint}" font-size="13" font-weight="800" text-anchor="middle">√</text>
        <rect x="370" y="18" width="122" height="58" rx="6" fill="${C.red}"/>
        <text x="431" y="40" fill="${C.white}" font-size="10.8" font-weight="700" text-anchor="middle">Sai số chuẩn SE</text>
        <text x="431" y="62" fill="${C.white}" font-size="16.5" font-weight="800" text-anchor="middle">0.04</text>
      `)
    },
    '9.8': {
      title: 'Khoảng tin cậy Wald 95% cho tỉ lệ p',
      html: ciLine({ low: '0.7216', mid: '0.8000', high: '0.8784', E: '0.0784', extra: 'E = 1.96 × 0.04 = 0.0784  →  cận dưới = 0.8 − 0.0784 = 0.7216' })
    },
    '9.9': {
      title: 'Kiểm tra điều kiện xấp xỉ chuẩn Wald',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Điều kiện</th><th>Giá trị thực tế</th><th>Đạt?</th></tr></thead>
        <tbody>
          <tr><td><code>n·p̂ ≥ 10</code> (số đạt)</td><td>100 × 0,8 = <b>80</b></td><td class="sv-okbg">✓ Đạt</td></tr>
          <tr><td><code>n·(1 − p̂) ≥ 10</code> (số trượt)</td><td>100 × 0,2 = <b>20</b></td><td class="sv-okbg">✓ Đạt</td></tr>
          <tr><td>Quan sát độc lập</td><td>Kiểm tra độc lập</td><td class="sv-okbg">✓ Đạt</td></tr>
        </tbody>
      </table></div>`
    },
    '9.10': {
      title: 'Giải phẫu công thức trong dòng code Python',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl">
        <thead><tr><th>Biểu thức</th><th>Tên gọi</th><th>Giá trị</th></tr></thead>
        <tbody>
          <tr><td><code>p*(1-p)/n</code></td><td>Phương sai ước lượng (SE²)</td><td>0.0016</td></tr>
          <tr class="sv-row-hl"><td><code>np.sqrt(p*(1-p)/n)</code></td><td><b>Sai số chuẩn (SE)</b></td><td class="sv-hl">0.04</td></tr>
          <tr><td><code>1.96 * se</code></td><td>Biên sai số 95% (E)</td><td>0.0784</td></tr>
          <tr><td><code>p + 1.96 * se</code></td><td>Cận trên khoảng 95%</td><td>0.8784</td></tr>
        </tbody>
      </table></div>`
    },
    '9.11': {
      title: 'Tâm khoảng [128, 147] là trung bình mẫu x̄ = 137.5',
      html: ciLine({ low: '128', mid: '137.5', high: '147', E: '9.5', unit: 'phút', extra: 'x̄ = (128 + 147) / 2 = 137.5 phút' })
    },
    '9.12': {
      title: 'Biên sai số E bằng nửa độ rộng khoảng',
      html: ciLine({ low: '128', mid: '137.5', high: '147', E: '9.5', unit: 'phút', extra: 'Độ rộng w = 147 − 128 = 19 phút  ⇒  E = 19 / 2 = 9.5 phút' })
    },
    '9.13': {
      title: 'Tăng cỡ mẫu gấp 4 để giảm biên sai số đi 2 lần',
      html: svgWrap(500, 118, 'So sánh biên sai số khi n=64 và n=256', `
        <text x="108" y="38" fill="${C.sky}" font-size="12" font-weight="700" text-anchor="end">n = 64</text>
        <line x1="126" y1="34" x2="366" y2="34" stroke="${C.sky}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="246" cy="34" r="5.5" fill="${C.white}"/>
        <text x="386" y="38" fill="${C.sky}" font-size="12.5" font-weight="800">E = 9.5</text>
        <text x="108" y="78" fill="${C.white}" font-size="12" font-weight="700" text-anchor="end">n = 256 (×4)</text>
        <line x1="186" y1="74" x2="306" y2="74" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="246" cy="74" r="5.5" fill="${C.sun}"/>
        <text x="386" y="78" fill="${C.white}" font-size="12.5" font-weight="800">E = 4.75 (÷2)</text>
        <text x="250" y="108" fill="${C.light}" font-size="10.8" text-anchor="middle">Vì E ∝ 1 / √n nên √(256 / 64) = √4 = 2</text>
      `)
    },
    '9.14': {
      title: 'Ý nghĩa frequentist: 12 khoảng tin cậy lặp lại quanh μ cố định',
      html: (() => {
        const rows = [
          [78, 184, true], [116, 222, true], [104, 210, true], [134, 240, true],
          [90, 196, true], [146, 252, true], [112, 218, true], [186, 292, false],
          [96, 202, true], [128, 234, true], [84, 190, true], [120, 226, true]
        ];
        const bars = rows.map(([a, b, ok], i) => {
          const y = 20 + i * 11.5;
          const col = ok ? C.white : C.red;
          const mid = (a + b) / 2;
          return `<line x1="${a}" y1="${y}" x2="${b}" y2="${y}" stroke="${col}" stroke-width="${ok?2.8:3.8}" stroke-linecap="round"/>`
            + `<circle cx="${mid}" cy="${y}" r="2.4" fill="${ok?C.mint:C.sun}"/>`;
        }).join('');
        return svgWrap(500, 178, 'Nhiều khoảng tin cậy lặp lại quanh μ cố định', `
          <line x1="171" y1="10" x2="171" y2="154" stroke="${C.sky}" stroke-width="2.2" stroke-dasharray="4 3"/>
          <text x="171" y="170" fill="${C.sky}" font-size="11.2" font-weight="700" text-anchor="middle">μ cố định</text>
          ${bars}
          <text x="332" y="50" fill="${C.white}" font-size="11.8" font-weight="700">● Chứa μ (~95%)</text>
          <text x="332" y="74" fill="${C.red}" font-size="11.8" font-weight="700">● Trượt μ (~5%)</text>
          <text x="332" y="104" fill="${C.light}" font-size="10.5">Mỗi lần lấy mẫu mới</text>
          <text x="332" y="119" fill="${C.light}" font-size="10.5">khoảng nhảy khác nhau,</text>
          <text x="332" y="134" fill="${C.light}" font-size="10.5">còn μ luôn đứng yên.</text>
        `);
      })()
    },
    '9.15': {
      title: 'Cách tính cover.mean() từ mảng Boolean mô phỏng',
      html: `<div class="fl-sv-tbl-wrap"><table class="fl-sv-tbl fl-sv-grid">
        <thead><tr><th>Lần lặp</th><th>1</th><th>2</th><th>3</th><th>…</th><th>M</th></tr></thead>
        <tbody>
          <tr><th><code>cover</code></th><td class="sv-okbg">True</td><td class="sv-okbg">True</td><td class="sv-errbg">False</td><td>…</td><td class="sv-okbg">True</td></tr>
          <tr><th>Số hóa</th><td>1</td><td>1</td><td>0</td><td>…</td><td>1</td></tr>
        </tbody>
      </table><div class="fl-sv-note"><code>cover.mean()</code> = (số khoảng chứa μ) / M ≈ <b>0.95</b> (tỉ lệ bao phủ thực nghiệm)</div></div>`
    }
  };
})();
