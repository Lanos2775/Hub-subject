// Columns follow the two printed faces. A key links to the existing quiz proof.
const columns = [String.raw`
#9|Trôi, khuếch tán và Hall
drift|1 · Độ dẫn và điện trở|$\sigma=q(n\mu_n+p\mu_p)$ • $\rho=1/\sigma$ • $R=\rho L/A$
drift|1 · Trôi đều|$E=V/L$ • $v_n=-\mu_n E$ • $v_p=\mu_p E$ • $J_{tr}=\sigma E$ • $I=JA$
|Độ linh động|$\mu=q\tau_m/m^*$ • $1/\mu=1/\mu_L+1/\mu_I$
sat|1 · Vận tốc bão hòa|$v=\mu E/\sqrt{1+(\mu E/v_{sat})^2}$
diff|2 · Einstein và dòng tổng|$D=\mu V_T$ • $J=J_{tr}+qD_n n'-qD_p p'$
graded|3 · Cân bằng|$E=-V_T(\ln n)'=V_T(\ln p)'$ • $\Delta V=-\int E\,dx$ • $\Delta V=V_T\ln(n_2/n_1)$ • $\Delta E_c=-q\Delta V$
hall|4 · Hall đơn hạt|$R_H=V_Hd/(IB)$ • $N=1/(q|R_H|)$ • $\mu_H=|R_H|/\rho$
hall|4 · Điện trở suất thanh Hall|$\rho=(V_x/I)Wd/L$ • $\sigma=1/\rho$
#10|Hạt tải dư và mức quasi-Fermi
edge|1 · Cân bằng|$n_0p_0=n_i^2$ • $n=n_0+u$ • $p=p_0+u$
life|1 · Chiếu đều|$\dot u=g'-u/\tau$ • $u_{ss}=g'\tau$ • $u(0)=0\Rightarrow u=u_{ss}(1-e^{-t/\tau})$
life|1 · Tắt sáng|$u=u(0)e^{-t/\tau}$ • $t=\tau\ln[u(0)/u]$ • $t_{1/2}=\tau\ln2$
|Liên tục|$\partial_t n=J_n'/q+G-R$ • $\partial_t p=-J_p'/q+G-R$
length|2 · Khuếch tán dừng|$Du''=u/\tau$ • $L=\sqrt{D\tau}$ • $u=u_0 e^{-x/L}$ • $u'=-u/L$
diff|2 · Dòng electron dư|$J_{n,d}(x)=-qD_n u_0 e^{-x/L_n}/L_n$
|Lưỡng cực|$D'=D_nD_p(n+p)/(nD_n+pD_p)$ • $\tau_d=\varepsilon/\sigma$ • $\mu'=\mu_n\mu_p(p-n)/(n\mu_n+p\mu_p)$
fermi|3 · Xung trôi và quasi-Fermi|$\mu=d/(|E|t)$ • $F_n-E_i=kT\ln(n/n_i)$ • $E_i-F_p=kT\ln(p/n_i)$ • $F_n-F_p=kT\ln(np/n_i^2)$
#11|Tiếp giáp p–n
built|1, 4 · Thế tiếp xúc|$V_{bi}=V_T\ln(N_A N_D/n_i^2)$ • $U=V_{bi}-V_a$
width|2, 4, 6 · Vùng nghèo đột biến|$F=N_A N_D/(N_A+N_D)$ • $W=\sqrt{2\varepsilon U/(qF)}$ • $x_n=WF/N_D$ • $x_p=WF/N_A$ • p⁺n dùng $F\simeq N_D$
width|3, 8 · Trường cực đại|$E_m=2U/W=qFW/\varepsilon$ • $F=\varepsilon E_m^2/(2qU)$ • $N_D=FN_A/(N_A-F)$
cv|5, 7 · Điện dung|$C'=C/A=\varepsilon/W$ • $1/C'^2=mU$ • $m=2/(q\varepsilon F)$
width|9 · Đánh thủng|$V_B=\varepsilon E_{crit}^2/(2qF)-V_{bi}$
linear|10 · Pha tạp tuyến tính|$\rho(x)=qax$ • $W=2x_0=(12\varepsilon U/qa)^{1/3}$ • $V_{bi}=2V_T\ln(ax_0/n_i)$ • $E_m=qax_0^2/(2\varepsilon)$
`,String.raw`
#12|Diode p–n
shock|1 · Shockley|$I=I_s(e^{V_a/V_T}-1)$ • $V_a=V_T\ln(1+I/I_s)$
shock|1 · Thuận mạnh|$\Delta V_a\simeq V_T\ln(I_2/I_1)$ • $I_1,I_2\gg I_s$
edge|2 · Thiểu số cân bằng|$p_{n0}=n_i^2/N_D$ • $n_{p0}=n_i^2/N_A$
edge|2 · Tại biên|$c=c_0 e^{V_a/V_T}$ • $\Delta c=c_0(e^{V_a/V_T}-1)$
is|3, 5 · Diode dài|$L_n=\sqrt{D_n\tau_n}$ • $L_p=\sqrt{D_p\tau_p}$ • $I_s=qAn_i^2[D_n/(L_n N_A)+D_p/(L_p N_D)]$
is|4 · Tỷ phần dòng|$I_n/I_p=f_n/(1-f_n)$ • $N_D/N_A=(I_n/I_p)D_p L_n/(D_n L_p)$
is|4 · Dòng từng loại|$f_n=I_n/I$ • $f_p=1-f_n$ • $I=I_n+I_p$
is|6 · Miền n ngắn|$W_n\ll L_p$ ⇒ thay $L_p$ bằng $W_n$ trong $I_s$.
edge|6 · Giới hạn tiêm thấp|$p_n=0{,}1N_D$ ⇒ $V_{a,\max}=V_T\ln(0{,}1N_D^2/n_i^2)$
gen|7 · Sinh ngược|$I_g=qAWn_i/(2\tau_0)$ • $|I_R|\simeq I_s+I_g$ • tỷ số $I_g/I_s$
|Tái hợp thuận, bẫy giữa vùng cấm|$I_{rec}\simeq I_g(e^{V_a/(2V_T)}-1)$
small|8 · Tín hiệu nhỏ, diode dài|$r_d=V_T/I_Q$ • $C_d=\tau/(2r_d)$ • $C_{tot}=C_d+C_j$
small|9 · Giới hạn điện dung|$I_{\max}=2V_T C_{d,\max}/\tau$ • $V_{\max}=V_T\ln(1+I_{\max}/I_s)$
store|10 · Thời gian lưu|$t_s/\tau=[\mathrm{erf}^{-1}(I_F/(I_F+I_R))]^2$
#13|Schottky và tiếp giáp dị thể
barrier|1–3 · Rào n lý tưởng|$\phi_{B0}=\phi_m-\chi$ • $\phi_n=V_T\ln(N_c/N_D)$ • $V_{bi}=\phi_{Bn}-\phi_n$
schp|Rào p|$\phi_{Bp}=E_g/q-\phi_{B0}$ • $\phi_p=V_T\ln(N_v/N_A)$ • $V_{bi}=\phi_{Bp}-\phi_p$
schp|Ohmic lý tưởng|n khi $\phi_m<\phi_s$ • p khi $\phi_m>\phi_s$
metal|1, 2, 7 · Vùng nghèo|$W=\sqrt{2\varepsilon U/(qN_D)}$ • $E_m=2U/W$ • $U=V_{bi}+V_R$
cv|3 · Đo C–V|$1/C'^2=mV_R+b$ • $N_D=2/(q\varepsilon m)$ • $V_{bi}=b/m$ • giao trục hoành tại $-V_{bi}$
image|4 · Hạ rào ảnh|$x_m=\sqrt{q/(16\pi\varepsilon E_m)}$ • $\Delta\phi=2E_m x_m$ • $\phi_{eff}=\phi_{B0}-\Delta\phi$
therm|5, 6 · Phát xạ nhiệt|$J_s=A^*T^2e^{-\phi_{Bn}/V_T}$ • $J=J_s(e^{V_a/V_T}-1)$ • $V_a=V_T\ln(1+J/J_s)$ • p–n dùng $J_s=I_s/A$
anderson|8, 9 · Anderson loại I|$\Delta E_c=q|\chi_1-\chi_2|$ • $\Delta E_v=|\Delta E_g|-\Delta E_c$
hetero|9 · n-Ge / p-GaAs|$V_{bi}=\Delta E_v/q+V_T\ln[N_A N_{v,n}/(p_{n0}N_{v,p})]$
hemt|10 · Bề dày HEMT|$d=\sqrt{2\varepsilon(\phi_{Bn}-\Delta E_c/q-V_{off})/(qN_D)}$
hemt|10 · Ngắt HEMT|$V_{off}=\phi_{Bn}-\Delta E_c/q-qN_D d^2/(2\varepsilon)$
`,
String.raw`
#14|Slide · Tụ MOS và MOSFET
mos|Nền p, đảo mạnh|$\phi_F=V_T\ln(N_A/n_i)$ • $\psi_s=2\phi_F$ • $x_{dT}=\sqrt{4\varepsilon_s\phi_F/(qN_A)}$
vfb|Dải phẳng|$C_{ox}=\varepsilon_{ox}/t_{ox}$ • $V_{FB}=\phi_{ms}-Q'_{ss}/C_{ox}$
vfb|Ngưỡng nMOS|$V_{TN}=V_{FB}+2\phi_F+qN_Ax_{dT}/C_{ox}$
|Điện dung nghèo|$1/C'=1/C_{ox}+x_d/\varepsilon_s$
|Kênh dài|$K=\mu_n C_{ox}W/(2L)$ • $u=V_{GS}-V_{TN}$ • ngắt khi $u\le0$
|Tuyến tính|$0\le V_{DS}\lt u$ ⇒ $I_D=K(2uV_{DS}-V_{DS}^2)$
|Bão hòa|$V_{DS}\ge u>0$ ⇒ $I_D=Ku^2$ • $g_m=2Ku$ • $f_T\simeq g_m/[2\pi(C_{gs}+C_{gd})]$
|Điều biến chiều dài kênh|$I_{D,sat}\simeq Ku^2(1+\lambda V_{DS})$ • $r_o\simeq1/(\lambda I_D)$
#14|Bài 1–4 · JFET
fet|Thắt nội tại|$V_{p0}=qN_{ch}a^2/(2\varepsilon)$ • $N_{ch}=2\varepsilon V_{p0}/(qa^2)$
pinch|1, 4 · Kênh n|$V_p=V_{bi}-V_{p0}$ • $U=V_{bi}+V_{DS}-V_{GS}$ • $V_{DS,sat}=V_{GS}-V_p$
pinch|2, 3 · Kênh p|$V_p=V_{p0}-V_{bi}$ • $U=V_{bi}+V_{SD}+V_{GS}$ • $V_{SD,sat}=V_p-V_{GS}$
fet|Kênh còn dẫn|$h=a\sqrt{U/V_{p0}}$ • $b=\max(0,a-h)$ • $a=\sqrt{2\varepsilon V_{p0}/(qN_{ch})}$
`,String.raw`
#15|Transistor lưỡng cực BJT
gain|1 · Dòng cực & $V_{BE}$|$I_C=I_S e^{V_{BE}/V_T}$ • $\Delta V_{BE}=V_T\ln(I_{C2}/I_{C1})$ • $I_E=I_C+I_B=I_C/\alpha$ • $I_B=I_C/\beta=I_C(1-\alpha)/\alpha$
gain|1 · Hệ số khuếch đại|$\alpha=I_C/I_E=\beta/(1+\beta)$ • $\beta=I_C/I_B=\alpha/(1-\alpha)$ ($\alpha,\beta$ không phụ thuộc $V_{BE}$)
|2 · NPN cân bằng|$p_{E0}=n_i^2/N_E$ • $n_{B0}=n_i^2/N_B$ • $p_{C0}=n_i^2/N_C$
edge|2 · Biên BE|$p_E=p_{E0}e^{V_{BE}/V_T}$ • $n_B(0)=n_{B0}e^{V_{BE}/V_T}$
edge|2 · Biên BC|$n_B(W_B)=n_{B0}e^{V_{BC}/V_T}$ • $p_C=p_{C0}e^{V_{BC}/V_T}$
|Base mỏng, BC ngược mạnh|$n_B(x)\simeq n_B(0)(1-x/W_B)$ • $I_C\simeq qAD_{nB}n_B(0)/W_B$
|2 · Hai miền ngoài base|$\Delta p(x)=\Delta p(0)e^{-x/L_p}$ với $x$ tính từ biên vào mỗi miền dài.
factors|3 · Hiệu suất phun|$S=I_{nE}+I_{pE}$ • $\gamma=I_{nE}/S$
factors|3 · Vận chuyển và tái hợp|$\alpha_T=I_{nC}/I_{nE}$ • $\delta=S/(S+I_R)$
factors|3 · Hệ số tổng|$\alpha=\gamma\alpha_T\delta$ • nếu bằng nhau, mỗi hệ số là $\sqrt[3]{\alpha}$
early|4 · Early|$r_o=(V_A+V_{CE})/I_C$ • $g_o=1/r_o$ • $I'_C=I_C+g_o\Delta V_{CE}$
|Tín hiệu nhỏ|$g_m=I_C/V_T$ • $r_\pi=\beta/g_m$ • $A_v\simeq-g_m R_C$ (bỏ qua $r_o$, cực E nối đất AC)
punch|5 · Xuyên thủng base|$x_B=W_{BC}N_C/(N_B+N_C)$ • $W_{B,\min}\simeq\sqrt{2\varepsilon V_{pt}N_C/[qN_B(N_B+N_C)]}$ khi bỏ qua vùng nghèo BE và $V_{bi}$.
`];

const glossary = [String.raw`
#9–10 · Hạt tải
$n,p,n_i$|Electron, lỗ trống, nồng độ nội tại (cm⁻³). Chỉ ở cân bằng mới dùng $np=n_i^2$ cho hai mật độ thực.
$\mu,D$|Độ linh động (cm²/V·s), hệ số khuếch tán (cm²/s). Chọn cùng loại hạt.
$n',p'$|Đạo hàm theo vị trí (cm⁻⁴). Dòng khuếch tán lỗ trống mang dấu trừ.
$R_H,d$|Hệ số Hall (cm³/C), bề dày theo từ trường. Khi dùng T, A, V và m, đổi m³/C sang cm³/C bằng cách nhân $10^6$. Âm cho loại n, dương cho loại p.
$u,g',\tau$|Nồng độ dư, tốc độ sinh dư (cm⁻³/s), thời gian sống (s). Sau khi tắt sáng, chỉ phần dư suy giảm.
$L,d$|Độ dài khuếch tán và quãng đường đỉnh xung trôi. Đổi cả hai về cm.
$\tau_m,\tau_d$|Thời gian hồi phục động lượng và thời gian hồi phục trung hòa điện.
$F_n,F_p$|Mức quasi-Fermi của electron và lỗ. Nếu tính bằng eV, dùng $kT=0{,}0259$ eV ở 300 K.
`,String.raw`
#11–12 · Tiếp giáp và diode
$N_A,N_D$|Mật độ acceptor phía p và donor phía n (cm⁻³). Vùng nghèo lấn sâu hơn vào phía pha tạp nhẹ.
$V_a,V_R,U$|Áp đặt có dấu, độ lớn áp ngược, thế rơi vùng nghèo. Khi ngược, $V_a=-V_R$ nên $U=V_{bi}+V_R$.
$C',C_j,m$|Điện dung trên diện tích (F/cm²), tổng điện dung (F), độ dốc đồ thị $1/C'^2$ theo $V_R$. Nếu vẽ $1/C_j^2$, nhân độ dốc với $A^2$ để có $m$.
$\rho(x),a$|Mật độ điện tích (C/cm³) và gradient pha tạp (cm⁻⁴) ở bài 11.10. Tuần 9 dùng $\rho$ cho điện trở suất (Ω·cm).
$p_{n0},n_{p0}$|Lỗ bên n và electron bên p ở cân bằng. Chỉ số dưới đầu tiên cho biết miền, số 0 chỉ cân bằng.
$W_n,L_p$|Bề rộng miền n trung hòa và chiều dài khuếch tán lỗ bên n. Phân biệt với $W$ của vùng nghèo.
$I_s,I_Q,I_R$|Dòng bão hòa ngược, dòng tĩnh và độ lớn dòng ngược khi chuyển mạch (A).
`,String.raw`
#13–15 · Linh kiện
$\chi,\phi_m,\phi_{Bn}$|Ái lực electron, công thoát kim loại và rào electron quy về V. Nếu đề cho rào đo, dùng trực tiếp.
$A^*,A$|Hằng số Richardson (A/cm²/K²) và diện tích (cm²). $J$ là mật độ dòng (A/cm²).
$N_c,N_v$|Mật độ trạng thái hiệu dụng vùng dẫn và hóa trị. Trong $N_{v,n}$, chữ n chỉ vật liệu phía n.
$V_T,V_{TN}$|Điện áp nhiệt $kT/q$ và ngưỡng nMOS. Với pMOS dùng $V_{SG},V_{SD},\lvert V_{TP}\rvert,\mu_p$ để tính độ lớn dòng.
$a,h,b$|Nửa bề dày kênh, phần nghèo và phần còn dẫn. Khi $h\ge a$, lấy $b=0$.
$V_{p0},V_p$|Thế thắt nội tại dương và áp cổng ngắt có dấu. Dùng $V_{bi}$ tuần 11. Kênh n dùng $N_D$, kênh p dùng $N_A$ cho $N_{ch}$.
$V_{GS},V_{DS}$|$V_{XY}=V_X-V_Y$. G là cổng, D là máng, S là nguồn. $V_{SD}=-V_{DS}$.
$V_{BE},V_{CE},V_A,I_R,x_B$|Trong BJT: áp giữa các cực ($I_C\propto e^{V_{BE}/V_T}$, thuận tích cực $V_{BE}>0,V_{BC}<0$), áp Early, dòng tái hợp BE và phần vùng nghèo BC lấn vào base.
`];
