/* ==========================================================================
   Tờ A4 GK2 (MAT1052) — CHỈ 2 MÀU MỰC XANH/ĐỎ TRÊN GIẤY TRẮNG TRƠN
   ĐO NI ĐÓNG GIÀY 100% THEO ĐỀ MẪU GK2 (mã 901–905: 20 TN + 3 TL, không máy tính)
   ========================================================================== */
(() => {
  'use strict';

  const m = tex => {
    try {
      return window.temml ? window.temml.renderToString(tex, { displayMode: false, throwOnError: false }) : tex;
    } catch { return tex; }
  };

  /* ============== MẶT 1: BÀI TẬP TÍNH NHANH & 3 BÀI TỰ LUẬN ============== */
  function buildFrontHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">1. ĐẾM, TỔ HỢP & HỆ THỐNG DỰ PHÒNG (C5–C8)</h3>
        <div class="a4-f"><b>Chọn k có thứ tự:</b> ${m('A_n^k=\\frac{n!}{(n-k)!}')} · <b>K. thứ tự:</b> ${m('C_n^k=\\binom{n}{k}=\\frac{n!}{k!(n-k)!}')} · <b>Hoán vị lặp:</b> ${m('\\frac{n!}{n_1!n_2!\\cdots n_k!}')}</div>
        <div class="a4-f"><b>Ít nhất 1 mỗi loại (từ 2 nhóm):</b> Tổng − (toàn nhóm 1) − (toàn nhóm 2) · <b>Có ít nhất 1 chữ số:</b> ${m('9^3-7^3')}</div>
        <div class="a4-f"><b>Hợp:</b> ${m('P(A\\cup B)=P(A)+P(B)-P(AB)')} · <b>Đúng 1 trong 2:</b> ${m('P(A)+P(B)-2P(AB)')}</div>
        <div class="a4-f"><b>Dây chuyền:</b> ${m('P(ABC)=P(A)P(B|A)P(C|AB)')} · <b>Tìm n để P(ít nhất 1)≥α:</b> ${m('(1-p)^n\\le 1-\\alpha')}</div>
        <div class="a4-f"><b>Hệ song song (≥1 chạy):</b> ${m('1-\\prod(1-p_i)')} · <b>Nối tiếp:</b> ${m('\\prod p_i')} · <b>Bayes:</b> ${m('P(A|E)=\\frac{P(A)P(E|A)}{P(A)P(E|A)+P(A^c)P(E|A^c)}')}</div>
        <p class="a4-p"><b>Cách làm:</b> B1 vẽ cây / bảng 10.000 người → B2 nhân xác suất từng nhánh → B3 lấy nhánh cần tìm chia tổng nhánh điều kiện.</p>
        <div class="a4-t">Xung khắc: P(AB)=0 (⇒ KHÔNG độc lập nếu P(A),P(B)&gt;0!)</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">2. RỜI RẠC, POISSON &amp; PHƯƠNG SAI (C7–C11)</h3>
        <div class="a4-f"><b>Nhị thức B(n,p):</b> ${m('P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}')} · <b>ĐK ≥1:</b> ${m('P(X=k|X\\ge 1)=\\frac{P(X=k)}{1-P(X=0)}')}</div>
        <div class="a4-f"><b>Siêu bội H(N,K,n) (k hoàn lại):</b> ${m('P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}')} · ${m('P(X\\ge 1)=1-\\frac{\\binom{N-K}{n}}{\\binom{N}{n}}')}</div>
        <div class="a4-f"><b>Poisson độc lập:</b> ${m('X\\sim P(\\lambda_1),\\,Y\\sim P(\\lambda_2)\\Rightarrow X+Y\\sim P(\\lambda_1+\\lambda_2)')} · ${m('P(X+Y=k)=e^{-(\\lambda_1+\\lambda_2)}\\frac{(\\lambda_1+\\lambda_2)^k}{k!}')}</div>
        <div class="a4-f"><b>Poisson có ĐK tổng:</b> ${m('P(X=x\\mid X+Y=k)=\\binom{k}{x}\\left(\\frac{\\lambda_1}{\\lambda_1+\\lambda_2}\\right)^x\\left(\\frac{\\lambda_2}{\\lambda_1+\\lambda_2}\\right)^{k-x}')}</div>
        <div class="a4-f"><b>Kỳ vọng &amp; PS:</b> ${m('E(X^2)=\\sum x_i^2p_i')} · ${m('\\text{Var}(X)=E(X^2)-[E(X)]^2')} · ${m('E(aX+bY+c)=aE(X)+bE(Y)+c')}</div>
        <div class="a4-f"><b>Var biến đổi:</b> ${m('\\text{Var}(aX+b)=a^2\\text{Var}(X)')} · ${m('\\text{Var}(aX\\pm bY)=a^2\\text{Var}(X)+b^2\\text{Var}(Y)\\pm 2ab\\,\\text{Cov}(X,Y)')}</div>
        <div class="a4-f"><b>Tổng n cái ĐL vs nhân n:</b> ${m('\\text{Var}(X_1+\\dots+X_n)=n\\text{Var}(X)')} ≠ ${m('\\text{Var}(nX)=n^2\\text{Var}(X)')} · <b>TB mẫu:</b> ${m('\\text{Var}(\\bar X)=\\frac{\\sigma^2}{n}')}</div>
        <div class="a4-f"><b>Tỷ lệ Bernoulli:</b> ${m('\\text{Var}(\\hat p)=\\frac{p(1-p)}{n}')} · ${m('\\text{SE}(\\hat p)=\\sqrt{\\frac{p(1-p)}{n}}')} · <b>D loại thẻ (n lượt):</b> ${m('E(D)=K\\left[1-\\left(1-\\frac{1}{K}\\right)^n\\right]')}</div>
        <p class="a4-p"><b>Cách làm:</b> B1 nhận dạng (có hoàn lại→B, không→H, theo giờ→P) → B2 nếu thiếu ô giải hệ ∑pᵢ=1 &amp; ∑xᵢpᵢ=E(X) → B3 có ĐK thì chia lại P(điều kiện).</p>
        <div class="a4-t">Biết P(X=1)=m·P(X=0) với Bin(n,p): n·p/(1−p)=m!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">3. CHUẨN Z, CHEBYSHEV &amp; CLT (BÀI 1 TL)</h3>
        <div class="a4-f"><b>1 biến chuẩn:</b> ${m('Z=\\frac{X-\\mu}{\\sigma}')} · <b>Biết % tìm σ:</b> ${m('x=\\mu+z\\sigma\\Rightarrow\\sigma=\\frac{x-\\mu}{z}')} (vd 98% → Φ(2)=0,98)</div>
        <div class="a4-f"><b>Trung bình n biến (CLT):</b> ${m('Z=\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}')} · <b>Tổng n biến:</b> ${m('Z=\\frac{S_n-n\\mu}{\\sigma\\sqrt n}')}</div>
        <div class="a4-f"><b>Chebyshev:</b> ${m('P(|X-\\mu|\\ge h)\\le\\frac{\\text{Var}(X)}{h^2}')} · ${m('P(|\\bar X-\\mu|\\ge h)\\le\\frac{\\sigma^2}{nh^2}')} (nếu &gt;1 thì vô nghĩa, tối đa là 1)</div>
        <div class="a4-f"><b>Lãi / chi phí kỳ vọng (Bài 1):</b> ${m('E(C)=\\sum c_i p_i')} · <b>Với ca đã báo dương:</b> so sánh ${m('P(L\\mid +)\\cdot c_{\\text{dùng lỗi}}')} với ${m('c_{\\text{loại bỏ}}')}</div>
        <p class="a4-p"><b>Cách làm:</b> 1 cái chia σ · TB n cái chia σ/√n · Tổng n cái chia σ√n → đổi ra z rồi tra Φ(z) (đoạn [a;b] = Φ(z_b)−Φ(z_a)).</p>
        <div class="a4-t">Cov(X,Y)=0 KHÔNG suy ra độc lập (vd Y=X², X∈{−1,0,1})!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">4. KHOẢNG TIN CẬY, CỠ MẪU &amp; MSE (C12–C14, BÀI 2)</h3>
        <div class="a4-f"><b>TB (biết σ):</b> ${m('\\bar x\\pm z^*\\frac{\\sigma}{\\sqrt n}')} · <b>(k biết σ):</b> ${m('\\bar x\\pm t^*_{n-1}\\frac{s}{\\sqrt n}')} · <b>Tâm:</b> ${m('\\frac{L+U}{2}')} · <b>Biên:</b> ${m('\\text{ME}=\\frac{U-L}{2}')}</div>
        <div class="a4-f"><b>Khôi phục σ từ [L;U]:</b> ${m('\\sigma=\\frac{\\text{ME}\\sqrt n}{z^*}')} · <b>Đổi mức TC:</b> ${m('\\text{ME}_2=\\text{ME}_1\\frac{z_2^*}{z_1^*}')} · <b>Đổi cỡ mẫu:</b> ${m('\\text{ME}_2=\\text{ME}_1\\sqrt{\\frac{n_1}{n_2}}')}</div>
        <div class="a4-f"><b>Số người cần mời (tỷ lệ trả lời r):</b> ${m('n_{\\text{cần}}\\ge\\left(\\frac{z^*\\sigma}{\\text{ME}}\\right)^2\\Rightarrow n_{\\text{mời}}=\\left\\lceil\\frac{n_{\\text{cần}}}{r}\\right\\rceil')}</div>
        <div class="a4-f"><b>Sai số MSE (khi máy lệch Y=X+b):</b> ${m('E[(\\bar Y-\\mu)^2]=b^2+\\frac{\\sigma^2}{n}')} · <b>Số khoảng chứa μ:</b> ${m('M\\times(1-\\alpha)')}</div>
        <div class="a4-f"><b>Thiên lệch phân tầng:</b> ${m('\\text{Bias}=\\bar x_{\\text{mẫu}}-\\mu_{\\text{thật}}')} (vd lấy đều 2 tầng thay vì trọng số w₁, w₂)</div>
        <p class="a4-p"><b>Cách làm:</b> B1 tính SE → B2 nhân z* hoặc t*(n−1) ra ME → B3 cộng/trừ quanh x̄ (đổi n thì chia √(n₂/n₁); tỷ lệ trả lời r thì chia r rồi tròn lên).</p>
        <div class="a4-t">CI 95% ≠ P(μ∈[a,b])=95% · Cấm dùng CI TB cho 1 cá thể mới · Wald p̂=0 ra [0;0] ≠ p=0!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">5. BOOTSTRAP (C15–C16, BÀI 2)</h3>
        <div class="a4-f"><b>Số dãy có thứ tự:</b> ${m('n^n')} · <b>Kỳ vọng p̂*:</b> ${m('E(\\hat p^*)=\\hat p')} · <b>Độ rộng CI 95%:</b> ${m('q_{97{,}5}-q_{2{,}5}')}</div>
        <div class="a4-f"><b>XS 1 vị trí xuất hiện ĐÚNG k lần:</b> ${m('\\binom{n}{k}\\left(\\frac{1}{n}\\right)^k\\left(\\frac{n-1}{n}\\right)^{n-k}')} · <b>K xuất hiện lần nào (k=0):</b> ${m('\\left(\\frac{n-1}{n}\\right)^n')}</div>
        <div class="a4-f"><b>Kỳ vọng số vị trí khác nhau xuất hiện:</b> ${m('n\\left[1-\\left(\\frac{n-1}{n}\\right)^n\\right]')}</div>
        <div class="a4-f"><b>SE từ B giá trị boot:</b> ${m('\\text{SE}=\\sqrt{\\frac{\\sum(\\theta_b^*-\\bar\\theta^*)^2}{B-1}}')} · <b>SD(x̄*) mẫu gốc:</b> ${m('\\frac{\\sigma_{\\text{mẫu}}}{\\sqrt n}')} (σ chia <b>n</b>, ≠ n−1!)</div>
        <p class="a4-p"><b>Cách làm:</b> B1 rút CÓ hoàn lại cỡ n → B2 XS 1 vị trí xuất hiện k lần dùng Nhị thức Bin(n, 1/n) → B3 pairs bootstrap giữ nguyên cả cặp (xᵢ, yᵢ).</p>
        <div class="a4-t">XS có &gt;min (vd &gt;17 với {17,17,37,37}) = 1 − (1/2)⁴!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">6. KIỂM ĐỊNH, LOẠI I/II &amp; LỰC (C17–C18, BÀI 2)</h3>
        <div class="a4-f"><b>Tỷ lệ z (BẮT BUỘC dùng p₀!):</b> ${m('z=\\frac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}')} · <b>Tìm k bác bỏ (phải):</b> ${m('k>np_0+z_\\alpha\\sqrt{np_0(1-p_0)}')} (tròn LÊN)</div>
        <div class="a4-f"><b>Trung bình t (df=n−1):</b> ${m('t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}')} · <b>Liên hệ CI 2p:</b> ${m('\\mu_0\\notin\\text{CI}_{95\\%}\\iff')} bác bỏ 2p mức 5%</div>
        <div class="a4-f"><b>p-value:</b> 1p phải ${m('1-\\Phi(z)')} · 2p ${m('2P(T\\ge|T_{qs}|)')} · <b>Loại I (α):</b> H₀ đúng mà bác bỏ · <b>Loại II (β):</b> H₀ sai mà giữ</div>
        <div class="a4-f"><b>Bài 2 Lực kiểm định (1p phải, μ₁&gt;μ₀):</b> B1 ngưỡng ${m('x_c=\\mu_0+z_\\alpha\\frac{\\sigma}{\\sqrt n}')} · B2 ${m('z_1=\\frac{x_c-\\mu_1}{\\sigma/\\sqrt n}')} · B3 ${m('\\text{Lực}=1-\\Phi(z_1)=\\Phi(-z_1)')}</div>
        <div class="a4-f"><b>Tìm lực khi đổi n₁→n₂ (nếu lực cũ=0,5):</b> ${m('\\mu_1-\\mu_0=z_\\alpha\\frac{\\sigma}{\\sqrt{n_1}}\\Rightarrow z_{\\text{mới}}=z_\\alpha\\left(\\sqrt{\\frac{n_2}{n_1}}-1\\right)\\Rightarrow\\text{Pow}=\\Phi(z_{\\text{mới}})')}</div>
        <p class="a4-p"><b>Cách làm:</b> B1 viết H₀ (=) &amp; H₁ → B2 tính t hoặc z (tỷ lệ dùng p₀!) → B3 so ngưỡng bảng / tính p → B4 tính lực dùng μ₁, kết luận theo ngữ cảnh.</p>
        <div class="a4-t">Tăng n (giữ α): α KHÔNG ĐỔI, lực TĂNG! · Chưa bác bỏ H₀ ≠ chứng minh H₀ đúng!</div>
      </div>
    `;
  }

  /* ============== MẶT 2: BÀI 3 TL (GỘP LỚP, SỬA SỐ, SIMPSON, OLS), T1–T3, T12 & BẢNG TRA ============== */
  function buildBackHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">7. BÀI 3 TỰ LUẬN: GỘP LỚP, THÊM/SỬA 1 SỐ &amp; SIMPSON</h3>
        <div class="a4-f"><b>Gộp 2 lớp (SS₁=∑(xᵢ−x̄₁)²):</b> ${m('\\bar x=\\frac{n_1\\bar x_1+n_2\\bar x_2}{n_1+n_2}')} · ${m('SS_{\\text{gộp}}=SS_1+SS_2+\\frac{n_1 n_2}{n_1+n_2}(\\bar x_1-\\bar x_2)^2')}</div>
        <div class="a4-f"><b>Thêm 1 số x<sub>n+1</sub>:</b> ${m('\\bar x_{\\text{mới}}=\\frac{n\\bar x+x_{n+1}}{n+1}')} · ${m('SS_{\\text{mới}}=SS_{\\text{cũ}}+\\frac{n}{n+1}(x_{n+1}-\\bar x)^2')} · ${m('s_{\\text{mới}}^2=\\frac{SS_{\\text{mới}}}{n}')}</div>
        <div class="a4-f"><b>Sửa 1 số (x<sub>cũ</sub>→x<sub>mới</sub>):</b> ${m('\\Delta\\bar x=\\frac{x_{\\text{mới}}-x_{\\text{cũ}}}{n}')} · <b>IQR:</b> ${m('Q_3-Q_1')} (không đổi khi sửa cực đại!) · <b>Rào trên:</b> ${m('Q_3+1{,}5\\,\\text{IQR}')}</div>
        <div class="a4-f"><b>Chuẩn hóa tầng (Simpson):</b> tỷ lệ chung ${m('=\\sum w_i p_i')} (wᵢ: cơ cấu đề cho) · <b>Đổi thang Y=aX+b:</b> ${m('s_Y=|a|s_X,\\;\\text{Var}_Y=a^2\\text{Var}_X')}</div>
        <p class="a4-p"><b>Cách làm:</b> B1 tính x̄ chung (gộp có trọng số) → B2 cộng thêm phần chênh bình phương giữa các TB để ra SS gộp/mới → B3 chia mẫu số n−1.</p>
        <div class="a4-t">SS gộp luôn LỚN HƠN SS₁+SS₂ nếu x̄₁ ≠ x̄₂!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">8. HỒI QUY OLS &amp; TƯƠNG QUAN (C4, BÀI 3)</h3>
        <div class="a4-f"><b>Từ cặp (xᵢ,yᵢ):</b> ${m('S_{xx}=\\sum(x_i-\\bar x)^2,\\;S_{xy}=\\sum(x_i-\\bar x)(y_i-\\bar y)')} · ${m('b_1=\\frac{S_{xy}}{S_{xx}},\\;b_0=\\bar y-b_1\\bar x')}</div>
        <div class="a4-f"><b>Hồi quy X theo Y (đảo biến!):</b> ${m('b_{X|Y}=r\\frac{s_X}{s_Y}')} · <b>Đa biến (ŷ=a+b₁x+b₂z):</b> ${m('\\Delta\\hat y=b_1\\Delta x+b_2\\Delta z')}</div>
        <div class="a4-f"><b>Phần dư:</b> ${m('e_i=y_i-\\hat y_i')} · <b>R²:</b> ${m('1-\\frac{\\text{RSS}}{\\text{TSS}}')} · <b>RSE:</b> ${m('\\sqrt{\\frac{\\text{RSS}}{n-2}}')} · <b>y = x² (đối xứng 0):</b> ${m('r=0')}</div>
        <p class="a4-p"><b>Cách làm:</b> B1 tính x̄, ȳ → B2 lập Sₓₓ, Sₓᵧ → B3 ra b₁, b₀ → B4 thay x vào ŷ = b₀ + b₁x để tính phần dư eᵢ = yᵢ − ŷᵢ.</p>
        <div class="a4-t">Cấm ngoại suy xa miền [min x, max x]!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">9. NỀN TẢNG DỮ LIỆU &amp; CODE TUẦN 3 (C1, C3)</h3>
        <p class="a4-p">• <b>Sắp xếp riêng 2 cột:</b> phá vỡ quan hệ cặp của cùng 1 đơn vị! · <b>Ghép 1–nhiều (SV–môn):</b> mỗi hàng là cặp (SV, môn).</p>
        <p class="a4-p">• <b>ggplot tách nhóm đường:</b> thêm <span class="a4-c">group="sensor_id"</span> trong <span class="a4-c">aes()</span> · <b>Số hàng facet:</b> ${m('\\lceil\\text{số mức}/\\text{ncol}\\rceil')}</p>
        <p class="a4-p">• <span class="a4-c">scales="free_y"</span>: 2 ô khác thang trục y → <b>cột bằng nhau ≠ giá trị bằng nhau</b>! · Lọc <span class="a4-c">A &amp; B</span> giữ phần giao.</p>
        <p class="a4-p">• Lọc ngưỡng tiền rồi đếm ≠ đếm rồi lọc số giao dịch · <b>Phản hồi email/thư viện 22h:</b> chỉ KL về đúng nhóm trả lời (tăng n k hết bias!).</p>
        <p class="a4-p">• <b>Tự tương quan (đo lặp cảm biến):</b> cấm dùng ${m('s/\\sqrt n')} vì các dòng k độc lập!</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">10. NHÂN QUẢ &amp; 3 GIẢ ĐỊNH (C19–C20, T12)</h3>
        <p class="a4-p">• <b>SUTVA (k ảnh hưởng chéo):</b> giá ưu đãi cửa hàng A hút khách từ B / đường mới giảm tải đường cũ.</p>
        <p class="a4-p">• <b>Positivity (chồng lấn):</b> vi phạm ngay tại tầng có <b>P(Z=1|X) = 0 hoặc 1</b>!</p>
        <p class="a4-p">• <b>Biến gây nhiễu (Confounder):</b> biến đo trước can thiệp (thu nhập khu phố, độ phì đất, quy mô DN) kéo cả Z lẫn Y → <b>tăng n k hết nhiễu</b>, p&lt;0,05 k chứng minh nhân quả!</p>
        <p class="a4-p">• <b>Gán ngẫu nhiên (nhóm tình nguyện):</b> hỗ trợ nhân quả trong nhóm đó (nội tại), muốn khái quát toàn trường cần chọn mẫu NN (bên ngoài).</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">11. BẢNG TRA NHANH z, t, Φ(z), e⁻λ &amp; MẸO TÍNH TAY</h3>
        <table class="a4-tbl">
          <tr><th>z* 2p</th><th>90%: 1,645</th><th class="rd">95%: 1,96</th><th>98%: 2,326</th><th>99%: 2,58</th></tr>
          <tr><th>z 1p α</th><td>10%: 1,28</td><td class="rd">5%: 1,64</td><td>2,5%: 1,96</td><td>1%: 2,33</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>df</th><th>5</th><th>8</th><th>10</th><th>15</th><th>20</th><th>24</th><th>30</th><th>∞</th></tr>
          <tr><th>t 2p 5%</th><td>2,57</td><td>2,31</td><td>2,23</td><td>2,13</td><td>2,09</td><td>2,06</td><td>2,04</td><td>1,96</td></tr>
          <tr><th>t 1p 5%</th><td>2,02</td><td>1,86</td><td>1,81</td><td>1,75</td><td>1,72</td><td>1,71</td><td>1,70</td><td>1,64</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>z</th><th>0</th><th>0,5</th><th>1,0</th><th>1,28</th><th>1,36</th><th>1,5</th><th>1,64</th><th>1,96</th><th>2,0</th><th>2,58</th></tr>
          <tr><th>Φ(z)</th><td>.50</td><td>.69</td><td>.84</td><td>.90</td><td>.91</td><td>.93</td><td>.95</td><td>.975</td><td>.98</td><td>.995</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>λ</th><th>0,5</th><th>1</th><th>1,5</th><th>2</th><th>2,5</th><th>3</th><th>3,3</th><th>4</th></tr>
          <tr><th>e⁻λ</th><td>.607</td><td>.368</td><td>.223</td><td>.135</td><td>.082</td><td>.050</td><td>.037</td><td>.018</td></tr>
        </table>
        <p class="a4-p"><b>Mẹo tô phiếu đáp số:</b> tối đa 4 chữ số nguyên + 2 chữ số thập phân · <b>Check nhanh:</b> XS ∈ [0; 1], không chia sai mẫu số (đề nói "trong nhóm A" chỉ chia tổng A), ${m('P(X=k)')} Poisson/Binomial luôn tính theo đúng đơn vị đề yêu cầu (% hay số thực)!</p>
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
    document.documentElement.removeAttribute('data-hub-hide-vbar');
    setTimeout(() => { if (ov) ov.hidden = true; }, 180);
  }

  window.XSTK_A4_GK2 = { open, close };
})();
