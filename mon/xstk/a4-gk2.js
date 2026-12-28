/* ==========================================================================
   Tờ A4 GK2 (MAT1052) — CHỈ 2 MÀU MỰC XANH/ĐỎ TRÊN GIẤY TRẮNG TRƠN
   Bám sát giới hạn GK2: T1–T12 (bỏ 12.1) & T14 (bỏ 14.1), code Ch.3–4
   ========================================================================== */
(() => {
  'use strict';

  const m = tex => {
    try {
      return window.temml ? window.temml.renderToString(tex, { displayMode: false, throwOnError: false }) : tex;
    } catch { return tex; }
  };

  /* ============== MẶT 1: KTC, BOOTSTRAP, KIỂM ĐỊNH, LỰC, NHÂN QUẢ, HỒI QUY ============== */
  function buildFrontHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">1. KHOẢNG TIN CẬY (T9: 9.1–9.3)</h3>
        <div class="a4-f"><b>TB (σ chưa biết, df=n−1):</b> ${m('\\bar x \\pm t_{\\alpha/2,\\,n-1}\\dfrac{s}{\\sqrt n}')} · biết ${m('\\sigma')}: ${m('\\bar x \\pm z_{\\alpha/2}\\dfrac{\\sigma}{\\sqrt n}')}</div>
        <div class="a4-f"><b>Ghép cặp (Dᵢ=Xᵢ−Yᵢ, df=n−1):</b> ${m('\\bar d \\pm t_{\\alpha/2,\\,n-1}\\dfrac{s_D}{\\sqrt n}')} (n = số cặp, ≠2n)</div>
        <div class="a4-f"><b>Tỷ lệ (ĐK ${m('n\\hat p\\ge 10,\\;n(1-\\hat p)\\ge 10')}):</b> ${m('\\hat p \\pm z_{\\alpha/2}\\sqrt{\\dfrac{\\hat p(1-\\hat p)}{n}}')} · SE max khi ${m('\\hat p=0{,}5')} (${m('0{,}5/\\sqrt n')})</div>
        <div class="a4-f"><b>Biên sai số & cỡ mẫu:</b> ${m('E = t^*\\text{SE},\\;W=2E')} · TB: ${m('n\\ge\\left(\\dfrac{z^* s}{E}\\right)^2')} · p: ${m('n\\ge\\dfrac{(z^*)^2\\hat p\\hat q}{E^2}')} · an toàn: ${m('0{,}25')}</div>
        <p class="a4-p"><b>1 phía:</b> cận dưới ${m('\\bar x - t_{\\alpha,n-1}\\text{SE}')} · cận trên ${m('\\bar x + t_{\\alpha,n-1}\\text{SE}')}</p>
        <p class="a4-p"><b>Độ rộng W:</b> ${m('n\\times 4\\Rightarrow W/2')} · ${m('n\\times 9\\Rightarrow W/3')} · TC${m('\\uparrow\\Rightarrow W\\uparrow')} · ${m('s\\uparrow\\Rightarrow W\\uparrow')} · ${m('\\text{CI}_{99\\%}\\supset\\text{CI}_{95\\%}\\supset\\text{CI}_{90\\%}')}</p>
        <p class="a4-p"><b>Liên hệ KĐ 2p:</b> ${m('\\mu_0\\notin\\text{CI}_{1-\\alpha}\\iff')} bác bỏ ${m('H_0:\\mu=\\mu_0')} ở mức ${m('\\alpha')} (2p) · đổi ${m('y=ax+b\\;(a>0)')}: ${m('[aL+b,\\;aU+b]')}</p>
        <div class="a4-t">KTC 95% ≠ P(μ∈[a,b])=95% · Đúng: 95% khoảng lặp lại chứa μ · KTC KHÔNG cứu được bias khi n lớn!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">2. BOOTSTRAP (T10: 10.1–10.2)</h3>
        <p class="a4-p">Rút từ mẫu gốc: <b>cỡ n, CÓ hoàn lại</b> (repeat=True), tính ${m('\\theta^*')}, lặp B lần (B≈1000–10000)</p>
        <div class="a4-f"><b>SE boot:</b> ${m('\\text{SE}_B=\\sqrt{\\dfrac{1}{B-1}\\sum(\\theta_b^*-\\bar\\theta^*)^2}')} · <b>Bias:</b> ${m('\\bar\\theta^*-\\hat\\theta')} · <b>TB boot:</b> ${m('E(\\bar\\theta^*)\\approx\\hat\\theta')} (≠${m('\\mu')})</div>
        <div class="a4-f"><b>CI phân vị:</b> ${m('[q_{\\alpha/2},\\;q_{1-\\alpha/2}]')} (95%: 2,5%–97,5%) · chỉ số: ${m('0{,}025(B-1),\\;0{,}975(B-1)')}</div>
        <div class="a4-f"><b>CI chuẩn:</b> ${m('\\hat\\theta\\pm z_{\\alpha/2}\\text{SE}_B')} · <b>CI đảo (basic):</b> ${m('[2\\hat\\theta-q_{1-\\alpha/2},\\;2\\hat\\theta-q_{\\alpha/2}]')}</div>
        <p class="a4-p"><b>Theo cụm (đo lặp):</b> rút <b>cụm (người/máy/lớp)</b> có hoàn lại, giữ NGUYÊN mọi lượt đo của cụm</p>
        <p class="a4-p"><b>2 nhóm độc lập:</b> resample riêng nhóm 1 (${m('n_1')}) và nhóm 2 (${m('n_2')}), tính ${m('\\bar x_1^*-\\bar x_2^*')}</p>
        <p class="a4-p"><b>XS bị bỏ sót mỗi lần boot:</b> ${m('(1-1/n)^n\\approx e^{-1}\\approx 0{,}368')} → ~63,2% pt gốc xuất hiện</p>
        <p class="a4-p"><b>2 nguồn sai số:</b> tăng <b>B</b> chỉ giảm nhiễu mô phỏng Monte Carlo · tăng <b>n</b> mới giảm sai số chọn mẫu</p>
        <div class="a4-t">Không sửa được mẫu lệch/quá nhỏ · Phân vị có thể bất đối xứng · Cấm bốc size&lt;n · Cấm xáo trộn giữa các cụm!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">3. CHỌN PHÉP KIỂM ĐỊNH & 6 BƯỚC (T10–T11)</h3>
        <p class="a4-p"><b>B1:</b> Chọn ${m('H_0')} (=) & ${m('H_1')} (1p/2p) <b>TRƯỚC</b> khi xem data · <b>B2:</b> ${m('\\alpha')} · <b>B3:</b> ĐK · <b>B4:</b> T · <b>B5:</b> p/${m('T^*')} · <b>B6:</b> KL ngữ cảnh</p>
        <table class="a4-tbl">
          <tr><th>Bài toán</th><th>ĐK</th><th>Thống kê</th><th>df</th></tr>
          <tr><td>1 TB (biết σ)</td><td>Chuẩn / n≥30</td><td>z=(x̄−μ₀)/(σ/√n)</td><td>∞</td></tr>
          <tr><td>1 TB (k biết σ)</td><td>Chuẩn / n≥30</td><td>t=(x̄−μ₀)/(s/√n)</td><td>n−1</td></tr>
          <tr><td>Ghép cặp (Dᵢ)</td><td>n cặp ĐL</td><td>t=d̄/(s_D/√n)</td><td>n−1</td></tr>
          <tr><td>1 tỷ lệ (n lớn)</td><td class="rd">np₀, nq₀≥10</td><td class="rd">z=(p̂−p₀)/√(p₀q₀/n)</td><td>∞</td></tr>
          <tr><td>1 tỷ lệ (n nhỏ)</td><td>X~B(n,p₀)</td><td>đếm k trực tiếp</td><td>—</td></tr>
        </table>
        <div class="a4-f"><b>p-value:</b> ${m('P(\\text{cực đoan như/hơn } T_{\\text{mẫu}}\\mid H_0\\text{ đúng})')} · ${m('p\\le\\alpha\\Rightarrow')} Bác bỏ ${m('H_0')}</div>
        <div class="a4-f">Phải (${m('>')}): ${m('P(T\\ge T_{\\text{qs}})')} · Trái (${m('<')}): ${m('P(T\\le T_{\\text{qs}})')} · 2p (${m('\\ne')}): ${m('2P(T\\ge|T_{\\text{qs}}|)')}</div>
        <p class="a4-p"><b>Đọc p-value k máy tính:</b> kẹp ${m('|t|')} giữa 2 cột bảng t (vd ${m('2{,}064<2{,}4<2{,}797\\Rightarrow 0{,}01<p<0{,}05')})</p>
        <p class="a4-p"><b>So 1p vs 2p:</b> cùng ${m('T_{\\text{qs}}')}: ${m('p_{2p}=2p_{1p}')} · ${m('T^*_{2p}>T^*_{1p}')} → 2p khó bác bỏ hơn</p>
        <p class="a4-p"><b>Mẫu viết TL:</b> KTC: "Với TC (1−α), [tham số] thuộc [L;U]" · KĐ: "Vì p≤α (hoặc |T|≥T*), bác bỏ H₀ → có đủ bằng chứng [H₁ theo ngữ cảnh]" · p&gt;α: "Chưa đủ bằng chứng bác bỏ H₀"</p>
        <div class="a4-t">p-value ≠ P(H₀ đúng) · p&gt;α ≠ chứng minh H₀ đúng · Cấm đổi 1p↔2p sau khi thấy dữ liệu!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">4. NHỊ THỨC (10.3), t-TEST (11.1), z-TEST (11.2)</h3>
        <div class="a4-f"><b>Nhị thức (10.3), ${m('X\\sim B(n,p_0)')}:</b> Trái ${m('P(X\\le k)=\\sum_{i=0}^k\\binom{n}{i}p_0^i q_0^{n-i}')} · Phải ${m('P(X\\ge k)=1-P(X\\le k-1)')}</div>
        <div class="a4-f">2p (${m('p\\ne p_0')}): ${m('\\min\\{1,\\;2\\min(P(X\\le k),\\;P(X\\ge k))\\}')} · <b>Đuôi phải nhớ trừ 1:</b> sf(k−1)!</div>
        <div class="a4-f"><b>t-test (11.1, df=n−1):</b> ${m('t=\\dfrac{\\bar x-\\mu_0}{s/\\sqrt n}')} · bác bỏ phải: ${m('\\bar x>\\mu_0+t_{\\alpha,n-1}\\dfrac{s}{\\sqrt n}')} · 2p: ${m('|\\bar x-\\mu_0|>t_{\\alpha/2,n-1}\\dfrac{s}{\\sqrt n}')}</div>
        <div class="a4-f"><b>Tìm n (từ hiệu ứng ${m('\\delta=|\\bar x-\\mu_0|')}):</b> ${m('n\\ge\\left(\\dfrac{t^* s}{\\delta}\\right)^2')} (tính lặp với df=n−1)</div>
        <div class="a4-f"><b>z-test tỷ lệ (11.2):</b> ${m('z=\\dfrac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}=\\dfrac{k-np_0}{\\sqrt{np_0(1-p_0)}}')}</div>
        <div class="a4-f"><b>k bác bỏ (phải):</b> ${m('k>np_0+z_\\alpha\\sqrt{np_0 q_0}')} (tròn LÊN) · <b>(trái):</b> ${m('k<np_0-z_\\alpha\\sqrt{np_0 q_0}')} (tròn XUỐNG)</div>
        <div class="a4-t">KTC p dùng p̂ · KĐ z tỷ lệ BẮT BUỘC dùng p₀ ở mẫu số!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">5. SAI LẦM LOẠI I/II & LỰC KIỂM ĐỊNH (11.3)</h3>
        <table class="a4-tbl">
          <tr><th></th><th>H₀ Đúng</th><th>H₀ Sai (H₁)</th></tr>
          <tr><th>K. bác bỏ</th><td>Đúng (1−α)</td><td class="rd">Loại II (β) sót</td></tr>
          <tr><th>Bác bỏ</th><td class="rd">Loại I (α) giả</td><td>Lực (1−β)</td></tr>
        </table>
        <div class="a4-f"><b>Tổn thất kỳ vọng:</b> ${m('L=N_0\\alpha c_1+N_1\\beta c_2')} · ${m('N_0=N(1-\\pi),\\;N_1=N\\pi')} · <b>β mô phỏng:</b> tỷ lệ k báo động khi H₁ đúng</div>
        <div class="a4-f"><b>Lực TB 1p phải (${m('\\mu_1>\\mu_0')}):</b> ${m('x_c=\\mu_0+z_\\alpha\\frac{\\sigma}{\\sqrt n}')} → ${m('z_1=\\frac{x_c-\\mu_1}{\\sigma/\\sqrt n}')} → ${m('\\text{Pow}=1-\\Phi(z_1)=\\Phi\\!\\left(\\frac{\\mu_1-\\mu_0}{\\sigma/\\sqrt n}-z_\\alpha\\right)')}</div>
        <div class="a4-f"><b>Lực TB 1p trái (${m('\\mu_1<\\mu_0')}):</b> ${m('x_c=\\mu_0-z_\\alpha\\frac{\\sigma}{\\sqrt n}')} → ${m('\\text{Pow}=\\Phi\\!\\left(\\frac{x_c-\\mu_1}{\\sigma/\\sqrt n}\\right)')}</div>
        <div class="a4-f"><b>Lực TB 2p:</b> ${m('x_\\pm=\\mu_0\\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt n}')} → ${m('\\text{Pow}=1-\\Phi\\!\\left(\\frac{x_+-\\mu_1}{\\sigma/\\sqrt n}\\right)+\\Phi\\!\\left(\\frac{x_--\\mu_1}{\\sigma/\\sqrt n}\\right)')}</div>
        <div class="a4-f"><b>Lực TỶ LỆ 1p phải (${m('p_1>p_0')}):</b> ${m('p_c=p_0+z_\\alpha\\sqrt{\\frac{p_0q_0}{n}}')} → ${m('\\text{Pow}=1-\\Phi\\!\\left(\\frac{p_c-p_1}{\\sqrt{p_1q_1/n}}\\right)')}</div>
        <div class="a4-f"><b>Cỡ mẫu lực ${m('1-\\beta')}:</b> TB ${m('n\\ge\\left(\\dfrac{(z_{\\alpha(\\text{hoặc }\\alpha/2)}+z_\\beta)\\sigma}{\\mu_1-\\mu_0}\\right)^2')} · p ${m('n\\ge\\left(\\dfrac{z_\\alpha\\sqrt{p_0q_0}+z_\\beta\\sqrt{p_1q_1}}{p_1-p_0}\\right)^2')}</div>
        <p class="a4-p"><b>Mốc z<sub>β</sub>:</b> 80%→0,842 · 85%→1,036 · 90%→1,282 · 95%→1,645 · 99%→2,326</p>
        <p class="a4-p"><b>4 yếu tố TĂNG lực:</b> ${m('n\\uparrow')} · ${m('\\alpha\\uparrow')} (đánh đổi ${m('\\alpha\\uparrow\\Rightarrow\\beta\\downarrow')}) · ${m('|\\mu_1-\\mu_0|\\uparrow')} · ${m('\\sigma\\downarrow')}</p>
        <div class="a4-t">Chưa bác bỏ H₀ khi lực thấp → vô nghĩa! · Ý nghĩa TK (p nhỏ) ≠ ý nghĩa thực tế (δ lớn)!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">6. NHÂN QUẢ & THIẾT KẾ THÍ NGHIỆM (12.2–12.3)</h3>
        <p class="a4-p"><b>Positivity (Chồng lấn):</b> ${m('0<P(Z=1\\mid X=x)<1')} ở mọi tầng X · <b>Ignorability (K. nhiễu ẩn):</b> ${m('(Y(1),Y(0))\\perp Z\\mid X')}</p>
        <p class="a4-p"><b>SUTVA (K. lây chéo):</b> điều trị ổn định, kết quả người i k bị ảnh hưởng bởi người j (k chia sẻ thuốc/mẹo)</p>
        <table class="a4-tbl">
          <tr><th>Dấu hiệu trong đề</th><th>Bị vi phạm / Kết luận</th></tr>
          <tr><td>Tự chọn nhóm/lớp/thuốc</td><td class="rd">Ignorability (nhiễu ẩn)</td></tr>
          <tr><td>1 tầng tuổi toàn 1 thuốc (0 người kia)</td><td class="rd">Positivity (thiếu chồng lấn)</td></tr>
          <tr><td>Nhắn mẹo / lây bệnh / cạnh tranh</td><td class="rd">SUTVA (lây chéo)</td></tr>
          <tr><td>Chọn mẫu ngẫu nhiên từ tổng thể</td><td>Khái quát hóa (bên ngoài)</td></tr>
          <tr><td>Gán can thiệp ngẫu nhiên</td><td>Nhân quả (nội tại)</td></tr>
        </table>
        <p class="a4-p"><b>Gán NN:</b> cân bằng biến nền đo được & chưa đo <b>theo kỳ vọng</b> (1 mẫu nhỏ vẫn có thể lệch)</p>
        <p class="a4-p"><b>Bắt chéo (crossover):</b> mỗi người làm 2 cách, <b>ngẫu nhiên hóa thứ tự</b> (${m('D_i=T_{i,1}-T_{i,2}')}) khử mệt/quen tay</p>
        <p class="a4-p"><b>K. tuân thủ (bảng 2×2 được gán × thực dùng):</b> phân tích theo <b>ĐƯỢC GÁN</b> (ITT) giữ cân bằng NN</p>
        <p class="a4-p"><b>Gán theo cụm (lớp/khoa):</b> số đơn vị phân bổ = <b>số cụm</b>, KHÔNG phải tổng số SV</p>
        <div class="a4-t">1 tầng mẫu nhỏ toàn cùng 1 nhóm chưa đủ bác bỏ tổng thể mất Positivity · Gán đến sớm / luôn A→B mất tính NN!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">7. TƯƠNG QUAN & HỒI QUY OLS (T4, 14.2–14.3)</h3>
        <div class="a4-f">${m('S_{xx}=\\sum(x_i-\\bar x)^2=\\sum x_i^2-n\\bar x^2')} · ${m('S_{yy}=\\sum y_i^2-n\\bar y^2')} · ${m('S_{xy}=\\sum x_i y_i-n\\bar x\\bar y')}</div>
        <div class="a4-f">${m('r=\\dfrac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}=\\dfrac{\\text{Cov}(x,y)}{s_x s_y}=b\\dfrac{s_x}{s_y}')} · ${m('b=\\dfrac{S_{xy}}{S_{xx}}=r\\dfrac{s_y}{s_x}')} · ${m('a=\\bar y-b\\bar x')}</div>
        <p class="a4-p"><b>Đường OLS:</b> ${m('\\hat y=a+bx')} luôn qua ${m('(\\bar x,\\bar y)')} · phần dư ${m('e_i=y_i-\\hat y_i')}: ${m('\\sum e_i=0,\\;\\sum x_i e_i=0,\\;\\sum\\hat y_i e_i=0')}</p>
        <div class="a4-f"><b>Phân tách:</b> ${m('\\text{TSS}=\\text{ESS}+\\text{RSS}')} · ${m('\\text{TSS}=S_{yy}')} · ${m('\\text{ESS}=b\\,S_{xy}=b^2 S_{xx}')} · ${m('\\text{RSS}=S_{yy}-b\\,S_{xy}=S_{yy}(1-r^2)')}</div>
        <div class="a4-f">${m('R^2=1-\\dfrac{\\text{RSS}}{\\text{TSS}}=\\dfrac{\\text{ESS}}{\\text{TSS}}=r^2')} (OLS đơn) · ${m('\\text{RSE}=\\sqrt{\\dfrac{\\text{RSS}}{n-2}}')} ⇔ ${m('\\text{RSS}=\\text{RSE}^2(n-2)')}</div>
        <div class="a4-f">${m('\\text{MSE}=\\text{RSS}/n')} · ${m('\\text{RMSE}=\\sqrt{\\text{RSS}/n}')} (khác RSE chia n−2!) · Khôi phục ${m('s_y=|b|s_x/|r|')}</div>
        <p class="a4-p"><b>Đổi ĐV ${m("x'=cx+d,\\;y'=py+q")}:</b> ${m("r'=\\text{sgn}(cp)r")} · ${m("b'=\\frac{p}{c}b")} · ${m("RSS,TSS\\times p^2")} · ${m("RSE\\times|p|")} · <b>R² k đổi</b></p>
        <p class="a4-p"><b>Độ mạnh |r|:</b> &lt;0,3 yếu · 0,3–0,7 TB · &gt;0,7 mạnh · <b>Đọc b:</b> x tăng 1 ĐV → y <b>dự đoán/TB</b> đổi b ĐV</p>
        <p class="a4-p"><b>Đồ thị phần dư:</b> ngẫu nhiên quanh 0 → tốt · hình cong U → phi tuyến · hình quạt → phương sai k đều</p>
        <p class="a4-p"><b>Điểm ngoại lai / đòn bẩy:</b> x xa ${m('\\bar x')} kéo mạnh đường OLS (đổi b, r) · <b>Hồi quy về TB:</b> đo cực đoan lần 1 lần 2 tự gần TB</p>
        <div class="a4-t">r=0 ≠ độc lập (vẫn có thể y=x²) · Tương quan ≠ nhân quả · Cấm ngoại suy xa [min x, max x] · Khác n: so RSE, cấm so RSS!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">8. QUY ĐỔI & CÔNG THỨC TẮT HAY GẶP</h3>
        <p class="a4-p"><b>Biết n, x̄, sₓ:</b> ${m('\\sum x_i=n\\bar x')} · ${m('\\sum x_i^2=(n-1)s_x^2+n\\bar x^2')} · <b>df:</b> 1 TB/cặp → n−1; OLS/RSE → n−2</p>
        <p class="a4-p"><b>Mẫu số SE:</b> TB ${m('s/\\sqrt n')} · KTC p ${m('\\sqrt{\\hat p\\hat q/n}')} · KĐ p ${m('\\sqrt{p_0 q_0/n}')} · CLT ${m('\\bar X')}: ${m('\\sigma/\\sqrt n')} · Tổng ${m('S_n')}: ${m('\\sigma\\sqrt n')}</p>
        <p class="a4-p"><b>Gộp tỷ lệ:</b> ${m('\\hat p_{\\text{gộp}}=\\sum k_i/\\sum n_i')} (cấm TB cộng khi ${m('n_i')} khác nhau) · <b>Gộp TB:</b> ${m('\\sum n_i\\bar x_i/\\sum n_i')}</p>
        <p class="a4-p"><b>Sai số dự đoán hằng c:</b> ${m('E[(X-c)^2]')} min tại ${m('c=E(X)')} (=Var) · ${m('E[|X-c|]')} min tại ${m('c=\\text{Median}')}</p>
        <p class="a4-p"><b>Tăng n làm |T| tăng:</b> ${m('|T|\\propto\\sqrt n')} → p-value giảm · <b>2 điểm trên OLS:</b> ${m('b=(y_1-\\bar y)/(x_1-\\bar x)')}</p>
      </div>
    `;
  }

  /* ============== MẶT 2: NỀN TẢNG, MÔ TẢ, XÁC SUẤT, PP, CLT, BẢNG TRA, PYTHON GIẢI THÍCH ============== */
  function buildBackHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">9. DỮ LIỆU GỌN & 4 KHẲNG ĐỊNH (T1)</h3>
        <p class="a4-p"><b>Tidy (1.1):</b> 1 hàng = 1 đơn vị QS, 1 cột = 1 biến · <b>Đo lặp:</b> khóa duy nhất = <b>(mã ĐT, lượt/ĐK)</b> · ${m('N=\\sum n_i')} thực tế</p>
        <div class="a4-f">${m('\\bar x_{\\text{gộp}}=\\dfrac{\\sum_j n_j\\bar x_j}{\\sum_j n_j}')} ≠ ${m('\\bar x_{\\text{đều}}=\\dfrac{1}{k}\\sum_{j=1}^k\\bar x_j')}</div>
        <p class="a4-p"><b>Kiểu biến (1.2):</b> Danh nghĩa (k thứ tự: <b>mã SV, SĐT, ZIP</b>) · Thứ bậc · Rời rạc (đếm) · Liên tục (đo)</p>
        <p class="a4-p"><b>Phân loại→${m('\\hat p')} · Định lượng→${m('\\bar x')} · 0 ≠ NaN</b> (bỏ NaN gây lệch mẫu)</p>
        <p class="a4-p"><b>4 khẳng định (1.3):</b> Mô tả (trong bảng) · Khái quát (cần chọn mẫu NN) · Liên hệ · Nhân quả (cần gán NN) · Dự đoán</p>
        <div class="a4-t">Mẫu tự nguyện → cấm khái quát & nhân quả · df.dtypes là kiểu lưu trữ (int64), k phải vai trò TK · df.head() k đại diện bảng!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">10. MÔ TẢ & ĐỌC BIỂU ĐỒ (T2–T3)</h3>
        <div class="a4-f">${m('\\bar x=\\frac{1}{n}\\sum x_i')} · ${m('s^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}=\\frac{\\sum x_i^2-n\\bar x^2}{n-1}')} · ${m('\\sigma^2=\\frac{\\sum(x_i-\\mu)^2}{N}')}</div>
        <div class="a4-f"><b>Tần số:</b> ${m('\\bar x=\\frac{\\sum f_i x_i}{N}')} · ${m('s^2=\\frac{\\sum f_i x_i^2-N\\bar x^2}{N-1}')} (${m('N=\\sum f_i')}) · <b>CV</b>=${m('s/|\\bar x|')}</div>
        <div class="a4-f"><b>Me:</b> lẻ ${m('x_{(n+1)/2}')}; chẵn ${m('(x_{n/2}+x_{n/2+1})/2')} · <b>IQR=Q₃−Q₁</b> · <b>Outlier:</b> ngoài ${m('[Q_1-1{,}5\\text{IQR},\\;Q_3+1{,}5\\text{IQR}]')} (xa: 3 IQR)</div>
        <p class="a4-p"><b>Độ lệch:</b> phải ${m('\\bar x>Me>Mo')} · trái ${m('\\bar x<Me<Mo')} · đối xứng ${m('\\bar x\\approx Me')} · có outlier dùng <b>Me & IQR</b></p>
        <div class="a4-f"><b>${m('Y=aX+b')}:</b> ${m('\\bar y=a\\bar x+b,\\;Me_y=aMe_x+b,\\;s_y=|a|s_x,\\;IQR_y=|a|IQR_x,\\;s_y^2=a^2 s_x^2')} · <b>z:</b> ${m('\\frac{x_i-\\bar x}{s}')}</div>
        <div class="a4-f"><b>Gộp 2 mẫu:</b> ${m('SS_{\\text{gộp}}=(n_1-1)s_1^2+(n_2-1)s_2^2+\\frac{n_1 n_2}{n_1+n_2}(\\bar x_1-\\bar x_2)^2')}</div>
        <p class="a4-p"><b>Histogram:</b> diện tích = tần suất (cột khác rộng: mật độ = tỷ lệ / độ rộng) · <b>Boxplot:</b> râu tới điểm cuối trong rào Tukey (≠ luôn min/max)</p>
        <div class="a4-t">Phương sai đổi ĐV nhân a² (≠a) · Cộng hằng b k đổi s, IQR, Var!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">11. XÁC SUẤT, ĐIỀU KIỆN & BAYES (T5)</h3>
        <div class="a4-f">${m('P(A\\cup B)=P(A)+P(B)-P(A\\cap B)')} · ${m('P(A^c)=1-P(A)')} · ${m('P(A^c\\cap B^c)=1-P(A\\cup B)')}</div>
        <div class="a4-f">${m('P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}')} · ${m('P(A\\setminus B)=P(A)-P(AB)')} · ${m('P(\\text{ít nhất 1})=1-(1-p)^n')}</div>
        <div class="a4-f"><b>Toàn phần:</b> ${m('P(B)=\\sum P(B\\mid A_i)P(A_i)')} · <b>Bayes:</b> ${m('P(A_k\\mid B)=\\dfrac{P(B\\mid A_k)P(A_k)}{\\sum P(B\\mid A_i)P(A_i)}')}</div>
        <p class="a4-p"><b>Test y tế:</b> Nhạy ${m('=P(+\\mid D)')} · Đặc hiệu ${m('=P(-\\mid D^c)')} · Dương giả ${m('=1-')}đặc hiệu · PPV ${m('=P(D\\mid +)')}</p>
        <p class="a4-p"><b>Xung khắc:</b> ${m('P(AB)=0')} · <b>Độc lập:</b> ${m('P(AB)=P(A)P(B)\\iff P(A\\mid B)=P(A)')} · ${m('\\binom{n}{k}=\\frac{n!}{k!(n-k)!}')}</p>
        <div class="a4-t">2 biến cố dương xung khắc → KHÔNG độc lập! · Bẫy tỷ lệ nền: lập bảng tần số tự nhiên 10.000 người!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">12. BIẾN NGẪU NHIÊN RỜI RẠC (T6)</h3>
        <p class="a4-p"><b>PMF/CDF:</b> ${m('p(k)=F(k)-F(k-1)')} · ${m('P(a\\le X\\le b)=F(b)-F(a-1)')} · ${m('P(X\\ge k)=1-F(k-1)')} · ${m('P(X>k)=1-F(k)')}</p>
        <div class="a4-f">${m('E(X)=\\sum xp(x)')} · ${m('\\text{Var}(X)=E(X^2)-[E(X)]^2')} · <b>Bernoulli:</b> ${m('\\mu=p,\\;\\sigma^2=p(1-p)')}</div>
        <div class="a4-f"><b>Nhị thức ${m('B(n,p)')}:</b> ${m('P(X=k)=\\binom{n}{k}p^k q^{n-k}')} · ${m('\\mu=np,\\;\\sigma^2=npq')}</div>
        <div class="a4-f"><b>Siêu bội ${m('H(N,K,n)')} (k hoàn lại):</b> ${m('P=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}')} · ${m('\\mu=n\\frac{K}{N},\\;\\sigma^2=n\\frac{K}{N}(1-\\frac{K}{N})\\frac{N-n}{N-1}')}</div>
        <div class="a4-f"><b>Hình học ${m('\\text{Geom}(p)')}:</b> ${m('P(X=k)=q^{k-1}p')} (${m('k\\ge 1')}) · ${m('\\mu=\\frac{1}{p},\\;\\sigma^2=\\frac{q}{p^2}')} · ${m('P(X>k)=q^k')}</div>
        <div class="a4-f"><b>Poisson(${m('\\lambda')}):</b> ${m('P(X=k)=\\frac{e^{-\\lambda}\\lambda^k}{k!}')} · ${m('\\mu=\\sigma^2=\\lambda')} · tổng ĐL: ${m('\\lambda_1+\\lambda_2')} · đổi t: ${m('\\lambda\'=\\lambda t')}</div>
        <div class="a4-f"><b>Poisson có ĐK (6.3):</b> ${m('P(X=k\\mid X\\ge 1)=\\frac{e^{-\\lambda}\\lambda^k/k!}{1-e^{-\\lambda}}')} (${m('k\\ge 1')}) · ${m('E(X\\mid X\\ge 1)=\\frac{\\lambda}{1-e^{-\\lambda}}')}</div>
        <p class="a4-p"><b>Xấp xỉ:</b> ${m('H\\to B')} khi ${m('n/N<0{,}05')} · ${m('B\\to\\text{Pois}')} khi ${m('n\\ge 20,\\,p\\le 0{,}05,\\,\\lambda=np')}</p>
        <div class="a4-t">Rút k hoàn lại cỡ lớn so N → BẮT BUỘC Siêu bội (có FPC), cấm dùng Nhị thức!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">13. LIÊN TỤC, CHUẨN, CHEBYSHEV, CLT & 2 BNN (T7–T8)</h3>
        <p class="a4-p"><b>PDF/CDF:</b> ${m('\\int f=1,\\;P(X=c)=0,\\;P(a<X\\le b)=F(b)-F(a),\\;f=F\'')} · Me: ${m('F(m)=0{,}5')}</p>
        <div class="a4-f"><b>Đều ${m('U(a,b)')}:</b> ${m('f=\\frac{1}{b-a},\\;F=\\frac{x-a}{b-a},\\;\\mu=\\frac{a+b}{2},\\;\\sigma^2=\\frac{(b-a)^2}{12}')}</div>
        <div class="a4-f"><b>Mũ ${m('\\text{Exp}(\\lambda)')}:</b> ${m('f=\\lambda e^{-\\lambda x},\\;P(X>t)=e^{-\\lambda t},\\;\\mu=\\sigma=\\frac{1}{\\lambda}')} (k nhớ: ${m('P(X>s+t\\mid X>s)=P(X>t)')})</div>
        <div class="a4-f"><b>Chuẩn ${m('N(\\mu,\\sigma^2)')}:</b> ${m('Z=\\frac{X-\\mu}{\\sigma}')} · <b>68,3%</b>(${m('\\pm1\\sigma')}) · <b>95,4%</b>(${m('\\pm2\\sigma')}) · <b>99,7%</b>(${m('\\pm3\\sigma')})</div>
        <div class="a4-f"><b>Chebyshev:</b> ${m('P(|X-\\mu|\\ge k\\sigma)\\le\\frac{1}{k^2}')} · ${m('P(|\\bar X-\\mu|\\ge h)\\le\\frac{\\sigma^2}{nh^2}')} · tìm n: ${m('n\\ge\\frac{\\sigma^2}{\\alpha h^2}')}</div>
        <div class="a4-f"><b>LLN:</b> ${m('\\bar X_n\\xrightarrow{P}\\mu')} · <b>CLT (n≥30):</b> ${m('\\bar X\\approx N(\\mu,\\frac{\\sigma^2}{n}),\\;S_n\\approx N(n\\mu,n\\sigma^2),\\;\\hat p\\approx N(p,\\frac{pq}{n})')}</div>
        <p class="a4-p"><b>Hiệu chỉnh liên tục (B→N):</b> ${m('P(X\\le k)\\approx\\Phi(\\frac{k+0{,}5-np}{\\sqrt{npq}})')} · ${m('P(X\\ge k)\\approx 1-\\Phi(\\frac{k-0{,}5-np}{\\sqrt{npq}})')}</p>
        <div class="a4-f"><b>2 BNN (T8):</b> ${m('p_X(x)=\\sum_y p(x,y)')} · ${m('p_{X|Y}=\\frac{p(x,y)}{p_Y(y)}')} · ${m('E(XY)=\\sum\\sum xy\\,p(x,y)')}</div>
        <div class="a4-f">${m('E(aX+bY)=aE(X)+bE(Y)')} · ${m('\\text{Cov}=E(XY)-E(X)E(Y)')} · ${m('\\rho=\\frac{\\text{Cov}}{\\sigma_X\\sigma_Y}')}</div>
        <div class="a4-f">${m('\\text{Var}(aX\\pm bY)=a^2\\text{Var}(X)+b^2\\text{Var}(Y)\\pm 2ab\\,\\text{Cov}(X,Y)')}</div>
        <div class="a4-t">ĐL ⇒ Cov=0 (đảo SAI!) · ĐL: Var(X−Y)=Var(X)+Var(Y) (CỘNG!) · Var(S_n)=nσ² (≠n²σ²)! · ĐL bảng 2D: kiểm mọi ô p(x,y)=p_X(x)p_Y(y)!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">14. BẢNG TRA Z, t, Φ, e⁻λ & HẰNG SỐ</h3>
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
        <p class="a4-p">${m('\\Phi(-z)=1-\\Phi(z)')} · ${m('\\sqrt2=1{,}414,\\;\\sqrt3=1{,}732,\\;\\sqrt5=2{,}236,\\;\\sqrt{10}=3{,}162,\\;\\ln2=0{,}693,\\;\\ln3=1{,}099,\\;\\ln10=2{,}303')}</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">15. PYTHON / PANDAS / SCIPY (CH.3–4)</h3>
        <p class="a4-p"><span class="a4-c">df.shape</span> → (số hàng, số cột) bảng</p>
        <p class="a4-p"><span class="a4-c">df.dtypes</span> → kiểu lưu trữ (int64/float/object), k phải vai trò TK</p>
        <p class="a4-p"><span class="a4-c">df.head(k)</span> → k dòng đầu (k đại diện toàn bảng)</p>
        <p class="a4-p"><span class="a4-c">df.isna().sum()</span> → đếm số ô thiếu NaN của mỗi cột</p>
        <p class="a4-p"><span class="a4-c">df.dropna()</span> → loại bỏ mọi hàng chứa NaN</p>
        <p class="a4-p"><span class="a4-c">df.drop_duplicates()</span> → xóa các dòng trùng hệt nhau</p>
        <p class="a4-p"><span class="a4-c">df['x'].value_counts(normalize=True)</span> → tỷ lệ từng mức biến phân loại</p>
        <p class="a4-p"><span class="a4-c">pd.crosstab(a, b, margins=True)</span> → bảng chéo 2 biến + tổng hàng/cột (soi ô 0!)</p>
        <p class="a4-p"><span class="a4-c">s.mean() / s.median() / s.mode()</span> → TB / Trung vị / Mốt</p>
        <p class="a4-p"><span class="a4-c">s.quantile([.25,.75])</span> → tứ phân vị Q₁, Q₃ (→ IQR = Q₃−Q₁)</p>
        <p class="a4-p"><span class="a4-c">s.std(ddof=1) / s.var(ddof=1)</span> → ĐLC & PS <b>mẫu</b> (chia n−1); ddof=0 là tổng thể (n)</p>
        <p class="a4-p"><span class="a4-c">df.groupby('g')['y'].agg(['count','mean','std'])</span> → n, TB, ĐLC của y theo từng nhóm g</p>
        <p class="a4-p"><span class="a4-c">np.average(v, weights=w)</span> → TB có trọng số ∑(wᵢ·vᵢ)/∑wᵢ</p>
        <p class="a4-p"><span class="a4-c">np.cov(x,y,ddof=1)[0,1]</span> → hiệp phương sai mẫu Cov(x,y)</p>
        <p class="a4-p"><span class="a4-c">np.corrcoef(x,y)[0,1]</span> / <span class="a4-c">df.x.corr(df.y)</span> → tương quan Pearson r</p>
        <p class="a4-p"><span class="a4-c">b,a = np.polyfit(x,y,1)</span> → khớp OLS ŷ=a+bx (trả hệ số góc <b>b trước, a sau!</b>)</p>
        <p class="a4-p"><span class="a4-c">((y-pred)**2).sum()</span> → RSS · <span class="a4-c">((y-y.mean())**2).sum()</span> → TSS</p>
        <p class="a4-p"><span class="a4-c">np.sqrt(rss/(len(y)-2))</span> → sai số chuẩn phần dư RSE</p>
        <p class="a4-p"><span class="a4-c">df.loc[df.index.repeat(df.f),['x','y']].corr()</span> → bung bảng tần số ra đủ n dòng rồi tính r</p>
        <p class="a4-p"><span class="a4-c">q1,q3=s.quantile([.25,.75]); iqr=q3-q1; s[(s&lt;q1-1.5*iqr)|(s&gt;q3+1.5*iqr)]</span> → lọc outlier</p>
        <p class="a4-p"><span class="a4-c">binom.pmf(k,n,p)</span> → P(X=k) · <span class="a4-c">cdf(k,n,p)</span> → P(X≤k) · <span class="a4-c">sf(k-1,n,p)</span> → P(X≥k)</p>
        <p class="a4-p"><span class="a4-c">hypergeom.pmf(k,N,K,n)</span> → P(X=k) siêu bội (rút k hoàn lại)</p>
        <p class="a4-p"><span class="a4-c">poisson.pmf/cdf/sf(k-1,lam)</span> → P(X=k) / P(X≤k) / P(X≥k) Poisson</p>
        <p class="a4-p"><span class="a4-c">norm.cdf(x,mu,sig)</span> → P(X≤x) · <span class="a4-c">norm.sf(x,mu,sig)</span> → P(X&gt;x) · <span class="a4-c">norm.ppf(q)</span> → z tại phân vị q</p>
        <p class="a4-p"><span class="a4-c">t.sf(T,df)</span> → p 1p phải · <span class="a4-c">2*t.sf(abs(T),df)</span> → p 2p · <span class="a4-c">t.ppf(1-a/2,df)</span> → giá trị tới hạn t*</p>
        <p class="a4-p"><span class="a4-c">rng.choice(x,size=n,replace=True)</span> → lấy mẫu CÓ hoàn lại (bootstrap)</p>
        <p class="a4-p"><span class="a4-c">rng.permutation(ids)[:k]</span> → xáo trộn & bốc NN k lặp k phần tử</p>
        <p class="a4-p"><span class="a4-c">(~alarm).mean()</span> → tỷ lệ không báo động (ước lượng β mô phỏng)</p>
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
