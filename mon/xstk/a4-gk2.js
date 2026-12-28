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

  /* ============== MẶT 1: CÁCH LÀM TỪNG DẠNG TRỌNG TÂM (T5 → T11) ============== */
  function buildFrontHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">1. CÁCH LÀM XÁC SUẤT & BAYES (T5)</h3>
        <p class="a4-p"><b>Cách làm 3 bước:</b> B1: Giả sử tổng 10.000 người → tách 2 nhóm A / Aᶜ. B2: Đếm số người có dấu hiệu E ở từng nhóm. B3: Chia đúng mẫu số của điều kiện.</p>
        <div class="a4-f"><b>Hợp:</b> ${m('P(A\\cup B)=P(A)+P(B)-P(AB)')} · <b>Bù:</b> ${m('P(\\text{ít nhất 1})=1-P(\\text{0 cái})')}</div>
        <div class="a4-f"><b>Có ĐK:</b> ${m('P(A\\mid B)=\\frac{P(AB)}{P(B)}')} · <b>Toàn phần:</b> ${m('P(E)=P(A)P(E\\mid A)+P(A^c)P(E\\mid A^c)')}</div>
        <div class="a4-f"><b>Bayes:</b> ${m('P(A\\mid E)=\\dfrac{P(A)P(E\\mid A)}{P(A)P(E\\mid A)+P(A^c)P(E\\mid A^c)}')} · ${m('P(A^c\\mid E)=1-P(A\\mid E)')}</div>
        <p class="a4-p"><b>Từ khóa y tế:</b> Nhạy = P(+|Bệnh) · Đặc hiệu = P(−|Khỏe) · Dương giả = P(+|Khỏe) · PPV = P(Bệnh|+)</p>
        <div class="a4-t">Xung khắc: P(AB)=0 (CẤM nhân) · Độc lập: P(AB)=P(A)P(B) · Tỷ lệ nền thấp → dương giả rất nhiều!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">2. CÁCH LÀM BIẾN RỜI RẠC (T6: 6.1–6.3)</h3>
        <p class="a4-p"><b>Cách chọn mô hình 3 giây:</b></p>
        <table class="a4-tbl">
          <tr><th>Dấu hiệu trong đề</th><th>Chọn</th><th>Công thức P(X=k)</th></tr>
          <tr><td>n lần độc lập, có hoàn lại, p k đổi</td><td>Nhị thức B(n,p)</td><td>C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ</td></tr>
          <tr><td>Lô N có K lỗi, rút n K. hoàn lại</td><td>Siêu bội H(N,K,n)</td><td>C(K,k)C(N−K,n−k)/C(N,n)</td></tr>
          <tr><td>TB λ lần / phút, giờ, trang, mét</td><td>Poisson(λ)</td><td>e⁻λ·λᵏ / k!</td></tr>
        </table>
        <p class="a4-p"><b>Bảng PMF↔CDF:</b> Cộng dồn ra ${m('F(k)=P(X\\le k)')} · Lấy ngược ${m('P(X=k)=F(k)-F(k-1)')} · ${m('P(X\\ge k)=1-F(k-1)')}</p>
        <p class="a4-p"><b>Có ĐK (6.3):</b> B1 tính tử P(X=k). B2 tính mẫu P(X≥m) = 1−P(X&lt;m). B3 lấy tử / mẫu (luôn ∈ [0,1]!).</p>
        <div class="a4-f"><b>Mẹo nhanh:</b> ${m('P(X\\ge 1)=1-P(X=0)')} · Poisson: ${m('P(X=0)=e^{-\\lambda},\\;P(X\\ge 1)=1-e^{-\\lambda}')}</div>
        <div class="a4-t">Kiểm tra cuối: mọi xác suất phải nằm trong [0, 1] · Tổng cột PMF = 1 · Đổi khoảng thời gian nhớ nhân λ!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">3. CÁCH LÀM BIẾN LIÊN TỤC, CHUẨN & CLT (T7)</h3>
        <p class="a4-p"><b>Quy trình 4 bước dạng f(x) (7.1):</b> B1 tìm hằng c: giải ${m('\\int f(x)\\,dx=1')}. B2 viết ${m('F(x)=\\int_{-\\infty}^x f(t)\\,dt')} đủ 3 nhánh (0 | giữa | 1). B3 tính P(a≤X≤b) = F(b)−F(a). B4 trung vị: giải F(m)=0,5 (lọc nghiệm trong miền).</p>
        <div class="a4-f"><b>Đều U(a,b):</b> ${m('P(c\\le X\\le d)=\\frac{d-c}{b-a}')} · <b>Kỳ vọng:</b> ${m('E(X)=\\int xf(x)\\,dx,\\;\\text{Var}=E(X^2)-[E(X)]^2')}</div>
        <div class="a4-f"><b>Chuẩn N(μ,σ²) (7.2):</b> B1 đổi ${m('z=\\frac{x-\\mu}{\\sigma}')} · B2 tra ${m('\\Phi(z)')}: trái ${m('\\Phi(z)')}, phải ${m('1-\\Phi(z)')}, giữa ${m('\\Phi(z_b)-\\Phi(z_a)')}</div>
        <p class="a4-p"><b>Cách phân biệt 7.3 (Trung bình mẫu Mₙ):</b></p>
        <div class="a4-f">• Không biết dạng PP (chặn trên): <b>Chebyshev</b> ${m('P(|M_n-\\mu|\\ge h)\\le\\dfrac{\\sigma^2}{nh^2}')}</div>
        <div class="a4-f">• n lớn (≥30, xấp xỉ chuông): <b>CLT</b> ${m('P(M_n\\le c)\\approx\\Phi\\!\\left(\\dfrac{c-\\mu}{\\sigma/\\sqrt n}\\right)')}</div>
        <p class="a4-p"><b>LLN vs CLT:</b> LLN = Mₙ chạy sát về μ · CLT = quanh μ, Mₙ có hình chuông chuẩn (SE = σ/√n).</p>
        <div class="a4-t">Biến liên tục: P(X=x₀)=0 luôn! · Đề cho 1 người: chia σ · Đề hỏi TB n người: chia σ/√n!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">4. CÁCH LÀM BẢNG TẦN SỐ & LÃI LỖ (T8)</h3>
        <p class="a4-p"><b>Bảng tần số (8.1):</b> Cỡ mẫu ${m('n=\\sum f_i')} · TB ${m('\\bar x=\\frac{\\sum x_i f_i}{n}')} · Trung vị: trải đủ n số rồi lấy số giữa (CẤM TB cộng nhãn!). Rút 2 cái k hoàn lại → dùng Siêu bội.</p>
        <p class="a4-p"><b>Lãi lỗ 1 máy → tổng n máy (8.3):</b> B1 lập bảng X (ghi số ÂM cho lỗ). B2 tính ${m('E(X)=\\sum x_i p_i')}, ${m('\\text{Var}(X)=E(X^2)-[E(X)]^2')}.</p>
        <div class="a4-f"><b>Tổng n máy độc lập S:</b> ${m('E(S)=nE(X),\\;\\text{Var}(S)=n\\text{Var}(X),\\;\\text{SD}(S)=\\sqrt n\\,\\text{SD}(X)')}</div>
        <div class="a4-t">SD của tổng n máy chỉ nhân √n (KHÔNG nhân n!) · Var(X−Y)=Var(X)+Var(Y) (CỘNG, không trừ!)</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">5. KHOẢNG TIN CẬY — CI (TUẦN 9)</h3>
        <p class="a4-p"><b>Các bước làm (đủ 4 bước ăn trọn điểm):</b></p>
        <p class="a4-p"><b>B1:</b> Xác định hỏi TB (μ) hay tỷ lệ (p) → đọc từ đề: n, x̄, s (hoặc số đúng k → p̂ = k/n).</p>
        <p class="a4-p"><b>B2:</b> Kiểm ĐK (tỷ lệ: n·p̂ ≥ 10 và n·(1−p̂) ≥ 10) & tính sai số chuẩn SE.</p>
        <p class="a4-p"><b>B3:</b> Tra bảng Mục 13 lấy hệ số t* (dòng df = n−1) hoặc z* (90%:1,645 · 95%:1,96 · 99%:2,576) → tính ME = hệ số × SE.</p>
        <p class="a4-p"><b>B4:</b> Cộng/trừ quanh ước lượng → khoảng [thấp ; cao] rồi ghi câu KL.</p>
        <div class="a4-f"><b>A) Hỏi trung bình μ (không biết σ):</b> ${m('\\bar x \\pm t^* \\cdot \\dfrac{s}{\\sqrt n}')} (ghép cặp: tính hiệu d từng cặp, n = số cặp)</div>
        <div class="a4-f"><b>B) Hỏi tỷ lệ p:</b> ${m('\\hat p \\pm z^* \\sqrt{\\dfrac{\\hat p(1-\\hat p)}{n}}')} · <b>Khoảng bù (1−p):</b> [1−cao ; 1−thấp]</div>
        <div class="a4-f"><b>C) Hỏi số người n tối thiểu (cho sẵn ME):</b> TB ${m('n\\ge\\left(\\frac{z^* s}{\\text{ME}}\\right)^2')} · p ${m('n\\ge\\frac{(z^*)^2\\cdot 0{,}25}{\\text{ME}^2}')} (làm tròn LÊN)</div>
        <p class="a4-p"><b>Mẹo nhanh:</b> Giảm độ rộng 1/2 → tăng n×4 · Tâm = (thấp+cao)/2 · ME = (cao−thấp)/2.</p>
        <p class="a4-p"><b>Câu KL ghi vào bài:</b> "Với độ tin cậy 95%, [trung bình / tỷ lệ thật] nằm trong khoảng [thấp ; cao]."</p>
        <div class="a4-t">Cấm viết "xác suất μ thuộc [a,b] là 95%" · Đúng: 95% khoảng lặp lại chứa μ · CI không sửa được mẫu lệch!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">6. CÁCH LÀM BOOTSTRAP (T10: 10.1–10.2)</h3>
        <p class="a4-p"><b>Cách làm:</b> Chỉ có 1 mẫu cỡ n → rút lại <b>cỡ n, CÓ hoàn lại</b> (repeat=True), tính thống kê θ*, lặp B lần.</p>
        <div class="a4-f"><b>Số dãy có thứ tự:</b> ${m('n^n')} · <b>SE boot:</b> SD của B giá trị θ* · <b>CI đối xứng:</b> ${m('\\hat\\theta\\pm z^*\\text{SE}_{\\text{boot}}')}</div>
        <div class="a4-f"><b>CI phân vị 95%:</b> lấy mốc 2,5% và 97,5% (có thể bất đối xứng) · <b>Bị bỏ sót:</b> ${m('(1-1/n)^n\\approx 0{,}368')}</div>
        <p class="a4-p"><b>Đo lặp (nhiều lượt/người):</b> rút <b>cụm (người)</b> có hoàn lại, giữ nguyên mọi lượt của người đó. Tăng B chỉ giảm nhiễu mô phỏng; tăng n mới giảm sai số mẫu.</p>
        <div class="a4-t">Bootstrap không sửa được mẫu quá nhỏ hoặc thiên lệch!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">7. CÁCH LÀM KIỂM ĐỊNH 6 BƯỚC (T10.3 & T11)</h3>
        <p class="a4-p"><b>Trình bày đủ 6 bước để ăn trọn điểm tự luận:</b></p>
        <p class="a4-p"><b>B1:</b> Gọi tham số thật, đặt H₀ (=) & H₁ (&gt;, &lt;, ≠) <b>TRƯỚC</b> khi nhìn data. <b>B2:</b> Chọn mức α. <b>B3:</b> Kiểm ĐK. <b>B4:</b> Tính thống kê. <b>B5:</b> Tìm p-value hoặc so T*. <b>B6:</b> KL theo ngữ cảnh.</p>
        <table class="a4-tbl">
          <tr><th>Dạng bài</th><th>Thống kê kiểm định</th><th>Bác bỏ H₀ khi</th></tr>
          <tr><td>1 TB (k biết σ)</td><td>t = (x̄−μ₀)/(s/√n), df=n−1</td><td>p≤α hoặc |t|≥t*</td></tr>
          <tr><td>1 tỷ lệ (np₀,nq₀≥10)</td><td class="rd">z = (p̂−p₀)/√(p₀q₀/n)</td><td>p≤α hoặc |z|≥z*</td></tr>
          <tr><td>1 tỷ lệ (n nhỏ, 10.3)</td><td>X~B(n,p₀), đếm k</td><td>P(cực đoan)≤α</td></tr>
        </table>
        <div class="a4-f"><b>p-value:</b> Phải ${m('P(T\\ge T_{qs})')} · Trái ${m('P(T\\le T_{qs})')} · 2p ${m('2P(T\\ge|T_{qs}|)')} · Nhị thức 2p: ${m('\\min(1,2\\min(P_{\\le k},P_{\\ge k}))')}</div>
        <div class="a4-f"><b>Tìm k tối thiểu để bác bỏ (11.2, phải):</b> ${m('k>np_0+z_\\alpha\\sqrt{np_0q_0}')} (làm tròn LÊN)</div>
        <p class="a4-p"><b>Câu KL mẫu:</b> p≤α: "Bác bỏ H₀. Ở mức α, có đủ bằng chứng [H₁ theo ngữ cảnh]." · p&gt;α: "Chưa đủ bằng chứng bác bỏ H₀."</p>
        <div class="a4-t">KĐ tỷ lệ BẮT BUỘC dùng p₀ ở mẫu số (KHÔNG dùng p̂!) · p&gt;α ≠ chứng minh H₀ đúng · p-value ≠ P(H₀ đúng)!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">8. SAI LẦM LOẠI I/II, LỰC & TỔN THẤT (11.3)</h3>
        <table class="a4-tbl">
          <tr><th></th><th>H₀ Đúng</th><th>H₀ Sai (H₁ thật)</th></tr>
          <tr><th>Giữ H₀</th><td>Đúng (1−α)</td><td class="rd">Loại II (β) — BỎ SÓT</td></tr>
          <tr><th>Bác bỏ H₀</th><td class="rd">Loại I (α) — BÁO GIẢ</td><td>Lực = 1−β (BẮT ĐÚNG)</td></tr>
        </table>
        <div class="a4-f"><b>Tổn thất kỳ vọng:</b> ${m('L=N_0\\alpha c_1+N_1\\beta c_2')} (N₀ = số ca H₀ đúng, N₁ = số ca H₀ sai)</div>
        <div class="a4-f"><b>Tính lực TB 1p phải (μ₁&gt;μ₀):</b> B1 ${m('x_c=\\mu_0+z_\\alpha\\frac{\\sigma}{\\sqrt n}')} · B2 ${m('z_1=\\frac{x_c-\\mu_1}{\\sigma/\\sqrt n}')} · B3 ${m('\\text{Pow}=1-\\Phi(z_1)')}</div>
        <p class="a4-p"><b>4 cách tăng lực:</b> n↑ · α↑ (đánh đổi α↑ ⇒ β↓) · |μ₁−μ₀|↑ · σ↓. Mốc z<sub>β</sub>: 80%→0,842 · 90%→1,282 · 95%→1,645.</p>
      </div>
    `;
  }

  /* ============== MẶT 2: NHÂN QUẢ, HỒI QUY, NỀN TẢNG, BẢNG NHỚ, BẢNG TRA & CODE ============== */
  function buildBackHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">9. NHÂN QUẢ & THIẾT KẾ THÍ NGHIỆM (12.2–12.3)</h3>
        <p class="a4-p"><b>Cách làm bài nhận diện 3 giả định nhân quả (bỏ 12.1 ATE/ATT/ATC):</b></p>
        <table class="a4-tbl">
          <tr><th>Dấu hiệu trong đề</th><th>Giả định bị vi phạm</th></tr>
          <tr><td>Tự chọn nhóm / thuốc / lớp học</td><td class="rd">Ignorability (nhiễu ẩn)</td></tr>
          <tr><td>1 tầng tuổi toàn dùng 1 cách (0 người kia)</td><td class="rd">Positivity (thiếu chồng lấn)</td></tr>
          <tr><td>Chia sẻ mẹo / lây bệnh / cạnh tranh giữa người</td><td class="rd">SUTVA (lây chéo)</td></tr>
        </table>
        <p class="a4-p"><b>Phân biệt nhanh:</b> Chọn mẫu ngẫu nhiên → khái quát hóa (hiệu lực bên ngoài). Gán can thiệp ngẫu nhiên → kết luận nhân quả (hiệu lực nội tại). <b>Bắt chéo (crossover):</b> mỗi người thử cả 2 cách, <b>ngẫu nhiên thứ tự</b> (${m('D_i=T_{i,1}-T_{i,2}')}) khử mệt/quen tay.</p>
        <div class="a4-t">K. tuân thủ → phân tích theo nhóm ĐƯỢC GÁN (ITT) · Gán theo cụm → cỡ phân bổ là SỐ CỤM, k phải số SV!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">10. CÁCH LÀM HỒI QUY OLS, R² & RSE (T4, 14.2–14.3)</h3>
        <p class="a4-p"><b>Cách làm 4 bước (bỏ 14.1 KĐ t cho r):</b></p>
        <div class="a4-f">B1: ${m('S_{xx}=\\sum x_i^2-n\\bar x^2,\\;S_{yy}=\\sum y_i^2-n\\bar y^2,\\;S_{xy}=\\sum x_i y_i-n\\bar x\\bar y')}</div>
        <div class="a4-f">B2: ${m('b=\\frac{S_{xy}}{S_{xx}},\\;a=\\bar y-b\\bar x,\\;\\hat y=a+bx')} · ${m('r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}=b\\frac{s_x}{s_y}')}</div>
        <div class="a4-f">B3: ${m('e_i=y_i-\\hat y_i,\\;\\text{RSS}=\\sum e_i^2=S_{yy}(1-r^2),\\;\\text{TSS}=S_{yy}')}</div>
        <div class="a4-f">B4: ${m('R^2=1-\\frac{\\text{RSS}}{\\text{TSS}}')} (= r² OLS đơn) · ${m('\\text{RSE}=\\sqrt{\\frac{\\text{RSS}}{n-2}}')} ⇔ ${m('\\text{RSS}=\\text{RSE}^2(n-2)')}</div>
        <p class="a4-p"><b>Biến giả (4.2):</b> ${m('\\hat y=a+bx+cD')} (D∈{0,1}) → c là mức chênh nhóm D=1 so nhóm D=0. Phần dư OLS: ${m('\\sum e_i=0,\\;\\sum x_i e_i=0')}.</p>
        <p class="a4-p"><b>Đổi đơn vị ${m("y'=py+q, x'=cx+d")}:</b> R² k đổi · ${m("b'=\\frac{p}{c}b")} · ${m("RSS\\times p^2")} · ${m("RSE\\times|p|")} · ${m("r'=\\text{sgn}(cp)r")}.</p>
        <div class="a4-t">r=0 ≠ độc lập (vẫn có thể y=x²) · Tương quan ≠ nhân quả · Khác n: so RSE, cấm so RSS · RMSE chia n, RSE chia n−2!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">11. NỀN TẢNG, MÔ TẢ & BIỂU ĐỒ (T1–T3)</h3>
        <p class="a4-p"><b>Dữ liệu gọn (1.1):</b> 1 hàng = 1 lượt QS; đo lặp khóa = <b>(mã ĐT, lượt)</b>. <b>Gộp TB:</b> ${m('\\sum n_j\\bar x_j/\\sum n_j')} ≠ TB cộng khi nⱼ khác nhau.</p>
        <p class="a4-p"><b>Kiểu biến (1.2):</b> Mã SV/SĐT → <b>Danh nghĩa</b> · Hài lòng 1–5 → <b>Thứ bậc</b> · Đếm → <b>Rời rạc</b> · Đo → <b>Liên tục</b>. 0 ≠ NaN.</p>
        <p class="a4-p"><b>4 khẳng định (1.3):</b> Mô tả (trong mẫu) · Khái quát (cần chọn NN) · Nhân quả (cần gán NN) · Dự đoán. Mẫu tự nguyện → cấm khái quát & nhân quả.</p>
        <div class="a4-f"><b>Mô tả (T2):</b> ${m('s^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}')} · <b>IQR=Q₃−Q₁</b> · <b>Outlier:</b> ngoài ${m('[Q_1-1{,}5\\text{IQR},\\;Q_3+1{,}5\\text{IQR}]')}</div>
        <p class="a4-p"><b>Lệch phải:</b> x̄ &gt; Me &gt; Mo · <b>Lệch trái:</b> x̄ &lt; Me &lt; Mo · Có outlier dùng <b>Me & IQR</b>. Biểu đồ cột: cắt trục tung làm phóng đại tỷ lệ (h<sub>thấy</sub> = y − h).</p>
        <div class="a4-t">Y=aX+b: s_y=|a|s_x, Var_y=a²Var_x (cộng b k đổi độ phân tán) · df.dtypes là kiểu lưu trữ, k phải vai trò TK!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">12. BẢNG NHỚ NHANH E(X) & Var(X) (KHỎI HỌC VẸT)</h3>
        <table class="a4-tbl">
          <tr><th>Phân phối</th><th>E(X)</th><th>Var(X)</th><th>Mẹo nhớ 1 giây</th></tr>
          <tr><td>Nhị thức B(n,p)</td><td>np</td><td>np(1−p)</td><td>Thêm nhân tỷ lệ thua</td></tr>
          <tr><td>Poisson(λ)</td><td>λ</td><td>λ</td><td>Kỳ vọng = Phương sai!</td></tr>
          <tr><td>Đều U(a,b)</td><td>(a+b)/2</td><td>(b−a)²/12</td><td>Điểm giữa; độ dài²/12</td></tr>
          <tr><td>Chuẩn N(μ,σ²)</td><td>μ</td><td>σ²</td><td>Đọc thẳng trong ngoặc</td></tr>
          <tr><td>TB mẫu Mₙ</td><td>μ</td><td>σ²/n</td><td>Giữ TB, chia n</td></tr>
        </table>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">13. BẢNG TRA Z, t, Φ(z), e⁻λ & HẰNG SỐ</h3>
        <table class="a4-tbl">
          <tr><th>KTC 2p</th><th>80%</th><th>90%</th><th>95%</th><th>98%</th><th>99%</th><th>99,9%</th></tr>
          <tr><th>z<sub>α/2</sub></th><td>1,282</td><td>1,645</td><td class="rd">1,960</td><td>2,326</td><td>2,576</td><td>3,291</td></tr>
          <tr><th>1p α</th><td>20%:0,842</td><td>10%:1,282</td><td class="rd">5%:1,645</td><td>2,5%:1,96</td><td>1%:2,326</td><td>0,5%:2,576</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>df</th><th>5</th><th>8</th><th>10</th><th>12</th><th>15</th><th>20</th><th>24</th><th>30</th><th>60</th><th>∞</th></tr>
          <tr><th>t 2p 10%</th><td>2,015</td><td>1,860</td><td>1,812</td><td>1,782</td><td>1,753</td><td>1,725</td><td>1,711</td><td>1,697</td><td>1,671</td><td>1,645</td></tr>
          <tr><th>t 2p 5%</th><td>2,571</td><td>2,306</td><td>2,228</td><td>2,179</td><td>2,131</td><td>2,086</td><td>2,064</td><td>2,042</td><td>2,000</td><td>1,960</td></tr>
          <tr><th>t 2p 1%</th><td>4,032</td><td>3,355</td><td>3,169</td><td>3,055</td><td>2,947</td><td>2,845</td><td>2,797</td><td>2,750</td><td>2,660</td><td>2,576</td></tr>
          <tr><th>t 1p 5%</th><td>2,015</td><td>1,860</td><td>1,812</td><td>1,782</td><td>1,753</td><td>1,725</td><td>1,711</td><td>1,697</td><td>1,671</td><td>1,645</td></tr>
          <tr><th>t 1p 1%</th><td>3,365</td><td>2,896</td><td>2,764</td><td>2,681</td><td>2,602</td><td>2,528</td><td>2,492</td><td>2,457</td><td>2,390</td><td>2,326</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>z</th><th>0</th><th>0,25</th><th>0,5</th><th>0,75</th><th>1,0</th><th>1,28</th><th>1,5</th><th>1,645</th><th>1,96</th><th>2,0</th><th>2,33</th><th>2,58</th><th>3,0</th></tr>
          <tr><th>Φ(z)</th><td>.500</td><td>.599</td><td>.691</td><td>.773</td><td>.841</td><td>.900</td><td>.933</td><td>.950</td><td>.975</td><td>.977</td><td>.990</td><td>.995</td><td>.999</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>λ</th><th>0,5</th><th>1</th><th>1,5</th><th>2</th><th>2,5</th><th>3</th><th>4</th><th>5</th></tr>
          <tr><th>e⁻λ</th><td>0,607</td><td>0,368</td><td>0,223</td><td>0,135</td><td>0,082</td><td>0,050</td><td>0,018</td><td>0,007</td></tr>
        </table>
        <p class="a4-p">${m('\\Phi(-z)=1-\\Phi(z)')} · ${m('\\sqrt2=1{,}414,\\;\\sqrt3=1{,}732,\\;\\sqrt5=2{,}236,\\;\\sqrt{10}=3{,}162,\\;\\ln2=0{,}693,\\;\\ln3=1{,}099')}</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">14. GIẢI MÃ KÝ HIỆU & MẸO PHÂN BIỆT 1 GIÂY</h3>
        <p class="a4-p">• <b>x̄</b> = TB mẫu · <b>μ</b> = TB thật tổng thể · <b>s</b> = ĐLC mẫu · <b>σ</b> = ĐLC tổng thể · <b>n</b> = số mẫu</p>
        <p class="a4-p">• <b>p̂</b> = tỷ lệ mẫu (số đúng/n) · <b>p₀</b> = tỷ lệ giả định trong H₀ · <b>ME</b> = phần đứng sau dấu ±</p>
        <p class="a4-p">• <b>t*, z*</b> = hệ số tra bảng Mục 13 · <b>df</b> = bậc tự do (n−1 cho TB; n−2 cho hồi quy OLS)</p>
        <p class="a4-p">• <b>KTC p</b> dùng p̂ · <b>Kiểm định z tỷ lệ</b> dùng p₀ ở mẫu số! · <b>sf(k)</b> là &gt;, <b>cdf(k)</b> là ≤!</p>
        <p class="a4-p">• <b>RSE</b> chia n−2 · <b>RMSE</b> chia n · <b>PS mẫu s²</b> chia n−1 · Mọi xác suất & p-value ∈ [0, 1]!</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">15. PYTHON / PANDAS / SCIPY (CH.3–4)</h3>
        <p class="a4-p"><span class="a4-c">df.shape</span> → (số hàng, số cột) bảng</p>
        <p class="a4-p"><span class="a4-c">df.dtypes</span> → kiểu lưu trữ (k phải vai trò TK)</p>
        <p class="a4-p"><span class="a4-c">df.isna().sum()</span> → đếm ô thiếu NaN từng cột</p>
        <p class="a4-p"><span class="a4-c">df['x'].value_counts(normalize=True)</span> → tỷ lệ từng mức</p>
        <p class="a4-p"><span class="a4-c">pd.crosstab(a,b,margins=True)</span> → bảng chéo 2 biến + tổng</p>
        <p class="a4-p"><span class="a4-c">df.groupby('g')['y'].agg(['count','mean','std'])</span> → n, TB, ĐLC theo nhóm</p>
        <p class="a4-p"><span class="a4-c">s.quantile([.25,.75])</span> → Q₁, Q₃ (→ IQR = Q₃−Q₁)</p>
        <p class="a4-p"><span class="a4-c">s.std(ddof=1) / s.var(ddof=1)</span> → ĐLC & PS mẫu (n−1)</p>
        <p class="a4-p"><span class="a4-c">np.average(v, weights=w)</span> → TB có trọng số</p>
        <p class="a4-p"><span class="a4-c">np.corrcoef(x,y)[0,1]</span> / <span class="a4-c">df.x.corr(df.y)</span> → tương quan r</p>
        <p class="a4-p"><span class="a4-c">b,a = np.polyfit(x,y,1)</span> → OLS ŷ=a+bx (<b>b trước, a sau!</b>)</p>
        <p class="a4-p"><span class="a4-c">((y-pred)**2).sum()</span> → RSS · <span class="a4-c">((y-y.mean())**2).sum()</span> → TSS</p>
        <p class="a4-p"><span class="a4-c">np.sqrt(rss/(len(y)-2))</span> → RSE</p>
        <p class="a4-p"><span class="a4-c">binom.pmf(k,n,p) / cdf(k,n,p) / sf(k-1,n,p)</span> → P(=k)/P(≤k)/P(≥k)</p>
        <p class="a4-p"><span class="a4-c">hypergeom.pmf(k,N,K,n)</span> → siêu bội (rút k hoàn lại)</p>
        <p class="a4-p"><span class="a4-c">poisson.pmf/cdf/sf(k-1,lam)</span> → Poisson</p>
        <p class="a4-p"><span class="a4-c">norm.cdf(x,mu,sig) / sf(x,mu,sig) / ppf(q)</span> → chuẩn (dùng σ)</p>
        <p class="a4-p"><span class="a4-c">t.sf(T,df) / 2*t.sf(abs(T),df) / t.ppf(1-a/2,df)</span> → p & t*</p>
        <p class="a4-p"><span class="a4-c">rng.choice(x,size=n,replace=True)</span> → bootstrap (có hoàn lại)</p>
        <p class="a4-p"><span class="a4-c">df.loc[df.index.repeat(df.f),['x','y']].corr()</span> → bung bảng tần số</p>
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
