// ENP2209. Chú thích ký hiệu theo từng bài của Quiz M (tuần 9–16).
// Mỗi dòng có 4 phần ngăn cách bởi ' || ': ký hiệu || đơn vị || tên đại lượng || diễn giải & lưu ý trình bày.
window.QuizMSymbols = (() => {
  const parseLine = line => {
    const [sym, unit, name, ...rest] = line.trim().split(' || ');
    return {
      sym: sym.trim(),
      unit: unit.trim(),
      name: name.trim(),
      desc: rest.join(' || ').trim(),
    };
  };

  const C = Object.fromEntries(String.raw`
qT :: $q,\ T$ || C, K || Điện tích nguyên tố và nhiệt độ tuyệt đối || $q = 1{,}6\cdot 10^{-19}\text{ C}$; nhiệt độ phòng chuẩn $T = 300\text{ K}$.
VT :: $V_T,\ T$ || V, K || Điện áp nhiệt (thermal voltage) và nhiệt độ || $V_T = k_B T / q = 0{,}0259\text{ V}$ ở $T = 300\text{ K}$.
VTq :: $V_T,\ q,\ T$ || V, C, K || Điện áp nhiệt, điện tích nguyên tố và nhiệt độ || $V_T = k_B T/q = 0{,}0259\text{ V}$ ở $T = 300\text{ K}$; $q = 1{,}6\cdot 10^{-19}\text{ C}$.
VTniSi :: $V_T,\ n_i,\ T$ || V, cm⁻³, K || Điện áp nhiệt, nồng độ nội tại Si và nhiệt độ || $V_T = 0{,}0259\text{ V}$ ở $T = 300\text{ K}$; nồng độ hạt tải nội tại Si: $n_i = 1{,}5\cdot 10^{10}\text{ cm}^{-3}$.
VTniqSi :: $V_T,\ n_i,\ q,\ T$ || V, cm⁻³, C, K || Hằng số nhiệt, nội tại Si và điện tích || $V_T = 0{,}0259\text{ V}$ ở $T = 300\text{ K}$, $n_i = 1{,}5\cdot 10^{10}\text{ cm}^{-3}$, $q = 1{,}6\cdot 10^{-19}\text{ C}$.
epsSi :: $\varepsilon_r,\ \varepsilon_0,\ \varepsilon$ || F/cm || Hằng số điện môi của Si || $\varepsilon_r = 11{,}7$ (tương đối), $\varepsilon_0 = 8{,}85\cdot 10^{-14}\text{ F/cm}$ (chân không), độ điện thẩm $\varepsilon = \varepsilon_s = \varepsilon_r\varepsilon_0$.
epsGaAs :: $\varepsilon_r,\ \varepsilon_0,\ \varepsilon$ || F/cm || Hằng số điện môi của GaAs || $\varepsilon_r = 13{,}1$ (tương đối), $\varepsilon_0 = 8{,}85\cdot 10^{-14}\text{ F/cm}$ (chân không), độ điện thẩm $\varepsilon = \varepsilon_s = \varepsilon_r\varepsilon_0$.
niEpsSi :: $n_i,\ \varepsilon_r,\ \varepsilon_0,\ \varepsilon$ || cm⁻³, F/cm || Nồng độ nội tại và hằng số điện môi Si || $n_i = 1{,}5\cdot 10^{10}\text{ cm}^{-3}$, $\varepsilon_r = 11{,}7$, $\varepsilon_0 = 8{,}85\cdot 10^{-14}\text{ F/cm}$, $\varepsilon = \varepsilon_s = \varepsilon_r\varepsilon_0$.
niEpsGaAs :: $n_i,\ \varepsilon_r,\ \varepsilon_0,\ \varepsilon$ || cm⁻³, F/cm || Nồng độ nội tại và hằng số điện môi GaAs || $n_i = 1{,}8\cdot 10^6\text{ cm}^{-3}$, $\varepsilon_r = 13{,}1$, $\varepsilon_0 = 8{,}85\cdot 10^{-14}\text{ F/cm}$, $\varepsilon = \varepsilon_s = \varepsilon_r\varepsilon_0$.
qOnly :: $q$ || C || Điện tích nguyên tố (elementary charge) || Độ lớn điện tích của một electron hoặc lỗ trống: $q = 1{,}6\cdot 10^{-19}\text{ C}$.
`.trim().split('\n').map(row => {
    const idx = row.indexOf(' :: ');
    return [row.slice(0, idx).trim(), parseLine(row.slice(idx + 4))];
  }));

  const parseList = raw => raw.trim().split('\n').filter(Boolean).map(line => {
    const s = line.trim();
    if (s.startsWith('@')) {
      const ref = C[s.slice(1)];
      if (!ref) throw new Error('QuizMSymbols: unknown constant ' + s);
      return ref;
    }
    return parseLine(s);
  });

  const map = {};
  const def = (key, ask, ctx, askTitle = 'Đại lượng cần tính') => {
    map[key] = { askTitle, ask: parseList(ask), ctx: parseList(ctx) };
  };

  // ===== TUẦN 9: VẬN CHUYỂN HẠT TẢI =====
  def('9-0', String.raw`
$\sigma$ || S/cm || Độ dẫn điện (electrical conductivity) || Đặc trưng khả năng dẫn dòng của thanh bán dẫn; với loại $n$ ion hóa hoàn toàn thì $\sigma \approx q N_D \mu_n$.
$\rho$ || $\Omega\cdot\text{cm}$ || Điện trở suất (resistivity) || Nghịch đảo của độ dẫn điện: $\rho = 1/\sigma$.
$R$ || $\Omega$ || Điện trở toàn phần của thanh (resistance) || Tính theo công thức hình học $R = \rho L / A$ (đổi $L$ sang cm trước khi thế).
$E_1,\ E_2$ || V/cm || Cường độ điện trường dọc thanh (electric field) || Điện trường đều tại hai điện áp đặt vào $V_1$ (trường thấp) và $V_2$ (trường cao): $E = V/L$.
$\lvert v_1\rvert,\ \lvert v_2\rvert$ || cm/s || Độ lớn vận tốc trôi của electron (drift velocity) || Tại $V_1$ dùng công thức tuyến tính $\mu_n E_1$; tại $V_2$ dùng mô hình bão hòa thực nghiệm vì $\mu_n E_2 > v_{sat}$.
$J_1$ || A/cm² || Mật độ dòng điện trôi tại $V_1$ (current density) || Cường độ dòng qua một đơn vị diện tích tiết diện: $J_1 = \sigma E_1$.
$I_1,\ I_2$ || mA || Cường độ dòng điện toàn phần (total current) || Đổi từ A sang mA ($1\text{ A} = 10^3\text{ mA}$); tại $V_2$ tính từ $I_2 = q N_D A \lvert v_2\rvert$ thay vì $V_2/R$.
`, String.raw`
$N_D,\ n$ || cm⁻³ || Nồng độ tạp chất donor và nồng độ electron || Vì thanh loại $n$ ion hóa hoàn toàn ở $300\text{ K}$, lấy $n \approx N_D$ và bỏ qua thành phần lỗ trống $p\mu_p$.
$L,\ A$ || µm → cm, cm² || Chiều dài và diện tích tiết diện thanh || Cần đổi $L$ từ µm sang cm ($1\text{ µm} = 10^{-4}\text{ cm}$) để đồng bộ với cm⁻³ và cm².
$\mu_n$ || cm²/(V·s) || Độ linh động electron ở điện trường thấp (electron mobility) || Tỷ lệ giữa vận tốc trôi và điện trường khi $E$ nhỏ.
$v_{sat}$ || cm/s || Vận tốc trôi bão hòa (saturation velocity) || Giới hạn tốc độ cực đại của electron khi điện trường rất lớn.
$V_1,\ V_2$ || V || Hai mức điện áp đặt vào hai đầu thanh || $V_1 = 0{,}2\text{ V}$ ứng với miền tuyến tính (trường thấp); $V_2 = 4\text{ V}$ ứng với miền bão hòa (trường cao).
@qT
`);

  def('9-1', String.raw`
$D_p$ || cm²/s || Hệ số khuếch tán của lỗ trống (hole diffusion coefficient) || Liên hệ với độ linh động qua hệ thức Einstein: $D_p = \mu_p V_T$.
$J_{p,d}$ || A/cm² || Mật độ dòng khuếch tán lỗ trống (hole diffusion current density) || Tính tại $x=0$ và $x=0{,}5\text{ µm}$ theo $J_{p,d} = -q D_p\,dp/dx$ (ký hiệu $p' = dp/dx$).
$J_{tr}$ || A/cm² || Mật độ dòng trôi lỗ trống (hole drift current density) || Xuất hiện tại $x = 0{,}5\text{ µm}$ khi đặt thêm điện trường $E$: $J_{tr} = q p(x)\mu_p E$.
$J$ || A/cm² || Mật độ dòng điện tổng của lỗ trống (total current density) || Tổng đại số có dấu của dòng khuếch tán và dòng trôi: $J = J_{tr} + J_{p,d}$.
`, String.raw`
$p(x),\ p'$ || cm⁻³, cm⁻⁴ || Phân bố nồng độ lỗ trống và đạo hàm theo vị trí || $p' = dp/dx$ là gradient nồng độ lỗ trống (đổi $L_0$ ra cm khi lấy đạo hàm).
$x,\ L_0$ || µm → cm || Tọa độ vị trí và chiều dài đặc trưng của phân bố || Đổi $L_0 = 1\text{ µm} = 10^{-4}\text{ cm}$ để đơn vị của $dp/dx$ là cm⁻⁴.
$\mu_p$ || cm²/(V·s) || Độ linh động lỗ trống (hole mobility) || Dùng để tính cả $D_p$ (qua Einstein) và dòng trôi $J_{tr}$.
$E$ || V/cm || Cường độ điện trường đặt thêm tại $x = 0{,}5\text{ µm}$ || Dấu dương ($+20\text{ V/cm}$) nghĩa là hướng theo chiều $+x$.
$D_n,\ J_{n,d},\ n'$ || cm²/s, A/cm², cm⁻⁴ || Ký hiệu tương ứng cho electron trong bảng công thức || Xuất hiện chung trong công thức tổng quát; bài này chỉ xét lỗ trống nên dùng bộ chỉ số $p$.
@VTq
`);

  def('9-2', String.raw`
$E_x$ || V/cm || Cường độ điện trường nội tại theo trục $x$ (built-in electric field) || Điện trường tự sinh ở cân bằng nhiệt để triệt tiêu dòng khuếch tán electron (công thức viết gọn là $E$).
$\Delta V$ || V || Độ biến thiên điện thế trên đoạn xét (potential difference) || Lấy giá trị cuối trừ đầu: $\Delta V = V(2\text{ µm}) - V(0) = -\int E_x\,dx$.
$\Delta E_c$ || eV || Độ biến thiên năng lượng đáy vùng dẫn (conduction band shift) || Liên hệ với $\Delta V$ qua thế năng electron: $\Delta E_c = -q\Delta V$.
`, String.raw`
$n(x)$ || cm⁻³ || Phân bố nồng độ electron theo vị trí $x$ || Hàm mũ giảm $n(x) = 5\cdot 10^{17}e^{-x/\lambda}$; ký hiệu $(\ln n)' = \frac{1}{n}\frac{dn}{dx}$.
$\lambda$ || µm → cm || Độ dài suy giảm đặc trưng của nồng độ || Cần đổi $\lambda = 0{,}4\text{ µm} = 4\cdot 10^{-5}\text{ cm}$ trước khi tính $E_x$ theo V/cm.
$x$ || µm → cm || Tọa độ vị trí dọc theo mẫu || Đoạn khảo sát dài $\Delta x = 2\text{ µm} = 2\cdot 10^{-4}\text{ cm}$.
@VTq
`);

  def('9-3', String.raw`
$R_H$ || cm³/C || Hệ số Hall (Hall coefficient) || Cho biết loại hạt tải đa số (âm là loại $n$, dương là loại $p$) và nồng độ hạt; chú ý $1\text{ m}^3/\text{C} = 10^6\text{ cm}^3/\text{C}$.
$n$ || cm⁻³ || Nồng độ hạt tải đa số (majority carrier concentration) || Trong mô hình một loại hạt tải ($N$ trong công thức), $\lvert R_H\rvert = 1/(qn)$.
$\rho$ || $\Omega\cdot\text{cm}$ || Điện trở suất của thanh GaAs (resistivity) || Suy từ điện trở dọc $R = V_x/I_x$ và kích thước hình học: $\rho = R A / L$ với $A = W d$.
$\sigma$ || S/cm || Độ dẫn điện (conductivity) || Nghịch đảo của điện trở suất: $\sigma = 1/\rho$.
$\mu_H$ || cm²/(V·s) || Độ linh động Hall (Hall mobility) || Tách được trực tiếp từ $R_H$ và $\rho$: $\mu_H = \lvert R_H\rvert / \rho = \sigma\lvert R_H\rvert$.
`, String.raw`
$L,\ W,\ d$ || cm, cm, µm || Chiều dài, bề rộng và bề dày thanh bán dẫn || $L$ dọc theo dòng $I_x$; $d$ dọc theo từ trường $B_z$; tiết diện ngang là $A = W d$.
$I_x$ || mA → A || Cường độ dòng điện dọc trục $x$ || Công thức viết gọn là $I$; đổi sang A khi tính $R_H$ theo hệ SI.
$B_z$ || T || Cảm ứng từ theo trục $z$ (magnetic flux density) || Đơn vị Tesla ($1\text{ T} = 1\text{ V}\cdot\text{s/m}^2$ thuộc hệ SI, nên đổi $V_H, d, I_x$ về SI trước rồi nhân $10^6$).
$V_x$ || V || Điện áp dọc hai đầu chiều dài $L$ của thanh || Dùng để tính điện trở dọc $R = V_x / I_x$.
$V_H$ || mV → V || Điện áp Hall đo ngang theo chiều $W$ (Hall voltage) || Theo quy ước đề bài, dấu của $V_H$ trùng dấu với hệ số Hall $R_H$.
@qOnly
`);

  // ===== TUẦN 10: HẠT TẢI MẤT CÂN BẰNG =====
  def('10-0', String.raw`
$p_0$ || cm⁻³ || Nồng độ lỗ trống cân bằng nhiệt (equilibrium hole concentration) || Hạt thiểu số trong mẫu loại $n$, tính từ định luật tác dụng khối lượng $p_0 = n_i^2/N_D$.
$\delta p_{ss}$ || cm⁻³ || Nồng độ lỗ trống dư ở trạng thái ổn định (steady-state excess holes) || Bằng tích tốc độ tạo sinh quang và thời gian sống: $\delta p_{ss} = g'\tau_p$.
$\delta p_{ss}/n_0$ || % || Tỷ lệ tiêm hạt tải (injection level) || Tỷ số giữa phần dư ổn định và nồng độ hạt đa số $n_0 = N_D$, dùng để kiểm tra điều kiện kích thích mức thấp.
$t_{1/2}$ || µs || Thời gian bán hủy phần dư (half-life of excess carriers) || Thời gian tính từ lúc tắt nguồn sáng ($t=0$) để phần dư $\delta p(t)$ giảm còn một nửa $\delta p_{ss}$.
`, String.raw`
$N_D,\ n_0$ || cm⁻³ || Nồng độ donor và nồng độ electron cân bằng || Ion hóa hoàn toàn nên $n_0 \approx N_D$.
$g'$ || cm⁻³·s⁻¹ || Tốc độ tạo sinh cặp electron–lỗ trống do ánh sáng (optical generation rate) || Số cặp hạt tải sinh thêm trong $1\text{ cm}^3$ mỗi giây.
$\tau_p$ || µs → s || Thời gian sống hạt thiểu số lỗ trống (minority carrier lifetime) || Công thức viết gọn là $\tau$; đổi sang giây ($1\text{ µs} = 10^{-6}\text{ s}$) khi nhân với $g'$.
$\delta p(t),\ d(\delta p)/dt$ || cm⁻³, cm⁻³·s⁻¹ || Nồng độ lỗ trống dư và tốc độ biến thiên theo thời gian || Phương trình tái hợp đều: $d(\delta p)/dt = g' - \delta p/\tau_p$; khi tắt sáng ($g'=0$), chỉ phần dư $\delta p(t)$ tắt về $0$.
$n_i,\ T$ || cm⁻³, K || Nồng độ hạt tải nội tại Si và nhiệt độ || $n_i = 1{,}5\cdot 10^{10}\text{ cm}^{-3}$ ở $T = 300\text{ K}$.
`);

  def('10-1', String.raw`
$L_n$ || µm (cm) || Độ dài khuếch tán của electron (electron diffusion length) || Quãng đường trung bình electron thiểu số khuếch tán được trong vùng $p$ trước khi tái hợp: $L_n = \sqrt{D_n\tau_n}$.
$J_n(2L_n)$ || A/cm² || Mật độ dòng khuếch tán electron tại $x = 2L_n$ || Công thức viết là $J_{n,d} = +q D_n\,d(\delta n)/dx$; chú ý dấu của dòng điện quy ước ngược chiều chuyển động electron.
`, String.raw`
$N_A$ || cm⁻³ || Nồng độ tạp chất acceptor || Cho biết mẫu thuộc loại $p$, nên electron là hạt tải thiểu số cần theo dõi.
$D_n$ || cm²/s || Hệ số khuếch tán electron (electron diffusion coefficient) || Dùng để tính cả $L_n$ và mật độ dòng khuếch tán $J_n$.
$\tau_n$ || µs → s || Thời gian sống electron thiểu số || Đổi sang giây ($1\text{ µs} = 10^{-6}\text{ s}$) trước khi lấy căn tính $L_n$ theo cm.
$\delta n(0)$ || cm⁻³ || Nồng độ electron dư cố định tại bề mặt $x = 0$ || Giá trị biên của phân bố $\delta n(x) = \delta n(0)e^{-x/L_n}$.
$\delta n(x),\ x,\ d(\delta n)/dx$ || cm⁻³, cm, cm⁻⁴ || Nồng độ electron dư, chiều sâu và gradient nồng độ || Phương trình khuếch tán dừng: $D_n\,d^2(\delta n)/dx^2 = \delta n/\tau_n$; đạo hàm theo $x$ là $d(\delta n)/dx = -\delta n(x)/L_n$.
@qOnly
`);

  def('10-2', String.raw`
$\mu_p$ || cm²/(V·s) || Độ linh động hạt thiểu số lỗ trống (hole mobility) || Trong thí nghiệm Haynes–Shockley trên mẫu loại $n$, đỉnh xung trôi theo hạt thiểu số với vận tốc $v_d = d/t_0 = \mu_p E_0$.
$D_p$ || cm²/s || Hệ số khuếch tán lỗ trống (hole diffusion coefficient) || Tính từ $\mu_p$ qua hệ thức Einstein: $D_p = \mu_p V_T$.
$F_n - E_i$ || eV || Độ chênh mức chuẩn Fermi electron so với mức nội tại || Đo vị trí mức $F_n$ phía trên $E_i$ từ tổng nồng độ electron $n = n_0 + \delta n$.
$E_i - F_p$ || eV || Độ chênh mức nội tại so với mức chuẩn Fermi lỗ trống || Đo vị trí mức $F_p$ phía dưới $E_i$ từ tổng nồng độ lỗ trống $p = p_0 + \delta p$.
$F_n - F_p$ || eV || Độ tách giữa hai mức chuẩn Fermi (quasi-Fermi level splitting) || Đo mức độ mất cân bằng nhiệt tại đỉnh xung: $F_n - F_p = (F_n - E_i) + (E_i - F_p)$.
`, String.raw`
$N_D,\ n,\ p$ || cm⁻³ || Nồng độ donor và tổng nồng độ electron, lỗ trống tại đỉnh xung || $n = n_0 + \delta n$ và $p = p_0 + \delta p$, với $n_0 = N_D$ và $p_0 = n_i^2/N_D$.
$E_0,\ d,\ t_0$ || V/cm, cm, µs || Điện trường kéo, quãng đường và thời gian trôi của đỉnh xung || Công thức viết gọn là $E, d, t$; đổi $t_0$ sang giây ($1\text{ µs} = 10^{-6}\text{ s}$).
$\delta n,\ \delta p$ || cm⁻³ || Nồng độ hạt tải dư tại đỉnh xung || Do trung hòa điện, $\delta n = \delta p = 5\cdot 10^{13}\text{ cm}^{-3}$.
$F_n,\ F_p,\ E_i$ || eV || Hai mức chuẩn Fermi (quasi-Fermi levels) và mức Fermi nội tại || Khi mất cân bằng ($np > n_i^2$), một mức $E_F$ chung tách thành $F_n$ (cho electron) và $F_p$ (cho lỗ trống).
$k_B T,\ V_T,\ n_i$ || eV, V, cm⁻³ || Năng lượng nhiệt, điện áp nhiệt và nồng độ nội tại Si || Ở $300\text{ K}$: $k_B T = 0{,}0259\text{ eV}$ (dùng cho kết quả eV), $V_T = 0{,}0259\text{ V}$, $n_i = 1{,}5\cdot 10^{10}\text{ cm}^{-3}$.
`);

  // ===== TUẦN 11: CHUYỂN TIẾP PN =====
  def('11-0', String.raw`
$V_{bi}$ || V || Hàng rào thế tiếp xúc nội tại (built-in potential barrier) || Hiệu điện thế nội tại tự hình thành giữa vùng $n$ và vùng $p$ ở trạng thái cân bằng nhiệt.
`, String.raw`
$N_A,\ N_D$ || cm⁻³ || Nồng độ acceptor phía $p$ và donor phía $n$ || Quy định vị trí mức Fermi ở hai khối trước khi tiếp xúc.
$U,\ V_R$ || V || Tổng thế rơi trên vùng nghèo và điện áp phân cực ngược || Ở cân bằng nhiệt ($V_R = 0$) thì $U = V_{bi}$.
@VTniSi
`);

  def('11-1', String.raw`
$W$ || µm (cm) || Tổng bề rộng vùng nghèo (total depletion width) || Tổng độ dày lớp điện tích không gian trải qua cả hai phía: $W = x_p + x_n$ (đổi $1\text{ cm} = 10^4\text{ µm}$).
$x_n$ || µm || Bề rộng vùng nghèo lấn sang phía $n$ || Phần vùng nghèo chứa ion donor dương; tỉ lệ nghịch với $N_D$ nên lớn hơn nhiều khi $N_D \ll N_A$.
$x_p$ || nm || Bề rộng vùng nghèo lấn sang phía $p$ || Phần vùng nghèo chứa ion acceptor âm; chú ý đề yêu cầu đổi sang nm ($1\text{ µm} = 1000\text{ nm}$).
`, String.raw`
$V_{bi},\ U$ || V || Thế tiếp xúc nội tại và tổng thế rơi vùng nghèo || Chưa phân cực nên $V_R = 0$ và $U = V_{bi}$.
$F$ || cm⁻³ || Nồng độ pha tạp rút gọn (reduced doping concentration) || Đại lượng trung gian trong công thức vùng nghèo đột biến: $F = \frac{N_A N_D}{N_A + N_D}$ (tức $\frac{1}{F} = \frac{1}{N_A} + \frac{1}{N_D}$).
$N_A,\ N_D$ || cm⁻³ || Nồng độ tạp chất phía $p$ và phía $n$ || Thỏa điều kiện trung hòa điện tích hai phía: $N_A x_p = N_D x_n$.
$E_m$ || V/cm || Cường độ điện trường cực đại tại mặt tiếp xúc || Xuất hiện trong nhóm công thức vùng nghèo; không cần nhập ở bài này.
@epsSi
@VTniqSi
`);

  def('11-2', String.raw`
$\lvert E_m\rvert$ || V/cm || Độ lớn cường độ điện trường cực đại (peak electric field) || Đạt đỉnh ngay tại mặt tiếp xúc luyện kim $x = 0$, liên hệ với diện tích tam giác điện trường qua $\lvert E_m\rvert = 2V_{bi}/W$.
`, String.raw`
$V_{bi},\ U$ || V || Thế tiếp xúc nội tại và tổng thế rơi trên vùng nghèo || Ở cân bằng nhiệt ($V_R = 0$) nên $U = V_{bi}$.
$W$ || cm || Tổng bề rộng vùng nghèo || Giữ đơn vị cm khi thay vào $\lvert E_m\rvert = 2U/W$ để ra trực tiếp V/cm.
$F$ || cm⁻³ || Nồng độ pha tạp rút gọn || $F = \frac{N_A N_D}{N_A + N_D}$, dùng để tính $W$.
$N_A,\ N_D$ || cm⁻³ || Nồng độ acceptor phía $p$ và donor phía $n$ || Nồng độ hai bên của chuyển tiếp $p$-$n$ đột biến.
@epsSi
@VTniqSi
`);

  def('11-3', String.raw`
$W$ || µm (cm) || Bề rộng vùng nghèo khi phân cực ngược || Giãn rộng so với lúc cân bằng vì tổng thế rơi tăng thành $U = V_{bi} + V_R$ (đổi $1\text{ cm} = 10^4\text{ µm}$).
`, String.raw`
$V_R$ || V || Độ lớn điện áp phân cực ngược (reverse-bias voltage) || Đặt cực dương vào phía $n$, cực âm vào phía $p$; cộng cùng chiều với $V_{bi}$.
$V_{bi},\ U$ || V || Thế tiếp xúc nội tại và tổng thế rơi vùng nghèo || $U = V_{bi} + V_R$; không bỏ qua $V_{bi}$ khi $V_R$ chỉ vài volt.
$F$ || cm⁻³ || Nồng độ pha tạp rút gọn || $F = \frac{N_A N_D}{N_A + N_D}$.
$N_A,\ N_D$ || cm⁻³ || Nồng độ acceptor phía $p$ và donor phía $n$ || Nồng độ pha tạp hai miền của chuyển tiếp đột biến.
@epsSi
@VTniqSi
`);

  def('11-4', String.raw`
$C'$ || F/cm² || Điện dung chuyển tiếp trên một đơn vị diện tích (junction capacitance per unit area) || Mô hình tụ phẳng với lớp điện môi Si dày $W$: $C' = \varepsilon_s / W$ (dùng $W$ theo cm).
$C$ || pF || Điện dung chuyển tiếp toàn phần (total junction capacitance) || Nhân $C'$ với tiết diện $A$, rồi đổi từ F sang pF ($1\text{ pF} = 10^{-12}\text{ F}$).
`, String.raw`
$A$ || cm² || Diện tích tiết diện ngang của chuyển tiếp $p$-$n$ || Dùng để quy đổi giữa $C'$ và $C = A C'$.
$W$ || cm || Bề rộng vùng nghèo tại $V_R = 5\text{ V}$ || Tính ở đơn vị cm để rút gọn với $\varepsilon_s$ (F/cm) thành F/cm².
$V_R,\ V_{bi},\ U$ || V || Điện áp ngược, thế tiếp xúc và tổng thế rơi vùng nghèo || $U = V_{bi} + V_R$.
$F,\ N_A,\ N_D$ || cm⁻³ || Nồng độ rút gọn và nồng độ pha tạp hai phía || $F = \frac{N_A N_D}{N_A + N_D}$.
@epsSi
@VTniqSi
`);

  def('11-5', String.raw`
$W$ || µm (cm) || Bề rộng vùng nghèo của chuyển tiếp một phía $p^+n$ || Hầu như toàn bộ vùng nghèo nằm trong vùng pha tạp nhẹ ($W \approx x_n$).
`, String.raw`
$N_D,\ N_A,\ F$ || cm⁻³ || Nồng độ pha tạp và thừa số rút gọn một phía || Vì $N_A \gg N_D$ nên $F = \frac{N_A N_D}{N_A + N_D} \approx N_D$, không cần biết giá trị cụ thể của $N_A$.
$V_{bi},\ V_R,\ U$ || V || Thế tiếp xúc, điện áp ngược và tổng thế rơi || $U = V_{bi} + V_R$ (chú ý cộng đủ $V_{bi}$ đã cho trong đề).
@epsSi
@qOnly
`);

  def('11-6', String.raw`
$N_D$ || cm⁻³ || Nồng độ donor ở vùng pha tạp nhẹ (donor concentration) || Suy trực tiếp từ độ dốc đường thẳng đồ thị $1/C'^2$ theo $V_R$.
`, String.raw`
$C'$ || F/cm² || Điện dung chuyển tiếp trên đơn vị diện tích || Quan hệ tuyến tính $\frac{1}{C'^2} = \frac{2(V_{bi}+V_R)}{q\varepsilon_s N_D}$.
$\dfrac{d(1/C'^2)}{dV_R}$ || (F/cm²)⁻²/V || Độ dốc của đồ thị $1/C'^2$ theo $V_R$ || Bằng $\frac{2}{q\varepsilon_s N_D}$; cho phép tìm $N_D$ mà không cần biết $V_{bi}$.
$V_R,\ U$ || V || Điện áp phân cực ngược và tổng thế rơi vùng nghèo || $U = V_{bi} + V_R$ là biến số tuyến tính của $1/C'^2$.
$F,\ N_A$ || cm⁻³ || Thừa số pha tạp rút gọn và nồng độ phía $p^+$ || Do chuyển tiếp một phía $N_A \gg N_D$ nên thay $F \approx N_D$ trong công thức.
@epsSi
@qOnly
`);

  def('11-7', String.raw`
$N_D$ || cm⁻³ || Nồng độ donor lớn nhất cho phép (maximum donor doping) || Giá trị biên khiến đỉnh điện trường đạt đúng giới hạn $\lvert E_m\rvert = 2{,}5\cdot 10^5\text{ V/cm}$; vì $V_{bi}$ cũng phụ thuộc $N_D$, cần giải lặp nhanh.
`, String.raw`
$\lvert E_m\rvert$ || V/cm || Giới hạn trên của điện trường cực đại tại mặt tiếp xúc || Liên hệ với $F$ qua $E_m^2 = \frac{2qF(V_R+V_{bi})}{\varepsilon_s}$.
$V_R,\ V_{bi},\ U$ || V || Điện áp ngược, thế tiếp xúc và tổng thế rơi || $U = V_{bi} + V_R$; đề yêu cầu tính đủ cả $V_{bi}$ (không bỏ qua).
$F,\ N_A$ || cm⁻³ || Nồng độ rút gọn và nồng độ acceptor phía $p$ || Đề yêu cầu xét cả hai phía vùng nghèo: $\frac{1}{F} = \frac{1}{N_A} + \frac{1}{N_D} \implies N_D = \frac{N_A F}{N_A - F}$.
$W$ || cm || Bề rộng vùng nghèo toàn phần || Tham gia trung gian khi nối $W$ với $E_m = 2U/W$.
@epsSi
@VTniqSi
`);

  def('11-8', String.raw`
$V_B$ || V || Điện áp đánh thủng thác lũ (avalanche breakdown voltage) || Điện áp ngược tại đó đỉnh điện trường chạm ngưỡng $E_{crit}$ làm ion hóa va chạm dây chuyền.
`, String.raw`
$N_B$ || cm⁻³ || Nồng độ pha tạp vùng nền nhẹ (background / light-side doping) || Trong chuyển tiếp đột biến một phía, $N_B$ đóng vai trò là $F$ trong công thức vùng nghèo.
$E_{crit}$ || V/cm || Điện trường đánh thủng tới hạn (critical electric field) || Ngưỡng cường độ điện trường tại $x = 0$ gây đánh thủng thác lũ (ứng với $E_m = E_{crit}$).
$W,\ E_m,\ V_{bi}$ || cm, V/cm, V || Bề rộng vùng nghèo, trường đỉnh và thế tiếp xúc || Tại đánh thủng, diện tích tam giác điện trường cho $V_B \approx \frac{1}{2}E_{crit}W$ (bỏ qua $V_{bi} \ll V_B$).
@epsSi
@qOnly
`);

  def('11-9', String.raw`
$x_0$ || µm (cm) || Tọa độ biên dương của vùng nghèo đối xứng (depletion edge) || Vùng nghèo trải trên $[-x_0, +x_0]$ (tổng bề rộng $W = 2x_0$); giải lặp vì $V_{bi}$ phụ thuộc logarit vào $x_0$.
$\rho(x_0)$ || C/cm³ || Mật độ điện tích khối ngay bên trong biên $+x_0$ (space-charge density) || Lưu ý ở bài này $\rho$ là mật độ điện tích khối ($\rho = qax$), KHÔNG phải điện trở suất!
`, String.raw`
$a$ || cm⁻⁴ || Gradient pha tạp tuyến tính (impurity doping gradient) || Độ dốc biến thiên nồng độ tạp chất thực $N_D - N_A = ax$ (đừng nhầm với nửa bề dày kênh JFET ở tuần 14).
$x$ || cm || Tọa độ đo từ mặt tiếp xúc luyện kim $x = 0$ || Giữ đơn vị cm khi tính $\rho(x_0) = q a x_0$ và $V_{bi}$.
$V_{bi},\ U$ || V || Thế tiếp xúc nội tại và tổng thế rơi vùng nghèo || Ở cân bằng nhiệt $U = V_{bi} = 2V_T\ln(ax_0/n_i)$ vì nồng độ tại hai biên $\pm x_0$ đều có độ lớn $ax_0$.
@epsSi
@VTniqSi
`);

  // ===== TUẦN 12: DIODE PN =====
  def('12-0', String.raw`
$\Delta V_a$ || mV (V) || Độ tăng điện áp phân cực thuận cần thiết || Lượng điện áp cộng thêm vào $V_a$ để dòng thuận tăng gấp 10 lần và 100 lần (đổi $1\text{ V} = 1000\text{ mV}$).
`, String.raw`
$n$ || — || Hệ số lý tưởng của diode (ideality factor) || Với diode lý tưởng $n = 1$ (không nhầm với nồng độ electron); xuất hiện ở mẫu số mũ $e^{V_a/(nV_T)}$.
$V_a$ || V || Điện áp phân cực thuận đặt lên diode (applied forward voltage) || Trong vùng thuận mạnh ($V_a \gg V_T$), có thể bỏ qua số hạng $-1$ trong phương trình Shockley.
$I,\ I_s$ || A || Dòng điện thuận và dòng bão hòa ngược || $I_s$ bị triệt tiêu khi lập tỷ số $I_2/I_1$.
@VT
`);

  def('12-1', String.raw`
$p_n$ || cm⁻³ || Nồng độ lỗ trống thiểu số tại biên vùng $n$ || Giá trị biên $p_n(x_n) = p_{n0}e^{V_a/V_T}$ ứng với từng mức điện áp $V_a$ đặt vào.
$n_p$ || cm⁻³ || Nồng độ electron thiểu số tại biên vùng $p$ || Giá trị biên $n_p(-x_p) = n_{p0}e^{V_a/V_T}$ ứng với từng mức điện áp $V_a$ đặt vào.
`, String.raw`
$p_{n0},\ n_{p0}$ || cm⁻³ || Nồng độ hạt thiểu số cân bằng ở hai vùng || Chỉ số thứ nhất chỉ miền ($n$ hoặc $p$), số $0$ chỉ trạng thái cân bằng: $p_{n0} = n_i^2/N_D$, $n_{p0} = n_i^2/N_A$.
$c_0,\ c_{\text{biên}}$ || cm⁻³ || Ký hiệu tổng quát cho nồng độ thiểu số cân bằng và tại biên || Trong công thức viết chung cho cả lỗ trống bên $n$ và electron bên $p$: $c_{\text{biên}} = c_0 e^{V_a/V_T}$.
$V_a$ || V || Điện áp đặt lên diode có dấu (applied bias) || $V_a > 0$ là phân cực thuận (tăng nồng độ biên theo hàm mũ); $V_a < 0$ là phân cực ngược (kéo nồng độ biên xuống gần $0$).
$N_D,\ N_A$ || cm⁻³ || Nồng độ donor vùng $n$ và acceptor vùng $p$ || Xác định nồng độ hạt thiểu số cân bằng ở mỗi vùng.
@VTniSi
`);

  def('12-2', String.raw`
$I$ || A || Cường độ dòng điện có dấu qua diode || Tính tại $V_a = +0{,}5\text{ V}$ (dòng thuận, dấu dương) và $V_a = -0{,}5\text{ V}$ (dòng ngược, dấu âm).
`, String.raw`
$I_s$ || A || Dòng bão hòa ngược lý tưởng (reverse saturation current) || Hằng số đặc trưng của diode, phụ thuộc cấu trúc hình học, nồng độ pha tạp và tham số khuếch tán hai phía.
$V_a$ || V || Điện áp đặt vào có dấu || $+0{,}5\text{ V}$ (thuận) và $-0{,}5\text{ V}$ (ngược).
$L_n,\ L_p$ || cm || Độ dài khuếch tán của electron (bên $p$) và lỗ trống (bên $n$) || Tính từ $L_i = \sqrt{D_i\tau_i}$ với $i \in \{n, p\}$.
$D_n,\ D_p$ || cm²/s || Hệ số khuếch tán của electron và lỗ trống || $D_n$ dùng cho electron thiểu số khuếch tán trong vùng $p$; $D_p$ dùng cho lỗ trống thiểu số trong vùng $n$.
$\tau_n,\ \tau_p$ || µs → s || Thời gian sống hạt thiểu số electron và lỗ trống || Đổi sang giây ($1\text{ µs} = 10^{-6}\text{ s}$) trước khi tính $L_n, L_p$.
$N_D,\ N_A,\ A$ || cm⁻³, cm² || Nồng độ pha tạp hai vùng và diện tích tiết diện diode || Chú ý ghép chéo: $D_n/(L_n N_A)$ (electron sang $p$) và $D_p/(L_p N_D)$ (lỗ trống sang $n$).
@VTniqSi
`);

  def('12-3', String.raw`
$N_D/N_A$ || — || Tỷ số nồng độ pha tạp vùng $n$ so với vùng $p$ || Xác định tỷ lệ đóng góp dòng electron và lỗ trống trong tổng dòng diode dài lý tưởng.
`, String.raw`
$I_n,\ I_p$ || A || Thành phần dòng electron và dòng lỗ trống || $I_n$ (electron khuếch tán trong vùng $p$) tỉ lệ với $1/N_A$; $I_p$ (lỗ trống khuếch tán trong vùng $n$) tỉ lệ với $1/N_D$.
$D_n,\ D_p$ || cm²/s || Hệ số khuếch tán của electron và lỗ trống || Dùng cho hạt thiểu số ở vùng tương ứng.
$\tau_n,\ \tau_p$ || µs || Thời gian sống hạt thiểu số electron và lỗ trống || Vì cùng đơn vị µs nên triệt tiêu khi lập tỷ số $\tau_n/\tau_p$.
$L_n,\ L_p$ || cm || Độ dài khuếch tán của electron và lỗ trống || $L_i = \sqrt{D_i\tau_i}$, rút gọn thành $D_i/L_i = \sqrt{D_i/\tau_i}$.
$I_s$ || A || Dòng bão hòa ngược tổng || Hai số hạng trong ngoặc của $I_s$ ứng trực tiếp với tỷ lệ $I_n$ và $I_p$.
`);

  def('12-4', String.raw`
$I_s$ || A || Dòng bão hòa ngược lý tưởng (reverse saturation current) || Gồm tổng phần đóng góp của electron thiểu số bên $p$ và lỗ trống thiểu số bên $n$.
$I$ || µA (A) || Dòng điện thuận tại $V_a = 0{,}5\text{ V}$ || Tính từ phương trình Shockley rồi đổi từ A sang µA ($1\text{ A} = 10^6\text{ µA}$).
`, String.raw`
$\mu_n,\ \mu_p$ || cm²/(V·s) || Độ linh động electron và lỗ trống ở mỗi vùng || Lưu ý bẫy đề bài: phải chọn độ linh động của <b>hạt thiểu số</b> tại vùng mà nó khuếch tán ($\mu_n$ ở vùng $p$, $\mu_p$ ở vùng $n$).
$D_n,\ D_p$ || cm²/s || Hệ số khuếch tán hạt thiểu số || Tính theo Einstein $D = \mu V_T$ từ đúng $\mu$ đã chọn ở bước trên.
$L_n,\ L_p$ || cm || Độ dài khuếch tán hạt thiểu số || $L_n = \sqrt{D_n\tau_n}$ (bên $p$) và $L_p = \sqrt{D_p\tau_p}$ (bên $n$).
$\tau_n,\ \tau_p$ || µs → s || Thời gian sống hạt thiểu số || $\tau_n$ cho electron trong vùng $p$; $\tau_p$ cho lỗ trống trong vùng $n$.
$N_D,\ N_A,\ A,\ V_a$ || cm⁻³, cm², V || Nồng độ pha tạp, diện tích tiết diện và điện áp thuận || Thông số hình học và phân cực của diode.
@VTniqSi
`);

  def('12-5', String.raw`
$V_{\max}$ || V || Điện áp thuận tối đa ở giới hạn tiêm mức thấp || Điện áp tại đó nồng độ lỗ trống biên chạm ngưỡng $p_n = 0{,}1 N_D$.
$I$ || mA (A) || Tổng dòng điện thuận tại $V_{\max}$ || Tổng hai thành phần $I_p$ (vùng $n$ ngắn, thay $L_p$ bằng $W_n$) và $I_n$ (vùng $p$ dài, dùng $L_n$).
`, String.raw`
$W_n$ || µm → cm || Bề rộng vùng trung hòa loại $n$ (neutral n-region width) || Vì $W_n \ll L_p$ (diode ngắn bên $n$), thay $L_p$ bằng $W_n$ trong công thức dòng lỗ trống (phân biệt với $W$ vùng nghèo!).
$p_n,\ p_{n0},\ n_{p0}$ || cm⁻³ || Nồng độ lỗ trống tại biên và hạt thiểu số cân bằng || $p_{n0} = n_i^2/N_D$, $n_{p0} = n_i^2/N_A$; công thức viết gọn $c_{\text{biên}} = c_0 e^{V_a/V_T}$.
$L_n,\ L_p$ || cm || Độ dài khuếch tán electron và lỗ trống || So sánh $W_n$ với $L_p = \sqrt{D_p\tau_p}$ để xác nhận điều kiện vùng $n$ ngắn.
$D_n,\ D_p,\ \tau_n,\ \tau_p$ || cm²/s, µs || Hệ số khuếch tán và thời gian sống hạt thiểu số || Dùng để tính $L_n, L_p$ và dòng hai phía.
$N_A,\ N_D,\ A$ || cm⁻³, cm² || Nồng độ pha tạp hai miền và diện tích tiết diện || Vùng $n$ pha tạp nhẹ hơn nên chạm giới hạn tiêm thấp trước.
@VTniqSi
`);

  def('12-6', String.raw`
$I_s$ || A || Độ lớn dòng bão hòa khuếch tán lý tưởng (diffusion saturation current) || Thành phần dòng ngược do khuếch tán hạt thiểu số, tỉ lệ với $n_i^2$.
$I_g$ || A || Dòng tạo sinh nhiệt trong vùng nghèo (generation current) || Thành phần dòng ngược sinh cặp $e^-$–$h^+$ trong vùng nghèo theo mô hình SRH, tỉ lệ với $n_i W$.
$I_g/I_s$ || — || Tỷ số giữa dòng tạo sinh và dòng khuếch tán lý tưởng || Cho thấy dòng tạo sinh áp đảo hoàn toàn dòng khuếch tán ở diode Si nhiệt độ phòng.
`, String.raw`
$W$ || cm || Bề rộng vùng nghèo tại $V_R = 5\text{ V}$ || Tính theo công thức vùng nghèo đột biến (đơn vị cm) để thế vào $I_g = qAWn_i/(2\tau_0)$.
$V_R,\ V_{bi},\ U,\ F$ || V, cm⁻³ || Điện áp ngược, thế tiếp xúc, tổng thế rơi và nồng độ rút gọn || $U = V_{bi} + V_R$; với $N_A = N_D$ thì $F = N_A/2$.
$\tau_n,\ \tau_p,\ \tau_0$ || µs → s || Thời gian sống hạt thiểu số và thời gian sống tạo sinh vùng nghèo || $\tau_0$ dùng trong công thức SRH cho $I_g$; đổi sang giây.
$D_n,\ D_p,\ L_n,\ L_p$ || cm²/s, cm || Hệ số khuếch tán và độ dài khuếch tán hai loại hạt || Dùng để tính $I_s$.
$N_A,\ N_D,\ A$ || cm⁻³, cm² || Nồng độ pha tạp hai vùng và diện tích tiết diện || Tham gia cả $I_s$, $W$ và $I_g$.
@epsSi
@VTniqSi
`);

  def('12-7', String.raw`
$r_d$ || $\Omega$ || Điện trở khuếch tán / điện trở động tín hiệu nhỏ (diffusion resistance) || Nghịch đảo độ dốc tiếp tuyến đường đặc tuyến $I$–$V$ tại điểm làm việc tĩnh: $r_d = V_T / I_Q$.
$C_d$ || nF (F) || Điện dung khuếch tán tín hiệu nhỏ (diffusion capacitance) || Phản ánh biến thiên lượng điện tích thiểu số tích trữ theo điện áp: $C_d = \tau I_Q / (2V_T)$ (đổi $1\text{ nF} = 10^{-9}\text{ F}$).
`, String.raw`
$I_Q$ || mA → A || Dòng điện phân cực thuận tĩnh (quiescent DC current) || Công thức viết gọn là $I$; đổi sang A ($1\text{ mA} = 10^{-3}\text{ A}$) trước khi thế.
$\tau_n,\ \tau_p,\ \tau$ || µs → s || Thời gian sống hạt thiểu số || Vì $\tau_n = \tau_p = \tau$, dùng chung một $\tau$ trong $C_d = \tau I_Q/(2V_T)$; đổi sang giây.
@VT
`);

  def('12-8', String.raw`
$I_{\max}$ || mA (A) || Dòng điện thuận tối đa cho phép || Rút trực tiếp từ điều kiện giới hạn điện dung khuếch tán $C_d \le 1\text{ nF}$.
$V_{\max}$ || V || Điện áp thuận tối đa tương ứng với $I_{\max}$ || Suy bằng cách đảo phương trình Shockley sau khi đã tính $I_s$.
`, String.raw`
$C_d$ || nF → F || Điện dung khuếch tán (diffusion capacitance) || Với diode $p^+n$ chỉ xét dòng lỗ trống: $C_d = \tau_p I/(2V_T)$; đổi $1\text{ nF} = 10^{-9}\text{ F}$.
$I_s$ || A || Dòng bão hòa ngược (thành phần lỗ trống) || Theo đề chỉ xét thành phần lỗ trống: $I_s \approx q A n_i^2 D_p/(L_p N_D)$.
$r_d$ || $\Omega$ || Điện trở khuếch tán tín hiệu nhỏ || Xuất hiện chung nhóm công thức tín hiệu nhỏ ($C_d = \tau_p/(2r_d)$).
$\tau_p,\ D_p,\ L_p$ || µs, cm²/s, cm || Thời gian sống, hệ số khuếch tán và độ dài khuếch tán lỗ trống || $L_p = \sqrt{D_p\tau_p}$ bên vùng $n$.
$N_A,\ N_D,\ A$ || cm⁻³, cm² || Nồng độ pha tạp hai miền và tiết diện diode || $N_A \gg N_D$ nên lỗ trống phun sang $n$ chi phối.
@VTniqSi
`);

  def('12-9', String.raw`
$t_s/\tau_p$ || — || Tỷ số thời gian lưu trữ chuẩn hóa (normalized storage time) || Kết quả cần tìm là <b>bình phương</b> của đối số $u = \sqrt{t_s/\tau_p}$ sau khi tra ngược bảng hàm $\operatorname{erf}$.
`, String.raw`
$t_s$ || s || Thời gian lưu trữ (storage delay time) || Thời gian cần để dòng ngược $I_R$ rút cạn phần lỗ trống dư tại biên vùng nghèo về mức cân bằng sau khi đảo chiều.
$\tau_p$ || s || Thời gian sống lỗ trống thiểu số || Công thức viết gọn là $\tau$.
$I_F,\ I_R$ || A || Độ lớn dòng thuận ban đầu và dòng ngược khi đảo chiều || Lưu ý $I_R$ ở bài này là độ lớn dòng ngược mạch ngoài (khác với dòng tái hợp $I_R$ ở BJT tuần 15).
$\operatorname{erf}(u)$ || — || Hàm sai số Gauss (error function) || Tra ngược bảng đề cho để tìm $u = \sqrt{t_s/\tau_p}$ rồi bình phương ra $t_s/\tau_p$.
`);

  // ===== TUẦN 13: SCHOTTKY VÀ DỊ THỂ =====
  def('13-0', String.raw`
$\phi_{B0}$ || V || Chiều cao hàng rào Schottky lý tưởng (ideal Schottky barrier height) || Hàng rào thế nhìn từ phía kim loại lên đáy vùng dẫn tại giao diện: $\phi_{B0} = \phi_m - \chi$.
$V_{bi}$ || V || Thế tiếp xúc nội tại / độ uốn dải (built-in potential) || Hàng rào thế nhìn từ phía bán dẫn: $V_{bi} = \phi_{B0} - \phi_n$.
$\lvert E_m\rvert$ || V/cm || Độ lớn điện trường cực đại tại mặt phân cách || Đỉnh điện trường tại $x = 0$ ở cân bằng nhiệt ($V_R = 0$).
`, String.raw`
$\phi_m,\ \chi$ || V || Công thoát kim loại (work function) và ái lực điện tử Si (electron affinity) || Đều quy về đơn vị volt (tương ứng năng lượng $e\phi_m, e\chi$ tính theo eV).
$\phi_n$ || V || Khoảng cách thế từ đáy vùng dẫn đến mức Fermi trong khối $n$ || $\phi_n = (E_c - E_F)/q = V_T\ln(N_c/N_D)$.
$\phi_{Bn}$ || V || Chiều cao rào Schottky hiệu dụng của electron || Với tiếp xúc lý tưởng (không có rào đo riêng), lấy $\phi_{Bn} = \phi_{B0}$.
$W,\ U$ || cm, V || Bề rộng vùng nghèo trong bán dẫn và tổng thế rơi || Vùng nghèo nằm hoàn toàn trong bán dẫn; khi chưa phân cực thì $U = V_{bi}$.
$N_D,\ N_c$ || cm⁻³ || Nồng độ donor và mật độ trạng thái hiệu dụng vùng dẫn Si || Dùng để tính $\phi_n$ và vùng nghèo.
@epsSi
@VTq
`);

  def('13-1', String.raw`
$\phi_{B0}$ || V || Chiều cao hàng rào Schottky lý tưởng (Au/n-Si) || Không đổi theo điện áp phân cực ngược: $\phi_{B0} = \phi_m - \chi$.
$V_{bi}$ || V || Thế tiếp xúc nội tại ở cân bằng nhiệt || Độ uốn dải khi chưa đặt điện áp ngoài: $V_{bi} = \phi_{B0} - \phi_n$.
$x_n$ || µm (cm) || Bề rộng vùng nghèo trong $n$-Si tại $V_R = 1\text{ V}$ và $5\text{ V}$ || Công thức viết là $W$; toàn bộ vùng nghèo nằm phía bán dẫn nên $x_n = W$.
$\lvert E_m\rvert$ || V/cm || Độ lớn điện trường cực đại tại $x = 0$ ở mỗi mức $V_R$ || Tăng theo $\sqrt{V_{bi} + V_R}$: $\lvert E_m\rvert = 2U/x_n$ (dùng $x_n$ theo cm).
`, String.raw`
$\phi_m,\ \chi,\ \phi_n$ || V || Công thoát vàng, ái lực điện tử Si và khoảng Fermi khối $n$ || $\phi_n = V_T\ln(N_c/N_D)$; $\phi_{Bn} = \phi_{B0}$ cho tiếp xúc lý tưởng.
$V_R,\ U$ || V || Điện áp phân cực ngược và tổng thế rơi trên vùng nghèo || $U = V_{bi} + V_R$ (tính riêng cho hai trường hợp $V_R = 1\text{ V}$ và $5\text{ V}$).
$N_D,\ N_c$ || cm⁻³ || Nồng độ donor và mật độ trạng thái hiệu dụng vùng dẫn Si || $N_c = 2{,}8\cdot 10^{19}\text{ cm}^{-3}$ ở $300\text{ K}$.
@epsSi
@VTq
`);

  def('13-2', String.raw`
$V_{bi}$ || V || Thế tiếp xúc nội tại (built-in potential) || Đọc trực tiếp từ giao điểm ngoại suy của đường thẳng $1/C'^2(V_R)$ với trục hoành tại $V_R = -V_{bi}$.
$N_D$ || cm⁻³ || Nồng độ donor trong $n$-GaAs || Rút từ độ dốc $S = \frac{d(1/C'^2)}{dV_R} = \frac{2}{q\varepsilon_s N_D}$.
$\phi_n$ || V || Khoảng cách thế từ $E_c$ đến $E_F$ trong khối $n$-GaAs || $\phi_n = V_T\ln(N_c/N_D)$ với $N_c$ của GaAs.
$\phi_{Bn}$ || V || Chiều cao hàng rào Schottky thực tế đo được || Cộng thêm $\phi_n$ vào thế tiếp xúc: $\phi_{Bn} = V_{bi} + \phi_n$.
`, String.raw`
$C'$ || F/cm² || Điện dung vùng nghèo trên đơn vị diện tích || Liên hệ tuyến tính $\frac{1}{C'^2} = \frac{2(V_{bi}+V_R)}{q\varepsilon_s N_D}$.
$V_R,\ U,\ F$ || V, cm⁻³ || Điện áp ngược, tổng thế rơi và nồng độ rút gọn || $U = V_{bi} + V_R$; tiếp xúc kim loại–bán dẫn là một phía nên thay $F = N_D$.
$N_c$ || cm⁻³ || Mật độ trạng thái hiệu dụng vùng dẫn GaAs || $N_c = 4{,}7\cdot 10^{17}\text{ cm}^{-3}$ ở $300\text{ K}$.
$\phi_{B0},\ \phi_m,\ \chi$ || V || Ký hiệu rào lý tưởng trong bảng công thức || Phép đo $C$–$V$ cho trực tiếp $\phi_{Bn}$ thực nghiệm mà không cần biết $\phi_m$ và $\chi$.
@epsGaAs
@VTq
`);

  def('13-3', String.raw`
$V_{bi}$ || V || Thế tiếp xúc nội tại của W/n-Si || Độ uốn dải ở cân bằng: $V_{bi} = \phi_{B0} - \phi_n$.
$\lvert E_m\rvert$ || V/cm || Độ lớn điện trường cực đại tại giao diện ở $V_R = 5\text{ V}$ || Điện trường này kéo hạ đỉnh hàng rào Schottky.
$\Delta\phi$ || mV (V) || Độ hạ thấp hàng rào do hiệu ứng lực ảnh (image-force barrier lowering) || Tính theo volt từ $\Delta\phi = 2 E_m x_m = \sqrt{qE_m/(4\pi\varepsilon_s)}$ rồi đổi sang mV ($1\text{ V} = 1000\text{ mV}$).
$x_m$ || nm (cm) || Khoảng cách từ giao diện đến vị trí đỉnh rào mới || Tính theo cm từ $x_m = \sqrt{q/(16\pi\varepsilon_s E_m)}$ rồi đổi sang nm ($1\text{ cm} = 10^7\text{ nm}$).
`, String.raw`
$\phi_{B0},\ \phi_m,\ \chi$ || V || Chiều cao rào lý tưởng, công thoát W và ái lực điện tử Si || $\phi_{B0} = \phi_m - \chi$ (khi chưa kể hạ rào ảnh).
$\phi_n$ || V || Khoảng cách Fermi trong khối $n$-Si || $\phi_n = V_T\ln(N_c/N_D)$.
$V_R,\ U,\ W$ || V, cm || Điện áp ngược, tổng thế rơi và bề rộng vùng nghèo || $U = V_{bi} + V_R$.
$N_D,\ N_c$ || cm⁻³ || Nồng độ donor và mật độ trạng thái hiệu dụng vùng dẫn Si || Dùng tính $\phi_n$ và $\lvert E_m\rvert$.
@epsSi
@VTq
`);

  def('13-4', String.raw`
$\phi_n$ || V || Khoảng cách thế từ $E_c$ đến $E_F$ trong khối $n$-Si || $\phi_n = V_T\ln(N_c/N_D)$.
$V_{bi}$ || V || Thế tiếp xúc nội tại (độ uốn dải) || Dùng trực tiếp rào đo được: $V_{bi} = \phi_{Bn} - \phi_n$.
$J_s$ || A/cm² || Mật độ dòng bão hòa ngược phát xạ nhiệt điện tử (saturation current density) || Tính theo phương trình Richardson–Dushman: $J_s = A^* T^2 e^{-\phi_{Bn}/V_T}$.
$V_a$ || V || Điện áp phân cực thuận cần đặt để đạt $J = 5\text{ A/cm}^2$ || Rút bằng cách đảo hàm mũ: $V_a = V_T\ln(1 + J/J_s)$.
`, String.raw`
$\phi_{Bn}$ || V || Chiều cao hàng rào Schottky đo được thực tế || Ưu tiên dùng thẳng giá trị đo $\phi_{Bn} = 0{,}89\text{ V}$ thay cho $\phi_{B0} = \phi_m - \chi$.
$A^*$ || A/(cm²·K²) || Hằng số Richardson hiệu dụng (effective Richardson constant) || Hằng số vật liệu đặc trưng cho mật độ dòng phát xạ nhiệt của electron trong $n$-Si.
$J$ || A/cm² || Mật độ dòng điện thuận mục tiêu || Dòng trên một đơn vị diện tích tiết diện ($5\text{ A/cm}^2$).
$N_D,\ N_c$ || cm⁻³ || Nồng độ donor và mật độ trạng thái hiệu dụng vùng dẫn Si || Dùng để tính $\phi_n$.
@VT
`);

  def('13-5', String.raw`
$V_a$ || V || Điện áp phân cực thuận chung của hai diode mắc song song || Điện áp để tổng dòng qua cả hai nhánh $I = I_{pn} + I_{Sch}$ đạt $0{,}8\text{ mA}$.
`, String.raw`
$J_{s,pn},\ J_{s,Sch}$ || A/cm² || Mật độ dòng bão hòa ngược của diode $p$-$n$ và diode Schottky || Mắc song song cùng tiết diện nên gộp thành $I_{s,\text{tổng}} = A(J_{s,pn} + J_{s,Sch})$.
$I_s,\ I$ || A || Dòng bão hòa tương đương và tổng dòng thuận || Đổi tổng dòng $I = 0{,}8\text{ mA} = 8\cdot 10^{-4}\text{ A}$.
$A,\ n$ || cm², — || Diện tích tiết diện chung và hệ số lý tưởng || Hai diode lý tưởng có $n = 1$.
@VT
`);

  def('13-6', String.raw`
$W$ || nm (cm) || Bề rộng vùng điện tích không gian ở cân bằng nhiệt || Bề rộng mũi rào thế; cần đổi từ cm sang nm ($1\text{ cm} = 10^7\text{ nm}$) để đánh giá khả năng xuyên hầm Ohmic.
`, String.raw`
$N_D$ || cm⁻³ || Nồng độ donor pha tạp siêu nặng trong $n$-GaAs || $N_D$ rất lớn làm $W \propto 1/\sqrt{N_D}$ co mỏng xuống cỡ chục nm.
$V_{bi},\ U$ || V || Thế tiếp xúc nội tại và tổng thế rơi vùng nghèo || Ở trạng thái cân bằng ($V_R = 0$) nên $U = V_{bi}$.
$E_m$ || V/cm || Cường độ điện trường cực đại tại giao diện || Xuất hiện cùng nhóm công thức vùng nghèo kim loại–bán dẫn.
@epsGaAs
@qOnly
`);

  def('13-7', String.raw`
$\Delta E_c$ || eV || Độ lệch (bước nhảy) đáy vùng dẫn (conduction band offset) || Chênh lệch mức $E_c$ giữa hai bán dẫn tại mặt phân cách theo quy tắc Anderson: $\Delta E_c = q\lvert\chi_1 - \chi_2\rvert$.
$\Delta E_v$ || eV || Độ lệch (bước nhảy) đỉnh vùng hóa trị (valence band offset) || Với dị tiếp giáp loại I lồng nhau: $\Delta E_v = \lvert\Delta E_g\rvert - \Delta E_c$.
`, String.raw`
$E_g,\ \Delta E_g$ || eV || Độ rộng vùng cấm mỗi vật liệu và độ chênh vùng cấm || $\Delta E_g = E_{g,\text{AlGaAs}} - E_{g,\text{GaAs}}$.
$\chi_{\text{AlAs}},\ \chi_{\text{GaAs}}$ || V || Ái lực điện tử của AlAs và GaAs || Dùng nội suy tuyến tính $\chi(\text{Al}_x\text{Ga}_{1-x}\text{As}) = x\chi_{\text{AlAs}} + (1-x)\chi_{\text{GaAs}}$ với $x = 0{,}3$.
$\chi_1,\ \chi_2$ || V || Ái lực điện tử của hai bán dẫn trong công thức tổng quát || Nhân với $q$ (hay $e$) để đổi chênh lệch volt sang năng lượng eV.
`);

  def('13-8', String.raw`
$\Delta E_c$ || eV || Bước nhảy đáy vùng dẫn tại mặt phân cách Ge/GaAs || Tính theo quy tắc Anderson từ chênh lệch ái lực điện tử: $\Delta E_c = q\lvert\chi_{\text{Ge}} - \chi_{\text{GaAs}}\rvert$.
$\Delta E_v$ || eV || Bước nhảy đỉnh vùng hóa trị tại mặt phân cách Ge/GaAs || $\Delta E_v = \lvert\Delta E_g\rvert - \Delta E_c$; ở đây GaAs có vùng cấm rộng hơn nên $E_v$ tụt sâu hơn Ge.
$V_{bi}$ || V || Thế tiếp xúc nội tại của dị tiếp giáp $n$-Ge / $p$-GaAs || Không dùng công thức đồng chất vì hai bên khác vật liệu; gồm $\Delta E_v/q$ cộng số hạng logarit.
`, String.raw`
$\chi_1,\ \chi_2,\ E_g$ || V, eV || Ái lực điện tử và độ rộng vùng cấm của Ge và GaAs || Cho theo thứ tự (Ge, GaAs).
$N_D,\ N_A$ || cm⁻³ || Nồng độ donor trong $n$-Ge và acceptor trong $p$-GaAs || Cho nồng độ hạt đa số của từng miền.
$n_{i,\text{Ge}},\ p_{n0}$ || cm⁻³ || Nồng độ nội tại và nồng độ lỗ trống cân bằng bên $n$-Ge || $p_{n0} = n_{i,\text{Ge}}^2 / N_D$ (đứng ở mẫu số trong logarit của $V_{bi}$).
$N_{v,n},\ N_{v,p}$ || cm⁻³ || Mật độ trạng thái hiệu dụng vùng hóa trị phía $n$ (Ge) và phía $p$ (GaAs) || Chỉ số phụ $n, p$ chỉ loại bán dẫn của từng phía ($N_{v,n} = N_{v,\text{Ge}}$, $N_{v,p} = N_{v,\text{GaAs}}$).
@VTq
`);

  def('13-9', String.raw`
$d$ || nm (cm) || Chiều dày lớp AlGaAs pha tạp donor || Tính theo cm từ điều kiện khóa kênh 2-DEG rồi đổi sang nm ($1\text{ cm} = 10^7\text{ nm}$).
`, String.raw`
$V_{off}$ || V || Điện áp ngưỡng khóa kênh 2-DEG (pinch-off / threshold voltage) || Điện áp cổng tại đó lớp AlGaAs vừa nghèo hoàn toàn; chú ý dấu âm $V_{off} = -0{,}3\text{ V}$.
$\phi_{Bn}$ || V || Chiều cao rào Schottky cổng kim loại / AlGaAs || Hằng số rào thế ở bề mặt cổng trên cùng.
$\Delta E_c$ || eV || Bước nhảy đáy vùng dẫn tại mặt phân cách AlGaAs/GaAs || Chia cho $q$ để quy về đơn vị volt ($\Delta E_c/q = 0{,}22\text{ V}$) khi cộng trừ với $\phi_{Bn}$ và $V_{off}$.
$N_D$ || cm⁻³ || Nồng độ donor pha tạp đều trong lớp AlGaAs || Tạo độ sụt thế parabol $V_{p2} = q N_D d^2/(2\varepsilon_s)$ xuyên qua chiều dày $d$.
$\varepsilon_r,\ \varepsilon_0,\ \varepsilon$ || F/cm || Hằng số điện môi của lớp $\text{Al}_{0{,}3}\text{Ga}_{0{,}7}\text{As}$ || $\varepsilon_r = 12{,}2$, $\varepsilon_0 = 8{,}85\cdot 10^{-14}\text{ F/cm}$, $\varepsilon = \varepsilon_s = \varepsilon_r\varepsilon_0$.
@qOnly
`);

  // ===== TUẦN 14: TRANSISTOR TRƯỜNG JFET =====
  def('14-0', String.raw`
$V_{p0}$ || V || Điện áp thắt kênh nội tại (internal pinch-off voltage) || Tổng hiệu điện thế ngược đặt lên tiếp giáp cổng–kênh (bao gồm cả $V_{bi}$) vừa đủ để vùng nghèo ăn hết nửa bề dày kênh ($h = a$); luôn mang dấu dương.
$V_p$ || V || Điện áp thắt kênh hiệu dụng / áp khóa cổng–nguồn (pinch-off voltage) || Điện áp ngoài $V_{GS}$ cần đặt để khóa kênh khi $V_{DS} = 0$, có kể đến thế tiếp xúc $V_{bi}$. Với kênh $n$: $V_p = V_{bi} - V_{p0} < 0$.
$a - h$ || µm || Nửa bề dày phần kênh dẫn còn lại (độ mở kênh $b$) || Phần kênh dẫn hẹp nhất nằm ở đầu cực máng $D$; khi $h \ge a$ (tức $V_{DS} \ge V_{DS,\text{sat}}$) thì kênh đã thắt kín nên lấy $a - h = 0$, không lấy số âm.
$V_{DS,\text{sat}}$ || V || Điện áp máng–nguồn bão hòa (saturation drain–source voltage) || Giá trị $V_{DS}$ vừa làm thắt kênh tại đầu máng $D$ ứng với từng mức $V_{GS}$: $V_{DS,\text{sat}} = V_{GS} - V_p$.
`, String.raw`
$V_{bi}$ || V || Thế tiếp xúc nội tại cổng–kênh (built-in potential) || Rào thế nội tại của tiếp giáp $p^+$-$n$ giữa cổng và kênh ở cân bằng nhiệt.
$h$ || µm (cm) || Bề rộng vùng nghèo ăn từ một biên cổng vào thân kênh || Phụ thuộc tổng thế ngược tại đầu máng theo $h/a = \sqrt{U_n / V_{p0}}$.
$a$ || µm → cm || Nửa bề dày kênh dẫn (channel half-thickness) || Khoảng cách từ trục tâm đến một tiếp giáp cổng (tổng bề dày kênh là $2a$); đổi $1\text{ µm} = 10^{-4}\text{ cm}$ khi tính $V_{p0}$.
$U_n$ || V || Tổng thế phân cực ngược tại đầu cực máng $D$ (kênh $n$) || $U_n = V_{bi} + V_{DS} - V_{GS}$ (trong công thức viết gọn là $U$).
$V_{GS},\ V_{DS}$ || V || Điện áp cổng–nguồn và điện áp máng–nguồn || $V_{GS} = V_G - V_S \le 0$ để phân cực ngược cổng $p^+$; $V_{DS} = V_D - V_S \ge 0$ để kéo dòng qua kênh $n$.
$N_D,\ N_A,\ N_{ch}$ || cm⁻³ || Nồng độ pha tạp kênh và cổng || $N_D$ là nồng độ donor trong kênh $n$ (đóng vai trò $N_{ch}$ trong $V_{p0}$); $N_A$ là nồng độ acceptor trong hai cổng $p^+$.
@niEpsGaAs
@VTq
`);

  def('14-1', String.raw`
$N_A$ || cm⁻³ || Nồng độ pha tạp acceptor trong kênh dẫn $p$ || Đóng vai trò $N_{ch}$ trong công thức $V_{p0} = q N_{ch} a^2 / (2\varepsilon_s)$, rút ngược ra từ $V_{p0}$ và $a$.
$V_p$ || V || Điện áp thắt kênh hiệu dụng / áp khóa cổng–nguồn (pinch-off voltage) || Điện áp ngoài $V_{GS}$ khóa kênh khi $V_{SD} = 0$, có kể đến $V_{bi}$. Với JFET kênh $p$: $V_p = V_{p0} - V_{bi} > 0$.
$V_{GS}$ || V || Điện áp cổng–nguồn cần đặt để mở kênh còn $a - h = 0{,}15\text{ µm}$ || Với kênh $p$, $V_{GS} \ge 0$ làm phân cực ngược cổng $n^+$ so với kênh $p$.
$V_{SD,\text{sat}}$ || V || Điện áp nguồn–máng bão hòa (saturation source–drain voltage) || Giá trị $V_{SD}$ vừa thắt kênh tại đầu máng khi $V_{GS} = 0$: $V_{SD,\text{sat}} = V_p - V_{GS}$.
`, String.raw`
$V_{p0}$ || V || Điện áp thắt kênh nội tại (internal pinch-off voltage) || Tổng thế ngược (gồm cả $V_{bi}$) cần để $h = a$; đề cho sẵn $V_{p0} = 2{,}75\text{ V}$.
$V_{bi}$ || V || Thế tiếp xúc nội tại của tiếp giáp cổng $n^+$–kênh $p$ || Tính từ $N_A, N_D, n_i$ sau khi đã tìm được $N_A$.
$a,\ h,\ a - h$ || µm (cm) || Nửa bề dày kênh, bề rộng vùng nghèo và độ mở kênh còn lại ($b$) || Khi còn $a - h = 0{,}15\text{ µm}$ thì $h = a - 0{,}15\text{ µm}$; đổi $a$ sang cm khi tính $N_A$.
$U_p,\ V_{SD}$ || V || Tổng thế phân cực ngược tại đầu máng (kênh $p$) và áp nguồn–máng || $U_p = V_{bi} + V_{SD} + V_{GS}$, với $V_{SD} = V_S - V_D = -V_{DS} \ge 0$.
$N_D$ || cm⁻³ || Nồng độ donor ở vùng cổng $n^+$ || Tham gia tính thế tiếp xúc $V_{bi}$.
@niEpsGaAs
@VTq
`);

  def('14-2', String.raw`
$a$ || µm (cm) || Nửa bề dày kênh dẫn cần thiết kế || Tính theo cm từ $V_{p0} = q N_A a^2/(2\varepsilon_s)$ rồi đổi sang µm ($1\text{ cm} = 10^4\text{ µm}$).
$V_{p0}$ || V || Điện áp thắt kênh nội tại (internal pinch-off voltage) || Với kênh $p$: $V_{p0} = V_p + V_{bi}$ (cộng thêm $V_{bi}$ vào mục tiêu $V_p$).
$V_{SD,\text{sat}}$ || V || Điện áp nguồn–máng bão hòa tại $V_{GS} = 0\text{ V}$ và $1{,}5\text{ V}$ || Điểm bắt đầu thắt kênh ở cực máng của JFET kênh $p$: $V_{SD,\text{sat}} = V_p - V_{GS}$.
`, String.raw`
$V_p$ || V || Điện áp thắt kênh hiệu dụng mục tiêu || Đề yêu cầu thiết kế kênh $p$ đạt $V_p = +3\text{ V}$.
$V_{bi}$ || V || Thế tiếp xúc nội tại tiếp giáp cổng $n^+$–kênh $p$ || Tính trước từ $N_D, N_A, n_i$ để suy ra $V_{p0}$.
$V_{GS},\ V_{SD},\ U_p$ || V || Điện áp cổng–nguồn, nguồn–máng và tổng thế ngược kênh $p$ || $U_p = V_{bi} + V_{SD} + V_{GS}$; các ký hiệu $h, b$ trong công thức lần lượt là bề rộng vùng nghèo và độ mở kênh.
$N_A,\ N_D,\ N_{ch}$ || cm⁻³ || Nồng độ acceptor trong kênh $p$ và donor ở cổng $n^+$ || Trong công thức $V_{p0}$, nồng độ kênh $N_{ch}$ chính là $N_A$.
@niEpsSi
@VTq
`);

  def('14-3', String.raw`
$a$ || µm (cm) || Nửa bề dày kênh dẫn $n$ cần thiết kế || Rút từ $V_{p0} = q N_D a^2/(2\varepsilon_s)$ rồi đổi sang µm.
$V_{p0}$ || V || Điện áp thắt kênh nội tại (internal pinch-off voltage) || Tổng thế ngược (gồm cả $V_{bi}$) để thắt kín kênh $h = a$; luôn dương và lớn hơn $\lvert V_p\rvert$.
$V_p$ || V || Điện áp thắt kênh hiệu dụng cổng–nguồn (pinch-off voltage) || Điện áp cổng $V_{GS}$ khóa kênh khi $V_{DS} = 0$; chú ý xác định đúng dấu theo đặc tính JFET kênh $n$.
`, String.raw`
$V_{DS,\text{sat}},\ V_{GS}$ || V || Điện áp máng–nguồn bão hòa yêu cầu và điện áp cổng–nguồn || Liên hệ với $V_p$ qua $V_{DS,\text{sat}} = V_{GS} - V_p$ tại $V_{GS} = 0\text{ V}$.
$V_{bi}$ || V || Thế tiếp xúc nội tại tiếp giáp cổng $p^+$–kênh $n$ || Dùng để đổi giữa $V_p$ và $V_{p0}$.
$N_D,\ N_A,\ N_{ch}$ || cm⁻³ || Nồng độ donor trong kênh $n$ và acceptor ở cổng $p^+$ || Trong công thức $V_{p0}$, nồng độ kênh $N_{ch}$ chính là $N_D$.
$U_n,\ h,\ b$ || V, µm || Tổng thế ngược đầu máng, bề rộng vùng nghèo và độ mở kênh || Xuất hiện trong bộ công thức chung của JFET.
@niEpsSi
@VTq
`);

  // ===== TUẦN 15: TRANSISTOR LƯỠNG CỰC BJT =====
  def('15-0', String.raw`
$\beta$ || — || Hệ số khuếch đại dòng emitter chung (common-emitter current gain) || Tỷ số giữa dòng collector và dòng base: $\beta = I_C/I_B = \alpha/(1-\alpha)$.
$I_E$ || µA || Cường độ dòng cực emitter (emitter current) || Dòng tổng rời cực phát: $I_E = I_C / \alpha$ (chú ý quy đổi mọi dòng về cùng đơn vị µA).
$I_B$ || µA || Cường độ dòng cực base (base current) || Dòng cực gốc điều khiển: $I_B = I_C / \beta = I_E - I_C$.
`, String.raw`
$I_C$ || µA / mA → µA || Cường độ dòng cực collector (collector current) || Đổi các giá trị mA sang µA ($1\text{ mA} = 1000\text{ µA}$) để nhập đồng nhất theo yêu cầu đề.
$\alpha$ || — || Hệ số truyền dòng base chung (common-base current gain) || Tỷ lệ dòng emitter tới được collector: $\alpha = I_C / I_E$ (rất gần $1$).
$V_{BE}$ || V || Điện áp phân cực thuận chuyển tiếp base–emitter || Quy định dòng collector theo hàm mũ $I_C = I_S e^{V_{BE}/V_T}$ (mỗi $+0{,}07\text{ V}$ làm $I_C$ tăng $\approx 15$ lần). Ở bài này đề đã cho sẵn $I_C$ tại 3 mức $V_{BE}$, và vì $\alpha, \beta$ không phụ thuộc $V_{BE}$ nên không cần thay $V_{BE}$ khi tính $I_E, I_B$.
$I_S,\ V_T$ || A, V || Dòng bão hòa BJT và điện áp nhiệt ($V_T = 0{,}0259\text{ V}$ ở $300\text{ K}$) || Xuất hiện trong công thức $I_C = I_S e^{V_{BE}/V_T}$ và $\Delta V_{BE} = V_T\ln(I_{C2}/I_{C1})$ khi cần liên hệ giữa $V_{BE}$ và $I_C$.
`);

  def('15-1', String.raw`
$p_{E0},\ n_{B0},\ p_{C0}$ || cm⁻³ || Ba nồng độ hạt thiểu số ở trạng thái cân bằng nhiệt || Lần lượt là lỗ trống trong Emitter ($n$), electron trong Base ($p$) và lỗ trống trong Collector ($n$), đều tính bằng $n_i^2 / N_{\text{miền}}$.
$n_B(0),\ p_E(0)$ || cm⁻³ || Nồng độ hạt thiểu số tại hai mép chuyển tiếp BE || $n_B(0)$: electron phun sang biên Base ($x=0$); $p_E(0)$: lỗ trống phun ngược sang biên Emitter khi đặt $V_{BE}$.
`, String.raw`
$N_E,\ N_B,\ N_C$ || cm⁻³ || Nồng độ pha tạp ba vùng Emitter ($n$), Base ($p$) và Collector ($n$) || Nồng độ hạt đa số của từng vùng trong BJT $n$-$p$-$n$.
$V_{BE}$ || V || Điện áp phân cực thuận chuyển tiếp BE || Đóng vai trò là $V_a$ trong hệ số tiêm mũ $e^{V_{BE}/V_T}$.
$c_0,\ c_{\text{biên}}$ || cm⁻³ || Ký hiệu tổng quát nồng độ thiểu số cân bằng và tại biên || Trong công thức viết gọn $c_{\text{biên}} = c_0 e^{V_a/V_T}$ (cũng như $p_{n0}, n_{p0}$ cho diode $p$-$n$).
@VTniSi
`);

  def('15-2', String.raw`
$\gamma$ || — || Hiệu suất phun của cực phát (emitter injection efficiency) || Tỷ lệ dòng hạt có ích phun từ E vào B trên tổng dòng phun qua BE: $\gamma = I_{nE}/(I_{nE}+I_{pE})$.
$\alpha_T$ || — || Hệ số vận chuyển qua base (base transport factor) || Tỷ lệ electron phun vào Base sống sót tới được Collector: $\alpha_T = I_{nC}/I_{nE}$.
$\delta$ || — || Hệ số tái hợp vùng nghèo BE (recombination factor) || Tỷ lệ dòng phun tránh được tái hợp trong vùng nghèo BE: $\delta = (I_{nE}+I_{pE})/(I_{nE}+I_{pE}+I_R)$.
$\alpha,\ \beta$ || — || Hệ số truyền dòng và hệ số khuếch đại dòng || $\alpha = \gamma\alpha_T\delta$ và $\beta = \alpha/(1-\alpha)$ (nhập dạng số thập phân).
$I_{nC},\ I_{pE},\ I_R$ (mới) || µA || Ba thành phần dòng sau khi thiết kế lại || Tìm khi giữ nguyên $I_{nE} = 500\text{ µA}$, yêu cầu $\beta = 120$ và $\gamma = \alpha_T = \delta$.
`, String.raw`
$I_{nE}$ || µA || Dòng electron phun từ Emitter vào Base || Thành phần dòng hạt có ích chính trong BJT $n$-$p$-$n$.
$I_{pE}$ || µA || Dòng lỗ trống phun ngược từ Base về Emitter || Tổn hao làm giảm hiệu suất phun $\gamma$.
$I_{nC}$ || µA || Dòng electron khuếch tán qua Base tới Collector || Phần còn lại của $I_{nE}$ sau khi trừ tái hợp trong Base trung hòa.
$I_R$ || µA || Dòng tái hợp trong vùng nghèo BE || Lưu ý ở BJT, $I_R$ là dòng tái hợp BE (khác dòng ngược diode).
$S$ || µA || Ký hiệu trung gian trong bảng công thức || Tổng dòng phun hai chiều qua BE (chưa kể tái hợp vùng nghèo): $S = I_{nE} + I_{pE}$.
$I_G,\ I_{pC0}$ || µA || Các thành phần dòng rò chuyển tiếp BC || Dòng tạo sinh và dòng lỗ trống ngược ở BC; không phụ thuộc $V_{BE}$ nên không đi vào định nghĩa $\gamma, \alpha_T, \delta$.
`);

  def('15-3', String.raw`
$r_o$ || kΩ || Điện trở đầu ra tín hiệu nhỏ (output resistance) || Độ dốc ngược của đường đặc tuyến $I_C$–$V_{CE}$: $r_o = (V_A + V_{CE})/I_C$ (chú ý $\text{V}/\text{mA} = \text{k}\Omega$).
$g_o$ || µS || Điện dẫn đầu ra (output conductance) || Nghịch đảo của điện trở đầu ra: $g_o = 1/r_o$ ($1/\text{k}\Omega = 1000\text{ µS}$).
$I'_C$ || mA || Dòng collector mới sau khi tăng $V_{CE}$ lên $4\text{ V}$ || Tăng tuyến tính theo hiệu ứng Early: $I'_C = I_C + g_o\Delta V_{CE}$.
`, String.raw`
$V_A$ || V || Điện áp Early (Early voltage) || Độ lớn giao điểm trên trục hoành âm $(-V_A, 0)$ khi ngoại suy các đường đặc tuyến $I_C$–$V_{CE}$; $V_A$ càng lớn thì nguồn dòng càng lý tưởng.
$V_{CE},\ \Delta V_{CE}$ || V || Điện áp collector–emitter ban đầu và độ tăng điện áp || Ở bài này $V_{CE} = 2\text{ V}$ và $\Delta V_{CE} = 4 - 2 = 2\text{ V}$.
$I_C$ || mA || Dòng collector ban đầu tại điểm tĩnh $V_{CE} = 2\text{ V}$ || Cho riêng cho hai transistor để so sánh.
$V_{BE}$ || V || Điện áp base–emitter giữ không đổi || Điều kiện giữ cùng một đường cong đặc tuyến ra khi thay đổi $V_{CE}$.
`);

  def('15-4', String.raw`
$x_B$ || µm (cm) || Chiều rộng vùng Base tối thiểu (minimum metallurgical base width) || Giá trị vừa bằng phần vùng nghèo chuyển tiếp BC lan vào trong Base tại điện áp xuyên thấu $V_{pt}$.
`, String.raw`
$V_{pt}$ || V || Điện áp đánh thủng xuyên thấu (punch-through voltage) || Điện áp phân cực ngược đặt trên chuyển tiếp BC làm vùng nghèo BC chạm tới biên BE.
$N_B,\ N_C,\ N_E$ || cm⁻³ || Nồng độ pha tạp vùng Base, Collector và Emitter || $N_B$ và $N_C$ quyết định vùng nghèo BC; $N_E$ là dữ kiện cấu trúc không tham gia khi đã bỏ qua vùng nghèo BE.
$V_{bi}$ || V || Thế tiếp xúc chuyển tiếp BC || Đề cho phép bỏ qua $V_{bi}$ so với $V_{pt} = 15\text{ V}$.
@epsSi
@qOnly
`);

  // ===== TUẦN 16: BONUS GIẢN ĐỒ NĂNG LƯỢNG 2D =====
  def('16-0', String.raw`
$E_c,\ E_v$ || eV || Đáy vùng dẫn (conduction band edge) và đỉnh vùng hóa trị (valence band edge) || Hai đường biên cách nhau đúng độ rộng vùng cấm $E_g$ cố định của Si.
$E_{Fi}$ || eV || Mức Fermi nội tại (intrinsic Fermi level) || Nằm gần chính giữa vùng cấm, uốn song song với $E_c$ và $E_v$.
$E_F$ || eV || Mức Fermi (Fermi energy level) || Mốc chuẩn năng lượng của hệ electron trong mẫu ở cân bằng nhiệt.
$\mathcal{E}_x$ || V/cm || Cường độ điện trường nội tại theo trục $x$ || Công thức viết gọn là $E$; liên hệ trực tiếp với độ dốc của đường $E_c(x)$.
`, String.raw`
$N_D(x)$ || cm⁻³ || Phân bố nồng độ tạp chất donor theo vị trí $x$ || Giảm dần theo chiều $+x$, làm khoảng cách $E_c - E_F$ biến đổi dọc theo mẫu.
$x$ || — || Trục tọa độ dọc theo thanh bán dẫn || Chiều dương $+x$ hướng từ trái sang phải trên giản đồ 2D.
$\Delta V,\ \Delta E_c$ || V, eV || Độ biến thiên điện thế và độ dịch chuyển đáy vùng dẫn || Liên hệ qua $\Delta E_c = -q\Delta V$.
$V_T,\ q$ || V, C || Điện áp nhiệt và điện tích nguyên tố || Xuất hiện trong hệ thức điện trường nội $E = -V_T(\ln n)'$.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-1', String.raw`
$F_n - E_{Fi}$ || eV || Khoảng cách từ mức chuẩn Fermi electron tới mức nội tại || Đo độ lệch của $F_n$ phía trên $E_{Fi}$: $F_n - E_{Fi} = kT\ln(n/n_i)$.
$E_{Fi} - F_p$ || eV || Khoảng cách từ mức nội tại tới mức chuẩn Fermi lỗ trống || Đo độ lệch của $F_p$ phía dưới $E_{Fi}$: $E_{Fi} - F_p = kT\ln(p/n_i)$.
$F_n - F_p$ || eV || Tổng độ tách giữa hai mức chuẩn Fermi || Biểu thị mức độ mất cân bằng nhiệt dưới chiếu sáng: $F_n - F_p = (F_n - E_{Fi}) + (E_{Fi} - F_p)$.
`, String.raw`
$E_c,\ E_v,\ E_{Fi},\ E_{F0}$ || eV || Các mức năng lượng cân bằng của $p$-Si || $E_{F0}$ là mức Fermi ban đầu khi chưa chiếu sáng (nằm dưới $E_{Fi}$ do mẫu loại $p$).
$F_n,\ F_p$ || eV || Hai mức chuẩn Fermi (quasi-Fermi levels) khi chiếu sáng || $F_n$ mô tả nồng độ electron $n$; $F_p$ mô tả nồng độ lỗ trống $p$ (công thức viết $E_i$ thay cho $E_{Fi}$).
$N_A,\ \delta n,\ \delta p$ || cm⁻³ || Nồng độ acceptor và nồng độ hạt tải dư sinh quang || Tổng nồng độ sau chiếu sáng là $p = N_A + \delta p$ và $n = n_0 + \delta n$ với $n_0 = n_i^2/N_A$.
$kT,\ n_i,\ T$ || eV, cm⁻³, K || Năng lượng nhiệt, nồng độ nội tại Si và nhiệt độ || $kT = 0{,}0259\text{ eV}$, $n_i = 1{,}5\cdot 10^{10}\text{ cm}^{-3}$ ở $T = 300\text{ K}$.
`, 'Đại lượng cần tính & ghi nhãn');

  def('16-2', String.raw`
$eV_{bi}$ || eV || Độ cao hàng rào thế tiếp xúc (built-in potential energy barrier) || Độ chênh mức năng lượng giữa hai vùng trung hòa $p^+$ và $n$ ở cân bằng nhiệt.
$E_F$ || eV || Mức Fermi cân bằng nhiệt || Đường chuẩn ngang (hoặc $E_{Fn}, E_{Fp}$ khi so sánh các phương án).
$x_p,\ x_n$ || µm || Bề rộng vùng nghèo lấn vào phía $p^+$ và phía $n$ || Liên hệ theo trung hòa điện tích hai phía $N_A x_p = N_D x_n$.
$\mathcal{E}$ || V/cm || Vectơ điện trường nội tại trong vùng nghèo || Hướng dọc theo chiều giảm điện thế (phụ thuộc dấu độ dốc dải $E_c$).
`, String.raw`
$N_A,\ N_D,\ F$ || cm⁻³ || Nồng độ pha tạp hai phía và nồng độ rút gọn || Đề cho chuyển tiếp bất đối xứng mạnh $N_A \gg N_D$; $F = N_A N_D/(N_A + N_D)$.
$W,\ U,\ V_a$ || µm, V || Tổng bề rộng vùng nghèo, tổng thế rơi và điện áp đặt ngoài || Ở cân bằng nhiệt có $V_a = 0$, $U = V_{bi}$ và $W = x_p + x_n$.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-3', String.raw`
$E_{Fn},\ E_{Fp}$ || eV || Mức Fermi ở vùng trung hòa $n$ và vùng trung hòa $p$ || Tách nhau một đoạn đúng bằng $eV_R$ khi đặt điện áp ngược $V_R$.
$e(V_{bi} + V_R)$ || eV || Tổng độ cao hàng rào thế khi phân cực ngược || Rào thế năng cản hạt đa số giữa hai vùng trung hòa.
$W$ || µm || Bề rộng vùng nghèo dưới phân cực ngược || Biến thiên theo $\sqrt{U} = \sqrt{V_{bi} + V_R}$.
`, String.raw`
$V_R,\ V_{bi},\ U$ || V || Điện áp phân cực ngược, thế tiếp xúc và tổng thế rơi || $V_R = 4\text{ V}$ đặt cực dương vào $n$, cực âm vào $p$; $U = V_{bi} + V_R$.
$E_c,\ E_v,\ E_{Fi}$ || eV || Ba đường đặc trưng của giản đồ vùng năng lượng || Đáy vùng dẫn, đỉnh vùng hóa trị và mức nội tại uốn cong qua vùng nghèo.
$F,\ x_n,\ x_p$ || cm⁻³, µm || Ký hiệu vùng nghèo trong bảng công thức || Tham gia công thức bề rộng vùng nghèo đột biến.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-4', String.raw`
$E_{Fn},\ E_{Fp}$ || eV || Mức Fermi ở vùng $n$ và vùng $p$ khi phân cực thuận || Tách nhau một đoạn $eV_a$ theo cực tính nguồn đặt ngoài.
$e(V_{bi} - V_a)$ || eV || Chiều cao hàng rào thế còn lại khi phân cực thuận || Chênh lệch năng lượng giữa hai miền trung hòa dưới điện áp $V_a = 0{,}55\text{ V}$.
$W$ || µm || Bề rộng vùng nghèo khi phân cực thuận || Thay đổi theo căn bậc hai của rào thế còn lại.
`, String.raw`
$V_a,\ V_{bi}$ || V || Điện áp phân cực thuận và thế tiếp xúc cân bằng || Cực dương nối vào $p$, cực âm nối vào $n$.
$e^-,\ h^+$ || — || Electron và lỗ trống || Hạt tải đa số hai bên được phun vượt rào thành hạt thiểu số phía đối diện.
$p_{n0},\ n_{p0},\ c_{\text{biên}}$ || cm⁻³ || Nồng độ hạt thiểu số cân bằng và tại mép vùng nghèo || Xuất hiện trong công thức điều kiện biên $c_{\text{biên}} = c_0 e^{V_a/V_T}$.
$I,\ I_s,\ V_T$ || A, V || Dòng điện diode, dòng bão hòa và điện áp nhiệt || Thuộc phương trình Shockley đi kèm.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-5', String.raw`
$p_n(x)$ || cm⁻³ || Đồ thị phân bố nồng độ lỗ trống thiểu số trong vùng $n$ trung hòa || Khảo sát dọc theo vùng $n$ từ mép vùng nghèo $x_n$ tới tiếp xúc Ohmic.
$p_n(x_n)$ || cm⁻³ || Nồng độ lỗ trống ngay tại biên vùng nghèo $x = x_n$ || Điểm xuất phát của đường phân bố khi phân cực thuận: $p_n(x_n) = p_{n0}e^{V_a/V_T}$.
$p_{n0}$ || cm⁻³ || Nồng độ lỗ trống cân bằng trong vùng $n$ || Đường chuẩn nền nằm ngang: $p_{n0} = n_i^2 / N_D$.
`, String.raw`
$W_n$ || µm || Bề rộng vùng $n$ trung hòa (từ $x_n$ đến tiếp xúc Ohmic) || Tiêu chí phân biệt diode dài ($W_n \gg L_p$) và diode ngắn ($W_n \ll L_p$).
$L_p$ || µm || Độ dài khuếch tán lỗ trống trong vùng $n$ || $L_p = \sqrt{D_p\tau_p}$, đặc trưng cho tốc độ suy giảm hàm mũ $e^{-x'/L_p}$.
$x_n,\ x'$ || µm || Tọa độ mép vùng nghèo và tọa độ dịch chuyển vào vùng $n$ || $x' = x - x_n$ đo khoảng cách tính từ mép vùng nghèo vào trong miền trung hòa $n$.
$V_a,\ V_T,\ I_s$ || V, A || Điện áp thuận, điện áp nhiệt và dòng bão hòa ngược || Ký hiệu trong công thức điều kiện biên và dòng diode.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-6', String.raw`
$\phi_{B0}$ || V || Chiều cao hàng rào Schottky lý tưởng (nhìn từ kim loại) || $\phi_{B0} = \phi_m - \chi$; trên hình vẽ đánh dấu nhãn năng lượng là $e\phi_{B0}$.
$\phi_n$ || V || Khoảng thế từ đáy vùng dẫn đến mức Fermi trong khối $n$-Si || $\phi_n = V_T\ln(N_c/N_D)$; trên hình vẽ đánh dấu là $e\phi_n$.
$V_{bi}$ || V || Thế tiếp xúc nội tại / tổng độ uốn dải || $V_{bi} = \phi_{B0} - \phi_n$; trên hình vẽ đánh dấu là $eV_{bi}$.
`, String.raw`
$E_{\text{vac}},\ E_F$ || eV || Mức năng lượng chân không (vacuum level) và mức Fermi || Trước tiếp xúc vẽ $E_{\text{vac}}$ thẳng hàng; sau tiếp xúc ở cân bằng vẽ $E_F$ thẳng hàng.
$\phi_m,\ \chi,\ \phi_s$ || V || Công thoát kim loại, ái lực điện tử và công thoát bán dẫn || Công thoát $n$-Si là $\phi_s = \chi + \phi_n$; so sánh $\phi_m$ và $\phi_s$ quyết định chiều uốn dải.
$N_D,\ N_c$ || cm⁻³ || Nồng độ donor và mật độ trạng thái hiệu dụng vùng dẫn Si || Dùng để tính $\phi_n$.
@VT
`, 'Đại lượng cần tính & ghi nhãn');

  def('16-7', String.raw`
$e\phi_{B0}$ || eV || Chiều cao hàng rào nhìn từ phía kim loại tại mặt phân cách $x = 0$ || Rào thế năng giữa $E_{Fm}$ và đỉnh $E_c(0)$ của bán dẫn trong mô hình lý tưởng.
$e(V_{bi} - V_a),\ e(V_{bi} + V_R)$ || eV || Chiều cao rào thế nhìn từ phía bán dẫn khi thuận và ngược || Phần độ uốn dải trong vùng nghèo bán dẫn chịu tác động trực tiếp của điện áp đặt ngoài.
$E_{Fm},\ E_{Fs}$ || eV || Mức Fermi trong kim loại và trong khối bán dẫn || Dịch tương đối theo chiều điện áp thuận $V_a$ hoặc ngược $V_R$.
$W$ || µm || Bề rộng vùng nghèo trong bán dẫn $n$ || Co hẹp hoặc giãn rộng theo tổng thế rơi $U$.
`, String.raw`
$V_a,\ V_R,\ U$ || V || Điện áp phân cực thuận, ngược và tổng thế rơi vùng nghèo || Thuận ($V_a > 0$, dương vào kim loại): $U = V_{bi} - V_a$; ngược ($V_R > 0$, dương vào $n$-Si): $U = V_{bi} + V_R$.
$\phi_m,\ \chi,\ \phi_n,\ E_m$ || V, V/cm || Công thoát, ái lực, khoảng Fermi và trường cực đại || Xuất hiện trong bộ công thức Schottky đi kèm.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-8', String.raw`
$\phi_{Bp}$ || V || Chiều cao hàng rào Schottky của lỗ trống (hole barrier height) || Đo từ mức Fermi $E_F$ đi xuống đỉnh vùng hóa trị tại mặt phân cách $E_v(0)$: $e\phi_{Bp} = E_g - e(\phi_m - \chi)$.
$\phi_p$ || V || Khoảng thế từ mức Fermi đến đỉnh vùng hóa trị trong khối $p$-Si || $\phi_p = (E_F - E_v)/q = V_T\ln(N_v/N_A)$.
$V_{bi}$ || V || Thế tiếp xúc nội tại / độ uốn dải trên nền $p$-Si || $V_{bi} = \phi_{Bp} - \phi_p$.
`, String.raw`
$\phi_m,\ \chi,\ \phi_s$ || V || Công thoát kim loại Al, ái lực điện tử và công thoát $p$-Si || Với loại $p$: $\phi_s = \chi + E_g/e - \phi_p$.
$E_g,\ E_v(0),\ E_F$ || eV || Độ rộng vùng cấm, đỉnh vùng hóa trị tại giao diện và mức Fermi || Dùng để xác định vị trí mũi tên $e\phi_{Bp}$ bên dưới $E_F$.
$N_A,\ N_v$ || cm⁻³ || Nồng độ acceptor và mật độ trạng thái hiệu dụng vùng hóa trị Si || $N_v = 1{,}04\cdot 10^{19}\text{ cm}^{-3}$ ở $300\text{ K}$.
$V_T,\ e$ || V, eV/V || Điện áp nhiệt và hệ số quy đổi điện thế sang năng lượng eV || $V_T = 0{,}0259\text{ V}$; $e$ dùng để đổi hiệu điện thế (V) sang năng lượng (eV).
`, 'Đại lượng cần tính & ghi nhãn');

  def('16-9', String.raw`
$\phi_m,\ \phi_s$ || V || Công thoát kim loại và công thoát bán dẫn || Bất đẳng thức so sánh $\phi_m$ với $\phi_s$ phân biệt tiếp xúc Ohmic lý tưởng (tích lũy) với tiếp xúc Schottky (nghèo).
$e\phi_{Bn}$ || eV || Chiều cao mũi rào thế tại mặt phân cách || Vẫn tồn tại trong tiếp xúc Ohmic xuyên hầm thực tế.
$W$ || nm || Bề rộng vùng nghèo của mũi rào || Khi pha tạp siêu nặng, $W \propto 1/\sqrt{N_D}$ trở nên siêu mỏng cho phép xuyên hầm lượng tử.
`, String.raw`
$N_D,\ e^-,\ h^+$ || cm⁻³, — || Nồng độ pha tạp donor, electron và lỗ trống || Hạt tải đa số tích lũy hoặc xuyên hầm qua giao diện tùy dạng tiếp xúc Ohmic.
$U,\ E_m,\ \phi_{Bp},\ E_g$ || V, V/cm, eV || Các đại lượng trong bảng công thức kim loại–bán dẫn đi kèm || Tham chiếu giữa rào loại $p$, loại $n$ và độ dày vùng nghèo.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-10', String.raw`
$\Delta E_c$ || eV || Độ lệch (bước nhảy) đáy vùng dẫn tại $x = 0$ || Tính từ chênh lệch ái lực điện tử: $\Delta E_c = \lvert\chi_1 - \chi_2\rvert$ (khi $\chi$ cho theo eV).
$\Delta E_v$ || eV || Độ lệch (bước nhảy) đỉnh vùng hóa trị tại $x = 0$ || Với dị tiếp giáp loại I: $\Delta E_v = \Delta E_g - \Delta E_c$.
`, String.raw`
$E_{\text{vac}}$ || eV || Mức chân không liên tục qua mặt phân cách || Tiên đề gốc của Quy tắc Anderson để dựng hai đường $E_c$ và $E_v$ ở hai bên.
$\chi_1,\ \chi_2$ || eV || Ái lực điện tử của vật liệu 1 ($n$-GaAs) và vật liệu 2 ($P$-AlGaAs) || Khoảng cách đo thẳng từ $E_{\text{vac}}$ xuống đáy $E_c$ ở mỗi phía.
$E_{g1},\ E_{g2},\ \Delta E_g$ || eV || Độ rộng vùng cấm hai vật liệu và hiệu độ rộng vùng cấm || $\Delta E_g = \lvert E_{g2} - E_{g1}\rvert$.
Spike &amp; Notch || — || Đỉnh nhọn và khe trũng của đường $E_c$ tại $x = 0$ || Xuất hiện tự nhiên khi nối hai đường $E_c$ uốn cong có bước nhảy $\Delta E_c$ tại mặt phân cách.
`, 'Đại lượng cần tính & ghi nhãn');

  def('16-11', String.raw`
$E_c,\ E_F$ || eV || Đáy vùng dẫn của GaAs và mức Fermi cân bằng || Vị trí tương đối giữa đáy $E_c(0^+)$ và $E_F$ quyết định sự hình thành giếng chứa electron.
$E_0,\ E_1$ || eV || Các mức năng lượng lượng tử hóa rời rạc (subband levels) || Mức năng lượng riêng theo phương vuông góc mặt phân cách bên trong giếng thế tam giác.
$\Delta E_c$ || eV || Bước nhảy đáy vùng dẫn tại mặt phân cách AlGaAs / GaAs || Tạo vách thế ngăn electron quay ngược sang lớp AlGaAs.
`, String.raw`
2-DEG || — || Khí điện tử hai chiều (Two-Dimensional Electron Gas) || Lớp electron siêu mỏng bị giam trong khe lượng tử sát $x = 0^+$, chuyển động tự do trong mặt phẳng tiếp giáp.
$x = 0^+$ || — || Phía ngay sát mặt phân cách bên trong lớp $i$-GaAs || Vị trí đáy khe thế tam giác giam giữ 2-DEG.
$\Delta E_v,\ \Delta E_g$ || eV || Bước nhảy vùng hóa trị và hiệu độ rộng vùng cấm || Thuộc bộ công thức Anderson đi kèm.
$V_{off},\ \phi_{Bn},\ N_D,\ d$ || V, cm⁻³, nm || Điện áp khóa, rào cổng Schottky, pha tạp và bề dày lớp AlGaAs || Các tham số thiết kế transistor HEMT trong bảng công thức.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-12', String.raw`
$V_G$ || V || Điện áp đặt lên cực cổng kim loại (gate voltage) || Biến điều khiển tụ MOS qua 4 chế độ: tích lũy, dải phẳng, nghèo và đảo mạnh.
$E_F,\ E_{Fi},\ E_c,\ E_v$ || eV || Mức Fermi và các dải năng lượng bên trong bán dẫn nền $p$ || Vị trí tương đối giữa $E_{Fi}$ và $E_F$ tại bề mặt quyết định loại hạt tải chiếm ưu thế sát oxit.
$E_{Fm}$ || eV || Mức Fermi trong cực cổng kim loại || Dịch chuyển lên/xuống một đoạn $e\lvert V_G\rvert$ so với $E_F$ bán dẫn.
`, String.raw`
M–O–S || — || Cấu trúc Kim loại – Oxit cách điện ($\text{SiO}_2$) – Bán dẫn || Lớp oxit ngăn dòng tĩnh chạy xuyên qua tụ MOS lý tưởng.
$\phi_{fp},\ \phi_s,\ x_{dT}$ || V, µm || Thế Fermi khối nền $p$, thế bề mặt và bề rộng vùng nghèo cực đại || Bộ tham số mô tả định lượng điểm ngưỡng đảo mạnh trong bảng công thức.
$N_A,\ n_i,\ V_T$ || cm⁻³, V || Nồng độ acceptor nền $p$, nồng độ nội tại và điện áp nhiệt || Xác định $\phi_{fp} = V_T\ln(N_A/n_i)$.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-13', String.raw`
$\phi_{fp}$ || V || Thế Fermi của khối bán dẫn nền $p$ (bulk Fermi potential) || Khoảng cách thế từ $E_{Fi}$ xuống $E_F$ trong khối trung hòa: $\phi_{fp} = V_T\ln(N_A/n_i)$ (trên hình ghi nhãn $e\phi_{fp}$).
$\phi_s$ || V || Thế bề mặt / tổng độ uốn dải tại ngưỡng đảo mạnh (surface potential) || Tại ngưỡng đảo mạnh ($n_s = N_A$), $\phi_s = 2\phi_{fp}$ (trên hình ghi nhãn $e\phi_s = 2e\phi_{fp}$).
$x_{dT}$ || µm (cm) || Bề rộng vùng nghèo cực đại tại ngưỡng đảo mạnh (maximum depletion width) || Tính theo cm từ $x_{dT} = \sqrt{4\varepsilon_s\phi_{fp}/(qN_A)}$ rồi đổi sang µm ($1\text{ cm} = 10^4\text{ µm}$).
`, String.raw`
$E_F,\ E_{Fi}(0)$ || eV || Mức Fermi nền $p$ và mức nội tại ngay tại bề mặt Si/SiO₂ || Ở ngưỡng đảo mạnh, $E_{Fi}(0)$ nằm dưới $E_F$ đúng một đoạn $e\phi_{fp}$ đối xứng với trong khối.
$N_A,\ n_i$ || cm⁻³ || Nồng độ acceptor nền $p$-Si và nồng độ nội tại Si || $N_A = 10^{16}\text{ cm}^{-3}$, $n_i = 1{,}5\cdot 10^{10}\text{ cm}^{-3}$.
$\varepsilon_r,\ \varepsilon_0,\ \varepsilon_s$ || F/cm || Hằng số điện môi của Si || $\varepsilon_s = \varepsilon_r\varepsilon_0 = 11{,}7 \cdot 8{,}85\cdot 10^{-14}\text{ F/cm}$.
$V_{FB},\ V_{TN}$ || V || Điện áp dải phẳng (flat-band voltage) và điện áp ngưỡng nMOS (threshold voltage) || Xuất hiện trong bảng công thức mở rộng để liên hệ $\phi_{fp}, x_{dT}$ với điện áp ngưỡng cổng.
$\phi_{ms},\ Q'_{ss},\ Q'_{SD}(\max),\ C_{ox}$ || V, C/cm², F/cm² || Hiệu công thoát M–S, điện tích oxit cố định, điện tích vùng nghèo cực đại và điện dung oxit || Các số hạng cấu thành $V_{FB}$ và $V_{TN}$ trong công thức MOSFET.
@VTq
`, 'Đại lượng cần tính & ghi nhãn');

  def('16-14', String.raw`
$E_{Fm},\ E_F,\ E_{Fi}$ || eV || Mức Fermi kim loại, mức Fermi nền $n$ và mức nội tại || Quan hệ vị trí giữa $E_{Fi}(0)$ và $E_F$ sát oxit xác định chế độ đảo lỗ trống.
$e\phi_{fn}$ || eV || Khoảng cách năng lượng giữa $E_F$ và $E_{Fi}$ trong khối nền $n$ || Đại lượng đối xứng với $e\phi_{fp}$ khi đổi từ NMOS (nền $p$) sang PMOS (nền $n$).
$V_G,\ V_{TP}$ || V || Điện áp cổng và điện áp ngưỡng kênh $p$ (PMOS threshold voltage) || Với PMOS nền $n$, cần đặt $V_G \le V_{TP} < 0$ để đạt đảo mạnh lỗ trống.
`, String.raw`
$\phi_s$ || V || Độ uốn dải bề mặt || Tại ngưỡng đảo mạnh nền $n$, độ lớn tổng độ uốn dải là $2\phi_{fn}$.
$e^-,\ h^+$ || — || Electron (hạt đa số nền $n$) và lỗ trống (hạt tạo lớp đảo kênh $p$) || Phân biệt rõ tích lũy electron và đảo lỗ trống khi vẽ chiều uốn dải.
$\phi_{fp},\ x_{dT}$ || V, µm || Ký hiệu tương ứng cho nền $p$ trong bảng công thức || Với nền $n$ thay $N_A \to N_D$ và $\phi_{fp} \to \phi_{fn}$.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-15', String.raw`
$h$ || µm || Bề rộng vùng nghèo cổng–kênh (depletion width) || Biến đổi dọc theo chiều dài kênh từ đầu nguồn $S$ tới đầu máng $D$.
$a,\ b$ || µm || Nửa bề dày kênh dẫn và độ mở phần kênh còn dẫn ($b = a - h$) || Tại điểm thắt kênh, $h = a$ và $b = 0$.
$V_{DS,\text{sat}}$ || V || Điện áp máng–nguồn bão hòa (saturation drain–source voltage) || Giá trị $V_{DS} = V_{GS} - V_p$ tại đó hai biên vùng nghèo vừa chạm nhau ở đầu máng $D$.
`, String.raw`
$S,\ D,\ G(p^+)$ || — || Ba cực nguồn (Source), máng (Drain) và hai cổng $p^+$ (Gate) || Các nhãn bắt buộc trên hình vẽ mặt cắt kênh dẫn JFET kênh $n$.
$V_{GS},\ V_{DS}$ || V || Điện áp cổng–nguồn và điện áp máng–nguồn || $V_{GS} \le 0$ và $V_{DS} \ge 0$ cho JFET kênh $n$.
$V_{p0},\ V_p,\ V_{bi},\ U_n,\ N_{ch}$ || V, cm⁻³ || Thế thắt nội tại, áp khóa hiệu dụng, thế tiếp xúc, tổng thế ngược và pha tạp kênh || $U_n = V_{bi} + V_{DS} - V_{GS}$ đạt cực đại tại cực máng $D$ nên vùng nghèo ăn sâu nhất ở đầu $D$.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-16', String.raw`
$E_{FE},\ E_{FB},\ E_{FC}$ || eV || Ba mức Fermi tại vùng Emitter, Base và Collector || Độ chênh giữa chúng phản ánh trực tiếp điện áp phân cực $eV_{BE}$ và $eV_{CB}$.
$W_{BE},\ W_{BC}$ || µm || Bề rộng vùng nghèo chuyển tiếp BE và chuyển tiếp BC || Co hẹp khi phân cực thuận và giãn rộng khi phân cực ngược.
`, String.raw`
$E,\ B,\ C$ || — || Ba miền cấu trúc của BJT $n^{++}$-$p^+$-$n$ || Emitter (cực phát), Base (cực gốc mỏng ở giữa), Collector (cực góp).
$V_{BE},\ V_{CB}$ || V || Điện áp phân cực hai chuyển tiếp BE và BC || Ở chế độ thuận tích cực: BE phân cực thuận ($V_{BE} = 0{,}65\text{ V}$), BC phân cực ngược ($V_{CB} = 3\text{ V}$).
$I_E,\ I_C,\ I_B,\ \alpha,\ \beta$ || A, — || Dòng ba cực và hai hệ số khuếch đại dòng || Ký hiệu trong bộ công thức BJT đi kèm.
$c_0,\ c_{\text{biên}},\ p_{n0},\ n_{p0}$ || cm⁻³ || Nồng độ hạt thiểu số cân bằng và tại mép chuyển tiếp || Mô tả sự phun hạt qua rào BE khi phân cực thuận.
`, 'Ký hiệu cần vẽ & xác định');

  def('16-17', String.raw`
$E_{FE},\ E_{FB},\ E_{FC}$ || eV || Thứ tự 3 mức Fermi ở Emitter, Base và Collector || Giúp phân biệt chế độ hoạt động và nhận diện hình lật ngược khi chuyển từ $n$-$p$-$n$ sang $p$-$n$-$p$.
Rào BE &amp; BC || eV || Chiều cao hai hàng rào thế tại hai chuyển tiếp || Quyết định 4 chế độ hoạt động của BJT: Thuận tích cực, Bão hòa, Ngắt và Tích cực ngược.
`, String.raw`
$n\text{-}p\text{-}n\text{ vs }p\text{-}n\text{-}p$ || — || Hai cấu trúc cực tính ngược nhau của BJT || Hạt tải chính chuyển từ electron (trên $E_c$) sang lỗ trống (dưới $E_v$).
$V_{pt},\ x_B,\ N_B,\ N_C$ || V, µm, cm⁻³ || Điện áp xuyên thấu (punch-through), bề rộng Base và nồng độ pha tạp || Liên quan đến hiệu ứng vùng nghèo BC giãn rộng chạm tới BE.
$V_A,\ V_{CE},\ r_o,\ g_o$ || V, kΩ, µS || Điện áp Early, áp collector–emitter, điện trở và điện dẫn đầu ra || Tham số điều biến bề rộng Base trong bộ công thức BJT đi kèm.
$\alpha,\ \beta,\ I_E,\ I_C,\ I_B$ || —, A || Hệ số khuếch đại và dòng điện ba cực || Thuộc nhóm công thức khuếch đại BJT.
`, 'Ký hiệu cần vẽ & xác định');

  return map;
})();
