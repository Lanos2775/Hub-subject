/* ==========================================================================
   Tờ A4 GK2 (MAT1052) — CHỈ 2 MÀU MỰC XANH/ĐỎ TRÊN GIẤY TRẮNG TRƠN
   ĐẦY ĐỦ 100% CÔNG THỨC GK2 (T1–T12 bỏ 12.1, T14 bỏ 14.1) + MỌI DẠNG ĐỀ MẪU 901–905
   ========================================================================== */
(() => {
  'use strict';

  const m = tex => {
    try {
      return window.temml ? window.temml.renderToString(tex, { displayMode: false, throwOnError: false }) : tex;
    } catch { return tex; }
  };

  /* ============== MẶT 1: ĐẾM, XÁC SUẤT, RỜI RẠC, LIÊN TỤC & CHUẨN/CLT ============== */
  function buildFrontHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">1. ĐẾM, TỔ HỢP &amp; XÁC SUẤT (TUẦN 5)</h3>
        <div class="a4-f"><b>Có thứ tự:</b> ${m('A_n^k=\\frac{n!}{(n-k)!}')} · <b>K. thứ tự:</b> ${m('C_n^k=\\binom{n}{k}=\\frac{n!}{k!(n-k)!}')} · <b>Hoán vị lặp:</b> ${m('\\frac{n!}{n_1!n_2!\\cdots n_k!}')}</div>
        <div class="a4-f"><b>Hợp:</b> ${m('P(A\\cup B)=P(A)+P(B)-P(AB)')} · <b>Đúng 1 trong 2:</b> ${m('P(A)+P(B)-2P(AB)')}</div>
        <div class="a4-f"><b>Điều kiện:</b> ${m('P(A|B)=\\frac{P(AB)}{P(B)}')} · <b>Dây chuyền:</b> ${m('P(ABC)=P(A)P(B|A)P(C|AB)')}</div>
        <div class="a4-f"><b>Hệ dự phòng (≥1 chạy):</b> ${m('1-\\prod(1-p_i)')} · <b>Tìm n để P(≥1)≥α:</b> ${m('(1-p)^n\\le 1-\\alpha')}</div>
        <div class="a4-f"><b>Toàn phần:</b> ${m('P(E)=\\sum P(A_i)P(E|A_i)')} · <b>Bayes:</b> ${m('P(A|E)=\\frac{P(A)P(E|A)}{P(A)P(E|A)+P(A^c)P(E|A^c)}')}</div>
        <p class="a4-p"><b>Cách làm Bayes:</b> Giả sử có 10.000 người, chia ra 2 nhóm (có bệnh / không bệnh), đếm số người báo dương (+) ở mỗi nhóm. Kết quả là số người ở nhóm cần hỏi chia cho tổng số người báo dương.</p>
        <div class="a4-t">Xung khắc là P(AB)=0 (không độc lập khi cả hai &gt;0) · Độc lập là P(AB)=P(A)P(B).</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">2. BIẾN RỜI RẠC: PMF, CDF &amp; CÁC PHÂN PHỐI (TUẦN 6)</h3>
        <div class="a4-f"><b>Bảng PMF/CDF:</b> ${m('P(X=k)=F(k)-F(k-1)')} · ${m('P(X\\ge k)=1-F(k-1)')} · ${m('P(X>k)=1-F(k)')}</div>
        <div class="a4-f"><b>Nhị thức B(n,p) (có hoàn lại):</b> ${m('P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}')} · ${m('\\mu=np,\\;\\sigma^2=np(1-p)')}</div>
        <div class="a4-f"><b>Siêu bội H(N,K,n) (k hoàn lại):</b> ${m('P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}')} · ${m('P(X\\ge 1)=1-\\frac{\\binom{N-K}{n}}{\\binom{N}{n}}')}</div>
        <div class="a4-f"><b>Poisson(λ) (theo giờ/mét):</b> ${m('P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!}')} · ${m('\\mu=\\sigma^2=\\lambda')} · ${m('P(X\\ge 1)=1-e^{-\\lambda}')}</div>
        <div class="a4-f"><b>Tổng 2 Poisson ĐL:</b> ${m('X+Y\\sim P(\\lambda_1+\\lambda_2)')} · <b>Biết tổng k:</b> ${m('P(X=x|X+Y=k)=\\binom{k}{x}(\\frac{\\lambda_1}{\\lambda_1+\\lambda_2})^x(\\frac{\\lambda_2}{\\lambda_1+\\lambda_2})^{k-x}')}</div>
        <div class="a4-f"><b>Có ĐK (6.3):</b> ${m('P(X=k\\mid X\\ge m)=\\frac{P(X=k)}{P(X\\ge m)}')} · <b>D loại thẻ (n lượt):</b> ${m('E(D)=K[1-(1-1/K)^n]')}</div>
        <p class="a4-p"><b>Cách làm bảng thiếu 2 xác suất:</b> Dùng 2 phương trình là tổng tất cả xác suất bằng 1 và tổng (giá trị × xác suất) bằng trung bình đề cho để giải ra 2 ô thiếu.</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">3. BIẾN LIÊN TỤC: f(x), F(x), ĐỀU, MŨ &amp; CHUẨN (TUẦN 7)</h3>
        <div class="a4-f"><b>Hàm mật độ f(x):</b> ${m('\\int_{-\\infty}^{\\infty} f(x)\\,dx=1')} · ${m('P(X=x_0)=0')} · ${m('F(x)=\\int_{-\\infty}^x f(t)\\,dt')} · ${m('P(a\\le X\\le b)=F(b)-F(a)')}</div>
        <div class="a4-f"><b>Kỳ vọng &amp; PS:</b> ${m('E(X)=\\int x f(x)\\,dx')} · ${m('E(X^2)=\\int x^2 f(x)\\,dx')} · ${m('\\text{Var}(X)=E(X^2)-[E(X)]^2')} · <b>TV:</b> ${m('F(m)=0{,}5')}</div>
        <div class="a4-f"><b>Đều U(a,b):</b> ${m('f=\\frac{1}{b-a}')} · ${m('P(c\\le X\\le d)=\\frac{d-c}{b-a}')} · ${m('\\mu=\\frac{a+b}{2},\\;\\sigma^2=\\frac{(b-a)^2}{12}')}</div>
        <div class="a4-f"><b>Mũ Exp(λ):</b> ${m('f=\\lambda e^{-\\lambda x}')} · ${m('P(X>t)=e^{-\\lambda t}')} · ${m('\\mu=\\sigma=\\frac{1}{\\lambda}')}</div>
        <div class="a4-f"><b>Chuẩn N(μ,σ²):</b> ${m('Z=\\frac{X-\\mu}{\\sigma}')} · <b>Trái:</b> ${m('\\Phi(z)')} · <b>Phải:</b> ${m('1-\\Phi(z)')} · <b>Giữa:</b> ${m('\\Phi(z_b)-\\Phi(z_a)')} · <b>Tìm σ từ %:</b> ${m('\\sigma=\\frac{x-\\mu}{z}')}</div>
        <p class="a4-p"><b>Cách làm bài f(x):</b> Tìm hằng số c bằng cách cho tích phân toàn miền bằng 1. Sau đó tích phân từ cận dưới đến x để viết F(x) đủ 3 nhánh (0, công thức giữa, 1). Muốn tính trung vị thì giải F(m) = 0,5 và chỉ lấy nghiệm nằm trong miền.</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">4. CHEBYSHEV, CLT, BIẾN ĐỔI &amp; LÃI LỖ (T7–T8)</h3>
        <div class="a4-f"><b>Chebyshev (k biết PP):</b> ${m('P(|X-\\mu|\\ge h)\\le\\frac{\\text{Var}(X)}{h^2}')} · ${m('P(|\\bar X-\\mu|\\ge h)\\le\\frac{\\sigma^2}{nh^2}')}</div>
        <div class="a4-f"><b>CLT (n≥30):</b> TB ${m('Z=\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}')} · Tổng ${m('Z=\\frac{S_n-n\\mu}{\\sigma\\sqrt n}')} · Tỷ lệ ${m('\\text{Var}(\\hat p)=\\frac{p(1-p)}{n}')}</div>
        <div class="a4-f"><b>Biến đổi tuyến tính:</b> ${m('E(aX+bY+c)=aE(X)+bE(Y)+c')} · ${m('\\text{Var}(aX+b)=a^2\\text{Var}(X)')}</div>
        <div class="a4-f"><b>Tổng/hiệu 2 biến:</b> ${m('\\text{Var}(aX\\pm bY)=a^2\\text{Var}(X)+b^2\\text{Var}(Y)\\pm 2ab\\,\\text{Cov}(X,Y)')} · <b>ĐL:</b> ${m('\\text{Cov}=0')}</div>
        <div class="a4-f"><b>Lãi lỗ n máy ĐL:</b> ${m('E(S)=nE(X),\\;\\text{Var}(S)=n\\text{Var}(X),\\;\\text{SD}(S)=\\sqrt n\\,\\text{SD}(X)')} (khác ${m('\\text{Var}(nX)=n^2\\text{Var}(X)')}!)</div>
        <p class="a4-p"><b>Cách làm chi phí kỳ vọng:</b> Lập bảng từng trường hợp kèm xác suất rồi nhân cộng lại. Nếu đề hỏi riêng một linh kiện đã báo dương, so sánh chi phí dùng tiếp = P(lỗi | +) × tiền phạt với tiền bỏ đi luôn.</p>
      </div>
    `;
  }

  /* ============== MẶT 2: KTC, BOOTSTRAP, KIỂM ĐỊNH, LỰC, GỘP LỚP, HỒI QUY, BẢNG TRA ============== */
  function buildBackHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">5. KHOẢNG TIN CẬY, CỠ MẪU &amp; MSE (TUẦN 9)</h3>
        <div class="a4-f"><b>TB (biết σ):</b> ${m('\\bar x\\pm z^*\\frac{\\sigma}{\\sqrt n}')} · <b>(k biết σ):</b> ${m('\\bar x\\pm t^*_{n-1}\\frac{s}{\\sqrt n}')} · <b>Tỷ lệ:</b> ${m('\\hat p\\pm z^*\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}')}</div>
        <div class="a4-f"><b>Tâm:</b> ${m('\\frac{L+U}{2}')} · <b>Biên ME:</b> ${m('\\frac{U-L}{2}')} · <b>Khôi phục σ:</b> ${m('\\sigma=\\frac{\\text{ME}\\sqrt n}{z^*}')} · <b>Bù 1−p:</b> ${m('[1-U;1-L]')}</div>
        <div class="a4-f"><b>Đổi mức TC:</b> ${m('\\text{ME}_2=\\text{ME}_1\\frac{z_2^*}{z_1^*}')} · <b>Đổi n:</b> ${m('\\text{ME}_2=\\text{ME}_1\\sqrt{\\frac{n_1}{n_2}}')} · <b>Cần mời (TL trả lời r):</b> ${m('n_{\\text{mời}}=\\lceil\\frac{n_{\\text{cần}}}{r}\\rceil')}</div>
        <div class="a4-f"><b>Tìm n:</b> TB ${m('n\\ge(\\frac{z^*\\sigma}{\\text{ME}})^2')} · p ${m('n\\ge\\frac{(z^*)^2\\cdot 0{,}25}{\\text{ME}^2}')} · <b>Máy lệch Y=X+b:</b> ${m('\\text{MSE}=b^2+\\frac{\\sigma^2}{n}')}</div>
        <p class="a4-p"><b>Cách làm:</b> Tính sai số chuẩn SE, nhân hệ số bảng ra biên ME, rồi lấy số mẫu cộng trừ ME. Viết kết luận: "Với độ tin cậy 95%, tham số thật nằm trong khoảng [L; U]."</p>
        <div class="a4-t">Không dùng CI trung bình để dự đoán 1 cá thể mới · Wald p̂=0 ra [0;0] không chứng minh p=0 · Tự tương quan cấm dùng s/√n!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">6. BOOTSTRAP (TUẦN 10)</h3>
        <div class="a4-f"><b>Số dãy có thứ tự:</b> ${m('n^n')} · <b>Kỳ vọng p̂*:</b> ${m('E(\\hat p^*)=\\hat p')} · <b>Độ rộng CI 95%:</b> ${m('q_{97{,}5}-q_{2{,}5}')}</div>
        <div class="a4-f"><b>XS 1 vị trí xuất hiện k lần:</b> ${m('\\binom{n}{k}(\\frac{1}{n})^k(\\frac{n-1}{n})^{n-k}')} · <b>K xuất hiện:</b> ${m('(\\frac{n-1}{n})^n')}</div>
        <div class="a4-f"><b>Kỳ vọng số vị trí khác nhau:</b> ${m('n[1-(\\frac{n-1}{n})^n]')} · <b>SD(x̄*) mẫu gốc:</b> ${m('\\frac{\\sigma_{\\text{mẫu}}}{\\sqrt n}')} (chia n!)</div>
        <div class="a4-t">Pairs bootstrap hồi quy: rút chỉ số i có hoàn lại và giữ nguyên cả cặp (xᵢ, yᵢ).</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">7. KIỂM ĐỊNH, LOẠI I/II &amp; LỰC KIỂM ĐỊNH (TUẦN 10–11)</h3>
        <div class="a4-f"><b>TB t (df=n−1):</b> ${m('t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}')} · <b>Tỷ lệ z (dùng p₀!):</b> ${m('z=\\frac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}')} · <b>k bác bỏ (phải):</b> ${m('k>np_0+z_\\alpha\\sqrt{np_0q_0}')}</div>
        <div class="a4-f"><b>Tổn thất:</b> ${m('L=N_0\\alpha c_1+N_1\\beta c_2')} · <b>Loại I (α):</b> H₀ đúng mà bác bỏ · <b>Loại II (β):</b> H₀ sai mà giữ</div>
        <div class="a4-f"><b>Lực 1p phải (μ₁&gt;μ₀):</b> ${m('x_c=\\mu_0+z_\\alpha\\frac{\\sigma}{\\sqrt n}')} → ${m('z_1=\\frac{x_c-\\mu_1}{\\sigma/\\sqrt n}')} → ${m('\\text{Lực}=1-\\Phi(z_1)')}</div>
        <div class="a4-f"><b>Đổi n₁→n₂ (nếu lực cũ=0,5):</b> ${m('z_{\\text{mới}}=z_\\alpha(\\sqrt{n_2/n_1}-1)\\Rightarrow\\text{Pow}=\\Phi(z_{\\text{mới}})')}</div>
        <p class="a4-p"><b>Cách làm tự luận:</b> Nêu giả thuyết H₀ (dấu =) và H₁ trước khi tính, tính thống kê t hoặc z, so với ngưỡng đề cho (hoặc tìm p-value). Nếu p ≤ α thì bác bỏ H₀; nếu p &gt; α thì ghi "chưa đủ bằng chứng bác bỏ H₀" (tuyệt đối không viết "đã chứng minh H₀ đúng").</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">8. GỘP LỚP, SỬA SỐ, SIMPSON, OLS &amp; NHÂN QUẢ (T1–T4, T12, T14)</h3>
        <div class="a4-f"><b>Gộp 2 lớp:</b> ${m('\\bar x=\\frac{n_1\\bar x_1+n_2\\bar x_2}{n_1+n_2}')} · ${m('SS_{\\text{gộp}}=SS_1+SS_2+\\frac{n_1 n_2}{n_1+n_2}(\\bar x_1-\\bar x_2)^2')}</div>
        <div class="a4-f"><b>Thêm 1 số x<sub>n+1</sub>:</b> ${m('SS_{\\text{mới}}=SS_{\\text{cũ}}+\\frac{n}{n+1}(x_{n+1}-\\bar x)^2')} · <b>Sửa 1 số:</b> ${m('\\Delta\\bar x=\\frac{x_{\\text{mới}}-x_{\\text{cũ}}}{n}')} · <b>IQR:</b> ${m('Q_3-Q_1')}</div>
        <div class="a4-f"><b>Chuẩn hóa tầng:</b> ${m('p_{\\text{chuẩn}}=\\sum w_i p_i')} · <b>OLS:</b> ${m('b=\\frac{S_{xy}}{S_{xx}},\\;a=\\bar y-b\\bar x,\\;b_{X|Y}=r\\frac{s_X}{s_Y}')}</div>
        <div class="a4-f"><b>Phần dư:</b> ${m('e_i=y_i-\\hat y_i')} · <b>R²:</b> ${m('1-\\frac{\\text{RSS}}{\\text{TSS}}')} · <b>RSE:</b> ${m('\\sqrt{\\frac{\\text{RSS}}{n-2}}')} · <b>Đổi thang:</b> ${m('s_Y=|a|s_X,\\;\\text{Var}_Y=a^2\\text{Var}_X')}</div>
        <p class="a4-p"><b>Nhân quả (T12, bỏ 12.1):</b> SUTVA vi phạm khi có ảnh hưởng chéo; Positivity vi phạm tại tầng có P(Z=1|X)=0 hoặc 1; Confounder kéo cả Z lẫn Y (tăng n không hết nhiễu).</p>
        <p class="a4-p"><b>Code T3:</b> <span class="a4-c">group="id"</span> trong <span class="a4-c">aes()</span> · hàng <span class="a4-c">facet_wrap</span> = ⌈số mức/ncol⌉ · <span class="a4-c">scales="free_y"</span> khác trục y từng ô · lọc rồi đếm ≠ đếm rồi lọc.</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">9. BẢNG TRA NHANH z, t, Φ(z), e⁻λ</h3>
        <table class="a4-tbl">
          <tr><th>z* 2p</th><th>90%: 1,645</th><th class="rd">95%: 1,96</th><th>98%: 2,326</th><th>99%: 2,58</th></tr>
          <tr><th>df</th><th>5</th><th>10</th><th>15</th><th>20</th><th>24</th><th>30</th><th>∞</th></tr>
          <tr><th>t 2p 5%</th><td>2,57</td><td>2,23</td><td>2,13</td><td>2,09</td><td>2,06</td><td>2,04</td><td>1,96</td></tr>
          <tr><th>t 1p 5%</th><td>2,02</td><td>1,81</td><td>1,75</td><td>1,72</td><td>1,71</td><td>1,70</td><td>1,64</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>z</th><th>0</th><th>0,5</th><th>1,0</th><th>1,28</th><th>1,36</th><th>1,5</th><th>1,64</th><th>1,96</th><th>2,0</th><th>2,58</th></tr>
          <tr><th>Φ(z)</th><td>.50</td><td>.69</td><td>.84</td><td>.90</td><td>.91</td><td>.93</td><td>.95</td><td>.975</td><td>.98</td><td>.995</td></tr>
          <tr><th>λ</th><th>0,5</th><th>1</th><th>1,5</th><th>2</th><th>2,5</th><th>3</th><th>3,3</th><th>4</th><th>5</th><th></th></tr>
          <tr><th>e⁻λ</th><td>.607</td><td>.368</td><td>.223</td><td>.135</td><td>.082</td><td>.050</td><td>.037</td><td>.018</td><td>.007</td><td></td></tr>
        </table>
      </div>
    `;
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
