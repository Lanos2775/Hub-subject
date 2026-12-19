// Ghi chú ký hiệu cho Quiz M.
// GLOSSARY: khóa → [TeX, tên gọi, giải thích dễ hiểu, [tuần, số mục h2 hoặc đoạn tiêu đề h3, nhãn nút]].
// ROWS: "tuần.vị trí|khóa khóa …" — cùng ID với final-guides.js. Khóa "z@0.975" sinh phân vị chuẩn tắc.
window.XSTK_SYMBOLS = (() => {
  const G = {
    nmin: [String.raw`n_{\min}`, 'Cỡ mẫu tối thiểu', 'Số quan sát nguyên nhỏ nhất thỏa yêu cầu của bài toán.',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Tính cỡ mẫu']],
    p: ['p', 'Tỉ lệ dự kiến', 'Tỉ lệ dùng để lập kế hoạch khảo sát.',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Tính cỡ mẫu']],
    sum: [String.raw`\sum_i x_i`, 'Dấu tổng Σ (sigma hoa)',
      'Đọc là "tổng". Σᵢ xᵢ nghĩa là cộng tất cả các xᵢ với i chạy qua mọi quan sát: x₁ + x₂ + … + xₙ. Đây là chữ sigma viết hoa, không phải độ lệch chuẩn σ.',
      [2, '2.3 trung bình', 'Tuần 2 · 2.3 Trung bình, trung vị']],
    n: [String.raw`n,\ n_i`, 'Cỡ mẫu',
      'n là số quan sát (số hàng, số người, số lần thử…) được dùng để tính. nᵢ là cỡ của nhóm thứ i. Phép đo lặp trên cùng một đơn vị không làm tăng n thật.',
      [1, '4.2 phép đo lặp', 'Tuần 1 · 4.2 Phép đo lặp và cỡ mẫu n']],
    abs: [String.raw`\lvert a\rvert`, 'Trị tuyệt đối',
      '|a| là độ lớn của a, bỏ dấu âm: |−3| = 3. Dùng khi chỉ quan tâm khoảng cách, không quan tâm hướng.',
      [2, '2.3 trung bình', 'Tuần 2 · 2.3 Bài toán tối ưu sai số']],
    log: [String.raw`\ln x,\ \log_{10}x,\ e^x`, 'Logarit và hàm mũ',
      'ln là logarit cơ số e ≈ 2,718; log₁₀ là logarit cơ số 10; eˣ là hàm ngược của ln. Trên thang log, hai đoạn dài bằng nhau ứng với cùng một tỉ số nhân.',
      [3, '3.1 thang logarit', 'Tuần 3 · 3.1 Thang logarit']],
    xbar: [String.raw`\bar x`, 'Trung bình mẫu (x gạch ngang)',
      'x̄ = (x₁ + … + xₙ)/n: cộng các giá trị rồi chia cho số giá trị. Dấu gạch ngang trên đầu chữ luôn có nghĩa là "trung bình của". Là con số tính từ mẫu, khác với μ của tổng thể.',
      [2, '2.3 trung bình', 'Tuần 2 · 2.3 Trung bình (x̄)']],
    ybar: [String.raw`\bar y`, 'Trung bình mẫu của y',
      'ȳ là trung bình của biến y (biến cần dự đoán). Trong hồi quy, đường OLS luôn đi qua điểm (x̄, ȳ).',
      [4, '2.1 công thức nghiệm ols', 'Tuần 4 · 2.1 Công thức nghiệm OLS']],
    Xbar: [String.raw`\bar X,\ \bar X_n`, 'Trung bình mẫu dạng biến ngẫu nhiên',
      'X̄ (chữ hoa) là trung bình của n biến ngẫu nhiên X₁…Xₙ trước khi lấy mẫu, nên nó cũng là một biến ngẫu nhiên có kỳ vọng μ và phương sai σ²/n. Chữ thường x̄ là con số cụ thể sau khi đã có dữ liệu.',
      [7, 'luật căn', 'Tuần 7 · Luật căn n cho trung bình X̄ₙ']],
    med: [String.raw`\mathrm{Med}`, 'Trung vị (median)',
      'Med là giá trị đứng giữa khi sắp dãy tăng dần (n chẵn thì lấy trung bình hai số giữa). Một nửa dữ liệu nhỏ hơn hoặc bằng nó. Ít bị kéo lệch bởi giá trị ngoại lai hơn trung bình.',
      [2, '2.3 trung bình', 'Tuần 2 · 2.3 Trung bình, Trung vị (Med)']],
    quart: [String.raw`Q_1,\ Q_3,\ IQR`, 'Tứ phân vị và khoảng tứ phân vị',
      'Q₁ là mốc 25% (trung vị nửa dưới), Q₃ là mốc 75% (trung vị nửa trên). IQR = Q₃ − Q₁ là độ rộng của 50% dữ liệu ở giữa. Hàng rào ngoại lai: Q₁ − 1,5·IQR và Q₃ + 1,5·IQR.',
      [2, '3.2 tứ phân vị', 'Tuần 2 · 3.2 Tứ phân vị, IQR']],
    s: [String.raw`s,\ s^2`, 'Độ lệch chuẩn mẫu / phương sai mẫu',
      's² = Σ(xᵢ − x̄)²/(n − 1) đo mức dữ liệu tản ra quanh x̄; s = √s² có cùng đơn vị với dữ liệu. Chia cho n − 1 (không phải n). s tính từ mẫu, còn σ là của tổng thể. Trên Casio đọc sx, không đọc σx.',
      [2, '3.1 phương sai mẫu', 'Tuần 2 · 3.1 Phương sai mẫu s² và độ lệch chuẩn s']],
    sigma: [String.raw`\sigma,\ \sigma^2`, 'Độ lệch chuẩn tổng thể',
      'σ đo độ phân tán quanh trung bình, cùng đơn vị với dữ liệu. Bình phương σ được phương sai σ². Khi cộng các biến độc lập, hãy cộng các phương sai rồi lấy căn để trở lại đơn vị ban đầu.',
      [9, 3, 'Tuần 9 · Mục 3 · Ba trường hợp z / t']],
    mu: [String.raw`\mu`, 'Trung bình tổng thể',
      'μ là trung bình thật của cả tổng thể hay kỳ vọng của phân phối, thường chưa biết. x̄ của mẫu dùng để ước lượng μ.',
      [9, 1, 'Tuần 9 · Mục 1 · Tổng thể và mẫu']],
    mu0: [String.raw`\mu_0`, 'Giá trị trung bình theo giả thuyết',
      'μ₀ là con số cụ thể mà H₀ khẳng định cho μ (ví dụ H₀: μ = 95 thì μ₀ = 95). Thống kê kiểm định đo x̄ cách μ₀ bao nhiêu sai số chuẩn.',
      [10, 'sáu bước kiểm định', 'Tuần 10 · Sáu bước kiểm định']],
    zscore: [String.raw`z=\frac{x-\bar x}{s}`, 'Điểm chuẩn hóa (z-score)',
      'Cho biết giá trị x cách trung bình bao nhiêu lần độ lệch chuẩn. z = 1,5 nghĩa là cao hơn trung bình 1,5 độ lệch chuẩn; z âm là thấp hơn trung bình.',
      [4, 'ba cách viết tương đương', 'Tuần 4 · 1.1 Ý nghĩa chuẩn hóa']],
    density: [String.raw`h_i=\frac{f_i}{n\,\Delta_i}`, 'Chiều cao histogram mật độ',
      'fᵢ là số quan sát trong khoảng i, Δᵢ là độ rộng khoảng. Trên thang mật độ, diện tích cột (chiều cao × độ rộng) mới là tỉ lệ quan sát; tổng diện tích bằng 1.',
      [2, '2.1 dot plot', 'Tuần 2 · 2.1 Histogram và thang mật độ']],
    lin: [String.raw`Y=aX+b`, 'Phép biến đổi tuyến tính',
      'Nhân với a rồi cộng b (đổi đơn vị, đổi thang). Trung bình, trung vị biến theo aX + b; độ lệch chuẩn và IQR chỉ nhân với |a|; phương sai nhân với a². Hằng số b không ảnh hưởng độ phân tán.',
      [2, '4.2 phép biến đổi tuyến tính', 'Tuần 2 · 4.2 Biến đổi Y = aX + b']],
    weight: [String.raw`\sum_i w_i p_i`, 'Trung bình có trọng số',
      'wᵢ là tỉ trọng của nhóm i (các w cộng lại bằng 1), pᵢ hoặc xᵢ là giá trị của nhóm. Đổi cơ cấu nhóm (đổi w) có thể đổi kết quả gộp dù từng nhóm giữ nguyên.',
      [3, '5.1 giải phẫu cơ chế trọng số', 'Tuần 3 · 5.1 Cơ chế trọng số (Simpson)']],
    ind: [String.raw`I(\cdot),\ D`, 'Biến chỉ báo (0/1)',
      'I(điều kiện) bằng 1 nếu điều kiện đúng, bằng 0 nếu sai; trung bình của dãy 0/1 chính là tỉ lệ. Trong hồi quy, D hay I(nhóm) là biến giả: hệ số của nó là chênh lệch so với nhóm mốc.',
      [4, '4.1 đưa biến phân loại', 'Tuần 4 · 4.1 Biến chỉ báo và mức tham chiếu']],
    r: [String.raw`r`, 'Hệ số tương quan Pearson',
      'r nằm trong [−1; 1], đo mức các điểm bám theo một đường thẳng. Dấu cho hướng (đồng biến/nghịch biến), độ lớn cho độ chặt. r không đổi khi đổi đơn vị và không chứng minh nhân quả.',
      [4, 'ba cách viết tương đương', 'Tuần 4 · 1.1 Ba cách viết của r']],
    Sxx: [String.raw`S_{xx},\ S_{yy},\ S_{xy}`, 'Các tổng độ lệch',
      'Với n cặp quan sát, x̄ và ȳ là trung bình mẫu của x và y.',
      [4, '2.1 công thức nghiệm ols', 'Tuần 4 · 2.1 Công thức nghiệm OLS'],
      [
        String.raw`S_{xx}=\sum_{i=1}^{n}(x_i-\bar{x})^2;S_{yy}=\sum_{i=1}^{n}(y_i-\bar{y})^2;S_{xy}=\sum_{i=1}^{n}(x_i-\bar{x})(y_i-\bar{y})`,
        String.raw`\text{Hệ số góc}\quad b=\frac{S_{xy}}{S_{xx}};\text{Hệ số tương quan}\quad r=\frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}`
      ]],
    slope: [String.raw`\hat y=b_0+b_1x`, 'Hệ số chặn và hệ số góc',
      'b₀ (hay a) là giá trị dự đoán khi x = 0; b₁ (hay b) là mức thay đổi của ŷ khi x tăng 1 đơn vị, giữ nguyên các biến khác. Đơn vị của hệ số góc = đơn vị y / đơn vị x.',
      [4, '2.1 công thức nghiệm ols', 'Tuần 4 · 2.1 Diễn giải hệ số']],
    yhat: [String.raw`\hat y`, 'Giá trị dự đoán (y mũ)',
      'Dấu mũ ^ nghĩa là "ước lượng / dự đoán". ŷ là giá trị đường hồi quy dự đoán, khác với y quan sát thật.',
      [4, '2.1 công thức nghiệm ols', 'Tuần 4 · 2.1 Công thức nghiệm OLS']],
    resid: [String.raw`e_i=y_i-\hat y_i`, 'Phần dư',
      'Phần dư = giá trị thật trừ giá trị dự đoán. Dương: điểm nằm trên đường hồi quy; âm: nằm dưới. OLS có hệ số chặn luôn cho Σeᵢ = 0 và Σxᵢeᵢ = 0.',
      [4, '3.1 bình phương tối thiểu', 'Tuần 4 · 3.1 Phần dư và điều kiện chuẩn OLS']],
    ovb: [String.raw`b=b_x+b_z d`, 'Hệ số đổi khi bỏ bớt biến',
      'Hệ số đơn b bằng hệ số riêng bₓ cộng phần "mượn" từ biến bị bỏ: b_z nhân d (hệ số góc khi hồi quy z theo x). Vì vậy hệ số có thể đổi dấu khi thêm biến.',
      [4, '4.2 vì sao hệ số đổi', 'Tuần 4 · 4.2 Vì sao hệ số đổi dấu']],
    P: [String.raw`P(A)`, 'Xác suất của biến cố',
      'P(A) là số trong [0; 1] cho biết khả năng A xảy ra. Khi mọi kết quả đồng khả năng: P(A) = số kết quả thuận lợi / tổng số kết quả.',
      [5, 'khung tiên đề kolmogorov', 'Tuần 5 · Ba tiên đề xác suất']],
    Omega: [String.raw`\Omega`, 'Không gian mẫu (Omega)',
      'Ω là tập hợp tất cả các kết quả có thể của phép thử. Mỗi biến cố là một tập con của Ω, và P(Ω) = 1.',
      [5, 'không gian mẫu', 'Tuần 5 · Không gian mẫu Ω']],
    setops: [String.raw`A\cap B,\ A\cup B`, 'Giao và hợp biến cố',
      '∩ (giao) đọc là "và": cả hai cùng xảy ra. ∪ (hợp) đọc là "hoặc": ít nhất một trong hai xảy ra.',
      [5, 'bảng dịch lời nói', 'Tuần 5 · Bảng dịch lời nói → tập hợp']],
    nA: [String.raw`n(A)`, 'Số phần tử của tập',
      'n(A) đếm số kết quả (số người, số hồ sơ…) thuộc A. Không nhầm với n là cỡ mẫu.',
      [5, 'quy tắc cộng tổng quát', 'Tuần 5 · Quy tắc cộng']],
    compl: [String.raw`P(\bar A)=1-P(A)`, 'Biến cố đối (phần bù)',
      'Biến cố đối của A là "A không xảy ra". Bài "ít nhất một" thường tính nhanh bằng 1 − P(không có cái nào).',
      [5, 'quy tắc cộng tổng quát', 'Tuần 5 · Quy tắc cộng, đối nhau']],
    incl: [String.raw`n(A\cup B)=n(A)+n(B)-n(A\cap B)`, 'Bao hàm – loại trừ',
      'Cộng các nhóm rồi trừ phần bị đếm hai lần. Với ba tập: cộng ba tập đơn, trừ ba giao đôi, cộng lại giao ba.',
      [5, 'quy tắc cộng tổng quát', 'Tuần 5 · Quy tắc cộng (bao hàm – loại trừ)']],
    cond: [String.raw`P(A\mid B)`, 'Xác suất có điều kiện',
      'Đọc là "xác suất A biết B". Dấu gạch đứng | nghĩa là "khi đã biết". Chỉ xét trong nhóm B: P(A | B) = P(A ∩ B)/P(B). P(A | B) thường khác P(B | A).',
      [5, 'bẫy đảo chiều điều kiện', 'Tuần 5 · Xác suất có điều kiện']],
    indep: [String.raw`P(A\cap B)=P(A)P(B)`, 'Độc lập',
      'A và B độc lập khi biết A xảy ra không làm đổi xác suất của B. Khi đó xác suất cùng xảy ra bằng tích. Xung khắc (không thể cùng xảy ra) là khái niệm khác.',
      [5, 'độc lập vs. xung khắc', 'Tuần 5 · Độc lập và xung khắc']],
    total: [String.raw`P(B)=\sum_i P(A_i)P(B\mid A_i)`, 'Xác suất toàn phần',
      'Chia các khả năng thành những trường hợp rời nhau Aᵢ, tính xác suất B trong từng trường hợp rồi cộng có trọng số theo P(Aᵢ).',
      [5, 'công thức toàn phần', 'Tuần 5 · Công thức toàn phần']],
    bayes: [String.raw`P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}`, 'Định lý Bayes',
      'Cập nhật xác suất của nguyên nhân A sau khi thấy kết quả B. P(A) là tiên nghiệm (trước khi có thông tin), P(A | B) là hậu nghiệm. Mẫu số là xác suất toàn phần của B.',
      [5, 'công thức toàn phần', 'Tuần 5 · Định lý Bayes']],
    fact: [String.raw`n!`, 'Giai thừa',
      'n! = 1·2·…·n, là số cách xếp n đối tượng khác nhau theo thứ tự. Quy ước 0! = 1.',
      [6, 'quy tắc đếm', 'Tuần 6 · Quy tắc đếm']],
    binom: [String.raw`\binom nk`, 'Tổ hợp chập k của n (nCr)',
      'Số cách chọn k phần tử từ n phần tử khi không quan tâm thứ tự: n!/(k!(n − k)!). Casio: n SHIFT ÷ k.',
      [6, 'quy tắc đếm', 'Tuần 6 · 3 mô hình chọn k từ n']],
    arr: [String.raw`A_n^k`, 'Chỉnh hợp chập k của n (nPr)',
      'Số cách chọn k phần tử từ n và xếp có thứ tự: n!/(n − k)!. Casio: n SHIFT × k.',
      [6, 'quy tắc đếm', 'Tuần 6 · 3 mô hình chọn k từ n']],
    pmf: [String.raw`P(X=k)`, 'Biến ngẫu nhiên và hàm khối xác suất (PMF)',
      'X (chữ hoa) là biến ngẫu nhiên: con số chưa biết trước, phụ thuộc kết quả phép thử. P(X = k) là xác suất X nhận đúng giá trị k; tổng trên mọi k bằng 1.',
      [6, 'hàm khối xác suất', 'Tuần 6 · PMF và CDF']],
    cdf: [String.raw`F_X(t)=P(X\le t)`, 'Hàm phân phối tích lũy (CDF)',
      'F(t) cộng dồn xác suất của mọi giá trị ≤ t. Với biến nguyên: P(a ≤ X ≤ b) = F(b) − F(a − 1); P(X ≥ k) = 1 − F(k − 1).',
      [6, 'hàm khối xác suất', 'Tuần 6 · PMF và CDF']],
    Bern: [String.raw`\mathrm{Bernoulli}(p)`, 'Phân phối Bernoulli',
      'Một phép thử chỉ có hai kết quả: 1 (thành công) với xác suất p, 0 với xác suất 1 − p.',
      [6, 'bernoulli', 'Tuần 6 · Bernoulli(p)']],
    Bin: [String.raw`\mathrm{Bin}(n,p)`, 'Phân phối nhị thức',
      'Đếm số thành công trong n phép thử độc lập, mỗi lần thành công với cùng xác suất p (có hoàn lại). P(X = k) = C(n,k)·pᵏ(1 − p)ⁿ⁻ᵏ, E = np, Var = np(1 − p).',
      [6, 'phân phối nhị thức', 'Tuần 6 · Phân phối nhị thức Bin(n, p)']],
    Hyper: [String.raw`\mathrm{Hyper}(N,K,n)`, 'Phân phối siêu bội',
      'Rút n phần tử không hoàn lại từ tổng thể N phần tử, trong đó có K phần tử "thành công". X đếm số thành công rút được. Khác nhị thức vì xác suất thay đổi sau mỗi lần rút.',
      [6, 'phân phối siêu bội', 'Tuần 6 · Phân phối siêu bội']],
    lambda: [String.raw`\lambda`, 'Lambda: tham số cường độ',
      'Trong Poisson(λ), λ là số sự kiện trung bình trong một khoảng (E = Var = λ). Trong phân phối mũ, λ là tốc độ xảy ra, thời gian chờ trung bình bằng 1/λ.',
      [6, 4, 'Tuần 6 · Mục 4 · Phân phối Poisson(λ)']],
    Pois: [String.raw`\mathrm{Poisson}(\lambda)`, 'Phân phối Poisson',
      'Đếm số sự kiện hiếm xảy ra độc lập trong một khoảng thời gian/không gian: P(X = k) = e^(−λ)·λᵏ/k!, k = 0, 1, 2, …',
      [6, 4, 'Tuần 6 · Mục 4 · Phân phối Poisson(λ)']],
    EX: [String.raw`E(X)`, 'Kỳ vọng',
      'E(X) là giá trị trung bình dài hạn của X: Σ k·P(X = k) (rời rạc) hoặc ∫ x f(x) dx (liên tục). Kỳ vọng có tính tuyến tính: E(aX + b) = aE(X) + b, E(X + Y) = E(X) + E(Y).',
      [7, 1, 'Tuần 7 · Mục 1 · Kỳ vọng và phương sai']],
    Var: [String.raw`\mathrm{Var}(X),\ SD(X)`, 'Phương sai và độ lệch chuẩn của biến ngẫu nhiên',
      'Var(X) = E(X²) − [E(X)]², đơn vị bình phương. SD(X) = √Var(X) = σ. Var(aX + b) = a²Var(X); với X, Y độc lập thì Var(X ± Y) = Var(X) + Var(Y) (luôn cộng).',
      [7, 'công thức tổng quát cho kỳ vọng', 'Tuần 7 · Công thức kỳ vọng và phương sai']],
    sqrtn: [String.raw`\sigma_{S}=\sqrt n\,\sigma,\ \ \sigma_{\bar X}=\frac{\sigma}{\sqrt n}`, 'Luật căn n',
      'Cộng n biến độc lập cùng độ lệch chuẩn σ: độ lệch chuẩn của tổng là √n·σ (không phải n·σ). Lấy trung bình: độ lệch chuẩn còn σ/√n.',
      [7, 'luật căn', 'Tuần 7 · Luật căn n']],
    cheb: [String.raw`P(\lvert X-\mu\rvert\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}`, 'Chebyshev và Luật số lớn',
      'Chebyshev chặn trên xác suất lệch xa trung bình chỉ từ phương sai, đúng với mọi phân phối. Luật số lớn: khi n → ∞, X̄ₙ dần về μ, nhưng không bảo đảm chắc chắn ở một n hữu hạn.',
      [7, 'chebyshev', 'Tuần 7 · Mục 2 · Chebyshev và Luật số lớn']],
    eps: [String.raw`\varepsilon`, 'Epsilon',
      'ε (epsilon) là một lượng sai lệch: trong Chebyshev/Luật số lớn là ngưỡng sai số cho phép; trong mô hình đo Y = giá trị thật + ε là sai số ngẫu nhiên.',
      [7, 'chebyshev', 'Tuần 7 · Chebyshev và Luật số lớn']],
    pdf: [String.raw`f(x),\ \int_a^b f(x)\,dx`, 'Hàm mật độ (PDF) và tích phân',
      'Với biến liên tục, f(x) không phải xác suất; xác suất là diện tích dưới f: P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx. Tổng diện tích bằng 1 và P(X = a) = 0.',
      [7, 3, 'Tuần 7 · Mục 3 · Hàm mật độ PDF']],
    Unif: [String.raw`U(a,b)`, 'Phân phối đều liên tục',
      'Mật độ bằng nhau trên [a; b], bằng 0 ngoài đoạn. Xác suất rơi vào một đoạn con = độ dài phần giao / (b − a).',
      [7, 'ba phân phối liên tục', 'Tuần 7 · Ba phân phối liên tục trọng tâm']],
    Exp: [String.raw`\mathrm{Exp}`, 'Phân phối mũ',
      'Mô hình thời gian chờ. Trung bình μ = 1/λ, P(X > t) = e^(−t/μ). Tính không nhớ: đã chờ s phút thì xác suất chờ thêm t phút vẫn như lúc đầu.',
      [7, 'ba phân phối liên tục', 'Tuần 7 · Ba phân phối liên tục trọng tâm']],
    normal: [String.raw`N(\mu,\sigma^2)`, 'Phân phối chuẩn',
      'Đường chuông đối xứng quanh μ. Chú ý: tham số thứ hai là phương sai σ², không phải độ lệch chuẩn. Z = (X − μ)/σ đưa về chuẩn tắc N(0, 1).',
      [7, 'ba phân phối liên tục', 'Tuần 7 · Phân phối chuẩn']],
    Phi: [String.raw`\Phi(z)`, 'Phi: CDF của chuẩn tắc',
      'Φ(z) = P(Z ≤ z) với Z ~ N(0, 1), là diện tích bên trái z. Φ(0) = 0,5; Φ(−z) = 1 − Φ(z). Casio: MENU 7 → PP TL chuẩn với μ = 0, σ = 1.',
      [7, 'ba phân phối liên tục', 'Tuần 7 · Phân phối chuẩn']],
    CLT: [String.raw`\bar X\approx N\!\left(\mu,\frac{\sigma^2}{n}\right)`, 'Định lý giới hạn trung tâm (CLT)',
      'Với n đủ lớn, trung bình (hoặc tổng) của n biến độc lập cùng phân phối xấp xỉ chuẩn, bất kể phân phối gốc. CLT nói về X̄, không nói từng quan sát trở nên chuẩn.',
      [7, 'phát biểu clt', 'Tuần 7 · Phát biểu CLT']],
    theta: [String.raw`\hat\theta`, 'Ước lượng điểm (theta mũ)',
      'θ là tham số tổng thể cần ước lượng; θ̂ là công thức tính từ mẫu. Ước lượng tốt cần không chệch (E(θ̂) = θ), phương sai nhỏ và vững (dần về θ khi n tăng).',
      [9, 2, 'Tuần 9 · Mục 2 · 3 tiêu chuẩn ước lượng']],
    SE: [String.raw`SE`, 'Sai số chuẩn',
      'SE là độ lệch chuẩn của một thống kê (x̄, p̂, hiệu hai trung bình…) qua các lần lấy mẫu. Ví dụ SE(x̄) = σ/√n, SE(p̂) = √(p(1 − p)/n). SE nhỏ dần khi n tăng.',
      [9, 2, 'Tuần 9 · Mục 2 · Phân phối mẫu và SE']],
    phat: [String.raw`\hat p`, 'Tỉ lệ mẫu (p mũ)',
      'p̂ = x/n: số thành công chia cỡ mẫu. Dùng để ước lượng tỉ lệ thật p của tổng thể (p thường chưa biết).',
      [9, 4, 'Tuần 9 · Mục 4 · Khoảng tin cậy cho tỷ lệ']],
    p0: [String.raw`p_0`, 'Tỉ lệ giả thuyết / tỉ lệ dự kiến',
      'p₀ là con số cụ thể cho p: trong kiểm định là giá trị H₀ khẳng định (H₀: p = p₀), và SE dưới H₀ tính bằng p₀; khi tính cỡ mẫu là tỉ lệ dự kiến (chưa biết thì lấy 0,5).',
      [10, 'sáu bước kiểm định', 'Tuần 10 · Sáu bước kiểm định']],
    CI: [String.raw`\text{ước lượng}\pm\text{hệ số}\times SE`, 'Khoảng tin cậy',
      'Khoảng (L; U) được dựng sao cho quy trình bắt được tham số thật với tần suất bằng độ tin cậy (90%, 95%…). Không phải "95% cá thể nằm trong khoảng" và không phải xác suất μ nằm trong một khoảng cụ thể.',
      [9, 3, 'Tuần 9 · Mục 3 · Khoảng tin cậy cho trung bình']],
    zstar: [String.raw`z^*`, 'Hệ số tin cậy z*',
      'z* là phân vị chuẩn tắc dùng nhân với SE trong khoảng tin cậy. Khoảng hai phía độ tin cậy C dùng z* = z₍₁₊C₎/₂: C = 90% → 1,645; 95% → 1,96; 99% → 2,576. Độ tin cậy càng cao, z* càng lớn, khoảng càng rộng.',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Bảng chọn công thức z / t']],
    zalpha: [String.raw`z_{1-\alpha},\ z_{1-\frac{\alpha}{2}}`, 'Phân vị chuẩn theo α',
      'z₁₋α là số z có diện tích bên trái 1 − α (đuôi phải α), dùng cho kiểm định một phía. z₁₋α/₂ để lại α/2 ở mỗi đuôi, dùng cho hai phía hoặc khoảng tin cậy 1 − α.',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Bảng chọn công thức z / t']],
    t: [String.raw`t^*,\ t_{n-1}`, 'Phân phối Student t',
      'Dùng thay z khi σ chưa biết và phải thay bằng s. tₙ₋₁ là phân phối t với n − 1 bậc tự do, đuôi dày hơn chuẩn nên t* lớn hơn z* cùng độ tin cậy; khi n lớn thì gần như bằng z*.',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Ba trường hợp z / t']],
    df: [String.raw`df,\ \nu`, 'Bậc tự do',
      'df (hay ν) là số giá trị còn "tự do" sau khi đã ước lượng tham số. Một mẫu: n − 1; hai mẫu gộp phương sai: n₁ + n₂ − 2; χ² độc lập: (số hàng − 1)(số cột − 1). df quyết định dùng dòng nào trong bảng t / χ².',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Bảng chọn công thức z / t']],
    ME: [String.raw`E=\text{hệ số}\times SE`, 'Biên sai số',
      'E (margin of error) là nửa độ rộng khoảng tin cậy: khoảng = ước lượng ± E, nên E = (U − L)/2. Không nhầm với kỳ vọng E(X).',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Tính cỡ mẫu n']],
    ceil: [String.raw`\lceil x\rceil`, 'Làm tròn lên',
      '⌈x⌉ là số nguyên nhỏ nhất ≥ x: ⌈96,04⌉ = 97. Tính cỡ mẫu luôn làm tròn lên để biên sai số không vượt mức yêu cầu.',
      [9, 'bảng chọn công thức 3 trường hợp', 'Tuần 9 · Tính cỡ mẫu n']],
    alpha: [String.raw`\alpha`, 'Alpha: mức ý nghĩa',
      'α là xác suất sai lầm được phép. Trong kiểm định: P(bác bỏ H₀ khi H₀ đúng) — sai lầm loại I, thường 5%. Trong khoảng tin cậy: độ tin cậy = 1 − α.',
      [11, 4, 'Tuần 11 · Mục 4 · Sai lầm loại I (α)']],
    H0: [String.raw`H_0,\ H_1`, 'Giả thuyết không và đối thuyết',
      'H₀ là khẳng định mặc định cần kiểm tra (thường "không khác biệt", có dấu =). H₁ là điều muốn tìm bằng chứng (≠ hai phía, > hoặc < một phía). Ta chỉ "bác bỏ" hoặc "chưa bác bỏ" H₀, không "chấp nhận".',
      [10, 'sáu bước kiểm định', 'Tuần 10 · Sáu bước kiểm định']],
    pval: [String.raw`p\text{-value}`, 'Giá trị p',
      'Xác suất, nếu H₀ đúng, thu được dữ liệu cực đoan bằng hoặc hơn dữ liệu quan sát. p ≤ α thì bác bỏ H₀. p không phải xác suất H₀ đúng và không đo độ lớn hiệu ứng.',
      [10, 'sáu bước kiểm định', 'Tuần 10 · Bốn điều giá trị p không nói']],
    Zstat: [String.raw`Z=\frac{\text{ước lượng}-\text{giá trị }H_0}{SE}`, 'Thống kê kiểm định Z',
      'Đếm xem ước lượng cách giá trị giả thuyết bao nhiêu sai số chuẩn. Dưới H₀, Z xấp xỉ N(0, 1). Giữ đúng thứ tự trừ để có dấu đúng.',
      [11, 1, 'Tuần 11 · Mục 1 · Chọn kiểm định']],
    tstat: [String.raw`t=\frac{\text{hiệu quan sát}-\Delta_0}{SE}`, 'Thống kê kiểm định t',
      'Giống Z nhưng SE dùng độ lệch chuẩn mẫu s, nên so với phân phối t có df bậc tự do thay vì N(0, 1).',
      [11, 'bốn kịch bản', 'Tuần 11 · Bốn kịch bản hai trung bình']],
    delta0: [String.raw`\Delta_0`, 'Hiệu giả thuyết',
      'Δ₀ là chênh lệch mà H₀ giả định giữa hai trung bình (thường bằng 0). Δ (delta) nói chung nghĩa là "độ thay đổi / chênh lệch".',
      [11, 'bốn kịch bản', 'Tuần 11 · Bốn kịch bản hai trung bình']],
    sp: [String.raw`s_p`, 'Độ lệch chuẩn gộp',
      'Khi giả định hai nhóm cùng phương sai, gộp hai s thành một: s_p² = [(n₁ − 1)s₁² + (n₂ − 1)s₂²]/(n₁ + n₂ − 2). Không giả định thì dùng Welch.',
      [11, 'bốn kịch bản', 'Tuần 11 · Bốn kịch bản hai trung bình']],
    paired: [String.raw`\bar d,\ s_d`, 'Dữ liệu cặp',
      'Khi mỗi đơn vị đo hai lần (trước/sau, cùng mặt hàng ở hai nơi), lấy hiệu dᵢ trong từng cặp rồi làm kiểm định một mẫu trên các d: d̄ là trung bình hiệu, s_d độ lệch chuẩn hiệu, df = số cặp − 1.',
      [11, 'bốn kịch bản', 'Tuần 11 · Bốn kịch bản hai trung bình']],
    ppool: [String.raw`\hat p_{\rm pool}`, 'Tỉ lệ gộp',
      'Dưới H₀: p₁ = p₂, gộp hai mẫu để ước lượng tỉ lệ chung: (x₁ + x₂)/(n₁ + n₂). Dùng nó trong SE của thống kê Z hai tỉ lệ.',
      [11, 2, 'Tuần 11 · Mục 2 · Kiểm định hai tỷ lệ']],
    Ftest: [String.raw`F=\frac{s_1^2}{s_2^2}`, 'Thống kê F hai phương sai',
      'Tỉ số hai phương sai mẫu (bình phương độ lệch chuẩn), so với phân phối F có (n₁ − 1, n₂ − 1) bậc tự do. F gần 1 nghĩa là hai độ phân tán tương đương.',
      [11, 2, 'Tuần 11 · Mục 2 · Kiểm định F']],
    chi2: [String.raw`\chi^2`, 'Khi bình phương',
      'χ² = Σ(O − E)²/E cộng độ lệch giữa tần số quan sát và kỳ vọng trên mọi ô; luôn ≥ 0 và chỉ bác bỏ ở đuôi phải. χ²₁₋α,df là ngưỡng tra bảng.',
      [11, 3, 'Tuần 11 · Mục 3 · Kiểm định χ²']],
    OE: [String.raw`O_{ij},\ E_{ij}=\frac{R_iC_j}{n}`, 'Tần số quan sát và kỳ vọng',
      'O là số đếm thật trong ô; E là số đếm kỳ vọng nếu H₀ đúng (độc lập: tổng hàng × tổng cột / n). Điều kiện E ≥ 5 kiểm tra trên E, không phải trên O.',
      [11, 3, 'Tuần 11 · Mục 3 · Kiểm định χ²']],
    beta: [String.raw`\beta,\ 1-\beta`, 'Sai lầm loại II và lực kiểm định',
      'β là xác suất không bác bỏ H₀ dù H₀ sai (bỏ sót hiệu ứng thật). 1 − β là lực kiểm định. Giảm α làm β tăng nếu giữ nguyên n.',
      [11, 4, 'Tuần 11 · Mục 4 · Sai lầm loại II và lực']],
    bonf: [String.raw`\alpha'=\frac{\alpha}{m}`, 'Hiệu chỉnh Bonferroni',
      'Chạy m kiểm định cùng lúc thì mỗi kiểm định dùng ngưỡng α/m để xác suất có ít nhất một kết luận sai toàn cục không vượt α.',
      [11, 4, 'Tuần 11 · Mục 4 · So sánh bội']],
    boot: [String.raw`x^*,\ \bar x^*,\ B`, 'Bootstrap (dấu sao *)',
      'Dấu * đánh dấu đại lượng tính trên mẫu bootstrap: rút lại n giá trị có hoàn lại từ chính mẫu gốc. B là số lần lặp. SE* là độ lệch chuẩn của các thống kê bootstrap; bootstrap không sửa được mẫu bị chệch.',
      [10, 'sai số chuẩn bootstrap', 'Tuần 10 · Bootstrap và SE bootstrap']],
    perm: [String.raw`T_{\rm obs}`, 'Kiểm định hoán vị',
      'T_obs là thống kê tính trên dữ liệu thật. Dưới H₀ nhãn nhóm không quan trọng nên gán lại nhãn theo đúng thiết kế; p-value = tỉ lệ cách gán cho thống kê cực đoan bằng hoặc hơn T_obs.',
      [10, 'hai bài toán hoán vị', 'Tuần 10 · Hai bài toán hoán vị']],
    po: [String.raw`Y_i(1),\ Y_i(0)`, 'Kết quả tiềm năng',
      'Yᵢ(1) là kết quả của cá thể i nếu được điều trị, Yᵢ(0) nếu không. Mỗi người chỉ quan sát được một trong hai — đó là bài toán phản thực.',
      [12, 1, 'Tuần 12 · Mục 1 · Kết quả tiềm năng']],
    Ztreat: [String.raw`Z_i\in\{0,1\}`, 'Biến điều trị',
      'Trong các tuần nhân quả, Zᵢ = 1 nếu cá thể i nhận điều trị/can thiệp, Zᵢ = 0 nếu thuộc nhóm đối chứng. (Không phải biến chuẩn tắc Z.)',
      [12, 1, 'Tuần 12 · Mục 1 · Kết quả tiềm năng']],
    tau: [String.raw`\tau`, 'Tau: tác động',
      'τ (tau) là tác động nhân quả Y(1) − Y(0), thường tính trung bình trong một tầng/nhóm.',
      [12, 2, 'Tuần 12 · Mục 2 · ATE, ATT, ATC']],
    ate: [String.raw`ATE,\ ATT,\ ATC`, 'Các tác động trung bình',
      'ATE: trung bình tác động trên toàn quần thể. ATT: chỉ trên nhóm được điều trị. ATC: chỉ trên nhóm đối chứng. ATE = p·ATT + (1 − p)·ATC với p là tỉ lệ được điều trị.',
      [12, 2, 'Tuần 12 · Mục 2 · ATE, ATT, ATC']],
    selbias: [String.raw`E[Y(0)\mid Z=1]-E[Y(0)\mid Z=0]`, 'Chệch chọn',
      'Khác biệt giữa hai nhóm ngay cả khi không ai được điều trị. Hiệu quan sát = tác động thật (ATT) + chệch chọn. Gán ngẫu nhiên làm chệch chọn bằng 0 trong kỳ vọng.',
      [12, 2, 'Tuần 12 · Mục 2 · Phân rã chệch chọn']],
    did: [String.raw`DiD`, 'Sai khác kép (Difference-in-Differences)',
      'Lấy thay đổi trước–sau của nhóm can thiệp trừ thay đổi trước–sau của nhóm đối chứng, giả định hai nhóm có xu hướng song song nếu không can thiệp.',
      [13, 'đoàn hệ vs. bệnh chứng', 'Tuần 13 · DiD và ITS']],
    beta1: [String.raw`\beta_1,\ \rho`, 'Tham số hồi quy và tương quan tổng thể',
      'β₁ là hệ số góc thật của tổng thể (b₁ ước lượng nó); ρ (rho) là tương quan tổng thể (r ước lượng nó). Kiểm định H₀: β₁ = 0 và H₀: ρ = 0 dùng cùng thống kê t với df = n − 2.',
      [14, 1, 'Tuần 14 · Mục 1 · Kiểm định liên hệ tuyến tính']],
    R2: [String.raw`R^2,\ R^2_{adj}`, 'Hệ số xác định',
      'R² là tỉ lệ biến thiên của y được mô hình giải thích (0 đến 1). R² không bao giờ giảm khi thêm biến, nên so mô hình khác số biến dùng R²adj (có phạt số biến).',
      [14, 2, 'Tuần 14 · Mục 2 · R² và RSE']],
    rss: [String.raw`RSS,\ RSE`, 'Tổng bình phương phần dư',
      'RSS = Σeᵢ². RSE = √(RSS/(n − p − 1)) với p là số biến giải thích: độ lớn điển hình của phần dư, cùng đơn vị với y.',
      [14, 2, 'Tuần 14 · Mục 2 · R² và RSE']],
    vif: [String.raw`VIF`, 'Hệ số phóng đại phương sai',
      'VIF đo mức một biến bị các biến khác giải thích (đa cộng tuyến). SE của hệ số bị nhân √VIF; VIF lớn (> 5–10) làm hệ số kém ổn định.',
      [14, 3, 'Tuần 14 · Mục 3 · Đa cộng tuyến (VIF)']],
    gd: [String.raw`b_{\rm new}=b-\eta\,L'(b)`, 'Gradient descent và tốc độ học',
      'η (eta) là tốc độ học: độ dài mỗi bước. Đi ngược hướng đạo hàm L′ của hàm mất mát để giảm sai số dần.',
      [14, 1, 'Tuần 14 · Mục 1 · OLS và Gradient Descent']],
    kfold: [String.raw`k\text{-fold}`, 'Kiểm định chéo k phần',
      'Chia dữ liệu thành k phần bằng nhau; mỗi lượt giữ 1 phần để đánh giá, huấn luyện trên k − 1 phần còn lại, lặp k lượt rồi lấy trung bình sai số.',
      [15, 1, 'Tuần 15 · Mục 1 · Train/Val/Test và k-fold']],
    sigmoid: [String.raw`\sigma(z)=\frac{1}{1+e^{-z}}`, 'Hàm sigmoid (logistic)',
      'Biến một số thực bất kỳ thành xác suất trong (0; 1). Ở tuần 15, σ(·) là hàm sigmoid, không phải độ lệch chuẩn.',
      [15, 2, 'Tuần 15 · Mục 2 · Sigmoid và Odds']],
    odds: [String.raw`\frac{p}{1-p},\ \mathrm{logit}(p),\ OR`, 'Odds, log-odds và tỉ số odds',
      'Odds = p/(1 − p) (ví dụ p = 0,8 → odds 4). logit(p) = ln(odds). OR là hệ số nhân odds; trong logistic, tăng x một đơn vị nhân odds với e^b.',
      [15, 2, 'Tuần 15 · Mục 2 · Sigmoid và Odds']],
    cm: [String.raw`TP,\ FP,\ TN,\ FN`, 'Ma trận nhầm lẫn',
      'Chữ đầu T/F: dự đoán đúng hay sai; chữ sau P/N: mô hình đoán dương hay âm. TP dương thật đoán dương, FP âm thật bị đoán dương (báo nhầm), TN âm đoán âm, FN dương thật bị đoán âm (bỏ sót).',
      [15, 3, 'Tuần 15 · Mục 3 · Ma trận nhầm lẫn']],
    metric: [String.raw`\text{Precision},\ \text{Recall},\ F_1`, 'Các chỉ số phân loại',
      'Precision = TP/(TP + FP): trong các ca đoán dương, bao nhiêu đúng. Recall = TP/(TP + FN): bắt được bao nhiêu ca dương thật. Specificity = TN/(TN + FP). Accuracy = (TP + TN)/n. F₁ = 2PR/(P + R).',
      [15, 3, 'Tuần 15 · Mục 3 · Ngưỡng, F₁']],
    mae: [String.raw`MAE`, 'Sai số tuyệt đối trung bình',
      'MAE = (1/n)Σ|yᵢ − ŷᵢ|: trung bình khoảng cách giữa giá trị thật và dự đoán, cùng đơn vị với y.',
      [15, 1, 'Tuần 15 · Mục 1 · Đánh giá mô hình']],
    div: [String.raw`5\mid x`, 'Chia hết',
      'Ký hiệu a | b (gạch đứng giữa hai số) đọc là "a chia hết b", tức b là bội của a. Ở đây 5 | xᵢ nghĩa là xᵢ là bội của 5. Không nhầm với dấu | trong xác suất có điều kiện.',
      [2, '2.2 bốn ý mô tả', 'Tuần 2 · 2.2 Mô tả phân phối số']]
  };

  // Các câu đọc bảng, đồ thị hoặc khái niệm dùng liên kết của chính câu hỏi.
  const contextual = {
    '3.19': ['Biến phân nhóm', 'Mỗi giá trị của khoa xác định một nhóm sinh viên. Mỗi ô biểu đồ dùng cùng cặp trục để dễ đối chiếu giữa các khoa.'],
    '13.12': ['ITS', 'Chuỗi thời gian ngắt quãng dùng mốc can thiệp để chia chuỗi thành hai giai đoạn. So sánh cả mức và độ dốc của xu hướng.'],
    '1.6': ["X, Y", "X là yếu tố được quan sát, Y là kết quả. So sánh Y giữa các nhóm X cần xét cả những yếu tố khác có thể ảnh hưởng đến hai biến."],
    '1.7': ["Mẫu và tổng thể", "Mẫu là các gia đình tham gia. Tổng thể là nhóm người mà nghiên cứu muốn rút ra kết luận."],
    '1.8': ["Nhóm so sánh", "Nhóm tham gia và nhóm đối chứng có thể khác nhau về động lực ngay từ trước khóa học."],
    '1.9': ["df", "DataFrame là bảng dữ liệu. Mã lớp dùng để nhận diện lớp, dù được lưu bằng số."],
    '1.10': ["shape", "Cặp (r, c) lần lượt cho biết số hàng và số cột của bảng, kể cả các hàng có ô trống."],
    '1.11': ["dtype", "Kiểu lưu trữ của cột. Trong bill_length_mm, mm là đơn vị milimét."],
    '1.12': ["country, year", "Hai cột xác định quốc gia và năm ghi nhận. Một quốc gia có thể xuất hiện ở nhiều hàng."],
    '1.13': ["X, Y", "X là dữ liệu đầu vào đã biết. Y là kết quả cần ước đoán cho sinh viên mới."],
    '2.8': ["hrs1", "Số giờ làm việc tự báo cáo trong một tuần. Mỗi cột histogram gom các giá trị trong một khoảng giờ."],
    '2.10': ["carrier, arr_delay", "carrier là mã hãng bay. arr_delay là số phút đến trễ, giá trị âm nghĩa là đến sớm."],
    '3.2': ["df, species", "df là bảng dữ liệu, species là cột tên loài. Tần số của một loài là số hàng thuộc loài đó."],
    '3.7': ["fill, color", "fill chỉ màu bên trong cột, color chỉ màu đường viền. aes() ánh xạ biến dữ liệu sang thuộc tính hình vẽ."],
    '3.8': ["metro, non-metro", "Hai nhóm quận thuộc và ngoài vùng đô thị. Tần số là số đếm, tần suất là số đếm chia cho quy mô nhóm."],
    '3.10': ["course_grade", "Điểm tổng kết. Chiều cao cột biểu diễn số quan sát trong khoảng điểm tương ứng nếu dùng thang đếm."],
    '3.13': ["x, fill", "x xác định nhóm trên trục ngang. fill phân biệt các lớp bằng màu bên trong cột."],
    '3.16': ["aes, color", "aes() gắn biến với trục hoặc thuộc tính. color quy định màu của điểm."],
    '3.20': ["binwidth", "Độ rộng của một khoảng trên trục điểm. bins là số khoảng chia."],
    '3.21': ["count, density", "count đếm số quan sát trong khoảng. density là mật độ, được chuẩn hóa để tổng diện tích các cột bằng 1 cho từng nhóm."],
    '3.22': ["lm, se", "lm là mô hình tuyến tính. se là tùy chọn hiển thị dải bất định quanh đường khớp."],
    '3.23': ["group", "Các điểm có cùng giá trị group thuộc cùng một chuỗi khi nối đường."],
    '9.14': ["k", "Bước nhảy giữa hai vị trí được chọn liên tiếp. Nếu bắt đầu ở i thì các vị trí sau là i + k, i + 2k, …"],
    '15.4': ["RMSE", "Căn bậc hai của trung bình bình phương sai số dự đoán. RMSE có cùng đơn vị với đại lượng cần dự đoán."],
  };

  const rows = String.raw`
1.1|n
1.2|n weight
1.3|sum xbar weight
1.4|sum n xbar weight
1.5|P setops nA cond
1.14|n
1.15|n xbar
2.1|P setops nA cond
2.2|sum xbar med
2.3|med quart
2.4|quart
2.5|sum abs xbar med
2.6|sum xbar s df
2.7|quart
2.9|n div
2.11|xbar med s lin
2.12|quart
2.13|sum n xbar
2.14|abs s lin
2.15|P setops nA cond
2.16|sum ind
2.17|xbar zscore
3.1|sum xbar
3.3|density
3.4|med
3.5|density
3.6|sum weight
3.9|sum ind
3.11|weight
3.12|P cond
3.14|n
3.15|n
3.17|log
3.18|sum xbar
3.24|med quart
4.1|Sxx slope yhat resid
4.2|slope yhat resid
4.3|ind slope yhat
4.4|r
4.5|xbar ybar r Sxx
4.6|sum slope resid
4.7|r slope yhat
4.8|r
4.9|sum slope yhat resid
4.10|s r slope yhat
4.11|ind slope yhat
4.12|r slope yhat
4.13|xbar ybar s r slope yhat
4.14|sum n slope resid
4.15|ind slope yhat
4.16|slope ovb
4.17|sum n Sxx
4.18|resid Var
4.19|slope R2
5.1|P setops cond
5.2|sum weight P cond total bayes
5.3|fact
5.4|setops nA incl
5.5|incl
5.6|P Omega arr
5.7|P Omega compl cond binom
5.8|setops compl
5.9|P setops nA cond indep
5.10|P setops cond indep
5.11|sum P setops cond indep total
5.12|P cond total bayes
5.13|fact arr
5.14|P compl
5.15|setops nA compl incl
5.16|P setops nA compl cond
5.17|compl
5.18|P pmf
5.19|compl
5.20|sum weight P total
5.21|P cond total bayes
5.22|P compl cond pmf
5.23|P setops incl indep
6.1|P nA pmf cdf
6.2|P binom pmf Bern Bin
6.3|P compl cdf
6.4|P compl cdf
6.5|sum P pmf
6.6|P pmf cdf
6.7|P pmf cdf
6.8|ind P pmf Bern Bin
6.9|P binom pmf Hyper
6.10|binom Bin Hyper Pois
6.11|nmin log P compl Bin ceil
6.12|log P setops compl pmf lambda Pois
6.13|arr
6.14|P pmf cdf
6.15|sum P pmf
6.16|P cdf Bin
6.17|P pmf Bin
6.18|P cond pmf Bin
6.19|compl binom
6.20|Hyper
6.21|log P pmf lambda Pois EX
6.22|P lambda Pois
6.23|log P cond fact pmf lambda Pois
6.24|P pmf lambda Pois
6.25|log P lambda Pois
6.26|log P pmf lambda Pois EX
7.1|EX Var
7.2|log mu P lambda Exp
7.3|sigma Var sqrtn
7.4|Xbar sigma mu EX sqrtn Exp normal CLT
7.5|sigma lin EX Var
7.6|Bin Hyper EX Var
7.7|abs Xbar sigma mu P Var sqrtn cheb eps
7.8|sigma mu EX Var
7.9|EX pdf
7.10|abs sigma mu P cdf eps normal Phi
7.11|P Unif
7.12|abs Xbar mu P cond sqrtn cheb eps CLT SE
7.13|sum EX
7.14|Var
7.15|sigma r Var
7.16|sum sigma Var
7.17|EX
7.18|P cond
7.19|abs sigma mu P cheb
7.20|pdf
7.21|cdf pdf
7.22|EX Var pdf
7.23|log med mu lambda Exp
7.24|sigma mu normal Phi
7.25|sigma mu
7.26|sigma mu P Bin Phi CLT
7.27|Var df chi2
9.1|nmin mu sigma z@0.95 ME ceil
9.2|s t df ME
9.3|xbar sigma mu SE zstar z@0.95 z@0.975
9.4|sigma CI zstar z@0.95 z@0.995 ME
9.5|SE phat
9.6|n
9.7|xbar s sigma mu CLT SE CI zstar z@0.975 ME
9.8|theta mu Var sigma
9.9|SE phat CI zstar z@0.95
9.10|xbar mu CI ME
9.11|nmin p z@0.975 ME ceil
9.12|phat normal CI
9.13|n
9.15|theta mu Var
9.16|theta mu Var n
9.17|Xbar sigma SE
9.18|Xbar mu sigma zscore P Phi SE
9.19|xbar s sigma SE t df
9.20|xbar s sigma mu CI t df
9.21|sigma mu P SE zstar z@0.975
9.22|n sigma CI
9.23|xbar sigma mu SE z@0.95 zalpha alpha
9.24|nmin p z@0.975 ME ceil
9.25|SE phat zstar z@0.975 ME
9.26|phat
9.27|phat n
9.28|SE phat
9.29|xbar s sigma mu CI t df
10.1|sum xbar boot
10.2|CLT SE phat p0 alpha H0 pval Zstat
10.3|H0 pval
10.4|xbar n
10.5|Bin SE phat boot
10.6|SE boot selbias
10.7|cdf Bin p0 alpha H0 pval
10.8|SE boot
10.9|sum binom Hyper phat alpha H0 pval perm
10.10|SE phat p0 alpha H0 pval boot
10.11|xbar binom H0 pval perm
10.12|Hyper H0 pval perm
10.13|P
10.14|P binom Bin phat boot
10.15|cdf boot
10.16|sum s theta SE boot
10.17|ceil alpha boot
10.18|SE boot
10.19|H0 boot perm
10.20|abs cdf Phi p0 H0 pval
10.21|P Bin H0 pval
10.22|H0 pval
10.23|fact binom
10.24|abs xbar binom H0 pval perm
10.25|perm
10.26|H0 pval
10.27|binom
10.28|Xbar sigma SE boot
10.29|med boot
10.30|binom H0 pval perm
11.1|xbar sigma mu mu0 SE alpha H0 Zstat
11.2|sum df alpha H0 chi2 OE
11.3|mu normal t df H0 paired chi2
11.4|weight phat H0 ppool
11.5|xbar s mu SE t df alpha H0 pval tstat delta0 sp
11.6|sigma normal t df tstat paired
11.7|SE phat H0 pval Zstat ppool
11.8|df chi2 OE
11.9|s sigma normal t df H0 pval Ftest
11.10|mu mu0 alpha H0 pval beta
11.11|sum H0 chi2 OE
11.12|sigma alpha H0 beta bonf
11.13|xbar mu H0
11.14|xbar s sigma mu mu0 SE df H0 tstat
11.15|s tstat paired
11.16|s weight df sp
11.17|xbar mu SE df H0 tstat delta0 sp
11.18|xbar sigma mu SE H0 Zstat delta0
11.19|sigma t
11.20|s t df
11.21|abs mu mu0 t alpha H0
11.22|Phi H0 pval ppool
11.23|df
11.24|OE
11.25|sum H0 chi2 OE
11.26|df chi2
11.27|chi2 OE
11.28|Xbar mu normal Phi SE H0 beta
11.29|P alpha H0
11.30|mu alpha H0
11.31|xbar s sigma mu mu0 P Phi CLT SE alpha H0 pval Zstat
11.32|abs P t df pval
11.33|df alpha H0 chi2
11.34|CLT H0 ppool OE
12.1|sum weight P pmf tau ate
12.2|sum weight P cond pmf Ztreat tau ate
12.3|po Ztreat
12.4|Ztreat
12.5|po Ztreat tau ate selbias
12.6|po Ztreat ate selbias
12.7|sum ybar weight P pmf selbias
12.8|po Ztreat
12.9|P Bin
12.10|po
12.11|weight P Ztreat ate
12.12|po Ztreat ate selbias
12.13|ate
12.14|sum po ate
12.15|po ate selbias
12.16|ate
12.17|weight ate
13.1|sum ybar weight tau
13.2|phat
13.3|n
13.4|po
13.5|binom
13.6|SE
13.7|phat
13.8|odds
13.9|po did
13.10|ate
13.11|odds
13.13|n
13.14|phat
13.15|SE
13.16|did
13.17|alpha H0 pval
14.1|slope resid SE df rss
14.2|R2 vif
14.3|ind slope yhat
14.4|slope R2 rss
14.5|r t df alpha H0 tstat beta1
14.6|resid R2 rss gd
14.7|slope SE t df H0 tstat beta1
14.8|yhat resid
14.9|slope df R2 rss
14.10|R2
14.11|ind yhat
14.12|slope pval R2 rss
14.13|slope SE CI t beta1
14.14|gd
14.15|slope resid SE ME rss
14.16|df R2 rss
14.17|SE vif
14.18|slope resid
15.1|sum kfold
15.2|cm metric
15.3|log sigmoid odds
15.5|sum yhat resid rss
15.6|kfold
15.7|sum log sigmoid odds
15.8|log sigmoid odds
15.9|log odds
15.10|cm metric
15.11|cm metric
15.12|metric
15.13|kfold
15.14|sum abs yhat mae
15.15|log odds
15.16|odds
15.17|cm metric
15.18|cm metric
15.19|cm metric
15.20|metric
`;

  const criticalValues = { '0.95': 1.645, '0.975': 1.960, '0.995': 2.576 };
  const vn = (x, digits) => x.toLocaleString('vi-VN', { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: false });

  function quantile(q) {
    const level = Number(q);
    const digits = (String(q).split('.')[1] || '').length;
    const f = x => vn(x, digits);
    const tail = 1 - level;
    const ci = 2 * level - 1;
    let text = `Là số z sao cho P(Z ≤ z) = ${f(level)} với Z ~ N(0, 1): diện tích bên trái bằng ${f(level)}, đuôi phải còn ${f(tail)}. ` +
      `Giá trị ≈ ${vn(criticalValues[q], 3)} (Casio: MENU 7 → Ngược PP TL chuẩn, Vùng = ${f(level)}, σ = 1, μ = 0).`;
    if (ci > 0) text += ` Dùng cho khoảng tin cậy hai phía ${vn(ci * 100, 0)}% (mỗi đuôi để lại ${f(tail)}) hoặc kiểm định một phía với α = ${f(tail)}.`;
    return {
      key: 'z@' + q,
      tex: `z_{${String(q).replace('.', '{,}')}}`,
      name: 'Phân vị chuẩn tắc mức ' + f(level),
      text,
      lesson: { id: '9', heading: 'bảng chọn công thức 3 trường hợp', label: 'Tuần 9 · Bảng chọn công thức z / t' }
    };
  }

  function entry(key) {
    if (key.startsWith('z@')) return quantile(key.slice(2));
    const item = G[key];
    if (!item) return null;
    const [tex, name, text, [week, place, label], formulas] = item;
    const lesson = typeof place === 'number'
      ? { id: String(week), section: place, label }
      : { id: String(week), heading: place, label };
    return { key, tex, name, text, lesson, formulas };
  }

  // Câu nền tảng cho từng ký hiệu. Chỉ hiện khi câu đích ở tuần trước.
  const practice = {
    sum:'1.4', n:'1.2', weight:'1.3', xbar:'1.4', ybar:'4.5', Xbar:'7.4',
    abs:'2.5', med:'2.3', quart:'2.3', log:'3.17', s:'2.14', sigma:'7.3',
    mu:'7.4', mu0:'9.3', Var:'7.1', sqrtn:'7.3', lin:'2.14', ind:'4.3',
    r:'4.4', Sxx:'4.1', slope:'4.1', yhat:'4.2', resid:'4.2', R2:'4.19',
    rss:'4.6', beta1:'4.1', vif:'4.4', gd:'14.14', mae:'4.2',
    P:'5.1', cond:'1.5', setops:'1.5', nA:'1.5', compl:'5.14', binom:'5.7',
    arr:'5.6', fact:'5.3', indep:'5.9', pmf:'6.1', cdf:'6.6', Bin:'6.2',
    Hyper:'6.9', Bern:'6.2', EX:'6.21', pdf:'3.3', density:'2.8',
    zscore:'2.17', normal:'7.10', Phi:'7.24', CLT:'7.4', theta:'7.4',
    SE:'9.17', phat:'9.28', p0:'9.5', CI:'9.3', zstar:'7.24', zalpha:'7.24',
    t:'9.19', df:'9.19', ME:'9.1', ceil:'6.11', nmin:'6.11',
    alpha:'9.23', H0:'10.2', pval:'10.3', Zstat:'10.2', tstat:'9.29',
    Ftest:'7.1', chi2:'7.27', OE:'1.5', ppool:'9.28', sp:'2.14',
    boot:'9.17', perm:'5.7', po:'12.3', ate:'12.13', tau:'12.1',
    selbias:'1.8', odds:'13.11', cm:'1.5', metric:'1.5', kfold:'1.13'
  };

  // Giải thích vai trò trong phép tính, giữ đáp số cho bước chấm bài.
  const roles = {
    '6.11': {
      nmin: 'Số máy ít nhất cần kiểm tra để xác suất phát hiện ít nhất một máy lỗi đạt mức đề yêu cầu.',
      ceil: 'Sau khi giải bất đẳng thức, lấy số máy nguyên nhỏ nhất đạt ngưỡng. Bớt một máy sẽ làm xác suất phát hiện lỗi thấp hơn yêu cầu.'
    },
    '9.1': {
      nmin: 'Đây là số thí sinh ít nhất cần lấy mẫu để ước lượng điểm SAT trung bình với biên sai số tối đa 25 điểm. Mỗi thí sinh đóng góp một quan sát độc lập.',
      mu: 'Đây là điểm SAT trung bình của cả tổng thể mà ta muốn ước lượng. Sau khi lấy mẫu, dùng trung bình mẫu x̄ làm tâm khoảng tin cậy.',
      sigma: 'Điểm của từng người có độ lệch chuẩn 250 điểm. Phương sai là σ² = 62 500 điểm². Lấy trung bình n điểm độc lập làm phương sai giảm còn σ²/n, nên sai số chuẩn của trung bình là 250/√n. Điểm càng phân tán thì cần lấy mẫu càng lớn.',
      'z@0.95': 'Khoảng hai phía giữ 90% ở giữa, còn 10% chia đều cho hai đuôi. Bên trái mốc trên có 90% + 5% = 95% diện tích. Vì vậy tra mức 0,95 được 1,645. Đây chính là z* đề cho. Nhân nó với sai số chuẩn để có biên sai số.',
      ME: 'E là khoảng cách từ tâm đến mỗi đầu khoảng tin cậy. Muốn mỗi bên rộng tối đa 25 điểm, cần 1,645 × 250/√n ≤ 25. Chuyển vế và bình phương để tìm ngưỡng của n.',
      ceil: 'Số quan sát phải là số nguyên. Nếu ngưỡng là 12,2 thì 12 vẫn thiếu, phải lấy 13. Nếu ngưỡng đã nguyên thì giữ nguyên. Kiểm tra lại bằng cách thay n và n − 1 vào công thức sai số.'
    },
    '9.3': {
      'z@0.95': 'Mốc 1,645 để lại 5% bên phải. Nếu lấy đối xứng hai bên thì chỉ giữ được 90% ở giữa.',
      'z@0.975': 'Ở đây cần 95% ở giữa, tức mỗi đuôi 2,5%. Lấy mốc có 97,5% bên trái rồi nhân với 0,75/√20 để được biên sai số.'
    },
    '9.11': {
      nmin: 'Số sinh viên tối thiểu cần khảo sát để biên sai số ước lượng tỉ lệ đi xe buýt không vượt 0,04 ở mức tin cậy 95%.',
      p: 'Chưa có khảo sát thử. Tích p(1 − p) lớn nhất khi p = 0,5. Dùng giá trị đó để tính cỡ mẫu đủ lớn cho cả trường hợp biến động mạnh nhất.'
    },
    '9.22': {
      sigma: 'Độ rộng là 2z*σ/√n. Cả σ và z* đều giữ nguyên nên triệt tiêu khi chia độ rộng mới cho độ rộng cũ. Muốn khoảng hẹp hơn phải tăng n.'
    },
    '9.23': {
      'z@0.95': 'Đây là cận dưới một phía. Dành toàn bộ 5% cho một đuôi, rồi trừ 1,645 lần sai số chuẩn khỏi trung bình mẫu.'
    },
    '9.24': {
      nmin: 'Số người ít nhất cần khảo sát để biên sai số dự kiến không quá 0,03 khi lập kế hoạch với tỉ lệ 0,2.',
      p: 'Dùng 0,2 từ khảo sát thử để ước lượng độ biến động p(1 − p). Cỡ mẫu này phụ thuộc vào tỉ lệ dự kiến.'
    },
    '10.17': {
      ceil: 'Ở đây làm tròn lên để chọn vị trí nguyên trong dãy bootstrap đã sắp xếp. Bắt đầu đếm từ 1 rồi đọc giá trị ở vị trí đó.'
    }
  };

  function explain(id, key) {
    const note = entry(key);
    const week = Number(id.split('.')[0]);
    const role = roles[id]?.[key];
    if (role) note.text = role;
    else if (key === 'sigma' && week === 9) {
      note.text = 'σ đo độ phân tán của từng quan sát. Với n quan sát độc lập cùng phân phối, phương sai của trung bình là σ²/n nên sai số chuẩn là σ/√n. Khi chưa biết σ, ta thường dùng độ lệch chuẩn mẫu s để ước lượng nó.';
    }
    if (id === '6.11' && (key === 'nmin' || key === 'ceil')) note.lesson = null;
    const target = key === 'po' && week === 12 ? '1.6'
      : key === 'ate' && week === 12 ? '1.8'
      : key === 'pval' && week === 10 ? '7.24'
      : key === 'odds' && week === 13 ? '1.5'
      : key === 'did' && week === 13 ? '12.3'
      : key === 'Hyper' && week === 6 ? '5.7'
      : key.startsWith('z@') ? '7.24'
      : key === 'sigma' && week <= 7 ? '2.14'
      : key === 'mu' && week <= 7 ? '1.4'
      : key === 'Var' && week <= 7 ? '2.14'
      : key === 'SE' && week === 9 ? '7.4'
      : key === 'p' || (key === 'phat' && week === 9) ? '1.2'
      : practice[key];
    if (target && Number(target.split('.')[0]) < week) note.practice = target;
    return note;
  }

  const notes = new Map();
  for (const row of rows.trim().split('\n')) {
    if (!row.trim()) continue;
    const [id, keys = ''] = row.split('|');
    notes.set(id.trim(), keys.trim().split(/\s+/).filter(Boolean).map(key => explain(id, key)));
  }
  const earlier = {
    '3.2':'1.12', '3.7':'2.7', '3.8':'2.7', '3.10':'2.8', '3.13':'1.5',
    '3.19':'1.5', '3.20':'2.7', '3.21':'2.7', '3.23':'1.12',
    '9.14':'1.7', '13.12':'4.2', '15.4':'14.4'
  };
  for (const [id, [name, text]] of Object.entries(contextual)) {
    notes.set(id, [{ name, text, practice: earlier[id] }]);
  }
  return notes;
})();
