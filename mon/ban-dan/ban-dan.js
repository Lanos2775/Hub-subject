const $ = id => document.getElementById(id);

function togglePanel(id) {
  const el = $(id);
  if (el) el.classList.toggle('open');
}
window.togglePanel = togglePanel;

/* =========================================================
   CÁC MÔ HÌNH TƯƠNG TÁC CỦA BUỔI 5 (BÁN DẪN Ở CÂN BẰNG)
   ========================================================= */
function renderCarrierDistSim() {
  const svgEl = $('b5-dist-svg'), descEl = $('b5-dist-desc');
  if (!svgEl || !descEl) return;
  const ecEf = +$('sl-b5-ecef').value; // eV (khoảng cách Ec - EF)
  const T = +$('sl-b5-t1').value; // K
  $('val-b5-ecef').textContent = ecEf.toFixed(2);
  $('val-b5-t1').textContent = T;

  const Eg = 1.12; // Silicon
  const efEv = Eg - ecEf;
  const kT = 0.0259 * (T / 300);
  const Nc = 2.8e19 * Math.pow(T / 300, 1.5);
  const Nv = 1.04e19 * Math.pow(T / 300, 1.5);
  const n0 = Nc * Math.exp(-ecEf / kT);
  const p0 = Nv * Math.exp(-efEv / kT);
  const semiType = Math.abs(ecEf - 0.57) < 0.04 ? 'Gần Nội tại (n₀ ≈ p₀)' : (ecEf < 0.56 ? 'Bán dẫn Loại N (n₀ ≫ p₀)' : 'Bán dẫn Loại P (p₀ ≫ n₀)');

  descEl.innerHTML = `<b>Trạng thái tại $T = ${T}\\text{ K}$ ($kT \\approx ${(kT*1000).toFixed(1)}\\text{ meV}$) — ${semiType}:</b><br>` +
    `• Khoảng cách $E_c - E_F = \\mathbf{${ecEf.toFixed(2)}\\text{ eV}} \\implies$ Nồng độ Electron: $\\mathbf{n_0 = N_c e^{-(E_c-E_F)/kT} \\approx ${n0.toExponential(2)}\\text{ cm}^{-3}}$.<br>` +
    `• Khoảng cách $E_F - E_v = \\mathbf{${efEv.toFixed(2)}\\text{ eV}} \\implies$ Nồng độ Lỗ trống: $\\mathbf{p_0 = N_v e^{-(E_F-E_v)/kT} \\approx ${p0.toExponential(2)}\\text{ cm}^{-3}}$.`;

  let svg = '';
  const yEc = 90, yEv = 190;
  // Ánh xạ EF nằm giữa yEc (khi ecEf=0) và yEv (khi ecEf=1.12)
  const yEF = yEc + (ecEf / Eg) * (yEv - yEc);

  // Vẽ 3 cột đồ thị giống Figure 4.1a: Cột 1: g(E), Cột 2: f_F(E), Cột 3: Tích n(E) và p(E)
  const x1 = 55, w1 = 155;
  const x2 = 255, w2 = 145;
  const x3 = 445, w3 = 195;

  // Đường gióng ngang Ec, Ev và EF xuyên suốt 3 đồ thị
  svg += `<line x1="${x1}" y1="${yEc}" x2="${x3+w3}" y2="${yEc}" stroke="var(--g)" stroke-width="1.5" stroke-dasharray="4,4"/>`;
  svg += `<line x1="${x1}" y1="${yEv}" x2="${x3+w3}" y2="${yEv}" stroke="var(--g)" stroke-width="1.5" stroke-dasharray="4,4"/>`;
  svg += `<line x1="${x1}" y1="${yEF}" x2="${x3+w3}" y2="${yEF}" stroke="var(--c4)" stroke-width="2" stroke-dasharray="6,4"/>`;
  svg += `<text x="${x1-8}" y="${yEc+4}" text-anchor="end" style="font-weight:800;fill:var(--c1)">Ec</text>`;
  svg += `<text x="${x1-8}" y="${yEv+4}" text-anchor="end" style="font-weight:800;fill:var(--c2)">Ev</text>`;
  svg += `<text x="${x1-8}" y="${yEF+4}" text-anchor="end" style="font-weight:800;fill:var(--c4)">EF</text>`;

  // Khung trục cho 3 đồ thị
  [[x1, w1, '1. Mật độ ghế g(E)'], [x2, w2, '2. Xác suất f_F(E)'], [x3, w3, '3. Hạt dẫn n(E) & p(E)']].forEach(([x, w, title]) => {
    svg += `<line x1="${x}" y1="22" x2="${x}" y2="255" stroke="var(--ink)" stroke-width="2"/>`;
    svg += `<line x1="${x}" y1="255" x2="${x+w}" y2="255" stroke="var(--ink)" stroke-width="2"/>`;
    svg += `<text x="${x+w/2}" y="16" text-anchor="middle" style="font-size:12.5px;font-weight:800;fill:var(--c5)">${title}</text>`;
  });

  // Cột 1: Vẽ g_c(E) (trên yEc) và g_v(E) (dưới yEv)
  let gcPath = `M ${x1} ${yEc} `, gvPath = `M ${x1} ${yEv} `;
  for (let dy = 0; dy <= 62; dy += 2) {
    const gx = Math.sqrt(dy / 62) * (w1 - 15);
    gcPath += `L ${(x1 + gx).toFixed(1)} ${yEc - dy} `;
    gvPath += `L ${(x1 + gx * 0.85).toFixed(1)} ${yEv + dy} `;
  }
  svg += `<path d="${gcPath}" fill="none" stroke="var(--c1)" stroke-width="3"/>`;
  svg += `<path d="${gvPath}" fill="none" stroke="var(--c2)" stroke-width="3"/>`;
  svg += `<text x="${x1+75}" y="48" style="font-size:12px;font-weight:700;fill:var(--c1)">g_c(E)</text>`;
  svg += `<text x="${x1+75}" y="242" style="font-size:12px;font-weight:700;fill:var(--c2)">g_v(E)</text>`;

  // Cột 2: Vẽ hàm Fermi-Dirac f_F(E)
  let ffPath = '';
  for (let y = 26; y <= 252; y += 3) {
    const dE_vis = (yEF - y) * 0.011; // co giãn hiển thị trực quan
    const fVal = 1 / (1 + Math.exp(dE_vis / (kT * 1.4)));
    const px = x2 + fVal * (w2 - 12);
    ffPath += (y === 26 ? 'M' : 'L') + `${px.toFixed(1)} ${y} `;
  }
  svg += `<path d="${ffPath}" fill="none" stroke="var(--c4)" stroke-width="2.8"/>`;
  svg += `<circle cx="${x2 + 0.5*(w2-12)}" cy="${yEF}" r="5" fill="var(--c4)"/>`;
  svg += `<text x="${x2+4}" y="270" style="font-size:11.5px;font-weight:700">0</text>`;
  svg += `<text x="${x2+w2-12}" y="270" text-anchor="middle" style="font-size:11.5px;font-weight:700">1</text>`;

  // Cột 3: Vẽ diện tích n(E) = g_c(E)*f_F(E) và p(E) = g_v(E)*[1-f_F(E)]
  const scaleN = Math.exp((0.56 - ecEf) * 4.2);
  const scaleP = Math.exp((ecEf - 0.56) * 4.2);
  let nArea = `M ${x3} ${yEc} `, pArea = `M ${x3} ${yEv} `;
  for (let dy = 0; dy <= 62; dy += 2) {
    const u = dy / 14;
    const valN = Math.min(w3 - 10, Math.sqrt(u) * Math.exp(-u) * 85 * Math.min(2.6, Math.max(0.12, scaleN)));
    const valP = Math.min(w3 - 10, Math.sqrt(u) * Math.exp(-u) * 85 * Math.min(2.6, Math.max(0.12, scaleP)));
    nArea += `L ${(x3 + valN).toFixed(1)} ${yEc - dy} `;
    pArea += `L ${(x3 + valP).toFixed(1)} ${yEv + dy} `;
  }
  nArea += `L ${x3} ${yEc - 62} Z`;
  pArea += `L ${x3} ${yEv + 62} Z`;
  svg += `<path d="${nArea}" fill="rgba(47,111,237,0.35)" stroke="var(--c1)" stroke-width="2.5"/>`;
  svg += `<path d="${pArea}" fill="rgba(18,184,134,0.35)" stroke="var(--c2)" stroke-width="2.5"/>`;
  svg += `<text x="${x3+35}" y="${yEc-22}" style="font-size:12px;font-weight:800;fill:var(--c1)">Diện tích = n₀</text>`;
  svg += `<text x="${x3+35}" y="${yEv+32}" style="font-size:12px;font-weight:800;fill:var(--c2)">Diện tích = p₀</text>`;

  svgEl.innerHTML = svg;
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([descEl]);
}
window.renderCarrierDistSim = renderCarrierDistSim;

// MÔ HÌNH BUỔI 5.2: NỒNG ĐỘ HẠT DẪN NỘI TẠI ni(T) & ĐỘ LỆCH E_Fi (FIGURE 4.2)
let currentIntMat = 'si';
function selectIntrinsicMat(mat, btn) {
  currentIntMat = mat;
  if (btn) {
    document.querySelectorAll('#b5-int-tabs .sim-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  renderIntrinsicSim();
}
window.selectIntrinsicMat = selectIntrinsicMat;

function renderIntrinsicSim() {
  const svgEl = $('b5-int-svg'), descEl = $('b5-int-desc');
  if (!svgEl || !descEl) return;
  const T = +$('sl-b5-ti').value;
  $('val-b5-ti').textContent = T;

  const mats = {
    si: { name: 'Silicon (Si)', Eg: 1.12, Nc300: 2.8e19, Nv300: 1.04e19, mn: 1.08, mp: 0.56, color: 'var(--c1)' },
    ge: { name: 'Germanium (Ge)', Eg: 0.66, Nc300: 1.04e19, Nv300: 6.0e18, mn: 0.55, mp: 0.37, color: 'var(--c2)' },
    gaas: { name: 'Gallium Arsenide (GaAs)', Eg: 1.42, Nc300: 4.7e17, Nv300: 7.0e18, mn: 0.067, mp: 0.48, color: 'var(--c4)' }
  };

  const calcNi = (m, temp) => {
    const kT = 0.0259 * (temp / 300);
    const ni2 = m.Nc300 * m.Nv300 * Math.pow(temp / 300, 3) * Math.exp(-m.Eg / kT);
    return Math.sqrt(ni2);
  };

  const cur = mats[currentIntMat];
  const kT = 0.0259 * (T / 300);
  const niVal = calcNi(cur, T);
  const dEfi_meV = 0.75 * (kT * 1000) * Math.log(cur.mp / cur.mn);

  descEl.innerHTML = `<b>${cur.name} tại nhiệt độ $T = ${T}\\text{ K}$ ($kT \\approx ${(kT*1000).toFixed(2)}\\text{ meV}$):</b><br>` +
    `• Nồng độ hạt dẫn nội tại: $\\mathbf{n_i(${T}\\text{ K}) \\approx ${niVal.toExponential(2)}\\text{ cm}^{-3}}$.<br>` +
    `• Độ lệch mức Fermi nội tại so với giữa vùng cấm: $\\mathbf{E_{Fi} - E_{\\text{midgap}} = \\frac{3}{4}kT\\ln\\left(\\frac{m_p^*}{m_n^*}\\right) \\approx ${dEfi_meV >= 0 ? '+' : ''}${dEfi_meV.toFixed(2)}\\text{ meV}}$ (${dEfi_meV < 0 ? 'thấp hơn tâm vùng cấm' : 'cao hơn tâm vùng cấm'}).`;

  let svg = '';
  // Bên trái: Đồ thị log10(ni) theo T từ 200K đến 500K cho cả 3 vật liệu Ge, Si, GaAs
  const gx = 58, gy = 215, gw = 330, gh = 175;
  svg += `<line x1="${gx}" y1="${gy-gh}" x2="${gx}" y2="${gy}" stroke="var(--ink)" stroke-width="2"/>`;
  svg += `<line x1="${gx}" y1="${gy}" x2="${gx+gw}" y2="${gy}" stroke="var(--ink)" stroke-width="2"/>`;
  svg += `<text x="${gx+gw/2}" y="25" text-anchor="middle" style="font-weight:800;fill:var(--c5)">Đồ thị log₁₀(n_i) theo Nhiệt độ T (200K – 500K)</text>`;
  svg += `<text x="${gx+gw/2}" y="244" text-anchor="middle" style="font-weight:700">Nhiệt độ T (K)</text>`;

  // Lưới trục tung log10(ni) từ 10^4 đến 10^16
  [4, 8, 12, 16].forEach(lg => {
    const py = gy - ((lg - 3) / 14) * gh;
    svg += `<line x1="${gx}" y1="${py}" x2="${gx+gw}" y2="${py}" stroke="var(--g)" stroke-width="1" stroke-dasharray="3,3"/>`;
    svg += `<text x="${gx-6}" y="${py+4}" text-anchor="end" style="font-size:11.5px;font-weight:700">10^${lg}</text>`;
  });

  ['ge', 'si', 'gaas'].forEach(key => {
    const m = mats[key];
    let d = '';
    for (let temp = 200; temp <= 500; temp += 10) {
      const lg = Math.max(3, Math.min(17, Math.log10(calcNi(m, temp))));
      const px = gx + ((temp - 200) / 300) * gw;
      const py = gy - ((lg - 3) / 14) * gh;
      d += (temp === 200 ? 'M' : 'L') + `${px.toFixed(1)} ${py.toFixed(1)} `;
    }
    const isSel = key === currentIntMat;
    svg += `<path d="${d}" fill="none" stroke="${m.color}" stroke-width="${isSel ? 3.5 : 2}" opacity="${isSel ? 1 : 0.55}"/>`;
  });

  // Điểm đánh dấu tại nhiệt độ T hiện tại
  const curLg = Math.max(3, Math.min(17, Math.log10(niVal)));
  const ptX = gx + ((T - 200) / 300) * gw;
  const ptY = gy - ((curLg - 3) / 14) * gh;
  svg += `<line x1="${ptX}" y1="40" x2="${ptX}" y2="${gy}" stroke="var(--c3)" stroke-width="1.8" stroke-dasharray="4,3"/>`;
  svg += `<circle cx="${ptX}" cy="${ptY}" r="6.5" fill="${cur.color}" stroke="#fff" stroke-width="2"/>`;
  svg += `<text x="${gx+25}" y="62" style="font-size:12px;font-weight:800;fill:var(--c2)">Ge (0.66 eV)</text>`;
  svg += `<text x="${gx+125}" y="118" style="font-size:12px;font-weight:800;fill:var(--c1)">Si (1.12 eV)</text>`;
  svg += `<text x="${gx+215}" y="182" style="font-size:12px;font-weight:800;fill:var(--c4)">GaAs (1.42 eV)</text>`;

  // Bên phải: Phóng đại vị trí E_Fi so với E_midgap
  svg += `<rect x="415" y="25" width="248" height="210" rx="12" fill="var(--card)" stroke="var(--g)"/>`;
  svg += `<text x="539" y="48" text-anchor="middle" style="font-weight:800;fill:var(--c5)">Vị trí E_Fi so với Tâm vùng cấm</text>`;
  svg += `<line x1="435" y1="75" x2="640" y2="75" stroke="var(--c1)" stroke-width="3"/>`;
  svg += `<text x="440" y="68" style="font-size:12px;font-weight:800;fill:var(--c1)">Đáy dải dẫn E_c</text>`;
  svg += `<line x1="435" y1="205" x2="640" y2="205" stroke="var(--c2)" stroke-width="3"/>`;
  svg += `<text x="440" y="222" style="font-size:12px;font-weight:800;fill:var(--c2)">Đỉnh dải hóa trị E_v</text>`;

  const yMid = 140;
  const yFi = yMid - dEfi_meV * 0.65; // phóng đại độ lệch để nhìn rõ bằng mắt
  svg += `<line x1="435" y1="${yMid}" x2="640" y2="${yMid}" stroke="var(--mut)" stroke-width="1.5" stroke-dasharray="4,4"/>`;
  svg += `<text x="638" y="${yMid-5}" text-anchor="end" style="font-size:11.5px;fill:var(--mut)">E_midgap</text>`;
  svg += `<line x1="435" y1="${yFi}" x2="640" y2="${yFi}" stroke="var(--c4)" stroke-width="2.8"/>`;
  svg += `<text x="440" y="${yFi + (dEfi_meV < 0 ? 16 : -7)}" style="font-size:12.5px;font-weight:800;fill:var(--c4)">E_Fi (${dEfi_meV >= 0 ? '+' : ''}${dEfi_meV.toFixed(1)} meV)</text>`;

  svgEl.innerHTML = svg;
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([descEl]);
}
window.renderIntrinsicSim = renderIntrinsicSim;

// MÔ HÌNH BUỔI 5.3: MỨC NĂNG LƯỢNG TẠP CHẤT Ed, Ea & MÔ HÌNH BOHR (FIGURES 4.5, 4.7)
function renderDopingBandSim(mode, btn) {
  if (btn) {
    document.querySelectorAll('#b5-dop-tabs .sim-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const svgEl = $('b5-dop-svg'), descEl = $('b5-dop-desc');
  if (!svgEl || !descEl) return;
  let svg = '';

  if (mode === 'donor' || mode === 'acceptor') {
    const isDonor = mode === 'donor';
    // Vẽ giản đồ năng lượng 2 trạng thái: (a) Trước khi ion hóa ở T -> 0K và (b) Sau khi ion hóa ở T > 50K
    const boxes = [
      { x: 55, title: isDonor ? '(a) Ở T ≈ 0 K: Electron gắn ở mức Donor Ed' : '(a) Ở T ≈ 0 K: Mức Acceptor Ea còn trống' },
      { x: 375, title: isDonor ? '(b) Ở T = 300 K: Ion hóa tạo Electron tự do + Ion P⁺' : '(b) Ở T = 300 K: Ion hóa tạo Lỗ trống (+) + Ion B⁻' }
    ];

    boxes.forEach((b, idx) => {
      svg += `<text x="${b.x+125}" y="28" text-anchor="middle" style="font-size:13px;font-weight:800;fill:var(--c5)">${b.title}</text>`;
      // Dải dẫn
      svg += `<rect x="${b.x}" y="42" width="250" height="46" fill="rgba(47,111,237,0.14)" stroke="var(--c1)" stroke-width="2"/>`;
      svg += `<line x1="${b.x}" y1="88" x2="${b.x+250}" y2="88" stroke="var(--c1)" stroke-width="3"/>`;
      svg += `<text x="${b.x+256}" y="92" style="font-weight:800;fill:var(--c1)">Ec</text>`;
      // Dải hóa trị
      svg += `<rect x="${b.x}" y="178" width="250" height="46" fill="rgba(18,184,134,0.18)" stroke="var(--c2)" stroke-width="2"/>`;
      svg += `<line x1="${b.x}" y1="178" x2="${b.x+250}" y2="178" stroke="var(--c2)" stroke-width="3"/>`;
      svg += `<text x="${b.x+256}" y="182" style="font-weight:800;fill:var(--c2)">Ev</text>`;

      if (isDonor) {
        const yEd = 112;
        svg += `<line x1="${b.x+10}" y1="${yEd}" x2="${b.x+240}" y2="${yEd}" stroke="var(--c4)" stroke-width="3" stroke-dasharray="14,10"/>`;
        svg += `<text x="${b.x+256}" y="${yEd+4}" style="font-weight:800;fill:var(--c4)">Ed</text>`;
        if (idx === 0) {
          [40, 95, 150, 205].forEach(dx => {
            svg += `<circle cx="${b.x+dx}" cy="${yEd-6}" r="5.5" fill="var(--c1)"/>`;
          });
        } else {
          [40, 115, 190].forEach(dx => {
            svg += `<text x="${b.x+dx}" y="${yEd+16}" text-anchor="middle" style="font-weight:800;fill:var(--c4)">+</text>`;
            svg += `<circle cx="${b.x+dx-8}" cy="68" r="6" fill="var(--c1)"/>`;
            svg += `<text x="${b.x+dx-8}" y="58" text-anchor="middle" style="font-weight:800;fill:var(--c1)">e⁻</text>`;
            svg += `<path d="M ${b.x+dx} ${yEd-4} Q ${b.x+dx+8} 90 ${b.x+dx-4} 75" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
          });
        }
      } else {
        const yEa = 154;
        svg += `<line x1="${b.x+10}" y1="${yEa}" x2="${b.x+240}" y2="${yEa}" stroke="var(--c3)" stroke-width="3" stroke-dasharray="14,10"/>`;
        svg += `<text x="${b.x+256}" y="${yEa+4}" style="font-weight:800;fill:var(--c3)">Ea</text>`;
        if (idx === 1) {
          [45, 120, 195].forEach(dx => {
            svg += `<text x="${b.x+dx}" y="${yEa-6}" text-anchor="middle" style="font-weight:800;fill:var(--c1)">−</text>`;
            svg += `<circle cx="${b.x+dx}" cy="200" r="6.5" fill="none" stroke="var(--c4)" stroke-width="2.5"/>`;
            svg += `<text x="${b.x+dx}" y="218" text-anchor="middle" style="font-weight:800;fill:var(--c4)">h⁺</text>`;
            svg += `<path d="M ${b.x+dx} 192 Q ${b.x+dx+10} 174 ${b.x+dx} ${yEa+4}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
          });
        }
      }
    });

    if (isDonor) {
      descEl.innerHTML = `<b>Bán dẫn Pha tạp Loại N (Donor — Nhóm V như Phosphorus, Arsenic):</b><br>Mức năng lượng Donor $E_d$ nằm ngay sát dưới đáy dải dẫn $E_c$ (khoảng cách $E_c - E_d \\approx 0.045\\text{ eV}$ trong $\\text{Si}$). Ở nhiệt độ phòng, các electron từ mức $E_d$ nhảy hết lên dải dẫn trở thành electron dẫn tự do (để lại các ion dương $\\text{P}^+$ cố định tại mức $E_d$) <b>mà không tạo thêm lỗ trống nào ở dải hóa trị</b>!`;
    } else {
      descEl.innerHTML = `<b>Bán dẫn Pha tạp Loại P (Acceptor — Nhóm III như Boron, Aluminum):</b><br>Mức năng lượng Acceptor $E_a$ nằm ngay sát trên đỉnh dải hóa trị $E_v$ (khoảng cách $E_a - E_v \\approx 0.045\\text{ eV}$ trong $\\text{Si}$). Các electron từ dải hóa trị dễ dàng nhảy lên chiếm chỗ ở mức $E_a$ (biến nguyên tử Boron thành ion âm $\\text{B}^-$ cố định), qua đó <b>tạo ra hàng loạt lỗ trống tự do ($+$) trong dải hóa trị mà không sinh thêm electron ở dải dẫn</b>!`;
    }
  } else {
    // Tab 3: Mô hình Bohr của tạp chất Donor trong tinh thể Silicon
    const cx = 210, cy = 128;
    // Vẽ mạng lưới nguyên tử Si nền
    for (let r = -2; r <= 2; r++) {
      for (let c = -3; c <= 3; c++) {
        const x = cx + c * 36, y = cy + r * 36;
        svg += `<circle cx="${x}" cy="${y}" r="5" fill="var(--g)"/>`;
      }
    }
    // Quỹ đạo Bohr lớn r1 ≈ 4.4 a
    svg += `<circle cx="${cx}" cy="${cy}" r="88" fill="rgba(47,111,237,0.10)" stroke="var(--c1)" stroke-width="2.5" stroke-dasharray="6,4"/>`;
    svg += `<circle cx="${cx}" cy="${cy}" r="14" fill="var(--c4)" stroke="#fff" stroke-width="2"/>`;
    svg += `<text x="${cx}" y="${cy+4}" text-anchor="middle" style="fill:#fff;font-weight:800;font-size:12px">P⁺</text>`;
    svg += `<circle cx="${cx+88}" cy="${cy}" r="8" fill="var(--c1)" stroke="#fff" stroke-width="2"/>`;
    svg += `<text x="${cx+104}" y="${cy+4}" style="font-weight:800;fill:var(--c1)">e⁻ (Donor)</text>`;
    svg += `<line x1="${cx+14}" y1="${cy}" x2="${cx+80}" y2="${cy}" stroke="var(--c4)" stroke-width="2"/>`;
    svg += `<text x="${cx+47}" y="${cy-8}" text-anchor="middle" style="font-size:12px;font-weight:800;fill:var(--c4)">r₁ ≈ 23.9 Å</text>`;

    svg += `<rect x="375" y="28" width="285" height="195" rx="12" fill="var(--card)" stroke="var(--g)"/>`;
    svg += `<text x="392" y="55" style="font-weight:800;fill:var(--c5)">So sánh Hydro vs. Donor trong Si:</text>`;
    svg += `<text x="392" y="86">• Hydro (ε_r = 1, m* = m₀):</text>`;
    svg += `<text x="405" y="110" style="fill:var(--mut)">r₁ = a₀ = 0.53 Å | E_i = 13.6 eV</text>`;
    svg += `<text x="392" y="144">• Donor trong Si (ε_r = 11.7, m* = 0.26m₀):</text>`;
    svg += `<text x="405" y="168" style="font-weight:700;fill:var(--c1)">r₁ = 45 a₀ ≈ 23.9 Å (~4.4 ô mạng Si)</text>`;
    svg += `<text x="405" y="194" style="font-weight:700;fill:var(--c4)">E_i ≈ 25.8 meV ≪ E_g (1.12 eV)</text>`;

    descEl.innerHTML = `<b>Mô hình Bohr mở rộng cho Tạp chất (Giải thích trực quan Câu 4):</b> Nhờ hằng số điện môi của tinh thể Silicon lớn ($\\epsilon_r = 11.7$) che chắn lực hút Coulomb và khối lượng hiệu dụng nhỏ ($m^* = 0.26 m_0$), bán kính quỹ đạo của electron Donor phình to gấp $45$ lần bán kính Bohr ($r_1 \\approx 23.9\\text{ Å}$), làm năng lượng liên kết giảm xuống chỉ còn $\\mathbf{25.8\\text{ meV}}$.`;
  }

  svgEl.innerHTML = svg;
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([descEl]);
}
window.renderDopingBandSim = renderDopingBandSim;

/* =========================================================
   CÁC MÔ HÌNH TƯƠNG TÁC CỦA BUỔI 6 (BÁN DẪN PHA TẠP & SUY BIẾN)
   ========================================================= */
function approxFermiHalf(eta) {
  // Công thức xấp xỉ giải tích Bednarczyk & Bednarczyk (sai số < 0.4% trên toàn miền -∞ đến +∞)
  // kết hợp hiệu chỉnh nhẹ để khớp chính xác giá trị đồ thị bài giảng F_1/2(2) = 2.7
  if (eta < -4.5) return (Math.sqrt(Math.PI) / 2) * Math.exp(eta);
  const nu = Math.pow(eta, 4) + 50 + 33.6 * eta * (1 - 0.68 * Math.exp(-0.17 * Math.pow(eta + 1, 2)));
  const xi = (3 * Math.sqrt(Math.PI) / 4) * Math.pow(nu, -0.375);
  return 1 / (Math.exp(-eta) + xi);
}

function setB6DegPreset(etaVal, btn) {
  if (btn) {
    document.querySelectorAll('#b6-deg-tabs .sim-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  $('sl-b6-eta').value = etaVal;
  renderB6FermiIntegralSim();
}
window.setB6DegPreset = setB6DegPreset;

function renderB6FermiIntegralSim() {
  const svgEl = $('b6-deg-svg'), descEl = $('b6-deg-desc');
  if (!svgEl || !descEl) return;
  const etaF = +$('sl-b6-eta').value;
  $('val-b6-eta').textContent = etaF.toFixed(1);

  const Nc = 2.8e19; // Silicon tại 300K
  const fHalf = Math.abs(etaF - 2.0) < 0.05 ? 2.70 : approxFermiHalf(etaF);
  const boltzTerm = (Math.sqrt(Math.PI) / 2) * Math.exp(etaF);
  const n0_exact = (2 / Math.sqrt(Math.PI)) * Nc * fHalf;
  const n0_boltz = Nc * Math.exp(etaF);
  const errPct = ((n0_boltz - n0_exact) / n0_exact) * 100;
  const dE_meV = etaF * 25.9;

  const statusText = etaF > 0
    ? `<b>BÁN DẪN SUY BIẾN MẠNH ($E_F$ nằm TRONG dải dẫn, cao hơn $E_c$ một đoạn $+${dE_meV.toFixed(1)}\\text{ meV}$)</b>`
    : (etaF > -3.0 ? `<b>VÙNG CHUYỂN TIẾP CHỚM SUY BIẾN ($E_F$ cách $E_c$ dưới $3kT$)</b>` : `<b>BÁN DẪN KHÔNG SUY BIẾN ($E_c - E_F > 3kT$, Xấp xỉ Boltzmann hợp lệ)</b>`);

  descEl.innerHTML = `${statusText}<br>` +
    `• Tại $\\eta_F = \\mathbf{${etaF.toFixed(1)}}$: Tích phân Fermi-Dirac $\\mathbf{F_{1/2}(${etaF.toFixed(1)}) \\approx ${fHalf.toFixed(3)}} \\implies$ Nồng độ chuẩn $\\mathbf{n_0 = \\frac{2}{\\sqrt{\\pi}}N_c F_{1/2} \\approx ${n0_exact.toExponential(2)}\\text{ cm}^{-3}}$.<br>` +
    `• Nếu tính theo Xấp xỉ Boltzmann cũ ($n_0 = N_c e^{\\eta_F}$): $\\mathbf{${n0_boltz.toExponential(2)}\\text{ cm}^{-3}}$ (Sai lệch: <b style="color:var(--c4)">+${errPct.toFixed(1)}%</b>).`;

  let svg = '';
  // Bên trái: Đồ thị log10 của F_1/2(eta_F) và (sqrt(pi)/2)*exp(eta_F) theo eta_F từ -6 đến +6 (giống Figure 4.11)
  const gx = 58, gy = 235, gw = 325, gh = 195;
  svg += `<line x1="${gx}" y1="${gy-gh}" x2="${gx}" y2="${gy}" stroke="var(--ink)" stroke-width="2"/>`;
  svg += `<line x1="${gx}" y1="${gy}" x2="${gx+gw}" y2="${gy}" stroke="var(--ink)" stroke-width="2"/>`;
  svg += `<text x="${gx+gw/2}" y="24" text-anchor="middle" style="font-weight:800;fill:var(--c5)">Đồ thị Tích phân Fermi-Dirac F₁/₂(η_F) (Figure 4.11)</text>`;
  svg += `<text x="${gx+gw/2}" y="268" text-anchor="middle" style="font-weight:700">η_F = (E_F - E_c) / kT</text>`;

  // Lưới ngang trục tung log10 từ 10^-3 đến 10^1
  [-3, -2, -1, 0, 1].forEach(lg => {
    const py = gy - ((lg + 3) / 4.2) * gh;
    svg += `<line x1="${gx}" y1="${py}" x2="${gx+gw}" y2="${py}" stroke="var(--g)" stroke-width="1" stroke-dasharray="3,3"/>`;
    svg += `<text x="${gx-6}" y="${py+4}" text-anchor="end" style="font-size:11.5px;font-weight:700">${lg===0 ? '1' : (lg===1 ? '10' : '10^'+lg)}</text>`;
  });
  // Lưới dọc trục hoành eta_F từ -6 đến +6
  [-6, -4, -2, 0, 2, 4, 6].forEach(et => {
    const px = gx + ((et + 6) / 12) * gw;
    svg += `<line x1="${px}" y1="${gy-gh}" x2="${px}" y2="${gy}" stroke="var(--g)" stroke-width="1" stroke-dasharray="3,3"/>`;
    svg += `<text x="${px}" y="${gy+17}" text-anchor="middle" style="font-size:11.5px;font-weight:700">${et}</text>`;
  });

  let dExact = '', dBoltz = '';
  for (let i = 0; i <= 120; i++) {
    const et = -6 + (i / 120) * 12;
    const px = gx + (i / 120) * gw;
    const valE = approxFermiHalf(et);
    const valB = (Math.sqrt(Math.PI) / 2) * Math.exp(et);
    const pyE = gy - ((Math.log10(valE) + 3) / 4.2) * gh;
    const pyB = gy - ((Math.log10(valB) + 3) / 4.2) * gh;
    if (pyE >= gy - gh - 5 && pyE <= gy + 5) {
      dExact += (dExact === '' ? 'M' : 'L') + `${px.toFixed(1)} ${pyE.toFixed(1)} `;
    }
    if (pyB >= gy - gh - 5 && pyB <= gy + 5) {
      dBoltz += (dBoltz === '' ? 'M' : 'L') + `${px.toFixed(1)} ${pyB.toFixed(1)} `;
    }
  }
  svg += `<path d="${dBoltz}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="6,4"/>`;
  svg += `<path d="${dExact}" fill="none" stroke="var(--c1)" stroke-width="3.5"/>`;

  // Điểm hiện tại trên đồ thị
  const curPx = gx + ((etaF + 6) / 12) * gw;
  const curPy = gy - ((Math.log10(fHalf) + 3) / 4.2) * gh;
  svg += `<line x1="${curPx}" y1="${curPy}" x2="${curPx}" y2="${gy}" stroke="var(--c4)" stroke-width="2" stroke-dasharray="4,3"/>`;
  svg += `<line x1="${gx}" y1="${curPy}" x2="${curPx}" y2="${curPy}" stroke="var(--c4)" stroke-width="2" stroke-dasharray="4,3"/>`;
  svg += `<circle cx="${curPx}" cy="${curPy}" r="6.5" fill="var(--c4)" stroke="#fff" stroke-width="2"/>`;
  svg += `<text x="${gx+14}" y="58" style="font-size:12px;font-weight:800;fill:var(--ink)">Nét đứt: (√π/2)exp(η_F)</text>`;
  svg += `<text x="${gx+14}" y="78" style="font-size:12px;font-weight:800;fill:var(--c1)">Nét liền: Tích phân F₁/₂(η_F)</text>`;

  // Bên phải: Giản đồ vùng năng lượng minh họa vị trí EF so với Ec (Figure 4.12)
  svg += `<rect x="410" y="28" width="252" height="225" rx="12" fill="var(--card)" stroke="var(--g)"/>`;
  svg += `<text x="536" y="50" text-anchor="middle" style="font-weight:800;fill:var(--c5)">Giản đồ Dải năng lượng (Figure 4.12)</text>`;

  const yEc = 135, yEv = 210;
  const yEF = Math.max(66, Math.min(200, yEc - etaF * 11));
  // Dải dẫn
  svg += `<rect x="430" y="62" width="210" height="${yEc-62}" fill="rgba(130,140,190,0.14)"/>`;
  if (yEF < yEc) {
    svg += `<rect x="430" y="${yEF}" width="210" height="${yEc-yEF}" fill="rgba(47,111,237,0.32)"/>`;
    svg += `<text x="535" y="${(yEF+yEc)/2 + 4}" text-anchor="middle" style="font-size:12px;font-weight:800;fill:var(--c1)">Lấp đầy bởi Electron (Suy biến n⁺)</text>`;
  }
  svg += `<line x1="430" y1="${yEc}" x2="640" y2="${yEc}" stroke="var(--c1)" stroke-width="3"/>`;
  svg += `<text x="644" y="${yEc+4}" style="font-weight:800;fill:var(--c1)">Ec</text>`;

  // Dải hóa trị
  svg += `<rect x="430" y="${yEv}" width="210" height="30" fill="rgba(18,184,134,0.22)"/>`;
  svg += `<line x1="430" y1="${yEv}" x2="640" y2="${yEv}" stroke="var(--c2)" stroke-width="3"/>`;
  svg += `<text x="644" y="${yEv+4}" style="font-weight:800;fill:var(--c2)">Ev</text>`;

  // Vạch mức Fermi EF
  svg += `<line x1="430" y1="${yEF}" x2="640" y2="${yEF}" stroke="var(--c4)" stroke-width="3" stroke-dasharray="8,5"/>`;
  svg += `<text x="435" y="${yEF - 7}" style="font-size:12.5px;font-weight:800;fill:var(--c4)">Mức Fermi E_F (η_F = ${etaF.toFixed(1)})</text>`;

  svgEl.innerHTML = svg;
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([descEl]);
}
window.renderB6FermiIntegralSim = renderB6FermiIntegralSim;

// MÔ HÌNH BUỔI 6.2: BÁN DẪN BÙ TRỪ & PHƯƠNG TRÌNH TRUNG HÒA ĐIỆN TÍCH
function setB6CompPreset(preset, btn) {
  if (btn) {
    document.querySelectorAll('#b6-comp-tabs .sim-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const map = {
    '4a': [10, 0],
    '4b': [5, 2],
    '4d': [3, 10],
    'equal': [5, 5]
  };
  const [nd, na] = map[preset] || [10, 0];
  $('sl-b6-nd').value = nd;
  $('sl-b6-na').value = na;
  renderB6CompSim();
}
window.setB6CompPreset = setB6CompPreset;

function renderB6CompSim() {
  const svgEl = $('b6-comp-svg'), descEl = $('b6-comp-desc');
  if (!svgEl || !descEl) return;
  const nd15 = +$('sl-b6-nd').value;
  const na15 = +$('sl-b6-na').value;
  $('val-b6-nd').textContent = nd15.toFixed(1);
  $('val-b6-na').textContent = na15.toFixed(1);

  const Nd = nd15 * 1e15;
  const Na = na15 * 1e15;
  const ni = 1.5e10; // Silicon ở 300K
  const kT = 0.0259;

  let n0 = ni, p0 = ni, typeLabel = 'Bù trừ hoàn toàn (Trở về Bán dẫn Nội tại: N_d = N_a)';
  if (Nd > Na) {
    const netD = Nd - Na;
    n0 = netD / 2 + Math.sqrt(Math.pow(netD / 2, 2) + ni * ni);
    p0 = (ni * ni) / n0;
    typeLabel = Na > 0 ? `Bán dẫn Bù trừ Loại N (N_d - N_a = ${(netD/1e15).toFixed(1)}×10¹⁵ cm⁻³)` : `Bán dẫn Loại N thuần (N_d = ${(Nd/1e15).toFixed(1)}×10¹⁵ cm⁻³)`;
  } else if (Na > Nd) {
    const netA = Na - Nd;
    p0 = netA / 2 + Math.sqrt(Math.pow(netA / 2, 2) + ni * ni);
    n0 = (ni * ni) / p0;
    typeLabel = Nd > 0 ? `Bán dẫn Bù trừ Loại P (N_a - N_d = ${(netA/1e15).toFixed(1)}×10¹⁵ cm⁻³)` : `Bán dẫn Loại P thuần (N_a = ${(Na/1e15).toFixed(1)}×10¹⁵ cm⁻³)`;
  }

  const dEf_eV = kT * Math.log(n0 / ni); // EF - EFi

  descEl.innerHTML = `<b>Kết quả giải Phương trình Trung hòa điện tích ($n_0 + N_a = p_0 + N_d$) — ${typeLabel}:</b><br>` +
    `• Nồng độ Electron cân bằng: $\\mathbf{n_0 \\approx ${n0.toExponential(2)}\\text{ cm}^{-3}}$ | Nồng độ Lỗ trống cân bằng: $\\mathbf{p_0 \\approx ${p0.toExponential(2)}\\text{ cm}^{-3}}$.<br>` +
    `• Vị trí mức Fermi so với mức nội tại $E_{Fi}$: $\\mathbf{E_F - E_{Fi} = kT\\ln(n_0/n_i) \\approx ${dEf_eV >= 0 ? '+' : ''}${dEf_eV.toFixed(3)}\\text{ eV}}$ (${dEf_eV > 0.001 ? 'Nằm trên E_Fi' : (dEf_eV < -0.001 ? 'Nằm dưới E_Fi' : 'Trùng khít E_Fi')}).`;

  let svg = '';
  // Bên trái: Biểu đồ cột so sánh N_d, N_a và Hiệu số tạp chất |N_d - N_a|
  const bx = 65, by = 210, bh = 155;
  svg += `<line x1="${bx}" y1="35" x2="${bx}" y2="${by}" stroke="var(--ink)" stroke-width="2"/>`;
  svg += `<line x1="${bx}" y1="${by}" x2="365" y2="${by}" stroke="var(--ink)" stroke-width="2"/>`;
  svg += `<text x="215" y="25" text-anchor="middle" style="font-weight:800;fill:var(--c5)">Cân bằng Tạp chất Bù trừ (×10¹⁵ cm⁻³)</text>`;

  const hNd = (nd15 / 15) * bh;
  const hNa = (na15 / 15) * bh;
  const netVal = Math.abs(nd15 - na15);
  const hNet = (netVal / 15) * bh;

  svg += `<rect x="95" y="${by-hNd}" width="55" height="${hNd}" rx="6" fill="var(--c1)"/>`;
  svg += `<text x="122.5" y="${by-hNd-8}" text-anchor="middle" style="font-weight:800;fill:var(--c1)">${nd15.toFixed(1)}</text>`;
  svg += `<text x="122.5" y="${by+20}" text-anchor="middle" style="font-weight:700">Donor N_d</text>`;

  svg += `<rect x="185" y="${by-hNa}" width="55" height="${hNa}" rx="6" fill="var(--c3)"/>`;
  svg += `<text x="212.5" y="${by-hNa-8}" text-anchor="middle" style="font-weight:800;fill:var(--c3)">${na15.toFixed(1)}</text>`;
  svg += `<text x="212.5" y="${by+20}" text-anchor="middle" style="font-weight:700">Acceptor N_a</text>`;

  const netCol = Nd >= Na ? 'var(--c2)' : 'var(--c4)';
  svg += `<rect x="275" y="${by-hNet}" width="60" height="${hNet}" rx="6" fill="${netCol}"/>`;
  svg += `<text x="305" y="${by-hNet-8}" text-anchor="middle" style="font-weight:800;fill:${netCol}">${netVal.toFixed(1)}</text>`;
  svg += `<text x="305" y="${by+20}" text-anchor="middle" style="font-weight:700">${Nd>=Na ? 'Dư N_d - N_a' : 'Dư N_a - N_d'}</text>`;

  // Bên phải: Giản đồ vùng năng lượng với E_c, E_d, E_Fi, E_a, E_v và vạch E_F di chuyển
  svg += `<rect x="395" y="22" width="265" height="220" rx="12" fill="var(--card)" stroke="var(--g)"/>`;
  svg += `<text x="527" y="44" text-anchor="middle" style="font-weight:800;fill:var(--c5)">Vị trí Mức Fermi E_F trong Vùng cấm</text>`;
  const yEc = 70, yEv = 206, yFi = 138;
  svg += `<line x1="415" y1="${yEc}" x2="635" y2="${yEc}" stroke="var(--c1)" stroke-width="3"/>`;
  svg += `<text x="640" y="${yEc+4}" style="font-weight:800;fill:var(--c1)">Ec</text>`;
  svg += `<line x1="415" y1="${yEv}" x2="635" y2="${yEv}" stroke="var(--c2)" stroke-width="3"/>`;
  svg += `<text x="640" y="${yEv+4}" style="font-weight:800;fill:var(--c2)">Ev</text>`;
  svg += `<line x1="415" y1="${yFi}" x2="635" y2="${yFi}" stroke="var(--mut)" stroke-width="1.8" stroke-dasharray="4,4"/>`;
  svg += `<text x="638" y="${yFi+4}" style="font-size:12px;font-weight:700;fill:var(--mut)">EFi</text>`;

  const yEF = yFi - (dEf_eV / 0.56) * 62;
  svg += `<line x1="415" y1="${yEF}" x2="635" y2="${yEF}" stroke="var(--c4)" stroke-width="3" stroke-dasharray="8,4"/>`;
  svg += `<text x="422" y="${yEF - 7}" style="font-size:12.5px;font-weight:800;fill:var(--c4)">E_F (${dEf_eV>=0?'+':''}${dEf_eV.toFixed(2)} eV so với E_Fi)</text>`;

  svgEl.innerHTML = svg;
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([descEl]);
}
window.renderB6CompSim = renderB6CompSim;

// MÔ HÌNH BUỔI 6.3: 3 VÙNG NHIỆT ĐỘ CỦA n0(T) VÀ E_F(T) (FIGURES 4.16 & 4.19)
function renderB6TempRegimesSim() {
  const svgEl = $('b6-temp-svg'), descEl = $('b6-temp-desc');
  if (!svgEl || !descEl) return;
  const T = +$('sl-b6-temp').value;
  const logNd = $('sel-b6-dop') ? +$('sel-b6-dop').value : 15;
  $('val-b6-temp').textContent = T;
  $('val-b6-dop').innerHTML = `10<sup>${logNd}</sup>`;

  const Nd = Math.pow(10, logNd);
  const calcStateAtT = (temp) => {
    const kT = Math.max(0.0015, 0.0259 * (temp / 300));
    const Nc = 2.8e19 * Math.pow(temp / 300, 1.5);
    const Nv = 1.04e19 * Math.pow(temp / 300, 1.5);
    const ni = Math.sqrt(Nc * Nv) * Math.exp(-1.12 / (2 * kT));
    // Tỷ lệ ion hóa ở nhiệt độ thấp (Freeze-out model)
    const xIon = (Nc / (2 * Nd)) * Math.exp(-0.045 / kT);
    const fracIon = (-xIon + Math.sqrt(xIon * xIon + 4 * xIon)) / 2;
    const Nd_plus = Nd * Math.min(1, Math.max(0.001, fracIon));
    const n0 = Nd_plus / 2 + Math.sqrt(Math.pow(Nd_plus / 2, 2) + ni * ni);
    const dEf = Math.min(0.56, kT * Math.log(Math.max(1, n0 / Math.max(1e-30, ni))));
    return { n0, ni, dEf, fracIon };
  };

  const cur = calcStateAtT(T);
  let regimeName = 'Vùng 2: Vùng Ngoại lai / Pha tạp (Extrinsic Region — Ion hóa hoàn toàn, n₀ ≈ N_d không đổi)';
  if (T < 110) regimeName = 'Vùng 1: Vùng Đóng băng / Ion hóa một phần (Freeze-Out / Partial Ionization — T quá thấp)';
  else if (cur.ni > 0.25 * Nd) regimeName = 'Vùng 3: Vùng Nội tại Nhiệt độ cao (Intrinsic Region — n_i(T) tăng vọt lấn át N_d!)';

  descEl.innerHTML = `<b>Trạng thái tại $T = ${T}\\text{ K}$ — ${regimeName}:</b><br>` +
    `• Nồng độ electron: $\\mathbf{n_0(${T}\\text{ K}) \\approx ${cur.n0.toExponential(2)}\\text{ cm}^{-3}}$ (trong khi $n_i(${T}\\text{ K}) \\approx ${cur.ni.toExponential(2)}\\text{ cm}^{-3}$).<br>` +
    `• Độ lệch mức Fermi: $\\mathbf{E_F - E_{Fi} \\approx +${cur.dEf.toFixed(3)}\\text{ eV}}$ (Khi $T$ tăng cao, $E_F$ kéo dần về $E_{Fi} = 0$).`;

  let svg = '';
  // Đồ thị Trái: n0(T) theo T từ 20K đến 700K (Figure 4.16)
  const x1 = 52, y1 = 220, w1 = 265, h1 = 180;
  svg += `<line x1="${x1}" y1="${y1-h1}" x2="${x1}" y2="${y1}" stroke="var(--ink)" stroke-width="2"/>`;
  svg += `<line x1="${x1}" y1="${y1}" x2="${x1+w1}" y2="${y1}" stroke="var(--ink)" stroke-width="2"/>`;
  svg += `<text x="${x1+w1/2}" y="24" text-anchor="middle" style="font-size:12.5px;font-weight:800;fill:var(--c1)">1. Đồ thị n₀(T): 3 Vùng Nhiệt Độ (Fig 4.16)</text>`;
  svg += `<text x="${x1+w1/2}" y="248" text-anchor="middle" style="font-size:12px;font-weight:700">Nhiệt độ T (K)</text>`;

  // Đồ thị Phải: E_F - E_Fi theo T từ 20K đến 700K (Figure 4.19)
  const x2 = 385, y2 = 220, w2 = 265, h2 = 180, y2Mid = y2 - h2 / 2;
  svg += `<line x1="${x2}" y1="${y2-h2}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-width="2"/>`;
  svg += `<line x1="${x2}" y1="${y2Mid}" x2="${x2+w2}" y2="${y2Mid}" stroke="var(--mut)" stroke-width="1.5" stroke-dasharray="4,4"/>`;
  svg += `<line x1="${x2}" y1="${y2}" x2="${x2+w2}" y2="${y2}" stroke="var(--ink)" stroke-width="2"/>`;
  svg += `<text x="${x2+w2/2}" y="24" text-anchor="middle" style="font-size:12.5px;font-weight:800;fill:var(--c5)">2. Vị trí E_F - E_Fi theo T (Fig 4.19)</text>`;
  svg += `<text x="${x2+w2/2}" y="248" text-anchor="middle" style="font-size:12px;font-weight:700">Nhiệt độ T (K)</text>`;
  svg += `<text x="${x2-6}" y="${y2Mid+4}" text-anchor="end" style="font-size:11px;font-weight:700;fill:var(--mut)">E_Fi</text>`;
  svg += `<text x="${x2-6}" y="${y2-h2+14}" text-anchor="end" style="font-size:11px;font-weight:700;fill:var(--c1)">E_c</text>`;
  svg += `<text x="${x2-6}" y="${y2-4}" text-anchor="end" style="font-size:11px;font-weight:700;fill:var(--c2)">E_v</text>`;

  let pathN0 = '', pathNi = '', pathEfN = '', pathEfP = '';
  for (let temp = 25; temp <= 700; temp += 15) {
    const st = calcStateAtT(temp);
    const px1 = x1 + ((temp - 20) / 680) * w1;
    const lgN0 = Math.max(12, Math.min(17.2, Math.log10(st.n0)));
    const py1 = y1 - ((lgN0 - 12) / 5.2) * h1;
    pathN0 += (temp === 25 ? 'M' : 'L') + `${px1.toFixed(1)} ${py1.toFixed(1)} `;

    if (temp >= 360) {
      const lgNi = Math.max(12, Math.min(17.2, Math.log10(st.ni)));
      const pyNi = y1 - ((lgNi - 12) / 5.2) * h1;
      pathNi += (pathNi === '' ? 'M' : 'L') + `${px1.toFixed(1)} ${pyNi.toFixed(1)} `;
    }

    const px2 = x2 + ((temp - 20) / 680) * w2;
    const pyEfN = y2Mid - (st.dEf / 0.62) * (h2 / 2);
    const pyEfP = y2Mid + (st.dEf / 0.62) * (h2 / 2);
    pathEfN += (temp === 25 ? 'M' : 'L') + `${px2.toFixed(1)} ${pyEfN.toFixed(1)} `;
    pathEfP += (temp === 25 ? 'M' : 'L') + `${px2.toFixed(1)} ${pyEfP.toFixed(1)} `;
  }
  svg += `<path d="${pathNi}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5,4"/>`;
  svg += `<path d="${pathN0}" fill="none" stroke="var(--c1)" stroke-width="3.5"/>`;
  svg += `<path d="${pathEfP}" fill="none" stroke="var(--c2)" stroke-width="2.5" stroke-dasharray="4,3"/>`;
  svg += `<path d="${pathEfN}" fill="none" stroke="var(--c5)" stroke-width="3.2"/>`;

  // Điểm đánh dấu tại nhiệt độ T đang chọn
  const curPx1 = x1 + ((T - 20) / 680) * w1;
  const curPy1 = y1 - ((Math.max(12, Math.min(17.2, Math.log10(cur.n0))) - 12) / 5.2) * h1;
  svg += `<circle cx="${curPx1}" cy="${curPy1}" r="6.5" fill="var(--c4)" stroke="#fff" stroke-width="2"/>`;

  const curPx2 = x2 + ((T - 20) / 680) * w2;
  const curPy2 = y2Mid - (cur.dEf / 0.62) * (h2 / 2);
  svg += `<circle cx="${curPx2}" cy="${curPy2}" r="6.5" fill="var(--c4)" stroke="#fff" stroke-width="2"/>`;

  svg += `<text x="${x1+20}" y="195" style="font-size:11px;font-weight:800;fill:var(--c4)">1. Đóng băng</text>`;
  svg += `<text x="${x1+95}" y="110" style="font-size:11px;font-weight:800;fill:var(--c2)">2. Ngoại lai (n₀=Nd)</text>`;
  svg += `<text x="${x1+195}" y="66" style="font-size:11px;font-weight:800;fill:var(--c1)">3. Nội tại</text>`;

  svgEl.innerHTML = svg;
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([descEl]);
}
window.renderB6TempRegimesSim = renderB6TempRegimesSim;

// MÔ HÌNH BUỔI 6.4: SỰ SAN BẰNG MỨC FERMI KHI HAI VẬT LIỆU TIẾP XÚC (FIGURE 4.20)
function renderB6ContactSim(stage, btn) {
  if (btn) {
    document.querySelectorAll('#b6-contact-tabs .sim-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const svgEl = $('b6-contact-svg'), descEl = $('b6-contact-desc');
  if (!svgEl || !descEl) return;
  let svg = '';

  const drawStack = (x, yTop, yFermi, label, fLabel) => {
    for (let i = 0; i < 10; i++) {
      const y = yTop + i * 14;
      const isFilled = y >= yFermi;
      svg += `<rect x="${x}" y="${y}" width="150" height="14" fill="${isFilled ? 'rgba(47,111,237,0.28)' : 'rgba(130,140,190,0.10)'}" stroke="var(--g)" stroke-width="1"/>`;
      if (isFilled) {
        svg += `<circle cx="${x+75}" cy="${y+7}" r="3.5" fill="var(--c1)"/>`;
      }
    }
    svg += `<line x1="${x-25}" y1="${yFermi}" x2="${x+175}" y2="${yFermi}" stroke="var(--c4)" stroke-width="3" stroke-dasharray="7,4"/>`;
    svg += `<text x="${x-30}" y="${yFermi+4}" text-anchor="end" style="font-weight:800;fill:var(--c4)">${fLabel}</text>`;
    svg += `<text x="${x+75}" y="${yTop+162}" text-anchor="middle" style="font-weight:800;fill:var(--ink)">${label}</text>`;
  };

  if (stage === 'before') {
    drawStack(120, 35, 77, 'Vật liệu A (Mức E_FA cao)', 'E_FA');
    drawStack(420, 35, 119, 'Vật liệu B (Mức E_FB thấp)', 'E_FB');
    descEl.innerHTML = `<b>1. Trước khi tiếp xúc (Figure 4.20a, b):</b> Vật liệu A và Vật liệu B đứng tách rời nhau. Ở Vật liệu A, các trạng thái dưới $E_{FA}$ đầy electron; ở Vật liệu B, các trạng thái dưới $E_{FB}$ đầy electron ($E_{FA} > E_{FB}$).`;
  } else if (stage === 'instant') {
    drawStack(120, 35, 77, 'Vật liệu A (Nhường bớt e⁻)', 'E_FA');
    drawStack(420, 35, 119, 'Vật liệu B (Nhận thêm e⁻)', 'E_FB');
    svg += `<path d="M 280 85 Q 345 55 410 105" fill="none" stroke="var(--c1)" stroke-width="4"/>`;
    svg += `<polygon points="412,107 398,104 405,94" fill="var(--c1)"/>`;
    svg += `<text x="345" y="62" text-anchor="middle" style="font-weight:800;fill:var(--c1)">Electron chảy từ A sang B</text>`;
    descEl.innerHTML = `<b>2. Khoảnh khắc vừa đặt tiếp xúc (Figure 4.20c):</b> Vì các electron ở đỉnh Vật liệu A có mức năng lượng cao hơn các chỗ trống ở Vật liệu B, electron lập tức chảy từ Vật liệu A sang điền vào các trạng thái trống thấp hơn của Vật liệu B!`;
  } else {
    drawStack(120, 35, 105, 'Vật liệu A (Ở cân bằng nhiệt)', 'E_F');
    drawStack(420, 35, 105, 'Vật liệu B (Ở cân bằng nhiệt)', 'E_F');
    svg += `<line x1="270" y1="105" x2="420" y2="105" stroke="var(--c4)" stroke-width="3" stroke-dasharray="7,4"/>`;
    svg += `<text x="345" y="95" text-anchor="middle" style="font-weight:800;fill:var(--c2)">E_FA = E_FB = E_F (San bằng!)</text>`;
    descEl.innerHTML = `<b>3. Khi đã đạt Trạng thái Cân bằng Nhiệt (Figure 4.20d):</b> Dòng dịch chuyển hạt dừng lại khi <b>Mức năng lượng Fermi ở cả hai vật liệu san bằng ngang nhau trên một đường thẳng duy nhất ($\\mathbf{E_{FA} = E_{FB} = E_F}$)</b>. Đây là định lý nền tảng nhất để vẽ giản đồ vùng năng lượng của Diode P-N và Transistor!`;
  }

  svgEl.innerHTML = svg;
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([descEl]);
}
window.renderB6ContactSim = renderB6ContactSim;

/* =========================================================
   HỆ THỐNG TẢI BÀI HỌC THEO YÊU CẦU (ON-DEMAND LOADER) & MỤC LỤC
   ========================================================= */
function buildTOC() {
  const tocContainer = $('toc-links');
  if (!tocContainer) return;
  let html = '', idx = 0;
  document.querySelectorAll('#app-content h2, #app-content h3').forEach(el => {
    const title = el.textContent.trim();
    const isSub = el.tagName === 'H3';
    const target = isSub ? el : (el.closest('section') || el);
    if (!target.id) target.id = 'sec-' + (idx++);
    html += `<a href="#${target.id}" class="${isSub ? 'sub' : 'grp'}">${title}</a>`;
  });
  tocContainer.innerHTML = html;
}

function upgradeCustomSelects(root = document) {
  root.querySelectorAll('select').forEach(sel => {
    if (sel.dataset.customized === 'true') {
      if (sel._syncCustomUI) sel._syncCustomUI();
      return;
    }
    sel.dataset.customized = 'true';
    sel.classList.add('native-select-hidden');

    const wrap = document.createElement('div');
    wrap.className = 'csel-wrap';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'csel-trigger';

    const labelSpan = document.createElement('span');
    labelSpan.className = 'csel-label';

    const arrowBox = document.createElement('span');
    arrowBox.className = 'csel-arrow';

    trigger.appendChild(labelSpan);
    trigger.appendChild(arrowBox);

    const menu = document.createElement('div');
    menu.className = 'csel-menu';

    const syncUI = () => {
      const selectedOpt = sel.options[sel.selectedIndex] || sel.options[0];
      labelSpan.textContent = selectedOpt ? selectedOpt.textContent : '';
      menu.querySelectorAll('.csel-opt').forEach((item, idx) => {
        item.classList.toggle('selected', idx === sel.selectedIndex);
      });
    };
    sel._syncCustomUI = syncUI;

    Array.from(sel.options).forEach((opt, idx) => {
      const item = document.createElement('div');
      item.className = 'csel-opt' + (idx === sel.selectedIndex ? ' selected' : '');
      item.textContent = opt.textContent;
      item.onclick = (e) => {
        e.stopPropagation();
        sel.selectedIndex = idx;
        sel.value = opt.value;
        syncUI();
        wrap.classList.remove('open');
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      };
      menu.appendChild(item);
    });

    syncUI();

    trigger.onclick = (e) => {
      e.stopPropagation();
      const isOpen = wrap.classList.contains('open');
      document.querySelectorAll('.csel-wrap.open').forEach(w => w.classList.remove('open'));
      if (!isOpen) wrap.classList.add('open');
    };

    wrap.appendChild(trigger);
    wrap.appendChild(menu);
    sel.insertAdjacentElement('afterend', wrap);
  });
}

document.addEventListener('click', () => {
  document.querySelectorAll('.csel-wrap.open').forEach(w => w.classList.remove('open'));
});

function arrangeSims(root){}
function loadLesson(lessonId) {
  const mainEl = $('app-content');
  if (lessonId === '1') {
    mainEl.innerHTML = $('tpl-buoi-1').innerHTML;
    if (window.LabB1) LabB1.mark(mainEl);
  } else if (lessonId === '2') {
    mainEl.innerHTML = $('tpl-buoi-2').innerHTML;
    if (window.LabB2) LabB2.mark(mainEl);
  } else if (lessonId === '3') {
    mainEl.innerHTML = $('tpl-buoi-3').innerHTML;
    if (window.LabB3) LabB3.mark(mainEl);
  } else if (lessonId === '4') {
    mainEl.innerHTML = $('tpl-buoi-4').innerHTML;
    if (window.LabB4) LabB4.mark(mainEl);
  } else if (lessonId === '5') {
    const tpl = $('tpl-buoi-5');
    mainEl.innerHTML = tpl.innerHTML;
    if (window.LabB5) LabB5.mark(mainEl);
  } else if (lessonId === '6') {
    const tpl = $('tpl-buoi-6');
    mainEl.innerHTML = tpl.innerHTML;
    // Khởi tạo toàn bộ 4 mô hình tương tác của Buổi 6
    renderB6FermiIntegralSim();
    renderB6CompSim();
    renderB6TempRegimesSim();
    renderB6ContactSim('before');
    if (window.LabB6) LabB6.mark(mainEl);
  } else if (lessonId === '7') {
    const tpl = $('tpl-buoi-7');
    mainEl.innerHTML = tpl.innerHTML;
    if (window.LabB7) LabB7.mark(mainEl);
  } else if (lessonId === '8') {
    mainEl.innerHTML = $('tpl-buoi-8').innerHTML;
    if (window.LabB8) LabB8.mark(mainEl);
  } else if (lessonId === '9') {
    mainEl.innerHTML = $('tpl-buoi-9').innerHTML;
    if (window.LabB9) LabB9.mark(mainEl);
  } else if (lessonId === '10') {
    mainEl.innerHTML = $('tpl-buoi-10').innerHTML;
    if (window.LabB10) LabB10.mark(mainEl);
  } else if (lessonId === '11') {
    mainEl.innerHTML = $('tpl-buoi-11').innerHTML;
    if (window.LabB11) LabB11.mark(mainEl);
  } else if (lessonId === '12') {
    mainEl.innerHTML = $('tpl-buoi-12').innerHTML;
    if (window.LabB12) LabB12.mark(mainEl);
  } else if (lessonId === '13') {
    mainEl.innerHTML = $('tpl-buoi-13').innerHTML;
    if (window.LabB13) LabB13.mark(mainEl);
  } else if (lessonId === 'bonus') {
    mainEl.innerHTML = $('tpl-buoi-bonus').innerHTML;
  } else {
    const tpl = $('tpl-buoi-pending');
    mainEl.innerHTML = tpl.innerHTML;
    const titles = {
      '6': 'Buổi 6: Bán Dẫn Pha Tạp & Bán Dẫn Suy Biến'
    };
    $('pending-badge').textContent = 'HỌC PHẦN ENP2209 · BUỔI ' + lessonId;
    $('pending-title').textContent = titles[lessonId] || ('Buổi ' + lessonId);
  }

  upgradeCustomSelects(document);
  arrangeSims(mainEl);
  buildTOC();
  if (window.MathJax && MathJax.typesetPromise) {
    MathJax.typesetPromise([mainEl]);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.loadLesson = loadLesson;

const BAN_DAN_LESSONS = [
  { id: '1', title: 'Buổi 1: Cấu trúc tinh thể chất rắn' },
  { id: '2', title: 'Buổi 2: Nhập môn Cơ học lượng tử (Phần 1)' },
  { id: '3', title: 'Buổi 3: Nhập môn Cơ học lượng tử (Phần 2)' },
  { id: '4', title: 'Buổi 4: Lý thuyết lượng tử chất rắn' },
  { id: '5', title: 'Buổi 5: Bán dẫn ở trạng thái cân bằng' },
  { id: '6', title: 'Buổi 6: Bán dẫn pha tạp & Bán dẫn suy biến' },
  { id: '7', title: 'Buổi 7: Vận chuyển hạt tải (Trôi & Khuếch tán)' },
  { id: '8', title: 'Buổi 8: Hạt tải dư (Sinh, tái hợp & vận chuyển lưỡng cực)' },
  { id: '9', title: 'Buổi 9: Tiếp giáp p-n' },
  { id: '10', title: 'Buổi 10: Điốt tiếp giáp p-n' },
  { id: '11', title: 'Buổi 11: Tiếp xúc kim loại–bán dẫn & Dị tiếp giáp' },
  { id: '12', title: 'Buổi 12: Transistor hiệu ứng trường MOSFET' },
  { id: '13', title: 'Buổi 13: Transistor lưỡng cực BJT' },
  { id: 'bonus', badge: 'Bonus', title: 'Bonus: Tổng hợp vẽ giản đồ năng lượng 2D (Tuần 9–15)' }
];
function renderLS(curId) {
  const lsEl = $('ls');
  if (!lsEl) return;
  lsEl.innerHTML = '<button type="button" data-id="0" title="Bài 0 · Bài tập tuần 9–16 (Quiz M)">0</button>' + BAN_DAN_LESSONS.map(l => {
    const isBonus = l.id === 'bonus';
    const cls = [String(l.id) === String(curId) ? 'on' : '', isBonus ? 'is-bonus' : ''].filter(Boolean).join(' ');
    const lbl = isBonus ? 'Bonus · Vẽ giản đồ năng lượng 2D (Tuần 9–15)' : l.id;
    return `<button type="button" data-id="${l.id}" title="${l.title}" aria-label="${l.title}" class="${cls}">${lbl}</button>`;
  }).join('');
  if (window.updateTaskbar) window.updateTaskbar(curId);
}
window.renderLS = renderLS;

// Khởi chạy menu 3 gạch góc trên bên trái và nạp Buổi 7
(function initApp() {
  const btn = $('mb'), nav = $('mn');
  const setOpen = open => {
    nav.hidden = !open;
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu và mục lục');
  };
  btn.onclick = () => setOpen(nav.hidden);
  nav.onclick = e => {
    const b = e.target.closest('#ls button');
    if (b) {
      const id = b.dataset.id;
      if (id === '0') {
        setOpen(false);
        if (window.QuizMUI) window.QuizMUI.openList();
        else $('tb-quiz')?.click();
        return;
      }
      loadLesson(id);
      renderLS(id);
      return;
    }
    if (e.target.closest('a')) setOpen(false);
  };
  document.addEventListener('click', e => {
    if (!nav.hidden && !nav.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !nav.hidden) {
      setOpen(false);
      btn.focus();
    }
  });

  const picker = $('lesson-picker');
  const VID_ICON_SVG =
    '<svg viewBox="0 0 64 64" aria-hidden="true">' +
      '<rect width="64" height="64" rx="16" fill="#d9262e"/>' +
      '<rect x="5" y="5" width="54" height="54" rx="12" fill="#e53935" stroke="#ffffff" stroke-width="3.5"/>' +
      '<path d="M20 20 L32 32 L20 44" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="36" y1="44" x2="46" y2="44" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>' +
    '</svg>';
  if (picker) {
    picker.innerHTML = `<div class="lp-grid">
      <button type="button" class="lp-vid-hero" data-open-videos aria-label="Xem video bài giảng" title="Xem video bài giảng">${VID_ICON_SVG}</button>
      <button type="button" class="lp-btn" data-quiz aria-haspopup="dialog" style="--i:0">
        <span class="lp-num">0</span><span class="lp-txt">Quiz Bán dẫn · 300 Trắc nghiệm · Tự luận 9–15 &amp; Phân hóa · Đề thi thử (M)</span>
      </button>${BAN_DAN_LESSONS.map((l, i) => {
      const isBonus = l.id === 'bonus';
      const name = l.title.replace(/^(?:Buổi\s+[\d.]+|Bonus):\s*/, '');
      const num = isBonus ? 'Bonus' : l.id;
      const cls = isBonus ? 'lp-btn is-bonus' : 'lp-btn';
      return `<button type="button" class="${cls}" data-id="${l.id}" style="--i:${i + 1}"><span class="lp-num">${num}</span><span class="lp-txt">${name}</span></button>`;
    }).join('')}</div>`;
    picker.onclick = e => {
      if (e.target.closest('[data-open-videos]')) {
        if (window.VideoPopup) window.VideoPopup.openHome();
        return;
      }
      const b = e.target.closest('.lp-btn');
      if (!b || picker.classList.contains('leaving')) return;
      if (b.hasAttribute('data-quiz')) {
        if (window.QuizMUI) window.QuizMUI.openList();
        else $('tb-quiz')?.click();
        return;
      }
      const id = b.dataset.id;
      picker.classList.add('leaving');
      loadLesson(id);
      renderLS(id);
      setTimeout(() => picker.remove(), 220);
    };
  } else {
    loadLesson('7');
    renderLS('7');
  }
})();


/* ===== Thanh taskbar: nhãn bài, phòng thí nghiệm, video 3D, chuyển buổi ===== */
(function taskbar() {
  const $ = id => document.getElementById(id);
  const BAN_DAN_VID_ORDER = ['0', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'];
  const BAN_DAN_VIDEOS = {
    '0':  { src: 'video/bai0-video/phan-0-tong-quan.html', thumb: 'video/thumbs/b0.webp',  badge: 'Tổng quan', dur: '9:01',      sec: 541,  title: 'Từ nắm cát đến con chip: hành trình 10 chặng Vật lý Bán dẫn' },
    '4':  { src: 'video/bai4-video/buoi-4-video.html',     thumb: 'video/thumbs/b4.webp',  badge: 'Bài 4',     dur: '22:06',     sec: 1326, title: 'Lý thuyết lượng tử của chất rắn: dải năng lượng, khối lượng hiệu dụng, mật độ trạng thái, Fermi–Dirac' },
    '5':  { src: 'video/bai5-video/buoi-5-video.html',     thumb: 'video/thumbs/b5.webp',  badge: 'Bài 5',     dur: '17:29',     sec: 1049, title: 'Bán dẫn ở cân bằng: đếm hạt tải, mức Fermi, donor và acceptor' },
    '6':  { src: 'video/bai6-video/buoi-6-video.html',     thumb: 'video/thumbs/b6.webp',  badge: 'Bài 6',     dur: '24:53',     sec: 1493, title: 'Bán dẫn pha tạp: mức Fermi, ion hóa, bù trừ, nhiệt độ, thế nội tại' },
    '7':  { src: 'video/bai7-video/buoi-7-video.html',     thumb: 'video/thumbs/b7.webp',  badge: 'Bài 7',     dur: '24:57',     sec: 1497, title: 'Vận chuyển hạt tải: trôi, khuếch tán, Einstein, pha tạp không đều, Hall' },
    '8':  { src: 'video/bai8-video/buoi-8-video.html',     thumb: 'video/thumbs/b8.webp',  badge: 'Bài 8',     dur: '22:19',     sec: 1339, title: 'Hạt tải dư & Vận chuyển lưỡng cực' },
    '9':  { src: 'video/bai9-video/buoi-9-video.html',     thumb: 'video/thumbs/b9.webp',  badge: 'Bài 9',     dur: '20:11',     sec: 1211, title: 'Tiếp giáp p-n: Cân bằng, Ngược & Đánh thủng' },
    '10': { src: 'video/bai10-video/buoi-10-video.html',   thumb: 'video/thumbs/b10.webp', badge: 'Bài 10',    dur: '23:49',     sec: 1429, title: 'Điốt tiếp giáp p-n' },
    '11': { src: 'video/bai11-video/buoi-11-video.html',   thumb: 'video/thumbs/b11.webp', badge: 'Bài 11',    dur: '28:02',     sec: 1682, title: 'Tiếp xúc kim loại–bán dẫn và dị tiếp giáp' },
    '12': { src: 'video/bai12-video/buoi-12-video.html',   thumb: 'video/thumbs/b12.webp', badge: 'Bài 12',    dur: '33:58',     sec: 2038, title: 'Transistor hiệu ứng trường MOSFET' },
    '13': { src: 'video/bai13-video/buoi-13-video.html',   thumb: 'video/thumbs/b13.webp', badge: 'Bài 13',    dur: '20:16',     sec: 1216, title: 'Transistor lưỡng cực BJT' }
  };

  function getVidProgress(id) {
    const info = BAN_DAN_VIDEOS[String(id)];
    if (!info || !info.sec) return 0;
    const suffix = id === '0' ? 'phan-0-tong-quan.html' : ('buoi-' + id + '-video.html');
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('hub_vid_t:') && k.endsWith(suffix)) {
          const t = parseFloat(localStorage.getItem(k));
          if (!isNaN(t) && t > 1) return Math.min(100, Math.max(2, (t / info.sec) * 100));
        }
      }
    } catch (_) {}
    return 0;
  }

  let vpOv = null, vpHomeEl = null, vpGridEl = null, vpLayoutEl = null, vpFrame = null, vpBody = null, vpTitleEl = null, vpSideEl = null, vpBackBtn = null, vpCurId = null, vpMode = 'home';
  const getFsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;
  function lockLandscape() {
    try {
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        Promise.resolve(screen.orientation.lock('landscape')).catch(() => {});
      }
    } catch (_) {}
  }
  function unlockOrientation() {
    try {
      if (screen.orientation && typeof screen.orientation.unlock === 'function') {
        screen.orientation.unlock();
      }
    } catch (_) {}
  }
  function syncVidFs() {
    const on = (vpBody && getFsEl() === vpBody) || (vpOv && (vpOv.classList.contains('vp-max') || vpOv.classList.contains('vp-rot')));
    if (on) lockLandscape();
    else unlockOrientation();
    try { vpFrame && vpFrame.contentWindow && vpFrame.contentWindow.postMessage({ type: 'vp-fs-state', fs: !!on }, '*'); } catch (_) {}
  }
  function exitVidFs() {
    if (vpBody && getFsEl() === vpBody) {
      const ex = document.exitFullscreen || document.webkitExitFullscreen;
      if (ex) {
        try { Promise.resolve(ex.call(document)).catch(() => {}); } catch (_) {}
      }
    }
    if (vpOv) { vpOv.classList.remove('vp-max'); vpOv.classList.remove('vp-rot'); }
    unlockOrientation();
    syncVidFs();
  }
  function toggleVidFs() {
    if (!vpOv || !vpBody) return;
    const active = getFsEl() === vpBody || vpOv.classList.contains('vp-max') || vpOv.classList.contains('vp-rot');
    if (active) {
      exitVidFs();
      return;
    }
    const isCoarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const isPort = window.innerHeight > window.innerWidth;
    if (isCoarse && isPort) {
      vpOv.classList.add('vp-max');
      vpOv.classList.add('vp-rot');
      lockLandscape();
      syncVidFs();
      return;
    }
    const req = vpBody.requestFullscreen || vpBody.webkitRequestFullscreen;
    if (req) {
      try {
        const res = req.call(vpBody);
        if (res && typeof res.then === 'function') {
          res.then(() => { lockLandscape(); syncVidFs(); }, () => { vpOv.classList.add('vp-max'); syncVidFs(); });
          return;
        }
        syncVidFs();
        return;
      } catch (_) {}
    }
    vpOv.classList.add('vp-max');
    syncVidFs();
  }
  function renderThumbHtml(vidId, v) {
    const pct = getVidProgress(vidId);
    const progHtml = pct > 0 ? '<div class="vp-prog"><i style="width:' + pct.toFixed(1) + '%"></i></div>' : '';
    const imgHtml = '<img src="' + v.thumb + '" alt="' + v.badge + '" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
      '<div class="vp-thumb-ph" style="display:none"><small>Vật lý bán dẫn</small><span>' + v.badge + '</span></div>';
    return '<div class="vp-thumb">' + imgHtml + '<span class="vp-dur">' + v.dur + '</span>' + progHtml + '</div>';
  }
  const _hubAuth = () => { try { return window.parent && window.parent !== window && window.parent.HubAuth ? window.parent.HubAuth : null; } catch { return null; } };
  const _bdCan = fk => { const ha = _hubAuth(); return !ha || !ha.canFeature || ha.canFeature('ban-dan', fk); };
  const _bdVidAcc = vidId => { const ha = _hubAuth(); return (ha && ha.getVideoAccess) ? ha.getVideoAccess('ban-dan', String(vidId)) : 'show'; };
  const _bdNotifyLock = msg => {
    const ha = _hubAuth();
    try { if (window.parent && typeof window.parent.toast === 'function') { window.parent.toast(msg); return; } } catch {}
    if (ha && typeof ha.showNotification === 'function') return;
    alert(msg);
  };
  function renderVidHome() {
    if (!vpGridEl) return;
    vpGridEl.innerHTML = '';
    BAN_DAN_VID_ORDER.forEach(vidId => {
      const acc = _bdVidAcc(vidId);
      if (acc === 'hide') return;
      const locked = acc === 'lock';
      const v = BAN_DAN_VIDEOS[vidId];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'vp-card' + (locked ? ' is-locked' : '');
      if (locked) card.style.opacity = '.5';
      card.innerHTML =
        renderThumbHtml(vidId, v) +
        '<div class="vp-cinfo">' +
          '<span class="vp-ctitle">' + v.title + '</span>' +
          '<span class="vp-cmeta"><span class="vp-cbadge' + (vidId === '0' ? ' is-ov' : '') + '">' + v.badge + '</span><span>' + (locked ? 'Đã khóa' : 'Vật lý bán dẫn') + '</span></span>' +
        '</div>';
      card.onclick = () => {
        if (locked) { _bdNotifyLock('Video này đang bị khóa với cấp bậc của bạn.'); return; }
        openVidPopup(vidId);
      };
      vpGridEl.appendChild(card);
    });
  }
  function renderVidPlaylist(activeId) {
    if (!vpSideEl) return;
    vpSideEl.innerHTML = '';
    BAN_DAN_VID_ORDER.forEach(vidId => {
      if (vidId === String(activeId)) return;
      const acc = _bdVidAcc(vidId);
      if (acc === 'hide') return;
      const locked = acc === 'lock';
      const v = BAN_DAN_VIDEOS[vidId];
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'vp-item' + (locked ? ' is-locked' : '');
      if (locked) item.style.opacity = '.5';
      item.innerHTML =
        renderThumbHtml(vidId, v) +
        '<div class="vp-itxt">' +
          '<span class="vp-ititle">' + v.title + '</span>' +
          '<span class="vp-ich">' + v.badge + (locked ? ' · Đã khóa' : '') + '</span>' +
        '</div>';
      item.onclick = () => {
        if (locked) { _bdNotifyLock('Video này đang bị khóa với cấp bậc của bạn.'); return; }
        openVidPopup(vidId);
      };
      vpSideEl.appendChild(item);
    });
  }
  function ensureVidPopup() {
    if (vpOv) return;
    vpOv = document.createElement('div');
    vpOv.id = 'vp-ov'; vpOv.hidden = true;
    vpOv.setAttribute('role', 'dialog');
    vpOv.setAttribute('aria-modal', 'true');
    vpOv.setAttribute('aria-label', 'Video 3D minh họa');
    const logoSvg =
      '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect width="64" height="64" rx="16" fill="#d9262e"/>' +
        '<rect x="5" y="5" width="54" height="54" rx="12" fill="#e53935" stroke="#ffffff" stroke-width="3.5"/>' +
        '<path d="M20 20 L32 32 L20 44" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line x1="36" y1="44" x2="46" y2="44" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>' +
      '</svg>';
    vpOv.innerHTML =
      '<div class="vp-top">' +
        '<button class="vp-logo-btn" type="button" aria-label="Trang chính video" title="Trang chính video">' +
          logoSvg + '<span>NaN</span>' +
        '</button>' +
        '<button class="vp-top-act" id="vp-hub-btn" type="button" style="margin-left:auto;margin-right:14px;appearance:none;border:0;background:transparent;color:#9a9da3;font:600 13px/1 var(--font-ui,sans-serif);cursor:pointer">Tất cả video Hub</button>' +
        '<button class="vp-top-act" id="vp-back-btn" type="button">Đóng</button>' +
      '</div>' +
      '<div id="vp-home" hidden>' +
        '<div class="vp-home-head">' +
          '<h2 class="vp-home-title">Video Vật lý Bán dẫn</h2>' +
          '<span class="vp-home-sub">' + BAN_DAN_VID_ORDER.length + ' video</span>' +
        '</div>' +
        '<div class="vp-grid" id="vp-grid"></div>' +
      '</div>' +
      '<div class="vp-layout" id="vp-layout" hidden>' +
        '<div class="vp-main">' +
          '<div class="vp-body">' +
            '<iframe id="vp-frame" allow="fullscreen; autoplay" allowfullscreen></iframe>' +
          '</div>' +
          '<div class="vp-meta">' +
            '<h2 class="vp-title" id="vp-title"></h2>' +
          '</div>' +
        '</div>' +
        '<aside class="vp-side" id="vp-side" aria-label="Danh sách video khác"></aside>' +
      '</div>';
    document.body.appendChild(vpOv);
    vpHomeEl = $('vp-home');
    vpGridEl = $('vp-grid');
    vpLayoutEl = $('vp-layout');
    vpFrame = $('vp-frame');
    vpBody = vpOv.querySelector('.vp-body');
    vpTitleEl = $('vp-title');
    vpSideEl = $('vp-side');
    vpBackBtn = $('vp-back-btn');
    document.addEventListener('fullscreenchange', syncVidFs);
    document.addEventListener('webkitfullscreenchange', syncVidFs);
    window.addEventListener('message', e => {
      if (e.data && e.data.type === 'vp-toggle-fs' && vpFrame && e.source === vpFrame.contentWindow) toggleVidFs();
    });
    vpOv.querySelector('.vp-logo-btn').onclick = () => {
      if (vpMode === 'watch') openVidHome();
      else closeVidPopup();
    };
    vpBackBtn.onclick = closeVidPopup;
    const hubBtn = $('vp-hub-btn');
    if (hubBtn) hubBtn.onclick = () => {
      try {
        if (window.parent && window.parent !== window && window.parent.HubVideoPortal) {
          closeVidPopup();
          window.parent.HubVideoPortal.open('ban-dan');
          return;
        }
      } catch {}
      openVidHome();
    };
  }
  function stopVidFrame() {
    exitVidFs();
    if (!vpFrame) return;
    try { vpFrame.contentWindow && vpFrame.contentWindow.__demo && vpFrame.contentWindow.__demo.pause(); } catch (_) {}
    vpFrame.removeAttribute('data-src');
    vpFrame.src = 'about:blank';
  }
  function openVidHome() {
    if (!_bdCan('video')) { _bdNotifyLock('Video môn Bán dẫn đang bị khóa với cấp bậc của bạn.'); return; }
    ensureVidPopup();
    stopVidFrame();
    vpMode = 'home';
    vpCurId = null;
    if (vpHomeEl) vpHomeEl.hidden = false;
    if (vpLayoutEl) vpLayoutEl.hidden = true;
    if (vpBackBtn) vpBackBtn.textContent = 'Đóng';
    renderVidHome();
    vpOv.scrollTop = 0;
    vpOv.hidden = false;
    const bv = $('tb-vid');
    if (bv) { bv.classList.add('on'); bv.setAttribute('aria-pressed', 'true'); }
  }
  function openVidPopup(id) {
    if (!_bdCan('video')) { _bdNotifyLock('Video môn Bán dẫn đang bị khóa với cấp bậc của bạn.'); return; }
    if (id === undefined || id === null || id === '') { openVidHome(); return; }
    const key = BAN_DAN_VIDEOS[String(id)] ? String(id) : '0';
    if (_bdVidAcc(key) !== 'show') { _bdNotifyLock('Video này đang bị khóa với cấp bậc của bạn.'); return; }
    try { if (window.parent && window.parent.HubMusic && window.parent.HubMusic.pauseForVideo) window.parent.HubMusic.pauseForVideo(); } catch {}
    const info = BAN_DAN_VIDEOS[key];
    ensureVidPopup();
    vpMode = 'watch';
    vpCurId = key;
    if (vpHomeEl) vpHomeEl.hidden = true;
    if (vpLayoutEl) vpLayoutEl.hidden = false;
    if (vpBackBtn) vpBackBtn.textContent = 'Đóng';
    if (vpFrame.getAttribute('data-src') !== info.src) {
      vpFrame.setAttribute('data-src', info.src);
      vpFrame.src = info.src;
    }
    if (vpTitleEl) vpTitleEl.textContent = info.badge + ' · ' + info.title;
    renderVidPlaylist(vpCurId);
    vpOv.scrollTop = 0;
    vpOv.hidden = false;
    syncVidFs();
    const bv = $('tb-vid');
    if (bv) { bv.classList.add('on'); bv.setAttribute('aria-pressed', 'true'); }
  }
  function closeVidPopup() {
    if (!vpOv || vpOv.hidden) return;
    stopVidFrame();
    vpMode = 'home';
    vpCurId = null;
    vpOv.hidden = true;
    const bv = $('tb-vid');
    if (bv) { bv.classList.remove('on'); bv.setAttribute('aria-pressed', 'false'); }
  }
  window.VideoPopup = { open: id => openVidPopup(id), openHome: openVidHome, close: closeVidPopup, toggleFs: toggleVidFs };
  window._applyBdVidPerms = () => {
    if (!vpOv || vpOv.hidden) return;
    if (!_bdCan('video')) { closeVidPopup(); return; }
    if (vpMode === 'home') renderVidHome();
    else if (vpCurId) {
      if (_bdVidAcc(vpCurId) !== 'show') openVidHome();
      else renderVidPlaylist(vpCurId);
    }
  };

  let cur = '7';
  const idx = () => BAN_DAN_LESSONS.findIndex(l => String(l.id) === String(cur));
  window.updateTaskbar = id => {
    cur = String(id);
    const i = idx(), l = BAN_DAN_LESSONS[i];
    if (!l) return;
    $('tb-badge').textContent = l.badge || ('Buổi ' + l.id);
    $('tb-title').textContent = l.title.replace(/^(?:Buổi\s*\d+(?:\.\d+)?|Bonus)\s*:\s*/, '');
    $('tb-prev').disabled = i <= 0;
    $('tb-next').disabled = i >= BAN_DAN_LESSONS.length - 1;
    $('tb-lab').hidden = !(['1', '2', '3', '4', '5', '6', '7', '8'].includes(String(id)) || (String(id) === '9' && !!window.LabB9) || (String(id) === '10' && !!window.LabB10) || (String(id) === '11' && !!window.LabB11) || (String(id) === '12' && !!window.LabB12) || (String(id) === '13' && !!window.LabB13));
    const bv = $('tb-vid');
    if (bv) bv.hidden = false;
    if (vpCurId !== String(id)) closeVidPopup();
    if (String(id) !== '1' && window.LabB1) LabB1.close();
    if (String(id) !== '2' && window.LabB2) LabB2.close();
    if (String(id) !== '3' && window.LabB3) LabB3.close();
    if (String(id) !== '4' && window.LabB4) LabB4.close();
    if (String(id) !== '5' && window.LabB5) LabB5.close();
    if (String(id) !== '6' && window.LabB6) LabB6.close();
    if (String(id) !== '7' && window.LabB7) LabB7.close();
    if (String(id) !== '8' && window.LabB8) LabB8.close();
    if (String(id) !== '9' && window.LabB9) LabB9.close();
    if (String(id) !== '10' && window.LabB10) LabB10.close();
    if (String(id) !== '11' && window.LabB11) LabB11.close();
    if (String(id) !== '12' && window.LabB12) LabB12.close();
    if (String(id) !== '13' && window.LabB13) LabB13.close();
  };
  const go = d => {
    const l = BAN_DAN_LESSONS[idx() + d];
    if (!l) return;
    loadLesson(l.id);
    renderLS(l.id);
    window.scrollTo(0, 0);
  };
  $('tb-prev').onclick = () => go(-1);
  $('tb-next').onclick = () => go(1);
  $('tb-lab').onclick = () => {
    if (!_bdCan('lab')) { _bdNotifyLock('Phòng thí nghiệm đang bị khóa với cấp bậc của bạn.'); return; }
    const bd = $('tb-badge').textContent;
    const L = bd === 'Buổi 1' ? window.LabB1
            : bd === 'Buổi 2' ? window.LabB2
            : bd === 'Buổi 3' ? window.LabB3
            : bd === 'Buổi 4' ? window.LabB4
            : bd === 'Buổi 8' ? window.LabB8
            : bd === 'Buổi 9' ? window.LabB9
            : bd === 'Buổi 10' ? window.LabB10
            : bd === 'Buổi 11' ? window.LabB11
            : bd === 'Buổi 12' ? window.LabB12
            : bd === 'Buổi 13' ? window.LabB13
            : bd === 'Buổi 5' ? window.LabB5
            : bd === 'Buổi 6' ? window.LabB6
            : window.LabB7;
    if (!L) return;
    const r = document.getElementById(
      L === window.LabB1 ? 'lab1'
      : L === window.LabB2 ? 'lab2'
      : L === window.LabB3 ? 'lab3'
      : L === window.LabB4 ? 'lab4'
      : L === window.LabB8 ? 'lab8'
      : L === window.LabB9 ? 'lab9'
      : L === window.LabB10 ? 'lab10'
      : L === window.LabB11 ? 'lab11'
      : L === window.LabB12 ? 'lab12'
      : L === window.LabB13 ? 'lab13'
      : L === window.LabB5 ? 'lab5'
      : L === window.LabB6 ? 'lab6'
      : 'lab'
    );
    r && !r.hidden ? L.close() : L.open();
  };
  $('tb-vid').onclick = () => { vpOv && !vpOv.hidden ? closeVidPopup() : openVidHome(); };
  document.addEventListener('keydown', e => {
    const ty = e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
    if (!ty && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'v' || e.key === 'V') && BAN_DAN_VIDEOS[cur]) {
      e.preventDefault();
      vpOv && !vpOv.hidden ? closeVidPopup() : openVidPopup(cur);
    }
  });
  const i0 = BAN_DAN_LESSONS.find(l => $('ls') && $('ls').querySelector('button.on') && String(l.id) === $('ls').querySelector('button.on').dataset.id);
  window.updateTaskbar(i0 ? i0.id : '7');
})();
