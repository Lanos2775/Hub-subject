// Ghi chú ký hiệu chi tiết cho 235 câu Quiz M (47 dạng × 5 ý a–e).
// Mỗi mục G: khóa → [TeX, tên gọi, giải thích chi tiết, [tuần, mục h2/đoạn h3, nhãn bài học], formulas[], practiceId].
// Khi một ký hiệu xuất hiện ở tuần sau, nút "Luyện câu X.Y · Tuần X →" đưa thẳng về câu gốc để luyện lại,
// và nút "← Quay lại câu ..." giữ nguyên trạng thái đang làm.
window.XSTK_SYMBOLS = (() => {
  const G = {
    n: [String.raw`n,\ n_i`, 'Cỡ mẫu và số quan sát nhóm',
      'n là tổng số quan sát độc lập (số hàng, số người, số lần thử…). nᵢ là cỡ của nhóm thứ i. Phép đo lặp trên cùng một đối tượng (ví dụ đo một pin nhiều lần) không làm tăng số đối tượng thật.',
      [1, '4.2 phép đo lặp', 'Tuần 1 · 4.2 Phép đo lặp và cỡ mẫu n'],
      [String.raw`N = \sum_{i=1}^{k} n_i`], '1.2'],
    dtype: [String.raw`\text{dtype},\ \text{NA}`, 'Kiểu dữ liệu và giá trị thiếu',
      'Kiểu lưu trữ (int64, float64, object) không tự quyết định bản chất thống kê của biến. Mã sinh viên lưu dạng số nguyên vẫn là biến định danh; số 0 là giá trị đã đo được, còn ô trống (NaN/NA) là chưa có thông tin.',
      [1, '4.2 phép đo lặp', 'Tuần 1 · Kiểu biến và dữ liệu thiếu'],
      [], '1.6'],
    sum: [String.raw`\sum_{i=1}^{n} x_i`, 'Dấu tổng Σ (sigma hoa)',
      'Đọc là "tổng từ i = 1 đến n". Σᵢ xᵢ nghĩa là cộng tất cả các giá trị x₁ + x₂ + … + xₙ. Đây là chữ sigma viết hoa, không nhầm với độ lệch chuẩn σ (sigma thường).',
      [2, '2.3 trung bình', 'Tuần 2 · 2.3 Trung bình, trung vị'],
      [String.raw`\sum_{i=1}^{n} x_i = x_1 + x_2 + \cdots + x_n`], '2.6'],
    weight: [String.raw`\sum_{i=1}^{k} w_i p_i`, 'Trung bình có trọng số',
      'wᵢ là tỉ trọng đóng góp của nhóm thứ i (tổng các wᵢ bằng 1). Khi gộp dữ liệu theo từng cá thể, trọng số của nhóm là nᵢ/N; khi chia đều theo nhóm, trọng số là 1/k. Đổi cơ cấu trọng số sẽ làm đổi kết quả gộp.',
      [3, '5.1 giải phẫu cơ chế trọng số', 'Tuần 3 · 5.1 Cơ chế trọng số (Simpson)'],
      [String.raw`\bar{x}_{\text{gộp}} = \frac{\sum_{i=1}^{k} n_i \bar{x}_i}{\sum_{i=1}^{k} n_i};\quad \bar{x}_{\text{đều}} = \frac{1}{k}\sum_{i=1}^{k} \bar{x}_i`], '1.3'],
    xbar: [String.raw`\bar{x}`, 'Trung bình mẫu (x gạch ngang)',
      'Cộng tất cả các giá trị quan sát rồi chia cho số quan sát n. Dấu gạch ngang trên đầu chữ luôn đọc là "trung bình của". x̄ là con số tính từ mẫu, khác với μ của tổng thể. Nhạy cảm với ngoại lai.',
      [2, '2.3 trung bình', 'Tuần 2 · 2.3 Trung bình (x̄)'],
      [String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i = \frac{x_1 + x_2 + \cdots + x_n}{n}`], '2.6'],
    ybar: [String.raw`\bar{y}`, 'Trung bình mẫu của biến phụ thuộc y',
      'ȳ là trung bình của cột y (biến cần giải thích/dự đoán). Trong hồi quy tuyến tính có hệ số chặn, đường OLS luôn đi qua điểm trọng tâm (x̄, ȳ).',
      [4, '2.1 công thức nghiệm ols', 'Tuần 4 · 2.1 Công thức nghiệm OLS'],
      [String.raw`\bar{y} = \frac{1}{n}\sum_{i=1}^{n} y_i;\quad b_0 = \bar{y} - b_1\bar{x}`], '4.1'],
    med: [String.raw`\mathrm{Med}`, 'Trung vị (median)',
      'Giá trị đứng chính giữa khi sắp dãy dữ liệu tăng dần. Nếu n chẵn, lấy trung bình hai số đứng giữa. Khoảng 50% dữ liệu ≤ Med. Rất bền vững trước giá trị ngoại lai.',
      [2, '2.3 trung bình', 'Tuần 2 · 2.3 Trung bình, Trung vị (Med)'],
      [String.raw`\mathrm{Med} = \begin{cases} x_{((n+1)/2)} & (n\text{ lẻ}) \\ \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & (n\text{ chẵn}) \end{cases}`], '2.12'],
    quart: [String.raw`Q_1,\ Q_3,\ IQR`, 'Tứ phân vị và khoảng tứ phân vị',
      'Q₁ là mốc 25% (trung vị nửa dưới), Q₃ là mốc 75% (trung vị nửa trên). IQR = Q₃ − Q₁ là độ rộng chứa 50% dữ liệu ở giữa. Điểm nằm ngoài hai rào Tukey được xem là dấu hiệu ngoại lai cần kiểm tra.',
      [2, '3.2 tứ phân vị', 'Tuần 2 · 3.2 Tứ phân vị, IQR'],
      [String.raw`IQR = Q_3 - Q_1;\quad \text{Rào dưới} = Q_1 - 1{,}5\cdot IQR;\quad \text{Rào trên} = Q_3 + 1{,}5\cdot IQR`], '2.13'],
    s: [String.raw`s^2,\ s`, 'Phương sai mẫu và độ lệch chuẩn mẫu',
      's² đo mức độ dữ liệu phân tán quanh x̄ bằng bình phương độ lệch trung bình (có hiệu chỉnh chia cho n − 1 thay vì n). s = √s² có cùng đơn vị với dữ liệu. s tính từ mẫu, còn σ là của tổng thể. Trên Casio đọc sx, không đọc σx.',
      [2, '3.1 phương sai mẫu', 'Tuần 2 · 3.1 Phương sai mẫu s² và độ lệch chuẩn s'],
      [String.raw`s^2 = \frac{1}{n-1}\sum_{i=1}^{n}(x_i-\bar{x})^2;\quad s = \sqrt{s^2}`], '2.7'],
    scale: [String.raw`\text{ylim},\ y - b`, 'Đổi mốc trục và tỉ số chiều cao',
      'Cắt đáy trục tung ở mốc b không làm thay đổi số liệu thật y, nhưng làm phần cột hiển thị chỉ còn cao y − b. Khi so sánh hai giá trị, phải giữ nguyên tỉ số gốc y₁/y₂ thay vì đọc tỉ số chiều cao bị cắt (y₁ − b)/(y₂ − b).',
      [3, '3.1 thang logarit', 'Tuần 3 · Biểu đồ và trục tung'],
      [String.raw`\text{Tỉ số hiển thị} = \frac{y_1 - b}{y_2 - b} \ne \frac{y_1}{y_2}`], '3.2'],
    Sxx: [String.raw`S_{xx},\ S_{yy},\ S_{xy}`, 'Các tổng độ lệch (tính r, b₀, b₁)',
      'Sₓₓ là tổng bình phương độ lệch của x quanh x̄ (đo độ trải rộng của x). Sᵧᵧ là tổng bình phương độ lệch của y quanh ȳ (cũng chính là TSS). Sₓᵧ là tổng tích độ lệch theo cặp của x và y: dương khi x, y thường lệch cùng chiều; âm khi lệch ngược chiều. Từ 3 đại lượng này tính ra cả độ dốc b₁, hệ số chặn b₀ và tương quan r.',
      [4, '2.1 công thức nghiệm ols', 'Tuần 4 · 2.1 Công thức nghiệm OLS'],
      [
        String.raw`S_{xx}=\sum_{i=1}^{n}(x_i-\bar{x})^2;\quad S_{yy}=\sum_{i=1}^{n}(y_i-\bar{y})^2;\quad S_{xy}=\sum_{i=1}^{n}(x_i-\bar{x})(y_i-\bar{y})`,
        String.raw`b_1=\frac{S_{xy}}{S_{xx}};\quad b_0=\bar{y}-b_1\bar{x};\quad r=\frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}`
      ], '4.1'],
    slope: [String.raw`\hat{y}=b_0+b_1x`, 'Hệ số chặn b₀ và hệ số góc b₁',
      'b₀ (intercept) là giá trị dự đoán ŷ khi x = 0. b₁ (slope) là mức thay đổi trung bình của ŷ khi x tăng đúng 1 đơn vị. Đơn vị của b₁ là (đơn vị y)/(đơn vị x). Chú ý trong Python np.polyfit(x, y, 1) trả [b₁, b₀] (bậc cao trước).',
      [4, '2.1 công thức nghiệm ols', 'Tuần 4 · 2.1 Diễn giải hệ số OLS'],
      [String.raw`\hat{y} = b_0 + b_1 x;\quad b_1 = \frac{S_{xy}}{S_{xx}};\quad b_0 = \bar{y} - b_1\bar{x}`], '4.2'],
    yhat: [String.raw`\hat{y}`, 'Giá trị dự đoán (y mũ)',
      'Dấu mũ ^ luôn có nghĩa là "ước lượng / dự đoán". ŷᵢ là giá trị mà đường hồi quy dự đoán tại xᵢ, khác với yᵢ quan sát thật trong dữ liệu.',
      [4, '2.1 công thức nghiệm ols', 'Tuần 4 · 2.1 Công thức nghiệm OLS'],
      [String.raw`\hat{y}_i = b_0 + b_1 x_i`], '4.3'],
    resid: [String.raw`e_i=y_i-\hat{y}_i`, 'Phần dư (residual)',
      'Phần dư = giá trị quan sát thật trừ giá trị dự đoán. eᵢ > 0 nghĩa là điểm thật nằm trên đường hồi quy; eᵢ < 0 nằm dưới. Trong OLS có hệ số chặn luôn có Σeᵢ = 0 và Σxᵢeᵢ = 0.',
      [4, '3.1 bình phương tối thiểu', 'Tuần 4 · 3.1 Phần dư và điều kiện chuẩn OLS'],
      [String.raw`e_i = y_i - \hat{y}_i;\quad \sum_{i=1}^{n} e_i = 0;\quad \sum_{i=1}^{n} x_i e_i = 0`], '4.3'],
    ind: [String.raw`I(\cdot),\ D`, 'Biến chỉ báo / biến giả (0/1)',
      'Biến nhận 1 nếu điều kiện đúng và 0 nếu sai. Trung bình của cột 0/1 chính là tỉ lệ quan sát thỏa điều kiện. Trong hồi quy, I tạo đường riêng cho từng nhóm: cI đổi hệ số chặn, còn d·I·x (số hạng tương tác) đổi hệ số góc.',
      [4, '4.1 đưa biến phân loại', 'Tuần 4 · 4.1 Biến chỉ báo và mức tham chiếu'],
      [String.raw`\hat{y} = a + bx + cI + d(I\cdot x)`], '4.8'],
    r: [String.raw`r`, 'Hệ số tương quan tuyến tính Pearson',
      'r nằm trong [−1; 1], chỉ đo mức độ bám theo một đường thẳng. r > 0 đồng biến, r < 0 nghịch biến. Không đổi khi đổi đơn vị tuyến tính (dương) và không chứng minh nhân quả. Đặc biệt: r = 0 chỉ nghĩa là không có liên hệ tuyến tính, vẫn có thể có liên hệ cong (phi tuyến) rất chặt.',
      [4, 'ba cách viết tương đương', 'Tuần 4 · 1.1 Ba cách viết của r'],
      [String.raw`r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}} = \frac{1}{n-1}\sum_{i=1}^{n}\left(\frac{x_i-\bar{x}}{s_x}\right)\left(\frac{y_i-\bar{y}}{s_y}\right)`], '4.11'],
    P: [String.raw`P(A)`, 'Xác suất của biến cố',
      'P(A) luôn nằm trong [0; 1]. Khi mọi kết quả trong không gian mẫu Ω đồng khả năng, P(A) bằng số kết quả thuận lợi chia cho tổng số kết quả. Biến cố đối Ā (A không xảy ra) thỏa P(Ā) = 1 − P(A).',
      [5, 'khung tiên đề kolmogorov', 'Tuần 5 · Ba tiên đề xác suất'],
      [String.raw`P(A) = \frac{n(A)}{n(\Omega)};\quad P(\bar{A}) = 1 - P(A)`], '5.1'],
    setops: [String.raw`A\cap B,\ A\cup B`, 'Giao, hợp và bao hàm–loại trừ',
      'A ∩ B ("và"): cả hai cùng xảy ra. A ∪ B ("hoặc"): ít nhất một trong hai xảy ra. Khi đếm số phần tử hoặc tính xác suất của hợp, phải trừ phần giao bị đếm hai lần.',
      [5, 'quy tắc cộng tổng quát', 'Tuần 5 · Quy tắc cộng (bao hàm – loại trừ)'],
      [String.raw`n(A\cup B) = n(A) + n(B) - n(A\cap B);\quad P(A\cup B) = P(A) + P(B) - P(A\cap B)`], '5.1'],
    cond: [String.raw`P(A\mid B)`, 'Xác suất có điều kiện',
      'Đọc là "xác suất xảy ra A khi đã biết B xảy ra". Dấu gạch đứng | chỉ tập tham chiếu mới (mẫu số). P(A | B) thường khác hẳn P(B | A): đổi chiều điều kiện giữ nguyên tử số (phần giao) nhưng đổi mẫu số.',
      [5, 'bẫy đảo chiều điều kiện', 'Tuần 5 · Xác suất có điều kiện'],
      [String.raw`P(A\mid B) = \frac{P(A\cap B)}{P(B)} = \frac{n(A\cap B)}{n(B)}`], '2.1'],
    indep: [String.raw`P(A\cap B)=P(A)P(B)`, 'Độc lập và xung khắc',
      'A và B độc lập khi biết A không làm đổi xác suất của B, tức P(B | A) = P(B). Còn xung khắc nghĩa là không thể cùng xảy ra (A ∩ B = ∅). Hai khái niệm hoàn toàn khác nhau: nếu P(A), P(B) > 0 thì xung khắc sẽ không thể độc lập.',
      [5, 'độc lập vs. xung khắc', 'Tuần 5 · Độc lập và xung khắc'],
      [String.raw`\text{Độc lập: } P(A\cap B)=P(A)P(B);\quad \text{Xung khắc: } P(A\cap B)=0`], '5.4'],
    total: [String.raw`P(B)=\sum_i P(A_i)P(B\mid A_i)`, 'Xác suất toàn phần',
      'Chia không gian mẫu thành các trường hợp rời nhau Aᵢ (không trùng, phủ hết Ω). Xác suất của B bằng tổng có trọng số của P(B | Aᵢ) nhân với xác suất từng trường hợp P(Aᵢ).',
      [5, 'công thức toàn phần', 'Tuần 5 · Công thức toàn phần'],
      [String.raw`P(B) = P(A)P(B\mid A) + P(\bar{A})P(B\mid \bar{A})`], '5.12'],
    bayes: [String.raw`P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}`, 'Định lý Bayes',
      'Dùng để đảo chiều điều kiện: cập nhật xác suất của nguyên nhân A sau khi quan sát bằng chứng B. P(A) là tiên nghiệm (trước bằng chứng), P(A | B) là hậu nghiệm (sau bằng chứng), mẫu số tính bằng xác suất toàn phần.',
      [5, 'công thức toàn phần', 'Tuần 5 · Định lý Bayes'],
      [String.raw`P(A\mid B) = \frac{P(B\mid A)P(A)}{P(B\mid A)P(A) + P(B\mid \bar{A})P(\bar{A})}`], '5.13'],
    pmf: [String.raw`P(X=k),\ F_X(t)`, 'Biến ngẫu nhiên, PMF và CDF',
      'X (chữ hoa) là biến ngẫu nhiên. PMF p(k) = P(X = k) là xác suất nhận đúng giá trị k (tổng mọi k bằng 1). CDF F(t) = P(X ≤ t) cộng dồn xác suất đến t, không giảm từ 0 lên 1.',
      [6, 'hàm khối xác suất', 'Tuần 6 · PMF và CDF'],
      [String.raw`F_X(t) = P(X \le t);\quad P(X = k) = F_X(k) - F_X(k-1)`], '6.1'],
    binom: [String.raw`\binom{n}{k},\ \mathrm{Bin}(n,p)`, 'Tổ hợp và phân phối nhị thức',
      'C(n, k) đếm số cách chọn k phần tử từ n phần tử không phân biệt thứ tự. Bin(n, p) đếm số lần thành công trong n phép thử độc lập cùng xác suất p (có hoàn lại).',
      [6, 'phân phối nhị thức', 'Tuần 6 · Phân phối nhị thức Bin(n, p)'],
      [String.raw`\binom{n}{k}=\frac{n!}{k!(n-k)!};\quad P(X=k)=\binom{n}{k}p^k(1-p)^{n-k};\quad E=np,\ \mathrm{Var}=np(1-p)`], '6.8'],
    Hyper: [String.raw`\mathrm{Hyper}(N,K,n)`, 'Phân phối siêu bội',
      'Rút n phần tử KHÔNG hoàn lại từ tổng thể N phần tử, trong đó có K phần tử "thành công". Vì không hoàn lại, xác suất thành công đổi sau mỗi lượt rút nên không dùng nhị thức.',
      [6, 'phân phối siêu bội', 'Tuần 6 · Phân phối siêu bội'],
      [String.raw`P(X=k)=\frac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}`], '6.6'],
    Pois: [String.raw`\mathrm{Poisson}(\lambda)`, 'Phân phối Poisson',
      'Đếm số sự kiện hiếm xảy ra độc lập trong một khoảng thời gian/không gian với cường độ trung bình λ. Đặc trưng nổi bật: E(X) = Var(X) = λ. Chú ý trong SciPy: sf(k) = P(X > k) = 1 − cdf(k).',
      [6, 4, 'Tuần 6 · Mục 4 · Phân phối Poisson(λ)'],
      [String.raw`P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!};\quad P(X\ge 1)=1-e^{-\lambda}`], '6.11'],
    EX: [String.raw`E(X),\ \mathrm{Var}(X)`, 'Kỳ vọng và phương sai biến ngẫu nhiên',
      'E(X) là giá trị trung bình dài hạn của X. Var(X) đo mức phân tán quanh E(X) (đơn vị bình phương), SD(X) = √Var(X). Với biến tuyến tính Y = aX + b: E(Y) = aE(X) + b, Var(Y) = a²Var(X).',
      [7, 'công thức tổng quát cho kỳ vọng', 'Tuần 7 · Công thức kỳ vọng và phương sai'],
      [String.raw`E(X)=\sum k\,P(X=k)\text{ hoặc }\int x f(x)\,dx;\quad \mathrm{Var}(X)=E(X^2)-[E(X)]^2`], '7.3'],
    pdf: [String.raw`f(x),\ \int_a^b f(x)\,dx`, 'Hàm mật độ xác suất (PDF)',
      'Với biến liên tục, f(x) có thể lớn hơn 1 (không phải xác suất). Xác suất là diện tích dưới đường cong f(x). Tổng diện tích luôn bằng 1 và xác suất tại một điểm đơn lẻ luôn bằng 0: P(X = a) = 0.',
      [7, 3, 'Tuần 7 · Mục 3 · Hàm mật độ PDF'],
      [String.raw`f(x)\ge 0,\quad \int_{-\infty}^{\infty} f(x)\,dx=1;\quad P(a\le X\le b)=\int_a^b f(x)\,dx`], '7.1'],
    Unif: [String.raw`U(a,b)`, 'Phân phối đều liên tục',
      'Mọi vị trí trong [a; b] có mật độ không đổi f(x) = 1/(b − a), bên ngoài bằng 0. Xác suất rơi vào một khoảng con bằng tỉ lệ độ dài khoảng con đó trên (b − a).',
      [7, 'ba phân phối liên tục', 'Tuần 7 · Ba phân phối liên tục trọng tâm'],
      [String.raw`f(x)=\frac{1}{b-a}\text{ trên }[a,b];\quad P(c\le X\le d)=\frac{d-c}{b-a}`], '7.6'],
    normal: [String.raw`N(\mu,\sigma^2),\ Z,\ \Phi(z)`, 'Phân phối chuẩn và chuẩn hóa z',
      'Đường chuông đối xứng quanh μ, độ lệch chuẩn σ (tham số thứ hai của N(μ, σ²) là phương sai σ²). Chuẩn hóa z cho biết giá trị cách μ bao nhiêu độ lệch chuẩn. Φ(z) = P(Z ≤ z) là diện tích bên trái z.',
      [7, 'ba phân phối liên tục', 'Tuần 7 · Phân phối chuẩn'],
      [String.raw`Z=\frac{X-\mu}{\sigma};\quad \Phi(z)=P(Z\le z);\quad \Phi(-z)=1-\Phi(z);\quad P(Z>z)=1-\Phi(z)`], '7.7'],
    cheb: [String.raw`P(\lvert \bar{X}-\mu\rvert\ge\varepsilon)\le\frac{\mathrm{Var}(\bar{X})}{\varepsilon^2}`, 'Bất đẳng thức Chebyshev và Luật số lớn',
      'Chebyshev cho cận trên xác suất lệch xa kỳ vọng ≥ ε mà không cần biết dạng phân phối. Luật số lớn (LLN) nói rằng khi cỡ mẫu n → ∞, trung bình mẫu X̄ₙ hội tụ dần về μ.',
      [7, 'chebyshev', 'Tuần 7 · Mục 2 · Chebyshev và Luật số lớn'],
      [String.raw`P(\lvert X-\mu\rvert\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2};\quad \mathrm{Var}(\bar{X})=\frac{\sigma^2}{n}`], '7.11'],
    CLT: [String.raw`SE=\frac{\sigma}{\sqrt{n}},\ \bar{X}\approx N\!\left(\mu,\frac{\sigma^2}{n}\right)`, 'Sai số chuẩn (SE) và Định lý giới hạn trung tâm (CLT)',
      'SE là độ lệch chuẩn của thống kê mẫu (ví dụ X̄). Khi cộng n biến độc lập, độ lệch chuẩn tăng theo √n; khi lấy trung bình, độ lệch chuẩn giảm theo √n. Với n đủ lớn, X̄ xấp xỉ chuẩn dù phân phối gốc lệch.',
      [7, 'phát biểu clt', 'Tuần 7 · Phát biểu CLT và luật căn n'],
      [String.raw`\sigma_S=\sqrt{n}\,\sigma;\quad SE(\bar{X})=\frac{\sigma}{\sqrt{n}};\quad Z=\frac{\bar{X}-\mu}{\sigma/\sqrt{n}}\approx N(0,1)`], '7.12'],
    sigma: [String.raw`\sigma,\ \sigma^2`, 'Độ lệch chuẩn và phương sai tổng thể',
      'σ là độ lệch chuẩn thật của cả tổng thể (thường chưa biết, khác với s tính từ mẫu). Phương sai là σ². Chú ý đừng nhầm σ ở đây với hàm sigmoid σ(z) ở Tuần 15 hoặc dấu tổng Σ.',
      [9, 3, 'Tuần 9 · Mục 3 · Ba trường hợp z / t'],
      [String.raw`\mathrm{Var}(X)=\sigma^2;\quad SD(X)=\sigma`], '7.12'],
    df: [String.raw`df`, 'Bậc tự do (degrees of freedom)',
      'Số lượng giá trị độc lập còn lại sau khi đã dùng dữ liệu để ước lượng tham số. Với 1 trung bình mẫu: df = n − 1. Với hồi quy đơn (có hệ số chặn + hệ số góc) hoặc kiểm định tương quan r: df = n − 2.',
      [9, 'bậc tự do', 'Tuần 9 · Phân phối t và bậc tự do df'],
      [String.raw`\text{1 mẫu: } df=n-1;\quad \text{Hồi quy đơn / tương quan: } df=n-2`], '9.4'],
    CI: [String.raw`\hat{\theta}\pm ME,\ \text{mức }1-\alpha`, 'Khoảng tin cậy và biên sai số (ME)',
      'Khoảng tin cậy có tâm là ước lượng điểm θ̂ (như x̄ hoặc p̂) và bán kính là biên sai số ME = (hệ số tới hạn) × SE. Mức tin cậy 1 − α (thường 95%) là tỉ lệ khoảng bao phủ tham số thật khi lặp lại cách lấy mẫu nhiều lần.',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Khoảng tin cậy (CI)'],
      [String.raw`\bar{x}\pm t^*_{df}\frac{s}{\sqrt{n}};\quad \hat{p}\pm z^*\sqrt{\frac{\hat{p}(1-\hat{p})}{n}};\quad ME=\frac{U-L}{2}`], '9.1'],
    phat: [String.raw`\hat{p},\ p_0`, 'Tỉ lệ mẫu (p mũ) và tỉ lệ giả thuyết',
      'p̂ = x/n là tỉ lệ quan sát được trong mẫu (chữ thường có mũ). p₀ là tỉ lệ giả định dưới H₀. Sai số chuẩn trong khoảng tin cậy dùng p̂, còn trong kiểm định giả thuyết một tỉ lệ dùng p₀.',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Khoảng tin cậy cho tỉ lệ'],
      [String.raw`\hat{p}=\frac{x}{n};\quad SE_{\text{CI}}=\sqrt{\frac{\hat{p}(1-\hat{p})}{n}};\quad SE_{H_0}=\sqrt{\frac{p_0(1-p_0)}{n}}`], '9.6'],
    nmin: [String.raw`n_{\min}`, 'Cỡ mẫu tối thiểu cho biên sai số ME',
      'Số quan sát nguyên nhỏ nhất để biên sai số không vượt quá mức cho phép ME. Khi chưa biết tỉ lệ p, chọn p = 0,5 (làm p(1 − p) đạt cực đại 0,25) để an toàn. Luôn làm tròn LÊN.',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Tính cỡ mẫu tối thiểu'],
      [String.raw`n\ge \left(\frac{z^*}{ME}\right)^2 p(1-p)\quad (\text{trường hợp xấu nhất: }p=0{,}5)`], '9.8'],
    boot: [String.raw`x^*,\ \bar{x}^*,\ SE^*,\ B`, 'Bootstrap (dấu sao *)',
      'Dấu * đánh dấu đại lượng tính trên mẫu bootstrap: rút lại ĐÚNG n giá trị CÓ HOÀN LẠI từ chính mẫu gốc (nên có thể trùng hoặc vắng một số phần tử). Lặp lại B lần để ước lượng sai số chuẩn SE* và khoảng tin cậy. Bootstrap không sửa được mẫu gốc bị chệch.',
      [10, 'sai số chuẩn bootstrap', 'Tuần 10 · Bootstrap và SE bootstrap'],
      [String.raw`SE^* = SD(\hat{\theta}^*_1,\dots,\hat{\theta}^*_B);\quad \text{Số mẫu có thể} = n^n\text{ (có thứ tự)}`], '10.1'],
    pval: [String.raw`p\text{-value},\ \alpha,\ H_0`, 'Giá trị p (p-value) và mức ý nghĩa α',
      'p-value là xác suất thu được kết quả cực đoan bằng hoặc hơn dữ liệu quan sát, VỚI GIẢ ĐỊNH H₀ đúng. Nếu p-value ≤ α thì bác bỏ H₀. p-value KHÔNG phải là xác suất H₀ đúng và KHÔNG đo độ lớn hiệu ứng.',
      [10, 'sáu bước kiểm định', 'Tuần 10 · Bốn điều giá trị p không nói'],
      [String.raw`p\text{-value}=P(\text{cực đoan như mẫu trở lên}\mid H_0\text{ đúng});\quad \text{Bác bỏ }H_0\iff p\le\alpha`], '10.11'],
    tstat: [String.raw`t=\frac{\bar{x}-\mu_0}{s/\sqrt{n}}`, 'Thống kê kiểm định t',
      'Đo khoảng cách từ trung bình mẫu x̄ đến giá trị giả thuyết μ₀ theo đơn vị sai số chuẩn s/√n. Dùng khi chưa biết σ của tổng thể. So với phân phối t có df = n − 1 (hoặc n − 2 trong tương quan/hồi quy đơn).',
      [11, 'bốn kịch bản', 'Tuần 11 · Kiểm định một trung bình'],
      [String.raw`t=\frac{\bar{x}-\mu_0}{s/\sqrt{n}};\quad df=n-1`], '11.1'],
    Zstat: [String.raw`Z=\frac{\hat{p}-p_0}{SE_0}`, 'Thống kê kiểm định Z',
      'Đếm xem ước lượng cách giá trị giả thuyết H₀ bao nhiêu sai số chuẩn. Dưới H₀ với n đủ lớn, Z xấp xỉ N(0, 1). Với kiểm định một tỉ lệ, mẫu số dùng p₀ của H₀ (không dùng p̂).',
      [11, 1, 'Tuần 11 · Mục 1 · Chọn kiểm định Z/t'],
      [String.raw`Z=\frac{\hat{p}-p_0}{\sqrt{p_0(1-p_0)/n}}`], '11.6'],
    beta: [String.raw`\alpha,\ \beta,\ 1-\beta`, 'Sai lầm loại I, loại II và lực kiểm định',
      'α = P(bác bỏ H₀ | H₀ đúng) là sai lầm loại I (báo động giả). β = P(không bác bỏ H₀ | H₀ sai) là sai lầm loại II (bỏ sót). Lực kiểm định = 1 − β là khả năng bắt đúng hiệu ứng thật. Giảm α khi giữ nguyên n sẽ làm β tăng (lực giảm).',
      [11, 4, 'Tuần 11 · Mục 4 · Sai lầm loại II và lực'],
      [String.raw`\text{Power} = 1 - \beta = P(\text{bác bỏ }H_0\mid H_0\text{ sai})`], '11.11'],
    po: [String.raw`Y_i(1),\ Y_i(0),\ \tau_i`, 'Kết quả tiềm năng và tác động cá thể',
      'Yᵢ(1) là kết quả nếu cá thể i được điều trị, Yᵢ(0) nếu không. Tác động cá thể τᵢ = Yᵢ(1) − Yᵢ(0). Vì mỗi người chỉ quan sát được 1 trong 2 thế giới (bài toán phản thực), ta không thể đo trực tiếp τᵢ cho từng cá thể.',
      [12, 1, 'Tuần 12 · Mục 1 · Kết quả tiềm năng'],
      [String.raw`\tau_i = Y_i(1) - Y_i(0);\quad Y_i^{\text{obs}} = Z_i Y_i(1) + (1-Z_i)Y_i(0)`], '12.1'],
    ate: [String.raw`ATE,\ ATT,\ ATC`, 'Tác động điều trị trung bình',
      'ATE: trung bình τ trên toàn quần thể. ATT: trung bình τ trên nhóm được điều trị (Z = 1). ATC: trên nhóm đối chứng (Z = 0). Với p = P(Z = 1) là tỉ lệ điều trị, ATE là trung bình có trọng số của ATT và ATC.',
      [12, 2, 'Tuần 12 · Mục 2 · ATE, ATT, ATC'],
      [String.raw`ATE = p\cdot ATT + (1-p)\cdot ATC`], '12.2'],
    selbias: [String.raw`E[Y(0)\mid Z=1]-E[Y(0)\mid Z=0]`, 'Chệch chọn (selection bias) và gán ngẫu nhiên',
      'Chệch chọn là khác biệt nền giữa hai nhóm ngay cả khi không ai nhận điều trị. Trong nghiên cứu quan sát, hiệu quan sát = ATT + chệch chọn. Gán ngẫu nhiên làm chệch chọn triệt tiêu trong kỳ vọng.',
      [12, 2, 'Tuần 12 · Mục 2 · Phân rã chệch chọn'],
      [String.raw`E[Y\mid Z=1]-E[Y\mid Z=0] = ATT + \underbrace{\bigl(E[Y(0)\mid Z=1]-E[Y(0)\mid Z=0]\bigr)}_{\text{chệch chọn}}`], '12.6'],
    rr_or: [String.raw`RR,\ OR`, 'Nguy cơ tương đối (RR) và tỉ số odds (OR)',
      'RR = nguy cơ ở nhóm phơi nhiễm chia nhóm không phơi nhiễm (dùng cho nghiên cứu thuần tập / thử nghiệm A/B). OR = (a/b)/(c/d) = ad/(bc) so sánh odds giữa nhóm bệnh và chứng (dùng cho nghiên cứu bệnh–chứng, khi không ước lượng trực tiếp được nguy cơ bệnh tổng thể).',
      [13, 'đoàn hệ vs. bệnh chứng', 'Tuần 13 · Thuần tập (RR) và bệnh–chứng (OR)'],
      [String.raw`RR = \frac{p_1}{p_0};\quad OR = \frac{a/b}{c/d} = \frac{ad}{bc};\quad \text{odds} = \frac{p}{1-p}`], '13.22'],
    tcorr: [String.raw`t = r\sqrt{\frac{n-2}{1-r^2}}`, 'Kiểm định Pearson cho tương quan ρ',
      'Kiểm định H₀: ρ = 0 (hoặc β₁ = 0 trong hồi quy đơn) dùng thống kê t với df = n − 2. Bình phương thống kê là t² = r²(n − 2)/(1 − r²). Lưu ý bác bỏ H₀ chỉ cho bằng chứng tương quan tuyến tính khác 0, không chứng minh nhân quả.',
      [14, 1, 'Tuần 14 · Mục 1 · Kiểm định liên hệ tuyến tính'],
      [String.raw`t = r\sqrt{\frac{n-2}{1-r^2}};\quad t^2 = \frac{r^2(n-2)}{1-r^2};\quad df = n-2`], '14.2'],
    R2: [String.raw`R^2,\ RSS,\ TSS`, 'Hệ số xác định R² và phân rã phương sai',
      'RSS = Σeᵢ² = Σ(yᵢ − ŷᵢ)² là tổng bình phương phần dư (sai số chưa giải thích). TSS = Sᵧᵧ = Σ(yᵢ − ȳ)² là tổng biến thiên của y. R² là tỉ lệ biến thiên của y được mô hình giải thích, không đơn vị (đổi đơn vị y không làm đổi R² dù RSS nhân theo bình phương hệ số đổi).',
      [14, 2, 'Tuần 14 · Mục 2 · R² và RSE'],
      [String.raw`RSS = \sum_{i=1}^{n}(y_i-\hat{y}_i)^2;\quad TSS = S_{yy} = \sum_{i=1}^{n}(y_i-\bar{y})^2;\quad R^2 = 1 - \frac{RSS}{TSS}`], '14.6'],
    rse: [String.raw`RSE`, 'Sai số chuẩn phần dư (RSE)',
      'Đo độ lớn điển hình của phần dư eᵢ, có CÙNG ĐƠN VỊ với biến y. Khác với RMSE (chia cho n), RSE chia cho df = n − p − 1 (với hồi quy đơn p = 1 thì df = n − 2). Vì vậy một mô hình có RSS nhỏ hơn nhưng ít dữ liệu hơn (df nhỏ) vẫn có thể có RSE lớn hơn.',
      [14, 2, 'Tuần 14 · Mục 2 · R² và RSE'],
      [String.raw`RSE = \sqrt{\frac{RSS}{n - p - 1}};\quad \text{Hồi quy đơn }(p=1):\ RSE = \sqrt{\frac{RSS}{n-2}}`], '14.11'],
    rmse: [String.raw`RMSE`, 'Căn trung bình bình phương sai số (RMSE)',
      'Đo sai số dự đoán trung bình trên tập huấn luyện (train) hoặc tập kiểm tra (test), có cùng đơn vị với y. Khi bậc đa thức tăng, RMSE train luôn giảm nhưng RMSE test giảm rồi tăng vọt — đó là dấu hiệu quá khớp (overfitting).',
      [15, 1, 'Tuần 15 · Mục 1 · Train/Val/Test và quá khớp'],
      [String.raw`RMSE = \sqrt{\frac{RSS}{n}} = \sqrt{\frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2};\quad RSS = n\cdot RMSE^2`], '15.1'],
    sigmoid: [String.raw`\sigma(\eta)=\frac{1}{1+e^{-\eta}}`, 'Hàm sigmoid (logistic) và log-odds η',
      'Trong hồi quy logistic, tổ hợp tuyến tính η = b₀ + b₁x gọi là log-odds (logit). Hàm sigmoid σ(η) ép mọi số thực η về xác suất p ∈ (0; 1). Tại η = 0 thì p = 0,5. Đừng nhầm σ(η) ở Tuần 15 với độ lệch chuẩn σ.',
      [15, 2, 'Tuần 15 · Mục 2 · Sigmoid và Odds'],
      [String.raw`\eta = b_0 + b_1 x;\quad p = \sigma(\eta) = \frac{1}{1+e^{-\eta}}`], '15.6'],
    odds: [String.raw`\mathrm{odds}=\frac{p}{1-p},\ OR=e^{b_1\Delta x}`, 'Odds, logit và tỉ số odds (OR)',
      'Odds là tỉ số giữa xác suất xảy ra và không xảy ra. logit(p) = ln(odds) = η. Khi x tăng Δx đơn vị, log-odds cộng thêm b₁·Δx nên odds được nhân với e^(b₁·Δx).',
      [15, 2, 'Tuần 15 · Mục 2 · Sigmoid và Odds'],
      [String.raw`\mathrm{odds}=\frac{p}{1-p};\quad \ln\!\left(\frac{p}{1-p}\right)=b_0+b_1x;\quad \frac{\mathrm{odds}(x+\Delta x)}{\mathrm{odds}(x)}=e^{b_1\Delta x}`], '15.7'],
    cm: [String.raw`TP,\ FP,\ TN,\ FN`, 'Ngưỡng phân loại và ma trận nhầm lẫn',
      'Khi đặt ngưỡng τ, dự đoán ŷ = 1 nếu p̂ ≥ τ và 0 nếu ngược lại. TP: dương thật đoán dương; FP: âm thật đoán nhầm dương; TN: âm thật đoán âm; FN: dương thật bị bỏ sót. Hạ ngưỡng τ làm tăng số ca đoán 1, nên FP thường tăng còn FN thường giảm.',
      [15, 3, 'Tuần 15 · Mục 3 · Ma trận nhầm lẫn'],
      [String.raw`\text{Tỉ lệ sai} = \frac{FP + FN}{n};\quad \text{Chi phí} = c_{FP}\cdot FP + c_{FN}\cdot FN`], '15.11'],
  };

  // Bản đồ câu hỏi → danh sách khóa ký hiệu trong G.
  const ROWS = String.raw`
1.1|n dtype
1.2|n
1.3|weight xbar n
1.4|weight xbar n
1.5|n dtype
1.6|dtype
1.7|dtype
1.8|dtype
1.9|dtype xbar
1.10|dtype
1.11|n weight
1.12|weight n
1.13|selbias
1.14|selbias po
1.15|ind xbar n
2.1|cond setops
2.2|cond setops
2.3|setops P
2.4|cond
2.5|n sum
2.6|xbar sum n
2.7|s xbar sum n
2.8|s xbar sum n
2.9|s xbar
2.10|s n
2.11|xbar sum n
2.12|med
2.13|quart med
2.14|med quart xbar
2.15|med
3.1|scale n
3.2|scale
3.3|scale
3.4|scale
3.5|scale
3.6|dtype n
3.7|xbar n
3.8|xbar n
3.9|weight cond
3.10|dtype
3.11|weight cond
3.12|weight cond
3.13|cond
3.14|weight n
3.15|ind xbar cond
4.1|Sxx xbar ybar
4.2|Sxx slope xbar ybar
4.3|yhat resid slope Sxx
4.4|slope yhat
4.5|Sxx slope yhat xbar ybar
4.6|slope ind
4.7|slope ind
4.8|ind slope
4.9|ind slope
4.10|ind slope
4.11|r Sxx xbar ybar
4.12|r Sxx
4.13|r Sxx
4.14|r Sxx
4.15|r
5.1|setops P
5.2|setops P
5.3|cond setops
5.4|indep setops
5.5|indep setops xbar
5.6|cond P
5.7|cond setops
5.8|cond
5.9|cond indep
5.10|Hyper binom
5.11|cond P
5.12|total P
5.13|bayes total cond
5.14|bayes cond
5.15|cond bayes
6.1|pmf P
6.2|pmf
6.3|pmf
6.4|pmf
6.5|pmf xbar
6.6|Hyper binom
6.7|Hyper
6.8|binom
6.9|Hyper binom indep
6.10|Hyper pmf
6.11|Pois P
6.12|Pois pmf
6.13|Pois cond
6.14|Pois EX
6.15|Pois pmf
7.1|pdf
7.2|pdf
7.3|pdf EX
7.4|pdf
7.5|EX pdf
7.6|Unif pdf
7.7|normal sigma
7.8|normal sigma
7.9|Unif pdf
7.10|normal
7.11|cheb CLT sigma
7.12|CLT sigma n
7.13|CLT normal sigma
7.14|cheb CLT
7.15|CLT xbar n
8.1|xbar sum n
8.2|med
8.3|pmf P
8.4|pmf
8.5|ind xbar pmf
8.6|total cond
8.7|total P
8.8|bayes total cond
8.9|bayes cond
8.10|bayes cond
8.11|EX binom
8.12|EX binom
8.13|CLT normal EX
8.14|binom EX
8.15|binom CLT
9.1|CI xbar
9.2|CI
9.3|CI s df n
9.4|df CI s
9.5|CI
9.6|phat CI
9.7|phat CI
9.8|nmin phat CI
9.9|CI nmin
9.10|CI phat
9.11|CI
9.12|CI
9.13|CI
9.14|CI
9.15|CI
10.1|boot n
10.2|boot
10.3|boot xbar
10.4|boot
10.5|boot
10.6|boot CI
10.7|boot CI
10.8|boot CI
10.9|boot CI
10.10|boot CI
10.11|pval binom
10.12|pval binom
10.13|pval
10.14|pval
10.15|pval binom
11.1|tstat s df xbar
11.2|tstat df
11.3|tstat pval
11.4|pval tstat
11.5|tstat pval
11.6|Zstat phat
11.7|Zstat phat
11.8|Zstat normal
11.9|pval Zstat
11.10|Zstat pval
11.11|beta pval
11.12|beta
11.13|beta
11.14|beta n
11.15|beta normal
12.1|po ate
12.2|ate po
12.3|ate po
12.4|po
12.5|ate po xbar
12.6|selbias po
12.7|selbias ate
12.8|selbias
12.9|selbias
12.10|selbias xbar
12.11|po ate
12.12|po ate
12.13|po
12.14|selbias po
12.15|po xbar
13.1|selbias po
13.2|selbias
13.3|selbias
13.4|selbias
13.5|selbias
13.6|selbias po
13.7|selbias
13.8|selbias
13.9|selbias
13.10|selbias
13.11|selbias ate
13.12|selbias ate
13.13|selbias
13.14|selbias
13.15|selbias
13.16|phat selbias
13.17|phat Zstat
13.18|phat CI
13.19|pval selbias
13.20|phat rr_or
13.21|rr_or cond
13.22|rr_or
13.23|rr_or
13.24|rr_or bayes
13.25|rr_or
14.1|df r tcorr
14.2|tcorr r df
14.3|tcorr pval df
14.4|tcorr r selbias
14.5|tcorr pval df
14.6|R2 resid Sxx
14.7|R2 resid
14.8|R2 resid
14.9|R2
14.10|R2 ybar resid
14.11|rse R2 df resid
14.12|rse df
14.13|rse
14.14|rse df R2
14.15|rse df
15.1|rmse R2
15.2|rmse
15.3|rmse R2
15.4|rmse
15.5|rmse
15.6|sigmoid odds slope
15.7|odds sigmoid slope
15.8|odds sigmoid slope
15.9|odds slope sigmoid
15.10|sigmoid odds
15.11|cm
15.12|cm
15.13|cm
15.14|cm
15.15|cm ind
`;

  const map = new Map();
  for (const line of ROWS.trim().split('\n')) {
    const [id, keysStr] = line.split('|');
    const keys = keysStr.trim().split(/\s+/).filter(Boolean);
    const notes = [];
    for (const key of keys) {
      const entry = G[key];
      if (!entry) continue;
      const [tex, name, text, lessonSpec, formulas, practiceId] = entry;
      const note = { tex, name, text };
      if (formulas && formulas.length) note.formulas = formulas;
      if (lessonSpec) {
        const [lessonId, sectionOrHeading, label] = lessonSpec;
        note.lesson = typeof sectionOrHeading === 'number'
          ? { id: lessonId, section: sectionOrHeading, label }
          : { id: lessonId, heading: sectionOrHeading, label };
      }
      if (practiceId && practiceId !== id) {
        note.practice = practiceId;
      }
      notes.push(note);
    }
    map.set(id, notes);
  }
  return map;
})();
