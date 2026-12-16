// ENP2209. One block per worksheet problem. Lines: title + formula IDs + lesson ref,
// statement, fields (or four choices, * marks the key), principle, solution steps.
window.QuizM = (() => {
  const weeks = {};
  function week(id, name, source) {
    const items = source.trim().split(/\n\n+/).map(block => {
      const [header, prompt, key, idea, ...steps] = block.split('\n');
      const [title, ids, ref] = header.split('|');
      const item = { title, formulas: ids.split(' '), prompt, idea, steps };
      if (ref) {
        const [lessonId, heading, label] = ref.split('::');
        item.lesson = { id: lessonId, heading, label };
      }
      if (key.includes('|')) {
        const choices = key.split('|');
        item.answer = choices.findIndex(s => s.startsWith('*'));
        item.choices = choices.map(s => s.replace(/^\*/, ''));
      } else {
        item.fields = key.split(';').map(pair => {
          const [label, value] = pair.split('=');
          return { label, value: Number(value) };
        });
      }
      return item;
    });
    weeks[id] = { name, items };
  }

  week(9, 'Vận chuyển hạt tải', String.raw`
Điện trở và bão hòa vận tốc|drift sat|7::4. Hiện Tượng Bão Hòa Vận Tốc::Buổi 7 · 4. Hiện tượng bão hòa vận tốc & điện trở thanh
Thanh Si loại n ion hóa hoàn toàn, $N_D=2·10^{16}$, $L=2$ µm, $A=10^{-5}$ cm², $\mu_n=1100$, $v_{sat}=10^7$ cm/s. Tìm đặc trưng thanh, dòng ở 0,2 V (trường thấp) và 4 V (mô hình bão hòa). Nhập độ lớn vận tốc.
σ (S/cm)=3.52;ρ (Ω·cm)=0.28409;R (Ω)=5.6818;E₁ (V/cm)=1000;v₁ (cm/s)=1.1e6;J₁ (A/cm²)=3520;I₁ (mA)=35.2;E₂ (V/cm)=2e4;v₂ (cm/s)=9.10366e6;I₂ (mA)=291.317
Electron trôi ngược điện trường. Dòng quy ước cùng chiều điện trường, tăng chậm khi tốc độ gần bão hòa.
$L=2·10^{-4}$ cm. $\sigma=qN_D\mu_n=3.52$ S/cm nên $\rho=1/3.52=0.2841$ Ω·cm và $R=\rho L/A=5.682$ Ω.
$E_1=0.2/L=1000$ V/cm. $|v_1|=1100E_1=1.10·10^6$ cm/s. $J_1=\sigma E_1=3520$ A/cm² nên $I_1=J_1 A=35.2$ mA.
$E_2=4/L=2·10^4$ V/cm. $\mu_n E_2/v_{sat}=2.2$ nên $|v_2|=2.2·10^7/\sqrt{1+2.2^2}=9.104·10^6$ cm/s.
$I_2=qN_D A|v_2|=0.2913$ A, nhỏ hơn giới hạn $qN_D A v_{sat}=0.32$ A.

Dòng lỗ trống|diff drift|7::5.4. Khi trôi và khuếch tán cùng xảy ra::Buổi 7 · 5.4. Dòng khuếch tán, dòng trôi và dòng tổng
Trong Si, $p(x)=10^{17}(1-x/L_0)^2$, $L_0=1$ µm, $\mu_p=450$. Tìm hệ số khuếch tán và dòng khuếch tán tại 0 và 0,5 µm. Tại 0,5 µm đặt thêm $E=+20$ V/cm. Tính dòng trôi và dòng tổng. Các mật độ dòng tính bằng A/cm².
Dₚ (cm²/s)=11.655;J khuếch tán (0)=3729.6;J khuếch tán (0,5)=1864.8;J trôi=36;J tổng=1900.8
Nồng độ giảm theo x nên lỗ trống khuếch tán theo chiều dương, cùng chiều trôi.
$D_p=450·0.0259=11.655$ cm²/s. Với $L_0=10^{-4}$ cm, $dp/dx=-2·10^{21}(1-x/L_0)$ cm⁻⁴.
$J_{p,diff}=-qD_p dp/dx=3729.6(1-x/L_0)$ A/cm². Tại 0 và $L_0/2$ lần lượt được 3729,6 và 1864,8 A/cm².
$p(L_0/2)=10^{17}/4$. $J_{p,tr}=qp\mu_p E=36$ A/cm². $J_p=1864.8+36=1900.8$ A/cm².

Điện trường nội và uốn dải|graded|7::7. Pha Tạp Không Đều & Điện Trường Nội Tại::Buổi 7 · 7. Pha tạp không đều & điện trường nội tại
Si cân bằng, $n(x)=5·10^{17}e^{-x/\lambda}$, $\lambda=0.4$ µm. Từ 0 đến 2 µm, bộ $(E_x,\Delta V,\Delta E_c)$ nào đúng theo đơn vị V/cm, V, eV? Lấy giá trị cuối trừ đầu.
$(−647.5,+0.1295,−0.1295)$|$(647.5,+0.1295,+0.1295)$|*$(647.5,−0.1295,+0.1295)$|$(64.75,−0.01295,+0.01295)$
Electron khuếch tán sang phải để lại donor dương ở phía trái. Trường nội kéo electron ngược lại, giữ mức Fermi phẳng.
$J_n=0$ nên $E_x=-V_T n'/n$. Vì $n'=-n/\lambda$, trường không phụ thuộc x và hướng theo $+x$.
$E_x=0.0259/(4·10^{-5})=647.5$ V/cm. $\Delta V=-E_x·2·10^{-4}=-0.1295$ V.
Thế năng electron biến thiên theo $-qV$, do đó đáy vùng dẫn tăng $\Delta E_c=+0.1295$ eV.

Hiệu ứng Hall|hall drift|7::8. Hiệu Ứng Hall::Buổi 7 · 8. Hiệu ứng Hall
Thanh GaAs có $L=0.5$ cm, $W=0.05$ cm, $d=5$ µm. Cho $I_x=2$ mA, $B_z=0.15$ T, $V_x=1.20$ V, $V_H=-4.50$ mV. Tính các thông số theo mô hình một loại hạt và xác định loại dẫn qua dấu hệ số Hall.
R_H (cm³/C)=-75;n đa số (cm⁻³)=8.33333e16;ρ (Ω·cm)=0.03;σ (S/cm)=33.333;μ Hall (cm²/V·s)=2500
Điện trường Hall cân bằng lực từ. Với quy ước $V_H=R_H I_xB_z/d$, dấu âm cho biết hạt đa số là electron, mẫu loại n.
$R_H=\dfrac{(-4.5·10^{-3})(5·10^{-6})}{0.002·0.15}=-7.5·10^{-5}$ m³/C, tức −75 cm³/C.
$n=1/(q|R_H|)=8.333·10^{16}$ cm⁻³.
$R=1.2/0.002=600$ Ω. $\rho=600·0.05·(5·10^{-4})/0.5=0.03$ Ω·cm.
$\sigma=1/\rho=33.33$ S/cm. $\mu_H=75/0.03=2500$ cm²/(V·s).
`);

  week(10, 'Hạt tải mất cân bằng', String.raw`
Tắt nguồn sáng|life|8::8.1. Ví dụ 6.2: Tắt ánh sáng::Buổi 8 · 8.1. Tắt ánh sáng, hạt dư tái hợp theo hàm mũ
Si loại n có $N_D=10^{16}$, $g'=5·10^{20}$ cm⁻³s⁻¹, $\tau_p=2$ µs. Chiếu đều đến ổn định rồi tắt lúc $t=0$. Tìm nồng độ cân bằng, phần dư ổn định, tỷ lệ tiêm và thời gian phần dư giảm một nửa.
p₀ (cm⁻³)=22500;δp ổn định (cm⁻³)=1e15;δp/n₀ (%)=10;t½ (µs)=1.38629
Ánh sáng tạo cặp electron–lỗ trống. Sau khi tắt, chỉ phần dư tái hợp theo hàm mũ.
$p_0=n_i^2/N_D=2.25·10^4$ cm⁻³. Khi ổn định $0=g'-\delta p/\tau_p$, suy ra $\delta p_{ss}=5·10^{20}·2·10^{-6}=10^{15}$ cm⁻³.
$\delta p_{ss}/n_0=0.10$ vừa chạm giới hạn tiêm thấp theo tiêu chí 10%.
Sau khi tắt, $d\delta p/dt=-\delta p/\tau_p$. Tích phân từ 0 đến t được $\ln[\delta p(t)/\delta p_{ss}]=-t/\tau_p$.
$p(t)=2.25·10^4+10^{15}e^{-t/(2\,\mu s)}$ cm⁻³. Đặt số mũ cho hệ số 1/2, được $t_{1/2}=2\ln 2=1.386$ µs.

Khuếch tán từ bề mặt|length diff|8::8.3. Ví dụ 6.4: Trạng thái dừng::Buổi 8 · 8.3. Trạng thái dừng và độ dài khuếch tán
Thanh Si loại p bán vô hạn, $N_A=10^{17}$, $D_n=25$ cm²/s, $\tau_n=0.16$ µs. Giữ $\delta n(0)=4·10^{14}$ ở trạng thái dừng, không có điện trường hay tạo sinh trong khối. Chọn cặp $L_n$ và $J_n(2L_n)$.
10 µm và −0,2165 A/cm²|*20 µm và −0,1083 A/cm²|20 µm và +0,1083 A/cm²|20 µm và −0,8 A/cm²
Electron khuếch tán theo chiều x tăng nên dòng quy ước mang dấu âm.
$L_n=\sqrt{25·0.16·10^{-6}}=0.002$ cm = 20 µm.
$D_n\delta n''-\delta n/\tau_n=0$. Điều kiện $\delta n(\infty)=0$ loại nghiệm tăng. Tại gốc suy ra $\delta n(x)=4·10^{14}e^{-x/L_n}$ cm⁻³.
$J_n=qD_n\delta n'=-0.8e^{-x/L_n}$ A/cm². Vậy $J_n(0)=-0.8$ và $J_n(2L_n)=-0.8e^{-2}=-0.1083$ A/cm².

Xung Haynes–Shockley|fermi diff|8::10. Thí Nghiệm Haynes–Shockley::Buổi 8 · 10 & 11. Thí nghiệm Haynes–Shockley và mức Quasi-Fermi
Trong Si loại n, $N_D=10^{15}$, $E_0=25$ V/cm. Đỉnh xung lỗ trống đi 0,50 cm trong 40 µs. Tại đỉnh, $\delta n=\delta p=5·10^{13}$. Tìm độ linh động, hệ số khuếch tán và các độ chênh năng lượng.
μₚ (cm²/V·s)=500;Dₚ (cm²/s)=12.95;Fₙ − Eᵢ (eV)=0.288947;Eᵢ − Fₚ (eV)=0.210094;Fₙ − Fₚ (eV)=0.499041
Tốc độ đỉnh phản ánh chuyển động trôi. Hai nhóm hạt mất cân bằng cần hai mức quasi-Fermi riêng.
$\mu_p=d/(E_0t_0)=0.50/(25·40·10^{-6})=500$ cm²/(V·s). $D_p=\mu_pV_T=12.95$ cm²/s.
$n=10^{15}+5·10^{13}=1.05·10^{15}$, $p=n_i^2/10^{15}+5·10^{13}=2.25·10^5+5·10^{13}$ cm⁻³.
$F_n-E_i=0.0259\ln(n/n_i)=0.28895$ eV. $E_i-F_p=0.0259\ln(p/n_i)=0.21009$ eV.
$F_n-F_p=0.28895+0.21009=0.49904$ eV.
`);

  week(11, 'Chuyển tiếp pn', String.raw`
Rào thế tiếp xúc|built|9::2.2. Dẫn công thức::Buổi 9 · 2.2. Thế tiếp xúc V_bi ở cân bằng nhiệt
Mối nối Si đột biến có $N_A=2·10^{17}$ và $N_D=10^{15}$. Tính $V_{bi}$ ở cân bằng.
0,3563 V|0,6189 V|0,7670 V|*0,7126 V
Điện trường nội chống lại khuếch tán, thiết lập một mức Fermi chung.
$n_n=N_D=10^{15}$ và $n_p=n_i^2/N_A=1125$ cm⁻³.
$V_{bi}=V_T\ln(n_n/n_p)=0.0259\ln(10^{15}/1125)=0.71259$ V.

Phân chia vùng nghèo|built width|9::2.6. Bề rộng vùng nghèo::Buổi 9 · 2.6. Bề rộng vùng nghèo và phân chia hai phía
Mối nối Si có $N_A=2·10^{17}$, $N_D=10^{15}$. Tìm bề rộng vùng nghèo và phần mở rộng mỗi phía khi chưa phân cực.
W (µm)=0.962772;xₙ (µm)=0.957982;xₚ (nm)=4.78991
Điện tích hai bên có độ lớn bằng nhau nên vùng pha tạp nhẹ bị nghèo sâu hơn.
$V_{bi}=0.0259\ln(2·10^{32}/n_i^2)=0.71259$ V. $1/N_A+1/N_D=1.005·10^{-15}$ cm³.
$W=\sqrt{2\varepsilon_s·0.71259·1.005·10^{-15}/q}=9.6277·10^{-5}$ cm = 0,96277 µm.
$x_n/x_p=N_A/N_D=200$. Do đó $x_n=200W/201=0.95798$ µm và $x_p=W/201=4.790$ nm.

Điện trường cực đại|built width|9::2.4. Điện trường trong vùng nghèo::Buổi 9 · 2.4. Điện trường trong vùng nghèo
Ở cân bằng, mối nối Si có $N_A=2·10^{17}$, $N_D=10^{15}$. Độ lớn điện trường tại mặt tiếp xúc luyện kim là bao nhiêu?
$7.40·10^3$ V/cm|*$1.48·10^4$ V/cm|$2.96·10^4$ V/cm|$1.48·10^6$ V/cm
Điện trường biến thiên tuyến tính từng phía. Diện tích tam giác dưới đồ thị độ lớn điện trường bằng rào thế.
$V_{bi}=V_T\ln(N_A N_D/n_i^2)=0.71259$ V. $W=\sqrt{2\varepsilon_s V_{bi}(1/N_A+1/N_D)/q}=9.6277·10^{-5}$ cm.
$|E_m|=2V_{bi}/W=1.4803·10^4$ V/cm.

Phân cực ngược|built width|9::3.2. Bề rộng vùng nghèo và điện trường khi phân cực ngược::Buổi 9 · 3.2. Vùng nghèo khi phân cực ngược
Mối nối Si có $N_A=2·10^{17}$, $N_D=10^{15}$. Tìm W khi $V_R=5$ V.
W (µm)=2.72596
Phân cực ngược làm tăng thế rơi trên vùng nghèo, kéo hai biên ra xa.
$U=V_T\ln(N_A N_D/n_i^2)+V_R=0.71259+5=5.71259$ V.
$W=\sqrt{2\varepsilon_s·5.71259·1.005·10^{-15}/q}=2.726·10^{-4}$ cm = 2,726 µm.

Điện dung chuyển tiếp|built width cv|9::3.4. Điện dung tiếp giáp::Buổi 9 · 3.4. Điện dung tiếp giáp
Mối nối Si có $N_A=2·10^{17}$, $N_D=10^{15}$, $V_R=5$ V và $A=10^{-4}$ cm². Tìm điện dung trên đơn vị diện tích và điện dung toàn phần.
C′ (F/cm²)=3.79848e-9;C (pF)=0.379848
Hai miền trung hòa đóng vai trò hai bản tụ, cách nhau một khoảng W.
$U=0.0259\ln(2·10^{32}/n_i^2)+5=5.71259$ V. $W=\sqrt{2\varepsilon_s U(1/N_A+1/N_D)/q}=2.726·10^{-4}$ cm.
$C'=\varepsilon_s/W=1.03545·10^{-12}/(2.726·10^{-4})=3.7985·10^{-9}$ F/cm².
$C=AC'=3.7985·10^{-13}$ F = 0,37985 pF.

Chuyển tiếp một phía|width|9::3.5. Tiếp giáp một phía::Buổi 9 · 3.5. Tiếp giáp một phía p⁺n
Mối nối Si p⁺n có $N_D=10^{15}$, $N_A\gg N_D$, $V_{bi}=0.7$ V. Tìm W ở $V_R=10$ V.
0,952 µm|3,598 µm|*3,721 µm|5,263 µm
Phía p⁺ rất hẹp, có thể bỏ qua phần $1/N_A$.
$U=0.7+10=10.7$ V.
$W\simeq\sqrt{\dfrac{2·1.03545·10^{-12}·10.7}{q·10^{15}}}=3.721·10^{-4}$ cm = 3,721 µm.

Đo pha tạp bằng C–V|cv|9::3.5. Tiếp giáp một phía và phép đo::Buổi 9 · 3.5. Phép đo C–V xác định nồng độ pha tạp
Mối nối Si p⁺n có đồ thị $1/C'^2$ theo $V_R$ với độ dốc $6.15·10^{15}$ (F/cm²)⁻²/V. Tìm nồng độ donor.
N_D (cm⁻³)=1.96293e15
Độ dốc càng lớn thì vùng pha tạp nhẹ càng dễ mở rộng khi tăng áp ngược.
$1/C'^2=2(V_{bi}+V_R)/(q\varepsilon_s N_D)$. Lấy đạo hàm theo $V_R$ được $S=2/(q\varepsilon_s N_D)$.
$N_D=\dfrac{2}{q\varepsilon_s·6.15·10^{15}}=1.963·10^{15}$ cm⁻³.

Giới hạn pha tạp|built width|9::3.2. Bề rộng vùng nghèo và điện trường khi phân cực ngược::Buổi 9 · 3.2. Điện trường cực đại khi phân cực ngược
Si có $N_A=2·10^{17}$. Tìm $N_D$ lớn nhất để $|E_m|\le 2.5·10^5$ V/cm ở $V_R=25$ V. Tính cả thế tiếp xúc và cả hai phía vùng nghèo.
N_D tối đa (cm⁻³)=8.16925e15
Khi tăng donor, điện tích tập trung trong vùng hẹp hơn và điện trường đỉnh tăng. Giới hạn đạt ở dấu bằng.
Đặt $F=N_A N_D/(N_A+N_D)$. Từ $E_m^2=2qF(25+V_{bi})/\varepsilon_s$, suy ra $F=\varepsilon_s(2.5·10^5)^2/[2q(25+V_{bi})]$.
$N_D=N_A F/(N_A-F)$. Bắt đầu với $V_{bi}=0$ được $N_D=8.4304·10^{15}$ cm⁻³.
Cập nhật $V_{bi}=V_T\ln(N_A N_D/n_i^2)=0.76781$ V. Lặp lại được $N_D=8.1690·10^{15}$ rồi $8.1693·10^{15}$ cm⁻³, ứng với $V_{bi}=0.76699$ V.

Đánh thủng thác lũ|width|9::4.3. Điện áp đánh thủng::Buổi 9 · 4.3. Đánh thủng thác lũ và điện áp đánh thủng
Mối nối Si một phía có $N_B=4·10^{15}$ và $E_{crit}=3.7·10^5$ V/cm. Bỏ qua $V_{bi}$ so với điện áp đánh thủng. Tìm $V_B$.
55,37 V|*110,75 V|221,49 V|11,07 V
Ion hóa do va chạm gây nhân hạt tải khi điện trường đỉnh đạt giá trị tới hạn.
Từ Poisson, $W=\varepsilon_s E_{crit}/(qN_B)$. Tích phân điện trường cho $V_B\simeq E_{crit}W/2$.
$V_B\simeq\dfrac{1.03545·10^{-12}(3.7·10^5)^2}{2q·4·10^{15}}=110.745$ V.

Pha tạp tuyến tính|linear|9::5.1. Tiếp giáp biến thiên tuyến tính::Buổi 9 · 5.1. Tiếp giáp pha tạp biến thiên tuyến tính
Mối nối Si đối xứng cân bằng có $N_D-N_A=ax$, $a=10^{21}$ cm⁻⁴. Tìm vị trí biên dương và mật độ điện tích ngay bên trong biên theo xấp xỉ vùng nghèo.
x₀ (µm)=0.191937;ρ(x₀) (C/cm³)=0.003071
Nồng độ tạp chất thuần tăng tuyến tính nên điện trường có dạng parabol.
$\rho=qax$. Tích phân $E'=\rho/\varepsilon_s$ với $E(x_0)=0$ được $E=qa(x^2-x_0^2)/(2\varepsilon_s)$.
$-\int_{-x_0}^{x_0}E\,dx=2qax_0^3/(3\varepsilon_s)=2V_T\ln(ax_0/n_i)$.
Lặp $x_0=[3\varepsilon_s V_{bi}/(2qa)]^{1/3}$ từ 0,7 V. Các giá trị $x_0$ là 0,18941 rồi 0,19188 và 0,19194 µm, với $V_{bi}=0.72841$ V.
$\rho(x_0)=1.6·10^{-19}·10^{21}·1.9194·10^{-5}=3.071·10^{-3}$ C/cm³.
`);

  week(12, 'Diode pn', String.raw`
Tăng dòng thuận|shock|10::3.3. Đặc tuyến thuận và ngược::Buổi 10 · 3.3. Đặc tuyến thuận hàm mũ của điốt lý tưởng
Diode lý tưởng ở vùng thuận mạnh. Cần tăng điện áp lần lượt bao nhiêu để dòng tăng 10 và 100 lần?
*59,64 mV và 119,27 mV|25,9 mV và 51,8 mV|59,64 mV và 596,4 mV|119,27 mV và 238,56 mV
Dòng thuận phụ thuộc hàm mũ vào điện áp nên cùng một hệ số nhân dòng ứng với cùng một độ tăng điện áp.
$I_2/I_1\simeq e^{(V_2-V_1)/V_T}$, suy ra $\Delta V=V_T\ln(I_2/I_1)$.
$\Delta V_{10}=25.9\ln 10=59.64$ mV. $\Delta V_{100}=2\Delta V_{10}=119.27$ mV.

Hạt thiểu số ở biên|edge|10::2.2. Điều kiện biên khi phân cực thuận::Buổi 10 · 2.2. Điều kiện biên hạt thiểu số tại mép vùng nghèo
Si có $N_D=2·10^{15}$ và $N_A=8·10^{15}$. Tính nồng độ lỗ trống phía n và electron phía p tại hai biên vùng nghèo, đơn vị cm⁻³, cho ba điện áp đặt vào.
pₙ (0,45 V)=3.95193e12;nₚ (0,45 V)=9.87983e11;pₙ (0,55 V)=1.87768e14;nₚ (0,55 V)=4.69421e13;pₙ (−0,55 V)=6.74036e-5;nₚ (−0,55 V)=1.68509e-5
Phân cực thuận hạ rào thế, phân cực ngược nâng rào. Cả hai nồng độ biên cùng nhân với một hệ số.
$p_{n0}=n_i^2/N_D=112500$, $n_{p0}=n_i^2/N_A=28125$ cm⁻³. Nhân từng giá trị với $K=e^{V_a/0.0259}$.
Ở 0,45 V, $K=3.51283·10^7$ nên $(p_n,n_p)=(3.952·10^{12},9.880·10^{11})$ cm⁻³.
Ở 0,55 V, $K=1.66905·10^9$ nên $(p_n,n_p)=(1.878·10^{14},4.694·10^{13})$ cm⁻³.
Ở −0,55 V, $K=5.99143·10^{-10}$ nên $(p_n,n_p)=(6.740·10^{-5},1.685·10^{-5})$ cm⁻³.

Dòng thuận và ngược|is shock|10::3.2. Dòng tổng và dòng bão hòa ngược::Buổi 10 · 3.2. Dòng tổng và dòng bão hòa ngược I_s
Diode n⁺p Si có $N_D=10^{18}$, $N_A=10^{16}$, $D_n=25$, $D_p=10$ cm²/s, $\tau_n=\tau_p=1$ µs, $A=10^{-4}$ cm². Tính dòng có dấu tại hai điện áp.
I (+0,5 V) (A)=4.38605e-7;I (−0,5 V) (A)=-1.81138e-15
Mỗi vùng trung hòa đóng góp một dòng khuếch tán. Khi phân cực ngược mạnh, dòng lý tưởng tiến tới $-I_s$.
$L_n=\sqrt{25·10^{-6}}=0.005$ cm, $L_p=\sqrt{10·10^{-6}}=0.003162$ cm.
$I_s=qAn_i^2\left[\frac{5000}{10^{16}}+\frac{3162.3}{10^{18}}\right]=1.8114·10^{-15}$ A.
$I(+0.5)=I_s(e^{0.5/0.0259}-1)=4.386·10^{-7}$ A. $I(-0.5)=I_s(e^{-0.5/0.0259}-1)$ $\simeq-1.8114·10^{-15}$ A.

Tỷ phần dòng hạt tải|is|10::3.2. Dòng tổng và dòng bão hòa ngược::Buổi 10 · 3.2. Thành phần dòng electron và lỗ trống trong điốt
Tìm $N_D/N_A$ để electron đóng góp 90% dòng, rồi để lỗ trống đóng góp 80%. Theo gợi ý, dùng $D_n=25$, $D_p=10$ cm²/s, $\tau_n=0.5$ µs, $\tau_p=0.1$ µs.
9 và 0,25|6,364 và 0,1768|*12,728 và 0,3536|12,728 và 5,657
Tỷ phần dòng phụ thuộc tốc độ khuếch tán và nồng độ thiểu số ở mỗi phía.
Đặt $f_n=I_n/I$. Chia hai thành phần của dòng diode được $f_n/(1-f_n)=(N_D/N_A)\sqrt{D_n\tau_p/(D_p\tau_n)}$.
$N_D/N_A=[f_n/(1-f_n)]\sqrt{10·0.5/(25·0.1)}$. Khi $f_n=0.9$ được $9\sqrt2=12.728$.
Khi $f_p=0.8$, $f_n=0.2$ nên tỷ số là $0.25\sqrt2=0.3536$.

Chọn độ linh động thiểu số|diff is shock|10::3.1. Dòng tại mép vùng nghèo::Buổi 10 · 3.1. Khuếch tán hạt thiểu số ở mỗi vùng trung hòa
Si có $A=10^{-4}$ cm². Vùng n có $N_D=10^{17}$, $\tau_p=0.1$ µs, $(\mu_n,\mu_p)=(850,320)$. Vùng p có $N_A=5·10^{15}$, $\tau_n=1$ µs, $(\mu_n,\mu_p)=(1250,420)$. Tìm dòng bão hòa và dòng thuận.
Iₛ (A)=4.42447e-15;I (0,5 V) (µA)=1.07133
Electron khuếch tán trong vùng p, lỗ trống khuếch tán trong vùng n.
$D_n=1250·0.0259=32.375$, $D_p=320·0.0259=8.288$ cm²/s.
$\sqrt{D_n/\tau_n}=5690$ cm/s, $\sqrt{D_p/\tau_p}=9104$ cm/s. $I_s=qAn_i^2\left[\frac{5690}{5·10^{15}}+\frac{9104}{10^{17}}\right]=4.4245·10^{-15}$ A.
$I=I_s(e^{0.5/0.0259}-1)=1.0713$ µA.

Diode có vùng n ngắn|edge is|10::4.4. Điốt dài và điốt ngắn::Buổi 10 · 4.4. Điốt dài và điốt ngắn
Si có $W_n=0.7$ µm, $N_A=2·10^{17}$, $N_D=2·10^{15}$, $A=10^{-3}$ cm². Tìm giới hạn thuận tại $p_n=0.1N_D$. Theo gợi ý, vùng p dài, $D_n=25$, $D_p=10$ cm²/s, $\tau_n=0.5$ µs, $\tau_p=0.1$ µs.
V tối đa (V)=0.551635;I tổng (mA)=4.57369
Vùng n pha tạp nhẹ đạt giới hạn tiêm trước. Phân bố lỗ trống gần tuyến tính do vùng n ngắn.
$p_{n0}=112500$ cm⁻³. $V_{max}=V_T\ln(2·10^{14}/112500)=0.551635$ V.
$L_p=\sqrt{10·10^{-7}}=10$ µm lớn hơn nhiều so với 0,7 µm. $I_p=qAD_p(2·10^{14}-112500)/(7·10^{-5})=4.57143$ mA.
$L_n=\sqrt{25·5·10^{-7}}=0.003536$ cm. $I_n=qA(D_n/L_n)(n_i^2/N_A)(e^{V_{max}/V_T}-1)=0.002263$ mA.
$I=I_p+I_n=4.57369$ mA.

Tạo sinh trong vùng nghèo|is width gen|10::5.2. Dòng sinh khi phân cực ngược::Buổi 10 · 5.2. Dòng sinh trong vùng nghèo khi phân cực ngược
Diode Si có $N_A=N_D=4·10^{16}$, $A=10^{-4}$ cm², $V_R=5$ V, $\tau_0=0.1$ µs. Theo gợi ý dùng $\tau_n=\tau_p=\tau_0$, $D_n=25$, $D_p=10$ cm²/s. Tính độ lớn hai dòng và tỷ số.
Iₛ (A)=2.32302e-15;I tạo sinh (A)=7.33061e-11;I tạo sinh / Iₛ=31556.4
Điện trường quét cặp electron–lỗ trống sinh ra trong vùng nghèo. Phần dòng này tăng theo bề rộng W.
$I_s=qAn_i^2\dfrac{15811+10000}{4·10^{16}}=2.323·10^{-15}$ A.
$V_{bi}=2V_T\ln(4·10^{16}/n_i)=0.76645$ V. $W=\sqrt{4\varepsilon_s(5+0.76645)/(q·4·10^{16})}=6.109·10^{-5}$ cm.
$I_g=qAn_iW/(2·10^{-7})=7.331·10^{-11}$ A. $I_g/I_s=3.156·10^4$.

Tín hiệu nhỏ|small|10::6.2. Điện dẫn và điện trở khuếch tán::Buổi 10 · 6.2 & 6.3. Điện trở và điện dung khuếch tán tín hiệu nhỏ
Diode Si có $\tau_n=\tau_p=0.5$ µs. Tính điện trở và điện dung khuếch tán tần số thấp tại hai dòng tĩnh.
r (1,2 mA) (Ω)=21.5833;C (1,2 mA) (nF)=11.583;r (0,12 mA) (Ω)=215.833;C (0,12 mA) (nF)=1.1583
Độ dốc đặc tuyến tăng theo dòng. Với hai thời gian sống bằng nhau, tích $r_dC_d$ giữ nguyên.
Ở 1,2 mA, $r_d=0.0259/0.0012=21.583$ Ω. $C_d=0.5·10^{-6}/(2r_d)=11.583$ nF.
Giảm dòng 10 lần làm $r_d$ tăng 10 lần lên 215,83 Ω và $C_d$ giảm còn 1,1583 nF.

Giới hạn điện dung|small is shock|10::6.3. Điện dung khuếch tán::Buổi 10 · 6.3. Điện dung khuếch tán và giới hạn dòng thuận
Diode Si p⁺n có $N_A=4·10^{17}$, $N_D=8·10^{15}$, $A=5·10^{-4}$ cm². Giới hạn $C_d\le1$ nF. Theo gợi ý chỉ xét dòng lỗ trống với $\tau_p=0.1$ µs, $D_p=10$ cm²/s. Tìm giới hạn thuận.
I tối đa (mA)=0.518;V tối đa (V)=0.617967
Trong mô hình một phía, lượng lỗ trống tích trữ quyết định điện dung khuếch tán.
$I_{max}=2V_TC_{max}/\tau_p=2·0.0259·10^{-9}/10^{-7}=0.518$ mA.
$I_s\simeq qA(n_i^2/N_D)\sqrt{10/10^{-7}}=2.25·10^{-14}$ A.
$V_{max}=0.0259\ln(1+0.000518/I_s)=0.61797$ V.

Thời gian lưu trữ|store|11::5.3. Tốc độ chuyển mạch::Buổi 11 · 5.3. Tốc độ chuyển mạch và điện tích thiểu số tích trữ
Đảo chiều dòng diode với $I_R/I_F=0.2$ theo độ lớn. Chọn $t_s/\tau_p$ theo nghiệm khuếch tán chính xác dùng hàm erf.
1,7918|0,8333|0,9779|*0,9563
Dòng ngược rút hạt dư cho tới khi nồng độ tại biên trở về cân bằng.
Đặt $u=\sqrt{t_s/\tau_p}$. Khi đó $\operatorname{erf}(u)=1/(1+0.2)=5/6$.
Tra hàm ngược được $u=0.977925$. Suy ra $t_s/\tau_p=u^2=0.95634$.
Mô hình điện tích tập trung cho xấp xỉ $\ln(1+I_F/I_R)=\ln6=1.7918$.
`);

  week(13, 'Schottky và dị thể', String.raw`
Nhôm trên n-Si|barrier metal|11::1.5. Chiều cao hàng rào và thế tiếp xúc::Buổi 11 · 1.5. Chiều cao hàng rào Schottky và thế tiếp xúc
Tiếp xúc Al/n-Si lý tưởng, $N_D=10^{16}$, $\phi_m=4.28$ V. Tìm chiều cao rào, thế nội tại và độ lớn điện trường cực đại khi chưa phân cực.
φ_B0 (V)=0.27;V_bi (V)=0.064422;E cực đại (V/cm)=14110
Chiều cao rào đo từ mức Fermi kim loại tới đáy vùng dẫn tại mặt tiếp xúc. Thế uốn vùng còn phải trừ khoảng cách Fermi trong khối.
$\phi_{B0}=4.28-4.01=0.27$ V. $\phi_n=0.0259\ln(2.8·10^{19}/10^{16})=0.20558$ V.
$V_{bi}=0.27-0.20558=0.06442$ V.
$|E_m|=\sqrt{2q·10^{16}·0.06442/\varepsilon_s}=1.411·10^4$ V/cm.

Vàng trên n-Si|barrier metal|11::2.4. Phương trình Poisson, điện trường và bề rộng vùng nghèo::Buổi 11 · 2.4. Vùng nghèo và điện trường tiếp xúc Schottky
Au/n-Si lý tưởng, $\phi_m=5.10$ V, $N_D=10^{16}$. Tìm rào, thế nội tại, bề rộng và độ lớn điện trường ở hai thế ngược.
φ_B0 (V)=1.09;V_bi (V)=0.884422;xₙ (1 V) (µm)=0.493865;E (1 V) (V/cm)=76313.2;xₙ (5 V) (µm)=0.872713;E (5 V) (V/cm)=134854
Phân cực ngược tăng thế rơi trong bán dẫn. Điện trường đỉnh và bề rộng cùng tăng theo căn bậc hai của thế rơi.
$\phi_{B0}=5.10-4.01=1.09$ V. $V_{bi}=1.09-0.0259\ln(2800)=0.88442$ V.
$x_n=\sqrt{2\varepsilon_s U/(q·10^{16})}$, $|E_m|=2U/x_n$ với $x_n$ tính bằng cm.
$U=1.88442$ V cho $x_n=4.93865·10^{-5}$ cm và $|E_m|=7.6313·10^4$ V/cm.
$U=5.88442$ V cho $x_n=8.72713·10^{-5}$ cm và $|E_m|=1.34854·10^5$ V/cm.

Đo rào Schottky|cv barrier|11::2.5. Điện dung tiếp xúc Schottky::Buổi 11 · 2.5. Phép đo C–V tìm V_bi, N_D và chiều cao rào Schottky
Trên n-GaAs, đồ thị $1/C'^2$ theo $V_R$ cắt trục hoành tại −0,90 V, độ dốc $1.5·10^{15}$ (F/cm²)⁻²/V. Dùng $N_c=4.7·10^{17}$ và mô hình vùng nghèo lý tưởng.
V_bi (V)=0.9;N_D (cm⁻³)=7.18794e15;φₙ (V)=0.108271;φ_Bn (V)=1.00827
Hoành độ giao điểm xác định thế nội tại. Độ dốc cho biết nồng độ donor.
Tại $1/C'^2=0$, $V_R=-V_{bi}$ nên $V_{bi}=0.90$ V.
$N_D=2/(q·13.1\varepsilon_0·1.5·10^{15})=7.188·10^{15}$ cm⁻³.
$\phi_n=0.0259\ln(4.7·10^{17}/N_D)=0.10827$ V. $\phi_{Bn}=0.90+0.10827=1.00827$ V.

Hạ rào do điện tích ảnh|barrier metal image|11::3.1. Hạ thấp hàng rào do lực ảnh::Buổi 11 · 3.1. Hạ thấp hàng rào do lực ảnh (hiệu ứng Schottky)
W/n-Si lý tưởng, $\phi_m=4.55$ V, $N_D=5·10^{15}$, $V_R=5$ V. Tính thế nội tại, độ lớn điện trường đỉnh, độ hạ rào và khoảng cách từ mặt tiếp xúc đến đỉnh mới.
V_bi (V)=0.316469;E (V/cm)=90637.3;Δφ (mV)=33.3844;xₘ (nm)=1.84165
Lực hút của điện tích ảnh làm tròn và hạ đỉnh rào ở sát mặt kim loại.
$\phi_{B0}=4.55-4.01=0.54$ V. $V_{bi}=0.54-0.0259\ln(5600)=0.31647$ V.
$E=\sqrt{2q·5·10^{15}(5+0.31647)/\varepsilon_s}=9.0637·10^4$ V/cm.
$\Delta\phi=\sqrt{qE/(4\pi\varepsilon_s)}=0.033384$ V. $x_m=\Delta\phi/(2E)=1.842·10^{-7}$ cm = 1,842 nm.

Phát xạ nhiệt điện tử|barrier therm|11::4.1. Cơ chế phát xạ nhiệt điện tử::Buổi 11 · 4.1 & 4.2. Phát xạ nhiệt điện tử và phương trình dòng Schottky
Pt/n-Si có $N_D=5·10^{15}$, rào đo được 0,89 V. Dùng $A^*=120$ A/(cm²·K²). Tìm các thế, mật độ dòng bão hòa và điện áp để đạt 5 A/cm².
φₙ (V)=0.223531;V_bi (V)=0.666469;Jₛ (A/cm²)=1.28763e-8;Vₐ (V)=0.512232
Dòng phụ thuộc phần electron có đủ năng lượng vượt qua rào đo được.
$\phi_n=0.0259\ln(2.8·10^{19}/(5·10^{15}))=0.22353$ V. $V_{bi}=0.89-0.22353=0.66647$ V.
$J_s=120·300^2e^{-0.89/0.0259}=1.28763·10^{-8}$ A/cm².
$V_a=0.0259\ln(1+5/J_s)=0.51223$ V.

Diode pn và Schottky|shock|11::5.2. Điện áp mở thuận::Buổi 11 · 5.2. So sánh điện áp mở thuận điốt Schottky và p-n
Hai diode cùng diện tích $8·10^{-4}$ cm², có $J_{s,pn}=8·10^{-13}$ và $J_{s,Sch}=6·10^{-9}$ A/cm². Theo gợi ý, mắc song song cùng chiều. Điện áp nào cho dòng tổng 0,8 mA?
0,72142 V|*0,49032 V|0,24516 V|1,21175 V
Điện áp hai nhánh bằng nhau. Nhánh Schottky có dòng bão hòa lớn hơn nên mang gần hết dòng.
$I_s=A(J_{s,pn}+J_{s,Sch})=8·10^{-4}·6.0008·10^{-9}=4.80064·10^{-12}$ A.
$V_a=0.0259\ln(1+0.0008/I_s)=0.49032$ V.
Nếu mỗi diode riêng lẻ phải mang 0,8 mA thì thay từng $AJ_s$ vào cùng biểu thức, được 0,72142 V cho pn và 0,49033 V cho Schottky.

Rào mỏng trên GaAs|metal|11::6.4. Tiếp xúc ohmic xuyên hầm::Buổi 11 · 6.4. Pha tạp mạnh làm mỏng rào (tiếp xúc ohmic xuyên hầm)
Tiếp xúc kim loại/n-GaAs có $N_D=7·10^{18}$, $V_{bi}=0.80$ V. Ước lượng bề rộng vùng điện tích không gian ở cân bằng.
1,287 nm|128,7 nm|*12,87 nm|40,69 nm
Pha tạp mạnh làm rào hẹp, tăng khả năng xuyên hầm.
$\varepsilon_s=13.1·8.85·10^{-14}=1.15935·10^{-12}$ F/cm.
$W=\sqrt{\dfrac{2·1.15935·10^{-12}·0.8}{q·7·10^{18}}}=1.28694·10^{-6}$ cm = 12,87 nm.

Dị thể AlGaAs/GaAs|anderson|11::7.2. Quy tắc Anderson::Buổi 11 · 7.2. Quy tắc Anderson và độ lệch vùng năng lượng
Với Al₀․₃Ga₀․₇As và GaAs, $E_g$ lần lượt là 1,85 và 1,43 eV. Nội suy tuyến tính từ $\chi_{AlAs}=3.50$ V và $\chi_{GaAs}=4.07$ V. Chọn cặp $(\Delta E_c,\Delta E_v)$ theo Anderson.
*(0,171 và 0,249) eV|(0,249 và 0,171) eV|(0,220 và 0,200) eV|(0,570 và 0,150) eV
Căn chỉnh mức chân không cho độ lệch vùng dẫn. Phần chênh lệch vùng cấm còn lại thuộc vùng hóa trị.
$\chi_{AlGaAs}=0.3·3.50+0.7·4.07=3.899$ V.
$\Delta E_c=(4.07-3.899)$ eV = 0,171 eV. $\Delta E_v=(1.85-1.43)-0.171=0.249$ eV.

Dị thể n-Ge/p-GaAs|anderson hetero|11::7.4. Dị tiếp giáp nP lý tưởng ở cân bằng::Buổi 11 · 7.4. Dị tiếp giáp nP lý tưởng ở cân bằng
$N_D=N_A=10^{15}$, $n_{i,Ge}=2.4·10^{13}$. Theo thứ tự Ge và GaAs, dùng $\chi=(4.13,4.07)$ V, $E_g=(0.67,1.43)$ eV, $N_v=(6,7)·10^{18}$. Tìm các độ lệch và thế tiếp xúc.
ΔE_c (eV)=0.06;ΔE_v (eV)=0.7;V_bi (V)=0.889206
Độ lệch dải tại mặt tiếp xúc do vật liệu quyết định. Thế tiếp xúc còn phụ thuộc vị trí Fermi trong mỗi khối.
$\Delta E_c=4.13-4.07=0.06$ eV. $\Delta E_v=1.43-0.67-0.06=0.70$ eV.
$p_{Ge}=n_{i,Ge}^2/N_D=5.76·10^{11}$ cm⁻³.
$V_{bi}=0.70+0.0259\ln\dfrac{6·10^{15}}{7·5.76·10^{11}}=0.88921$ V.

Thiết kế lớp HEMT|hemt|11::8.3. Transistor HEMT::Buổi 11 · 8.3. Khí điện tử 2-DEG và Transistor HEMT
HEMT Al₀․₃Ga₀․₇As/GaAs có $N_D=2·10^{18}$ trong AlGaAs, $\varepsilon_r=12.2$, $\phi_{Bn}=0.85$ V, $\Delta E_c=0.22$ eV. Tìm chiều dày để $V_{off}=-0.3$ V.
d (nm)=25.0515
Tại ngưỡng khóa, lớp donor bị nghèo hoàn toàn và kênh electron hai chiều vừa biến mất.
$V_{p2}=\phi_{Bn}-\Delta E_c/q-V_{off}=0.85-0.22+0.30=0.93$ V.
$d=\sqrt{2·12.2\varepsilon_0·0.93/(q·2·10^{18})}=2.505·10^{-6}$ cm = 25,05 nm.
`);

  week(14, 'Transistor trường JFET', String.raw`
Kênh n GaAs|built fet pinch|12::4.3. Kênh thắt và bão hòa::Buổi 12 · 4.3. Nguyên lý kênh thắt và bão hòa FET
JFET kênh n GaAs, $N_D=3·10^{16}$, $N_A=2·10^{18}$, $a=0.40$ µm. Tính các thế thắt. Với $V_{GS}=-0.5$ V tìm phần kênh dẫn nhỏ nhất tại ba giá trị $V_{DS}$. Tìm điện áp bão hòa cho hai thế cổng.
Vₚ₀ (V)=3.3122;Vₚ (V)=-1.98423;a − h (0 V) (µm)=0.102843;a − h (0,5 V) (µm)=0.064656;a − h (2,5 V) (µm)=0;V_DS,sat (VGS 0 V)=1.98423;V_DS,sat (VGS −1 V)=0.98423
Ở cực máng, phân cực ngược lớn nhất nên kênh hẹp nhất. Khi vùng nghèo phủ hết kênh, bề dày dẫn bằng 0.
$V_{p0}=q·3·10^{16}(4·10^{-5})^2/(2·13.1\varepsilon_0)=3.3122$ V. $V_{bi}=0.0259\ln[6·10^{34}/(1.8·10^6)^2]=1.32797$ V.
$V_p=V_{bi}-V_{p0}=-1.98423$ V. Với $V_{GS}=-0.5$ V, $h=0.4\sqrt{(1.32797+0.5+V_{DS})/3.3122}$ µm trước khi thắt.
Tại 0 và 0,5 V, $a-h=0.10284$ và 0,06466 µm. Tại 2,5 V đã vượt $V_{DS,sat}=1.48423$ V nên kênh thắt.
$V_{DS,sat}=V_{GS}-V_p$ lần lượt bằng 1,98423 và 0,98423 V với cổng 0 và −1 V.

Kênh p GaAs|built fet pinch|9::3.2. Bề rộng vùng nghèo và điện trường khi phân cực ngược::Buổi 9 · 3.2. Bề rộng vùng nghèo một phía khi phân cực ngược
JFET kênh p GaAs có $N_D=10^{18}$, $a=0.65$ µm, $V_{p0}=2.75$ V. Tìm pha tạp kênh và thế thắt. Khi $V_{SD}=0$, tìm $V_{GS}$ để còn 0,15 µm kênh dẫn. Khi $V_{GS}=0$, tìm $V_{SD}$ vừa thắt.
N_A (cm⁻³)=9.43258e15;Vₚ (V)=1.46995;V_GS (V)=0.347166;V_SD,sat (V)=1.46995
Kênh p chứa acceptor. Tăng điện thế cổng so với nguồn làm vùng nghèo mở rộng.
$N_A=2·13.1\varepsilon_0·2.75/[q(6.5·10^{-5})^2]=9.4326·10^{15}$ cm⁻³.
$V_{bi}=0.0259\ln[N_A·10^{18}/(1.8·10^6)^2]=1.28005$ V. $V_p=2.75-1.28005=1.46995$ V.
$h=0.65-0.15=0.50$ µm. $V_{GS}=2.75(0.50/0.65)^2-1.28005=0.34717$ V.
Khi cổng ở 0 V, $V_{SD,sat}=V_p-0=1.46995$ V.

Thiết kế kênh p Si|built fet pinch|9::2.6. Bề rộng vùng nghèo::Buổi 9 · 2.6. Thế tiếp xúc và bề rộng vùng nghèo cân bằng
JFET kênh p Si có $N_D=3·10^{18}$, $N_A=2·10^{16}$. Thiết kế kênh để $V_p=+3$ V. Tìm thêm thế thắt nội tại và các thế bão hòa.
a (µm)=0.499823;Vₚ₀ (V)=3.86032;V_SD,sat (VGS 0 V)=3;V_SD,sat (VGS 1,5 V)=1.5
Thế tiếp xúc đã làm nghèo một phần kênh ngay cả khi chưa đặt điện áp ngoài.
$V_{bi}=0.0259\ln(6·10^{34}/n_i^2)=0.86032$ V. $V_{p0}=V_p+V_{bi}=3.86032$ V.
$a=\sqrt{2\varepsilon_s·3.86032/(q·2·10^{16})}=4.9982·10^{-5}$ cm = 0,49982 µm.
$V_{SD,sat}=3-V_{GS}$ nên tại 0 và 1,5 V, kết quả lần lượt là 3 và 1,5 V.

Thiết kế kênh n Si|built fet pinch|12::4.3. Kênh thắt và bão hòa::Buổi 12 · 4.3. Điều kiện thắt kênh và điện áp bão hòa FET
JFET kênh n Si có $N_A=4·10^{18}$, $N_D=4·10^{16}$. Tại $V_{GS}=0$ yêu cầu $V_{DS,sat}=5$ V. Chọn bộ $(a,V_{p0},V_p)$ theo µm, V, V.
(0.4364, 5.886, +5)|(0.3672, 4.114, −5)|*(0.4364, 5.886, −5)|(0.4364, 5, −5.886)
Với kênh n, điện áp cổng khóa kênh âm. Khi nối cổng với nguồn, điện áp máng bão hòa bằng độ lớn thế khóa.
$V_p=V_{GS}-V_{DS,sat}=-5$ V. $V_{bi}=0.0259\ln(1.6·10^{35}/n_i^2)=0.88572$ V.
$V_{p0}=V_{bi}-V_p=5.88572$ V. $a=\sqrt{2\varepsilon_s·5.88572/(q·4·10^{16})}=0.43641$ µm.
`);

  week(15, 'Transistor lưỡng cực BJT', String.raw`
Dòng ba cực|gain|13::1.4. Dòng collector, dòng emitter và dòng cơ sở::Buổi 13 · 1.4. Quan hệ dòng ba cực I_E, I_C, I_B và α, β
Cho $I_C$ lần lượt là 38,27 µA, 0,5710 mA và 8,519 mA tại $V_{BE}$ bằng 0,58, 0,65 và 0,72 V. Tính β và từng cặp dòng emitter, base cho hai giá trị α. Nhập mọi dòng theo µA.
β (α 0,985)=65.6667;I_E1 (0,985)=38.8528;I_B1 (0,985)=0.582792;I_E2 (0,985)=579.695;I_B2 (0,985)=8.69543;I_E3 (0,985)=8648.73;I_B3 (0,985)=129.731;β (α 0,994)=165.667;I_E1 (0,994)=38.501;I_B1 (0,994)=0.231006;I_E2 (0,994)=574.447;I_B2 (0,994)=3.44668;I_E3 (0,994)=8570.42;I_B3 (0,994)=51.4225
Dòng emitter chia thành dòng collector và dòng base. Khi α gần 1, thay đổi nhỏ của α làm β thay đổi mạnh.
Đổi $I_C=(38.27,571,8519)$ µA. Từ $I_E=I_C/\alpha$ suy ra $I_B=I_C(1-\alpha)/\alpha$. Dùng trực tiếp tỷ số để tránh trừ hai số đã làm tròn.
$\alpha=0.985$ cho $\beta=0.985/0.015=65.667$. Chia từng $I_C$ cho 0,985 và 65,667 được $I_E=(38.853,579.695,8648.73)$ µA và $I_B=(0.5828,8.6954,129.73)$ µA.
$\alpha=0.994$ cho $\beta=0.994/0.006=165.667$. Tương tự $I_E=(38.501,574.447,8570.42)$ µA và $I_B=(0.2310,3.4467,51.4225)$ µA.

Phân bố hạt thiểu số|edge|13::1.2. Nguyên lý hoạt động ở chế độ thuận tích cực::Buổi 13 · 1.2 & 1.3. Phân bố hạt thiểu số trong BJT thuận tích cực
BJT npn Si tích cực thuận, $N_E=8·10^{17}$, $N_B=2·10^{16}$, $N_C=10^{15}$. Tìm nồng độ cân bằng và tại hai biên BE khi $V_{BE}=0.640$ V, theo cm⁻³. Phác họa phân bố trên E, B, C rồi đối chiếu hình sau khi nộp.
p_E0=281.25;n_B0=11250;p_C0=225000;n_B (0)=6.06392e14;p_E (0)=1.51598e13
BE phân cực thuận làm tăng nồng độ thiểu số ở hai biên. BC phân cực ngược quét hạt khỏi hai biên còn lại.
$(p_{E0},n_{B0},p_{C0})=n_i^2(1/N_E,1/N_B,1/N_C)=(281.25,11250,225000)$ cm⁻³.
$K=e^{0.640/0.0259}=5.39015·10^{10}$. $n_B(0)=11250K=6.064·10^{14}$ và $p_E(0)=281.25K=1.516·10^{13}$ cm⁻³.
Từ BE đi sâu vào E, $p_E$ giảm về $p_{E0}$. Qua base mỏng, $n_B$ giảm gần tuyến tính tới gần 0 ở BC. Trong C, $p_C$ tăng từ gần 0 về $p_{C0}$.

Hiệu suất và khuếch đại|gain factors|13::3.2. Ba hệ số thành phần::Buổi 13 · 3.2. Các hệ số γ, α_T, δ và hệ số khuếch đại dòng
BJT npn có $(I_{nE},I_{pE},I_{nC},I_R,I_G,I_{pC0})=(500,3.5,495,5,0.5,0.5)$ µA. Tìm năm hệ số. Sau đó giữ $I_{nE}$, thiết kế lại ba dòng để $\beta=120$ và $\gamma=\alpha_T=\delta$. Nhập hệ số dưới dạng số thập phân.
γ=0.993049;α_T=0.99;δ=0.990167;α=0.973451;β=36.6667;I_nC mới (µA)=498.619;I_pE mới (µA)=1.38505;I_R mới (µA)=1.38889
Dòng phun ngược và tái hợp làm giảm hiệu suất. Hai dòng rò BC độc lập với điện áp BE nên không tham gia các hệ số tín hiệu nhỏ.
$\gamma=500/503.5=0.993049$, $\alpha_T=495/500=0.99$, $\delta=503.5/508.5=0.990167$.
$\alpha=\gamma\alpha_T\delta=495/508.5=0.973451$, $\beta=495/(508.5-495)=36.667$.
Với $\beta=120$, đặt $k=(120/121)^{1/3}=0.997238$. Khi đó $I_{nC}=500k=498.619$ µA.
$I_{pE}=500(1/k-1)=1.38505$ µA. $I_R=(500+I_{pE})(1/k-1)=1.38889$ µA.

Hiệu ứng Early|early|13::4.1. Điều biến bề rộng cơ sở (hiệu ứng Early)::Buổi 13 · 4.1. Điều biến bề rộng cơ sở (hiệu ứng Early)
Tại $V_{CE}=2$ V, hai BJT lần lượt có $(I_C,V_A)$ là (1,2 mA, 120 V) và (0,25 mA, 160 V). Tìm điện trở, điện dẫn đầu ra và dòng mới khi tăng $V_{CE}$ lên 4 V ở cùng $V_{BE}$.
r₁ (kΩ)=101.667;g₁ (µS)=9.83607;I₁ (mA)=1.21967;r₂ (kΩ)=648;g₂ (µS)=1.54321;I₂ (mA)=0.253086
Khi điện áp collector tăng, base trung hòa hẹp đi. Đặc tuyến dòng ngoại suy cắt trục điện áp tại $-V_A$.
Trường hợp 1, $r_o=(120+2)/1.2=101.667$ kΩ và $g_o=1/r_o=9.8361$ µS.
$I_C(4)=1.2·124/122=1.21967$ mA.
Trường hợp 2, $r_o=(160+2)/0.25=648$ kΩ và $g_o=1.5432$ µS.
$I_C(4)=0.25·164/162=0.253086$ mA.

Xuyên thủng base|punch|13::4.8. Đánh thủng: xuyên thấu::Buổi 13 · 4.8. Đánh thủng xuyên thấu (punch-through)
BJT pnp Si có $N_E=10^{18}$, $N_B=5·10^{16}$, $N_C=3·10^{15}$. Chọn chiều rộng base tối thiểu để vừa xuyên thủng ở 15 V. Theo gợi ý, bỏ qua vùng nghèo BE và thế tiếp xúc so với 15 V.
2,619 µm|0,624 µm|0,0148 µm|*0,1483 µm
Xuyên thủng xảy ra khi vùng nghèo BC ăn hết phần base trung hòa. Chỉ phần vùng nghèo nằm trong base được tính vào chiều rộng cần tìm.
$N_B x_B=N_C x_C$ nên $x_B=W N_C/(N_B+N_C)$.
$W=\sqrt{2\varepsilon_s·15(1/N_B+1/N_C)/q}=2.619·10^{-4}$ cm.
$x_{B,min}=W·3/53=1.4825·10^{-5}$ cm = 0,14825 µm.
`);
  return weeks;
})();
