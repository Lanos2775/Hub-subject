// IDs are week.position, also used by xstk-final-v1. Append within each week only.
(() => {
  const bank = window.XSTK_FINAL;
  const byId = new Map();
  const count = new Map();
  function register(q) {
    const n = (count.get(q.week) || 0) + 1;
    count.set(q.week, n);
    const id = q.week + '.' + n;
    const note = window.XSTK_GUIDES.get(id);
    if (note) {
      Object.assign(q, note);
      q.principle ??= note.legend;
    }
    byId.set(id, q);
  }
  bank.forEach(register);

  // The section number targets an h2 of the corresponding lesson.
  function add(week, section, title, question, answer, hint, principle, steps) {
    const choices = Array.isArray(answer) ? answer : null;
    const q = {
      week, exercise: title, question, choices, answer: choices ? choices[0] : answer,
      hint, principle, steps, lesson: {id: String(week), section, label: 'Tuần ' + week + ' · Mục ' + section + ' · ' + title}
    };
    bank.push(q);
    register(q);
    return q;
  }

  add(1, 1, 'Loại khẳng định', 'Dùng điểm đầu vào để ước đoán một sinh viên mới có qua môn hay không. Đây là loại khẳng định nào?',
    ['Dự đoán cá nhân', 'Mô tả dữ liệu', 'Suy luận nhân quả', 'Suy rộng tỉ lệ'], 'Đích là một cá nhân chưa biết kết quả.',
    'Phân biệt đích dự đoán cá nhân với tham số của cả tổng thể.', ['Đầu ra là nhãn qua hoặc trượt cho sinh viên mới.', 'Không có thao tác can thiệp để kết luận nhân quả.']);
  add(1, 4, 'Đọc bảng thiếu dữ liệu', 'Bảng df có 80 hàng. Kết quả df.info() ghi cột score có 68 non-null. Tính tỉ lệ thiếu của cột này.',
    12/80, 'Non-null đếm ô có dữ liệu.', 'Mẫu số là toàn bộ số hàng.', ['Thiếu 80 − 68 = 12 ô.', 'Chia 12 cho 80 được 0,15.']).code = true;
  add(1, 3, 'Khôi phục trung bình nhóm', 'Một lớp 30 người có điểm trung bình 7,2. Trong đó 12 người trung bình 8,1. Tính điểm trung bình của 18 người còn lại.',
    6.6, 'Đổi trung bình thành tổng điểm.', 'Tổng chung bằng tổng hai nhóm rời nhau.', ['Tổng còn lại là 30 × 7,2 − 12 × 8,1 = 118,8.', 'Chia cho 18 được 6,6.']);

  add(2, 2, 'Tối ưu sai số bình phương', 'Các số đo là 1, 3, 8. Tính giá trị nhỏ nhất của Σ(xᵢ−c)² khi c thay đổi.',
    26, 'Tìm tâm tối ưu trước.', 'Trung bình tối thiểu hóa tổng bình phương sai số.', ['Tâm là (1+3+8)/3 = 4.', 'Cộng 9 + 1 + 16 = 26.']);
  add(2, 4, 'Đổi thang đo', 'Điểm X có độ lệch chuẩn mẫu 4. Sau khi đổi thành Y = 20 − 2,5X, độ lệch chuẩn mẫu của Y bằng bao nhiêu?',
    10, 'Phép tịnh tiến không làm đổi khoảng cách.', 'Độ lệch chuẩn có đơn vị cùng thang với dữ liệu.', ['Lấy trị tuyệt đối hệ số −2,5.', 'Nhân 2,5 × 4 = 10.']);
  add(2, 1, 'Từ bảng chéo đến tỉ lệ', 'Bảng có 60 nữ và 40 nam. Có 18 nữ và 20 nam chọn học trực tuyến. Trong số người học trực tuyến, tỉ lệ nữ là bao nhiêu?',
    18/38, 'Đọc điều kiện sau chữ “trong”.', 'Đảo điều kiện sẽ đổi mẫu số.', ['Nhóm trực tuyến có 18+20 = 38 người.', 'Trong nhóm đó có 18 nữ nên chia 18 cho 38.']);
  add(2, 4, 'Dữ liệu thiếu trong Pandas', 'Cho s = pd.Series([2., 4., np.nan, 6.]). Tính (s &gt; 3).mean() với kiểu float thông thường.',
    0.5, 'So sánh diễn ra trước phép lấy trung bình.', 'So sánh np.nan với 3 bằng dấu lớn hơn cho False trong cột float.', ['Dãy kết quả là False, True, False, True.', 'Lấy trung bình 2/4 = 0,5.']).code = true;
  add(2, 3, 'Chuẩn hóa', 'Điểm của An là 82, trung bình lớp 70, độ lệch chuẩn 8. Tính điểm chuẩn hóa z của An.',
    1.5, 'Đo độ lệch bằng số đơn vị độ lệch chuẩn.', 'Điểm trên trung bình có z dương.', ['Chênh lệch là 12.', 'Chia cho 8 được 1,5.']);

  add(3, 1, 'Cột xếp chồng', 'Với ggplot(df, aes(x="khoa", fill="lop")) + geom_bar(), mỗi hàng là một sinh viên, không thiếu dữ liệu. Mỗi mảng màu biểu diễn gì?',
    ['Sĩ số lớp trong khoa', 'Tỉ lệ của lớp trong khoa', 'Điểm trung bình của lớp', 'Tổng số lớp toàn trường'], 'Xem phép thống kê mặc định của geom_bar.',
    'geom_bar đếm hàng theo tổ hợp x và fill.', ['Mỗi khoa tạo một cột.', 'Chiều cao từng phần là số hàng của lớp. Tổng chiều cao là sĩ số khoa.']).code = true;
  add(3, 1, 'Cột theo tỉ lệ', 'Trong nhóm A có 12 ca đạt, 8 ca trượt. Mỗi ca là một hàng. Với ggplot(df, aes(x="nhom", fill="ket_qua")) + geom_bar(position="fill"), phần đạt của cột A cao bao nhiêu?',
    0.6, 'position="fill" đưa tổng chiều cao mỗi cột về 1.', 'Mẫu số phải theo từng giá trị x.', ['Cột A chứa 20 ca.', 'Chiều cao phần đạt là 12/20 = 0,6.']).code = true;
  add(3, 1, 'Dữ liệu đã gộp', 'Bảng chỉ có một hàng mỗi khoa với cột n là sĩ số. Lớp nào dùng trực tiếp n làm chiều cao cột trong ggplot(df, aes(x="khoa", y="n"))?',
    ['geom_col()', 'geom_bar() mặc định', 'geom_histogram()', 'geom_density()'], 'Phân biệt đếm hàng với sử dụng giá trị đã tính.',
    'geom_col dùng stat="identity".', ['Cột n đã chứa chiều cao.', 'Đếm số hàng sẽ chỉ cho một hàng mỗi khoa.']).code = true;
  add(3, 1, 'Biểu đồ phân tán', 'Trong ggplot(df, aes(x="cao", y="nang")) + geom_point(color="red"), color="red" có tác dụng gì?',
    ['Tô đỏ cố định cho mọi điểm', 'Tạo nhóm theo cột red', 'Tính trung bình theo màu', 'Tạo một đường hồi quy'], 'Quan sát vị trí của color so với aes.',
    'Thuộc tính cố định đặt ngoài aes.', ['x và y được ánh xạ theo dữ liệu.', 'Màu được đặt trực tiếp cho cả lớp điểm.']).code = true;
  add(3, 3, 'Thang log', 'Trên trục y dùng scale_y_log10(), khoảng từ 2 đến 20 dài bằng khoảng từ 20 đến giá trị nào?',
    200, 'Khoảng bằng nhau tương ứng cùng tỉ số.', 'Hiệu log bằng log của thương.', ['Tỉ số đầu là 20/2 = 10.', 'Nhân 20 với 10 được 200.']).code = true;
  add(3, 4, 'Lọc trước khi nhóm', 'Bảng df có hai dòng nhóm A với diem bằng 4, 8 và một dòng nhóm B với diem bằng 9. Tính df[df.diem &gt;= 5].groupby("nhom").diem.mean()["A"].',
    8, 'Xét dòng còn lại sau bước lọc.', 'Phép lọc thay đổi tập dùng để tính trung bình.', ['Dòng điểm 4 bị loại.', 'Nhóm A chỉ còn điểm 8.']).code = true;
  add(3, 2, 'So sánh theo nhóm', 'Để xem cùng một biểu đồ phân tán riêng cho từng giá trị của biến khoa trong Plotnine, thêm thành phần nào?',
    ['facet_wrap("~khoa")', 'scale_x_log10()', 'geom_bar()', 'labs(title="khoa")'], 'Cần chia thành nhiều ô có cùng kiểu biểu đồ.',
    'Facet tách dữ liệu theo giá trị của biến phân nhóm.', ['Mỗi khoa nhận một ô.', 'Các ô dùng chung thang đo theo mặc định.']).code = true;

  add(4, 2, 'Hồi quy từ thống kê tóm tắt', 'Cho x̄ = 5, ȳ = 12, sₓ = 2, sᵧ = 6 và r = 0,5. Hồi quy OLS có chặn của y theo x dự đoán bao nhiêu khi x = 7?',
    15, 'Đường hồi quy đi qua tâm dữ liệu.', 'Đổi hệ số tương quan thành hệ số góc bằng tỉ số độ lệch chuẩn.', ['b = 0,5 × 6/2 = 1,5.', 'ŷ = 12 + 1,5(7−5) = 15.']);
  add(4, 3, 'Cân bằng phần dư', 'OLS có chặn trên 5 quan sát cho bốn phần dư 2, −3, 4, −1. Phần dư thứ năm bằng bao nhiêu?',
    -2, 'Dùng điều kiện chuẩn ứng với hệ số chặn.', 'Phần dư trên chính tập khớp có tổng bằng 0.', ['Tổng bốn phần dư là 2.', 'Phần còn lại bằng −2.']);
  add(4, 4, 'So sánh hai dự đoán', 'Cho ŷ = 10 + 2x − 3z + 5I(B) − 4I(C), nhóm mốc A. Q thuộc C, P thuộc B, xQ−xP = 3, zQ−zP = −2. Tính ŷQ−ŷP.',
    3, 'Tách đóng góp của biến số và thành viên nhóm.', 'Khi lấy hiệu, hệ số chặn bị triệt tiêu.', ['Hai biến số đóng góp 2×3 − 3×(−2) = 12.', 'Chuyển B sang C thêm −4−5 = −9. Tổng bằng 3.']);
  add(4, 4, 'Bỏ sót biến', 'Hồi quy đầy đủ có hệ số của x là 3 và của z là −2. Hồi quy z theo x có hệ số góc 1,2. Cùng mẫu và đều có chặn. Tìm hệ số góc khi chỉ hồi quy y theo x.',
    0.6, 'Cộng đường ảnh hưởng qua z vào hệ số riêng.', 'Đẳng thức OLS nối hệ số đơn và hệ số riêng.', ['Phần cộng thêm là −2 × 1,2 = −2,4.', 'Hệ số đơn bằng 3 − 2,4 = 0,6.']);
  add(4, 1, 'Gộp dữ liệu', 'Hai nhóm mỗi nhóm 4 điểm, tâm lần lượt (1,2) và (5,6). Tổng tích độ lệch Sxy nội bộ lần lượt 3 và −1. Tính Sxy của toàn mẫu so với tâm chung.',
    34, 'Tách phần trong nhóm và giữa nhóm.', 'Đổi tâm phải tính thêm độ lệch giữa các tâm nhóm.', ['Tâm chung (3,4). Mỗi nhóm đóng góp thêm 4 × 4 = 16.', 'Sxy = 3 − 1 + 16 + 16 = 34.']);
  add(4, 3, 'Chẩn đoán phần dư', 'Phần dư quanh 0 có dạng hình phễu mở rộng dần theo giá trị dự đoán. Điều kiện nào đáng nghi nhất?',
    ['Phương sai sai số không đổi', 'Trung bình phần dư bằng 0', 'Biến x phải có phân phối chuẩn', 'Mẫu nhất thiết có biến bị trùng'], 'So sánh độ rộng đám điểm theo trục ngang.',
    'Độ phân tán có điều kiện được đánh giá bằng bề rộng đám phần dư.', ['Bề rộng tăng dần cho thấy phương sai có thể thay đổi.', 'Cần thận trọng với sai số chuẩn OLS thông thường.']);
  add(4, 5, 'Ngoại suy', 'Mô hình khớp với tuổi từ 18 đến 25 có R² = 0,93. Rủi ro chính khi dự đoán cho người 65 tuổi là gì?',
    ['Ngoại suy quá xa miền quan sát', 'R² quá cao nên hệ số góc bằng 0', 'Không thể dùng biến tuổi định lượng', 'Phần dư ở tuổi 65 chắc chắn âm'], 'So sánh tuổi cần dự đoán với miền dữ liệu.',
    'Mức độ khớp trong mẫu không bảo đảm quan hệ tiếp tục đúng ngoài mẫu.', ['Tuổi 65 nằm ngoài khoảng 18–25.', 'Cần dữ liệu kiểm chứng ở lứa tuổi lớn hơn.']);

  // A worked numeric exercise has a setup step and a calculation step.
  function problem(w, s, title, stem, answer, hint, setup, result) {
    return add(w, s, title, stem, answer, hint, null, [setup, result]);
  }
  problem(5, 1, 'Có thứ tự', 'Từ 8 người chọn ngẫu nhiên lần lượt trưởng và phó, không kiêm nhiệm. Xác suất An và Bình giữ hai chức vụ theo bất kỳ thứ tự nào?',
    2/56, 'Có hai cách đổi chỗ An và Bình.',
    'Có 8 × 7 cặp chức vụ phân biệt.', 'Hai cặp thuận lợi cho 2/56 = 1/28.');
  problem(5, 1, 'Lặp độc lập', 'Gieo một xúc xắc cân đối 4 lần độc lập. Tính xác suất có ít nhất một lần ra 6.',
    1-(5/6)**4, 'Xét biến cố không có lần nào ra 6.',
    'Mỗi lượt tránh mặt 6 với xác suất 5/6.', 'Lấy 1 − (5/6)⁴ ≈ 0,5177.');
  problem(5, 2, 'Bao hàm và loại trừ', 'Ba nhóm A, B, C có 18, 16, 12 người. Các giao đôi AB, BC, AC có 5, 4, 3 người, mỗi số có tính cả 2 người thuộc cả ba. Có bao nhiêu người thuộc ít nhất một nhóm?',
    36, 'Người thuộc cả ba đã bị trừ mấy lần?',
    'Cộng số đơn được 46, trừ ba giao đôi còn 34.', 'Cộng lại giao ba được 36.');
  problem(5, 3, 'Điều kiện trên tổng', 'Gieo hai xúc xắc cân đối độc lập. Biết tổng bằng 8, tính xác suất có ít nhất một mặt 6.',
    2/5, 'Liệt kê cặp có thứ tự trong biến cố điều kiện.',
    'Có (2,6), (3,5), (4,4), (5,3), (6,2).', 'Hai cặp có mặt 6 nên xác suất là 2/5.');
  problem(5, 3, 'Độ tin cậy', 'Ba bộ phận A, B, C độc lập, xác suất hoạt động lần lượt 0,9, 0,8 và 0,7. Hệ chạy khi A chạy và ít nhất một trong B, C chạy. Tính xác suất hệ chạy.',
    0.846, 'Tính xác suất cả B và C hỏng trước.',
    'Cụm song song chạy với xác suất 1 − 0,2 × 0,3 = 0,94.', 'Nhân 0,9 được 0,846.');
  problem(5, 3, 'Dừng ở lần đầu', 'Hộp có 4 bi đỏ, 6 bi trắng. Rút ngẫu nhiên không hoàn lại đến khi gặp đỏ. Xác suất dừng đúng lần thứ ba?',
    6/10*5/9*4/8, 'Hai lượt đầu đều trắng.',
    'Xác suất hai trắng là (6/10)(5/9).', 'Còn 4 đỏ trong 8 bi. Nhân 4/8 được 1/6.');
  problem(5, 3, 'Cây nhiều giai đoạn', 'Muốn vào vòng sau phải qua vòng trước. Xác suất qua từng vòng khi đã đến đó là 0,8, 0,75 và 0,5. Tính xác suất qua đúng hai vòng rồi trượt.',
    0.3, 'Lấy phần bù ở nhánh cuối.',
    'Qua hai vòng có xác suất 0,8 × 0,75 = 0,6.', 'Nhân 1−0,5 được 0,3.');
  problem(5, 4, 'Xác suất toàn phần', 'Ba dây chuyền cung cấp 50%, 30%, 20% sản phẩm. Tỉ lệ lỗi tương ứng 1%, 2%, 5%. Chọn ngẫu nhiên một sản phẩm, xác suất lỗi là bao nhiêu?',
    0.021, 'Dùng thị phần làm trọng số.',
    'Các nhánh lỗi đóng góp 0,005, 0,006 và 0,01.', 'Cộng được 0,021.');
  problem(5, 4, 'Bayes và tỉ lệ nền', 'Có 1% linh kiện bị lỗi. Kiểm tra phát hiện được 95% số linh kiện lỗi. Với linh kiện tốt, tỉ lệ báo lỗi nhầm là 5%. Một linh kiện ngẫu nhiên bị báo lỗi. Xác suất nó thực sự lỗi?',
    .0095/.059, 'Tính cả báo lỗi thật và báo lỗi nhầm.',
    'Hai nhánh báo lỗi có xác suất 0,0095 và 0,0495.', 'Chia 0,0095 cho 0,059 được khoảng 0,1610.');
  problem(5, 3, 'Hoàn lại và điều kiện', 'Ba lần rút độc lập có hoàn lại từ hộp 2 đỏ, 3 xanh. Biết ít nhất một đỏ, xác suất đúng một đỏ?',
    3*.4*.6**2/(1-.6**3), 'Có ba vị trí cho bi đỏ duy nhất.',
    'Tử số là 3 × 0,4 × 0,6² = 0,432.', 'Mẫu số là 1−0,6³ = 0,784. Tỉ số xấp xỉ 0,5510.');
  add(5, 3, 'Độc lập từng đôi', 'Tung hai đồng xu cân đối độc lập. A là xu đầu ngửa, B là xu sau ngửa, C là hai xu giống nhau. Nhận xét đúng?',
    ['Chỉ độc lập từng đôi', 'Độc lập đồng thời', 'A và C xung khắc', 'B và C phụ thuộc'], 'Đối chiếu giao đôi và giao ba.',
    'Ba biến cố độc lập đồng thời cần thỏa cả các đẳng thức giao đôi lẫn giao ba.', ['Mỗi biến cố có xác suất 1/2 và mỗi giao đôi có xác suất 1/4.', 'Giao ba là hai mặt ngửa, xác suất 1/4 khác 1/8.']);

  problem(6, 1, 'Chọn có lặp', 'Mã có bốn vị trí, mỗi vị trí chọn độc lập một trong 6 ký hiệu đồng khả năng. Tính xác suất không có ký hiệu lặp.',
    360/1296, 'Mẫu số cho phép lặp.',
    'Có 6⁴ = 1296 mã.', '6 × 5 × 4 × 3 = 360 mã thỏa mãn. Chia 360 cho 1296.');
  problem(6, 2, 'Bước nhảy CDF', 'X nguyên có F(2)=0,35 và F(3)=0,62. Tính P(X=3).',
    .27, 'Loại phần tích lũy đến 2.',
    'F(3) chứa thêm đúng khối tại 3.', 'Lấy 0,62 − 0,35 = 0,27.');
  problem(6, 2, 'Biến đổi biến rời rạc', 'X nhận −2, −1, 0, 1, 2 với xác suất 0,1, 0,2, 0,3, 0,25, 0,15. Đặt Y=X². Tính P(Y=1).',
    .45, 'Xét cả hai dấu.',
    'X²=1 khi X=−1 hoặc 1.', 'Cộng hai xác suất 0,2 và 0,25 được 0,45.');
  problem(6, 3, 'Nhị thức tích lũy', 'Tám linh kiện lỗi độc lập với xác suất 0,2 mỗi chiếc. Xác suất có từ 2 đến 4 chiếc lỗi, kể cả hai đầu?',
    .29360128+.14680064+.0458752, 'Trừ đến một đơn vị trước cận dưới.',
    'X ~ Bin(8; 0,2). Cần F(4) − F(1).', '0,9895936 − 0,50331648 ≈ 0,4863.');
  problem(6, 3, 'Suy ngược p', 'X ~ Bin(10,p), 0 &lt; p &lt; 1. Biết P(X=4) gấp đôi P(X=3). Tìm p.',
    8/15, 'Chia hai khối xác suất kề nhau.',
    'Thay k=3 được 7p/[4(1−p)] = 2.', '7p = 8−8p nên p = 8/15.');
  problem(6, 3, 'Nhị thức có điều kiện', 'X ~ Bin(5; 0,4). Biết X ≤ 2, tính P(X=2 | X≤2).',
    .3456/.68256, 'Tử số là một khối, mẫu số là tích lũy.',
    'P(X=2) = 10 × 0,4² × 0,6³ = 0,3456.', 'F(2) = 0,68256. Chia hai kết quả được khoảng 0,5063.');
  problem(6, 3, 'Siêu bội có điều kiện', 'Rút ngẫu nhiên 3 thẻ không hoàn lại trong 5 thẻ trắng và 3 thẻ đen. Biết có ít nhất một đen, xác suất có đúng hai đen?',
    15/46, 'Thu hẹp mẫu số bằng cách loại toàn trắng.',
    'Số bộ hợp lệ là C(8,3)−C(5,3) = 46.', 'Có C(3,2)C(5,1) = 15 bộ thuận lợi. Chia 15 cho 46.');
  problem(6, 3, 'Miền siêu bội', 'Chọn 7 trong 10 hồ sơ, có 6 hồ sơ đạt. Số hồ sơ đạt nhỏ nhất có thể trong mẫu bằng bao nhiêu?',
    3, 'Lấy hết hồ sơ không đạt trước.',
    'Chỉ có 4 hồ sơ không đạt.', 'Cần ít nhất 7−4 = 3 hồ sơ đạt.');
  problem(6, 4, 'Poisson đổi thời gian', 'Yêu cầu đến theo quá trình Poisson đều 12 lượt/giờ. Tính xác suất đúng 3 lượt trong 10 phút.',
    Math.exp(-2)*8/6, 'Đổi phút thành giờ.',
    'λ = 12 × 10/60 = 2.', 'P(X=3) = e⁻² × 8/6 ≈ 0,1804.');
  problem(6, 4, 'Đuôi Poisson', 'Số lỗi mỗi cuộn là Poisson trung bình 3. Tính xác suất một cuộn có ít nhất 5 lỗi.',
    1-16.375*Math.exp(-3), 'Chú ý trường hợp đúng 5 được tính.',
    'Tính F(4) với λ=3 được khoảng 0,815263.', 'Lấy 1 − F(4) ≈ 0,1847.');
  problem(6, 4, 'Poisson có điều kiện', 'X có phân phối Poisson trung bình 2. Biết X ≤ 3, tính xác suất X = 2.',
    6/19, 'Nhân tử e⁻λ triệt tiêu.',
    'Chia 2²/2! cho tổng 1 + 2 + 2²/2! + 2³/3!.', 'Tỉ số là 2/(19/3) = 6/19.');
  problem(6, 4, 'Suy ngược λ', 'X có phân phối Poisson với λ dương. Biết P(X=5) bằng 0,6 lần P(X=4). Tìm λ.',
    3, 'Rút gọn giai thừa trong tỉ số.',
    'Với k = 4, tỉ số bằng λ/5.', 'λ = 5 × 0,6 = 3.');
  problem(6, 4, 'Cộng biến Poisson', 'Hai quầy độc lập có số khách mỗi phút lần lượt là Poisson trung bình 1,2 và 0,8. Tính xác suất tổng số khách trong một phút không quá 1.',
    3*Math.exp(-2), 'Cộng tham số trước khi tính xác suất.',
    'Tham số tổng là 2.', 'P(X+Y≤1) = e⁻²(1+2) ≈ 0,4060.');
  problem(6, 4, 'Xấp xỉ biến cố hiếm', 'Có 1000 sản phẩm, mỗi chiếc lỗi độc lập với xác suất 0,002. Dùng xấp xỉ Poisson để tính xác suất không có lỗi.',
    Math.exp(-2), 'Xấp xỉ số lỗi bằng biến đếm.',
    'λ = 1000 × 0,002 = 2.', 'P(X=0) ≈ e⁻² ≈ 0,1353.');

  problem(7, 1, 'Kỳ vọng lợi nhuận', 'Vé giá 4 nghìn đồng. Xác suất 0,1 được thưởng 30 nghìn, còn lại không có thưởng. Tính lãi ròng kỳ vọng theo nghìn đồng mỗi vé.',
    -1, 'Trừ tiền mua vé trong mọi trường hợp.',
    'Tiền thưởng kỳ vọng là 0,1 × 30 = 3.', 'Trừ 4 còn −1.');
  problem(7, 1, 'Hiệp phương sai', 'Cho Var(X+Y)=19, Var(X−Y)=7. Tìm Cov(X,Y).',
    3, 'Lấy hiệu để triệt tiêu hai phương sai riêng.',
    'Hiệu hai vế bằng 4 Cov(X,Y) = 19−7.', 'Chia 12 cho 4 được 3.');
  problem(7, 1, 'Phương sai có tương quan', 'SD(X)=2, SD(Y)=3, hệ số tương quan là 0,5. Tính Var(2X−Y).',
    13, 'Giữ dấu trừ trong tích chéo.',
    'Cov(X,Y)=0,5 × 2 × 3 = 3.', 'Var(2X−Y)=16+9−4×3=13.');
  problem(7, 1, 'Biến xuất hiện nhiều lần', 'X₁, X₂, X₃ độc lập, cùng phương sai 9. Đặt A=(X₁+X₂)/2 và B=(X₂+X₃)/2. Tính Var(A+B).',
    13.5, 'Thu gọn biến chung trước khi bình phương.',
    'A+B = 0,5X₁ + X₂ + 0,5X₃.', 'Phương sai bằng 9(0,25+1+0,25) = 13,5.');
  problem(7, 1, 'Không tương quan', 'X nhận đều −1, 0, 1 và Y=X². Tính Cov(X,Y).',
    0, 'Dùng tính đối xứng của các lũy thừa bậc lẻ.',
    'E(X) = E(X³) = 0 vì hai đầu trái dấu.', 'Cov = 0. Dù vậy Y phụ thuộc vào X vì Y=X².');
  add(7, 2, 'Nhận diện i.i.d.', 'Rút ngẫu nhiên hai lần không hoàn lại từ hộp 3 đỏ, 2 xanh. Xᵢ báo lần i ra đỏ. Chọn mô tả đúng.',
    ['Cùng phân phối nhưng phụ thuộc', 'Độc lập và cùng phân phối', 'Độc lập nhưng khác phân phối', 'Khác phân phối và phụ thuộc'],
    'So sánh xác suất biên với xác suất khi đã biết lần đầu.', 'Mỗi vị trí đối xứng, nhưng biết lần đầu làm thay đổi thành phần hộp.',
    ['Mỗi vị trí có xác suất đỏ 3/5.', 'Sau một đỏ, xác suất đỏ chỉ còn 2/4.']);
  problem(7, 2, 'Chebyshev', 'Một biến có trung bình 50 và độ lệch chuẩn 4. Theo Chebyshev, cận dưới cho xác suất |X−50| &lt; 12 là bao nhiêu?',
    8/9, 'Đổi 12 sang đơn vị độ lệch chuẩn.',
    'k = 12/4 = 3.', 'Cận dưới là 1−1/9 = 8/9.');
  problem(7, 3, 'Chuẩn hóa mật độ', 'Mật độ bằng c x² trên (0,2) và bằng 0 ngoài khoảng. Xác định c.',
    3/8, 'Đưa hằng số c ra ngoài tích phân.',
    'Tích phân x² từ 0 đến 2 bằng 8/3.', 'c × 8/3 = 1 nên c = 3/8.');
  problem(7, 3, 'Từ CDF sang PDF', 'F(x)=0 khi x≤0, bằng x³ khi 0&lt;x&lt;1 và bằng 1 khi x≥1. Tính mật độ liên tục tại 0,5.',
    .75, 'Lấy đạo hàm đúng nhánh chứa 0,5.',
    'Nhánh giữa cho f(x)=3x².', 'Thay 0,5 được 0,75. Đây là mật độ tại điểm.');
  problem(7, 3, 'Phương sai liên tục', 'X có mật độ 2x trên (0,1), bằng 0 ngoài khoảng. Tính Var(X).',
    1/18, 'Cần hai tích phân khác nhau.',
    'E(X)=∫₀¹2x²dx=2/3 và E(X²)=∫₀¹2x³dx=1/2.', 'Trừ 4/9 khỏi 1/2 được 1/18.');
  problem(7, 3, 'Phân vị mũ', 'Thời gian chờ có phân phối mũ trung bình 8 phút. Tìm trung vị theo phút.',
    8*Math.log(2), 'Trung vị có xác suất tích lũy 0,5.',
    'λ=1/8 nên e^(−t/8)=0,5.', 't=8 ln 2 ≈ 5,5452 phút.');
  problem(7, 3, 'Chuẩn nghịch đảo', 'Điểm có phân phối chuẩn trung bình 70, độ lệch chuẩn 8. Tìm ngưỡng để 10% sinh viên có điểm cao hơn ngưỡng.',
    80.2524125243568, 'Máy nhận diện tích phía trái.',
    'Diện tích trái bằng 0,9 nên z ≈ 1,281552.', '70 + 8z ≈ 80,2524.');
  problem(7, 4, 'CLT cho tổng', '100 đơn hàng độc lập cùng phân phối, mỗi đơn trung bình 20 phút, SD 4 phút. Xấp xỉ chuẩn xác suất tổng thời gian vượt 2060 phút.',
    .06680720127, 'Dùng độ lệch chuẩn của tổng.',
    'Tổng có trung bình 2000 và SD 40.', 'z=60/40=1,5. Đuôi phải xấp xỉ 0,0668.');
  problem(7, 4, 'Hiệu chỉnh liên tục', 'X ~ Bin(100; 0,5). Dùng xấp xỉ chuẩn có hiệu chỉnh liên tục để tính P(X≤54).',
    .81593987465, 'Dịch biên phải nửa đơn vị.',
    'Dùng ngưỡng 54,5 với μ=50 và σ=5.', 'Φ(0,9) ≈ 0,8159.');
  problem(7, 4, 'Phân phối χ²', 'Z₁,…,Z₆ là các biến chuẩn tắc độc lập. Tổng bình phương của chúng có phân phối χ². Tính phương sai của tổng.',
    12, 'Đếm số biến chuẩn độc lập.',
    'Có 6 bậc tự do.', 'Phương sai 2 × 6 = 12.');

  function concept(w, s, title, stem, choices, clue, why, takeaway) {
    return add(w, s, title, stem, choices, clue, why, [takeaway]);
  }
  concept(9, 1, 'Phân tầng và cụm', 'Chia sinh viên theo năm học rồi chọn ngẫu nhiên 30 người trong mỗi năm. Đây là cách lấy mẫu nào?',
    ['Phân tầng', 'Theo cụm', 'Hệ thống', 'Thuận tiện'], 'Có lấy người từ mọi nhóm không?',
    'Phân tầng lấy mẫu riêng trong từng tầng.', 'Ở đây mọi năm đều được đại diện. Chọn ngẫu nhiên vài lớp rồi lấy cả lớp mới là lấy mẫu cụm một giai đoạn.');
  concept(9, 1, 'Lấy mẫu hệ thống', 'Chọn ngẫu nhiên một trong 20 hồ sơ đầu, sau đó cứ cách 20 hồ sơ lấy một. Điều gì có thể làm cách này kém đại diện?',
    ['Hồ sơ lặp theo chu kỳ 20', 'Mỗi hồ sơ có một mã riêng', 'Số hồ sơ là bội của 20', 'Chọn ngẫu nhiên hồ sơ đầu'], 'Xét vị trí được lặp lại trong mỗi chu kỳ.',
    'Lấy mẫu hệ thống có thể luôn rơi vào cùng loại phần tử.', 'Nếu mỗi hồ sơ thứ 20 thuộc một ca đặc biệt, một mẫu cụ thể có thể bỏ qua hoàn toàn các ca khác.');
  concept(9, 2, 'Hiệu quả của ước lượng', 'Hai ước lượng đều không chệch cho μ. A có phương sai 4/n, B có phương sai 9/n. Với cùng n, nên chọn gì nếu muốn phương sai nhỏ nhất?',
    ['Chọn A vì 4/n nhỏ hơn 9/n', 'Chọn B vì 9/n lớn hơn 4/n', 'Hai ước lượng hiệu quả như nhau', 'Chưa thể chọn khi chưa biết μ'], 'So sánh độ phân tán quanh cùng một tâm.',
    'Trong hai ước lượng không chệch, phương sai nhỏ hơn cho độ chính xác cao hơn.', 'Với mọi n dương, 4/n nhỏ hơn 9/n.');
  concept(9, 2, 'Không chệch và vững', 'Mẫu i.i.d. có trung bình μ và phương sai dương hữu hạn. Với mọi n, chỉ dùng quan sát đầu X₁ để ước lượng μ. Tính chất nào đúng?',
    ['Không chệch nhưng không vững', 'Có tính vững nhưng bị chệch', 'Vừa vững vừa không chệch', 'Luôn bằng trung bình tổng thể'], 'Khi n tăng, ước lượng có dùng thêm dữ liệu không?',
    'Không chệch xét kỳ vọng. Tính vững xét xác suất sai lệch khi cỡ mẫu tăng.', 'E(X₁)=μ nhưng phân phối sai số giữ nguyên, nên với một ε đủ nhỏ xác suất lệch hơn ε không tiến về 0.');
  problem(9, 2, 'Sai số chuẩn của trung bình', 'Một quy trình có SD tổng thể 18. Lấy 81 phép đo độc lập cùng phân phối. Tìm SD của trung bình mẫu.',
    2, 'Độ lệch chuẩn giảm theo căn cỡ mẫu.',
    '√81=9.', '18/9=2.');
  problem(9, 2, 'Xác suất của trung bình mẫu', 'Mẫu ngẫu nhiên độc lập cỡ 36 từ tổng thể chuẩn trung bình 50, SD 12. Tính P(48 ≤ X̄ ≤ 54).',
    .81859461412, 'Trên máy, nhập SD của trung bình mẫu.',
    'SE = 12/6 = 2. Hai điểm chuẩn hóa là −1 và 2.', 'Φ(2)−Φ(−1) ≈ 0,8186.');
  problem(9, 3, 'Khoảng t với mẫu nhỏ', 'Mẫu ngẫu nhiên từ tổng thể chuẩn có n=16, x̄=42, s=6. Chưa biết σ. Dùng t*=2,131 cho khoảng hai phía 95%. Tính cận dưới.',
    42-2.131*1.5, 'Cận dưới dùng dấu trừ.',
    'Có 15 bậc tự do, SE = 6/4 = 1,5.', '42−2,131 × 1,5 = 38,8035.');
  problem(9, 3, 'Từ số liệu thô đến CI', 'Năm phép đo độc lập từ tổng thể chuẩn là 6, 8, 10, 12, 14. Chưa biết σ. Cho t*=2,776. Tính cận trên của khoảng tin cậy 95% hai phía cho μ.',
    10+2.776*Math.sqrt(2), 'Chọn sx thay vì σx.',
    'x̄=10. Tổng bình phương độ lệch là 40 nên s²=10.', 'Thay vào được 10 + 2,776√2.');
  problem(9, 3, 'Tìm mức tin cậy', 'Tổng thể chuẩn, σ=10, n=100. Khoảng z đối xứng cho μ trải từ 28,04 đến 31,96 với tâm 30. Tính mức tin cậy dưới dạng xác suất.',
    .9500042097, 'Tìm khoảng cách từ tâm đến mỗi cận.',
    'E = 1,96 và SE = 1 nên z*=1,96.', 'Tính diện tích giữa −1,96 và 1,96 của chuẩn tắc được khoảng 0,9500.');
  problem(9, 3, 'Độ rộng và cỡ mẫu', 'Giữ nguyên σ và mức tin cậy của khoảng z. Với 64 quan sát, độ rộng là 12. Cần tổng cộng bao nhiêu quan sát để độ rộng không quá 8?',
    144, 'Bình phương tỉ số độ rộng.',
    'Tỉ số độ rộng là 12/8=1,5.', '64 × 1,5² = 144.');
  problem(9, 3, 'Cận một phía', 'Tổng thể chuẩn có σ=5. Mẫu độc lập cỡ 25 có x̄=60. Tính cận dưới một phía 95% cho μ, dùng z₀,₉₅ = 1,645.',
    58.355, 'Không chia α cho hai.',
    'SE=1.', 'L=60−1,645=58,355.');
  problem(9, 4, 'Cỡ mẫu có khảo sát trước', 'Khảo sát thử cho p≈0,2. Dùng giá trị đó để lập kế hoạch ước lượng tỉ lệ với biên sai số 0,03, z*=1,96. Cần tối thiểu bao nhiêu người?',
    683, 'Dùng tỉ lệ dự kiến thay cho phương án bảo thủ.',
    '1,96² × 0,2 × 0,8 / 0,03² ≈ 682,9511.', 'Làm tròn lên 683.');
  problem(9, 4, 'Độ rộng khoảng Wald', 'Trong 400 người được chọn độc lập có 100 người đồng ý. Với z*=1,96, tính toàn bộ độ rộng khoảng Wald 95% cho tỉ lệ.',
    3.92*Math.sqrt(.25*.75/400), 'Độ rộng bằng hai lần biên sai số.',
    'p̂=0,25. SE=√(0,25×0,75/400).', 'Nhân SE với 3,92 được khoảng 0,0849.');
  concept(9, 4, 'Điều kiện xấp xỉ', 'Chỉ có 2 ca đạt trong 100 quan sát độc lập. Theo quy tắc mỗi loại cần ít nhất 10 ca, có nên dùng khoảng Wald?',
    ['Không, số ca đạt quá ít', 'Có, vì n lớn hơn 30', 'Có, vì tỉ lệ mẫu dương', 'Không, vì cỡ mẫu chẵn'], 'Đếm cả hai loại kết quả.',
    'Xấp xỉ chuẩn cho tỉ lệ phụ thuộc vào số thành công và thất bại.', 'Hai số đếm là 2 và 98. Quy tắc không đạt ở nhóm thứ nhất.');

  problem(10, 1, 'Xác suất mẫu bootstrap', 'Mẫu có 5 cá nhân khác nhau. Lấy 5 lần độc lập có hoàn lại. Tính xác suất một cá nhân cụ thể không được lấy lần nào.',
    .8**5, 'Mỗi lần có n−1 lựa chọn khác.',
    'Một lần tránh được người này với xác suất 4/5.', 'Năm lần cho (4/5)⁵ = 0,32768.');
  problem(10, 1, 'Phân phối bootstrap chính xác', 'Mẫu gốc có 3 ca đạt và 2 ca trượt. Một mẫu bootstrap gồm 5 lượt rút có hoàn lại. Xác suất mẫu mới có đúng 4 ca đạt?',
    .2592, 'Dùng tỉ lệ của mẫu gốc.',
    'p̂ = 3/5 nên K* ~ Bin(5; 0,6).', '5 × 0,6⁴ × 0,4 = 0,2592.');
  problem(10, 1, 'Phân vị rời rạc', 'Mẫu gốc gồm 2 ca đạt, 2 ca trượt. Mỗi mẫu bootstrap rút 4 lần có hoàn lại. Với Q(q) là giá trị nhỏ nhất có CDF ≥ q, tìm Q(0,2) của tỉ lệ đạt bootstrap.',
    .25, 'Tìm số ca trước rồi chia cho n.',
    'F(0)=1/16, F(1)=5/16. Lần đầu đạt 0,2 tại k=1.', 'Phân vị tỉ lệ là 1/4.');
  problem(10, 1, 'Sai số chuẩn mô phỏng', 'Bốn giá trị trung bình bootstrap là 8, 10, 10, 12. Ước lượng SE bằng độ lệch chuẩn mẫu của bốn giá trị, dùng mẫu số B−1.',
    Math.sqrt(8/3), 'Không chia tiếp cho căn số lần mô phỏng.',
    'Trung bình bốn giá trị là 10. Tổng bình phương độ lệch bằng 8.', 'SE=√(8/3) ≈ 1,6330.');
  problem(10, 1, 'Khoảng theo phân vị', 'Có 20 thống kê bootstrap đã sắp đều từ 11 đến 30, bước 1. Dùng quy ước Q(q) lấy vị trí ⌈20q⌉, đánh số từ 1. Tính cận trên của khoảng phân vị hai phía 80%.',
    28, 'Chừa 10% ở mỗi đuôi.',
    'Cận trên dùng q=0,9 nên vị trí là 18.', 'Giá trị thứ 18 bằng 11+17=28.');
  concept(10, 1, 'Bootstrap hồi quy', 'Với các cặp quan sát (x,y) i.i.d., muốn bootstrap theo cặp để ước lượng SE hệ số góc. Cách lấy lại mẫu nào đúng?',
    ['Rút có hoàn lại các cặp (x,y)', 'Rút riêng hai cột độc lập', 'Giữ x và tráo y đúng một lần', 'Luôn chọn mỗi cặp đúng một lần'], 'Mỗi lần chọn phải giữ liên hệ giữa x và y.',
    'Đơn vị lấy lại mẫu là một hàng hoàn chỉnh.', 'Giữ nguyên cặp, khớp lại hồi quy trong từng mẫu hợp lệ rồi tính độ phân tán của các hệ số góc.');
  concept(10, 2, 'Chọn cơ chế lấy mẫu', 'Thí nghiệm gán ngẫu nhiên hoàn toàn 6 người mỗi nhóm. Muốn kiểm định giả thuyết sắc bén rằng can thiệp không tác động lên bất cứ ai. Cách nào tái tạo H₀?',
    ['Giữ kết quả, gán lại nhãn đúng 6–6', 'Bootstrap riêng từng nhóm', 'Luôn giữ nguyên nhãn và kết quả', 'Gán tất cả vào cùng một nhóm'], 'Tái hiện cách phân nhóm ban đầu.',
    'Dưới H₀ sắc bén, kết quả từng người cố định khi đổi nhãn.', 'Hoán vị theo thiết kế sinh phân phối dưới H₀. Bootstrap riêng thường dùng để đo độ bất định quanh ước lượng quan sát.');
  problem(10, 2, 'p-value hai phía', 'Kiểm định Z có H₁: p ≠ p₀, quan sát Z=−2,1. Tính p-value theo chuẩn tắc.',
    .0357288411, 'Dùng hai đuôi có độ lớn ít nhất bằng quan sát.',
    'Đuôi trái có diện tích khoảng 0,0178644.', 'Nhân đôi được khoảng 0,0357.');
  problem(10, 2, 'Nhị thức đuôi trái', 'Dưới H₀, X ~ Bin(8; 0,5). Quan sát 1 thành công, H₁: p &lt; 0,5. Tính p-value chính xác.',
    9/256, 'Tính cả kết quả bằng quan sát.',
    'Cộng P(X=0) và P(X=1).', '(1+8)/256 = 9/256.');
  problem(10, 2, 'Mô phỏng hữu hạn', 'Trong 999 lượt mô phỏng dưới H₀ có 6 lượt ít nhất cực đoan như quan sát. Dùng hiệu chỉnh cộng một, tính p-value mô phỏng.',
    .007, 'Cộng một vào cả tử và mẫu.',
    'Tính cả kết quả quan sát cho 7 trường hợp.', 'Chia cho 1000 được 0,007.');
  problem(10, 3, 'Hoán vị không cân bằng', 'Gán hoàn toàn ngẫu nhiên 3 trong 8 người vào A, còn lại vào B. Có bao nhiêu cách gán khác nhau nếu bỏ qua thứ tự trong nhóm?',
    56, 'Chọn nhóm A sẽ xác định nhóm B.',
    'Chọn 3 vị trí trong 8.', '8 × 7 × 6 / 3! = 56.');
  problem(10, 3, 'Hoán vị hai phía', 'Gán ngẫu nhiên 2–2, quan sát A=(1,2), B=(4,5). Dưới H₀ sắc bén, tính p hai phía dùng |x̄A−x̄B|, lấy cả trường hợp bằng quan sát.',
    1/3, 'Đảo nhãn hai nhóm cũng cho cùng độ lớn.',
    'C(4,2)=6 cách. Hiệu tuyệt đối quan sát là 3.', 'Chỉ A={1,2} hoặc A={4,5} đạt 3. Vậy p=2/6.');
  concept(10, 3, 'Hoán vị có khối', 'Thử nghiệm chia hai khối, mỗi khối gán ngẫu nhiên 2 người dùng A và 2 người dùng B. Hoán vị hợp lệ thế nào?',
    ['Tráo nhãn 2–2 trong mỗi khối', 'Trộn cả 8 người rồi chia 4–4 tùy ý', 'Rút có hoàn lại trong nhóm A', 'Chỉ sắp xếp lại bảng kết quả'], 'Phép gán nào đã được phép ngay từ đầu?',
    'Phân phối ngẫu nhiên hóa phải tôn trọng thiết kế gốc.', 'Trộn toàn bộ có thể sinh khối chỉ nhận A, điều chưa bao giờ xảy ra theo thiết kế.');
  concept(10, 4, 'Giới hạn kết luận', 'Nghiên cứu quan sát tìm thấy p=0,001 khi so sánh hai nhóm tự chọn chế độ học. Kết luận thận trọng nhất?',
    ['Có bằng chứng về mối liên hệ', 'Chắc chắn có tác động nhân quả', 'Xác suất H₀ đúng là 0,001', 'Hiệu ứng thực tế rất lớn'], 'Phân biệt cách phân nhóm với độ nhỏ của p.',
    'p-value được tính dưới giả thuyết không và các giả định kiểm định.', 'Tự chọn nhóm có thể đi kèm khác biệt về động lực học, ngay cả khi p nhỏ.');

  concept(11, 1, 'Lập giả thuyết', 'Muốn phát hiện thời gian xử lý trung bình vượt 6 phút. Chọn cặp giả thuyết theo quy ước viết H₀ tại biên.',
    ['H₀: μ=6, H₁: μ &gt; 6', 'H₀: μ=6, H₁: μ &lt; 6', 'H₀: μ=6, H₁: μ≠6', 'H₀: x̄=6, H₁: x̄ &gt; 6'], 'Hướng cần phát hiện nằm ở H₁.',
    'Giả thuyết đề cập đến tham số tổng thể.', 'Từ “vượt” ứng với đuôi phải. Tham số là μ, còn x̄ là thống kê mẫu.');
  problem(11, 1, 'Kiểm định t một mẫu', 'Mẫu độc lập từ tổng thể chuẩn có n=25, x̄=53, s=6. Chưa biết σ. Tính t có dấu để kiểm định H₀: μ=50.',
    2.5, 'Dùng độ lệch chuẩn mẫu.',
    'SE=6/5=1,2 với 24 bậc tự do.', 't=3/1,2=2,5.');
  problem(11, 1, 't ghép cặp', 'Đo 5 máy trước và sau bảo dưỡng. Các hiệu trước trừ sau là 1, 2, 3, 4, 5, giả sử i.i.d. chuẩn. Tính t kiểm định trung bình hiệu bằng 0.',
    3*Math.sqrt(2), 'Nhập một cột gồm các hiệu.',
    'd̄=3, s_d²=10/4=2,5.', 't=3/√(2,5/5) ≈ 4,2426.');
  problem(11, 1, 'Phương sai gộp', 'Hai mẫu độc lập từ hai tổng thể chuẩn có cùng phương sai. Mẫu A có n=6, s=2. Mẫu B có n=11, s=3. Tính phương sai gộp.',
    110/15, 'Trọng số là số bậc tự do.',
    'Tử = 5 × 4 + 10 × 9 = 110.', 'Chia cho 15, được 7,3333.');
  problem(11, 1, 't hai mẫu gộp', 'Hai mẫu chuẩn độc lập có phương sai bằng nhau, cỡ 10 và 15. Trung bình lần lượt 24 và 20. Độ lệch chuẩn gộp là 3. Tính t kiểm định μ₁−μ₂=0.',
    4/Math.sqrt(1.5), 'Đề đã cho sₚ.',
    'SE = 3√(1/10+1/15) = √1,5.', 't = 4/√1,5 ≈ 3,2660, df=23.');
  problem(11, 1, 'Hai trung bình biết σ', 'Hai mẫu chuẩn độc lập có n₁=36, n₂=64, σ₁=6, σ₂=8. Hai trung bình mẫu là 13 và 9. Tính Z cho H₀: μ₁−μ₂=1.',
    3/Math.SQRT2, 'Trừ cả hiệu giả thuyết.',
    'Tử số bằng 13−9−1 = 3.', 'SE=√(1+1). Z≈2,1213.');
  concept(11, 1, 'Chọn Welch', 'Hai nhóm độc lập từ hai tổng thể chuẩn. Chưa biết phương sai, không giả định bằng nhau, cỡ mẫu 10 và 17. Muốn so sánh trung bình, dùng gì?',
    ['t Welch', 't ghép cặp', 't gộp', 'Z với σ đã biết'], 'Xét thiết kế rồi mới xét phương sai.',
    'Welch dùng riêng hai ước lượng phương sai.', 'Hai mẫu không ghép cặp và không có giả định phương sai chung để gộp.');
  problem(11, 1, 'Bậc tự do Welch', 'Hai mẫu độc lập có n₁=5, s₁²=5 và n₂=9, s₂²=9. Tính bậc tự do Welch–Satterthwaite, không lấy phần nguyên.',
    32/3, 'Các số đề cho đã là phương sai.',
    'v₁=v₂=1.', 'df=4/(1/4+1/8)=32/3.');
  concept(11, 1, 'Quyết định hai phía', 'Kiểm định H₁: μ≠μ₀ có t=−2,31, ngưỡng hai phía ±2,20 ở mức 5%. Quyết định nào đúng?',
    ['Bác bỏ H₀ vì |t| vượt 2,20', 'Không bác bỏ H₀ vì t âm', 'Chấp nhận H₀ vì t nhỏ hơn 2,20', 'Cần biết lại n dù đã cho ngưỡng'], 'So với cả hai biên.',
    'Kiểm định hai phía dùng độ lớn của độ lệch.', '−2,31 nằm bên trái −2,20 nên rơi vào miền bác bỏ.');
  problem(11, 2, 'p-value hai tỉ lệ', 'So sánh H₁: pA &gt; pB. Kiểm định hai tỉ lệ dùng tỉ lệ gộp cho Z=1,8 theo thứ tự A−B. Tính p-value xấp xỉ chuẩn.',
    .0359303191, 'Chỉ lấy đuôi phải.',
    'Nhập cận dưới 1,8, cận trên rất lớn, σ=1, μ=0.', 'Diện tích đuôi phải xấp xỉ 0,0359.');
  problem(11, 2, 'Đảo thứ tự F', 'Hai mẫu chuẩn độc lập A, B cỡ 9 và 13 có phương sai mẫu lần lượt 4 và 10. Theo quy ước đưa phương sai lớn hơn lên tử, bậc tự do của tử số là bao nhiêu?',
    12, 'Đưa cả cỡ mẫu đi cùng phương sai.',
    'Nhóm B có phương sai 10 lớn hơn 4.', 'Bậc tự do tử số là 13−1=12.');
  problem(11, 3, 'Tần số kỳ vọng', 'Bảng liên hợp có 150 người. Hàng A tổng 60, cột B tổng 45. Dưới giả thuyết độc lập, tần số kỳ vọng tại ô (A,B) là bao nhiêu?',
    18, 'Dùng tổng biên của ô đang xét.',
    'Tỉ lệ cột B bằng 45/150=0,3.', 'Nhân với 60 được 18.');
  problem(11, 3, 'χ² với tỉ lệ khác nhau', '100 lượt độc lập có số đếm ba loại là 55, 25, 20. H₀ cho tỉ lệ 0,5, 0,3, 0,2. Tính thống kê χ² độ phù hợp.',
    4/3, 'Mỗi ô có mẫu số riêng.',
    'Kỳ vọng là 50, 30, 20.', '25/50 + 25/30 + 0 = 4/3.');
  problem(11, 3, 'χ² bậc tự do', 'Kiểm định độ phù hợp có 6 nhóm sau khi gộp. Mô hình ước lượng một tham số bằng hợp lý cực đại từ chính các tần số này. Theo công thức χ² thông thường, tính df.',
    4, 'Trừ một ràng buộc tổng và số tham số ước lượng.',
    'Khởi đầu với 6−1=5.', 'Trừ một tham số còn 4.');
  concept(11, 3, 'Bảng thưa', 'Trong bảng 2×2 có ô kỳ vọng chỉ 1,2. Theo quy tắc mọi E≥5 của bài học, cách nào phù hợp?',
    ['Dùng kiểm định Fisher', 'Luôn dùng χ² vì có hai hàng', 'Thay ô quan sát bằng 5', 'Xóa ô có kỳ vọng thấp'], 'Kiểm tra tần số kỳ vọng trước khi dùng xấp xỉ.',
    'Bảng thưa có thể làm xấp xỉ χ² kém chính xác.', 'Fisher là một lựa chọn chính xác cho bảng 2×2 với các biên cố định.');
  problem(11, 4, 'Lực kiểm định', 'Kiểm định bác bỏ khi X̄ &gt; 52. Nếu μ thật bằng 54 và X̄ có phân phối chuẩn với SD 2, xác suất bác bỏ H₀ là bao nhiêu?',
    .8413447461, 'Dùng phân phối tại giá trị thật dưới đối thuyết.',
    'z=(52−54)/2=−1.', 'Đuôi phải từ −1 có diện tích khoảng 0,8413.');
  problem(11, 4, 'Nhiều kiểm định', 'Thực hiện 10 kiểm định độc lập, mọi H₀ đều đúng. Mỗi kiểm định có xác suất sai loại I đúng 0,05. Xác suất có ít nhất một sai loại I?',
    1-.95**10, 'Xét khả năng không bác bỏ nhầm lần nào.',
    'Xác suất không sai là 0,95¹⁰.', 'Lấy phần bù được khoảng 0,4013.');
  concept(11, 1, 'Liên hệ CI và kiểm định', 'Khoảng tin cậy t hai phía 95% cho μ₁−μ₂ là [−0,4, 2,1]. Kiểm định t hai phía tương ứng ở mức 5% với H₀: μ₁−μ₂=0 cho kết luận nào?',
    ['Chưa đủ bằng chứng bác bỏ H₀', 'Hai trung bình chắc chắn bằng nhau', 'Bác bỏ H₀ vì cận trên dương', 'Bác bỏ H₀ vì hai cận khác độ lớn'], 'Giá trị giả thuyết có nằm trong khoảng không?',
    'Với cùng phương pháp, các giá trị trong khoảng tương ứng với các giá trị chưa bị bác bỏ.', 'Khoảng chứa 0. Chưa bác bỏ không chứng minh hai trung bình bằng nhau.');

  problem(12, 2, 'Từ ATT và ATC đến ATE', 'Có 40% đối tượng nhận can thiệp. ATT=5 và ATC=−1. Tính ATE của quần thể.',
    1.4, 'Tách theo trạng thái nhận can thiệp.',
    'Nhóm nhận đóng góp 0,4×5=2.', 'Nhóm còn lại đóng góp −0,6 nên ATE=1,4.');
  problem(12, 1, 'Kết quả tiềm năng', 'Ba người có cặp (Y(0),Y(1)) lần lượt (4,7), (6,5), (8,12). Giả sử biết đủ bảng. Tính ATE mẫu.',
    2, 'Tính hiệu riêng trước.',
    'Ba hiệu là 3, −1 và 4.', 'Trung bình bằng 6/3 = 2.');
  problem(12, 2, 'Phân rã chệch chọn', 'Nhóm điều trị có kết quả trung bình cao hơn nhóm chứng 7 điểm. Chệch chọn E[Y(0)|Z=1]−E[Y(0)|Z=0] là 2 điểm. Tìm ATT.',
    5, 'Hiệu thô đang lớn hơn tác động.',
    'Thay vào 7 = ATT + 2.', 'Trừ 2 được 5.');
  concept(12, 3, 'Biến sau can thiệp', 'Muốn ước lượng tổng tác động của khóa học lên điểm. Khóa học làm tăng số giờ tự học sau đăng ký, từ đó tăng điểm. Điều chỉnh theo số giờ này có rủi ro gì?',
    ['Chặn tác động qua tự học', 'Bảo đảm loại hết nhiễu', 'Tạo phân nhóm ngẫu nhiên', 'Luôn khôi phục được phản thực'], 'Biến này xuất hiện trước hay sau can thiệp?',
    'Biến trung gian nằm trên đường tác động cần đo.', 'Giữ số giờ tự học cố định có thể loại phần tác động mà khóa học tạo ra thông qua tự học.');
  concept(12, 4, 'Tầng thiếu nhóm chứng', 'Một tầng chiếm 20% tổng thể và tất cả đều dùng thuốc mới. Các tầng khác có đủ hai nhóm. Có thể tính ATE bằng đối chiếu trực tiếp trong từng tầng không?',
    ['Không, một tầng thiếu đối chứng', 'Có, gán giá trị đối chứng bằng 0', 'Có, bỏ tầng đó khi tính ATE', 'Không, vì cỡ mẫu hai nhóm khác nhau'], 'Xét khả năng tính từng hiệu trước khi lấy trung bình.',
    'Chuẩn hóa cho toàn bộ quần thể đòi hỏi so sánh được ở các tầng đích.', 'Bỏ tầng đó làm đổi quần thể đích. Ngoại suy cần giả định bổ sung.');

  problem(13, 3, 'Nguy cơ tương đối', 'Theo dõi hai nhóm ban đầu không mắc bệnh. Nhóm phơi nhiễm có 36 ca mới trong 300 người, nhóm không phơi nhiễm có 12 trong 200. Tính RR của phơi nhiễm so với không phơi nhiễm.',
    2, 'Chia từng số ca cho đúng số người có nguy cơ.',
    'Hai nguy cơ lần lượt 0,12 và 0,06.', 'RR = 0,12/0,06 = 2.');
  problem(13, 3, 'Chênh nguy cơ', 'Nguy cơ ở nhóm can thiệp là 3%, ở nhóm chứng là 8%. Tính mức giảm tuyệt đối theo điểm phần trăm, lấy chứng trừ can thiệp.',
    5, 'Dùng hiệu thay vì tỉ số.',
    '0,08−0,03=0,05.', 'Đổi đơn vị được 5 điểm phần trăm.');
  concept(13, 2, 'Phân cụm', 'Một trường gán ngẫu nhiên phương pháp học cho 12 lớp, mỗi lớp 30 sinh viên. Rủi ro khi phân tích như 360 lần gán độc lập?',
    ['Có thể ước lượng sai số chuẩn quá thấp', 'Tự động loại bỏ ảnh hưởng giáo viên', 'Bảo đảm suy rộng cho mọi trường', 'Biến thử nghiệm thành thiết kế ghép cặp'], 'Nhận diện cấp được gán.',
    'Nhiều quan sát trong một cụm có thể cung cấp thông tin trùng nhau.', 'Chỉ 12 lớp nhận gán. Phân tích cần phản ánh cấu trúc theo lớp.');
  concept(13, 3, 'Giả định DiD', 'Để diễn giải chênh lệch kép theo hướng nhân quả, giả định xu hướng song song nói gì?',
    ['Nếu không can thiệp, hai nhóm có cùng mức thay đổi trung bình', 'Hai nhóm có cùng giá trị trung bình trước khi can thiệp', 'Hai nhóm phải có cùng số người ở mỗi thời điểm', 'Không có biến nào được phép thay đổi theo thời gian'], 'Xét xu hướng phản thực.',
    'DiD dùng thay đổi ở nhóm đối chứng để ước tính thay đổi nền của nhóm can thiệp.', 'Mức xuất phát có thể khác, điều cần so sánh là thay đổi nếu không có can thiệp.');
  concept(13, 2, 'A/B và dừng sớm', 'Nhóm kiểm tra p mỗi giờ và dừng ngay lần đầu p dưới 0,05 bằng kiểm định cố định thông thường. Rủi ro chính?',
    ['Tăng nguy cơ báo khác biệt giả', 'Luôn giảm sai lầm loại I', 'Tự động bảo đảm đủ lực kiểm định', 'Bảo đảm hai mẫu bằng nhau'], 'Mỗi lần nhìn là thêm một cơ hội vượt ngưỡng.',
    'Ngưỡng của một lần kiểm định không tự bảo toàn mức sai lầm qua nhiều lần xem.', 'Chốt trước thời điểm phân tích hoặc dùng thiết kế tuần tự phù hợp.');

  problem(14, 1, 'Khoảng cho hệ số góc', 'Hồi quy đơn cho b₁=1,8 và SE(b₁)=0,4. Với t*=2,1, tìm cận dưới của khoảng tin cậy hai phía cho β₁.',
    .96, 'SE đã được cho sẵn.',
    'Biên sai số là 2,1 × 0,4 = 0,84.', 'Cận dưới là 1,8−0,84 = 0,96.');
  problem(14, 1, 'Một bước gradient', 'Với hàm mất mát L(b)=(b−4)², bắt đầu b=1, tốc độ học 0,1. Tính b mới sau một bước gradient descent.',
    1.6, 'Xét dấu đạo hàm.',
    'L′(1)=2(1−4)=−6.', '1−0,1×(−6)=1,6.');
  problem(14, 2, 'Khôi phục RSS', 'Hồi quy có chặn, n=25 và 3 biến giải thích, RSE=2. Tính RSS.',
    84, 'Bình phương RSE.',
    'Bậc tự do bằng 21.', 'RSS = 4 × 21 = 84.');
  problem(14, 3, 'So sánh mô hình lồng nhau', 'Với n=40 và cùng biến đích, mô hình C có 2 biến, RSS=150. Mô hình D có 3 biến. Cả hai có chặn. Tìm RSS của D để hai R² hiệu chỉnh bằng nhau, TSS dương.',
    150*36/37, 'So sánh bình phương RSE.',
    'Mẫu số của C là 37 và của D là 36.', 'RSS_D/36 = 150/37 nên RSS_D = 5400/37.');
  problem(14, 3, 'VIF và sai số chuẩn', 'Giữ cố định phương sai nhiễu và độ biến thiên của x₁. Nếu VIF₁=9, SE của hệ số x₁ tăng mấy lần so với khi x₁ trực giao với các biến còn lại?',
    3, 'VIF nhân vào phương sai.',
    'SE là căn của phương sai.', '√9 = 3.');
  concept(14, 2, 'Đọc Q–Q plot', 'Đồ thị Q–Q chuẩn của phần dư lệch rõ ở hai đuôi. Giả định nào cần xem lại trực tiếp nhất?',
    ['Tính chuẩn của sai số', 'Mọi hệ số góc bằng 0', 'Không có đa cộng tuyến', 'Cỡ mẫu không đổi'], 'Trục tham chiếu là phân vị chuẩn.',
    'Q–Q so phân vị thực nghiệm với phân vị lý thuyết.', 'Lệch ở đuôi là dấu hiệu phân phối sai số có thể khác chuẩn.');

  problem(15, 1, 'Kiểm định chéo k phần', 'Chia đều 240 quan sát thành 6 phần để kiểm định chéo. Mỗi lượt dùng bao nhiêu quan sát để huấn luyện?',
    200, 'Giữ lại một phần để đánh giá.',
    'Mỗi phần có 40 quan sát.', 'Huấn luyện trên 240−40=200.');
  problem(15, 1, 'Sai số tuyệt đối', 'Giá trị thật là 2, 5, 8. Dự đoán tương ứng 3, 3, 11. Tính MAE.',
    2, 'Lấy trị tuyệt đối trước khi cộng.',
    'Ba sai số tuyệt đối là 1, 2 và 3.', 'Trung bình là 6/3=2.');
  problem(15, 2, 'Từ xác suất đến logit', 'Mô hình dự đoán p=0,8. Tính log-odds theo log tự nhiên.',
    Math.log(4), 'Đổi sang odds trước.',
    'Odds = 0,8/0,2 = 4.', 'ln 4 ≈ 1,3863.');
  problem(15, 2, 'Từ odds ratio đến xác suất', 'Ban đầu p=0,25. Sau can thiệp, odds gấp 2 lần. Xác suất mới là bao nhiêu?',
    .4, 'Hệ số nhân áp dụng cho odds.',
    'Odds tăng từ 1/3 lên 2/3.', 'Xác suất mới bằng (2/3)/(5/3)=0,4.');
  problem(15, 3, 'Ma trận nhầm lẫn', 'Nhãn thật là (1,0,1,0,1), xác suất dự đoán (0,9, 0,7, 0,5, 0,2, 0,3). Dự đoán dương nếu p≥0,5. Tính Precision.',
    2/3, 'Tính cả điểm bằng ngưỡng.',
    'Ba trường hợp đầu được gắn nhãn dương.', 'Có hai dương thật nên Precision=2/3.');
  problem(15, 3, 'Độ đặc hiệu', 'Mô hình cho TN=90, FP=10, FN=4 và TP=16. Tính độ đặc hiệu.',
    .9, 'Mẫu số là số âm thật.',
    'Có 90+10=100 âm thật.', 'Trong đó có 90 âm dự đoán đúng. Tỉ lệ là 0,9.');
  problem(15, 3, 'Mất cân bằng lớp', 'Lô 1000 sản phẩm có 30 sản phẩm lỗi. Bộ phân loại luôn dự đoán không lỗi. Tính Accuracy.',
    .97, 'Đếm số sản phẩm được gắn đúng nhãn.',
    'Có 970 sản phẩm tốt được phân loại đúng.', 'Accuracy=0,97 dù Recall lớp lỗi bằng 0.');
  problem(15, 3, 'F₁ từ hai chỉ số', 'Một bộ phân loại có Precision=0,9 và Recall=0,5. Tính F₁.',
    9/14, 'Dùng trung bình điều hòa.',
    'Tử số là 0,9 và mẫu số là 1,4.', 'F₁=9/14≈0,6429.');

  concept(3, 1, 'Khoảng chia histogram', 'Cho điểm liên tục từ 0 đến 100. Trong Plotnine, lớp nào yêu cầu mỗi khoảng chia rộng 5 điểm?',
    ['geom_histogram(binwidth=5)', 'geom_histogram(bins=5)', 'geom_histogram(center=5)', 'geom_histogram(boundary=5)'], 'Phân biệt độ rộng một khoảng và tổng số khoảng.',
    'binwidth quy định độ rộng trên thang của biến x.', 'bins yêu cầu số khoảng chia, nên bins=5 không có nghĩa là mỗi khoảng rộng 5 điểm.').code = true;
  concept(3, 1, 'So sánh mật độ', 'Hai nhóm có cỡ mẫu rất khác nhau. Với mỗi nhóm vẽ một histogram cùng khoảng chia. Trong aes của Plotnine, đặt y thế nào để diện tích mỗi histogram bằng 1?',
    ['y=after_stat("density")', 'y=after_stat("count")', 'y=after_stat("ncount")', 'y=after_stat("ndensity")'], 'Đại lượng trên trục y cần tính đến cả cỡ nhóm và độ rộng.',
    'Mật độ chuẩn hóa diện tích để so sánh hình dạng.', 'Mỗi chiều cao là tần số chia cho tích cỡ nhóm và độ rộng khoảng.').code = true;
  concept(3, 2, 'Các lớp trong Plotnine', 'Với ggplot(df, aes(x="x", y="y")) + geom_point() + geom_smooth(method="lm", se=False), đồ thị có gì?',
    ['Các điểm và đường hồi quy, không có dải tin cậy', 'Đường hồi quy và dải tin cậy, không có điểm', 'Các cột xếp chồng và đường hồi quy tuyến tính', 'Các điểm và dải tin cậy nhưng không có đường'], 'Đọc lần lượt từng lớp được cộng.',
    'Các lớp thừa hưởng ánh xạ x và y từ ggplot.', 'geom_point vẽ điểm. method="lm" khớp đường thẳng, se=False tắt dải bất định.').code = true;
  concept(3, 2, 'Đường theo nhóm', 'Mỗi cửa hàng có một hàng doanh thu cho mỗi tháng. Đã đặt x="thang", y="doanh_thu" trong aes. Cần thêm gì trong aes để geom_line() nối riêng từng cửa hàng, cùng màu?',
    ['group="cua_hang"', 'group="thang"', 'group="doanh_thu"', 'color="cua_hang"'], 'Cần chỉ rõ tập điểm thuộc cùng một đường.',
    'group xác định các quan sát được nối với nhau.', 'Dùng mã cửa hàng làm nhóm. group=1 sẽ nối chung các cửa hàng.').code = true;
  concept(3, 1, 'Boxplot theo nhóm', 'Muốn so sánh trung vị và IQR điểm giữa các lớp bằng Plotnine. Biến lop là phân loại và diem là số. Thành phần nào phù hợp?',
    ['ggplot(df, aes(x="lop", y="diem")) + geom_boxplot()', 'ggplot(df, aes(x="lop")) + geom_bar()', 'ggplot(df, aes(x="diem")) + geom_histogram()', 'ggplot(df, aes(x="lop", y="diem")) + geom_line()'],
    'Tìm biểu đồ thể hiện trực tiếp ba tứ phân vị.', 'Boxplot tóm tắt phân phối số trong từng nhóm.', 'Mỗi lớp có một hộp từ Q₁ đến Q₃ với vạch ở trung vị.').code = true;

  concept(9, 1, 'Tham số và thống kê', 'Từ toàn bộ sản phẩm tháng này, lấy ngẫu nhiên 200 chiếc thấy 12 chiếc lỗi. Đại lượng nào là tham số đang cần ước lượng?',
    ['Tỉ lệ lỗi của cả tháng', 'Số chiếc lỗi trong mẫu', 'Tỉ lệ lỗi của 200 chiếc đã xét', 'Số sản phẩm được lấy mẫu'], 'Xác định tổng thể trước khi xét mẫu.',
    'Tham số mô tả tổng thể. Thống kê tính từ mẫu dùng để ước lượng tham số đó.', 'Mục tiêu là p của cả tháng. Tỉ lệ lỗi quan sát là ước lượng điểm.');
  problem(9, 2, 'Sai số chuẩn ước lượng', 'Trong 200 sản phẩm độc lập có 12 chiếc lỗi. Dùng tỉ lệ mẫu để ước lượng sai số chuẩn của tỉ lệ lỗi.',
    Math.sqrt(.06*.94/200), 'Dùng dữ liệu hiện tại để ước lượng p.',
    'p̂=12/200=0,06.', 'SE=√(0,06 × 0,94 / 200) ≈ 0,0168.');
  concept(9, 3, 'Chọn khoảng tin cậy', 'Mẫu độc lập cỡ 12 từ tổng thể chuẩn, chỉ biết x̄ và s. Chọn phân phối để lập khoảng tin cậy chính xác hai phía cho μ.',
    ['t với 11 bậc tự do', 'Phân phối chuẩn tắc', 't với 12 bậc tự do', 'χ² với 11 bậc tự do'], 'Độ lệch chuẩn được biết hay phải ước lượng?',
    'Thay σ chưa biết bằng s làm thống kê chuẩn hóa có phân phối t khi mẫu đến từ tổng thể chuẩn.', 'Một bậc tự do dùng để ước lượng trung bình nên còn 11.');
  problem(10, 1, 'Đếm dãy bootstrap', 'Mẫu (2,2,5) được lấy lại 3 lần có hoàn lại. Trong 27 dãy chỉ số đồng khả năng, bao nhiêu dãy cho trung bình mẫu mới bằng 3?',
    12, 'Hai số 2 ban đầu là hai vị trí khác nhau.',
    'Tổng phải bằng 9, cần đúng một số 5 và hai số 2.', 'Chọn vị trí số 5 có 3 cách, hai lượt khác có 2² cách. Tổng 12.');
  problem(10, 1, 'SE chính xác của trung bình bootstrap', 'Mẫu (2,2,5). Lấy lại 3 lần có hoàn lại. Tính SE chính xác của trung bình bootstrap khi giữ mẫu gốc cố định.',
    Math.sqrt(2/3), 'Phân phối thực nghiệm dùng mẫu số n.',
    'Trung bình là 3, phương sai thực nghiệm là (1+1+4)/3=2.', 'SE*=√(2/3)≈0,8165.');
  concept(10, 1, 'Bootstrap và chệch chọn', 'Một khảo sát chỉ lấy khách hàng mua lại. Muốn ước lượng mức hài lòng của toàn bộ khách hàng. Tăng số mẫu bootstrap từ 1000 lên 1 triệu có giải quyết việc thiếu khách mua một lần không?',
    ['Không, vẫn thiếu nhóm đó', 'Có, vì số lượt đã đủ lớn', 'Có, nếu dùng trung vị mẫu', 'Có, nếu giữ nguyên cỡ mẫu'], 'Tập được phép rút lại gồm những ai?',
    'Bootstrap mô phỏng độ biến thiên theo phân phối thực nghiệm.', 'Thêm lượt làm giảm dao động mô phỏng nhưng không bổ sung thông tin của nhóm vắng mặt.');
  problem(10, 3, 'Hoán vị có giá trị trùng', 'Bốn người khác nhau có điểm 1, 2, 2, 5. Gán đều 2 người vào A và 2 vào B. Quan sát A=(1,2). Tính p một phía cho A có trung bình thấp hơn B dưới H₀ sắc bén.',
    1/3, 'Hai người cùng điểm vẫn là hai đơn vị.',
    'Tổng điểm A phải không quá 3. Có hai cách chọn người điểm 1 cùng một trong hai người điểm 2.', 'Chia cho C(4,2)=6 được 1/3.');
  problem(11, 1, 'Mẫu lớn chưa biết σ', 'Mẫu độc lập n=100 có x̄=48, s=10. Với H₀: μ=50 và H₁: μ &lt; 50, tính p-value theo xấp xỉ chuẩn mẫu lớn.',
    .022750132, 'Đối thuyết quyết định phía cần lấy.',
    'SE ước lượng là 1 nên z=−2.', 'P(Z≤−2)≈0,0228. Bác bỏ H₀ ở mức 5%.');
  problem(11, 1, 'Tra bảng t', 'Kiểm định hai phía cho t=−2,4 với 15 bậc tự do. Bảng cho P(T₁₅≥2,4)=0,0149. Tính p-value.',
    .0298, 'Bảng cho một đuôi.',
    'Đuôi trái dưới −2,4 cũng có xác suất 0,0149.', 'Nhân đôi được 0,0298.');
  concept(11, 3, 'Kết luận χ²', 'Kiểm định độc lập giữa ngành học và cách đi học cho χ²=8,2 với df=2. Ngưỡng đuôi phải 5% là 5,991. Đủ điều kiện áp dụng. Kết luận phù hợp?',
    ['Có bằng chứng hai biến liên hệ', 'Ngành học gây ra cách đi học', 'Chưa bác bỏ tính độc lập', 'Hệ số tương quan bằng 8,2'], 'χ² lớn biểu thị độ lệch lớn so với H₀.',
    'Kiểm định độc lập bác bỏ ở đuôi phải.', '8,2 lớn hơn 5,991 nên bác bỏ độc lập. Thiết kế này không chứng minh nhân quả.');
  concept(11, 2, 'Điều kiện hai tỉ lệ', 'Nhóm A có 1/40 ca đạt, nhóm B có 3/60. Kiểm định H₀: pA=pB với quy tắc mọi số đếm kỳ vọng ít nhất 10. Nhận xét đúng?',
    ['Chưa đủ điều kiện xấp xỉ', 'Luôn đủ vì tổng n=100', 'Luôn đủ vì mỗi mẫu trên 30', 'Phải dùng t ghép cặp'], 'Tính tỉ lệ chung dưới H₀.',
    'Cần xét số thành công và thất bại kỳ vọng trong từng nhóm.', 'Tỉ lệ gộp là 0,04. Số thành công kỳ vọng chỉ là 1,6 và 2,4.');

  // Editorial judgement from lesson objectives and Problem Sets. Weeks 9–11
  // have extra emphasis based on the instructor's guidance.
  const priority = {
    1: [2, 7, 12],
    2: [1, 3, 4, 14],
    3: [3, 7, 13, 14, 16, 20, 21],
    4: [1, 2, 5, 11, 13, 15],
    5: [1, 2, 7, 9, 17, 20, 21],
    6: [2, 7, 9, 12, 16, 21, 22],
    7: [2, 4, 7, 9, 15, 24, 25, 26],
    9: [1, 2, 3, 5, 7, 9, 10, 11, 13, 16, 18, 19, 20, 22, 24, 26, 28, 29],
    10: [2, 3, 5, 7, 8, 9, 11, 14, 15, 16, 17, 19, 20, 22, 24, 26, 27, 28],
    11: [1, 2, 3, 5, 7, 9, 10, 11, 12, 14, 15, 17, 19, 21, 22, 24, 25, 28, 30, 31, 32, 33],
    12: [1, 2, 5, 7, 13],
    13: [2, 5, 9, 11, 13],
    14: [1, 2, 5, 7, 9, 11],
    15: [2, 5, 7, 10, 11, 17]
  };
  for (const [week, positions] of Object.entries(priority)) {
    for (const n of positions) byId.get(week + '.' + n).priority = true;
  }
  for (const [id, q] of byId) {
    if (q.code) q.extra = q.week !== 3 || ['3.1', '3.2', '3.9', '3.18'].includes(id);
  }
})();
