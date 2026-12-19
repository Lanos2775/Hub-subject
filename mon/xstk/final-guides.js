// Stable week.position ID | TeX (semicolon splits lines) | symbol key | mode | short Casio cue
window.XSTK_GUIDES = (() => {
  const menus = {
    C: 'MENU 1 → Tính toán',
    S: 'MENU 6 → Thống kê → 1 biến',
    R: 'MENU 6 → Thống kê → y=a+bx',
    E: 'MENU 9 → Phương trình/Hàm số → Hệ phương trình',
    K: 'MENU 1 → nCr (SHIFT + ÷) · Tổ hợp',
    P: 'MENU 1 → nPr (SHIFT + ×) · Chỉnh hợp',
    B: 'MENU 7 → Phân phối · Nhị thức',
    D: 'MENU 7 → Phân phối · Poisson',
    N: 'MENU 7 → Phân phối → PP TL chuẩn',
    Z: 'MENU 7 → Phân phối → Ngược PP TL chuẩn',
    I: 'MENU 1 → Tính toán'
  };
  const rows = String.raw`
1.1|R=\frac{p_B}{p_A},\quad p_i=\frac{d_i}{n_i}|Với mỗi loại i (A hoặc B), d là số máy gặp sự cố, n là tổng số máy, p là tỉ lệ gặp sự cố. R cho biết tỉ lệ của B gấp bao nhiêu lần A.|C
1.2|p_B=\frac{s_1+s_2}{n_1+n_2}|Chỉ xét hệ thống B. Nhóm 1 có 80 lần thành công trên 100 tác vụ dễ, nhóm 2 có 1 trên 10 tác vụ khó. s đếm số thành công, n đếm tổng số tác vụ của từng nhóm.|C
1.3|\bar x_i=\frac{\sum_j x_{ij}}{n_i};M=\frac{\bar x_1+\bar x_2+\bar x_3}{3}|Trong bộ pin i, x là nhiệt độ ở lần đo j, n là số lần đo. Tính trung bình riêng từng bộ rồi lấy trung bình M của ba bộ. Mỗi bộ có trọng số 1/3.|S|OPTN → Tính 1 biến → x̄
1.4|\bar x=\frac{\sum_i n_i\bar x_i}{\sum_i n_i}|nᵢ là số phép đo của bộ i. Lần này mỗi phép đo có trọng số như nhau, tổng cộng 7 lần.|S|OPTN → Tính 1 biến → x̄
1.5|P(A\mid B)=\frac{n(A\cap B)}{n(B)}|A là chọn Biển, B là mùa Hè. n đếm số sinh viên thỏa điều kiện trong ngoặc.|C
1.14|p=\frac{n-m}{n}|n là tổng số hàng, m là số ô có dữ liệu của cột score.|C
1.15|\bar x_2=\frac{n\bar x-n_1\bar x_1}{n-n_1}|n và x̄ của cả lớp là 30 và 7,2. Nhóm đã biết có 12 người, trung bình 8,1.|C
2.1|P(T\mid C)=\frac{n(T\cap C)}{n(C)}|T là thuê nhà, C là hồ sơ chung. Chỉ đếm các hồ sơ chung ở mẫu số.|C
2.2|\bar x^*=\frac{\sum_i f_i m_i}{\sum_i f_i}|mᵢ là trung điểm khoảng, fᵢ là số quan sát trong khoảng đó. Cận phải không thuộc khoảng.|S|Tần số → OPTN → Tính 1 biến → x̄
2.3|IQR=Q_3-Q_1|Q₁ và Q₃ là trung vị của 10 điểm thấp và 10 điểm cao. IQR đo độ rộng của nửa giữa mẫu.|S|OPTN → Tính 1 biến → Q₁, Q₃
2.4|L=Q_1-1.5(Q_3-Q_1);w=\min\{x_i:x_i\ge L\}|L là hàng rào dưới. Râu dưới w phải là một điểm thật trong dãy, nằm trên hoặc đúng hàng rào.|C
2.5|m=\mathrm{Med}(x),\quad L_1(m)=\sum_i\lvert x_i-m\rvert|m là trung vị. Đề hỏi tổng độ lệch tuyệt đối nhỏ nhất, không hỏi giá trị m.|S|OPTN → Tính 1 biến → Med
2.6|s=\sqrt{\frac{\sum_i(x_i-\bar x)^2}{n-1}}|n là số phần tử sau khi bỏ NaN. Pandas std() mặc định chia phương sai cho n−1.|S|OPTN → Tính 1 biến → sx
2.9|p=\frac{\#\{i:5\mid x_i\}}{n}|Đếm các số giờ chia hết cho 5 rồi chia cho số dòng hợp lệ. Điều kiện đúng cho giá trị 1, sai cho 0.|C
2.11|\mathrm{Med}(aX+b)=a\,\mathrm{Med}(X)+b|Ở đây a = −1, b gấp đôi trung bình 4200. Trung vị gốc là 4050.|C
2.13|\min_c\sum_i(x_i-c)^2=\sum_i x_i^2-n\bar x^2|Tâm tối ưu c là trung bình. n đếm số quan sát, tổng bình phương được tính trên các số gốc.|S|OPTN → Tính 1 biến → Σx², n, x̄
2.14|s_Y=\lvert a\rvert s_X|a là hệ số nhân của X. Số cộng 20 không thay đổi độ phân tán.|C|Trị tuyệt đối → Abs
2.15|P(N\mid T)=\frac{n(N\cap T)}{n(T)}|N là nữ, T là học trực tuyến. Mẫu số gồm cả nữ và nam học trực tuyến.|C
2.16|p=\frac{\sum_i I(x_i>3)}{n}|I nhận 1 khi so sánh đúng và 0 khi sai. Với cột float, NaN > 3 trả về False.|C
2.17|z=\frac{x-\bar x}{s}|x là điểm cá nhân, x̄ là trung bình lớp và s là độ lệch chuẩn lớp.|C
3.1|\bar x=\frac{\sum_i x_i}{n}|Chỉ giữ khối lượng x của các dòng Gentoo. n là số giá trị hợp lệ sau lọc.|S|OPTN → Tính 1 biến → x̄
3.3|h_i=\frac{f_i}{n\Delta_i}|fᵢ là số cá thể trong khoảng, n là tổng số cá thể và Δᵢ là độ rộng tính theo kg.|C
3.5|\frac{h_1}{h_2}=\frac{f_1\Delta_2}{f_2\Delta_1}|h là chiều cao mật độ, f là tần số và Δ là độ rộng. Cùng tần số thì khoảng hẹp hơn có cột cao hơn.|C
3.6|p=\sum_i w_i p_i|wᵢ là tỉ trọng loài trong cơ cấu mới, pᵢ là tỉ lệ nặng trên 4000 g trong loài đó. Tổng các w bằng 1.|C
3.9|p=\frac{\sum_i I_i}{n}|Iᵢ bằng 1 nếu tuổi tận cùng bằng 0 hoặc 5. n là tổng số tuổi trong mẫu.|C
3.12|p_g=\frac{s_g}{n_g}|s là số ca sinh non, n là tổng số ca sinh ở cùng nhóm tuổi g.|C
3.14|h=\frac{n_{\text{đạt}}}{n_{\text{nhóm}}}|Cột A có tổng chiều cao 1. Phần đạt được chia cho tổng đạt và trượt của riêng A.|C
3.17|\log_{10}c-\log_{10}b=\log_{10}b-\log_{10}a|a, b, c là ba mốc liên tiếp cách đều trên trục log. Hai tỉ số c/b và b/a bằng nhau.|C|Phím log
3.18|\bar x_A=\frac{\sum_{i\in A'} x_i}{n_{A'}}|A′ gồm các dòng thuộc A còn lại sau điều kiện điểm ≥ 5. n là số dòng này.|C
4.1|b=\frac{S_{xy}}{S_{xx}}|b cho biết giá dự đoán thay đổi bao nhiêu USD khi điểm món ăn tăng một điểm. Sxy là tổng tích độ lệch của x và y, còn Sxx là tổng bình phương độ lệch của x.|R|OPTN → Tính hồi quy → b
4.2|e=y-(a+bx)|e là phần dư, y là giá thực tế. a và b là hệ số chặn và hệ số góc của đường dự đoán.|C
4.3|\Delta\hat y=b_D(1-0)|D là chỉ báo bìa mềm. Giữ nguyên thể tích V nên chỉ có hạng tử chứa D thay đổi.|C
4.5|r=\frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}|Sxy là tổng tích độ lệch hai biến, Sxx và Syy là tổng bình phương độ lệch từng biến.|R|OPTN → Tính hồi quy → r
4.7|b^*=\frac{b}{c},\quad x^*=cx|c là hệ số đổi đơn vị điểm. b là mức thay đổi giá khi tăng một điểm cũ.|C
4.9|\sum e_i=\sum x_i e_i=\sum W_i e_i=0|e là giá thực trừ giá dự đoán. Ba ẩn theo thứ tự là hệ số chặn, hệ số của điểm x và hệ số của vị trí W.|E|Hệ 3 ẩn
4.11|b'_G=b_G-b_C|G là Gentoo, C là Chinstrap. Hai hệ số ban đầu cùng so với nhóm mốc cũ.|C
4.13|\hat y=\bar y+r\frac{s_y}{s_x}(x-\bar x)|r là tương quan, s là độ lệch chuẩn. Hai dấu gạch trên chỉ trung bình mẫu.|C|Dùng ngoặc cho hiệu x − x̄
4.14|e_n=-\sum_{i=1}^{n-1}e_i|e là phần dư. Tổng phần dư của OLS có hệ số chặn trên mẫu khớp bằng 0.|C
4.15|\Delta\hat y=2\Delta x-3\Delta z+5\Delta B-4\Delta C|Δ là giá trị ở Q trừ P. Từ B sang C, chỉ báo B giảm 1 và C tăng 1.|C
4.16|b=b_x+b_z d|b là hệ số hồi quy đơn, d là hệ số góc khi hồi quy z theo x. Hai hệ số còn lại thuộc mô hình đầy đủ.|C
4.17|S_{xy}=\sum_g(S_{xy,g}+n_g\Delta x_g\Delta y_g)|g chỉ nhóm, n là cỡ nhóm. Δx và Δy đo khoảng cách có dấu từ tâm nhóm đến tâm chung (3,4).|C
5.1|P(A\cap B)=P(A)P(B\mid A)|Mỗi thừa số là xác suất màu cần rút sau khi đã lấy các viên trước. Tổng số bi giảm một mỗi lượt.|C
5.2|P(A\mid N)=\frac{P(N\mid A)P(A)}{\sum_i P(N\mid A_i)P(A_i)}|A là đồng hai mặt ngửa, N là thấy ngửa. Ba đồng có cùng xác suất được chọn nên trọng số 1/3 triệt tiêu.|C
5.3|P=\frac{1}{3!}|Ba số đã khác nhau nên có 3! thứ tự đồng khả năng, duy nhất một thứ tự tăng theo màu.|P
5.4|n(A\cup B)=n(A)+n(B)-n(A\cap B)|A là hết bảo hành, B là hỏng nặng. Tổ hợp thỏa cả hai chỉ được tính một lần.|C
5.5|N_1=S_1-2S_2+3S_3|S₁ cộng số học từng tiếng, S₂ cộng ba giao đôi, S₃ đếm giao ba. N₁ đếm người học đúng một tiếng.|C
5.6|P(\text{một chuỗi cụ thể})=\frac{1}{A_5^k}|k là độ dài chuỗi dừng hợp lệ. A là số chỉnh hợp không lặp có thứ tự.|P
5.7|P=\frac{\binom{4}{2}}{\binom{52}{2}-\binom{48}{2}}|Tử đếm cặp hai Át. Mẫu đếm mọi cặp trừ các cặp chỉ gồm 48 lá không phải Át.|K
5.9|n(A\cap B)n=n(A)n(B)|A là năm nhất, B là tham gia CLB. Tổng n = 16 + x. Độc lập cho phép nhân hai số đếm biên.|C
5.11|P=\sum_c P(C_c)P(R_c\mid C_c)|C là chuyển bi đi, R là trả về, c là cùng một màu. Sau lần chuyển hộp II có 11 bi.|C
5.12|P(L\mid N)=\frac{P(N\mid L)P(L)}{P(N)}|L là lỗi, N là không được báo. Nếu có lỗi thì chắc chắn không báo. Nếu tốt thì xác suất không báo là 1/2.|C
5.13|P=\frac{2!}{A_8^2}|A đếm hai chức vụ có thứ tự, 2! là hai cách đổi chỗ An và Bình.|P
5.14|P(X\ge1)=1-(1-p)^n|p là xác suất ra 6 mỗi lượt, n là số lần gieo độc lập.|B|PP TL nhị thức → Biến
5.15|n(A\cup B\cup C)=S_1-S_2+S_3|S₁ là tổng ba số đơn, S₂ là tổng ba giao đôi và S₃ đếm giao ba.|C
5.16|P(A\mid B)=\frac{n(A\cap B)}{n(B)}|B là tổng 8, A là có mặt 6. Xét các cặp có thứ tự thỏa B trước.|C
5.17|P=p_A[1-(1-p_B)(1-p_C)]|p là xác suất từng bộ phận chạy. Khối B, C chỉ tắt khi cả hai cùng hỏng.|C
5.18|P(T=3)=\frac{w}{n}\cdot\frac{w-1}{n-1}\cdot\frac{r}{n-2}|T là lượt gặp đỏ đầu tiên. Ban đầu có w bi trắng, r bi đỏ và n bi tất cả. Hai lượt đầu phải là trắng.|C
5.19|P=p_1p_2(1-p_3)|pᵢ là xác suất qua vòng i khi đã đến vòng đó. Lượt cuối cần trượt.|C
5.20|P(L)=\sum_i w_ip_i|w là thị phần, p là xác suất lỗi của từng dây chuyền. L là sản phẩm bị lỗi.|C
5.21|P(L\mid +)=\frac{sp}{sp+f(1-p)}|p là tỉ lệ lỗi, s là xác suất phát hiện đúng, f là xác suất báo nhầm trên hàng tốt.|C
5.22|P(X=1\mid X\ge1)=\frac{P(X=1)}{1-P(X=0)}|X đếm bi đỏ trong 3 lần rút. Mỗi lần có p = 2/5 do hoàn lại.|B|Xác suất nhị thức → Biến
5.23|P(A\cap B)=P(A)P(B);P(A\cap B\cap C)=P(A)P(B)P(C)|Thử đẳng thức đầu cho từng đôi, sau đó kiểm tra giao ba. Mỗi biến cố có xác suất 1/2.|C
6.1|F_X(t)=P(X\le t)=\frac{n(X\le t)}{n}|t = 1 là ngưỡng. n đếm thẻ, kể cả các thẻ trùng số.|C
6.2|P(X=k)=\binom nk p^k(1-p)^{n-k}|n là số câu, k là số đúng, p là xác suất đoán đúng mỗi câu.|B|Xác suất nhị thức → Biến
6.3|P(X<c)=F_X(c-1)|c là số ghế. X đếm người đến nên xác suất thành công là 1 trừ tỉ lệ vắng.|B|PP TL nhị thức → Biến
6.4|P(D\le N-m)=F_D(N-m)|N là số dự trữ, m là số cần dùng. D đếm linh kiện lỗi.|B|PP TL nhị thức → Biến
6.5|k=\frac{1}{\sum_y y};P(a\le Y\le b)=k\sum_{y=a}^{b}y|k chuẩn hóa tổng xác suất thành 1. Tử chỉ cộng các giá trị từ 2 đến 4.|C
6.6|P(M=m)=\left(\frac m6\right)^2-\left(\frac{m-1}{6}\right)^2|M là số lớn hơn trong hai lượt. Để M ≤ m, cả hai lượt đều phải ≤ m.|C|Phím x²
6.7|P(a\le X\le b)=F(b)-F(a-1)|F là xác suất tích lũy đến và bao gồm cận. X chỉ nhận số nguyên.|C
6.8|p=P(X>7),\quad Y\sim\mathrm{Bernoulli}(p)|Y là biến chỉ báo. Trong 10 số đồng khả năng, chỉ 8, 9, 10 cho Y = 1.|C
6.9|P(X=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}|N là tổng số người, K là số sinh viên. Chọn n người gồm k sinh viên và n−k giáo viên.|K
6.10|p=\frac{K}{N};\quad P_{\rm Hyper}(X=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}|K là số sản phẩm lỗi trong N chiếc, n là số rút, k là số lỗi trong mẫu.|K
6.11|n_{\min}=\left\lceil\frac{\ln(1-c)}{\ln(1-p)}\right\rceil|p là xác suất một máy không đạt, c là xác suất mục tiêu. Dấu trần yêu cầu làm tròn lên.|C|Phím ln
6.12|P(X\ge2)=1-e^{-\lambda}(1+\lambda)|λ là số cuộc gọi trung bình trong một giờ. Trừ xác suất 0 hoặc 1 cuộc.|D|PP TL Poisson → Biến
6.13|P=\frac{A_n^k}{n^k}|n là số ký hiệu, k là độ dài mã. Tử không lặp, mẫu cho phép lặp.|P|Phím lũy thừa
6.14|P(X=k)=F(k)-F(k-1)|F là CDF, k là giá trị nguyên cần tách ra khỏi tổng tích lũy.|C
6.15|P(Y=y)=\sum_{x:x^2=y}P(X=x)|Cộng xác suất của tất cả các giá trị X có bình phương bằng y.|C
6.16|P(a\le X\le b)=F(b)-F(a-1)|F là CDF nhị thức. Cần giữ cả 2 và 4 nên chỉ loại đến 1.|B|PP TL nhị thức → Biến
6.17|r=\frac{P(X=k+1)}{P(X=k)};\quad p=\frac{r(k+1)}{n-k+r(k+1)}|r là tỉ số hai xác suất kề nhau, k là chỉ số nhỏ hơn và n là số phép thử.|C
6.18|P(X=k\mid X\le k)=\frac{P(X=k)}{F(k)}|Tử là đúng k, mẫu là không quá k. Hai lần dùng cùng n, p và k.|B|Xác suất nhị thức và PP TL nhị thức → Biến
6.19|P=\frac{\binom32\binom51}{\binom83-\binom53}|Tử gồm 2 đen và 1 trắng. Mẫu loại các bộ 3 trắng vì đã biết có đen.|K
6.20|k_{\min}=\max(0,n-(N-K))|N là tổng hồ sơ, K là số đạt và n là cỡ mẫu. N−K là số không đạt tối đa có thể lấy.|C
6.21|\lambda=rt,\quad P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}|r là tốc độ theo giờ, t là thời gian theo giờ và λ là số kỳ vọng trong khoảng đó.|D|Xác suất Poisson → Biến
6.22|P(X\ge k)=1-F(k-1)|F là xác suất Poisson tích lũy. Ngưỡng cần lấy là k = 5.|D|PP TL Poisson → Biến
6.23|P(X=j\mid X\le k)=\frac{P(X=j)}{F(k)}|j là số cần tính đúng, k là cận của điều kiện. Cùng dùng trung bình λ = 2.|D|Xác suất Poisson và PP TL Poisson → Biến
6.24|\lambda=(k+1)\frac{P(X=k+1)}{P(X=k)}|k là chỉ số nhỏ hơn trong hai xác suất Poisson liên tiếp. Tỉ số đề cho là 0,6.|C
6.25|\lambda=\lambda_1+\lambda_2|Hai biến Poisson độc lập cùng đơn vị thời gian. λ là trung bình của tổng số khách.|D|PP TL Poisson → Biến
6.26|X\approx\mathrm{Pois}(np),\quad P(X=0)\approx e^{-np}|n là số sản phẩm, p là xác suất lỗi từng chiếc. np là số lỗi kỳ vọng.|D|Xác suất Poisson → Biến
7.1|\mathrm{Var}(X)=E(X^2)-E(X)^2|Năm giá trị đồng khả năng tạo cả phân phối nên dùng phương sai tổng thể.|S|OPTN → Tính 1 biến → σ²x
7.2|P(X>s+t\mid X>s)=e^{-\frac{t}{\mu}}|μ là thời gian chờ trung bình. Do tính không nhớ, t chỉ tính 5 phút chờ thêm.|C|SHIFT + ln → eˣ
7.3|\sigma_S=\sqrt n\,\sigma|S là tổng tuổi thọ của n linh kiện độc lập, σ là độ lệch chuẩn mỗi chiếc.|C|Phím √
7.4|\bar X\approx N(\mu,\frac{\sigma^2}{n})|Đối với phân phối mũ, σ bằng trung bình μ. Tham số thứ hai của N ở đây là phương sai.|C
7.5|\mathrm{Var}(aX+b)=a^2\sigma_X^2|a = 1,8 là hệ số đổi thang. Đề cho độ lệch chuẩn 3, cần bình phương trước khi tính phương sai.|C|Phím x²
7.6|E=np,\quad V_B=np(1-p);\quad V_H=V_B\frac{N-n}{N-1}|n là cỡ mẫu, N là tổng thể, p là tỉ lệ thành công của từng mô hình. B là nhị thức, H là siêu bội.|C
7.7|n\ge\frac{\sigma^2}{\alpha\varepsilon^2}|σ là độ lệch chuẩn một phép đo, ε là sai số cho phép. α là phần xác suất còn lại ngoài mức đảm bảo.|C|Phím x²
7.8|E(D)=\mu_X-\mu_Y;\quad \sigma_D=\sqrt{\sigma_X^2+\sigma_Y^2}|D là hiệu hai biến độc lập. Trung bình lấy hiệu, phương sai lấy tổng.|C|Phím √
7.9|\int_0^1cx\,dx=1;\quad E(X)=\int_0^1 x f(x)\,dx|c là hằng số chuẩn hóa. Kỳ vọng cần nhân mật độ với x thêm một lần.|I|Phím ∫
7.10|P(a\le X\le b)=\Phi(\frac{b}{\sigma})-\Phi(\frac{a}{\sigma})|X là sai số trung bình 0. Φ là CDF chuẩn tắc, σ là căn của phương sai.|N|Dưới, Trên, σ, μ
7.11|P=\frac{\min(b,U)-\max(a,L)}{b-a}|[a,b] là miền đều, [L,U] là đoạn chấp nhận. Công thức này dùng khi hai đoạn giao nhau.|C
7.13|E(G)=\sum_i p_i r_i-c|p là xác suất, r là thưởng và c là giá vé. G là lãi ròng.|C
7.14|\mathrm{Cov}(X,Y)=\frac{V_+-V_-}{4}|V₊ là phương sai tổng, V₋ là phương sai hiệu. Lấy hiệu hai phương sai sẽ khử phần riêng.|C
7.15|C=\rho\sigma_X\sigma_Y;\quad V=4\sigma_X^2+\sigma_Y^2-4C|ρ là hệ số tương quan, C là hiệp phương sai. V là phương sai của 2X−Y.|C
7.16|\mathrm{Var}\left(\sum_i a_iX_i\right)=\sum_i a_i^2\sigma_i^2|aᵢ là hệ số sau khi gom các X độc lập. X₂ xuất hiện hai lần nên có hệ số 1.|C
7.17|\mathrm{Cov}(X,Y)=E(X^3)-E(X)E(X^2)|Y = X² nên XY = X³. Mỗi kỳ vọng là trung bình trên ba giá trị đồng khả năng.|C
7.18|P(B\mid A)=P(B)\quad\text{nếu độc lập}|A và B lần lượt là lượt đầu và lượt sau ra đỏ. So xác suất có điều kiện với xác suất biên.|C
7.19|P(\lvert X-\mu\rvert<k\sigma)\ge1-\frac{1}{k^2}|k là số độ lệch chuẩn trong khoảng sai số. Ở đây k = 12/4.|C
7.20|c=\frac{1}{\int_0^2x^2\,dx}|c là hệ số để tổng diện tích dưới mật độ bằng 1.|I|Phím ∫
7.21|f(x)=F'(x)|F là phân phối tích lũy, f là mật độ. Tại 0,5 dùng nhánh x³.|I|SHIFT + ∫ → d/dx
7.22|E(X^k)=\int_0^1x^kf(x)\,dx;\quad V=E(X^2)-E(X)^2|k lần lượt bằng 1 và 2. f là mật độ 2x và V là phương sai.|I|Phím ∫
7.23|t_q=-\mu\ln(1-q)|μ là thời gian trung bình, q = 0,5 cho trung vị của phân phối mũ.|C|Phím ln
7.24|x=\mu+\sigma\Phi^{-1}(1-p)|p là xác suất đuôi phải. Φ nghịch đảo nhận diện tích bên trái.|Z|Vùng, σ, μ
7.25|S\approx N(n\mu,n\sigma^2)|S là tổng. Trung bình tổng là nμ, độ lệch chuẩn tổng là √n nhân σ.|N|Dưới, Trên, σ, μ
7.26|P(X\le k)\approx\Phi\left(\frac{k+0.5-np}{\sqrt{np(1-p)}}\right)|k là cận nguyên được tính cả. Cộng 0,5 để hiệu chỉnh liên tục trước khi chuẩn hóa.|N|Dưới, Trên, σ, μ
7.27|X\sim\chi^2_k,\quad \mathrm{Var}(X)=2k|k là số biến chuẩn tắc độc lập trong tổng bình phương.|C
9.1|n_{\min}=\left\lceil\left(\frac{z^*\sigma}{E}\right)^2\right\rceil|z* = 1,645 là mốc chuẩn hai phía 90%. σ = 250 là độ lệch chuẩn tổng thể. E = 25 là biên sai số tối đa.|C|Tra z* khi cần → MENU 7 → Ngược PP TL chuẩn → Vùng, σ, μ
9.2|E=\frac{U-L}{2},\quad s=\frac{E\sqrt n}{t^*}|L và U là cận dưới và trên. E bằng nửa độ rộng. s là độ lệch chuẩn mẫu cần tìm.|C|Phím √
9.3|\bar x\pm z^*\frac{\sigma}{\sqrt n}|x̄ là trung bình mẫu, σ là độ lệch chuẩn tổng thể. Hai phía 95% chừa 2,5% mỗi đuôi.|C|Tra z* khi cần → MENU 7 → Ngược PP TL chuẩn → Vùng, σ, μ
9.4|n\ge\left(\frac{z^*\sigma}{E}\right)^2|Khi σ và biên sai số E giữ nguyên, cỡ mẫu tỉ lệ với bình phương mốc chuẩn z*.|Z|Vùng, σ, μ
9.5|SE(\hat p)=\sqrt{\frac{p(1-p)}n}|p = 0,08 là tỉ lệ tổng thể. n là số hộ trong một lần lấy mẫu, không phải số lượt lặp.|C|Phím √
9.7|U=\bar x+z^*\frac{s}{\sqrt n}|U là cận trên. Mẫu lớn dùng s = 3,73 ước lượng độ lệch chuẩn tổng thể theo yêu cầu đề.|C|Phím √
9.9|\hat p=\frac{x}{n},\quad U=\hat p+z^*\sqrt{\frac{\hat p(1-\hat p)}n}|x là số mặt nạ bị bật kính, n là tổng số thử nghiệm. U là cận trên Wald.|C|Phím √
9.11|n_{\min}=\left\lceil\frac{(z^*)^2p(1-p)}{E^2}\right\rceil|Chưa biết p nên chọn 0,5 để p(1−p) lớn nhất. E = 4 điểm phần trăm tương ứng 0,04.|C|Tra z* khi cần → MENU 7 → Ngược PP TL chuẩn → Vùng, σ, μ
9.17|SE(\bar X)=\frac{\sigma}{\sqrt n}|σ là độ lệch chuẩn của một phép đo, n là số phép đo độc lập.|C|Phím √
9.18|z_x=\frac{x-\mu}{SE};P(a\le\bar X\le b)=\Phi(z_b)-\Phi(z_a)|a, b là hai cận. Lấy mỗi cận trừ trung bình μ rồi chia cho SE để được z. Φ là CDF chuẩn tắc. SE = 12/√36 là độ lệch chuẩn của trung bình mẫu.|N|Dưới, Trên, σ, μ
9.19|L=\bar x-t^*_{n-1}\frac{s}{\sqrt n}|L là cận dưới, s là độ lệch chuẩn mẫu. t* lấy ở n−1 = 15 bậc tự do.|C|Phím √
9.20|U=\bar x+t^*_{n-1}\frac{s}{\sqrt n}|U là cận trên. Từ dữ liệu thô cần tính x̄ và s với mẫu số n−1.|S|OPTN → Tính 1 biến → x̄, sx
9.21|z^*=\frac{(U-L)\sqrt n}{2\sigma};\quad C=P(-z^*\le Z\le z^*)|U và L là hai cận. C là mức tin cậy, Z là biến chuẩn tắc.|N|Dưới, Trên, σ, μ
9.22|n_2\ge n_1\left(\frac{W_1}{W_2}\right)^2|W là toàn bộ độ rộng. Chỉ số 1 chỉ mẫu cũ, 2 chỉ mẫu cần có.|C|Phím x²
9.23|L=\bar x-z_{1-\alpha}\frac{\sigma}{\sqrt n}|Cận dưới một phía dùng α = 0,05 ở một đuôi. z là phân vị ở diện tích trái 0,95.|C|Tra z* khi cần → MENU 7 → Ngược PP TL chuẩn → Vùng, σ, μ
9.24|n_{\min}=\left\lceil\frac{(z^*)^2p(1-p)}{E^2}\right\rceil|p là tỉ lệ khảo sát trước 0,2. E là biên sai số 0,03. z* là mốc 1,96.|C|Tra z* khi cần → MENU 7 → Ngược PP TL chuẩn → Vùng, σ, μ
9.25|W=2z^*\sqrt{\frac{\hat p(1-\hat p)}n}|W là độ rộng toàn khoảng, gấp đôi biên sai số. Tỉ lệ mẫu bằng 100/400.|C|Phím √
9.28|\hat p=\frac{x}{n},\quad \widehat{SE}=\sqrt{\frac{\hat p(1-\hat p)}n}|x là số sản phẩm lỗi. Lấy p̂ = 12/200 vì chưa biết tỉ lệ tổng thể.|C|Phím √
9.29|T=\frac{\bar X-\mu}{\frac{s}{\sqrt n}}\sim t_{n-1}|s là độ lệch chuẩn tính từ mẫu. Khi σ chưa biết và tổng thể chuẩn, dùng t với n−1 bậc tự do.|C|Tính bậc tự do
10.1|\bar x^*=\frac1n\sum_{j=1}^n x_{i_j}|i là vị trí được rút. Một vị trí có thể xuất hiện nhiều lần vì rút có hoàn lại.|S|OPTN → Tính 1 biến → x̄
10.2|Z=\frac{\hat p-p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}}|Tỉ lệ mẫu là 84/120. p₀ = 0,6 là tỉ lệ theo giả thuyết H₀, dùng ở mẫu số.|C|Phím √
10.5|SE^*(\hat p^*)=\sqrt{\frac{\hat p(1-\hat p)}n}|Dấu sao chỉ lấy mẫu lại. p̂ là tỉ lệ đạt ban đầu và n là số lần rút trong một mẫu mới.|C|Phím √
10.7|p_{\rm value}=P_0(X\ge x)=1-F_0(x-1)|X là số bit 1 dưới H₀. F₀ là CDF nhị thức với n = 12, p₀ = 0,5.|B|PP TL nhị thức → Biến
10.9|p=\sum_{k=5}^6\frac{\binom7k\binom5{6-k}}{\binom{12}6}|k là số cảm biến đạt trong nhóm A. Tổng cộng 7 đạt, 5 trượt. Mỗi lần gán chọn 6 vào A.|K
10.11|p=\frac{N_{\le T_{\rm obs}}}{\binom63}|T là trung bình A trừ B. Đếm những cách gán có T nhỏ hơn hoặc bằng quan sát.|K
10.13|P(\text{bỏ sót})=(1-\frac{1}{n})^n|n là số người ban đầu và cũng là số lượt rút. Mỗi lần tránh một người cụ thể với xác suất 4/5.|B|Xác suất nhị thức → Biến
10.14|P(K^*=k)=\binom nk\hat p^k(1-\hat p)^{n-k}|K* là số đạt khi lấy lại n lần. p̂ = 3/5 là xác suất rút được một ca đạt.|B|Xác suất nhị thức → Biến
10.15|Q(q)=\frac{\min\{k:F(k)\ge q\}}{n}|F là CDF của số ca đạt khi lấy lại, q = 0,2 là mức phân vị. Chia cho n để chuyển số đếm sang tỉ lệ.|B|PP TL nhị thức → Biến
10.16|\widehat{SE}^*=\sqrt{\frac{\sum_b(\theta_b^*-\bar\theta^*)^2}{B-1}}|B = 4 là số lần mô phỏng. Mỗi θ* là trung bình của một mẫu bootstrap. Gạch ngang chỉ trung bình của bốn số.|S|OPTN → Tính 1 biến → sx
10.17|U=Q(1-\frac{\alpha}{2}),\quad j=\lceil B(1-\frac{\alpha}{2})\rceil|U là cận trên. j là vị trí tính từ 1, B là số thống kê đã sắp, α = 1 trừ mức tin cậy.|C
10.20|p=2\Phi(-\lvert z\rvert)|Φ là CDF chuẩn tắc. Kiểm định hai phía lấy cả hai đuôi đối xứng.|N|Dưới, Trên, σ, μ
10.21|p=P_0(X\le x)|X là số thành công dưới H₀. Đối thuyết nhỏ hơn nên dùng đuôi trái kể cả quan sát.|B|PP TL nhị thức → Biến
10.22|p=\frac{b+1}{B+1}|b đếm lượt cực đoan ít nhất như quan sát. B là tổng số lượt mô phỏng.|C
10.23|N=\binom n{n_A}|n là số người và nA là số vào A. Chọn A xong là biết B.|K
10.24|p=\frac{N_{\lvert T\rvert\ge\lvert T_{\rm obs}\rvert}}{\binom42}|T là chênh lệch hai trung bình. Hai phía phải tính cả cách đảo nhóm làm đổi dấu T.|K
10.27|N=\binom nk m^k(n-m)^{n-k}|n là số vị trí gốc, m là số vị trí có giá trị hiếm, k là số lần cần giá trị hiếm.|K
10.28|SE^*(\bar X^*)=\frac{\sigma_{\rm emp}}{\sqrt n}|σ thực nghiệm tính phương sai với mẫu số n. Đây là phân phối của một lượt rút từ mẫu gốc.|S|OPTN → Tính 1 biến → σx
10.30|p=\frac{N_{T\le T_{\rm obs}}}{\binom42}|T là hiệu A trừ B. Hai người cùng điểm 2 vẫn có hai danh tính riêng.|K
11.1|Z=\frac{\bar x-\mu_0}{\frac{\sigma}{\sqrt n}}|μ₀ là trung bình theo H₀. Đã biết σ tổng thể nên dùng Z. Giữ dấu của x̄ trừ μ₀.|C|Phím √
11.2|\chi^2=\sum_i\frac{(O_i-E_i)^2}{E_i}|O là số lần quan sát từng mặt, E = 600/6 là số kỳ vọng của mỗi mặt cân đối.|C
11.4|\hat p_{\rm pool}=\frac{x_1+x_2}{n_1+n_2}|x là số người thích từng công thức, n là cỡ mẫu tương ứng. H₀ giả định chung một tỉ lệ.|C
11.5|t=\frac{\bar x_1-\bar x_2-\Delta_0}{\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}}|Δ₀ = 0 là hiệu theo H₀. Welch dùng riêng độ lệch chuẩn s và cỡ n của mỗi mẫu độc lập.|C|Phím √
11.6|df_{\rm single}=n-1;\quad df_{\rm pool}=n_1+n_2-2;\quad df_{\rm pair}=m-1|df là bậc tự do. n đếm quan sát, m đếm cặp. Chỉ dùng công thức gộp nếu hai mẫu độc lập có phương sai bằng nhau.|C|Tính bậc tự do
11.7|p_c=\frac{x_1+x_2}{n_1+n_2};Z=\frac{\hat p_1-\hat p_2}{\sqrt{p_c(1-p_c)(\frac{1}{n_1}+\frac{1}{n_2})}}|p chung dùng ở mẫu số theo H₀. Tử là hiệu hai tỉ lệ riêng, ưu đãi trừ không ưu đãi.|C|Phím √
11.8|df=(r-1)(c-1),\quad E_{ij}=\frac{R_i C_j}{n}|r, c là số hàng và cột. R và C viết hoa là tổng biên tương ứng, n là tổng số quan sát.|C
11.9|F=\frac{s_1^2}{s_2^2}|s₁ và s₂ là độ lệch chuẩn mẫu. Giữ máy 1 ở tử theo đề.|C|Phím x²
11.11|E_{ij}=\frac{R_i C_j}{n};\chi^2=\sum_{i,j}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}|R, C là tổng hàng và cột, O là số quan sát, E là số kỳ vọng dưới giả thuyết độc lập.|C
11.12|\alpha'=\frac{\alpha}{m},\quad \mathrm{Power}=1-\beta|m là số kiểm định. α là mức sai lầm loại I toàn cục, β là xác suất sai lầm loại II.|C
11.14|t=\frac{\bar x-\mu_0}{\frac{s}{\sqrt n}}|Chưa biết σ. Dùng s = 6 của mẫu, μ₀ = 50 và n = 25.|C|Phím √
11.15|t=\frac{\bar d-d_0}{\frac{s_d}{\sqrt m}}|d là hiệu trước trừ sau của từng cặp, m là số cặp và d₀ = 0. Dùng độ lệch chuẩn mẫu của d.|S|OPTN → Tính 1 biến → x̄, sx
11.16|s_p^2=\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}|s là độ lệch chuẩn mỗi mẫu. Gộp hai phương sai với trọng số bằng bậc tự do của từng mẫu.|C|Phím x²
11.17|t=\frac{\bar x_1-\bar x_2-\Delta_0}{s_p\sqrt{\frac{1}{n_1}+\frac{1}{n_2}}}|s gộp bằng 3 là độ lệch chuẩn. Δ₀ là hiệu theo H₀, bằng 0.|C|Phím √
11.18|Z=\frac{\bar x_1-\bar x_2-\Delta_0}{\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}}|Đã biết hai độ lệch chuẩn tổng thể σ. Hiệu giả thuyết Δ₀ ở đây bằng 1.|C|Phím √
11.20|v_i=\frac{s_i^2}{n_i};\quad df=\frac{(v_1+v_2)^2}{\frac{v_1^2}{n_1-1}+\frac{v_2^2}{n_2-1}}|v là phương sai của từng trung bình mẫu. Đề đã cho s² nên v₁ = 5/5 và v₂ = 9/9.|C
11.21|\lvert t\rvert>t^*|t là thống kê quan sát, t* là ngưỡng phía dương. Bất đẳng thức đúng thì bác bỏ H₀ hai phía.|C|Trị tuyệt đối → Abs
11.22|p=1-\Phi(z)|Φ là CDF chuẩn tắc. Hiệu A−B với đối thuyết lớn hơn cần đuôi phải.|N|Dưới, Trên, σ, μ
11.23|df_1=n_{\text{tử}}-1|Bậc tự do tử theo nhóm có phương sai được đặt lên tử. Theo quy ước đề, đó là B.|C|Tính bậc tự do
11.24|E_{ij}=\frac{R_iC_j}{n}|R là tổng hàng A, C là tổng cột B. n là tổng toàn bảng.|C
11.25|E_i=np_i,\quad\chi^2=\sum_i\frac{(O_i-E_i)^2}{E_i}|O là số đếm thực tế. E lấy từ tỉ lệ giả thuyết, lần lượt 50, 30 và 20.|C
11.26|df=k-1-m|k là số nhóm sau gộp, m là số tham số ước lượng từ các tần số.|C|Tính bậc tự do
11.28|\mathrm{Power}=1-\Phi\left(\frac{c-\mu_1}{SE}\right)|c là ngưỡng bác bỏ. μ₁ là trung bình thật dưới đối thuyết, SE là độ lệch chuẩn của trung bình mẫu.|N|Dưới, Trên, σ, μ
11.29|P(\text{ít nhất một lỗi})=1-(1-\alpha)^m|α là xác suất sai mỗi lần. m kiểm định độc lập và mọi H₀ đều đúng.|C|Phím lũy thừa
11.31|z=\frac{\bar x-\mu_0}{\frac{s}{\sqrt n}},\quad p\approx\Phi(z)|Dùng s của mẫu lớn thay cho σ. H₁ nhỏ hơn nên cần xác suất đuôi trái.|N|Dưới, Trên, σ, μ
11.32|p=2P(T\ge\lvert t\rvert)|Bảng cho đuôi phải của t với 15 bậc tự do. Đối thuyết hai phía lấy cả hai đuôi.|C
11.33|\chi^2_{\rm obs}>\chi^2_{1-\alpha,df}|Vế trái là thống kê quan sát. Vế phải là ngưỡng đuôi phải trong bảng χ². Vượt ngưỡng thì bác bỏ độc lập.|C|So sánh với ngưỡng χ² của đề
11.34|p_c=\frac{x_1+x_2}{n_1+n_2};E_{i,+}=n_ip_c,\quad E_{i,-}=n_i(1-p_c)|p chung lấy từ cả hai mẫu. Hai E là số thành công và thất bại kỳ vọng ở nhóm i.|C
12.1|ATE=\sum_g w_g\tau_g|τ là tác động từng tầng, w là tỉ trọng của tầng trong toàn bộ quần thể.|C
12.2|ATT=\sum_g P(g\mid Z=1)\tau_g|Z=1 chỉ nhóm điều trị. Nhân tác động mỗi tầng với tỉ trọng trong nhóm này.|C
12.5|B=E[Y(0)\mid Z=1]-E[Y(0)\mid Z=0]|Y(0) là kết quả nếu không điều trị, nằm ở vị trí cuối mỗi bộ. Z là trạng thái nhận điều trị.|C
12.7|B=(\bar y_1-\bar y_0)-\sum_g w_g(\bar y_{1g}-\bar y_{0g})|Hiệu đầu dùng trọng số riêng của từng nhóm. Hiệu sau dùng cơ cấu chung, mỗi tầng có 40 trong 120 người.|C
12.9|P(X=0)=(1-p)^n|X là số người nhận can thiệp, n là số người trong tầng, p là xác suất được gán.|B|Xác suất nhị thức → Biến
12.11|ATC=\frac{ATE-p\,ATT}{1-p}|p là tỉ lệ điều trị. ATC là tác động ở nhóm đối chứng có tỉ trọng 1−p.|C
12.13|ATE=p\,ATT+(1-p)ATC|p là tỉ lệ điều trị, ATT và ATC là tác động ở hai nhóm.|C
12.14|ATE=\frac1n\sum_i[Y_i(1)-Y_i(0)]|Y(1) là kết quả khi điều trị, nằm ở vị trí thứ hai mỗi cặp. n là số người.|C
12.15|ATT=\Delta_{\rm obs}-B|Δ là hiệu trung bình quan sát, B là chệch chọn.|C
13.1|\hat\tau=\frac{\sum_g n_g(\bar y_{1g}-\bar y_{0g})}{\sum_g n_g}|n là quy mô từng khối, 1 chỉ phương pháp mới và 0 chỉ phương pháp cũ.|C
13.2|\Delta=100(\hat p_B-\hat p_A)|Mỗi tỉ lệ bằng số chuyển đổi chia số người. Nhân 100 để đổi sang điểm phần trăm.|C
13.5|N=\prod_g\binom{n_g}{k_g}|Mỗi khối có n người, chọn k người can thiệp. Nhân các số cách vì phân nhóm riêng trong từng khối.|K
13.7|L=\frac{\hat p_B-\hat p_A}{\hat p_A}|L là mức tăng tương đối so với nhóm gốc A. Hai nhóm có cùng số người nên rút gọn mẫu số chung.|C
13.9|DiD=(Y_{1,s}-Y_{1,t})-(Y_{0,s}-Y_{0,t})|1 là can thiệp, 0 là đối chứng. s là sau và t là trước khi áp dụng chính sách.|C
13.11|OR=\frac{\frac{a}{b}}{\frac{c}{d}}=\frac{ad}{bc}|a,b là số phơi nhiễm và không phơi nhiễm ở ca bệnh. c,d là hai số tương ứng ở nhóm chứng.|C
13.13|RR=\frac{\frac{x_1}{n_1}}{\frac{x_0}{n_0}}|x là số ca mới, n là số người ban đầu. Nhóm phơi nhiễm ở tử.|C
13.14|D=100(p_0-p_1)|p₀ là nguy cơ nhóm chứng, p₁ là nguy cơ nhóm can thiệp.|C
14.1|RSE=\sqrt{\frac{RSS}{n-p-1}}|RSS là tổng bình phương phần dư, p là số biến giải thích không tính hệ số chặn. Hồi quy đơn có p=1.|C|Phím √
14.2|VIF_j=\frac1{1-R_j^2}|R² ở đây lấy từ hồi quy biến j theo các biến giải thích khác. Giá trị 0,84 đã là R².|C
14.3|\hat y_{D=1}=(a+c)+(b+d)x|a và b là chặn và góc nền, c là hệ số của D, d là hệ số tương tác xD.|C
14.4|R^2=1-\frac{RSS}{TSS}|RSS là phần biến thiên còn lại, TSS là tổng biến thiên quanh trung bình.|C
14.5|t=r\sqrt{\frac{n-2}{1-r^2}}|r là tương quan mẫu. n−2 là số bậc tự do khi kiểm định tương quan bằng 0.|C|Phím √
14.7|t=\frac{b_1-\beta_{1,0}}{SE(b_1)}|b₁ là hệ số góc ước lượng, β giả thuyết bằng 0 và SE là sai số chuẩn của hệ số đó.|C
14.9|R^2_{\rm adj}=1-\frac{\frac{RSS}{n-p-1}}{\frac{TSS}{n-1}}|p là số biến giải thích không tính chặn. RSS và TSS được chia cho các bậc tự do khác nhau.|C
14.10|\Delta_j=R^2_{{\rm adj},-j}-R^2_{{\rm adj},{\rm full}}|Δ là mức thay đổi R² hiệu chỉnh khi bỏ biến j. Chỉ bỏ nếu mức tăng lớn nhất dương.|C
14.11|\hat y_1-\hat y_0=c+dx|c là hệ số chỉ báo D, d là hệ số tương tác xD. Hai nhóm được so tại cùng x.|C
14.13|L=b_1-t^*SE(b_1)|L là cận dưới cho hệ số góc, t* là mốc tới hạn đã cho.|C
14.14|b_{\rm new}=b-\eta L'(b)|η là tốc độ học. Đạo hàm được tính tại hệ số hiện tại b=1.|I|SHIFT + ∫ → d/dx
14.15|RSS=RSE^2(n-p-1)|RSE là sai số chuẩn phần dư. p đếm biến giải thích, không tính hệ số chặn.|C|Phím x²
14.16|RSS_D=RSS_C\frac{n-p_D-1}{n-p_C-1}|C và D khớp cùng mẫu. Muốn R² hiệu chỉnh bằng nhau thì RSS trên mỗi bậc tự do phải bằng nhau.|C
14.17|\frac{SE}{SE_0}=\sqrt{VIF}|SE₀ là sai số chuẩn khi trực giao. VIF là hệ số nhân phương sai, không phải hệ số nhân độ lệch chuẩn.|C|Phím √
15.1|\overline{RMSE}=\frac1k\sum_i RMSE_i|k là số phần kiểm định chéo. Mỗi RMSE trong đề đã được lấy căn.|S|OPTN → Tính 1 biến → x̄
15.2|F_1=\frac{2TP}{2TP+FP+FN}|TP là dương đúng, FP là báo nhầm dương, FN là bỏ sót dương. TN không tham gia F₁.|C
15.3|p=\frac1{1+e^{-\eta}}|η là log-odds của mô hình tại x đang xét. p là xác suất lớp dương.|C|SHIFT + ln → eˣ
15.5|RMSE=\sqrt{\frac1n\sum_i(y_i-\hat y_i)^2}|y là giá trị thật, ŷ là dự đoán. n là số cặp trên tập kiểm tra.|C|Phím √
15.7|\eta=b_0+\sum_j b_j x_j,\quad p=\frac1{1+e^{-\eta}}|η là log-odds. Nhân tuổi và chỉ số với đúng hệ số tương ứng rồi cộng hệ số chặn.|C|SHIFT + ln → eˣ
15.8|OR=e^{b_1\Delta x}|OR là hệ số nhân odds, b₁ là hệ số nhiệt độ và Δx là mức tăng nhiệt độ.|C|SHIFT + ln → eˣ
15.9|OR=e^{b_1\Delta x}|b₁ là hệ số cho một giờ. Δx = 2 vì số giờ tăng hai đơn vị.|C|SHIFT + ln → eˣ
15.10|Recall=\frac{TP}{TP+FN}|TP là số dương thật được phát hiện. FN là dương thật bị bỏ sót. Chỉ xét các hàng có nhãn thật 1.|C
15.11|C=c_{FP}FP+c_{FN}FN|FP là số báo nhầm, FN là số bỏ sót. Mỗi lần bỏ sót có chi phí gấp 10 báo nhầm.|C
15.13|n_{\rm train}=n\frac{k-1}{k}|n là tổng quan sát, k là số phần chia đều. Giữ lại một phần mỗi lượt để kiểm định.|C
15.14|MAE=\frac1n\sum_i\lvert y_i-\hat y_i\rvert|y là giá trị thật, ŷ là dự đoán. Mỗi độ lệch lấy trị tuyệt đối trước khi cộng.|C|Trị tuyệt đối → Abs
15.15|\mathrm{logit}(p)=\ln\frac p{1-p}|p là xác suất dự đoán. Tỉ số p trên 1−p gọi là odds.|C|Phím ln
15.16|o' = OR\frac p{1-p},\quad p'=\frac{o'}{1+o'}|o′ là odds sau can thiệp, OR là hệ số nhân odds và p là xác suất ban đầu.|C
15.17|Precision=\frac{TP}{TP+FP}|TP là dương đúng, FP là dương giả. Mẫu số chỉ gồm các dự đoán dương.|C
15.18|Specificity=\frac{TN}{TN+FP}|TN là âm đúng, FP là âm thật bị báo dương. Mẫu số gồm mọi âm thật.|C
15.19|Accuracy=\frac{TP+TN}{n}|TP và TN là số dương đúng và âm đúng. Luôn đoán không lỗi nên chỉ có sản phẩm tốt được đoán đúng.|C
15.20|F_1=\frac{2PR}{P+R}|P là Precision và R là Recall. F₁ là trung bình điều hòa của hai chỉ số.|C
`;
  const guides = new Map();
  for (const row of rows.trim().split('\n')) {
    const [id, formula, legend, mode, cue] = row.split('|');
    guides.set(id, { formula, legend, machine: [menus[mode], cue].filter(Boolean).join(' · ') });
  }
  return guides;
})();
