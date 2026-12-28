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

  /* ============== MẶT 1: ĐẾM, XÁC SUẤT, RỜI RẠC, LIÊN TỤC, KTC, BOOTSTRAP, KĐ & LỰC ============== */
  function buildFrontHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">1. ĐẾM, TỔ HỢP, XÁC SUẤT &amp; BAYES (T5)</h3>
        <div class="a4-f"><b>Đếm:</b> Có thứ tự ${m('A_n^k=\\frac{n!}{(n-k)!}')} · K. thứ tự ${m('C_n^k=\\binom{n}{k}=\\frac{n!}{k!(n-k)!}')} · Hoán vị lặp ${m('\\frac{n!}{n_1!n_2!\\cdots n_k!}')}</div>
        <div class="a4-f"><b>Ít nhất 1 mỗi loại (2 nhóm):</b> Tổng − toàn nhóm 1 − toàn nhóm 2 · <b>Hợp:</b> ${m('P(A\\cup B)=P(A)+P(B)-P(AB)')}</div>
        <div class="a4-f"><b>Đúng 1 trong 2:</b> ${m('P(A)+P(B)-2P(AB)')} · <b>Bù:</b> ${m('P(A^c)=1-P(A)')} · <b>Dây chuyền:</b> ${m('P(ABC)=P(A)P(B|A)P(C|AB)')}</div>
        <div class="a4-f"><b>Hệ song song (≥1 chạy):</b> ${m('1-\\prod(1-p_i)')} · <b>Nối tiếp:</b> ${m('\\prod p_i')} · <b>Tìm n để P(≥1)≥α:</b> ${m('(1-p)^n\\le 1-\\alpha')}</div>
        <div class="a4-f"><b>Có ĐK:</b> ${m('P(A|B)=\\frac{P(AB)}{P(B)}')} · <b>Toàn phần:</b> ${m('P(E)=\\sum P(A_i)P(E|A_i)')}</div>
        <div class="a4-f"><b>Bayes:</b> ${m('P(A|E)=\\frac{P(A)P(E|A)}{P(A)P(E|A)+P(A^c)P(E|A^c)}')} · <b>Bù hậu nghiệm:</b> ${m('P(A^c|E)=1-P(A|E)')}</div>
        <p class="a4-p"><b>Y tế:</b> Nhạy = P(+|D) · Đặc hiệu = P(−|Dᶜ) · Dương giả = 1−đặc hiệu · PPV = P(D|+) · Lập bảng 10.000 người khỏi nhầm mẫu số.</p>
        <div class="a4-t">Xung khắc: P(AB)=0 (không độc lập nếu cả hai &gt;0) · Độc lập: P(AB)=P(A)P(B).</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">2. BIẾN NGẪU NHIÊN RỜI RẠC (T6)</h3>
        <div class="a4-f"><b>PMF/CDF:</b> ${m('p(k)=F(k)-F(k-1)')} · ${m('P(a\\le X\\le b)=F(b)-F(a-1)')} · ${m('P(X\\ge k)=1-F(k-1)')} · ${m('P(X>k)=1-F(k)')}</div>
        <div class="a4-f"><b>Kỳ vọng &amp; PS:</b> ${m('E(X)=\\sum xp(x)')} · ${m('E(X^2)=\\sum x^2 p(x)')} · ${m('\\text{Var}(X)=E(X^2)-[E(X)]^2')}</div>
        <div class="a4-f"><b>Nhị thức B(n,p):</b> ${m('P(X=k)=\\binom{n}{k}p^k q^{n-k}')} · ${m('\\mu=np,\\;\\sigma^2=npq')} · Tỷ số ${m('\\frac{P(X=1)}{P(X=0)}=\\frac{np}{1-p}')}</div>
        <div class="a4-f"><b>Siêu bội H(N,K,n) (k hoàn lại):</b> ${m('P=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}')} · ${m('\\mu=n\\frac{K}{N},\\;\\sigma^2=n\\frac{K}{N}(1-\\frac{K}{N})\\frac{N-n}{N-1}')}</div>
        <div class="a4-f"><b>Hình học Geom(p):</b> ${m('P(X=k)=q^{k-1}p')} (k≥1) · ${m('\\mu=\\frac{1}{p},\\;\\sigma^2=\\frac{q}{p^2}')} · ${m('P(X>k)=q^k')}</div>
        <div class="a4-f"><b>Poisson(λ):</b> ${m('P(X=k)=\\frac{e^{-\\lambda}\\lambda^k}{k!}')} · ${m('\\mu=\\sigma^2=\\lambda')} · ${m('P(X\\ge 1)=1-e^{-\\lambda}')} · Đổi khoảng t: ${m('\\lambda\'=\\lambda t')}</div>
        <div class="a4-f"><b>Tổng 2 Poisson ĐL:</b> ${m('X+Y\\sim P(\\lambda_1+\\lambda_2)')} · <b>Biết tổng k:</b> ${m('P(X=x|X+Y=k)=\\binom{k}{x}\\left(\\frac{\\lambda_1}{\\lambda_1+\\lambda_2}\\right)^x\\left(\\frac{\\lambda_2}{\\lambda_1+\\lambda_2}\\right)^{k-x}')}</div>
        <div class="a4-f"><b>Có ĐK (6.3):</b> ${m('P(X=k|X\\ge m)=\\frac{P(X=k)}{P(X\\ge m)}')} · <b>Số loại thẻ khác nhau (n lượt):</b> ${m('E(D)=K\\left[1-\\left(1-\\frac{1}{K}\\right)^n\\right]')}</div>
        <div class="a4-t">Bảng thiếu 2 ô: giải hệ ∑pᵢ=1 và ∑xᵢpᵢ=E(X) · Rút k hoàn lại cỡ lớn so N phải dùng Siêu bội!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">3. LIÊN TỤC, ĐỀU, MŨ, CHUẨN, CHEBYSHEV, CLT &amp; 2 BNN (T7–T8)</h3>
        <div class="a4-f"><b>PDF/CDF:</b> ${m('\\int_{-\\infty}^{\\infty} f(x)\\,dx=1')} · ${m('P(X=x_0)=0')} · ${m('F(x)=\\int_{-\\infty}^x f(t)\\,dt')} · ${m('P(a\\le X\\le b)=F(b)-F(a)')} · ${m('f=F\'')}</div>
        <div class="a4-f"><b>Kỳ vọng, PS &amp; TV:</b> ${m('E(X)=\\int xf(x)\\,dx')} · ${m('E(X^2)=\\int x^2 f(x)\\,dx')} · ${m('\\text{Var}(X)=E(X^2)-[E(X)]^2')} · ${m('F(m)=0{,}5')}</div>
        <div class="a4-f"><b>Đều U(a,b):</b> ${m('f=\\frac{1}{b-a},\\;P(c\\le X\\le d)=\\frac{d-c}{b-a},\\;\\mu=\\frac{a+b}{2},\\;\\sigma^2=\\frac{(b-a)^2}{12}')}</div>
        <div class="a4-f"><b>Mũ Exp(λ):</b> ${m('f=\\lambda e^{-\\lambda x},\\;P(X>t)=e^{-\\lambda t},\\;\\mu=\\sigma=\\frac{1}{\\lambda}')} (không nhớ: ${m('P(X>s+t|X>s)=P(X>t)')})</div>
        <div class="a4-f"><b>Chuẩn N(μ,σ²):</b> ${m('Z=\\frac{X-\\mu}{\\sigma}')} · Trái ${m('\\Phi(z)')} · Phải ${m('1-\\Phi(z)')} · Giữa ${m('\\Phi(z_b)-\\Phi(z_a)')} · Tìm σ: ${m('\\sigma=\\frac{x-\\mu}{z}')}</div>
        <div class="a4-f"><b>Chebyshev:</b> ${m('P(|X-\\mu|\\ge h)\\le\\frac{\\text{Var}(X)}{h^2}')} · ${m('P(|\\bar X-\\mu|\\ge h)\\le\\frac{\\sigma^2}{nh^2}')} · Tìm n: ${m('n\\ge\\frac{\\sigma^2}{\\alpha h^2}')}</div>
        <div class="a4-f"><b>CLT (n≥30):</b> TB ${m('Z=\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}')} · Tổng ${m('Z=\\frac{S_n-n\\mu}{\\sigma\\sqrt n}')} · Tỷ lệ ${m('\\text{Var}(\\hat p)=\\frac{p(1-p)}{n},\\;\\text{SE}=\\sqrt{\\frac{p(1-p)}{n}}')}</div>
        <div class="a4-f"><b>Hiệu chỉnh liên tục (B→N):</b> ${m('P(X\\le k)\\approx\\Phi(\\frac{k+0{,}5-np}{\\sqrt{npq}})')} · ${m('P(X\\ge k)\\approx 1-\\Phi(\\frac{k-0{,}5-np}{\\sqrt{npq}})')}</div>
        <div class="a4-f"><b>2 BNN &amp; tuyến tính:</b> ${m('E(aX+bY+c)=aE(X)+bE(Y)+c')} · ${m('\\text{Cov}=E(XY)-E(X)E(Y)')} · ${m('\\rho=\\frac{\\text{Cov}}{\\sigma_X\\sigma_Y}')}</div>
        <div class="a4-f">${m('\\text{Var}(aX+b)=a^2\\text{Var}(X)')} · ${m('\\text{Var}(aX\\pm bY)=a^2\\text{Var}(X)+b^2\\text{Var}(Y)\\pm 2ab\\,\\text{Cov}(X,Y)')}</div>
        <div class="a4-f"><b>Lãi/chi phí n máy ĐL:</b> ${m('E(S)=nE(X),\\;\\text{Var}(S)=n\\text{Var}(X),\\;\\text{SD}(S)=\\sqrt n\\,\\text{SD}(X)')} ≠ ${m('\\text{Var}(nX)=n^2\\text{Var}(X)')}</div>
        <div class="a4-t">ĐL ⇒ Cov=0 (đảo SAI: Y=X², X∈{−1,0,1}!) · ĐL: Var(X−Y)=Var(X)+Var(Y) · Ca báo (+): so P(L|+)·c_lỗi với c_loại!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">4. KHOẢNG TIN CẬY, CỠ MẪU &amp; MSE (T9)</h3>
        <div class="a4-f"><b>TB (k biết σ, df=n−1):</b> ${m('\\bar x\\pm t^*_{n-1}\\frac{s}{\\sqrt n}')} · <b>(biết σ):</b> ${m('\\bar x\\pm z^*\\frac{\\sigma}{\\sqrt n}')} · <b>Ghép cặp:</b> ${m('\\bar d\\pm t^*_{n-1}\\frac{s_D}{\\sqrt n}')}</div>
        <div class="a4-f"><b>Tỷ lệ (np̂, nq̂ ≥10):</b> ${m('\\hat p\\pm z^*\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}')} · <b>Bù 1−p:</b> ${m('[1-U;1-L]')} · <b>1 phía:</b> ${m('\\bar x\\pm t_{\\alpha,n-1}\\text{SE}')}</div>
        <div class="a4-f"><b>Tâm:</b> ${m('\\frac{L+U}{2}')} · <b>Biên:</b> ${m('\\text{ME}=\\frac{U-L}{2}')} · <b>Khôi phục σ:</b> ${m('\\sigma=\\frac{\\text{ME}\\sqrt n}{z^*}')} · <b>Đổi TC:</b> ${m('\\text{ME}_2=\\text{ME}_1\\frac{z_2^*}{z_1^*}')} · <b>Đổi n:</b> ${m('\\text{ME}_2=\\text{ME}_1\\sqrt{\\frac{n_1}{n_2}}')}</div>
        <div class="a4-f"><b>Tìm cỡ mẫu n:</b> TB ${m('n\\ge(\\frac{z^* s}{\\text{ME}})^2')} · p ${m('n\\ge\\frac{(z^*)^2\\hat p\\hat q}{\\text{ME}^2}')} (an toàn: 0,25) · <b>Cần mời (tỷ lệ r):</b> ${m('n_{\\text{mời}}=\\lceil\\frac{n_{\\text{cần}}}{r}\\rceil')}</div>
        <div class="a4-f"><b>MSE máy lệch Y=X+b:</b> ${m('E[(\\bar Y-\\mu)^2]=b^2+\\frac{\\sigma^2}{n}')} · <b>Số khoảng chứa μ:</b> ${m('M(1-\\alpha)')} · <b>Bias tầng:</b> ${m('\\bar x_{\\text{mẫu}}-\\mu_{\\text{thật}}')}</div>
        <div class="a4-t">CI 95% ≠ P(μ∈[a,b])=95% · Cấm dùng CI TB cho 1 cá thể mới · Wald p̂=0 ra [0;0] ≠ p=0 · Tự tương quan cấm dùng s/√n!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">5. BOOTSTRAP (T10: 10.1–10.2)</h3>
        <div class="a4-f"><b>Số dãy có thứ tự:</b> ${m('n^n')} · <b>Kỳ vọng p̂*:</b> ${m('E(\\hat p^*)=\\hat p')} · <b>Độ rộng CI 95%:</b> ${m('q_{97{,}5}-q_{2{,}5}')} · <b>CI basic:</b> ${m('[2\\hat\\theta-q_{1-\\alpha/2};2\\hat\\theta-q_{\\alpha/2}]')}</div>
        <div class="a4-f"><b>XS 1 vị trí xuất hiện k lần:</b> ${m('\\binom{n}{k}(\\frac{1}{n})^k(\\frac{n-1}{n})^{n-k}')} · <b>K xuất hiện:</b> ${m('(\\frac{n-1}{n})^n\\approx 0{,}368')} · <b>E(số vị trí ≠):</b> ${m('n[1-(\\frac{n-1}{n})^n]')}</div>
        <div class="a4-f"><b>SE boot:</b> ${m('\\sqrt{\\frac{\\sum(\\theta_b^*-\\bar\\theta^*)^2}{B-1}}')} · <b>SD(x̄*) mẫu gốc:</b> ${m('\\frac{\\sigma_{\\text{mẫu}}}{\\sqrt n}')} (σ chia <b>n</b>, ≠ n−1!) · <b>Pairs:</b> rút cặp (xᵢ,yᵢ) cùng chỉ số i!</div>
        <div class="a4-t">Đo lặp: rút cụm (người) có hoàn lại · Tăng B giảm nhiễu mô phỏng; tăng n mới giảm sai số mẫu!</div>
      </div>
    `;
  }

  /* ============== MẶT 2: KIỂM ĐỊNH, LỰC, GỘP LỚP, OLS, T1–T3, T12, BẢNG TRA & PYTHON ============== */
  function buildBackHtml() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">6. KIỂM ĐỊNH GIẢ THUYẾT, LOẠI I/II &amp; LỰC (T10.3 &amp; T11)</h3>
        <p class="a4-p"><b>6 bước:</b> B1 đặt H₀(=) &amp; H₁ trước khi xem data · B2 α · B3 ĐK · B4 thống kê · B5 p-value / ngưỡng · B6 kết luận ngữ cảnh.</p>
        <div class="a4-f"><b>TB (biết σ):</b> ${m('z=\\frac{\\bar x-\\mu_0}{\\sigma/\\sqrt n}')} · <b>TB (k biết σ, df=n−1):</b> ${m('t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}')} · <b>Ghép cặp:</b> ${m('t=\\frac{\\bar d}{s_D/\\sqrt n}')}</div>
        <div class="a4-f"><b>Tỷ lệ z (np₀,nq₀≥10, DÙNG p₀!):</b> ${m('z=\\frac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}')} · <b>k bác bỏ (phải):</b> ${m('k>np_0+z_\\alpha\\sqrt{np_0q_0}')} (tròn LÊN)</div>
        <div class="a4-f"><b>Nhị thức (10.3, n nhỏ):</b> trái ${m('P(X\\le k)')} · phải ${m('1-P(X\\le k-1)')} · 2p ${m('\\min(1,2\\min(P_{\\le k},P_{\\ge k}))')}</div>
        <div class="a4-f"><b>p-value:</b> phải ${m('P(T\\ge T_{qs})')} · trái ${m('P(T\\le T_{qs})')} · 2p ${m('2P(T\\ge|T_{qs}|)')} · <b>Liên hệ CI 2p:</b> ${m('\\mu_0\\notin\\text{CI}_{1-\\alpha}\\iff')} bác bỏ</div>
        <div class="a4-f"><b>Loại I (α):</b> H₀ đúng mà bác bỏ · <b>Loại II (β):</b> H₀ sai mà giữ · <b>Lực = 1−β</b> · <b>Tổn thất:</b> ${m('L=N_0\\alpha c_1+N_1\\beta c_2')}</div>
        <div class="a4-f"><b>Lực TB 1p phải (μ₁&gt;μ₀):</b> ${m('x_c=\\mu_0+z_\\alpha\\frac{\\sigma}{\\sqrt n}')} → ${m('z_1=\\frac{x_c-\\mu_1}{\\sigma/\\sqrt n}')} → ${m('\\text{Pow}=1-\\Phi(z_1)')} · <b>2p:</b> ${m('x_\\pm=\\mu_0\\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt n}')}</div>
        <div class="a4-f"><b>Đổi n₁→n₂ (nếu lực cũ=0,5):</b> ${m('z_{\\text{mới}}=z_\\alpha(\\sqrt{\\frac{n_2}{n_1}}-1)\\Rightarrow\\text{Pow}=\\Phi(z_{\\text{mới}})')} · <b>Cỡ mẫu lực:</b> ${m('n\\ge(\\frac{(z_\\alpha+z_\\beta)\\sigma}{\\mu_1-\\mu_0})^2')}</div>
        <p class="a4-p"><b>Mốc z<sub>β</sub>:</b> 80%→0,842 · 85%→1,036 · 90%→1,282 · 95%→1,645 · Tăng n (giữ α): α k đổi, lực tăng!</p>
        <div class="a4-t">p-value ≠ P(H₀ đúng) · p&gt;α ≠ chứng minh H₀ đúng · Cấm đổi 1p↔2p sau khi thấy dữ liệu!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">7. MÔ TẢ, GỘP LỚP, THÊM/SỬA 1 SỐ &amp; SIMPSON (T1–T3)</h3>
        <div class="a4-f"><b>Mẫu:</b> ${m('\\bar x=\\frac{\\sum x_i}{n},\\;s^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}')} · <b>Tần số:</b> ${m('\\bar x=\\frac{\\sum f_i x_i}{N},\\;N=\\sum f_i')} · <b>CV</b>=${m('s/|\\bar x|')}</div>
        <div class="a4-f"><b>Gộp 2 lớp (SS₁=∑(xᵢ−x̄₁)²):</b> ${m('\\bar x=\\frac{n_1\\bar x_1+n_2\\bar x_2}{n_1+n_2}')} · ${m('SS_{\\text{gộp}}=SS_1+SS_2+\\frac{n_1 n_2}{n_1+n_2}(\\bar x_1-\\bar x_2)^2')}</div>
        <div class="a4-f"><b>Thêm 1 số x<sub>n+1</sub>:</b> ${m('\\bar x_{\\text{mới}}=\\frac{n\\bar x+x_{n+1}}{n+1}')} · ${m('SS_{\\text{mới}}=SS_{\\text{cũ}}+\\frac{n}{n+1}(x_{n+1}-\\bar x)^2')} · <b>Sửa 1 số:</b> ${m('\\Delta\\bar x=\\frac{x_{\\text{mới}}-x_{\\text{cũ}}}{n}')}</div>
        <div class="a4-f"><b>IQR = Q₃−Q₁</b> · <b>Outlier:</b> ngoài ${m('[Q_1-1{,}5\\text{IQR};\\;Q_3+1{,}5\\text{IQR}]')} · <b>Y=aX+b:</b> ${m('s_Y=|a|s_X,\\;\\text{Var}_Y=a^2\\text{Var}_X')}</div>
        <div class="a4-f"><b>Chuẩn hóa tầng (Simpson):</b> ${m('p_{\\text{chuẩn}}=\\sum w_i p_i')} · <b>Độ lệch:</b> phải ${m('\\bar x>Me>Mo')}, trái ${m('\\bar x<Me<Mo')}</div>
        <p class="a4-p"><b>T1:</b> Mã SV/SĐT = Danh nghĩa · Hài lòng 1–5 = Thứ bậc · 0 ≠ NaN · Sắp xếp riêng 2 cột phá cặp · Ghép 1–nhiều: hàng = cặp.</p>
        <p class="a4-p"><b>T3:</b> Cắt trục tung phóng đại tỷ lệ · <span class="a4-c">scales="free_y"</span> khác thang y từng ô · Lọc tiền rồi đếm ≠ đếm rồi lọc số lần.</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">8. HỒI QUY OLS, R², RSE &amp; NHÂN QUẢ (T4, 12.2–12.3, 14.2–14.3)</h3>
        <div class="a4-f"><b>S:</b> ${m('S_{xx}=\\sum x_i^2-n\\bar x^2,\\;S_{yy}=\\sum y_i^2-n\\bar y^2,\\;S_{xy}=\\sum x_i y_i-n\\bar x\\bar y')}</div>
        <div class="a4-f"><b>OLS:</b> ${m('b=\\frac{S_{xy}}{S_{xx}}=r\\frac{s_y}{s_x},\\;a=\\bar y-b\\bar x,\\;r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}')} · <b>X theo Y:</b> ${m('b_{X|Y}=r\\frac{s_X}{s_Y}')} · <b>Biến giả:</b> ${m('\\hat y=a+bx+cD')}</div>
        <div class="a4-f"><b>Đa biến:</b> ${m('\\Delta\\hat y=b_1\\Delta x+b_2\\Delta z')} · <b>Phần dư:</b> ${m('e_i=y_i-\\hat y_i,\\;\\sum e_i=0,\\;\\sum x_i e_i=0')}</div>
        <div class="a4-f"><b>R² &amp; sai số:</b> ${m('R^2=1-\\frac{\\text{RSS}}{\\text{TSS}}=r^2')} · ${m('\\text{RSE}=\\sqrt{\\frac{\\text{RSS}}{n-2}}')} · ${m('\\text{RMSE}=\\sqrt{\\frac{\\text{RSS}}{n}}')} · ${m('\\text{RSS}=S_{yy}(1-r^2)')}</div>
        <p class="a4-p"><b>Đổi ĐV x'=cx+d, y'=py+q:</b> R² k đổi · b'=(p/c)b · RSS×p² · RSE×|p| · r'=sgn(cp)r · r=0 vẫn có thể cong (y=x²).</p>
        <p class="a4-p"><b>Nhân quả (T12, bỏ 12.1):</b> <b>SUTVA</b> (k lây chéo/ảnh hưởng chéo) · <b>Positivity</b> (vi phạm khi P(Z=1|X)=0 hoặc 1) · <b>Ignorability</b> (nhiễu ẩn kéo cả Z và Y). Bắt chéo: ngẫu nhiên thứ tự (${m('D_i=T_{i,1}-T_{i,2}')}). K. tuân thủ → ITT. Gán cụm → cỡ = số cụm.</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">9. BẢNG TRA Z, t, Φ(z), e⁻λ &amp; HẰNG SỐ</h3>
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
        </table>
        <table class="a4-tbl">
          <tr><th>z</th><th>0</th><th>0,5</th><th>0,75</th><th>1,0</th><th>1,28</th><th>1,36</th><th>1,5</th><th>1,64</th><th>1,96</th><th>2,0</th><th>2,33</th><th>2,58</th><th>3,0</th></tr>
          <tr><th>Φ(z)</th><td>.500</td><td>.691</td><td>.773</td><td>.841</td><td>.900</td><td>.913</td><td>.933</td><td>.950</td><td>.975</td><td>.977</td><td>.990</td><td>.995</td><td>.999</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>λ</th><th>0,5</th><th>1</th><th>1,5</th><th>2</th><th>2,5</th><th>3</th><th>3,3</th><th>4</th><th>5</th></tr>
          <tr><th>e⁻λ</th><td>.607</td><td>.368</td><td>.223</td><td>.135</td><td>.082</td><td>.050</td><td>.037</td><td>.018</td><td>.007</td></tr>
        </table>
        <p class="a4-p">${m('\\Phi(-z)=1-\\Phi(z)')} · √2=1,414 · √3=1,732 · √5=2,236 · √10=3,162 · ln2=0,693 · ln3=1,099</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">10. PYTHON / PANDAS / SCIPY (CH.3–4)</h3>
        <p class="a4-p"><span class="a4-c">df.shape</span> → (hàng, cột) · <span class="a4-c">df.dtypes</span> → kiểu lưu · <span class="a4-c">df.isna().sum()</span> → đếm NaN</p>
        <p class="a4-p"><span class="a4-c">df['x'].value_counts(normalize=True)</span> → tỷ lệ · <span class="a4-c">pd.crosstab(a,b,margins=True)</span> → bảng chéo</p>
        <p class="a4-p"><span class="a4-c">df.groupby('g')['y'].agg(['count','mean','std'])</span> → n, TB, ĐLC theo nhóm</p>
        <p class="a4-p"><span class="a4-c">s.quantile([.25,.75])</span> → Q₁, Q₃ · <span class="a4-c">s.std(ddof=1)</span> → ĐLC mẫu (n−1) · <span class="a4-c">np.average(v,weights=w)</span></p>
        <p class="a4-p"><span class="a4-c">ggplot(df,aes(...,group="id"))</span> → tách đường · <span class="a4-c">facet_wrap("~nhom",ncol=4)</span> → ⌈mức/4⌉ hàng</p>
        <p class="a4-p"><span class="a4-c">b,a=np.polyfit(x,y,1)</span> → ŷ=a+bx (b trước!) · <span class="a4-c">df.x.corr(df.y)</span> → r · <span class="a4-c">np.sqrt(rss/(len(y)-2))</span> → RSE</p>
        <p class="a4-p"><span class="a4-c">binom.pmf/cdf/sf(k-1,n,p)</span> · <span class="a4-c">hypergeom.pmf(k,N,K,n)</span> · <span class="a4-c">poisson.pmf/cdf/sf(k-1,lam)</span></p>
        <p class="a4-p"><span class="a4-c">norm.cdf/sf/ppf(q,mu,sig)</span> · <span class="a4-c">t.sf(T,df)</span> · <span class="a4-c">rng.choice(x,size=n,replace=True)</span></p>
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
