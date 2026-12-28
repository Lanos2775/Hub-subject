/* ==========================================================================
   Tờ A4 GK2 (MAT1052) — CHỈ 2 MÀU MỰC XANH/ĐỎ TRÊN GIẤY TRẮNG TRƠN
   Sắp xếp theo thứ tự PHƯƠNG PHÁP LÀM BÀI ăn điểm tối đa cho thi giữa kỳ 2
   Giới hạn GK2: T1–T12 (bỏ 12.1 ATE/ATT/ATC) & T14 (bỏ 14.1 KĐ r), code Ch.3–4
   ========================================================================== */
(() => {
  'use strict';

  const m = tex => {
    try {
      return window.temml ? window.temml.renderToString(tex, { displayMode: false, throwOnError: false }) : tex;
    } catch { return tex; }
  };

  /* ============== MẶT 1: PHƯƠNG PHÁP LÀM TỪNG DẠNG (VIẾT THOÁNG, ĐƠN GIẢN) ============== */
  function buildFrontHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">1. XÁC SUẤT & BAYES (TUẦN 5)</h3>
        <p class="a4-p"><b>Cách làm Bayes (không bao giờ nhầm):</b></p>
        <p class="a4-p">Bước 1: Giả sử có 10.000 người → tách thành 2 nhóm (có bệnh / không bệnh).</p>
        <p class="a4-p">Bước 2: Đếm số người dương tính (+) ở từng nhóm.</p>
        <p class="a4-p">Bước 3: Xác suất cần tìm = (số người thỏa cả hai) / (tổng số người nhóm điều kiện).</p>
        <div class="a4-f">Hợp: ${m('P(A\\cup B)=P(A)+P(B)-P(AB)')} · Ít nhất 1: ${m('1-P(\\text{không cái nào})')}</div>
        <div class="a4-f">Điều kiện: ${m('P(A\\mid B)=\\frac{P(AB)}{P(B)}')} · Bayes: ${m('P(A\\mid E)=\\frac{P(A)P(E\\mid A)}{P(A)P(E\\mid A)+P(A^c)P(E\\mid A^c)}')}</div>
        <p class="a4-p"><b>Chú ý:</b> Xung khắc là P(AB) = 0 (không được nhân). Độc lập là P(AB) = P(A)·P(B).</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">2. PHÂN PHỐI RỜI RẠC (TUẦN 6)</h3>
        <p class="a4-p"><b>Cách chọn công thức:</b></p>
        <p class="a4-p">• <b>Nhị thức:</b> n lần độc lập, có hoàn lại, xác suất p không đổi → ${m('P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}')}</p>
        <p class="a4-p">• <b>Siêu bội:</b> hộp N có K lỗi, rút n cái KHÔNG hoàn lại → ${m('P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}')}</p>
        <p class="a4-p">• <b>Poisson:</b> trung bình λ lần trong 1 khoảng giờ/mét/trang → ${m('P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!}')}</p>
        <p class="a4-p"><b>Đọc bảng cộng dồn:</b> P(X = k) = F(k) − F(k−1). Ít nhất 1: P(X ≥ 1) = 1 − P(X = 0).</p>
        <p class="a4-p"><b>Có điều kiện:</b> P(X = k | X ≥ m) = P(X = k) / P(X ≥ m). Mọi xác suất luôn trong [0, 1].</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">3. BIẾN LIÊN TỤC, CHUẨN & CLT (TUẦN 7)</h3>
        <p class="a4-p"><b>Cách làm bài cho hàm mật độ f(x):</b></p>
        <p class="a4-p">Bước 1: Tìm hằng số c bằng cách giải tích phân toàn miền = 1.</p>
        <p class="a4-p">Bước 2: Tính F(x) (đủ 3 nhánh: 0 | công thức ở giữa | 1). Xác suất đoạn [a, b] = F(b) − F(a).</p>
        <p class="a4-p">Bước 3: Trung bình ${m('E(X)=\\int x f(x)\\,dx')} · Trung vị: giải F(m) = 0,5.</p>
        <div class="a4-f"><b>Đều trên [a, b]:</b> ${m('P(c\\le X\\le d)=\\frac{d-c}{b-a}')}</div>
        <div class="a4-f"><b>Chuẩn (1 người):</b> đổi ${m('z=\\frac{x-\\mu}{\\sigma}')} rồi tra bảng Φ(z). Đuôi phải = 1 − Φ(z).</div>
        <div class="a4-f"><b>Trung bình n người (CLT):</b> đổi ${m('z=\\frac{c-\\mu}{\\sigma/\\sqrt n}')} rồi tra bảng Φ(z).</div>
        <div class="a4-f"><b>Chebyshev (chặn trên khi k biết phân phối):</b> ${m('P(|M_n-\\mu|\\ge h)\\le\\frac{\\sigma^2}{nh^2}')}</div>
        <p class="a4-p"><b>Chú ý:</b> Biến liên tục thì P(X = một số lẻ) = 0. Luật số lớn: n càng lớn Mₙ càng gần μ.</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">4. BẢNG TẦN SỐ & LÃI LỖ (TUẦN 8)</h3>
        <p class="a4-p"><b>Bảng tần số:</b> cỡ mẫu ${m('n=\\sum f_i')}, trung bình ${m('\\bar x=\\frac{\\sum x_i f_i}{n}')}. Trung vị: xếp đủ n số rồi lấy giữa.</p>
        <p class="a4-p"><b>Lãi lỗ n máy độc lập:</b> lập bảng 1 máy X (lỗ ghi số âm) → tính E(X) và Var(X) = E(X²) − [E(X)]².</p>
        <div class="a4-f">Tổng n máy S: ${m('E(S)=nE(X),\\quad \\text{Var}(S)=n\\text{Var}(X),\\quad \\text{SD}(S)=\\sqrt n\\,\\text{SD}(X)')}</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">5. KHOẢNG TIN CẬY — CI (TUẦN 9)</h3>
        <p class="a4-p"><b>4 bước làm:</b></p>
        <p class="a4-p">Bước 1: Đọc đề xem hỏi trung bình (μ) hay tỷ lệ (p). Ghi n, x̄, s (hoặc p̂ = số đúng / n).</p>
        <p class="a4-p">Bước 2: Tính sai số chuẩn SE. (Với tỷ lệ kiểm tra n·p̂ ≥ 10 và n·(1−p̂) ≥ 10).</p>
        <p class="a4-p">Bước 3: Tra bảng lấy hệ số (t* ở dòng df = n−1, hoặc z*: 90%→1,645 · 95%→1,96 · 99%→2,576). Tính ME = hệ số × SE.</p>
        <p class="a4-p">Bước 4: Cộng trừ quanh số mẫu → [thấp ; cao], viết câu kết luận.</p>
        <div class="a4-f">Trung bình: ${m('\\bar x \\pm t^* \\frac{s}{\\sqrt n}')} · Tỷ lệ: ${m('\\hat p \\pm z^*\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}')}</div>
        <div class="a4-f">Tìm số mẫu n tối thiểu: TB ${m('n\\ge(\\frac{z^*s}{\\text{ME}})^2')} · Tỷ lệ ${m('n\\ge\\frac{(z^*)^2\\cdot 0{,}25}{\\text{ME}^2}')} (làm tròn LÊN)</div>
        <p class="a4-p"><b>Kết luận mẫu:</b> "Với độ tin cậy 95%, [trung bình / tỷ lệ thật] nằm trong khoảng [thấp ; cao]."</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">6. BOOTSTRAP (TUẦN 10)</h3>
        <p class="a4-p">Rút lại từ chính mẫu gốc cỡ n, <b>CÓ hoàn lại</b>, lặp B lần → tính thống kê θ* ở mỗi lần.</p>
        <div class="a4-f">Số dãy có thứ tự: ${m('n^n')} · SE = độ lệch chuẩn của B giá trị θ* · Khoảng 95%: lấy mốc 2,5% và 97,5%.</div>
        <p class="a4-p">Nếu đo lặp theo người: rút cả người có hoàn lại, không xé lẻ từng lượt đo.</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">7. KIỂM ĐỊNH GIẢ THUYẾT — 6 BƯỚC (TUẦN 10–11)</h3>
        <p class="a4-p"><b>B1:</b> Đặt giả thuyết H₀ (dấu =) và H₁ (&gt;, &lt;, ≠) TRƯỚC khi xem dữ liệu. <b>B2:</b> Chọn mức ý nghĩa α.</p>
        <p class="a4-p"><b>B3:</b> Kiểm tra điều kiện. <b>B4:</b> Tính thống kê t hoặc z:</p>
        <div class="a4-f">• Trung bình: ${m('t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}')} (df = n−1) · • Tỷ lệ: ${m('z=\\frac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}')} (DÙNG p₀!)</div>
        <p class="a4-p"><b>B5:</b> Tìm p-value (hoặc so với giá trị bảng). Nếu p ≤ α → bác bỏ H₀. Nếu p &gt; α → chưa đủ bằng chứng.</p>
        <p class="a4-p"><b>B6:</b> Kết luận bằng lời theo đúng câu hỏi của đề bài.</p>
        <div class="a4-f">Tìm số thành công k tối thiểu (1 phía phải): ${m('k>np_0+z_\\alpha\\sqrt{np_0(1-p_0)}')} (làm tròn LÊN)</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">8. SAI LẦM LOẠI I/II & LỰC KIỂM ĐỊNH (TUẦN 11)</h3>
        <p class="a4-p">• <b>Loại I (α):</b> H₀ đúng mà lại bác bỏ (báo động giả).</p>
        <p class="a4-p">• <b>Loại II (β):</b> H₀ sai mà không bác bỏ (bỏ sót). <b>Lực kiểm định = 1 − β.</b></p>
        <div class="a4-f">Tổn thất kỳ vọng: ${m('L=N_0\\alpha c_1+N_1\\beta c_2')} (N₀: số ca H₀ đúng; N₁: số ca H₀ sai)</div>
        <p class="a4-p"><b>Muốn tăng lực kiểm định:</b> tăng cỡ mẫu n, tăng α, hoặc giảm độ nhiễu σ.</p>
      </div>
    `;
  }

  /* ============== MẶT 2: NHÂN QUẢ, HỒI QUY, NỀN TẢNG, BẢNG TRA & CODE ============== */
  function buildBackHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">9. NHÂN QUẢ & THIẾT KẾ THÍ NGHIỆM (TUẦN 12)</h3>
        <p class="a4-p"><b>3 giả định cần kiểm tra (bỏ 12.1 ATE/ATT/ATC):</b></p>
        <p class="a4-p">• <b>Ignorability (không nhiễu ẩn):</b> vi phạm khi người tham gia tự chọn nhóm.</p>
        <p class="a4-p">• <b>Positivity (có chồng lấn):</b> vi phạm khi có 1 nhóm tuổi/đối tượng hoàn toàn thiếu bên đối chứng.</p>
        <p class="a4-p">• <b>SUTVA (không ảnh hưởng chéo):</b> vi phạm khi người này chia sẻ mẹo/lây bệnh sang người kia.</p>
        <p class="a4-p"><b>Thiết kế bắt chéo:</b> mỗi người thử cả 2 cách, phải ngẫu nhiên thứ tự (tránh mệt / quen tay).</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">10. HỒI QUY TUYẾN TÍNH, R² & RSE (TUẦN 4 & 14)</h3>
        <div class="a4-f">Bước 1: ${m('S_{xx}=\\sum x_i^2-n\\bar x^2,\\quad S_{yy}=\\sum y_i^2-n\\bar y^2,\\quad S_{xy}=\\sum x_i y_i-n\\bar x\\bar y')}</div>
        <div class="a4-f">Bước 2: ${m('b=\\frac{S_{xy}}{S_{xx}},\\quad a=\\bar y-b\\bar x,\\quad \\hat y=a+bx,\\quad r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}')}</div>
        <div class="a4-f">Bước 3: ${m('\\text{RSS}=\\sum(y_i-\\hat y_i)^2=S_{yy}(1-r^2),\\quad \\text{TSS}=S_{yy}')}</div>
        <div class="a4-f">Bước 4: ${m('R^2=1-\\frac{\\text{RSS}}{\\text{TSS}}')} · ${m('\\text{RSE}=\\sqrt{\\frac{\\text{RSS}}{n-2}}')} · ${m('\\text{RMSE}=\\sqrt{\\frac{\\text{RSS}}{n}}')}</div>
        <p class="a4-p"><b>Chú ý:</b> Đổi đơn vị y không làm đổi R². R² = r² chỉ đúng với hồi quy 1 biến. r = 0 vẫn có thể có quan hệ cong.</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">11. KIỂU BIẾN, MÔ TẢ & BIỂU ĐỒ (TUẦN 1–3)</h3>
        <p class="a4-p">• Mã sinh viên, số điện thoại → <b>Danh nghĩa</b> · Thang hài lòng 1–5 → <b>Thứ bậc</b> · Đếm → <b>Rời rạc</b> · Đo → <b>Liên tục</b>.</p>
        <p class="a4-p">• Gộp trung bình các nhóm khác cỡ: ${m('\\bar x=\\frac{\\sum n_j\\bar x_j}{\\sum n_j}')} (không lấy trung bình cộng).</p>
        <p class="a4-p">• <b>Ngoại lai:</b> nằm ngoài ${m('[Q_1-1{,}5\\,\\text{IQR}\\;;\\;Q_3+1{,}5\\,\\text{IQR}]')} (với IQR = Q₃ − Q₁). Có ngoại lai thì dùng trung vị và IQR.</p>
        <p class="a4-p">• <b>Biểu đồ cột:</b> cắt gốc trục tung sẽ phóng đại sự khác biệt chiều cao cột.</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">12. MẸO NHỚ KỲ VỌNG E(X) & PHƯƠNG SAI Var(X)</h3>
        <table class="a4-tbl">
          <tr><th>Phân phối</th><th>E(X)</th><th>Var(X)</th><th>Cách nhớ</th></tr>
          <tr><td>Nhị thức B(n,p)</td><td>np</td><td>np(1−p)</td><td>Nhân thêm tỷ lệ thua</td></tr>
          <tr><td>Poisson(λ)</td><td>λ</td><td>λ</td><td>Hai giá trị bằng nhau</td></tr>
          <tr><td>Đều trên [a, b]</td><td>(a+b)/2</td><td>(b−a)²/12</td><td>Giữa đoạn; độ dài²/12</td></tr>
          <tr><td>Chuẩn N(μ,σ²)</td><td>μ</td><td>σ²</td><td>Ghi sẵn trong ngoặc</td></tr>
          <tr><td>Trung bình Mₙ</td><td>μ</td><td>σ²/n</td><td>Giữ nguyên μ, chia n</td></tr>
        </table>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">13. BẢNG TRA NHANH z, t, Φ(z), e⁻λ</h3>
        <table class="a4-tbl">
          <tr><th>Mức tin cậy 2 phía</th><th>90%</th><th>95%</th><th>98%</th><th>99%</th></tr>
          <tr><th>Hệ số z*</th><td>1,645</td><td class="rd">1,960</td><td>2,326</td><td>2,576</td></tr>
          <tr><th>1 phía α</th><td>10%: 1,282</td><td class="rd">5%: 1,645</td><td>2,5%: 1,96</td><td>1%: 2,326</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>df</th><th>5</th><th>10</th><th>15</th><th>20</th><th>24</th><th>30</th><th>60</th><th>∞</th></tr>
          <tr><th>t 2p 5%</th><td>2,571</td><td>2,228</td><td>2,131</td><td>2,086</td><td>2,064</td><td>2,042</td><td>2,000</td><td>1,960</td></tr>
          <tr><th>t 2p 1%</th><td>4,032</td><td>3,169</td><td>2,947</td><td>2,845</td><td>2,797</td><td>2,750</td><td>2,660</td><td>2,576</td></tr>
          <tr><th>t 1p 5%</th><td>2,015</td><td>1,812</td><td>1,753</td><td>1,725</td><td>1,711</td><td>1,697</td><td>1,671</td><td>1,645</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>z</th><th>0</th><th>0,5</th><th>1,0</th><th>1,28</th><th>1,5</th><th>1,645</th><th>1,96</th><th>2,0</th><th>2,58</th><th>3,0</th></tr>
          <tr><th>Φ(z)</th><td>.500</td><td>.691</td><td>.841</td><td>.900</td><td>.933</td><td>.950</td><td>.975</td><td>.977</td><td>.995</td><td>.999</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>λ</th><th>0,5</th><th>1</th><th>1,5</th><th>2</th><th>2,5</th><th>3</th><th>4</th><th>5</th></tr>
          <tr><th>e⁻λ</th><td>0,607</td><td>0,368</td><td>0,223</td><td>0,135</td><td>0,082</td><td>0,050</td><td>0,018</td><td>0,007</td></tr>
        </table>
        <p class="a4-p">${m('\\Phi(-z)=1-\\Phi(z)')} · √2≈1,41 · √3≈1,73 · √5≈2,24 · √10≈3,16</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">14. LỆNH PYTHON HAY HỎI (TUẦN 3–4)</h3>
        <p class="a4-p"><span class="a4-c">df.shape</span> → (số hàng, số cột) · <span class="a4-c">df.isna().sum()</span> → đếm ô thiếu</p>
        <p class="a4-p"><span class="a4-c">df['x'].value_counts(normalize=True)</span> → tỷ lệ từng nhóm</p>
        <p class="a4-p"><span class="a4-c">df.groupby('g')['y'].mean()</span> → trung bình y theo nhóm g</p>
        <p class="a4-p"><span class="a4-c">s.quantile([.25,.75])</span> → Q₁, Q₃ · <span class="a4-c">s.std(ddof=1)</span> → độ lệch chuẩn mẫu</p>
        <p class="a4-p"><span class="a4-c">b, a = np.polyfit(x, y, 1)</span> → đường hồi quy ŷ = a + bx (trả b trước!)</p>
        <p class="a4-p"><span class="a4-c">df.x.corr(df.y)</span> → tương quan r · <span class="a4-c">np.sqrt(rss/(len(y)-2))</span> → RSE</p>
        <p class="a4-p"><span class="a4-c">binom.sf(k-1,n,p)</span> → P(X ≥ k) · <span class="a4-c">norm.cdf(x,mu,sig)</span> → P(X ≤ x)</p>
      </div>
    `;
  }

  let ov = null;
  let mode = 'portrait'; // 'portrait' | 'landscape'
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
    document.documentElement.removeAttribute('data-hub-hide-vbar');
    setTimeout(() => { if (ov) ov.hidden = true; }, 180);
  }

  window.XSTK_A4_GK2 = { open, close };
})();
