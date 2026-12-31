/* ==========================================================================
   Tờ A4 Cuối kỳ (MAT1052) — CHỈ 2 MÀU MỰC XANH/ĐỎ TRÊN GIẤY TRẮNG TRƠN
   BẢN ĐẦY ĐỦ CUỐI KỲ: Full Tuần 1–15 (đủ 47 dạng, không bỏ phần nào)
                       · Không dùng máy tính cầm tay (kèm bảng tra & mẹo tính tay)
                       · Chỉ có code Python Chương 3 & Chương 4
   ========================================================================== */
(() => {
  'use strict';

  const m = tex => {
    try {
      return window.temml ? window.temml.renderToString(tex, { displayMode: false, throwOnError: false }) : tex;
    } catch { return tex; }
  };

  /* ============== TRANG 1/3: MÔ TẢ, BIỂU ĐỒ, OLS, CODE CH.3–4, ĐẾM, XÁC SUẤT & RỜI RẠC (T1–T6) ============== */
  function buildPage1Html() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">1. MÔ TẢ DỮ LIỆU, GỘP LỚP, NGOẠI LAI &amp; BIỂU ĐỒ (T1–T3)</h3>
        <div class="a4-f"><b>Mẫu:</b> ${m('\\bar x=\\frac{\\sum x_i}{n},\\;s^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1},\\;\\text{CV}=\\frac{s}{|\\bar x|}')} · <b>TB gộp (1.1):</b> ${m('\\bar x_{\\text{gộp}}=\\frac{\\sum n_i\\bar x_i}{\\sum n_i}\\neq\\frac{1}{k}\\sum\\bar x_i')}</div>
        <div class="a4-f"><b>Gộp 2 lớp:</b> ${m('\\bar x=\\frac{n_1\\bar x_1+n_2\\bar x_2}{n_1+n_2}')} · ${m('SS_{\\text{gộp}}=SS_1+SS_2+\\frac{n_1 n_2}{n_1+n_2}(\\bar x_1-\\bar x_2)^2')}</div>
        <div class="a4-f"><b>Thêm 1 số:</b> ${m('\\bar x\'=\\frac{n\\bar x+x_{n+1}}{n+1},\\;SS\'=SS+\\frac{n}{n+1}(x_{n+1}-\\bar x)^2')} · <b>Sửa 1 số:</b> ${m('\\Delta\\bar x=\\frac{x_{\\text{mới}}-x_{\\text{cũ}}}{n}')}</div>
        <div class="a4-f"><b>Ngoại lai:</b> ${m('\\text{IQR}=Q_3-Q_1')}, ngoài ${m('[Q_1-1{,}5\\text{IQR};\\;Q_3+1{,}5\\text{IQR}]')} · <b>Y=aX+b:</b> ${m('s_Y=|a|s_X,\\;\\text{Var}_Y=a^2\\text{Var}_X')}</div>
        <div class="a4-f"><b>Cắt trục tung ở b (3.1):</b> ${m('h=y-b')} · <b>Simpson / Chuẩn hóa (3.3):</b> ${m('p_{\\text{chuẩn}}=\\sum w_g p_g')}</div>
        <p class="a4-p"><b>T1–T2:</b> Mã SV/SĐT = Danh nghĩa · Hài lòng 1–5 = Thứ bậc · 0 ≠ NaN · Sắp xếp riêng 2 cột phá cặp · Lệch phải ${m('\\bar x>Me>Mo')}.</p>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">2. HỒI QUY OLS, CHỈ BÁO &amp; CODE PYTHON (CHỈ CH.3–4)</h3>
        <div class="a4-f"><b>S:</b> ${m('S_{xx}=\\sum x_i^2-n\\bar x^2,\\;S_{yy}=\\sum y_i^2-n\\bar y^2,\\;S_{xy}=\\sum x_i y_i-n\\bar x\\bar y')}</div>
        <div class="a4-f"><b>OLS (4.1):</b> ${m('b=\\frac{S_{xy}}{S_{xx}}=r\\frac{s_y}{s_x},\\;a=\\bar y-b\\bar x,\\;r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}')} · ${m('b_{Y|X}\\cdot b_{X|Y}=r^2')}</div>
        <div class="a4-f"><b>Chỉ báo &amp; Tương tác (4.2):</b> ${m('\\hat y=a+bx+cI+dIx')} · <b>Đa biến:</b> ${m('\\Delta\\hat y=\\beta_x\\Delta x+\\beta_z\\Delta z+\\gamma_B\\Delta D_B+\\dots')}</div>
        <div class="a4-f"><b>Đổi ĐV x'=cx+d, y'=py+q:</b> ${m('b\'=(p/c)b,\\;r\'=\\text{sgn}(cp)r,\\;R\'^2=R^2,\\;\\text{RSS}\'=p^2\\text{RSS},\\;\\text{RSE}\'=|p|\\text{RSE}')}</div>
        <p class="a4-p"><b>Code Ch.3:</b> <span class="a4-c">plt.ylim(a,b)</span> · <span class="a4-c">ggplot(df,aes(x,y,color,shape,group))</span> · <span class="a4-c">facet_wrap("~g",ncol=4,scales="free_y")</span> · <span class="a4-c">df.groupby("g")["H"].mean()</span> (tỷ lệ 0/1) · <span class="a4-c">pd.crosstab(a,b,margins=True)</span> · <span class="a4-c">value_counts(normalize=True)</span>.</p>
        <p class="a4-p"><b>Code Ch.4:</b> <span class="a4-c">b,a=np.polyfit(x,y,1)</span> (<b>b trước, a sau!</b>) · <span class="a4-c">df.x.corr(df.y)</span> · <span class="a4-c">np.arange(-2,3)</span>=[-2..2] · <span class="a4-c">plt.scatter(x,y)</span>.</p>
        <div class="a4-t">Chỉ thi code ở Ch.3–4! r=0 vẫn có thể cong hoàn hảo (y=180+x²). Cấm ngoại suy xa miền quan sát!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">3. ĐẾM, XÁC SUẤT, CÓ ĐIỀU KIỆN &amp; BAYES (T5)</h3>
        <div class="a4-f"><b>Đếm:</b> ${m('A_n^k=\\frac{n!}{(n-k)!}')} · ${m('C_n^k=\\binom{n}{k}=\\frac{n!}{k!(n-k)!}')} · Hoán vị lặp ${m('\\frac{n!}{n_1!\\cdots n_k!}')}</div>
        <div class="a4-f"><b>Hợp:</b> ${m('P(A\\cup B)=P(A)+P(B)-P(AB)')} · <b>Đúng 1/2:</b> ${m('P(A)+P(B)-2P(AB)')} · <b>Bù:</b> ${m('P(A^c)=1-P(A)')}</div>
        <div class="a4-f"><b>Nối tiếp:</b> ${m('\\prod p_i')} · <b>Song song (≥1 chạy):</b> ${m('1-\\prod(1-p_i)')} · <b>Tìm n để P(≥1)≥α:</b> ${m('(1-p)^n\\le 1-\\alpha')}</div>
        <div class="a4-f"><b>Có ĐK:</b> ${m('P(A|B)=\\frac{P(AB)}{P(B)}')} · <b>Dây chuyền:</b> ${m('P(ABC)=P(A)P(B|A)P(C|AB)')} · <b>Toàn phần:</b> ${m('P(E)=\\sum P(A_i)P(E|A_i)')}</div>
        <div class="a4-f"><b>Bayes:</b> ${m('P(A|E)=\\frac{P(A)P(E|A)}{P(A)P(E|A)+P(A^c)P(E|A^c)}')} · <b>Bù hậu nghiệm:</b> ${m('P(A^c|E)=1-P(A|E)')}</div>
        <p class="a4-p"><b>Y tế:</b> Nhạy = P(+|D) · Đặc hiệu = P(−|Dᶜ) · Dương giả = 1−ĐH · PPV = P(D|+) · Mẹo không máy tính: lập bảng 10.000 người!</p>
        <div class="a4-t">Xung khắc (P&gt;0) ⇒ KHÔNG độc lập! Gieo 2 xúc xắc biết ≥1 mặt k chỉ còn 11 kết quả (không phải 12!).</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">4. BIẾN NGẪU NHIÊN RỜI RẠC (T6)</h3>
        <div class="a4-f"><b>PMF/CDF:</b> ${m('p(k)=F(k)-F(k-1),\\;P(X\\ge k)=1-F(k-1),\\;\\text{Var}(X)=E(X^2)-[E(X)]^2')}</div>
        <div class="a4-f"><b>Cực đại M=max(X₁..Xₙ) (6.1):</b> ${m('F_M(k)=[F(k)]^n\\Rightarrow P(M=k)=[F(k)]^n-[F(k-1)]^n')}</div>
        <div class="a4-f"><b>Nhị thức B(n,p):</b> ${m('P(X=k)=\\binom{n}{k}p^k q^{n-k},\\;\\mu=np,\\;\\sigma^2=npq')} · Tỷ số ${m('\\frac{P(k)}{P(k-1)}=\\frac{n-k+1}{k}\\frac{p}{q}')}</div>
        <div class="a4-f"><b>Siêu bội H(N,K,n) (6.2):</b> ${m('P=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}},\\;\\mu=n\\frac{K}{N},\\;\\sigma^2=n\\frac{K}{N}(1-\\frac{K}{N})\\frac{N-n}{N-1}')}</div>
        <div class="a4-f"><b>Hình học Geom(p):</b> ${m('P(X=k)=q^{k-1}p,\\;P(X>k)=q^k,\\;\\mu=\\frac{1}{p},\\;\\sigma^2=\\frac{q}{p^2}')}</div>
        <div class="a4-f"><b>Poisson(λ) (6.3):</b> ${m('P(X=k)=\\frac{e^{-\\lambda}\\lambda^k}{k!},\\;\\mu=\\sigma^2=\\lambda,\\;\\lambda\'=\\lambda t,\\;\\frac{P(k)}{P(k-1)}=\\frac{\\lambda}{k}')}</div>
        <div class="a4-f"><b>Tổng 2 Poisson ĐL:</b> ${m('X+Y\\sim P(\\lambda_1+\\lambda_2)')} · ${m('X|(X+Y=k)\\sim B(k,\\frac{\\lambda_1}{\\lambda_1+\\lambda_2})')} · ${m('P(X=k|X\\ge m)=\\frac{P(X=k)}{P(X\\ge m)}')}</div>
      </div>
    `;
  }

  /* ============== TRANG 2/3: LIÊN TỤC, CHEBYSHEV, CLT, 2 BNN, KTC, BOOTSTRAP & KIỂM ĐỊNH (T7–T11) ============== */
  function buildPage2Html() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">5. LIÊN TỤC, CHEBYSHEV, CLT &amp; 2 BNN (T7–T8)</h3>
        <div class="a4-f"><b>PDF/CDF:</b> ${m('\\int f=1,\\;P(X=x_0)=0,\\;F(x)=\\int_{-\\infty}^x f,\\;f=F\',\\;F(m)=0{,}5')}</div>
        <div class="a4-f"><b>Đều U(a,b):</b> ${m('f=\\frac{1}{b-a},\\;\\mu=\\frac{a+b}{2},\\;\\sigma^2=\\frac{(b-a)^2}{12}')} · <b>Mũ Exp(λ):</b> ${m('P(X>t)=e^{-\\lambda t},\\;\\mu=\\sigma=\\frac{1}{\\lambda}')} (không nhớ)</div>
        <div class="a4-f"><b>Chuẩn N(μ,σ²):</b> ${m('Z=\\frac{X-\\mu}{\\sigma}')} · Quy tắc <b>68–95–99,7%</b> · <b>Hiệu chỉnh B→N:</b> ${m('k\\pm 0{,}5')}</div>
        <div class="a4-f"><b>Chebyshev:</b> ${m('P(|X-\\mu|\\ge h)\\le\\frac{\\sigma^2}{h^2},\\;P(|\\bar X-\\mu|\\ge h)\\le\\frac{\\sigma^2}{nh^2}\\Rightarrow n\\ge\\frac{\\sigma^2}{\\alpha h^2}')}</div>
        <div class="a4-f"><b>CLT (n≥30):</b> ${m('Z=\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}')} · Tổng ${m('Z=\\frac{S_n-n\\mu}{\\sigma\\sqrt n}')} · Tỷ lệ ${m('\\text{SE}(\\hat p)=\\sqrt{\\frac{p(1-p)}{n}}')}</div>
        <div class="a4-f"><b>2 BNN:</b> ${m('\\text{Cov}(X,Y)=E(XY)-E(X)E(Y),\\;\\rho=\\frac{\\text{Cov}}{\\sigma_X\\sigma_Y}')} · ${m('\\text{Var}(aX\\pm bY)=a^2\\text{Var}X+b^2\\text{Var}Y\\pm 2ab\\,\\text{Cov}')}</div>
        <div class="a4-f"><b>Lợi nhuận n lượt ĐL (8.3):</b> ${m('E(S_n)=n\\mu,\\;\\text{SD}(S_n)=\\sqrt n\\,\\sigma')} ≠ ${m('\\text{SD}(nX)=n\\sigma')}</div>
        <div class="a4-t">ĐL ⇒ Cov=0 (đảo SAI: Y=X², X∈{−1,0,1}) · Ca báo (+): so P(lỗi|+)·c_lỗi với c_loại!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">6. KHOẢNG TIN CẬY, CỠ MẪU &amp; MSE (T9)</h3>
        <div class="a4-f"><b>TB (k biết σ, df=n−1):</b> ${m('\\bar x\\pm t^*_{n-1}\\frac{s}{\\sqrt n}')} · <b>(biết σ):</b> ${m('\\bar x\\pm z^*\\frac{\\sigma}{\\sqrt n}')} · <b>Ghép cặp:</b> ${m('\\bar d\\pm t^*_{n-1}\\frac{s_D}{\\sqrt n}')}</div>
        <div class="a4-f"><b>Tỷ lệ (np̂,nq̂≥10):</b> ${m('\\hat p\\pm z^*\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}')} · <b>Bù 1−p:</b> ${m('[1-U;1-L]')} · <b>1 phía:</b> ${m('t_{\\alpha,n-1},\\;z_\\alpha')}</div>
        <div class="a4-f"><b>Đọc ngược [L,U]:</b> Tâm ${m('\\frac{L+U}{2}')}, ${m('\\text{ME}=\\frac{U-L}{2}')}, ${m('\\sigma=\\frac{\\text{ME}\\sqrt n}{z^*}')}, ${m('\\text{ME}_2=\\text{ME}_1\\frac{z_2^*}{z_1^*}\\sqrt{\\frac{n_1}{n_2}}')}</div>
        <div class="a4-f"><b>Tìm cỡ mẫu n (tròn LÊN):</b> TB ${m('n\\ge(\\frac{z^* s}{\\text{ME}})^2')} · p ${m('n\\ge\\frac{(z^*)^2\\hat p\\hat q}{\\text{ME}^2}')} (max 0,25) · Mời: ${m('\\lceil n/r\\rceil')}</div>
        <div class="a4-f"><b>MSE máy lệch Y=X+b:</b> ${m('b^2+\\frac{\\sigma^2}{n}')} · <b>Kỳ vọng số khoảng chứa μ:</b> ${m('M(1-\\alpha)')}</div>
        <div class="a4-t">CI 95% ≠ P(μ∈[a,b])=95% · Cấm dùng CI TB cho 1 cá thể mới · Giảm nửa bề rộng ⇒ tăng n 4 lần!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">7. BOOTSTRAP &amp; KIỂM ĐỊNH CHÍNH XÁC (T10)</h3>
        <div class="a4-f"><b>Số dãy có TT:</b> ${m('n^n')} · <b>1 vị trí xuất hiện k lần:</b> ${m('\\binom{n}{k}(\\frac{1}{n})^k(\\frac{n-1}{n})^{n-k}')} · <b>k=0:</b> ${m('(1-\\frac{1}{n})^n\\approx 0{,}368')}</div>
        <div class="a4-f"><b>E(số vị trí ≠):</b> ${m('n[1-(1-\\frac{1}{n})^n]\\approx 0{,}632n')} · <b>SD(x̄*) mẫu gốc:</b> ${m('\\frac{\\sigma_{\\text{mẫu}}}{\\sqrt n}')} (chia <b>n</b>!) · <b>Basic CI:</b> ${m('[2\\hat\\theta-q_{97{,}5};2\\hat\\theta-q_{2{,}5}]')}</div>
        <div class="a4-f"><b>KĐ chính xác Nhị thức (10.3, n nhỏ):</b> trái ${m('P_0(K\\le k)')} · phải ${m('1-P_0(K\\le k-1)')} · 2p ${m('\\min(1,2\\min(P_{\\le k},P_{\\ge k}))')}</div>
        <div class="a4-t">Đo lặp: rút theo cụm (người) · Hồi quy: rút theo cặp (xᵢ,yᵢ) · Tăng B chỉ giảm nhiễu mô phỏng, tăng n mới giảm sai số mẫu!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">8. KIỂM ĐỊNH GIẢ THUYẾT, LOẠI I/II &amp; LỰC (T11)</h3>
        <div class="a4-f"><b>TB biết σ:</b> ${m('z=\\frac{\\bar x-\\mu_0}{\\sigma/\\sqrt n}')} · <b>TB k biết σ (df=n−1):</b> ${m('t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}')} · <b>1 Tỷ lệ (DÙNG p₀!):</b> ${m('z=\\frac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}')}</div>
        <div class="a4-f"><b>p-value:</b> phải ${m('P(T\\ge T_{qs})')} · trái ${m('P(T\\le T_{qs})')} · 2p ${m('2P(T\\ge|T_{qs}|)')} · <b>Liên hệ CI 2p:</b> ${m('\\mu_0\\notin\\text{CI}\\iff')} bác bỏ</div>
        <div class="a4-f"><b>Loại I (α):</b> H₀ đúng mà bác bỏ · <b>Loại II (β):</b> H₀ sai mà giữ · <b>Lực = 1−β</b> · <b>Tổn thất:</b> ${m('N_0\\alpha c_1+N_1\\beta c_2')}</div>
        <div class="a4-f"><b>Lực 1p phải (μ₁&gt;μ₀):</b> ${m('x_c=\\mu_0+z_\\alpha\\frac{\\sigma}{\\sqrt n}\\to z_1=\\frac{x_c-\\mu_1}{\\sigma/\\sqrt n}\\to \\text{Pow}=1-\\Phi(z_1)')} · <b>Cỡ mẫu lực:</b> ${m('n\\ge(\\frac{(z_\\alpha+z_\\beta)\\sigma}{\\mu_1-\\mu_0})^2')}</div>
        <div class="a4-f"><b>Đổi n₁→n₂ (lực cũ=0,5):</b> ${m('z_{\\text{mới}}=z_\\alpha(\\sqrt{\\frac{n_2}{n_1}}-1)\\Rightarrow\\text{Pow}=\\Phi(z_{\\text{mới}})')} · <b>z<sub>β</sub>:</b> 80%→0,842 · 90%→1,282 · 95%→1,645</div>
        <div class="a4-t">p-value ≠ P(H₀ đúng) · p&gt;α ≠ CM H₀ đúng · Cấm đổi 2p→1p sau khi nhìn mẫu! Tăng n (giữ α): α k đổi, lực tăng!</div>
      </div>
    `;
  }

  /* ============== TRANG 3/3: NHÂN QUẢ, PHÂN KHỐI, A/B, RR/OR, KĐ TƯƠNG QUAN, LOGISTIC & BẢNG TRA (T12–T15) ============== */
  function buildPage3Html() {
    return `
      <div class="a4-sec">
        <h3 class="a4-h">9. SUY LUẬN NHÂN QUẢ &amp; THIẾT KẾ THÍ NGHIỆM (T12–T13.3)</h3>
        <div class="a4-f"><b>12.1 Kết quả tiềm năng:</b> ${m('\\tau_i=Y_i(1)-Y_i(0),\\;\\text{ATE}=\\frac{1}{n}\\sum\\tau_i,\\;\\text{ATE}=\\frac{n_1}{n}\\text{ATT}+\\frac{n_0}{n}\\text{ATC}')}</div>
        <p class="a4-p"><b>12.2 Ba giả định:</b> <b>Positivity</b> (${m('0<P(Z=1|X)<1')} mọi tầng) · <b>Ignorability</b> (không nhiễu ẩn) · <b>SUTVA</b> (không lây chéo).</p>
        <p class="a4-p"><b>12.3 Bắt chéo:</b> ngẫu nhiên thứ tự (${m('D_i=T_{i,1}-T_{i,2}')}) · Không tuân thủ → phân tích theo nhóm được gán (<b>ITT</b>)!</p>
        <p class="a4-p"><b>13.1 Hai loại ngẫu nhiên:</b> Gán can thiệp NN → <b>Hiệu lực nội tại</b> · Chọn mẫu NN → <b>Hiệu lực bên ngoài</b> · Gán theo cụm (lớp) ⇒ cỡ = <b>số lớp</b>!</p>
        <div class="a4-f"><b>13.2–13.3 Chuẩn hóa &amp; Phân khối (Blocked):</b> ${m('p_{\\text{chuẩn}}=\\sum w_i p_i')} · ${m('\\widehat{\\text{ATE}}=\\sum_b w_b\\hat\\tau_b')} (${m('\\hat\\tau_b=\\bar y_{\\text{mới},b}-\\bar y_{\\text{cũ},b}')})</div>
        <div class="a4-t">Chênh lệch quan sát ≠ ATE do Selection bias! Dù ATE&gt;0 vẫn có thể có vài cá thể τᵢ&lt;0!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">10. A/B TEST, THUẦN TẬP VS BỆNH–CHỨNG (T13.4–13.5)</h3>
        <div class="a4-f"><b>13.4 A/B Test:</b> Tuyệt đối ${m('\\Delta=\\hat p_B-\\hat p_A')} (điểm %) · Tương đối ${m('\\frac{\\hat p_B-\\hat p_A}{\\hat p_A}')}</div>
        <div class="a4-f"><b>Tỷ lệ GỘP (H₀: p_A=p_B):</b> ${m('\\hat p=\\frac{k_A+k_B}{n_A+n_B},\\;\\text{SE}_{\\text{gộp}}=\\sqrt{\\hat p(1-\\hat p)(\\frac{1}{n_A}+\\frac{1}{n_B})},\\;z=\\frac{\\hat p_B-\\hat p_A}{\\text{SE}_{\\text{gộp}}}')}</div>
        <div class="a4-f"><b>13.5 Bảng 2×2 (a: có–bệnh, b: có–k, c: k–bệnh, d: k–k):</b> ${m('\\text{RR}=\\frac{a/(a+b)}{c/(c+d)},\\;\\text{OR}=\\frac{ad}{bc}')}</div>
        <p class="a4-p"><b>Thuần tập (Cohort):</b> theo phơi nhiễm → dùng được cả <b>RR &amp; OR</b> · <b>Bệnh–chứng (Case–control):</b> chọn sẵn bệnh &amp; chứng → <b>CHỈ dùng OR</b>!</p>
        <div class="a4-t">Mẹo hay thi: nhân đôi số người chứng (b, d) ⇒ OR KHÔNG ĐỔI! Khi bệnh hiếm thì OR ≈ RR.</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">11. KĐ TƯƠNG QUAN, R², RSE, QUÁ KHỚP &amp; LOGISTIC (T14–T15)</h3>
        <div class="a4-f"><b>14.1 KĐ tương quan (H₀: ρ=0, df=n−2):</b> ${m('t=r\\sqrt{\\frac{n-2}{1-r^2}},\\;t^2=\\frac{r^2(n-2)}{1-r^2}')} (bảng tần số: <b>n = ∑fᵢ</b>!)</div>
        <div class="a4-f"><b>14.2–14.3 R² &amp; RSE:</b> ${m('R^2=1-\\frac{\\text{RSS}}{\\text{TSS}}=r^2,\\;\\text{RSE}=\\sqrt{\\frac{\\text{RSS}}{n-2}},\\;\\text{RMSE}=\\sqrt{\\frac{\\text{RSS}}{n}}')}</div>
        <p class="a4-p"><b>15.1 Quá khớp:</b> RMSE train luôn giảm theo bậc; luôn chọn bậc có <b>RMSE ngoài mẫu nhỏ nhất</b>! ${m('\\text{RSS}=n\\cdot\\text{RMSE}^2')}.</p>
        <div class="a4-f"><b>15.2 Logistic:</b> ${m('\\eta=a+bx,\\;\\text{odds}=e^\\eta,\\;p=\\frac{1}{1+e^{-\\eta}}=\\frac{\\text{odds}}{1+\\text{odds}}')} · Tăng x 1 ĐV ⇒ <b>odds × eᵇ</b>!</div>
        <div class="a4-f"><b>Ngưỡng x đạt p≥p*:</b> ${m('\\eta\\ge\\ln\\frac{p^*}{1-p^*}')} (p=0,5→0; p=0,75→ln3≈1,1; p=0,8→ln4≈1,39)</div>
        <div class="a4-f"><b>15.3 Ma trận nhầm lẫn:</b> ${m('\\text{Err}=\\frac{\\text{FP}+\\text{FN}}{n},\\;\\text{Prec}=\\frac{\\text{TP}}{\\text{TP}+\\text{FP}},\\;\\text{Rec}=\\frac{\\text{TP}}{\\text{TP}+\\text{FN}},\\;L=c_{\\text{FP}}\\text{FP}+c_{\\text{FN}}\\text{FN}')}</div>
        <div class="a4-t">Hạ ngưỡng phân loại ⇒ Recall KHÔNG giảm, FP không giảm, còn Precision &amp; L có thể tăng hoặc giảm!</div>
      </div>

      <div class="a4-sec">
        <h3 class="a4-h">12. BẢNG TRA &amp; TÍNH TAY (KHÔNG DÙNG MÁY TÍNH CẦM TAY)</h3>
        <table class="a4-tbl">
          <tr><th>KTC 2p</th><th>80%</th><th>90%</th><th>95%</th><th>98%</th><th>99%</th><th>99,9%</th></tr>
          <tr><th>z<sub>α/2</sub></th><td>1,282</td><td>1,645</td><td class="rd">1,960</td><td>2,326</td><td>2,576</td><td>3,291</td></tr>
          <tr><th>1p α</th><td>20%:0,842</td><td>10%:1,282</td><td class="rd">5%:1,645</td><td>2,5%:1,96</td><td>1%:2,326</td><td>0,5%:2,576</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>df</th><th>5</th><th>8</th><th>10</th><th>12</th><th>15</th><th>20</th><th>30</th><th>∞</th></tr>
          <tr><th>t 2p 10%</th><td>2,015</td><td>1,860</td><td>1,812</td><td>1,782</td><td>1,753</td><td>1,725</td><td>1,697</td><td>1,645</td></tr>
          <tr><th>t 2p 5%</th><td>2,571</td><td>2,306</td><td>2,228</td><td>2,179</td><td>2,131</td><td>2,086</td><td>2,042</td><td class="rd">1,960</td></tr>
          <tr><th>t 2p 1%</th><td>4,032</td><td>3,355</td><td>3,169</td><td>3,055</td><td>2,947</td><td>2,845</td><td>2,750</td><td>2,576</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>z</th><th>0</th><th>0,5</th><th>0,75</th><th>1,0</th><th>1,28</th><th>1,5</th><th>1,64</th><th>1,96</th><th>2,0</th><th>2,33</th><th>2,58</th><th>3,0</th></tr>
          <tr><th>Φ(z)</th><td>.500</td><td>.691</td><td>.773</td><td>.841</td><td>.900</td><td>.933</td><td class="rd">.950</td><td class="rd">.975</td><td>.977</td><td>.990</td><td>.995</td><td>.999</td></tr>
        </table>
        <table class="a4-tbl">
          <tr><th>λ / η</th><th>0,5</th><th>1</th><th>1,1</th><th>1,5</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
          <tr><th>e⁻λ</th><td>.607</td><td class="rd">.368</td><td>.333</td><td>.223</td><td>.135</td><td>.050</td><td>.018</td><td>.007</td></tr>
          <tr><th>σ(η)</th><td>.622</td><td>.731</td><td class="rd">.750</td><td>.818</td><td>.881</td><td>.953</td><td>.982</td><td>.993</td></tr>
        </table>
        <p class="a4-p">${m('\\Phi(-z)=1-\\Phi(z),\\;\\sigma(-\\eta)=1-\\sigma(\\eta)')} · √2=1,414 · √3=1,732 · √5=2,236 · √10=3,162 · ln2=0,693 · ln3=1,099 · ln4=1,386</p>
      </div>
    `;
  }

  let ov = null;
  let mode = 'portrait';
  let page = 0; // 0, 1, 2
  let zoom = 1;
  let panX = 0, panY = 0;
  let baseScale = 1;
  let pageHtmls = null;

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
    const zoomLbl = ov.querySelector('#a4CkZoomLbl');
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
    ov.querySelectorAll('[data-a4ck-mode]').forEach(b => b.classList.toggle('on', b.dataset.a4ckMode === mode));
    applyTransform();
  }

  function setPage(next) {
    page = ((next % 3) + 3) % 3;
    panX = 0; panY = 0;
    const cols = ov.querySelector('#a4CkCols');
    if (cols && pageHtmls) cols.innerHTML = pageHtmls[page];
    ov.querySelectorAll('[data-a4ck-page]').forEach(b => b.classList.toggle('on', Number(b.dataset.a4ckPage) === page));
    applyTransform();
  }

  function setZoom(next) {
    zoom = Math.max(0.65, Math.min(4, next));
    if (zoom <= 1.02) { panX = 0; panY = 0; }
    applyTransform();
  }

  function buildOverlay() {
    if (ov) return ov;
    pageHtmls = [buildPage1Html(), buildPage2Html(), buildPage3Html()];
    ov = document.createElement('div');
    ov.id = 'a4CkOv';
    ov.hidden = true;
    ov.setAttribute('aria-label', 'Tờ A4 Cuối kỳ XSTK');
    ov.innerHTML = `
      <button type="button" class="a4-close" id="a4CkClose" aria-label="Đóng">×</button>
      <div class="a4-stage" id="a4CkStage">
        <div class="a4-xform">
          <div class="a4-sheet" id="a4CkSheet">
            <div class="a4-flipper">
              <div class="a4-face front">
                <div class="a4-cols" id="a4CkCols">${pageHtmls[0]}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="a4-bar" role="toolbar">
        <button type="button" class="a4-btn on" data-a4ck-mode="portrait">Dọc</button>
        <button type="button" class="a4-btn" data-a4ck-mode="landscape">Ngang</button>
        <i class="a4-sep"></i>
        <button type="button" class="a4-btn on" data-a4ck-page="0">T1–6</button>
        <button type="button" class="a4-btn" data-a4ck-page="1">T7–11</button>
        <button type="button" class="a4-btn" data-a4ck-page="2">T12–15</button>
        <i class="a4-sep"></i>
        <button type="button" class="a4-btn" id="a4CkZmOut" aria-label="Thu nhỏ">−</button>
        <span class="a4-zoom-lbl" id="a4CkZoomLbl">100%</span>
        <button type="button" class="a4-btn" id="a4CkZmIn" aria-label="Phóng to">+</button>
        <i class="a4-sep"></i>
        <a class="a4-btn" href="XSTK-CuoiKy-A4.pdf" target="_blank" rel="noopener" style="text-decoration:none;color:#e2b714">PDF 6 cột ↗</a>
      </div>`;
    document.body.appendChild(ov);

    const stage = ov.querySelector('#a4CkStage');
    ov.querySelector('#a4CkClose').onclick = close;
    ov.querySelectorAll('[data-a4ck-mode]').forEach(b => { b.onclick = () => setMode(b.dataset.a4ckMode); });
    ov.querySelectorAll('[data-a4ck-page]').forEach(b => { b.onclick = () => setPage(Number(b.dataset.a4ckPage)); });
    ov.querySelector('#a4CkZmOut').onclick = () => setZoom(zoom - 0.25);
    ov.querySelector('#a4CkZmIn').onclick = () => setZoom(zoom + 0.25);
    ov.querySelector('#a4CkZoomLbl').onclick = () => { zoom = 1; panX = 0; panY = 0; applyTransform(); };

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
      else if (e.key === 'ArrowRight' || e.key === 'f' || e.key === 'F') setPage(page + 1);
      else if (e.key === 'ArrowLeft') setPage(page - 1);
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

  window.XSTK_A4_CK = { open, close };
})();
