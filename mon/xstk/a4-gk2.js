/* ==========================================================================
   Tờ A4 GK2 (MAT1052) — CHỈ 2 MÀU MỰC XANH/ĐỎ TRÊN GIẤY TRẮNG TRƠN
   BẢN ĐẦY ĐỦ: Toàn bộ công thức GK2 (T1–T12 bỏ 12.1, T14 bỏ 14.1)
               + Mọi dạng trong 5 đề mẫu 901–905 + Bảng tra + Python Ch.3–4
   ========================================================================== */
(() => {
  'use strict';

  const m = tex => {
    try {
      return window.temml ? window.temml.renderToString(tex, { displayMode: false, throwOnError: false }) : tex;
    } catch { return tex; }
  };

  /* ============== MẶT 1: THEO ĐÚNG TIẾN ĐỘ CHÉP (BẢNG TRA → TUẦN 9–11) ============== */
  function buildFrontHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">1. BẢNG TRA Z, t, Φ(z), e⁻λ</h3>
        <table class="a4-tbl">
          <tr><th>KTC 2p</th><th>80%</th><th>90%</th><th>95%</th><th>98%</th><th>99%</th><th>99,9%</th></tr>
          <tr><th>z<sub>α/2</sub></th><td>1,282</td><td>1,645</td><td class="rd">1,960</td><td>2,326</td><td>2,576</td><td>3,291</td></tr>
          <tr><th>1p α</th><td>20%:0,842</td><td>10%:1,282</td><td class="rd">5%:1,645</td><td>2,5%:1,96</td><td>1%:2,326</td><td>0,5%:2,576</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>df</th><th>5</th><th>8</th><th>10</th><th>12</th><th>15</th><th>20</th><th>24</th><th>30</th><th>60</th><th>∞</th></tr>
          <tr><th>t 2p 10% = 1p 5%</th><td>2,015</td><td>1,860</td><td>1,812</td><td>1,782</td><td>1,753</td><td>1,725</td><td>1,711</td><td>1,697</td><td>1,671</td><td>1,645</td></tr>
          <tr><th>t 2p 5%</th><td>2,571</td><td>2,306</td><td>2,228</td><td>2,179</td><td>2,131</td><td>2,086</td><td>2,064</td><td>2,042</td><td>2,000</td><td>1,960</td></tr>
          <tr><th>t 2p 1%</th><td>4,032</td><td>3,355</td><td>3,169</td><td>3,055</td><td>2,947</td><td>2,845</td><td>2,797</td><td>2,750</td><td>2,660</td><td>2,576</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>z</th><th>0</th><th>0,5</th><th>0,75</th><th>1,0</th><th>1,28</th><th>1,36</th><th>1,5</th><th>1,64</th><th>1,96</th><th>2,0</th><th>2,33</th><th>2,58</th><th>3,0</th></tr>
          <tr><th>Φ(z)</th><td>.500</td><td>.691</td><td>.773</td><td>.841</td><td>.900</td><td>.913</td><td>.933</td><td>.950</td><td>.975</td><td>.977</td><td>.990</td><td>.995</td><td>.999</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>λ</th><th>0,5</th><th>1</th><th>1,5</th><th>2</th><th>2,5</th><th>3</th><th>3,3</th><th>4</th><th>5</th></tr>
          <tr><th>e⁻λ</th><td>.607</td><td>.368</td><td>.223</td><td>.135</td><td>.082</td><td>.050</td><td>.037</td><td>.018</td><td>.007</td></tr>
        </table>
        <div class="a4-t">${m('\\Phi(-z)=1-\\Phi(z)')} · df = n − 1</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">2. KHOẢNG TIN CẬY (KTC) &amp; CỠ MẪU</h3>
        <div class="a4-f" style="font-size:13.5px;line-height:1.45">TB (k biết σ, df=n−1): ${m('\\bar{x} \\pm t_{df, \\alpha/2} \\cdot \\frac{s}{\\sqrt{n}}')}</div>
        <div class="a4-f" style="font-size:13.5px;line-height:1.45">TB (biết σ): ${m('\\bar{x} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}')}</div>
        <div class="a4-f" style="font-size:13.5px;line-height:1.45">Tỷ lệ p (dùng z): ${m('\\hat{p} \\pm z_{\\alpha/2} \\cdot \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}')}</div>
        <p class="a4-p" style="font-size:10px">Cách làm KTC: B1 tìm μ (dùng t, df=n−1; biết σ dùng z) hay p (dùng z) → B2 tính SE → B3 tra hệ số → ước lượng ± hệ số·SE → kết luận: "tin cậy 95% tham số tổng thể nằm trong [a, b]".</p>
        <div class="a4-f" style="font-size:13.5px;line-height:1.45">Cỡ mẫu n (sai số ≤ E): ${m('n \\ge \\left(\\frac{z_{\\alpha/2} \\cdot \\sigma}{E}\\right)^2')} ; ${m('n \\ge \\hat{p}(1-\\hat{p})\\left(\\frac{z_{\\alpha/2}}{E}\\right)^2')}</div>
        <p class="a4-p" style="font-size:10px">Cách làm tìm n: E = nửa độ rộng KTC · chưa có p̂ thay p̂ = 0,5 (p̂q̂ = 0,25) · luôn làm tròn LÊN.</p>
        <div class="a4-t" style="font-size:10px">KTC 95% ≠ xác suất 95% tham số nằm trong [a, b].</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">3. KIỂM ĐỊNH GIẢ THUYẾT</h3>
        <div class="a4-f" style="font-size:13.5px;line-height:1.45">TB (k biết σ, df=n−1): ${m('t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}')}</div>
        <div class="a4-f" style="font-size:13.5px;line-height:1.45">Tỷ lệ (dùng p₀): ${m('z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}}')}</div>
        <div class="a4-f" style="font-size:12.5px;line-height:1.4">Đuôi phải (H₁: &gt;): t/z &gt; t<sub>α</sub>, ${m('p = P(Z \\ge z)')} · Đuôi trái (H₁: &lt;): t/z &lt; −t<sub>α</sub>, ${m('p = P(Z \\le z)')} · 2p (≠): |t/z| &gt; t<sub>α/2</sub>, ${m('p = 2P(Z \\ge |z|)')}</div>
        <p class="a4-p" style="font-size:10px">Cách làm: B1 đặt H₀ (=) &amp; H₁ (tăng → &gt;, giảm → &lt;, khác → ≠) → B2 tính t/z (tỷ lệ thay p₀ ở mẫu) → B3 so mốc tới hạn hoặc p-value với α → B4 kết luận theo ngữ cảnh.</p>
        <div class="a4-t" style="font-size:10px">p-value ≤ α ⇒ Bác bỏ H₀.</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">4. SAI LẦM LOẠI I, II &amp; LỰC KIỂM ĐỊNH (POWER)</h3>
        <div class="a4-f" style="font-size:13px;line-height:1.4">Loại I (α): H₀ đúng mà bác bỏ · Loại II (β): H₀ sai mà giữ · ${m('\\text{Power} = 1 - \\beta')}</div>
        <div class="a4-f" style="font-size:13.5px;line-height:1.45">B1: ${m('c = \\mu_0 + z_\\alpha \\cdot \\frac{\\sigma}{\\sqrt{n}}')} → B2: ${m("z' = \\frac{c - \\mu_1}{\\sigma / \\sqrt{n}}")} → B3: ${m("\\text{Power} = 1 - \\Phi(z')")}</div>
        <p class="a4-p" style="font-size:10px">Cách làm: Loại I = báo có khi thực tế không có · Loại II = bỏ sót · Power: H₁ đuôi phải lấy 1−Φ(z'), H₁ đuôi trái lấy Φ(z').</p>
      </div>
    `;
  }

  /* ============== MẶT 2: CHƯA CHÉP (SẼ BỔ SUNG THEO TIẾN ĐỘ) ============== */
  function buildBackHtml() {
    return ``;
  }

  let ov = null;
  let mode = 'portrait';
  let flipped = false;
  let zoom = 1;
  let panX = 0, panY = 0;
  let baseScale = 1;

  function calcBaseScale() {
    const pw = mode === 'landscape' ? 1123 : 794;
    const ph = mode === 'landscape' ? 794 : 1123;
    const availW = Math.max(240, window.innerWidth - 28);
    const availH = Math.max(240, window.innerHeight - 90);
    return Math.min(availW / pw, availH / ph, 1.15);
  }

  function applyTransform() {
    if (!ov) return;
    baseScale = calcBaseScale();
    const xform = ov.querySelector('.a4-xform');
    const zoomLbl = ov.querySelector('#a4ZoomLbl');
    if (xform) {
      xform.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(${(baseScale * zoom).toFixed(4)})`;
    }
    if (zoomLbl) zoomLbl.textContent = Math.round(zoom * 100) + '%';
  }

  function setMode(next) {
    mode = next === 'landscape' ? 'landscape' : 'portrait';
    panX = 0; panY = 0; zoom = 1;
    const sheet = ov.querySelector('.a4-sheet');
    if (sheet) sheet.classList.toggle('is-land', mode === 'landscape');
    ov.querySelectorAll('[data-a4-mode]').forEach(b => b.classList.toggle('on', b.dataset.a4Mode === mode));
    applyTransform();
  }

  function setFlipped(next) {
    flipped = !!next;
    const fl = ov.querySelector('.a4-flipper');
    const fb = ov.querySelector('#a4Flip');
    if (fl) fl.classList.toggle('flipped', flipped);
    if (fb) fb.textContent = flipped ? 'Mặt 2/2 ↺' : 'Mặt 1/2 ↻';
  }

  function setZoom(next) {
    zoom = Math.max(0.65, Math.min(4, next));
    if (zoom <= 1.02) { panX = 0; panY = 0; }
    applyTransform();
  }

  function buildOverlay() {
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'a4Ov';
    ov.hidden = true;
    ov.setAttribute('aria-label', 'Tờ A4 GK2');
    ov.innerHTML = `
      <button type="button" class="a4-close" id="a4Close" aria-label="Đóng">×</button>
      <div class="a4-stage" id="a4Stage">
        <div class="a4-xform">
          <div class="a4-sheet" id="a4Sheet">
            <div class="a4-flipper" id="a4Flipper">
              <div class="a4-face front">
                <div class="a4-cols">${buildFrontHtml()}</div>
              </div>
              <div class="a4-face back">
                <div class="a4-cols">${buildBackHtml()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="a4-bar" role="toolbar">
        <button type="button" class="a4-btn on" data-a4-mode="portrait">Dọc</button>
        <button type="button" class="a4-btn" data-a4-mode="landscape">Ngang</button>
        <i class="a4-sep"></i>
        <button type="button" class="a4-btn" id="a4Flip">Mặt 1/2 ↻</button>
        <i class="a4-sep"></i>
        <button type="button" class="a4-btn" id="a4ZmOut" aria-label="Thu nhỏ">−</button>
        <span class="a4-zoom-lbl" id="a4ZoomLbl">100%</span>
        <button type="button" class="a4-btn" id="a4ZmIn" aria-label="Phóng to">+</button>
      </div>`;
    document.body.appendChild(ov);

    const stage = ov.querySelector('#a4Stage');
    ov.querySelector('#a4Close').onclick = close;
    ov.querySelectorAll('[data-a4-mode]').forEach(b => { b.onclick = () => setMode(b.dataset.a4Mode); });
    ov.querySelector('#a4Flip').onclick = () => setFlipped(!flipped);
    ov.querySelector('#a4ZmOut').onclick = () => setZoom(zoom - 0.25);
    ov.querySelector('#a4ZmIn').onclick = () => setZoom(zoom + 0.25);
    ov.querySelector('#a4ZoomLbl').onclick = () => { zoom = 1; panX = 0; panY = 0; applyTransform(); };

    let downOnStage = false;
    let moved = false;
    const pointers = new Map();
    let lastDist = 0;
    let lastX = 0, lastY = 0;
    let lastTap = 0;

    stage.addEventListener('pointerdown', e => {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        downOnStage = e.target === stage;
        moved = false;
        lastX = e.clientX;
        lastY = e.clientY;
        stage.classList.add('dragging');
      } else if (pointers.size === 2) {
        const pts = [...pointers.values()];
        lastDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        stage.classList.add('pinching');
      }
      try { stage.setPointerCapture(e.pointerId); } catch {}
    });

    stage.addEventListener('pointermove', e => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) {
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        if (lastDist > 0) {
          zoom = Math.max(0.65, Math.min(4, zoom * (dist / lastDist)));
          applyTransform();
        }
        lastDist = dist;
        moved = true;
      } else if (pointers.size === 1) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.hypot(dx, dy) > 4) moved = true;
        if (zoom > 1.02) {
          panX += dx;
          panY += dy;
          applyTransform();
        }
        lastX = e.clientX;
        lastY = e.clientY;
      }
    });

    const endPtr = e => {
      if (!pointers.has(e.pointerId)) return;
      const wasSingle = pointers.size === 1;
      pointers.delete(e.pointerId);
      if (pointers.size < 2) { lastDist = 0; stage.classList.remove('pinching'); }
      if (pointers.size === 0) stage.classList.remove('dragging');
      if (wasSingle && !moved) {
        const now = Date.now();
        if (downOnStage) close();
        else if (now - lastTap < 280) { setZoom(zoom > 1.25 ? 1 : 2.1); lastTap = 0; }
        else lastTap = now;
      }
    };
    stage.addEventListener('pointerup', endPtr);
    stage.addEventListener('pointercancel', endPtr);

    stage.addEventListener('wheel', e => {
      e.preventDefault();
      setZoom(zoom + (e.deltaY < 0 ? 0.16 : -0.16));
    }, { passive: false });

    window.addEventListener('resize', () => { if (ov && !ov.hidden) applyTransform(); });
    window.addEventListener('keydown', e => {
      if (!ov || ov.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'f' || e.key === 'F') setFlipped(!flipped);
      else if (e.key === '+' || e.key === '=') setZoom(zoom + 0.25);
      else if (e.key === '-') setZoom(zoom - 0.25);
    });

    return ov;
  }

  function open() {
    const o = buildOverlay();
    o.hidden = false;
    document.documentElement.setAttribute('data-hub-hide-vbar', '');
    document.body.classList.remove('side-open');
    applyTransform();
    requestAnimationFrame(() => o.classList.add('open'));
  }

  function close() {
    if (!ov || ov.hidden) return;
    ov.classList.remove('open');
    const dm = document.getElementById('dmOv');
    if (!dm || dm.hidden) document.documentElement.removeAttribute('data-hub-hide-vbar');
    setTimeout(() => { if (ov) ov.hidden = true; }, 180);
  }

  window.XSTK_A4_GK2 = { open, close };
})();
