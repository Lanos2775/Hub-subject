const $ = id => document.getElementById(id);

/* Đóng/mở khung giải thích bài tập */
function togglePanel(id) {
  const el = $(id);
  if (el) el.classList.toggle('open');
}
window.togglePanel = togglePanel;

/* Kiểm tra đáp án trắc nghiệm nhanh */
function checkMCQ(btn, isOk, msg) {
  const box = btn.closest('.quiz-box');
  if (!box) return;
  box.querySelectorAll('.mcq-opt').forEach(b => b.classList.remove('is-ok', 'is-no'));
  btn.classList.add(isOk ? 'is-ok' : 'is-no');
  const fb = box.querySelector('.mcq-fb');
  if (fb) {
    fb.innerHTML = msg;
    fb.className = 'mcq-fb ' + (isOk ? 'ok' : 'no');
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([fb]).catch(() => {});
  }
}
window.checkMCQ = checkMCQ;

/* ==========================================================================
   WIDGET MÔ PHỎNG TUẦN 1: ĐO LẶP (W01-CH06) & GỘP DỮ LIỆU (W01-R03)
   ========================================================================== */
const W1_K_STEPS = [1, 10, 50, 200, 1000];

function updateW1RepeatSim() {
  const mEl = $('w1-m-slider');
  const kEl = $('w1-k-slider');
  if (!mEl || !kEl) return;

  const m = parseInt(mEl.value, 10) || 50;
  const k = W1_K_STEPS[parseInt(kEl.value, 10)] || 1000;
  const totalDevices = 2 * m;
  const totalRows = totalDevices * k;

  const sdRepeat = Math.sqrt(50 / m + 2 / (m * k));
  const sdNaive = Math.sqrt(52 / (m * k));

  if ($('w1-m-val')) $('w1-m-val').textContent = m + ' (' + totalDevices + ' thiết bị)';
  if ($('w1-k-val')) $('w1-k-val').textContent = k.toLocaleString('vi-VN') + ' lần đo';
  if ($('w1-rows-val')) $('w1-rows-val').textContent = totalRows.toLocaleString('vi-VN') + ' hàng';
  if ($('w1-n-val')) $('w1-n-val').textContent = 'n = ' + totalDevices + ' thiết bị';
  if ($('w1-sd-rep')) $('w1-sd-rep').textContent = sdRepeat.toFixed(3) + ' °C';
  if ($('w1-sd-naive')) $('w1-sd-naive').textContent = sdNaive.toFixed(3) + ' °C';

  const svg = $('w1-repeat-svg');
  if (!svg) return;
  const xMin = -3.5, xMax = 3.5, left = 36, right = 524, base = 182, peakH = 132;
  const toX = v => left + ((v - xMin) / (xMax - xMin)) * (right - left);

  const buildBell = sd => {
    let line = '', area = `M ${left} ${base} `;
    for (let px = left; px <= right; px += 2) {
      const x = xMin + ((px - left) / (right - left)) * (xMax - xMin);
      const yVal = Math.exp(-0.5 * Math.pow(x / sd, 2));
      const py = base - yVal * peakH;
      line += (px === left ? 'M ' : 'L ') + px + ' ' + py.toFixed(1) + ' ';
      area += 'L ' + px + ' ' + py.toFixed(1) + ' ';
    }
    area += `L ${right} ${base} Z`;
    return { line, area };
  };

  const rep = buildBell(sdRepeat);
  const nai = buildBell(sdNaive);
  let ticks = '';
  [-3, -2, -1, 0, 1, 2, 3].forEach(t => {
    const tx = toX(t);
    ticks += `<line x1="${tx}" y1="${base}" x2="${tx}" y2="${base + 5}" stroke="#646669" stroke-width="1"/>`;
    ticks += `<text x="${tx}" y="${base + 19}" font-size="11" text-anchor="middle">${t > 0 ? '+' + t : t}</text>`;
  });

  svg.innerHTML =
    `<line x1="${left}" y1="${base}" x2="${right}" y2="${base}" stroke="#646669" stroke-width="1.5"/>` +
    ticks +
    `<path d="${rep.area}" fill="rgba(143,168,217,0.28)"/>` +
    `<path d="${rep.line}" fill="none" stroke="#8fa8d9" stroke-width="2.5"/>` +
    `<path d="${nai.area}" fill="rgba(232,151,90,0.34)"/>` +
    `<path d="${nai.line}" fill="none" stroke="#e8975a" stroke-width="2.5"/>` +
    `<line x1="${toX(0)}" y1="24" x2="${toX(0)}" y2="${base}" stroke="#d1d0c5" stroke-width="1.2" stroke-dasharray="4,4"/>` +
    `<rect x="44" y="14" width="12" height="12" rx="2" fill="#8fa8d9"/>` +
    `<text x="62" y="24" font-size="11.5">Thực tế đo lặp: ${totalDevices} thiết bị × ${k.toLocaleString('vi-VN')} lần (SD = ${sdRepeat.toFixed(3)} °C)</text>` +
    `<rect x="44" y="34" width="12" height="12" rx="2" fill="#e8975a"/>` +
    `<text x="62" y="44" font-size="11.5">Ảo tưởng độc lập: ${totalRows.toLocaleString('vi-VN')} thiết bị khác nhau (SD = ${sdNaive.toFixed(3)} °C)</text>` +
    `<text x="280" y="213" font-size="11" text-anchor="middle" opacity="0.75">Chênh lệch nhiệt độ trung bình A − B (°C) · Chiều cao chuẩn hóa để so độ rộng</text>`;
}
window.updateW1RepeatSim = updateW1RepeatSim;

function updateW1AggSim() {
  const slider = $('w1-fast-slider');
  if (!slider) return;
  const kFast = parseInt(slider.value, 10) || 100;
  const servers = [
    { id: 'S1', n: kFast, mean: 20 },
    { id: 'S2', n: kFast, mean: 22 },
    { id: 'S3', n: 100, mean: 60 },
    { id: 'S4', n: 100, mean: 65 },
    { id: 'S5', n: 100, mean: 70 }
  ];
  const totalObs = servers.reduce((s, x) => s + x.n, 0);
  const grandMean = servers.reduce((s, x) => s + x.n * x.mean, 0) / totalObs;
  const meanOfMeans = servers.reduce((s, x) => s + x.mean, 0) / servers.length;

  if ($('w1-fast-val')) $('w1-fast-val').textContent = kFast + ' lần/máy';
  if ($('w1-agg-total')) $('w1-agg-total').textContent = totalObs.toLocaleString('vi-VN') + ' lần đo';
  if ($('w1-agg-all')) $('w1-agg-all').textContent = grandMean.toFixed(1) + ' ms';
  if ($('w1-agg-srv')) $('w1-agg-srv').textContent = meanOfMeans.toFixed(1) + ' ms';
  if ($('w1-agg-note')) {
    const shareFast = (((2 * kFast) / totalObs) * 100).toFixed(1);
    $('w1-agg-note').textContent = kFast === 100
      ? 'Mọi máy đều đo 100 lần nên hai trung bình bằng nhau (47.4 ms).'
      : `Hai máy nhanh S1, S2 chiếm ${shareFast}% tổng số lần đo nên kéo trung bình mọi lần đo xuống ${grandMean.toFixed(1)} ms; trung bình theo máy chủ vẫn chia đều 1 phiếu/máy (${meanOfMeans.toFixed(1)} ms).`;
  }
}
window.updateW1AggSim = updateW1AggSim;

/* ==========================================================================
   WIDGET MÔ PHỎNG TUẦN 2: OUTLIER KÉO MEAN/SD & ĐỘ RỘNG KHOẢNG HISTOGRAM
   ========================================================================== */
const W2_BASE = [6, 7, 7, 7, 8, 8, 9, 9, 10, 11];
const W2_EXT_HRS = [
  0.5, 1.0, 1.2, 1.5, 1.8, 2.0, 2.1, 2.4, 2.8, 3.0,
  3.2, 3.5, 3.8, 4.0, 4.1, 4.5, 4.8, 5.0, 5.2, 5.5,
  5.7, 6.0, 6.4, 6.8, 7.0, 7.2, 7.6, 8.0, 8.4, 8.8,
  9.0, 9.5, 10.2, 10.8, 11.5, 12.0, 12.5, 13.0, 14.0, 14.5,
  15.5, 16.0, 17.5, 18.0, 19.0, 21.0, 22.5, 24.0, 26.0, 28.0,
  31.0, 34.0, 38.0, 46.0
];
const W2_BIN_WIDTHS = [20, 10, 5, 2];

function w2Quantile(sorted, p) {
  const pos = (sorted.length - 1) * p;
  const lo = Math.floor(pos), hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

function updateW2OutlierSim() {
  const slider = $('w2-out-slider');
  if (!slider) return;
  const maxVal = parseInt(slider.value, 10) || 11;
  const arr = [...W2_BASE, maxVal].sort((a, b) => a - b);
  const n = arr.length;
  const mean = arr.reduce((s, v) => s + v, 0) / n;
  const variance = arr.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / (n - 1);
  const sd = Math.sqrt(variance);
  const med = w2Quantile(arr, 0.5);
  const iqr = w2Quantile(arr, 0.75) - w2Quantile(arr, 0.25);

  if ($('w2-out-val')) $('w2-out-val').textContent = String(maxVal);
  if ($('w2-out-mean')) $('w2-out-mean').textContent = mean.toFixed(2);
  if ($('w2-out-sd')) $('w2-out-sd').textContent = sd.toFixed(2);
  if ($('w2-out-med')) $('w2-out-med').textContent = med.toFixed(1);
  if ($('w2-out-iqr')) $('w2-out-iqr').textContent = iqr.toFixed(1);

  const svg = $('w2-out-svg');
  if (!svg) return;
  const left = 28, right = 492, yDots = 58;
  const toX = v => left + (v / 52) * (right - left);

  let marks = `<line x1="${left}" y1="${yDots + 18}" x2="${right}" y2="${yDots + 18}" stroke="#646669" stroke-width="1.5"/>`;
  [0, 10, 20, 30, 40, 50].forEach(t => {
    const tx = toX(t);
    marks += `<line x1="${tx}" y1="${yDots + 18}" x2="${tx}" y2="${yDots + 23}" stroke="#646669" stroke-width="1"/>`;
    marks += `<text x="${tx}" y="${yDots + 35}" font-size="10.5" text-anchor="middle">${t}</text>`;
  });

  // Vẽ các điểm (xếp chồng nhẹ nếu trùng)
  const counts = {};
  arr.forEach((v, idx) => {
    counts[v] = (counts[v] || 0) + 1;
    const cy = yDots - (counts[v] - 1) * 9;
    const isOut = v === maxVal && maxVal > 11;
    marks += `<circle cx="${toX(v).toFixed(1)}" cy="${cy}" r="4" fill="${isOut ? '#e0707c' : '#8fa8d9'}" opacity="0.9"/>`;
  });

  const mx = toX(mean), medx = toX(med);
  marks += `<line x1="${medx}" y1="16" x2="${medx}" y2="${yDots + 18}" stroke="#7fc29b" stroke-width="2.2"/>`;
  marks += `<text x="${medx - 4}" y="13" font-size="10.5" font-weight="700" text-anchor="end">Med=${med.toFixed(1)}</text>`;
  marks += `<line x1="${mx}" y1="16" x2="${mx}" y2="${yDots + 18}" stroke="#e2b714" stroke-width="2.2" stroke-dasharray="4,3"/>`;
  marks += `<text x="${mx + 4}" y="25" font-size="10.5" font-weight="700" text-anchor="start">Mean=${mean.toFixed(2)}</text>`;

  svg.innerHTML = marks;
}
window.updateW2OutlierSim = updateW2OutlierSim;

function updateW2BinSim() {
  const slider = $('w2-bin-slider');
  if (!slider) return;
  const w = W2_BIN_WIDTHS[parseInt(slider.value, 10)] || 10;
  if ($('w2-bin-val')) $('w2-bin-val').textContent = w + ' giờ';

  const maxH = 50;
  const bins = [];
  for (let start = 0; start < maxH; start += w) {
    const end = start + w;
    const count = W2_EXT_HRS.filter(v => v >= start && (end >= maxH ? v <= end : v < end)).length;
    bins.push({ start, end, count });
  }
  const maxCount = Math.max(1, ...bins.map(b => b.count));

  if ($('w2-bin-note')) {
    if (w >= 20) $('w2-bin-note').textContent = 'Khoảng chia quá rộng (20 giờ): dữ liệu dồn vào ít cột, che mất chi tiết phân phối.';
    else if (w === 10 || w === 5) $('w2-bin-note').textContent = `Khoảng chia ${w} giờ: thấy rõ đỉnh chính bên trái và đuôi kéo dài lệch phải.`;
    else $('w2-bin-note').textContent = 'Khoảng chia quá hẹp (2 giờ): xuất hiện nhiều khe hở và đỉnh giả do dao động ngẫu nhiên!';
  }

  const svg = $('w2-bin-svg');
  if (!svg) return;
  const left = 36, right = 496, top = 18, base = 152;
  const toX = v => left + (v / maxH) * (right - left);

  let html = `<line x1="${left}" y1="${base}" x2="${right}" y2="${base}" stroke="#646669" stroke-width="1.5"/>`;
  html += `<line x1="${left}" y1="${top}" x2="${left}" y2="${base}" stroke="#646669" stroke-width="1.2"/>`;
  bins.forEach(b => {
    const x1 = toX(b.start), x2 = toX(Math.min(b.end, maxH));
    const h = (b.count / maxCount) * (base - top - 8);
    html += `<rect x="${x1.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${Math.max(1, x2 - x1 - 0.8).toFixed(1)}" height="${h.toFixed(1)}" fill="#8fa8d9" stroke="#2c2e31" stroke-width="0.8"/>`;
  });
  [0, 10, 20, 30, 40, 50].forEach(t => {
    const tx = toX(t);
    html += `<text x="${tx}" y="${base + 15}" font-size="10.5" text-anchor="middle">${t}</text>`;
  });
  html += `<text x="266" y="180" font-size="10.5" text-anchor="middle" opacity="0.8">Số giờ ngoại khóa / tuần (n = ${W2_EXT_HRS.length})</text>`;
  svg.innerHTML = html;
}
window.updateW2BinSim = updateW2BinSim;

/* ==========================================================================
   WIDGET MÔ PHỎNG TUẦN 3: NGHỊCH LÝ SIMPSON & CƠ CHẾ TRỌNG SỐ (W03-EX07)
   ========================================================================== */
function updateW3SimpsonSim() {
  const waEl = $('w3-wa-slider');
  const wbEl = $('w3-wb-slider');
  if (!waEl || !wbEl) return;

  const wA = (parseInt(waEl.value, 10) || 90) / 100;
  const wB = (parseInt(wbEl.value, 10) || 20) / 100;
  const pA = wA * 0.90 + (1 - wA) * 0.10;
  const pB = wB * 0.95 + (1 - wB) * 0.20;

  if ($('w3-wa-val')) $('w3-wa-val').textContent = Math.round(wA * 100) + '% dễ / ' + Math.round((1 - wA) * 100) + '% khó';
  if ($('w3-wb-val')) $('w3-wb-val').textContent = Math.round(wB * 100) + '% dễ / ' + Math.round((1 - wB) * 100) + '% khó';
  if ($('w3-pa-pool')) $('w3-pa-pool').textContent = (pA * 100).toFixed(1) + '%';
  if ($('w3-pb-pool')) $('w3-pb-pool').textContent = (pB * 100).toFixed(1) + '%';
  if ($('w3-simpson-note')) {
    if (pA > pB) {
      $('w3-simpson-note').textContent = `ĐẢO CHIỀU (Nghịch lý Simpson)! Trong từng nhóm B luôn thắng A (95% > 90% và 20% > 10%), nhưng khi gộp A (${(pA * 100).toFixed(1)}%) lại vượt B (${(pB * 100).toFixed(1)}%) vì A có trọng số nhóm Dễ lớn hơn.`;
    } else if (pB > pA) {
      $('w3-simpson-note').textContent = `KHÔNG ĐẢO CHIỀU: Khi cơ cấu nhóm không quá chênh lệch, tỉ lệ gộp B (${(pB * 100).toFixed(1)}%) vẫn cao hơn A (${(pA * 100).toFixed(1)}%), khớp với so sánh trong từng nhóm.`;
    } else {
      $('w3-simpson-note').textContent = 'Hai tỉ lệ gộp bằng nhau!';
    }
  }

  const svg = $('w3-simpson-svg');
  if (!svg) return;
  const base = 148, top = 26, hMax = base - top;
  const bar = (x, val, col, label) => {
    const h = val * hMax, y = base - h;
    return `<rect x="${x}" y="${y.toFixed(1)}" width="32" height="${h.toFixed(1)}" rx="3" fill="${col}"/>` +
      `<text x="${x + 16}" y="${(y - 5).toFixed(1)}" font-size="10.5" font-weight="700" text-anchor="middle">${(val * 100).toFixed(0)}%</text>` +
      `<text x="${x + 16}" y="${base + 14}" font-size="10.5" text-anchor="middle">${label}</text>`;
  };

  svg.innerHTML =
    `<line x1="24" y1="${base}" x2="262" y2="${base}" stroke="#646669" stroke-width="1.4"/>` +
    `<line x1="306" y1="${base}" x2="496" y2="${base}" stroke="#646669" stroke-width="1.4"/>` +
    `<line x1="284" y1="16" x2="284" y2="168" stroke="#46484c" stroke-width="1" stroke-dasharray="4,3"/>` +
    `<text x="143" y="16" font-size="11.5" font-weight="700" text-anchor="middle">Trong từng nhóm (B luôn thắng)</text>` +
    `<text x="401" y="16" font-size="11.5" font-weight="700" text-anchor="middle">Khi gộp chung (theo wA, wB)</text>` +
    bar(44, 0.90, '#8fa8d9', 'A Dễ') +
    bar(82, 0.95, '#e8975a', 'B Dễ') +
    bar(162, 0.10, '#8fa8d9', 'A Khó') +
    bar(200, 0.20, '#e8975a', 'B Khó') +
    bar(348, pA, '#8fa8d9', 'A Gộp') +
    bar(416, pB, '#e8975a', 'B Gộp');
}
window.updateW3SimpsonSim = updateW3SimpsonSim;

/* ==========================================================================
   WIDGET MÔ PHỎNG TUẦN 4: HỒI QUY TUYẾN TÍNH OLS & PHẦN DƯ
   ========================================================================== */
function updateOLSSim() {
  const rEl = $('ols-r-slider');
  if (!rEl) return;
  const r = parseFloat(rEl.value);
  if ($('ols-r-val')) $('ols-r-val').textContent = (r >= 0 ? '+' : '') + r.toFixed(2);
  const r2 = (r * r * 100).toFixed(2);
  if ($('ols-r2-val')) $('ols-r2-val').textContent = r2 + '%';

  const svg = $('ols-svg');
  if (!svg) return;
  svg.innerHTML = '';

  const cx = 250, cy = 150;
  svg.innerHTML += '<line x1="40" y1="260" x2="460" y2="260" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>';
  svg.innerHTML += '<line x1="40" y1="40" x2="40" y2="260" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>';
  svg.innerHTML += `<circle cx="${cx}" cy="${cy}" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.5"/>`;
  svg.innerHTML += `<text x="${cx + 8}" y="${cy - 6}" fill="#f59e0b" font-size="12" font-weight="bold">(x̄, ȳ)</text>`;

  const basePoints = [
    [-140, -100], [-110, -70], [-80, -90], [-50, -40],
    [-20, -10], [10, 20], [40, 10], [70, 60],
    [90, 80], [120, 70], [140, 110], [-60, -20]
  ];

  let slope = r * 0.7;
  const x1 = 60, y1 = cy - slope * (x1 - cx);
  const x2 = 440, y2 = cy - slope * (x2 - cx);
  svg.innerHTML += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e2b714" stroke-width="2.5" stroke-linecap="round"/>`;

  basePoints.forEach(([dx, dy]) => {
    const px = cx + dx;
    const pyTrue = cy - (r * dy + (1 - Math.abs(r)) * dx * 0.4);
    const pyPred = cy - slope * dx;

    svg.innerHTML += `<line x1="${px}" y1="${pyTrue}" x2="${px}" y2="${pyPred}" stroke="#e0707c" stroke-width="1" stroke-dasharray="2,2"/>`;
    svg.innerHTML += `<circle cx="${px}" cy="${pyTrue}" r="3.5" fill="#7fc29b"/>`;
  });

  if ($('ols-desc')) {
    $('ols-desc').innerHTML = 'Đường hồi quy $\\hat{y} = b_0 + b_1 x$ (màu vàng) luôn cắt qua điểm trung tâm $(\\bar{x}, \\bar{y})$ (chấm cam). Các đoạn nét đứt màu đỏ là phần dư $e_i$. Tổng $\\sum e_i = 0$!';
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([$('ols-desc')]).catch(() => {});
  }
}
window.updateOLSSim = updateOLSSim;

/* ==========================================================================
   WIDGET MÔ PHỎNG TUẦN 4: ĐIỂM ĐÒN BẨY CAO (W04-EX02)
   ========================================================================== */
const W4_X5 = [1, 2, 3, 4, 5];
const W4_Y5 = [1.2, 1.8, 3.1, 3.9, 5.1];

function w4Fit(xs, ys) {
  const n = xs.length;
  const mx = xs.reduce((s, v) => s + v, 0) / n;
  const my = ys.reduce((s, v) => s + v, 0) / n;
  let sxx = 0, syy = 0, sxy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - mx, dy = ys[i] - my;
    sxx += dx * dx; syy += dy * dy; sxy += dx * dy;
  }
  const b1 = sxy / sxx;
  const b0 = my - b1 * mx;
  const r = sxy / Math.sqrt(sxx * syy);
  return { b0, b1, r };
}

function updateW4LevSim() {
  const slider = $('w4-lev-slider');
  if (!slider) return;
  const yNew = parseFloat(slider.value);
  const f5 = w4Fit(W4_X5, W4_Y5);
  const xs = [...W4_X5, 10], ys = [...W4_Y5, yNew];
  const f6 = w4Fit(xs, ys);

  if ($('w4-lev-yval')) $('w4-lev-yval').textContent = `(10, ${yNew})`;
  if ($('w4-lev-r')) $('w4-lev-r').textContent = (f6.r >= 0 ? '+' : '') + f6.r.toFixed(3);
  if ($('w4-lev-eq')) $('w4-lev-eq').textContent = `ŷ = ${f6.b0.toFixed(2)} ${f6.b1 >= 0 ? '+' : '−'} ${Math.abs(f6.b1).toFixed(3)}x`;

  const svg = $('w4-lev-svg');
  if (!svg) return;
  const left = 40, right = 480, top = 18, base = 210;
  const xMin = 0, xMax = 11, yMin = -1, yMax = 11;
  const toX = x => left + ((x - xMin) / (xMax - xMin)) * (right - left);
  const toY = y => base - ((y - yMin) / (yMax - yMin)) * (base - top);

  let html = `<line x1="${left}" y1="${toY(0)}" x2="${right}" y2="${toY(0)}" stroke="#646669" stroke-width="1"/>`;
  html += `<line x1="${toX(0)}" y1="${top}" x2="${toX(0)}" y2="${base}" stroke="#646669" stroke-width="1"/>`;

  // Đường 5 điểm ban đầu
  html += `<line x1="${toX(0.3)}" y1="${toY(f5.b0 + f5.b1 * 0.3).toFixed(1)}" x2="${toX(10.5)}" y2="${toY(f5.b0 + f5.b1 * 10.5).toFixed(1)}" stroke="#8fa8d9" stroke-width="2"/>`;
  // Đường 6 điểm (có điểm đòn bẩy)
  html += `<line x1="${toX(0.3)}" y1="${toY(f6.b0 + f6.b1 * 0.3).toFixed(1)}" x2="${toX(10.5)}" y2="${toY(f6.b0 + f6.b1 * 10.5).toFixed(1)}" stroke="#e8975a" stroke-width="2.4" stroke-dasharray="5,4"/>`;

  W4_X5.forEach((x, i) => {
    html += `<circle cx="${toX(x)}" cy="${toY(W4_Y5[i])}" r="4" fill="#d1d0c5"/>`;
  });
  html += `<circle cx="${toX(10)}" cy="${toY(yNew)}" r="6" fill="#e0707c" stroke="#ffffff" stroke-width="1.5"/>`;
  html += `<text x="${toX(10) - 8}" y="${toY(yNew) - 10}" font-size="11" font-weight="700" text-anchor="end">(10, ${yNew})</text>`;

  html += `<rect x="52" y="14" width="14" height="3" fill="#8fa8d9"/><text x="72" y="19" font-size="11">5 điểm gốc (r = +0.995, b1 = +0.99)</text>`;
  html += `<rect x="52" y="32" width="14" height="3" fill="#e8975a"/><text x="72" y="37" font-size="11">Thêm (10, ${yNew}): r = ${f6.r.toFixed(3)}, b1 = ${f6.b1.toFixed(3)}</text>`;
  svg.innerHTML = html;
}
window.updateW4LevSim = updateW4LevSim;

/* ==========================================================================
   WIDGET MÔ PHỎNG TUẦN 6: PMF/CDF NHỊ THỨC & XẤP XỈ SIÊU BỘI -> NHỊ THỨC
   ========================================================================== */
function w6LogFact(m) {
  let s = 0;
  for (let i = 2; i <= m; i++) s += Math.log(i);
  return s;
}

function w6LogComb(n, k) {
  if (k < 0 || k > n) return -Infinity;
  return w6LogFact(n) - w6LogFact(k) - w6LogFact(n - k);
}

function w6BinPmf(n, p, k) {
  if (k < 0 || k > n) return 0;
  if (p <= 0) return k === 0 ? 1 : 0;
  if (p >= 1) return k === n ? 1 : 0;
  return Math.exp(w6LogComb(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

function w6HyperPmf(N, K, n, k) {
  const kMin = Math.max(0, n - (N - K));
  const kMax = Math.min(n, K);
  if (k < kMin || k > kMax) return 0;
  return Math.exp(w6LogComb(K, k) + w6LogComb(N - K, n - k) - w6LogComb(N, n));
}

function updateW6BinSim() {
  const nEl = $('w6-bin-n');
  const pEl = $('w6-bin-p');
  const kEl = $('w6-bin-k');
  const svg = $('w6-bin-svg');
  if (!nEl || !pEl || !kEl || !svg) return;

  const n = parseInt(nEl.value, 10);
  const p = parseFloat(pEl.value);
  kEl.max = String(n);
  let k0 = parseInt(kEl.value, 10);
  if (k0 > n) {
    k0 = n;
    kEl.value = String(n);
  }

  if ($('w6-bin-n-val')) $('w6-bin-n-val').textContent = String(n);
  if ($('w6-bin-p-val')) $('w6-bin-p-val').textContent = p.toFixed(2);
  if ($('w6-bin-k-val')) $('w6-bin-k-val').textContent = String(k0);

  const probs = [];
  let maxP = 0;
  let cdf = 0;
  for (let k = 0; k <= n; k++) {
    const pk = w6BinPmf(n, p, k);
    probs.push(pk);
    if (pk > maxP) maxP = pk;
    if (k <= k0) cdf += pk;
  }
  const sf = Math.max(0, 1 - cdf);
  const mean = n * p;
  const sd = Math.sqrt(n * p * (1 - p));

  if ($('w6-bin-pmf-val')) $('w6-bin-pmf-val').textContent = probs[k0].toFixed(4);
  if ($('w6-bin-cdf-val')) $('w6-bin-cdf-val').textContent = cdf.toFixed(4);
  if ($('w6-bin-sf-val')) $('w6-bin-sf-val').textContent = sf.toFixed(4);
  if ($('w6-bin-mu-val')) $('w6-bin-mu-val').textContent = mean.toFixed(2) + ' (±' + sd.toFixed(2) + ')';

  const padL = 48, padR = 18, padT = 28, padB = 34;
  const W = 560, H = 228;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yMax = Math.max(0.15, Math.min(1, maxP * 1.18));
  const stepX = plotW / (n + 1);
  const barW = Math.max(4, Math.min(24, stepX * 0.72));

  let html = '';
  for (let i = 0; i <= 4; i++) {
    const val = (yMax * i) / 4;
    const y = padT + plotH - (val / yMax) * plotH;
    html += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#3a3d42" stroke-width="1"/>`;
    html += `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" font-size="10" text-anchor="end">${val.toFixed(2)}</text>`;
  }

  probs.forEach((pk, k) => {
    const cx = padL + (k + 0.5) * stepX;
    const bh = (pk / yMax) * plotH;
    const bx = cx - barW / 2;
    const by = padT + plotH - bh;
    let fill = '#646669';
    if (k === k0) fill = '#e2b714';
    else if (k < k0) fill = '#7fc29b';
    html += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${fill}"/>`;
    if (n <= 15 || k % 2 === 0 || k === k0) {
      html += `<text x="${cx.toFixed(1)}" y="${H - 12}" font-size="10" text-anchor="middle">${k}</text>`;
    }
  });

  const muX = padL + (mean + 0.5) * stepX;
  html += `<line x1="${muX.toFixed(1)}" y1="${padT}" x2="${muX.toFixed(1)}" y2="${padT + plotH}" stroke="#8fa8d9" stroke-width="1.6" stroke-dasharray="4,3"/>`;
  html += `<line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#646669" stroke-width="1.2"/>`;
  html += `<rect x="${padL + 6}" y="8" width="10" height="10" rx="2" fill="#e2b714"/><text x="${padL + 20}" y="17" font-size="10.5">P(X=${k0})</text>`;
  html += `<rect x="${padL + 88}" y="8" width="10" height="10" rx="2" fill="#7fc29b"/><text x="${padL + 102}" y="17" font-size="10.5">X &lt; ${k0} (gộp vào F(${k0}))</text>`;
  html += `<line x1="${padL + 248}" y1="13" x2="${padL + 266}" y2="13" stroke="#8fa8d9" stroke-width="2" stroke-dasharray="4,3"/><text x="${padL + 271}" y="17" font-size="10.5">Kỳ vọng np = ${mean.toFixed(2)}</text>`;
  svg.innerHTML = html;
}
window.updateW6BinSim = updateW6BinSim;

function updateW6HyperSim() {
  const nTotEl = $('w6-hyp-N');
  const svg = $('w6-hyp-svg');
  if (!nTotEl || !svg) return;

  const N = parseInt(nTotEl.value, 10);
  const K = Math.round(N * 0.5);
  const n = 10;
  const p = K / N;

  if ($('w6-hyp-N-val')) $('w6-hyp-N-val').textContent = String(N);
  if ($('w6-hyp-K-val')) $('w6-hyp-K-val').textContent = String(K);

  let maxDiff = 0;
  let pHyper5 = 0;
  let pBin5 = 0;
  const hyperArr = [];
  const binArr = [];
  let maxP = 0;

  for (let k = 0; k <= n; k++) {
    const ph = w6HyperPmf(N, K, n, k);
    const pb = w6BinPmf(n, p, k);
    hyperArr.push(ph);
    binArr.push(pb);
    const d = Math.abs(ph - pb);
    if (d > maxDiff) maxDiff = d;
    if (ph > maxP) maxP = ph;
    if (pb > maxP) maxP = pb;
    if (k === 5) {
      pHyper5 = ph;
      pBin5 = pb;
    }
  }

  if ($('w6-hyp-p5-val')) $('w6-hyp-p5-val').textContent = pHyper5.toFixed(4);
  if ($('w6-hyp-b5-val')) $('w6-hyp-b5-val').textContent = pBin5.toFixed(4);
  if ($('w6-hyp-diff-val')) $('w6-hyp-diff-val').textContent = maxDiff.toFixed(4);
  if ($('w6-hyp-ratio-val')) $('w6-hyp-ratio-val').textContent = ((n / N) * 100).toFixed(1) + '%';

  const padL = 48, padR = 18, padT = 28, padB = 34;
  const W = 560, H = 220;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yMax = Math.max(0.32, maxP * 1.15);
  const stepX = plotW / (n + 1);
  const subW = Math.max(6, stepX * 0.34);

  let html = '';
  for (let i = 0; i <= 4; i++) {
    const val = (yMax * i) / 4;
    const y = padT + plotH - (val / yMax) * plotH;
    html += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#3a3d42" stroke-width="1"/>`;
    html += `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" font-size="10" text-anchor="end">${val.toFixed(2)}</text>`;
  }

  for (let k = 0; k <= n; k++) {
    const cx = padL + (k + 0.5) * stepX;
    const hH = (hyperArr[k] / yMax) * plotH;
    const hB = (binArr[k] / yMax) * plotH;
    html += `<rect x="${(cx - subW - 1).toFixed(1)}" y="${(padT + plotH - hH).toFixed(1)}" width="${subW.toFixed(1)}" height="${hH.toFixed(1)}" rx="2" fill="#e2b714"/>`;
    html += `<rect x="${(cx + 1).toFixed(1)}" y="${(padT + plotH - hB).toFixed(1)}" width="${subW.toFixed(1)}" height="${hB.toFixed(1)}" rx="2" fill="#8fa8d9"/>`;
    html += `<text x="${cx.toFixed(1)}" y="${H - 12}" font-size="10.5" text-anchor="middle">${k}</text>`;
  }

  html += `<line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#646669" stroke-width="1.2"/>`;
  html += `<rect x="${padL + 6}" y="8" width="10" height="10" rx="2" fill="#e2b714"/><text x="${padL + 20}" y="17" font-size="10.5">Hyper(${N}, ${K}, 10) [không hoàn lại]</text>`;
  html += `<rect x="${padL + 236}" y="8" width="10" height="10" rx="2" fill="#8fa8d9"/><text x="${padL + 250}" y="17" font-size="10.5">Bin(10, 0.5) [xấp xỉ]</text>`;
  svg.innerHTML = html;
}
window.updateW6HyperSim = updateW6HyperSim;

/* ==========================================================================
   WIDGET MÔ PHỎNG TUẦN 5: ĐỊNH LÝ BAYES & XÉT NGHIỆM Y TẾ
   ========================================================================== */
function updateBayesSim() {
  const prevEl = $('by-prev');
  if (!prevEl) return;
  const prev = parseFloat(prevEl.value);
  const sens = parseFloat($('by-sens').value);
  const spec = parseFloat($('by-spec').value);

  if ($('by-prev-val')) $('by-prev-val').textContent = (prev * 100).toFixed(1) + '%';
  if ($('by-sens-val')) $('by-sens-val').textContent = (sens * 100).toFixed(1) + '%';
  if ($('by-spec-val')) $('by-spec-val').textContent = (spec * 100).toFixed(1) + '%';

  const pPosGivenSick = sens;
  const pPosGivenHealthy = 1 - spec;
  const pTotalPos = (prev * pPosGivenSick) + ((1 - prev) * pPosGivenHealthy);
  const postProb = (prev * pPosGivenSick) / pTotalPos;

  if ($('by-result')) $('by-result').textContent = (postProb * 100).toFixed(1) + '%';
  const out100kSickPos = Math.round(100000 * prev * sens);
  const out100kFalsePos = Math.round(100000 * (1 - prev) * (1 - spec));
  if ($('by-explain')) {
    $('by-explain').innerHTML = `Trong 100.000 người, có <b>${out100kSickPos}</b> ca dương tính thật và <b>${out100kFalsePos}</b> ca dương tính giả (tổng dương tính = ${out100kSickPos + out100kFalsePos}).`;
  }
  const bySvg = $('by-svg');
  if (bySvg) {
    const totPos = Math.max(1, out100kSickPos + out100kFalsePos);
    const barW = 460;
    const tpW = (out100kSickPos / totPos) * barW;
    const fpW = barW - tpW;
    bySvg.innerHTML =
      `<text x="50" y="22" font-size="11" font-weight="700">Thành phần trong nhóm người nhận kết quả Dương tính (+):</text>` +
      `<rect x="50" y="32" width="${tpW.toFixed(1)}" height="28" rx="4" fill="#7fc29b"/>` +
      `<rect x="${(50 + tpW).toFixed(1)}" y="32" width="${fpW.toFixed(1)}" height="28" rx="4" fill="#e0707c"/>` +
      `<rect x="50" y="72" width="12" height="12" rx="2" fill="#7fc29b"/>` +
      `<text x="68" y="82" font-size="11">Dương tính thật (Bệnh ∩ +): ${(postProb * 100).toFixed(1)}% [${out100kSickPos} người]</text>` +
      `<rect x="305" y="72" width="12" height="12" rx="2" fill="#e0707c"/>` +
      `<text x="323" y="82" font-size="11">Dương tính giả (Khỏe ∩ +): ${((1 - postProb) * 100).toFixed(1)}% [${out100kFalsePos} người]</text>`;
  }
}
window.updateBayesSim = updateBayesSim;

function updateW5DeMereSim() {
  const pEl = $('w5-dm-p');
  const nEl = $('w5-dm-n');
  const svg = $('w5-dm-svg');
  if (!pEl || !nEl || !svg) return;

  const p = parseFloat(pEl.value);
  const n = parseInt(nEl.value, 10);
  if ($('w5-dm-p-val')) $('w5-dm-p-val').textContent = p.toFixed(4);
  if ($('w5-dm-n-val')) $('w5-dm-n-val').textContent = String(n);

  const exact = 1 - Math.pow(1 - p, n);
  const naive = n * p;
  const zeroProb = Math.pow(1 - p, n);

  if ($('w5-dm-exact-val')) $('w5-dm-exact-val').textContent = (exact * 100).toFixed(2) + '%';
  if ($('w5-dm-naive-val')) $('w5-dm-naive-val').textContent = (naive * 100).toFixed(2) + '%';
  if ($('w5-dm-zero-val')) $('w5-dm-zero-val').textContent = (zeroProb * 100).toFixed(2) + '%';

  const padL = 48, padR = 20, padT = 26, padB = 34;
  const W = 560, H = 215;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const nMax = Math.max(24, n);
  const yMax = Math.max(1.05, Math.min(1.6, nMax * p * 1.05));

  const toX = (k) => padL + ((k - 1) / (nMax - 1)) * plotW;
  const toY = (v) => padT + plotH - (Math.min(yMax, v) / yMax) * plotH;

  let html = '';
  [0, 0.25, 0.5, 0.75, 1.0].forEach((v) => {
    const y = toY(v);
    html += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${v === 0.5 || v === 1 ? '#646669' : '#3a3d42'}" stroke-dasharray="${v === 0.5 || v === 1 ? '4,3' : ''}"/>`;
    html += `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" font-size="10" text-anchor="end">${(v * 100).toFixed(0)}%</text>`;
  });

  let dExact = '', dNaive = '';
  for (let k = 1; k <= nMax; k++) {
    const ex = 1 - Math.pow(1 - p, k);
    const nv = k * p;
    const x = toX(k).toFixed(1);
    dExact += `${k === 1 ? 'M' : 'L'} ${x} ${toY(ex).toFixed(1)} `;
    if (nv <= yMax) {
      dNaive += `${k === 1 ? 'M' : 'L'} ${x} ${toY(nv).toFixed(1)} `;
    }
  }
  html += `<path d="${dNaive}" fill="none" stroke="#e0707c" stroke-width="2" stroke-dasharray="5,4"/>`;
  html += `<path d="${dExact}" fill="none" stroke="#e2b714" stroke-width="2.6"/>`;
  html += `<circle cx="${toX(n).toFixed(1)}" cy="${toY(exact).toFixed(1)}" r="5" fill="#e2b714" stroke="#ffffff" stroke-width="1.5"/>`;
  if (naive <= yMax) {
    html += `<circle cx="${toX(n).toFixed(1)}" cy="${toY(naive).toFixed(1)}" r="4.5" fill="#e0707c"/>`;
  }
  html += `<text x="${padL + 8}" y="16" font-size="10.5" fill="#e2b714">Đúng: 1 − (1−p)^n = ${(exact * 100).toFixed(2)}%</text>`;
  html += `<text x="${padL + 235}" y="16" font-size="10.5" fill="#e0707c">Cộng ngây thơ n·p = ${(naive * 100).toFixed(2)}%</text>`;
  html += `<text x="${W / 2}" y="${H - 8}" font-size="10.5" text-anchor="middle">Số lần thử n (đang chọn n = ${n})</text>`;
  svg.innerHTML = html;
}
window.updateW5DeMereSim = updateW5DeMereSim;

function setW5DeMerePreset(pVal, nVal) {
  if ($('w5-dm-p')) $('w5-dm-p').value = String(pVal);
  if ($('w5-dm-n')) $('w5-dm-n').value = String(nVal);
  updateW5DeMereSim();
}
window.setW5DeMerePreset = setW5DeMerePreset;

/* ==========================================================================
   WIDGET MÔ PHỎNG TUẦN 7: PHÂN PHỐI CHUẨN GAUSS & TRA Z-SCORE
   ========================================================================== */
function normalCdf(z) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp(-z * z / 2);
  let p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  if (z > 0) p = 1 - p;
  return p;
}

function updateNormSim() {
  const muEl = $('norm-mu');
  if (!muEl) return;
  const muRaw = parseFloat(muEl.value);
  const sigRaw = parseFloat($('norm-sigma').value);
  const xRaw = parseFloat($('norm-x').value);
  const mu = Number.isFinite(muRaw) ? muRaw : 100;
  const sigma = Number.isFinite(sigRaw) ? Math.max(0.1, sigRaw) : 15;
  const x = Number.isFinite(xRaw) ? xRaw : 115;

  const z = (x - mu) / sigma;
  const pVal = normalCdf(z);

  if ($('norm-z-val')) $('norm-z-val').textContent = 'Z = ' + (z >= 0 ? '+' : '') + z.toFixed(2);
  if ($('norm-p-val')) $('norm-p-val').textContent = 'P(X ≤ x) = ' + (pVal * 100).toFixed(2) + '%';
  if ($('norm-tail-val')) $('norm-tail-val').textContent = 'P(X > x) = ' + ((1 - pVal) * 100).toFixed(2) + '%';

  const svg = $('norm-svg');
  if (!svg) return;
  svg.innerHTML = '';

  const w = 500, h = 240, baseline = 200;
  svg.innerHTML += `<line x1="30" y1="${baseline}" x2="470" y2="${baseline}" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>`;

  let pathD = '', areaD = `M 30 ${baseline} `;
  const zMax = 3.5, zCut = Math.max(-zMax, Math.min(zMax, z));

  for (let px = 30; px <= 470; px += 2) {
    const currZ = -zMax + (px - 30) / (440) * (2 * zMax);
    const pdf = Math.exp(-currZ * currZ / 2);
    const py = baseline - pdf * 150;
    if (px === 30) pathD += `M ${px} ${py} `;
    else pathD += `L ${px} ${py} `;

    if (currZ <= zCut) {
      areaD += `L ${px} ${py} `;
    }
  }
  const cutPx = 30 + ((zCut + zMax) / (2 * zMax)) * 440;
  areaD += `L ${cutPx} ${baseline} Z`;

  svg.innerHTML += `<path d="${areaD}" fill="rgba(226,183,20,0.3)"/>`;
  svg.innerHTML += `<path d="${pathD}" fill="none" stroke="#e2b714" stroke-width="2.5"/>`;
  svg.innerHTML += `<line x1="${cutPx}" y1="${baseline}" x2="${cutPx}" y2="${30}" stroke="#7fc29b" stroke-width="2" stroke-dasharray="3,3"/>`;
  svg.innerHTML += `<circle cx="${cutPx}" cy="${baseline}" r="4" fill="#7fc29b"/>`;
  svg.innerHTML += `<text x="${cutPx}" y="${baseline + 18}" fill="#7fc29b" font-size="11" font-weight="bold" text-anchor="middle">x=${x}</text>`;
  svg.innerHTML += `<text x="250" y="${baseline + 18}" fill="rgba(255,255,255,0.7)" font-size="11" text-anchor="middle">μ=${mu}</text>`;
}
window.updateNormSim = updateNormSim;

function updateW7CltSim() {
  const nEl = $('w7-clt-n');
  const svg = $('w7-clt-svg');
  if (!nEl || !svg) return;

  const n = parseInt(nEl.value, 10);
  if ($('w7-clt-n-val')) $('w7-clt-n-val').textContent = String(n);

  // Mô phỏng phân phối gốc lệch phải Exp(lambda=1): mu = 1, sigma = 1
  const sdMean = 1 / Math.sqrt(n);
  const eps = 0.2;
  const zEps = eps / sdMean;
  const cltTail = 2 * (1 - normalCdf(zEps));
  const chebTail = Math.min(1, 1 / (n * eps * eps));

  if ($('w7-clt-sd-val')) $('w7-clt-sd-val').textContent = sdMean.toFixed(3);
  if ($('w7-clt-tail-val')) $('w7-clt-tail-val').textContent = (cltTail * 100).toFixed(2) + '%';
  if ($('w7-clt-cheb-val')) $('w7-clt-cheb-val').textContent = (chebTail * 100).toFixed(2) + '%';

  // Sinh 3000 giá trị X̄_n từ Exp(1) với LCG seed cố định (tổng n số mũ -> Gamma(n,1)/n)
  let seed = 421052;
  const rand = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return Math.max(1e-9, seed / 4294967296);
  };
  const reps = 2400;
  const means = new Float64Array(reps);
  for (let r = 0; r < reps; r++) {
    let s = 0;
    for (let i = 0; i < n; i++) s += -Math.log(rand());
    means[r] = s / n;
  }

  // Vẽ histogram mật độ của trung bình mẫu chuẩn hóa Z = (X̄_n - 1) / (1/sqrt(n)) trên [-3.5, 3.5]
  const bins = 28;
  const zMin = -3.5, zMax = 3.5, step = (zMax - zMin) / bins;
  const counts = new Array(bins).fill(0);
  for (let r = 0; r < reps; r++) {
    const z = (means[r] - 1) / sdMean;
    if (z >= zMin && z < zMax) {
      const idx = Math.floor((z - zMin) / step);
      counts[idx]++;
    }
  }
  const densities = counts.map((c) => c / (reps * step));
  const maxD = Math.max(0.45, ...densities) * 1.12;

  const padL = 44, padR = 16, padT = 26, padB = 34;
  const W = 560, H = 220;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const toX = (z) => padL + ((z - zMin) / (zMax - zMin)) * plotW;
  const toY = (d) => padT + plotH - (d / maxD) * plotH;

  let html = '';
  for (let z = -3; z <= 3; z++) {
    const x = toX(z).toFixed(1);
    html += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="#3a3d42" stroke-width="1"/>`;
    html += `<text x="${x}" y="${H - 12}" font-size="10.5" text-anchor="middle">${z}</text>`;
  }

  const barW = plotW / bins - 1;
  densities.forEach((d, i) => {
    const x = toX(zMin + i * step) + 0.5;
    const y = toY(d);
    const bh = padT + plotH - y;
    html += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" fill="rgba(143,168,217,0.45)" stroke="#8fa8d9" stroke-width="0.6"/>`;
  });

  // Đường cong chuẩn tắc N(0,1)
  let pathD = '';
  for (let px = padL; px <= W - padR; px += 3) {
    const z = zMin + ((px - padL) / plotW) * (zMax - zMin);
    const pdf = 0.3989422804 * Math.exp(-0.5 * z * z);
    pathD += `${px === padL ? 'M' : 'L'} ${px} ${toY(pdf).toFixed(1)} `;
  }
  html += `<path d="${pathD}" fill="none" stroke="#e2b714" stroke-width="2.4"/>`;
  html += `<line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#646669" stroke-width="1.2"/>`;
  html += `<text x="${padL + 6}" y="16" font-size="10.5" fill="#8fa8d9">Histogram Z_n của Exp(1), n = ${n}</text>`;
  html += `<text x="${padL + 230}" y="16" font-size="10.5" fill="#e2b714">Đường chuẩn N(0, 1) theo CLT</text>`;
  svg.innerHTML = html;
}
window.updateW7CltSim = updateW7CltSim;

/* ==========================================================================
   WIDGET TUẦN 8: SƠ ĐỒ CHỌN CÔNG CỤ NHANH ÔN GIỮA KỲ (TUẦN 01–07)
   ========================================================================== */
const W8_TOOL_MAP = {
  desc: {
    title: 'Tóm tắt dữ liệu 1 hoặc 2 biến (Tuần 02–03)',
    model: 'Bảng liên hợp (2 phân loại) / Histogram, Boxplot, IQR & Trung vị (1 biến số lệch) / Facet hoặc màu (điều kiện hóa)',
    trap: 'Dùng Mean/SD cho dữ liệu lệch mạnh có ngoại lai; nhầm cột/hàng điều kiện (bảng tỷ lệ theo hàng vs cột); dính nghịch lý Simpson khi gộp biến ẩn.'
  },
  ols: {
    title: 'Tương quan & Hồi quy tuyến tính OLS (Tuần 04)',
    model: '$\\hat{y} = b_0 + b_1 x$, với $b_1 = r\\,\\frac{s_y}{s_x}$ và $R^2 = r^2$',
    trap: 'Diễn giải $b_1$ thành quan hệ nhân quả; ngoại suy vượt miền $x$ quan sát; 1 điểm đòn bẩy (leverage) kéo lệch hẳn $r$ và đường hồi quy.'
  },
  bayes: {
    title: 'Đảo chiều điều kiện & Xét nghiệm (Tuần 05)',
    model: 'Xác suất toàn phần $P(B)=\\sum P(B\\mid A_i)P(A_i)$ và Định lý Bayes $P(A_j\\mid B)$',
    trap: 'Đánh tráo $P(A\\mid B)$ với $P(B\\mid A)$ (lỗi Sally Clark); quên tỷ lệ nền thấp tạo lượng lớn dương tính giả; nhầm Xung khắc với Độc lập.'
  },
  disc: {
    title: 'Đếm số thành công rời rạc (Tuần 06)',
    model: 'Có hoàn lại / độc lập: $\\text{Bin}(n,p)$ | Không hoàn lại từ lô nhỏ: $\\text{Hyper}(N,K,n)$ | Tốc độ theo thời gian/không gian: $\\text{Poisson}(\\lambda=rt)$',
    trap: 'Truyền nhầm `hypergeom(M=N, n=K, N=n)`; sai đầu mút CDF rời rạc ($P(X<k)=F(k-1)$, $P(X\\ge k)=\\text{sf}(k-1)$); quên nhân $\\lambda$ theo $t$.'
  },
  clt: {
    title: 'Kỳ vọng, Phương sai & Định lý CLT (Tuần 07)',
    model: '$E[S_n]=n\\mu, \\text{SD}(S_n)=\\sigma\\sqrt{n}$; $\\overline{X}_n \\approx \\mathcal{N}(\\mu, \\sigma^2/n)$; Hiệu chỉnh liên tục $\\pm 0.5$ cho $\\text{Bin}(n,p)$',
    trap: 'Trừ phương sai $\\text{Var}(X-Y)=\\text{Var}(X)+\\text{Var}(Y)$; $\\text{Var}(X+X)=4\\text{Var}(X)$; cộng thẳng $\\text{SD}$; truyền $\\sigma^2$ vào `norm(scale=...)` hoặc $\\lambda$ vào `expon(scale=...)`.'
  }
};

function setW8Tool(key) {
  const box = $('w8-tool-out');
  const item = W8_TOOL_MAP[key];
  if (!box || !item) return;
  box.innerHTML =
    `<div style="font-weight:700;color:var(--c1);margin-bottom:4px">${item.title}</div>` +
    `<p style="margin:4px 0"><strong>Công cụ / Công thức:</strong> ${item.model}</p>` +
    `<p style="margin:4px 0;color:var(--c4)"><strong>Bẫy phòng thi cần né:</strong> ${item.trap}</p>`;
  document.querySelectorAll('.w8-tool-btn').forEach((b) => {
    b.classList.toggle('btn-sol', b.dataset.tool === key);
  });
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([box]).catch(() => {});
}
window.setW8Tool = setW8Tool;

/* ==========================================================================
   WIDGET TUẦN 9: THÍ NGHIỆM KHOẢNG TIN CẬY (100 MẪU) & BIÊN SAI SỐ
   ========================================================================== */
function updateW9CiSim() {
  const lvlEl = $('w9-ci-lvl');
  const nEl = $('w9-ci-n');
  const svg = $('w9-ci-svg');
  if (!lvlEl || !nEl || !svg) return;

  const lvl = parseFloat(lvlEl.value);
  const n = parseInt(nEl.value, 10);
  const zCritMap = { '0.9': 1.6449, '0.95': 1.96, '0.99': 2.5758 };
  const zCrit = zCritMap[lvlEl.value] || 1.96;
  const mu = 87.6, sigma = 8.9;
  const se = sigma / Math.sqrt(n);
  const me = zCrit * se;

  if ($('w9-ci-lvl-val')) $('w9-ci-lvl-val').textContent = Math.round(lvl * 100) + '%';
  if ($('w9-ci-n-val')) $('w9-ci-n-val').textContent = String(n);
  if ($('w9-ci-z-val')) $('w9-ci-z-val').textContent = zCrit.toFixed(3);
  if ($('w9-ci-se-val')) $('w9-ci-se-val').textContent = se.toFixed(3);
  if ($('w9-ci-me-val')) $('w9-ci-me-val').textContent = '±' + me.toFixed(2);

  // Sinh 40 mẫu ổn định bằng Box-Muller từ LCG seed cố định theo n
  let seed = 9001 + n * 7;
  const rand = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return Math.max(1e-9, seed / 4294967296);
  };
  const numIntervals = 40;
  const rows = [];
  let hitCount = 0;
  for (let i = 0; i < numIntervals; i++) {
    const u1 = rand(), u2 = rand();
    const zStd = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const xbar = mu + se * zStd;
    const lo = xbar - me, hi = xbar + me;
    const hit = lo <= mu && mu <= hi;
    if (hit) hitCount++;
    rows.push({ lo, hi, xbar, hit });
  }
  if ($('w9-ci-hit-val')) $('w9-ci-hit-val').textContent = `${hitCount}/${numIntervals} (${((hitCount / numIntervals) * 100).toFixed(0)}%)`;

  const xMin = 81.5, xMax = 93.7;
  const padL = 40, padR = 20, padT = 28, padB = 30;
  const W = 560, H = 260;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const toX = (v) => padL + ((Math.max(xMin, Math.min(xMax, v)) - xMin) / (xMax - xMin)) * plotW;

  let html = '';
  for (let tick = 82; tick <= 93; tick += 2) {
    const x = toX(tick).toFixed(1);
    html += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="#3a3d42" stroke-width="1"/>`;
    html += `<text x="${x}" y="${H - 10}" font-size="10.5" text-anchor="middle">${tick}</text>`;
  }
  const muX = toX(mu).toFixed(1);
  html += `<line x1="${muX}" y1="${padT - 4}" x2="${muX}" y2="${padT + plotH}" stroke="#e2b714" stroke-width="2" stroke-dasharray="4,3"/>`;

  const stepY = plotH / numIntervals;
  rows.forEach((r, idx) => {
    const y = (padT + (idx + 0.5) * stepY).toFixed(1);
    const col = r.hit ? '#7fc29b' : '#e0707c';
    html += `<line x1="${toX(r.lo).toFixed(1)}" y1="${y}" x2="${toX(r.hi).toFixed(1)}" y2="${y}" stroke="${col}" stroke-width="${r.hit ? 2 : 2.8}"/>`;
    html += `<circle cx="${toX(r.xbar).toFixed(1)}" cy="${y}" r="2.2" fill="${col}"/>`;
  });

  html += `<text x="${muX}" y="16" font-size="10.5" font-weight="700" fill="#e2b714" text-anchor="middle">Tham số cố định μ = 87.6</text>`;
  html += `<text x="${W - padR}" y="16" font-size="10.5" fill="#e0707c" text-anchor="end">Đỏ = trượt μ (${numIntervals - hitCount})</text>`;
  svg.innerHTML = html;
}
window.updateW9CiSim = updateW9CiSim;

/* ==========================================================================
   WIDGET TUẦN 10: BOOTSTRAP (TÂM p̂) VS PHÂN PHỐI DƯỚI H0 (TÂM p0 = 0.5)
   ========================================================================== */
function updateW10TestSim() {
  const kEl = $('w10-kobs');
  const svg = $('w10-svg');
  if (!kEl || !svg) return;

  const kObs = parseInt(kEl.value, 10);
  const n = 100, p0 = 0.5;
  const pHat = kObs / n;
  const seNull = Math.sqrt((p0 * (1 - p0)) / n);
  const seBoot = Math.sqrt((pHat * (1 - pHat)) / n);

  // p-value nhị thức chính xác một phía P_{H0}(K >= kObs) và hai phía
  let pRight = 0;
  for (let k = kObs; k <= n; k++) pRight += w6BinPmf(n, p0, k);
  const pTwo = Math.min(1, 2 * Math.min(pRight, 1 - pRight + w6BinPmf(n, p0, kObs)));
  const ciLo = Math.max(0, pHat - 1.96 * seBoot);
  const ciHi = Math.min(1, pHat + 1.96 * seBoot);

  if ($('w10-kobs-val')) $('w10-kobs-val').textContent = `${kObs}/100 (p̂ = ${pHat.toFixed(2)})`;
  if ($('w10-pval-val')) $('w10-pval-val').textContent = pRight < 0.0001 ? pRight.toExponential(2) : pRight.toFixed(4);
  if ($('w10-ptwo-val')) $('w10-ptwo-val').textContent = pTwo < 0.0001 ? pTwo.toExponential(2) : pTwo.toFixed(4);
  if ($('w10-se-null-val')) $('w10-se-null-val').textContent = seNull.toFixed(4);
  if ($('w10-ci-val')) $('w10-ci-val').textContent = `[${ciLo.toFixed(3)}, ${ciHi.toFixed(3)}]`;

  const padL = 42, padR = 16, padT = 28, padB = 34;
  const W = 560, H = 225;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const xMin = 0.30, xMax = 0.85;
  const toX = (p) => padL + ((p - xMin) / (xMax - xMin)) * plotW;

  let maxD = 0;
  const ptsNull = [], ptsBoot = [];
  for (let p = xMin; p <= xMax + 0.0001; p += 0.005) {
    const d0 = (1 / (seNull * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((p - p0) / seNull, 2));
    const db = (1 / (seBoot * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((p - pHat) / seBoot, 2));
    if (d0 > maxD) maxD = d0;
    if (db > maxD) maxD = db;
    ptsNull.push({ p, d: d0 });
    ptsBoot.push({ p, d: db });
  }
  const toY = (d) => padT + plotH - (d / (maxD * 1.15)) * plotH;

  let html = '';
  [0.35, 0.45, 0.50, 0.55, 0.62, 0.70, 0.80].forEach((t) => {
    const x = toX(t).toFixed(1);
    html += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="#3a3d42" stroke-width="1"/>`;
    html += `<text x="${x}" y="${H - 12}" font-size="10" text-anchor="middle">${t.toFixed(2)}</text>`;
  });

  // Tô đuôi p-value bên phải pHat dưới đường H0
  let tailD = '';
  let started = false;
  ptsNull.forEach((pt) => {
    if (pt.p >= pHat) {
      if (!started) {
        tailD += `M ${toX(pt.p).toFixed(1)} ${padT + plotH} `;
        started = true;
      }
      tailD += `L ${toX(pt.p).toFixed(1)} ${toY(pt.d).toFixed(1)} `;
    }
  });
  if (started) tailD += `L ${toX(xMax).toFixed(1)} ${padT + plotH} Z`;
  if (tailD) html += `<path d="${tailD}" fill="rgba(224,112,124,0.38)"/>`;

  let path0 = '', pathB = '';
  ptsNull.forEach((pt, idx) => { path0 += `${idx === 0 ? 'M' : 'L'} ${toX(pt.p).toFixed(1)} ${toY(pt.d).toFixed(1)} `; });
  ptsBoot.forEach((pt, idx) => { pathB += `${idx === 0 ? 'M' : 'L'} ${toX(pt.p).toFixed(1)} ${toY(pt.d).toFixed(1)} `; });
  html += `<path d="${path0}" fill="none" stroke="#8fa8d9" stroke-width="2.4"/>`;
  html += `<path d="${pathB}" fill="none" stroke="#e2b714" stroke-width="2.2" stroke-dasharray="5,3"/>`;

  const obsX = toX(pHat).toFixed(1);
  html += `<line x1="${obsX}" y1="${padT}" x2="${obsX}" y2="${padT + plotH}" stroke="#e0707c" stroke-width="1.8"/>`;
  html += `<line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#646669" stroke-width="1.2"/>`;
  html += `<text x="${padL + 6}" y="16" font-size="10.5" fill="#8fa8d9">Dưới H₀ (p₀=0.50) — tô đỏ là p-value</text>`;
  html += `<text x="${padL + 280}" y="16" font-size="10.5" fill="#e2b714">Bootstrap (tâm p̂=${pHat.toFixed(2)})</text>`;
  svg.innerHTML = html;
}
window.updateW10TestSim = updateW10TestSim;

/* ==========================================================================
   WIDGET TUẦN 11: SAI LẦM LOẠI I (α), LOẠI II (β) & LỰC KIỂM ĐỊNH (1-β)
   ========================================================================== */
function updateW11PowerSim() {
  const nEl = $('w11-pow-n');
  const dEl = $('w11-pow-d');
  const aEl = $('w11-pow-a');
  const svg = $('w11-pow-svg');
  if (!nEl || !dEl || !aEl || !svg) return;

  const n = parseInt(nEl.value, 10);
  const delta = parseFloat(dEl.value);
  const alpha = parseFloat(aEl.value);
  const mu0 = 75, sigma = 8;
  const se = sigma / Math.sqrt(n);
  const zCrit = alpha <= 0.01 ? -2.3263 : -1.6449;
  const cutoff = mu0 + zCrit * se;
  const muA = mu0 - delta;
  const power = normalCdf((cutoff - muA) / se);
  const beta = Math.max(0, 1 - power);
  const multi20 = 1 - Math.pow(1 - alpha, 20);

  if ($('w11-pow-n-val')) $('w11-pow-n-val').textContent = String(n);
  if ($('w11-pow-d-val')) $('w11-pow-d-val').textContent = delta.toFixed(1);
  if ($('w11-pow-cut-val')) $('w11-pow-cut-val').textContent = cutoff.toFixed(2) + ' ph';
  if ($('w11-pow-pow-val')) $('w11-pow-pow-val').textContent = (power * 100).toFixed(1) + '%';
  if ($('w11-pow-beta-val')) $('w11-pow-beta-val').textContent = (beta * 100).toFixed(1) + '%';
  if ($('w11-pow-m20-val')) $('w11-pow-m20-val').textContent = (multi20 * 100).toFixed(1) + '%';

  const padL = 40, padR = 16, padT = 26, padB = 34;
  const W = 560, H = 220;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const xMin = 63, xMax = 81;
  const toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;

  const peak = 1 / (se * Math.sqrt(2 * Math.PI));
  const toY = (d) => padT + plotH - (d / (peak * 1.15)) * plotH;

  let path0 = '', pathA = '', areaPow = '', areaAlpha = '';
  let stPow = false, stAl = false;
  for (let x = xMin; x <= xMax + 0.01; x += 0.12) {
    const d0 = (1 / (se * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu0) / se, 2));
    const dA = (1 / (se * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - muA) / se, 2));
    const px = toX(x).toFixed(1);
    path0 += `${x === xMin ? 'M' : 'L'} ${px} ${toY(d0).toFixed(1)} `;
    pathA += `${x === xMin ? 'M' : 'L'} ${px} ${toY(dA).toFixed(1)} `;
    if (x <= cutoff) {
      if (!stPow) { areaPow += `M ${px} ${padT + plotH} `; stPow = true; }
      areaPow += `L ${px} ${toY(dA).toFixed(1)} `;
      if (!stAl) { areaAlpha += `M ${px} ${padT + plotH} `; stAl = true; }
      areaAlpha += `L ${px} ${toY(d0).toFixed(1)} `;
    }
  }
  const cutPx = toX(cutoff).toFixed(1);
  if (stPow) areaPow += `L ${cutPx} ${padT + plotH} Z`;
  if (stAl) areaAlpha += `L ${cutPx} ${padT + plotH} Z`;

  let html = '';
  [65, 68, 71, 75, 79].forEach((t) => {
    const tx = toX(t).toFixed(1);
    html += `<line x1="${tx}" y1="${padT}" x2="${tx}" y2="${padT + plotH}" stroke="#3a3d42" stroke-width="1"/>`;
    html += `<text x="${tx}" y="${H - 12}" font-size="10" text-anchor="middle">${t}</text>`;
  });
  if (areaPow) html += `<path d="${areaPow}" fill="rgba(127,194,155,0.34)"/>`;
  if (areaAlpha) html += `<path d="${areaAlpha}" fill="rgba(224,112,124,0.38)"/>`;
  html += `<path d="${path0}" fill="none" stroke="#8fa8d9" stroke-width="2.2"/>`;
  html += `<path d="${pathA}" fill="none" stroke="#e2b714" stroke-width="2.2" stroke-dasharray="5,3"/>`;
  html += `<line x1="${cutPx}" y1="${padT}" x2="${cutPx}" y2="${padT + plotH}" stroke="#e0707c" stroke-width="1.8"/>`;
  html += `<line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#646669" stroke-width="1.2"/>`;
  html += `<text x="${padL + 6}" y="16" font-size="10.5" fill="#8fa8d9">Dưới H₀ (μ=75) &amp; vùng α</text>`;
  html += `<text x="${padL + 225}" y="16" font-size="10.5" fill="#7fc29b">Lực 1−β = ${(power * 100).toFixed(1)}% tại μ_A = ${muA.toFixed(1)}</text>`;
  svg.innerHTML = html;
}
window.updateW11PowerSim = updateW11PowerSim;

/* ==========================================================================
   WIDGET TUẦN 12: CHUẨN HÓA THEO TẦNG & BẪY GỘP THÔ (SIMPSON / NHÂN QUẢ)
   ========================================================================== */
function updateW12CausalSim() {
  const pmEl = $('w12-mild-p');
  const svg = $('w12-cau-svg');
  if (!pmEl || !svg) return;

  const pMild = parseFloat(pmEl.value);
  const pSev = 1 - pMild;
  // Bài tập 1 W12: Nhẹ hiệu +0.05 (0.95 vs 0.90), Nặng hiệu +0.10 (0.60 vs 0.50); hiệu thô = -0.15
  const ate = pMild * 0.05 + pSev * 0.10;
  const crude = -0.15;

  if ($('w12-mild-val')) $('w12-mild-val').textContent = Math.round(pMild * 100) + '%';
  if ($('w12-sev-val')) $('w12-sev-val').textContent = Math.round(pSev * 100) + '%';
  if ($('w12-ate-val')) $('w12-ate-val').textContent = '+' + (ate * 100).toFixed(1) + ' đpt';
  if ($('w12-crude-val')) $('w12-crude-val').textContent = (crude * 100).toFixed(1) + ' đpt';

  const midX = 280, scale = 12; // 1% = 12px
  const items = [
    { label: 'So thô (bị nhiễu độ nặng)', val: -15.0, col: '#e0707c', y: 42 },
    { label: 'Trong tầng Nhẹ (+5 đpt)', val: 5.0, col: '#8fa8d9', y: 88 },
    { label: 'Trong tầng Nặng (+10 đpt)', val: 10.0, col: '#8fa8d9', y: 124 },
    { label: `ATE chuẩn hóa (${Math.round(pMild * 100)}% Nhẹ)`, val: ate * 100, col: '#7fc29b', y: 168 }
  ];

  let html = `<line x1="${midX}" y1="20" x2="${midX}" y2="205" stroke="#646669" stroke-width="1.5"/>`;
  html += `<text x="${midX}" y="14" font-size="10.5" text-anchor="middle">0 đpt (Hiệu mới − cũ)</text>`;
  items.forEach((it) => {
    const w = Math.abs(it.val) * scale;
    const x = it.val >= 0 ? midX : midX - w;
    html += `<rect x="${x.toFixed(1)}" y="${it.y}" width="${w.toFixed(1)}" height="22" rx="4" fill="${it.col}"/>`;
    const tx = it.val >= 0 ? midX - 8 : midX + 8;
    const anchor = it.val >= 0 ? 'end' : 'start';
    html += `<text x="${tx}" y="${it.y + 15}" font-size="11" text-anchor="${anchor}">${it.label}</text>`;
    const vx = it.val >= 0 ? midX + w + 6 : midX - w - 6;
    const vanchor = it.val >= 0 ? 'start' : 'end';
    html += `<text x="${vx.toFixed(1)}" y="${it.y + 15}" font-size="11" font-weight="700" text-anchor="${vanchor}">${it.val > 0 ? '+' : ''}${it.val.toFixed(1)}%</text>`;
  });
  svg.innerHTML = html;
}
window.updateW12CausalSim = updateW12CausalSim;

/* ==========================================================================
   WIDGET TUẦN 13: KHÁC BIỆT TRONG KHÁC BIỆT (DiD) & XU HƯỚNG SONG SONG
   ========================================================================== */
function updateW13DidSim() {
  const slEl = $('w13-slope');
  const svg = $('w13-did-svg');
  if (!slEl || !svg) return;

  const trSlope = parseFloat(slEl.value); // chuẩn song song = -2.0
  const ctrlSlope = -2.0;
  const trueEffect = -4.0;
  if ($('w13-slope-val')) $('w13-slope-val').textContent = trSlope.toFixed(1);

  const ctrlPre = [], ctrlPost = [], trPre = [], trPost = [];
  for (let t = 0; t < 12; t++) {
    const vc = 80 + ctrlSlope * t;
    const vt = 100 + trSlope * t + (t >= 6 ? trueEffect : 0);
    if (t < 6) { ctrlPre.push({ t, v: vc }); trPre.push({ t, v: vt }); }
    else { ctrlPost.push({ t, v: vc }); trPost.push({ t, v: vt }); }
  }
  const avg = (a) => a.reduce((s, p) => s + p.v, 0) / a.length;
  const trDiff = avg(trPost) - avg(trPre);
  const ctrlDiff = avg(ctrlPost) - avg(ctrlPre);
  const did = trDiff - ctrlDiff;

  if ($('w13-prepost-val')) $('w13-prepost-val').textContent = trDiff.toFixed(2);
  if ($('w13-ctrldiff-val')) $('w13-ctrldiff-val').textContent = ctrlDiff.toFixed(2);
  if ($('w13-did-val')) $('w13-did-val').textContent = did.toFixed(2);
  if ($('w13-true-val')) $('w13-true-val').textContent = '-4.00';

  const padL = 44, padR = 20, padT = 28, padB = 34;
  const W = 560, H = 220;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const yMin = 50, yMax = 105;
  const toX = (t) => padL + (t / 11) * plotW;
  const toY = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  let html = '';
  [60, 75, 90, 100].forEach((yv) => {
    const y = toY(yv).toFixed(1);
    html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#3a3d42" stroke-width="1"/>`;
    html += `<text x="${padL - 6}" y="${(parseFloat(y) + 4).toFixed(1)}" font-size="10" text-anchor="end">${yv}</text>`;
  });
  const cutX = toX(5.5).toFixed(1);
  html += `<line x1="${cutX}" y1="${padT}" x2="${cutX}" y2="${padT + plotH}" stroke="#e2b714" stroke-width="1.6" stroke-dasharray="4,3"/>`;

  const allC = [...ctrlPre, ...ctrlPost];
  const allT = [...trPre, ...trPost];
  const mkPath = (arr) => arr.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.t).toFixed(1)} ${toY(p.v).toFixed(1)}`).join(' ');
  const cf = Array.from({ length: 7 }, (_, i) => ({ t: 5 + i, v: 100 + ctrlSlope * (5 + i) + (5 + i === 5 ? 0 : 0) }));
  // đường phản thực nếu nhóm can thiệp đi song song theo dốc đối chứng sau t=5
  const trAt5 = trPre[5].v;
  const cfPath = Array.from({ length: 7 }, (_, i) => {
    const t = 5 + i;
    return `${i === 0 ? 'M' : 'L'} ${toX(t).toFixed(1)} ${toY(trAt5 + ctrlSlope * i).toFixed(1)}`;
  }).join(' ');

  html += `<path d="${cfPath}" fill="none" stroke="#646669" stroke-width="1.8" stroke-dasharray="3,3"/>`;
  html += `<path d="${mkPath(allC)}" fill="none" stroke="#8fa8d9" stroke-width="2.4"/>`;
  html += `<path d="${mkPath(allT)}" fill="none" stroke="#e2b714" stroke-width="2.5"/>`;
  allC.forEach((p) => { html += `<circle cx="${toX(p.t).toFixed(1)}" cy="${toY(p.v).toFixed(1)}" r="3" fill="#8fa8d9"/>`; });
  allT.forEach((p) => { html += `<circle cx="${toX(p.t).toFixed(1)}" cy="${toY(p.v).toFixed(1)}" r="3.2" fill="#e2b714"/>`; });
  html += `<text x="${padL + 6}" y="16" font-size="10.5" fill="#e2b714">Can thiệp (dốc nền ${trSlope.toFixed(1)}, tác động thật −4)</text>`;
  html += `<text x="${padL + 310}" y="16" font-size="10.5" fill="#8fa8d9">Đối chứng (dốc −2.0)</text>`;
  html += `<text x="${cutX}" y="${H - 10}" font-size="10.5" text-anchor="middle">Chính sách từ kỳ 6 | DiD = ${did.toFixed(2)}</text>`;
  svg.innerHTML = html;
}
window.updateW13DidSim = updateW13DidSim;

/* ==========================================================================
   WIDGET TUẦN 14: ĐA CỘNG TUYẾN (VIF) & R² HIỆU CHỈNH KHI THÊM BIẾN
   ========================================================================== */
function updateW14VifSim() {
  const r2El = $('w14-rj2');
  const drEl = $('w14-drss');
  if (!r2El || !drEl) return;

  const rj2 = parseFloat(r2El.value);
  const vif = 1 / (1 - rj2);
  const seFactor = Math.sqrt(vif);

  // Mô hình gốc n=21, p=2 có TSS=1000, RSS=100 -> R2=0.900, R2_adj=1 - (100/18)/(1000/20)=0.8889
  const n = 21, tss = 1000, rssOld = 100;
  const drss = parseFloat(drEl.value);
  const rssNew = rssOld - drss;
  const r2New = 1 - rssNew / tss;
  const r2AdjOld = 1 - (rssOld / (n - 2 - 1)) / (tss / (n - 1));
  const r2AdjNew = 1 - (rssNew / (n - 3 - 1)) / (tss / (n - 1));

  if ($('w14-rj2-val')) $('w14-rj2-val').textContent = rj2.toFixed(2);
  if ($('w14-vif-val')) $('w14-vif-val').textContent = vif.toFixed(2);
  if ($('w14-sef-val')) $('w14-sef-val').textContent = '×' + seFactor.toFixed(2);
  if ($('w14-drss-val')) $('w14-drss-val').textContent = drss.toFixed(1);
  if ($('w14-r2-val')) $('w14-r2-val').textContent = `0.900 → ${r2New.toFixed(4)}`;
  if ($('w14-r2adj-val')) {
    const keep = r2AdjNew > r2AdjOld;
    $('w14-r2adj-val').textContent = `${r2AdjOld.toFixed(4)} → ${r2AdjNew.toFixed(4)} (${keep ? 'tăng: nên giữ' : 'giảm: bỏ biến!'})`;
    $('w14-r2adj-val').style.color = keep ? 'var(--c2)' : 'var(--c4)';
  }
}
window.updateW14VifSim = updateW14VifSim;

/* ==========================================================================
   WIDGET TUẦN 15: NGƯỠNG PHÂN LOẠI LOGISTIC, MA TRẬN NHẦM LẪN & CHI PHÍ
   ========================================================================== */
const W15_VALID = (() => {
  let seed = 15007;
  const rand = () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; };
  const rows = [];
  for (let i = 0; i < 100; i++) {
    const x = 30 + (i / 99) * 60; // điểm đo 30..90
    const eta = -14.68 + 0.244 * x;
    const p = 1 / (1 + Math.exp(-eta));
    const y = rand() < p ? 1 : 0;
    rows.push({ p, y });
  }
  return rows;
})();

function updateW15ThreshSim() {
  const thEl = $('w15-th');
  const cfnEl = $('w15-cfn');
  const svg = $('w15-cm-svg');
  if (!thEl || !cfnEl || !svg) return;

  const th = parseFloat(thEl.value);
  const cfn = parseFloat(cfnEl.value);
  let tp = 0, fn = 0, fp = 0, tn = 0;
  W15_VALID.forEach((r) => {
    const pred = r.p >= th ? 1 : 0;
    if (r.y === 1 && pred === 1) tp++;
    else if (r.y === 1 && pred === 0) fn++;
    else if (r.y === 0 && pred === 1) fp++;
    else tn++;
  });
  const acc = (tp + tn) / W15_VALID.length;
  const prec = tp + fp > 0 ? tp / (tp + fp) : 0;
  const rec = tp + fn > 0 ? tp / (tp + fn) : 0;
  const f1 = prec + rec > 0 ? (2 * prec * rec) / (prec + rec) : 0;
  const cost = cfn * fn + 1 * fp;

  if ($('w15-th-val')) $('w15-th-val').textContent = th.toFixed(2);
  if ($('w15-cfn-val')) $('w15-cfn-val').textContent = cfn.toFixed(1);
  if ($('w15-prec-val')) $('w15-prec-val').textContent = (prec * 100).toFixed(1) + '%';
  if ($('w15-rec-val')) $('w15-rec-val').textContent = (rec * 100).toFixed(1) + '%';
  if ($('w15-f1-val')) $('w15-f1-val').textContent = `${f1.toFixed(3)} (Acc ${(acc * 100).toFixed(0)}%)`;
  if ($('w15-cost-val')) $('w15-cost-val').textContent = `${cost.toFixed(1)} (FN=${fn}, FP=${fp})`;

  svg.innerHTML =
    `<rect x="145" y="42" width="180" height="58" rx="6" fill="rgba(127,194,155,0.22)" stroke="#7fc29b"/>` +
    `<rect x="335" y="42" width="180" height="58" rx="6" fill="rgba(224,112,124,0.22)" stroke="#e0707c"/>` +
    `<rect x="145" y="110" width="180" height="58" rx="6" fill="rgba(232,151,90,0.22)" stroke="#e8975a"/>` +
    `<rect x="335" y="110" width="180" height="58" rx="6" fill="rgba(143,168,217,0.22)" stroke="#8fa8d9"/>` +
    `<text x="235" y="28" font-size="11.5" font-weight="700" text-anchor="middle">Dự đoán 0 (Âm)</text>` +
    `<text x="425" y="28" font-size="11.5" font-weight="700" text-anchor="middle">Dự đoán 1 (Dương)</text>` +
    `<text x="132" y="75" font-size="11.5" font-weight="700" text-anchor="end">Thực tế 0</text>` +
    `<text x="132" y="143" font-size="11.5" font-weight="700" text-anchor="end">Thực tế 1</text>` +
    `<text x="235" y="68" font-size="12" font-weight="700" text-anchor="middle">TN = ${tn}</text>` +
    `<text x="235" y="86" font-size="10.5" text-anchor="middle">Âm thật</text>` +
    `<text x="425" y="68" font-size="12" font-weight="700" text-anchor="middle">FP = ${fp}</text>` +
    `<text x="425" y="86" font-size="10.5" text-anchor="middle">Báo động giả</text>` +
    `<text x="235" y="136" font-size="12" font-weight="700" text-anchor="middle">FN = ${fn}</text>` +
    `<text x="235" y="154" font-size="10.5" text-anchor="middle">Bỏ sót (lớp 1)</text>` +
    `<text x="425" y="136" font-size="12" font-weight="700" text-anchor="middle">TP = ${tp}</text>` +
    `<text x="425" y="154" font-size="10.5" text-anchor="middle">Dương thật</text>`;
}
window.updateW15ThreshSim = updateW15ThreshSim;

/* ==========================================================================
   DANH SÁCH BÀI HỌC XSTK & ĐIỀU HƯỚNG
   ========================================================================== */
const XSTK_LESSONS = [
  { id: '1', title: 'Tuần 1: Câu hỏi & Dữ liệu' },
  { id: '2', title: 'Tuần 2: Tóm tắt dữ liệu 1 biến' },
  { id: '3', title: 'Tuần 3: Tóm tắt 2 biến & Đồ họa' },
  { id: '4', title: 'Tuần 4: Tương quan & Hồi quy OLS' },
  { id: '5', title: 'Tuần 5: Nền tảng Xác suất & Bayes' },
  { id: '6', title: 'Tuần 6: Biến ngẫu nhiên & Phân phối' },
  { id: '7', title: 'Tuần 7: Kỳ vọng, Phương sai & CLT' },
  { id: '8', title: 'Tuần 8: Tổng ôn & Thi thử Giữa kỳ' },
  { id: '9', title: 'Tuần 9: Từ mẫu đến Tổng thể & CI' },
  { id: '10', title: 'Tuần 10: Bootstrap & Mở đầu Kiểm định' },
  { id: '11', title: 'Tuần 11: Kiểm định 2 mẫu, χ² & Lực' },
  { id: '12', title: 'Tuần 12: Quan hệ Nhân quả (1/2)' },
  { id: '13', title: 'Tuần 13: Thiết kế Thí nghiệm & Quan sát' },
  { id: '14', title: 'Tuần 14: Đánh giá & Cải thiện Dự đoán' },
  { id: '15', title: 'Tuần 15: Quá khớp & Hồi quy Logistic' }
];

let currentLessonId = '1';
window.currentLessonId = currentLessonId;

/* ==========================================================================
   TRÌNH CHIẾU VIDEO BÀI GIẢNG (CHIẾM 96% MÀN HÌNH - ĐÓNG BẰNG NÚT ✕ HOẶC ESC)
   ========================================================================== */
const XSTK_VIDEOS = {
  '1': 'video/xstk-tuan01.html',
  '2': 'video/xstk-tuan02.html',
  '3': 'video/xstk-tuan03.html',
  '4': 'video/xstk-tuan04.html',
  '5': 'video/xstk-tuan05.html',
  '6': 'video/xstk-tuan06.html',
  '7': 'video/xstk-tuan07.html',
  '9': 'video/xstk-tuan09.html'
};

function updateVideoButton(id) {
  const btn = $('tb-video');
  if (!btn) return;
  const hasVid = !!XSTK_VIDEOS[String(id || currentLessonId)];
  btn.hidden = !hasVid;
}

function openVideo(id) {
  const lid = String(id || currentLessonId);
  const targetUrl = XSTK_VIDEOS[lid];
  if (!targetUrl) {
    closeVideo();
    return;
  }
  if (window.closeQuiz && $('quiz-overlay') && $('quiz-overlay').open) {
    window.closeQuiz();
  }
  const overlay = $('video-modal-overlay');
  const frame = $('video-frame');
  const btn = $('tb-video');
  if (!overlay || !frame) return;

  if (!frame.src.endsWith(targetUrl)) {
    frame.src = targetUrl;
  }
  overlay.hidden = false;
  if (btn) {
    btn.classList.add('on');
    btn.setAttribute('aria-pressed', 'true');
  }
}

function closeVideo() {
  const overlay = $('video-modal-overlay');
  const frame = $('video-frame');
  const btn = $('tb-video');
  if (!overlay || overlay.hidden) return;

  overlay.hidden = true;
  if (frame) frame.src = 'about:blank';
  if (btn) {
    btn.classList.remove('on');
    btn.setAttribute('aria-pressed', 'false');
  }
}

function toggleVideo() {
  const overlay = $('video-modal-overlay');
  if (overlay && !overlay.hidden) {
    closeVideo();
  } else {
    openVideo(currentLessonId);
  }
}
window.openVideo = openVideo;
window.closeVideo = closeVideo;
window.toggleVideo = toggleVideo;


/* ==========================================================================
   RENDER THANH CHỌN BÀI (#ls) & NẠP TEMPLATE BÀI HỌC
   ========================================================================== */
function renderLS(curId) {
  const lsEl = $('ls');
  if (!lsEl) return;
  lsEl.innerHTML = '<button type="button" data-id="0" title="Quiz cuối kỳ (M)">0</button>' + XSTK_LESSONS.map(l =>
    `<button type="button" data-id="${l.id}" title="${l.title}" aria-label="${l.title}" class="${String(l.id) === String(curId) ? 'on' : ''}">${l.id}</button>`
  ).join('');
  if (window.updateTaskbar) window.updateTaskbar(curId);
}

/* LỌC BỎ HOÀN TOÀN CÔNG THỨC TOÁN CHO TIÊU ĐỀ MỤC LỤC TRÁNH LỖI FORMAT */
function cleanTitleForTOC(raw) {
  return raw
    .replace(/\$[^\$]*\$/g, '')
    .replace(/\\\(.*?\\\)/g, '')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[\\_{}^]/g, '')
    .replace(/^[0-9.]+\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildTOC() {
  const linksEl = $('toc-links');
  if (!linksEl) return;
  linksEl.innerHTML = '';
  const headers = document.querySelectorAll('#app-content h2');
  headers.forEach((h, idx) => {
    const card = h.closest('.card, section');
    let id = card ? card.id : '';
    if (!id) {
      id = 'sec-hdr-' + idx;
      h.id = id;
    }
    const a = document.createElement('a');
    a.href = '#' + id;
    a.textContent = cleanTitleForTOC(h.textContent);
    linksEl.appendChild(a);
  });
}

function loadLesson(lessonId) {
  currentLessonId = String(lessonId);
  window.currentLessonId = currentLessonId;
  const mainEl = $('app-content');
  const tpl = $('tpl-buoi-' + lessonId);
  if (tpl && mainEl) {
    mainEl.innerHTML = tpl.innerHTML;
    if (window.hydrateInlineMCQs) window.hydrateInlineMCQs(mainEl);
    if (lessonId === '1') {
      updateW1RepeatSim();
      updateW1AggSim();
    } else if (lessonId === '2') {
      updateW2OutlierSim();
      updateW2BinSim();
    } else if (lessonId === '3') {
      updateW3SimpsonSim();
    } else if (lessonId === '4') {
      updateOLSSim();
      updateW4LevSim();
    } else if (lessonId === '5') {
      updateBayesSim();
      updateW5DeMereSim();
    } else if (lessonId === '6') {
      updateW6BinSim();
      updateW6HyperSim();
    } else if (lessonId === '7') {
      updateNormSim();
      updateW7CltSim();
    } else if (lessonId === '8') {
      setW8Tool('desc');
    } else if (lessonId === '9') {
      updateW9CiSim();
    } else if (lessonId === '10') {
      updateW10TestSim();
    } else if (lessonId === '11') {
      updateW11PowerSim();
    } else if (lessonId === '12') {
      updateW12CausalSim();
    } else if (lessonId === '13') {
      updateW13DidSim();
    } else if (lessonId === '14') {
      updateW14VifSim();
    } else if (lessonId === '15') {
      updateW15ThreshSim();
    }
  }

  updateVideoButton(lessonId);
  // Nếu modal video đang mở, cập nhật video tuần tương ứng hoặc đóng nếu tuần chưa có video
  const videoOverlay = $('video-modal-overlay');
  if (videoOverlay && !videoOverlay.hidden) {
    const targetUrl = XSTK_VIDEOS[String(currentLessonId)];
    if (!targetUrl) {
      closeVideo();
    } else {
      const frame = $('video-frame');
      if (frame) frame.src = targetUrl;
    }
  }

  renderLS(lessonId);
  buildTOC();

  if (window.MathJax && MathJax.typesetPromise && mainEl) {
    MathJax.typesetPromise([mainEl]).catch(() => {});
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.loadLesson = loadLesson;

/* ==========================================================================
   KHỞI CHẠY MENU GIAO DIỆN & THANH TASKBAR
   ========================================================================== */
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
        if (window.XstkFinalQuiz) window.XstkFinalQuiz.openList();
        else $('tb-final').click();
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
    if ($('final-quiz').open) return;
    if (e.key === 'Escape') {
      const videoOverlay = $('video-modal-overlay');
      if (videoOverlay && !videoOverlay.hidden) {
        closeVideo();
        return;
      }
      if (!nav.hidden) {
        setOpen(false);
        btn.focus();
      }
    }
  });

  const tbQuizBtn = $('tb-quiz');
  if (tbQuizBtn) {
    tbQuizBtn.onclick = toggleQuiz;
  }
  const videoCloseBtn = $('video-modal-close');
  if (videoCloseBtn) {
    videoCloseBtn.onclick = closeVideo;
  }
  const tbVideoBtn = $('tb-video');
  if (tbVideoBtn) {
    tbVideoBtn.onclick = toggleVideo;
  }

  // Phím tắt 'v' / 'V' (Video) và 'q' / 'Q' (Quizz)
  document.addEventListener('keydown', e => {
    if ($('final-quiz').open) return;
    const t = e.target, typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
    if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (e.key === 'v' || e.key === 'V') {
        e.preventDefault();
        toggleVideo();
        return;
      }
      if (e.key === 'q' || e.key === 'Q') {
        e.preventDefault();
        toggleQuiz();
        return;
      }
    }
  });

  addEventListener('scroll', () => {
    let cur = null;
    document.querySelectorAll('#toc-links a').forEach(a => {
      const t = document.getElementById(a.getAttribute('href').slice(1));
      if (t && t.getBoundingClientRect().top <= 120) cur = a;
      a.classList.remove('on');
    });
    if (cur) cur.classList.add('on');
  }, { passive: true });

  const picker = $('lesson-picker');
  if (picker) {
    picker.innerHTML = `<div class="lp-grid">${XSTK_LESSONS.map((l, i) => {
      const name = l.title.replace(/^Tuần\s+\d+:\s*/, '');
      return `<button type="button" class="lp-btn" data-id="${l.id}" style="--i:${i}"><span class="lp-num">${l.id}</span><span class="lp-txt">${name}</span></button>`;
    }).join('')}</div>`;
    picker.querySelector('.lp-grid').insertAdjacentHTML('afterbegin',
      '<button type="button" id="pick-final" class="lp-btn" aria-haspopup="dialog" style="--i:0"><span class="lp-num">0</span>Quiz cuối kỳ (M)</button>');
    picker.onclick = e => {
      const b = e.target.closest('.lp-btn[data-id]');
      if (!b || picker.classList.contains('leaving')) return;
      const id = b.dataset.id;
      picker.classList.add('leaving');
      loadLesson(id);
      renderLS(id);
      setTimeout(() => picker.remove(), 220);
    };
  } else {
    loadLesson('1');
  }
})();

/* ==========================================================================
   THANH TASKBAR: NHÃN BÀI, CHUYỂN TUẦN
   ========================================================================== */
(function taskbar() {
  const $ = id => document.getElementById(id);
  let cur = '1';
  const idx = () => XSTK_LESSONS.findIndex(l => String(l.id) === String(cur));
  window.updateTaskbar = id => {
    cur = String(id);
    const i = idx(), l = XSTK_LESSONS[i];
    if (!l) return;
    if ($('tb-badge')) $('tb-badge').textContent = 'Tuần ' + l.id;
    if ($('tb-title')) $('tb-title').textContent = l.title.replace(/^Tuần\s*\d+\s*:\s*/, '');
    if ($('tb-prev')) $('tb-prev').disabled = i <= 0;
    if ($('tb-next')) $('tb-next').disabled = i >= XSTK_LESSONS.length - 1;
  };
  const go = d => {
    const l = XSTK_LESSONS[idx() + d];
    if (!l) return;
    loadLesson(l.id);
    renderLS(l.id);
    window.scrollTo(0, 0);
  };
  if ($('tb-prev')) $('tb-prev').onclick = () => go(-1);
  if ($('tb-next')) $('tb-next').onclick = () => go(1);
})();
