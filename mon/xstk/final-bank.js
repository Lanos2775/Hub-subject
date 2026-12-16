// Câu luyện tập phỏng theo Problem Set MAT1052. Trộn phương án khi tạo lượt làm.
window.XSTK_FINAL = (() => {
  const bank = [];
  function add(week, exercise, question, answer, hint, principle, ...steps) {
    const choices = Array.isArray(answer) ? answer : null;
    bank.push({ week, exercise, question, choices, answer: choices ? choices[0] : answer,
      hint, principle, steps });
  }

  function code(...args) {
    add(...args);
    bank[bank.length - 1].code = true;
  }

  add(1, 1, 'Trong tháng, 48/2.400 máy A và 21/700 máy B gặp sự cố. Tỉ lệ sự cố của B gấp mấy lần A?', 1.5,
    'Mỗi nhóm có bao nhiêu máy có nguy cơ gặp sự cố?',
    'So sánh rủi ro bằng tỉ số hai tỉ lệ có cùng thời gian theo dõi.',
    'pA = 48/2400 = 0,02 và pB = 21/700 = 0,03.',
    'pB/pA = 0,03/0,02 = 1,5. Tuy có ít máy hỏng hơn, B có tỉ lệ hỏng cao hơn A 50%.');
  add(1, 3, 'Nhiệt độ (°C) của ba bộ pin lần lượt là (10, 14), (20, 20, 20, 20) và (30). Tính nhiệt độ trung bình nếu mỗi bộ pin có trọng số bằng nhau.', 62/3,
    'Đơn vị được cho trọng số bằng nhau là lần đo hay bộ pin?',
    'Các phép đo lặp thuộc cùng một bộ pin. Mỗi pin đóng góp một trung bình.',
    'Ba trung bình là (10 + 14)/2 = 12, 80/4 = 20 và 30.',
    'Trung bình cần tìm là (12 + 20 + 30)/3 = 62/3 ≈ 20,6667 °C.');
  code(1, 9, 'Trong pandas, penguins.shape trả về (344, 8). Điều gì chắc chắn đúng?',
    ['Bảng có 344 hàng và 8 cột', 'Có 344 cá thể độc lập', 'Mỗi cột có đủ 344 giá trị', 'Bảng có 8 hàng và 344 cột'],
    'Thuộc tính shape mô tả cấu trúc hay quá trình thu thập dữ liệu?',
    'Kích thước bảng chỉ mô tả hai trục dữ liệu.',
    'Phần tử thứ nhất đếm hàng, phần tử thứ hai đếm cột. Vậy có 344 hàng và 8 cột.',
    'Muốn đếm cá thể độc lập cần kiểm tra mã cá thể và thiết kế lấy mẫu. Giá trị thiếu vẫn chiếm ô trong bảng.');
  code(1, 8, 'Cột mã lớp có các giá trị 101, 102, 203. df.dtypes báo int64. Xét về thống kê đây là biến gì?',
    ['Định danh', 'Định lượng liên tục', 'Định lượng rời rạc', 'Thứ bậc'],
    'Hiệu giữa hai mã lớp có ý nghĩa gì?',
    'Loại biến phụ thuộc vào ý nghĩa của phép đo.',
    'Các số chỉ định danh lớp. Đổi mã mà giữ nguyên quan hệ cùng lớp sẽ giữ nguyên thông tin.',
    'Không có thứ tự tự nhiên hay khoảng cách có nghĩa. Đây là biến phân loại định danh.');

  add(2, 1, 'Trong 10.000 hồ sơ có 1.495 hồ sơ chung, 3.858 hồ sơ thuê nhà và 362 hồ sơ vừa chung vừa thuê. Biết hồ sơ là hồ sơ chung, tính xác suất thuê nhà.', 362/1495,
    'Sau khi biết điều kiện, tập hồ sơ nào còn được xét?',
    'Xác suất có điều kiện là tỉ lệ của phần giao trong nhóm đã biết.',
    'Gọi C là hồ sơ chung, T là thuê nhà. Có 1.495 hồ sơ thuộc C, trong đó 362 thuộc T.',
    'P(T | C) = n(T ∩ C)/n(C) = 362/1495 ≈ 0,2421. Dùng 3.858 làm mẫu số sẽ đảo chiều điều kiện.');
  add(2, 3, 'Điểm đã sắp tăng là 57, 66, 69, 71, 72, 73, 74, 77, 78, 78, 79, 79, 81, 81, 82, 83, 83, 88, 89, 94. Dùng trung vị của từng nửa để tính khoảng tứ phân vị.', 10,
    'Hai vị trí nào nằm giữa mỗi nửa gồm 10 điểm?',
    'IQR đo độ rộng của phần giữa phân phối.',
    'Q₁ = (72 + 73)/2 = 72,5. Q₃ = (82 + 83)/2 = 82,5.',
    'IQR = Q₃ − Q₁ = 10 điểm. Hai hàng rào là 57,5 và 97,5 nên 57 là ngoại lệ theo quy tắc 1,5 IQR.');
  code(2, 5, 'Trong pandas, s chứa các giá trị 2, NaN, 4, 6. s.dropna().std() cho kết quả nào?',
    ['2', '√(8/3)', '4', 'NaN'],
    'Sau khi loại giá trị thiếu, mẫu có bao nhiêu bậc tự do?',
    'Series.std() mặc định tính độ lệch chuẩn mẫu với ddof = 1.',
    'Còn n = 3 số có trung bình 4. Tổng bình phương độ lệch là 4 + 0 + 4 = 8.',
    's² = 8/(3 − 1) = 4 nên s = 2.');
  code(2, 8, 'Muốn so sánh tỉ lệ trễ theo hãng trên các chuyến biết cả hãng lẫn độ trễ. Trong pandas, nên lọc bảng flights thế nào trước khi tính?',
    ['flights.dropna(subset=["carrier", "arr_delay"])', 'flights.fillna(0)', 'flights.dropna(subset=["carrier"])', 'flights.dropna(axis=1)'],
    'Hai trường nào cần có để xác định nhóm và trạng thái trễ?',
    'Mẫu số của mỗi hãng gồm các chuyến xác định được trạng thái trễ.',
    'Thiếu carrier thì không gán được hãng. Thiếu arr_delay thì không biết chuyến có trễ hay không.',
    'Dùng dropna với subset gồm hai cột trên để loại hàng thiếu ít nhất một trường cần thiết. Điền 0 sẽ coi chuyến chưa rõ là đúng giờ.');

  code(3, 1, 'Bốn dòng Gentoo trong df có body_mass_g lần lượt là 4500, 5700, 4450, 5700. Tính df.loc[df["species"] == "Gentoo", "body_mass_g"].mean() theo gam.', 5087.5,
    'Sau bước lọc, hai cá thể trùng khối lượng được tính mấy lần?',
    'Lọc giữ từng quan sát thỏa điều kiện rồi tính trung bình trên cột đã chọn.',
    'Bốn dòng Gentoo đóng góp 4500 + 5700 + 4450 + 5700 = 20350 g.',
    'Trung bình là 20350/4 = 5087,5 g.');
  code(3, 1, 'Mỗi hàng là một cá thể có species hợp lệ. Lệnh pandas nào đếm số hàng theo loài kể cả khi body_mass_g bị thiếu?',
    ['df.groupby("species").size()', 'df.groupby("species")["body_mass_g"].count()', 'df["species"].nunique()', 'df.groupby("species")["body_mass_g"].mean()'],
    'Đếm hàng trong nhóm khác đếm số khối lượng quan sát được ở đâu?',
    'Khóa nhóm xác định các hàng cùng loài. Phép tổng hợp quyết định đại lượng được đếm.',
    'groupby("species") chia bảng theo loài. size() trả về số hàng mỗi nhóm.',
    'count() trên cột khối lượng bỏ qua giá trị thiếu nên có thể đếm hụt.');
  add(3, 2, 'Trong 342 cá thể, 94 con nặng từ 3,5 đến dưới 4 kg. Histogram có tổng diện tích bằng 1. Tính chiều cao cột này theo kg⁻¹.', 94/171,
    'Đại lượng nào trên histogram mật độ biểu diễn tỉ lệ quan sát?',
    'Diện tích cột bằng tần suất tương đối.',
    'Độ rộng là 4 − 3,5 = 0,5 kg. Diện tích là 94/342.',
    'Chiều cao = (94/342)/0,5 = 94/171 ≈ 0,5497 kg⁻¹.');
  add(3, 3, 'Hai mẫu cùng kích thước có số quan sát bằng nhau trong từng khoảng của cùng một histogram. Kết luận nào bắt buộc đúng?',
    ['Tần suất từng khoảng giống nhau', 'Hai trung bình bằng nhau', 'Hai trung vị bằng nhau', 'Hai giá trị lớn nhất bằng nhau'],
    'Có thể dịch một điểm trong cùng khoảng mà không làm đổi biểu đồ không?',
    'Histogram chỉ giữ thông tin gộp theo khoảng.',
    'Với mỗi khoảng k, hai mẫu cùng n và cùng số đếm nₖ nên cùng nₖ/n.',
    'Ví dụ hai mẫu (1, 2) và (3, 4) cùng nằm trong khoảng [0, 5) nhưng khác trung bình, trung vị và cực đại.');

  add(4, 2, 'Bốn cặp (điểm món ăn, giá USD) là (22,43), (20,32), (20,34), (22,39). Tính hệ số góc hồi quy giá theo điểm, có hệ số chặn.', 4,
    'Hệ số góc bình phương tối thiểu dùng những tổng độ lệch nào?',
    'Đường hồi quy tối thiểu hóa tổng bình phương phần dư.',
    'Trung bình x là 21, trung bình y là 37. Độ lệch x là (1, −1, −1, 1), độ lệch y là (6, −5, −3, 2).',
    'Sxx = 4 và Sxy = 6 + 5 + 3 + 2 = 16. Hệ số góc b = Sxy/Sxx = 4 USD/điểm.',
    'Hệ số chặn a = 37 − 4 × 21 = −47. Đường ước lượng là ŷ = −47 + 4x.');
  add(4, 2, 'Một nhà hàng có điểm 22, giá thực tế 39 USD. Với ŷ = −47 + 4x, tính phần dư theo USD.', -2,
    'Phần dư dương ứng với điểm nằm phía nào của đường hồi quy?',
    'Phần dư là độ lệch có dấu của quan sát so với giá trị khớp.',
    'Thế x = 22, được ŷ = −47 + 88 = 41 USD.',
    'e = y − ŷ = 39 − 41 = −2 USD. Mô hình dự đoán cao hơn thực tế 2 USD.');
  add(4, 5, 'Khối lượng dự đoán (g) bằng 197,96 + 0,72V − 184,05D, với D = 1 cho bìa mềm, D = 0 cho bìa cứng. Giữ cùng thể tích V, kết luận nào đúng?',
    ['Bìa mềm nhẹ hơn 184,05 g theo mô hình', 'Bìa mềm nặng hơn 184,05 g theo mô hình', 'Bìa mềm nhẹ hơn 0,72 g theo mô hình', 'Hai loại có hệ số góc khác nhau'],
    'Khi trừ hai dự đoán cùng thể tích, số hạng nào còn lại?',
    'Biến chỉ báo xuất hiện dưới dạng cộng nên chỉ làm đổi hệ số chặn.',
    'Bìa cứng có dự đoán 197,96 + 0,72V. Bìa mềm có dự đoán 13,91 + 0,72V.',
    'Hiệu mềm trừ cứng là −184,05 g với mọi V. Đây là chênh lệch dự đoán có điều kiện.');
  add(4, 1, 'Nếu đổi chiều dài mỏ từ mm sang cm và giữ nguyên chiều dài cánh, hệ số tương quan Pearson r của hai biến không hằng thay đổi thế nào?',
    ['Giữ nguyên', 'Chia 10', 'Nhân 10', 'Đổi dấu'],
    'Phép đổi đơn vị tác động ra sao lên tử và mẫu của r?',
    'Tương quan là hiệp phương sai đã chuẩn hóa.',
    'Đặt X′ = X/10. Khi đó cov(X′,Y) = cov(X,Y)/10 và sX′ = sX/10.',
    'Trong r′ = cov(X′,Y)/(sX′ sY), hai hệ số 1/10 triệt tiêu nên r′ = r.');

  add(5, 12, 'Bình có 6 bi trắng và 9 bi đen. Rút ngẫu nhiên 4 lần không hoàn lại. Tính xác suất được đúng thứ tự trắng, trắng, đen, đen.', 6/91,
    'Sau mỗi lần rút, số bi từng màu còn lại thay đổi thế nào?',
    'Dùng quy tắc nhân các xác suất có điều kiện cho một thứ tự cố định.',
    'Hai lần đầu có xác suất 6/15 và 5/14. Sau đó còn 9 bi đen trong 13 viên.',
    'P(TTĐĐ) = (6/15)(5/14)(9/13)(8/12) = 6/91 ≈ 0,0659. Chỉ có một thứ tự được yêu cầu.');
  add(5, 24, 'Chọn đều một trong ba đồng xu có xác suất ngửa lần lượt 1, 1/2, 3/4. Tung một lần được ngửa. Xác suất đã chọn đồng hai mặt ngửa là bao nhiêu?', 4/9,
    'Khi đã biết kết quả tung, xác suất chọn xu cần được cập nhật bằng định lý nào?',
    'Bayes đảo chiều điều kiện qua xác suất toàn phần của bằng chứng.',
    'Gọi N là ngửa, A là chọn xu hai mặt ngửa. P(N) = (1 + 1/2 + 3/4)/3 = 3/4.',
    'P(A | N) = P(N | A)P(A)/P(N) = (1 × 1/3)/(3/4) = 4/9.');
  add(5, 13, 'Gieo ba xúc xắc cân đối độc lập, phân biệt theo màu. Biết ba số đôi một khác nhau. Xác suất xanh < vàng < đỏ là bao nhiêu?',
    ['1/6', '1/3', '5/9', '1/216'],
    'Sau khi loại các trường hợp bằng nhau, các thứ tự màu có đối xứng không?',
    'Với ba giá trị khác nhau, mọi cách gán chúng cho ba màu đều đồng khả năng.',
    'Mỗi bộ ba giá trị có 3! = 6 phép gán.',
    'Chỉ một phép gán cho thứ tự tăng theo xanh, vàng, đỏ. Xác suất có điều kiện bằng 1/6.');
  add(5, 1, 'Thiết bị có hai trạng thái bảo hành và ba mức hỏng. Xét đủ sáu tổ hợp. Có bao nhiêu tổ hợp hết bảo hành hoặc hỏng nặng (kể cả cả hai)?',
    ['4', '5', '1', '3'],
    'Tổ hợp nào bị đếm hai lần khi cộng hai số đếm?',
    'Quy tắc cộng cho hợp hai tập phải loại phần giao bị đếm lặp.',
    'Hết bảo hành có 3 mức hỏng. Hỏng nặng có 2 trạng thái bảo hành.',
    'Có 1 tổ hợp thỏa cả hai, nên số cần tìm là 3 + 2 − 1 = 4.');

  add(6, 2, 'Rút đều một thẻ trong bốn thẻ ghi 0, 1, 1, 6. Gọi X là số trên thẻ. Tính Fₓ(1).', 3/4,
    'Hàm phân phối tại một điểm có tính khối xác suất ngay tại điểm đó không?',
    'Fₓ(t) là tổng khối xác suất trên các giá trị không vượt quá t.',
    'P(X = 0) = 1/4 và P(X = 1) = 2/4 vì có hai thẻ ghi 1.',
    'Fₓ(1) = P(X ≤ 1) = 1/4 + 2/4 = 3/4.');
  add(6, 12, 'Đoán độc lập 20 câu, mỗi câu chọn đều một trong bốn phương án với một đáp án đúng. Tính xác suất trả lời đúng chính xác 8 câu.', 125970*(1/4)**8*(3/4)**12,
    'Có bao nhiêu cách chọn vị trí các câu đúng?',
    'Số lần thành công trong 20 phép thử Bernoulli độc lập cùng xác suất là biến nhị thức.',
    'Đặt X là số câu đúng. X có phân phối B(20, 1/4). Mỗi cấu hình 8 đúng và 12 sai có xác suất (1/4)⁸(3/4)¹².',
    'Có C(20,8) = 125970 cấu hình. Do đó P(X = 8) = 125970 × (1/4)⁸(3/4)¹² ≈ 0,0609.');
  add(6, 14, 'Máy bay có 120 ghế, bán 125 vé. Mỗi khách vắng mặt độc lập với xác suất 0,1. X đếm khách đến. Biến cố còn ít nhất một ghế trống là gì?',
    ['X ≤ 119', 'X ≤ 120', 'X ≥ 121', 'X = 120'],
    'Nếu đúng 120 khách đến thì còn mấy ghế?',
    'Biến đếm nhận giá trị nguyên và số ghế trống phụ thuộc sức chứa.',
    'X có phân phối B(125, 0,9). Để còn ghế cần 120 − X ≥ 1.',
    'Suy ra X ≤ 119, tương đương ít nhất 6 người vắng mặt.');
  add(6, 15, 'Cần 100 linh kiện tốt, dự trữ 102 linh kiện có xác suất lỗi độc lập 0,02 mỗi chiếc. Gọi D là số lỗi. Biểu thức nào là xác suất đủ hàng?',
    ['P(D ≤ 2)', 'P(D = 2)', 'P(D < 2)', 'P(D ≥ 2)'],
    'Có thể chịu tối đa bao nhiêu linh kiện hỏng?',
    'Số linh kiện tốt là phần bù của số lỗi trong lô.',
    'D có phân phối B(102, 0,02). Điều kiện đủ hàng là 102 − D ≥ 100.',
    'Suy ra D ≤ 2. Cần cộng xác suất của cả ba trường hợp 0, 1 và 2 lỗi.');

  add(7, 1, 'X nhận đều các giá trị 0, 1, 2, 3, 4. Tính Var(X).', 2,
    'Cần hai mômen nào để tính phương sai?',
    'Phương sai là trung bình bình phương độ lệch quanh kỳ vọng.',
    'E(X) = (0 + 1 + 2 + 3 + 4)/5 = 2. E(X²) = (0 + 1 + 4 + 9 + 16)/5 = 6.',
    'Var(X) = E(X²) − [E(X)]² = 6 − 4 = 2.');
  add(7, 25, 'Thời gian chờ X có phân phối mũ, trung bình 10 phút. Biết khách đã chờ 10 phút, tính xác suất phải chờ thêm hơn 5 phút.', Math.exp(-0.5),
    'Đuôi phân phối mũ có tính chất gì khi biết đã vượt một mốc thời gian?',
    'Thời gian còn lại của phân phối mũ có tính không nhớ.',
    'Tốc độ λ = 1/10 mỗi phút. Với t ≥ 0, P(X > t) = exp(−t/10).',
    'P(X > 15 | X > 10) = exp(−1,5)/exp(−1) = exp(−0,5) ≈ 0,6065.');
  add(7, 27, 'Dùng nối tiếp 25 linh kiện có tuổi thọ độc lập, cùng trung bình 100 giờ và độ lệch chuẩn 30 giờ. Độ lệch chuẩn của tổng tuổi thọ bằng bao nhiêu?',
    ['150 giờ', '750 giờ', '6 giờ', '30 giờ'],
    'Với các biến độc lập, đại lượng phân tán nào cộng được?',
    'Phương sai của tổng bằng tổng các phương sai khi các biến độc lập.',
    'Gọi S là tổng tuổi thọ. Var(S) = 25 × 30² = 22500 giờ².',
    'SD(S) = √22500 = 150 giờ. Giá trị 6 giờ là độ lệch chuẩn của trung bình mẫu.');
  add(7, 26, 'Khoảng cách đến trường độc lập cùng phân phối mũ, trung bình 5 km. Với mẫu 100 sinh viên, xấp xỉ chuẩn nào phù hợp cho trung bình mẫu?',
    ['Trung bình 5, độ lệch chuẩn 0,5', 'Trung bình 5, độ lệch chuẩn 5', 'Trung bình 500, độ lệch chuẩn 50', 'Trung bình 0,5, độ lệch chuẩn 0,05'],
    'Định lý giới hạn trung tâm áp dụng cho thống kê nào trong đề?',
    'Trung bình của nhiều biến độc lập cùng phân phối có phương sai hữu hạn được xấp xỉ bằng phân phối chuẩn.',
    'Phân phối mũ có σ = μ = 5 km. Trung bình mẫu có kỳ vọng 5 km.',
    'Sai số chuẩn là σ/√n = 5/10 = 0,5 km. Vậy phân phối xấp xỉ là N(5, 0,5²).');

  add(9, 8, 'Điểm SAT có σ = 250. Dùng khoảng tin cậy chuẩn 90% với z* = 1,645. Cần ít nhất bao nhiêu quan sát độc lập để biên sai số không quá 25 điểm?', 271,
    'Khi giải bất đẳng thức cho cỡ mẫu, cần làm tròn về phía nào?',
    'Biên sai số của khoảng chuẩn khi biết σ là E = z*σ/√n.',
    'Điều kiện 1,645 × 250/√n ≤ 25 tương đương n ≥ (1,645 × 250/25)² = 270,6025.',
    'Cỡ mẫu là số nguyên nên giá trị nhỏ nhất thỏa điều kiện là 271.');
  add(9, 9, 'Khoảng tin cậy t hai phía 95% cho trung bình là (18,985 và 21,015), n = 36. Lấy t* = 2,03. Tính độ lệch chuẩn mẫu.', 3,
    'Độ rộng toàn khoảng gấp mấy lần biên sai số?',
    'Khoảng t đối xứng quanh trung bình mẫu với nửa độ rộng t*s/√n.',
    'Trung điểm bằng 20. Biên sai số E = (21,015 − 18,985)/2 = 1,015.',
    'Với 35 bậc tự do, s = E√n/t* = 1,015 × 6/2,03 = 3.');
  add(9, 5, 'Tổng thể chuẩn có σ = 0,75 đã biết. Mẫu ngẫu nhiên n = 20 có trung bình 4,85. Khoảng tin cậy hai phía 95% cho μ là gì?',
    ['4,85 ± 1,96 × 0,75/√20', '4,85 ± 1,96 × 0,75/20', '4,85 ± 1,645 × 0,75/√20', '4,85 ± 1,96 × 0,75'],
    'Đề cho độ lệch chuẩn của tổng thể hay của trung bình mẫu?',
    'Biết σ và tổng thể chuẩn nên dùng phân vị chuẩn cho trung bình mẫu.',
    'Mỗi đuôi chiếm 0,025. Phân vị z₀,₉₇₅ = 1,96 và SE = 0,75/√20.',
    'Khoảng là 4,85 ± 1,96 × 0,75/√20, xấp xỉ từ 4,5213 đến 5,1787.');
  add(9, 8, 'Giữ nguyên σ và biên sai số mục tiêu. Khi tăng độ tin cậy từ 90% lên 99%, vì sao cỡ mẫu yêu cầu trong bài SAT tăng?',
    ['Phân vị tới hạn tăng', 'Độ lệch chuẩn tổng thể tăng', 'Sai số chuẩn phải tăng', 'Trung bình mẫu tăng'],
    'Thành phần nào của biên sai số phụ thuộc mức tin cậy?',
    'Cỡ mẫu yêu cầu trước làm tròn tỉ lệ với bình phương phân vị tới hạn.',
    'Với hai phía, z* tăng từ khoảng 1,645 lên 2,576.',
    'Vì n ≥ (z*σ/E)², cần tăng n để bù mức tăng của z*.');

  add(10, 1, 'Thời gian khởi động theo vị trí 1–4 là 8, 10, 12, 14 giây. Mẫu bootstrap rút được các vị trí (1, 1, 3, 4). Tính trung bình mẫu này theo giây.', 10.5,
    'Vị trí lặp lại đại diện cho bao nhiêu lượt lấy mẫu?',
    'Bootstrap lấy mẫu có hoàn lại từ phân phối thực nghiệm.',
    'Tra lần lượt các vị trí được (8, 8, 12, 14). Vị trí 2 vắng mặt.',
    'Trung bình bootstrap = (8 + 8 + 12 + 14)/4 = 10,5 giây.');
  add(10, 5, 'Nhận dạng đúng 84/120 tín hiệu độc lập. Kiểm định H₀: p = 0,6 với H₁: p > 0,6 ở mức 5%. Tính Z không hiệu chỉnh liên tục.', Math.sqrt(5),
    'Phân phối tham chiếu của thống kê kiểm định được xây dựng dưới giả thuyết nào?',
    'Kiểm định một tỉ lệ dùng sai số chuẩn dưới H₀.',
    'Dưới H₀, K có phân phối B(120, 0,6). Hai số kỳ vọng là 72 và 48, đều ≥ 10 nên dùng xấp xỉ chuẩn.',
    'p̂ = 84/120 = 0,7. SE₀ = √(0,6 × 0,4/120) = √0,002. Z = (0,7 − 0,6)/√0,002 ≈ 2,2361.',
    'Giá trị p một phía ≈ 0,0127 < 0,05. Bác bỏ H₀, có bằng chứng tỉ lệ nhận dạng đúng vượt 60%.');
  add(10, 9, 'Dưới H₀, 286 trong 10.000 lần mô phỏng cho kết quả ít nhất cực đoan như quan sát. Diễn giải đúng là gì?',
    ['Ước lượng giá trị p bằng 0,0286', 'Xác suất H₀ đúng là 0,0286', 'Xác suất H₁ đúng là 0,9714', 'Xác suất sai lầm loại II là 0,0286'],
    'Mô phỏng đang giả sử điều gì đúng?',
    'Giá trị p là xác suất đuôi khi giả sử H₀ đúng.',
    'Tần suất thực nghiệm của vùng ít nhất cực đoan bằng 286/10000 = 0,0286.',
    'Đây là ước lượng xác suất đuôi dưới H₀. Muốn suy ra xác suất hậu nghiệm của H₀ cần thêm mô hình và xác suất tiên nghiệm.');
  add(10, 1, 'Từ bốn giá trị khác nhau, nếu mỗi lần lấy đủ bốn giá trị không hoàn lại thì phân phối các trung bình thu được có đặc điểm gì?',
    ['Độ lệch chuẩn bằng 0', 'Có bốn trung bình khác nhau', 'Trung bình luôn tăng', 'Phương sai bằng phương sai của bốn giá trị gốc'],
    'Phép đổi thứ tự các số có làm thay đổi tổng không?',
    'Lấy hết một tập không hoàn lại chỉ hoán đổi vị trí.',
    'Mọi lượt đều có cùng tổng và cùng cỡ mẫu 4, nên cùng trung bình.',
    'Mọi độ lệch của các trung bình đều bằng 0. Cách này không tái tạo được biến thiên lấy mẫu.');

  add(11, 1, 'Mẫu ngẫu nhiên gồm 16 quan sát chuẩn có trung bình 94,32 và σ tổng thể đã biết bằng 1,20. Kiểm định H₀: μ = 95 so với H₁: μ ≠ 95 ở mức 1%. Tính Z có dấu.', -0.68/0.3,
    'Thống kê chuẩn hóa lấy hiệu theo thứ tự nào?',
    'Biết σ nên dùng kiểm định Z hai phía cho trung bình.',
    'SE = 1,20/√16 = 0,30. Z = (94,32 − 95)/0,30 ≈ −2,2667.',
    'Ở mức 1%, bác bỏ khi |Z| > 2,576. Vì 2,2667 < 2,576, chưa đủ bằng chứng kết luận μ khác 95.');
  add(11, 11, 'Gieo độc lập một xúc xắc 600 lần. Tần số sáu mặt là 106, 92, 97, 105, 88, 112. Tính thống kê χ² kiểm định xúc xắc cân đối ở mức 5%.', 4.22,
    'Dưới giả thuyết cân đối, mỗi mặt có tần số kỳ vọng bao nhiêu?',
    'Kiểm định độ phù hợp so sánh tần số quan sát với tần số kỳ vọng.',
    'H₀: mọi pᵢ = 1/6. H₁: có ít nhất một pᵢ khác 1/6. Mỗi Eᵢ = 600/6 = 100 ≥ 5.',
    'χ² = Σ(Oᵢ − Eᵢ)²/Eᵢ = (36 + 64 + 9 + 25 + 144 + 144)/100 = 4,22.',
    'Có 6 − 1 = 5 bậc tự do. Vì 4,22 < 11,070, chưa đủ bằng chứng bác bỏ giả thuyết cân đối.');
  add(11, 7, 'Ghi giá của cùng 12 mặt hàng ở hai siêu thị. Các cặp độc lập và hiệu giá có phân phối chuẩn với phương sai chưa biết. Dùng kiểm định nào để so sánh giá trung bình?',
    ['t ghép cặp, 11 bậc tự do', 't độc lập, 22 bậc tự do', 'χ² độc lập', 'Z hai tỉ lệ'],
    'Hai mức giá của cùng một mặt hàng có tạo thành một cặp không?',
    'Ghép theo mặt hàng giúp so sánh trên cùng đơn vị.',
    'Đặt dᵢ = Aᵢ − Bᵢ. Kiểm định H₀: μd = 0 so với H₁: μd ≠ 0 trên 12 hiệu.',
    'Thống kê t = d̄/(sd/√12) theo phân phối t với 12 − 1 = 11 bậc tự do dưới H₀.');
  add(11, 9, 'Hai mẫu độc lập có 120/500 người thích công thức cũ và 300/1000 thích công thức mới. Khi kiểm định hai tỉ lệ bằng nhau, ước lượng gộp là bao nhiêu?',
    ['0,28', '0,27', '0,24', '0,30'],
    'Hai nhóm đóng góp số quan sát như nhau không?',
    'Dưới H₀ hai nhóm có cùng xác suất thành công.',
    'Tổng số người thích là 120 + 300 = 420. Tổng số người thử là 500 + 1000 = 1500.',
    'p̂ gộp = 420/1500 = 0,28. Lấy trung bình đơn giản hai tỉ lệ sẽ cho sai trọng số.');

  add(12, 16, 'Ba tầng A, B, C có tác động lần lượt +4, +1, −3 và tỉ trọng toàn bộ 0,50, 0,30, 0,20. Giả sử đủ điều kiện nhận diện. Tính ATE.', 1.7,
    'ATE lấy trung bình trên quần thể đích nào?',
    'ATE là kỳ vọng tác động cá thể trên toàn bộ quần thể.',
    'Chuẩn hóa tác động từng tầng theo P(X = x). Các trọng số cộng lại bằng 1.',
    'ATE = 4 × 0,50 + 1 × 0,30 − 3 × 0,20 = 2 + 0,3 − 0,6 = 1,7.');
  add(12, 16, 'Tác động theo ba tầng là +4, +1, −3. Trong nhóm điều trị, tỉ trọng các tầng là 0,70, 0,20, 0,10. Giả sử có thể dùng các tác động theo tầng này cho nhóm điều trị. Tính ATT.', 2.7,
    'Trong ATT, kỳ vọng được lấy có điều kiện theo biến nào?',
    'ATT là tác động trung bình trên những người đã điều trị.',
    'Dùng trọng số P(X = x | Z = 1) tương ứng với từng tầng.',
    'ATT = 4 × 0,70 + 1 × 0,20 − 3 × 0,10 = 2,8 + 0,2 − 0,3 = 2,7.');
  add(12, 20, 'Bệnh nhân M dùng thuốc mới (Z = 1), sau ba tháng có huyết áp 128 mmHg. Nếu giả định nhất quán đúng, ta biết gì?',
    ['Yₘ(1) = 128, Yₘ(0) chưa quan sát được', 'Yₘ(0) = 128', 'Tác động bằng 128', 'Tác động bằng 0'],
    'Kết quả tiềm năng nào ứng với điều trị thực nhận?',
    'Nhất quán liên hệ kết quả quan sát với kết quả tiềm năng dưới điều trị thực nhận.',
    'Với Z = 1, Y quan sát = Yₘ(1) = 128 mmHg.',
    'Yₘ(0) là phản thực. Chỉ từ phép đo này chưa xác định được Yₘ(1) − Yₘ(0).');
  add(12, '23 · bệnh nhân', 'Trong tầng trên 80 tuổi có 25 bệnh nhân, tất cả dùng thuốc cũ. Trở ngại trực tiếp khi so sánh hai thuốc trong tầng này là gì?',
    ['Thiếu độ chồng lấp trong mẫu', 'Chắc chắn có tác động bằng 0', 'Chắc chắn có nhiễu chưa đo', 'Cỡ mẫu hai nhóm bằng nhau'],
    'Trong tầng này có thể tính được cả hai trung bình nhóm không?',
    'So sánh trực tiếp trong tầng đòi hỏi có quan sát ở cả hai mức điều trị.',
    'Tỉ lệ dùng thuốc mới quan sát được là 0/25 = 0. Không thể tính trung bình nhóm thuốc mới.',
    'Thiếu chồng lấp trong mẫu. Dữ liệu này chưa chứng minh xác suất điều trị trong tổng thể bằng 0.');

  add(13, 10, 'Ba khối có 30, 50, 20 sinh viên. Điểm trung bình mới/cũ tương ứng là 78/72, 72/68, 60/62. Tính tác động mới trừ cũ theo trọng số quy mô khối.', 3.4,
    'Cần lấy hiệu trong từng khối hay gộp tất cả trước?',
    'Trong thiết kế phân khối, ước lượng tác động riêng rồi chuẩn hóa theo quy mô từng khối.',
    'Các hiệu là 78 − 72 = 6, 72 − 68 = 4 và 60 − 62 = −2.',
    'Có 100 sinh viên. Hiệu chung = (30 × 6 + 50 × 4 − 20 × 2)/100 = 3,4 điểm.');
  add(13, 14, 'Thí nghiệm A/B có 90/1200 chuyển đổi ở A và 126/1200 ở B. Tính chênh lệch B trừ A theo điểm phần trăm.', 3,
    'Chênh lệch tuyệt đối và mức tăng tương đối dùng mẫu số nào?',
    'Điểm phần trăm đo hiệu trực tiếp giữa hai tỉ lệ đã biểu diễn theo phần trăm.',
    'p̂A = 90/1200 = 7,5% và p̂B = 126/1200 = 10,5%.',
    'Hiệu bằng 10,5 − 7,5 = 3 điểm phần trăm. Mức tăng tương đối là 3/7,5 = 40%.');
  add(13, 11, 'Sáu lớp, mỗi lớp 25 sinh viên. Chọn ngẫu nhiên ba lớp dùng phương pháp mới, còn lại dùng phương pháp cũ. Có bao nhiêu đơn vị được phân nhóm ngẫu nhiên?',
    ['6', '150', '3', '25'],
    'Quyết định điều trị được đưa ra riêng cho ai?',
    'Đơn vị thí nghiệm là đơn vị được gán phương pháp.',
    'Mỗi lớp nhận chung một phương pháp. Có 3 lớp mới và 3 lớp cũ.',
    'Có 6 đơn vị phân nhóm. 150 sinh viên là các đơn vị quan sát nằm trong 6 cụm.');
  add(13, 2, 'Thử nghiệm trên tình nguyện viên, gán phương pháp hoàn toàn ngẫu nhiên, tuân thủ đầy đủ và không có can thiệp chéo. Điều gì được hỗ trợ trực tiếp?',
    ['So sánh nhân quả trong mẫu', 'Mẫu đại diện cho mọi sinh viên', 'Hai nhóm chắc chắn giống hệt nhau', 'Không còn sai số ngẫu nhiên'],
    'Chọn người vào mẫu và phân phương pháp cho họ giải quyết hai vấn đề nào?',
    'Gán ngẫu nhiên hỗ trợ hiệu lực nội tại.',
    'Trong mẫu, cơ chế gán độc lập với kết quả tiềm năng nên chênh lệch trung bình ước lượng không chệch tác động trung bình mẫu.',
    'Người tham gia tự nguyện nên muốn suy rộng ra mọi sinh viên cần thêm giả định về tính đại diện.');

  add(14, 5, 'Hồi quy đơn có hệ số chặn, n = 32 và RSS = 60. Tính sai số chuẩn phần dư RSE.', Math.sqrt(2),
    'Mô hình đã ước lượng bao nhiêu hệ số từ mẫu?',
    'RSE ước lượng độ lệch chuẩn của sai số bằng căn của trung bình bình phương phần dư theo bậc tự do.',
    'Ước lượng hệ số chặn và hệ số góc nên còn 32 − 2 = 30 bậc tự do.',
    'RSE = √(RSS/30) = √(60/30) = √2 ≈ 1,4142 theo đơn vị của biến đáp ứng.');
  add(14, 8, 'Hồi quy x₁ theo các biến giải thích còn lại cho R² = 0,84. Tính VIF của x₁.', 6.25,
    'Phần biến thiên nào của x₁ chưa được các biến khác giải thích?',
    'VIF đo mức phóng đại phương sai ước lượng hệ số do quan hệ tuyến tính giữa các biến giải thích.',
    'Phần chưa giải thích của hồi quy phụ là 1 − 0,84 = 0,16.',
    'VIF₁ = 1/0,16 = 6,25. Giá trị vượt ngưỡng kinh nghiệm 5 nên cần xem xét đa cộng tuyến.');
  add(14, 14, 'Cho ŷ = 20 + 4x + 6D + 1,5xD. Với D = 1, đường dự đoán là gì?',
    ['26 + 5,5x', '26 + 4x', '20 + 5,5x', '27,5 + 4x'],
    'Khi thay D, những hạng tử nào chứa x?',
    'Tương tác giữa biến định lượng và biến chỉ báo cho phép hệ số góc thay đổi theo nhóm.',
    'Thế D = 1, được ŷ = 20 + 4x + 6 + 1,5x.',
    'Gom các hạng tử cho ŷ = 26 + 5,5x. So với D = 0, hệ số góc tăng 1,5.');
  add(14, 5, 'Hồi quy bình phương tối thiểu có hệ số chặn, RSS = 60, TSS = 300. Diễn giải nào đúng?',
    ['Mô hình giải thích 80% biến thiên của y trong mẫu', 'Dự đoán đúng 80% quan sát', 'Mô hình giải thích 20% biến thiên của y', 'Sai số ngoài mẫu bằng 20%'],
    'Tỉ số RSS/TSS đo phần biến thiên nào?',
    'R² so sánh biến thiên còn dư với biến thiên ban đầu quanh trung bình.',
    'Phần còn dư bằng 60/300 = 0,2. Vậy R² = 1 − 0,2 = 0,8.',
    'Mô hình giải thích 80% biến thiên trong mẫu. Đánh giá dự đoán ngoài mẫu cần dữ liệu kiểm tra.');

  add(15, 3, 'RMSE trên năm phần kiểm định chéo là 0,52, 0,61, 0,48, 0,55, 0,59. Tính trung bình cộng của năm RMSE.', 0.55,
    'Đề yêu cầu gộp sai số bình phương hay lấy trung bình các RMSE đã tính?',
    'Mỗi phần kiểm định đóng góp một RMSE với trọng số bằng nhau.',
    'Tổng = 0,52 + 0,61 + 0,48 + 0,55 + 0,59 = 2,75.',
    'RMSE trung bình = 2,75/5 = 0,55.');
  add(15, 10, 'Ma trận nhầm lẫn có TN = 45, FP = 5, FN = 10 và TP = 40. Tính F1 cho lớp dương.', 16/19,
    'F1 kết hợp hai thước đo nào và theo loại trung bình nào?',
    'F1 là trung bình điều hòa của độ chính xác dự báo dương và độ nhạy.',
    'Precision = 40/(40 + 5) = 8/9. Recall = 40/(40 + 10) = 4/5.',
    'F1 = 2TP/(2TP + FP + FN) = 80/95 = 16/19 ≈ 0,8421.');
  add(15, 5, 'Mô hình logistic cho log-odds = −4 + 0,08x. Tại x = 50, xác suất dự đoán là bao nhiêu?',
    ['0,5', '0', '1', '0,8'],
    'Log-odds, odds và xác suất liên hệ với nhau thế nào?',
    'Hàm logistic chuyển thang log-odds sang thang xác suất.',
    'Tại x = 50, log-odds = −4 + 0,08 × 50 = 0. Odds = exp(0) = 1.',
    'Từ p/(1 − p) = 1 suy ra p = 1/2.');
  add(15, 1, 'Khi tăng bậc đa thức từ 4 lên 12, RMSE huấn luyện giảm từ 0,22 xuống 0,02 nhưng RMSE kiểm tra tăng từ 0,25 lên 9,70. Dấu hiệu nổi bật là gì?',
    ['Quá khớp ở bậc 12', 'Thiếu khớp ở bậc 12', 'Khả năng khái quát tốt hơn', 'Sai số kiểm tra giảm'],
    'Khoảng cách giữa sai số trong mẫu và ngoài mẫu thay đổi ra sao?',
    'Quá khớp xảy ra khi mô hình học cả đặc điểm riêng của mẫu huấn luyện và dự đoán kém trên dữ liệu mới.',
    'Chênh lệch kiểm tra trừ huấn luyện ở bậc 4 là 0,03. Ở bậc 12 là 9,70 − 0,02 = 9,68.',
    'Sai số huấn luyện giảm trong khi sai số kiểm tra tăng mạnh. Đây là dấu hiệu quá khớp ở bậc 12.');
  return bank;
})();
