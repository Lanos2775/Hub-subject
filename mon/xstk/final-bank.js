// Câu luyện tập phỏng theo 14 Problem Set MAT1052 (12 câu/tuần, code giới hạn Tuần 1–3).
// Trộn phương án khi tạo lượt làm; mỗi câu kèm đường dẫn tới đúng mục bài học trong xstk.html.
window.XSTK_FINAL = (() => {
  const bank = [];
  function add(week, exercise, question, answer, principle, ref, ...steps) {
    const choices = Array.isArray(answer) ? answer : null;
    const lesson = Array.isArray(ref)
      ? (ref.length === 3
          ? { id: String(ref[0]), heading: ref[1], label: ref[2] }
          : { id: String(week), heading: ref[0], label: ref[1] })
      : null;
    bank.push({
      week, exercise, question, choices,
      answer: choices ? choices[0] : answer,
      principle, lesson, steps
    });
  }

  function code(...args) {
    add(...args);
    bank[bank.length - 1].code = true;
  }

// --- Tuần 1: Các câu hỏi và Dữ liệu (12 câu: 9 add, 3 code · 5 điền số, 7 trắc nghiệm) ---
  add(1, 1, 'Trong tháng, 48/2.400 máy A và 21/700 máy B gặp sự cố. Tỉ lệ sự cố của B gấp mấy lần A?', 1.5,
    'So sánh rủi ro bằng tỉ số hai tỉ lệ có cùng thời gian theo dõi.',
    ['1.1 Cùng một con số, hai câu nói khác nhau', 'Tuần 1 · 1.1. Tỉ lệ, mẫu số & khẳng định từ dữ liệu'],
    'pA = 48/2400 = 0,02 và pB = 21/700 = 0,03.',
    'pB/pA = 0,03/0,02 = 1,5. Tuy có ít máy hỏng hơn, B có tỉ lệ hỏng cao hơn A 50%.');
  add(1, 2, 'Hệ thống A thành công 9/10 tác vụ dễ và 20/100 tác vụ khó; hệ thống B thành công 80/100 tác vụ dễ và 1/10 tác vụ khó. Khi gộp chung hai loại tác vụ, tính tỉ lệ thành công chung của hệ thống B.', 81/110,
    'Tỉ lệ gộp là trung bình có trọng số theo quy mô từng nhóm nên có thể đảo chiều so sánh từng nhóm.',
    ['3.3 Gộp dữ liệu âm thầm đổi nghĩa của', 'Tuần 1 · 3.3. Gộp dữ liệu & trọng số nhóm'],
    'Tổng số thành công của B là 80 + 1 = 81 trên tổng 100 + 10 = 110 tác vụ, nên tỉ lệ chung của B là 81/110 ≈ 0,7364.',
    'Với A, tổng thành công là 9 + 20 = 29 trên 10 + 100 = 110 tác vụ, tỉ lệ chung chỉ là 29/110 ≈ 0,2636.',
    'Dù A vượt B ở cả tác vụ dễ (90% > 80%) lẫn khó (20% > 10%), B làm 100/110 tác vụ dễ còn A gánh 100/110 tác vụ khó nên kết luận gộp bị đảo chiều.');
  add(1, 3, 'Nhiệt độ (°C) của ba bộ pin lần lượt là (10, 14), (20, 20, 20, 20) và (30). Tính nhiệt độ trung bình nếu mỗi bộ pin có trọng số bằng nhau.', 62/3,
    'Các phép đo lặp thuộc cùng một bộ pin. Mỗi pin đóng góp một trung bình.',
    ['3.3 Gộp dữ liệu âm thầm đổi nghĩa của', 'Tuần 1 · 3.3. Gộp dữ liệu & đổi nghĩa trung bình'],
    'Ba trung bình là (10 + 14)/2 = 12, 80/4 = 20 và 30.',
    'Trung bình cần tìm là (12 + 20 + 30)/3 = 62/3 ≈ 20,6667 °C.');
  add(1, 3, 'Ba bộ pin có các phép đo nhiệt độ (°C) là P1: (10, 14), P2: (20, 20, 20, 20) và P3: (30). Nếu bỏ ranh giới giữa các bộ pin và lấy trung bình của toàn bộ 7 phép đo gốc, kết quả bằng bao nhiêu °C?', 134/7,
    'Trung bình trên toàn bộ các hàng gán trọng số bằng nhau cho từng phép đo thay vì từng đối tượng độc lập.',
    ['4.2 Phép đo lặp: 100.000 hàng', 'Tuần 1 · 4.2. Phép đo lặp & trọng số đơn vị'],
    'Tổng cả 7 phép đo là 10 + 14 + 20 + 20 + 20 + 20 + 30 = 134 °C.',
    'Trung bình trên 7 phép đo là 134/7 ≈ 19,1429 °C, khác trung bình theo bộ pin (62/3 ≈ 20,6667 °C) vì P2 chiếm 4/7 trọng số.',
    '7 hàng phép đo không đồng nghĩa với 7 bộ pin độc lập; cần chọn cách gộp khớp câu hỏi về một bộ pin hay một phép đo.');
  add(1, 4, 'Khảo sát 10 sinh viên ghi cặp (mùa, sở thích): Xuân–Biển, Xuân–Núi, Hè–Biển, Hè–Biển, Hè–Núi, Thu–Núi, Thu–Núi, Đông–Biển, Đông–Núi, Đông–Biển. Khi lập bảng liên hợp mùa × sở thích, tính tỉ lệ chọn Biển trong nhóm mùa Hè.', 2/3,
    'Tỉ lệ trong hàng chia số đếm của ô cho tổng hàng tương ứng; sau khi gộp thành bảng đếm, thông tin chi tiết từng cá thể bị mất.',
    ['3.2 Một bảng, nhiều mức chi tiết', 'Tuần 1 · 3.2. Mức chi tiết hàng & bảng tổng hợp'],
    'Đếm từng hàng mùa: Xuân (1 Biển, 1 Núi; tổng 2), Hè (2 Biển, 1 Núi; tổng 3), Thu (0 Biển, 2 Núi; tổng 2), Đông (2 Biển, 1 Núi; tổng 3).',
    'Trong 3 sinh viên chọn mùa Hè có 2 người chọn Biển, nên tỉ lệ trong hàng là 2/3 ≈ 0,6667.',
    'Bảng liên hợp chỉ giữ số đếm gộp nên không còn khôi phục được thứ tự sinh viên hay các biến khác của từng cá thể.');
  add(1, 5, 'Một nghiên cứu quan sát thấy trong cùng nhóm tuổi và giới tính, người vừa bỏ thuốc lá có sức khỏe kém hơn người đang hút. Vì sao không được kết luận "bỏ thuốc làm sức khỏe xấu đi"?',
    ['Sức khỏe suy giảm có thể xảy ra trước rồi mới khiến người bệnh bỏ thuốc', 'Nhóm vừa bỏ thuốc có cỡ mẫu nhỏ hơn nên chưa thể tính tỉ lệ sức khỏe', 'Nghiên cứu đã kiểm soát tuổi và giới nên chênh lệch chắc chắn do bỏ thuốc', 'Chỉ cần tăng cỡ mẫu của cùng khảo sát quan sát này là chứng minh được nhân quả'],
    'Từ mối liên hệ trong dữ liệu quan sát sang khẳng định nhân quả luôn cần kiểm tra quá trình tạo dữ liệu và cơ chế ngược chiều.',
    ['1.3 Bốn loại khẳng định', 'Tuần 1 · 1.3. Bốn loại khẳng định & ranh giới nhân quả'],
    'Phát biểu "bỏ thuốc làm sức khỏe xấu đi" là khẳng định nhân quả, vượt quá phạm vi của một mối liên hệ quan sát được.',
    'Cơ chế ngược chiều rất hợp lý: nhiều người đang hút chỉ bỏ thuốc sau khi sức khỏe đã xấu đi hoặc được bác sĩ cảnh báo.',
    'Kết luận hợp lệ chỉ nên tóm tắt rằng trong dữ liệu quan sát, nhóm vừa bỏ thuốc có sức khỏe ghi nhận kém hơn nhóm đang hút.');
  add(1, 6, 'Một nghiên cứu trên các gia đình tự nguyện tại một địa điểm ghi nhận trẻ có nhiều mỡ cơ thể thường có mẹ kiểm soát nhiều hơn. Bài báo kết luận: "Mọi trẻ em đều có xu hướng như vậy và cha mẹ nên bớt kiểm soát con." Kết luận này vượt quá dữ liệu ở những bước suy luận nào?',
    ['Cả hai bước: tổng quát hóa từ mẫu tự nguyện và suy diễn nhân quả từ dữ liệu quan sát', 'Chỉ bước tổng quát hóa ra ngoài mẫu, còn lời khuyên bớt kiểm soát là suy trực tiếp từ dữ liệu', 'Chỉ bước suy diễn nhân quả, còn việc mở rộng cho mọi trẻ em là hợp lệ từ mẫu tự nguyện', 'Không bước nào vượt dữ liệu vì cả hai biến đều được đo trên cùng một nhóm gia đình'],
    'Cần kiểm tra riêng trục phạm vi (tóm tắt hay tổng quát hóa) và trục vai trò biến (liên hệ hay nhân quả).',
    ['1.4 Khi câu nói về quan hệ giữa hai biến', 'Tuần 1 · 1.4. Hai trục kiểm tra: phạm vi & nhân quả'],
    'Từ mẫu gia đình tự nguyện tại một địa điểm mà phát biểu cho "mọi trẻ em" là bước tổng quát hóa thiếu căn cứ đại diện.',
    'Lời khuyên "nên bớt kiểm soát" ngầm giả định kiểm soát gây tăng mỡ, bỏ qua khả năng chiều ngược lại (thấy con thừa cân nên mẹ kiểm soát ăn uống nhiều hơn) hoặc biến gây nhiễu chung.');
  add(1, 7, 'Phạm nhân tự nguyện đăng ký và hoàn thành khóa cải tạo boot camp có tỉ lệ tái phạm thấp hơn nhóm còn lại. Nếu mở rộng đúng quy trình tự nguyện này lên 100.000 tù nhân, khẳng định "boot camp làm giảm tái phạm" có trở thành nhân quả hợp lệ không?',
    ['Không, vì thiên lệch tự chọn đăng ký và điều kiện hoàn thành vẫn còn nguyên dù cỡ mẫu lớn', 'Có, vì cỡ mẫu 100.000 người đủ lớn để xóa bỏ mọi khác biệt ban đầu giữa hai nhóm', 'Có, miễn là đo thêm các biến nhân khẩu học của từng tù nhân trước khi ra tù', 'Có, nếu so sánh bằng tỉ lệ phần trăm tái phạm thay vì so sánh số đếm thô'],
    'Độ mạnh của khẳng định phụ thuộc vào quá trình tạo dữ liệu chứ không tự tăng theo số hàng trong bảng.',
    ['4.1 Khi dữ liệu không trả lời được câu hỏi', 'Tuần 1 · 4.1. Giới hạn quan sát & biến gây nhiễu ẩn'],
    'Hai nhóm đã khác nhau trước và trong khóa học: người tự nguyện thường có động lực thay đổi cao hơn, còn điều kiện "hoàn thành" đẩy người bỏ dở hoặc vi phạm về nhóm còn lại.',
    'Thu thập 100.000 hồ sơ bằng đúng cơ chế tự chọn chỉ phóng to thiên lệch sẵn có chứ không thay thế được phân nhóm ngẫu nhiên.');
  code(1, 8, 'Trong bảng pandas df, cột mã lớp (mã số hành chính của các lớp học cùng bậc) có các giá trị 101, 102, 203 và df.dtypes báo int64. Xét về thống kê đây là biến gì?',
    ['Định tính định danh', 'Định lượng liên tục', 'Định lượng rời rạc', 'Định tính thứ bậc'],
    'Loại biến phụ thuộc vào ý nghĩa của phép đo.',
    ['2.3 Bẫy thi kinh điển: Cột chứa số', 'Tuần 1 · 2.3. Bẫy dtype vs loại biến thống kê'],
    'Các số chỉ định danh lớp. Đổi mã mà giữ nguyên quan hệ cùng lớp sẽ giữ nguyên thông tin.',
    'Không có thứ tự tự nhiên hay khoảng cách có nghĩa. Đây là biến phân loại định danh.');
  code(1, 9, 'Trong pandas, penguins.shape trả về (344, 8). Điều gì chắc chắn đúng?',
    ['Bảng có 344 hàng và 8 cột', 'Có 344 cá thể độc lập', 'Mỗi cột có đủ 344 giá trị', 'Bảng có 8 hàng và 344 cột'],
    'Kích thước bảng chỉ mô tả hai trục dữ liệu.',
    ['4.3 Đọc cấu trúc bảng bằng pandas', 'Tuần 1 · 4.3. Đọc cấu trúc bảng bằng pandas'],
    'Phần tử thứ nhất đếm hàng, phần tử thứ hai đếm cột. Vậy có 344 hàng và 8 cột.',
    'Muốn đếm cá thể độc lập cần kiểm tra mã cá thể và thiết kế lấy mẫu. Giá trị thiếu vẫn chiếm ô trong bảng.');
  code(1, 9, 'Trên bảng penguins đọc bằng pandas, cột bill_length_mm (chiều dài mỏ tính bằng mm) có dtype float64. Nếu thay cột này bằng ba mức có thứ tự "short", "medium", "long" (dtype object), nhận xét nào đúng?',
    ['Đổi sang biến phân loại thứ bậc và mất khoảng cách chính xác giữa các cá thể', 'Đổi sang biến phân loại định danh vì dtype trong pandas chuyển thành object', 'Loại biến thống kê không đổi vì cả hai cột cùng mô tả chiều dài mỏ', 'Số hàng trong penguins.shape giảm xuống còn 3 hàng tương ứng ba mức nhãn'],
    'Rời rạc hóa một biến liên tục thành các nhãn có thứ tự tạo ra biến phân loại thứ bậc và làm mất độ mịn của phép đo.',
    ['2.2 Hệ thống phân loại biến (STAT 20)', 'Tuần 1 · 2.2. Hệ thống phân loại biến (STAT 20)'],
    'Chiều dài mỏ đo bằng mm là biến định lượng liên tục; ba mức short < medium < long giữ thứ tự tự nhiên nhưng không còn khoảng cách đo đều nên là biến phân loại thứ bậc.',
    'Số hàng của bảng không đổi, nhưng các cá thể rơi vào cùng một mức bị gộp nhãn nên mất chênh lệch cụ thể theo mm.');
  add(1, 10, 'Một bảng 6 hàng ghi các cột country, year (2000 và 2010), life_expectancy, population, region cho ba nước Vietnam, Japan và Kenya (mỗi nước 2 năm). Kết luận nào đúng về cấu trúc bảng này?',
    ['Mỗi hàng là một cặp quốc gia–năm nên 6 hàng không đồng nghĩa với 6 quốc gia độc lập', 'Giá trị region = Asia lặp lại ở 4 hàng chứng tỏ bảng bị trùng lặp bản ghi', 'Cột country chính là đơn vị quan sát của bảng chứ không phải một biến', 'Gộp sớm bảng thành 3 hàng vẫn giữ nguyên thông tin thay đổi tuổi thọ theo thời gian'],
    'Mức chi tiết của hàng xác định đơn vị quan sát; mỗi quốc gia được đo lặp qua nhiều năm và cột chỉ là biến ghi nhận thuộc tính.',
    ['2.1 Bộ ba nền tảng: Đơn vị quan sát', 'Tuần 1 · 2.1. Đơn vị quan sát, biến & phép đo lặp'],
    'Bảng có 6 hàng nhưng chỉ gồm 3 quốc gia khác nhau, mỗi nước đo lặp ở năm 2000 và 2010; đơn vị của một hàng là một cặp quốc gia–năm.',
    'country là một biến của bảng, còn region = Asia lặp lại ở nhiều hàng là bình thường vì nhiều cặp quốc gia–năm cùng thuộc châu Á.',
    'Gộp sớm thành 1 hàng mỗi quốc gia sẽ nén mất thông tin từng năm nên không thể theo dõi biến thiên tuổi thọ theo thời gian.');

// --- Tuần 2: Tóm tắt dữ liệu (12 câu: 8 add, 4 code · 6 điền số, 6 trắc nghiệm) ---
  add(2, 1, 'Chọn ngẫu nhiên một hồ sơ trong 10.000 hồ sơ (gồm 1.495 hồ sơ chung, 3.858 hồ sơ thuê nhà và 362 hồ sơ vừa chung vừa thuê). Biết hồ sơ được chọn là hồ sơ chung, tính xác suất hồ sơ đó thuê nhà.', 362/1495,
    'Xác suất có điều kiện là tỉ lệ của phần giao trong nhóm đã biết.',
    ['1.3 Một ô – Ba mẫu số', 'Tuần 2 · 1.3. Một ô – Ba mẫu số trong bảng liên hợp'],
    'Gọi C là hồ sơ chung, T là thuê nhà. Có 1.495 hồ sơ thuộc C, trong đó 362 thuộc T.',
    'P(T | C) = n(T ∩ C)/n(C) = 362/1495 ≈ 0,2421. Dùng 3.858 làm mẫu số sẽ đảo chiều điều kiện.');
  add(2, 2, 'Dãy 11 quan sát 8, 11, 7, 7, 8, 11, 9, 6, 10, 7, 9 được nhóm vào ba khoảng [6, 8), [8, 10), [10, 12). Thay mọi quan sát trong mỗi khoảng bằng trung điểm khoảng đó (7, 9 hoặc 11) để tạo dãy mới x* có cùng histogram. Tính trung bình cộng của dãy mới x*.', 97/11,
    'Histogram nén từng quan sát vào khoảng nên nhiều dãy dữ liệu khác trung bình và trung vị vẫn có thể sinh ra cùng một histogram.',
    ['2.1 Dot plot, Histogram, Độ rộng khoảng chia', 'Tuần 2 · 2.1. Histogram & thông tin bị nén'],
    'Sắp tăng dãy gốc: 6, 7, 7, 7, 8, 8, 9, 9, 10, 11, 11. Ba khoảng [6, 8), [8, 10), [10, 12) lần lượt chứa 4, 4 và 3 quan sát.',
    'Thay bằng trung điểm cho dãy x* gồm bốn số 7, bốn số 9 và ba số 11; tổng là 4 × 7 + 4 × 9 + 3 × 11 = 97.',
    'Trung bình của x* là 97/11 ≈ 8,8182, khác trung bình dãy gốc (93/11 ≈ 8,4545) và trung vị cũng tăng từ 8 lên 9 dù hai histogram giống hệt nhau.');
  add(2, 3, 'Điểm đã sắp tăng là 57, 66, 69, 71, 72, 73, 74, 77, 78, 78, 79, 79, 81, 81, 82, 83, 83, 88, 89, 94. Dùng trung vị của từng nửa để tính khoảng tứ phân vị.', 10,
    'IQR đo độ rộng của phần giữa phân phối.',
    ['3.2 Tứ phân vị', 'Tuần 2 · 3.2. Tứ phân vị & khoảng tứ phân vị IQR'],
    'Q₁ = (72 + 73)/2 = 72,5. Q₃ = (82 + 83)/2 = 82,5.',
    'IQR = Q₃ − Q₁ = 10 điểm. Hai hàng rào là 57,5 và 97,5 nên 57 là ngoại lệ theo quy tắc 1,5 IQR.');
  add(2, 3, 'Dãy 20 điểm đã sắp tăng là 57, 66, 69, 71, 72, 73, 74, 77, 78, 78, 79, 79, 81, 81, 82, 83, 83, 88, 89, 94 với Q₁ = 72,5 và Q₃ = 82,5. Theo quy tắc 1,5 IQR, đầu râu dưới của biểu đồ hộp nằm tại giá trị nào?', 66,
    'Đầu râu dưới của biểu đồ hộp nằm tại quan sát thực tế nhỏ nhất không thấp hơn hàng rào dưới Q₁ − 1,5 IQR.',
    ['3.3 Giải phẫu Biểu đồ hộp', 'Tuần 2 · 3.3. Biểu đồ hộp, hàng rào 1,5 IQR & đầu râu'],
    'Tính IQR = 82,5 − 72,5 = 10 và hàng rào dưới Q₁ − 1,5 × IQR = 72,5 − 15 = 57,5.',
    'Do 57 < 57,5 nên 57 được tách ra làm điểm ngoại lệ.',
    'Quan sát nhỏ nhất còn nằm trong hàng rào dưới là 66, nên đầu râu dưới đặt tại 66 (không phải 57 hay 57,5).');
  add(2, 4, 'Cho 5 lãi suất (%) đầu tiên của bộ loan50: 10,90; 9,92; 26,30; 9,92; 9,43 (tính trực tiếp trên các số này). Chọn hằng số c tối thiểu hóa tổng sai số tuyệt đối L₁(c) = ∑|xᵢ − c|. Tính giá trị nhỏ nhất của L₁(c).', 17.85,
    'Trung vị tối thiểu hóa tổng sai số tuyệt đối L₁(c), còn trung bình tối thiểu hóa tổng bình phương sai số L₂(c).',
    ['2.3 Trung bình', 'Tuần 2 · 2.3. Trung bình, trung vị & tối ưu sai số'],
    'Sắp tăng 5 giá trị: 9,43; 9,92; 9,92; 10,90; 26,30 nên trung vị là c = 9,92.',
    'Các độ lệch tuyệt đối tại c = 9,92 lần lượt là 0,49; 0; 0; 0,98 và 16,38.',
    'Giá trị nhỏ nhất L₁(9,92) = 0,49 + 0 + 0 + 0,98 + 16,38 = 17,85 (nhỏ hơn L₁(x̄) = 26,012 tại x̄ = 13,294).');
  code(2, 5, 'Trong pandas, Series s chứa các giá trị 2, NaN, 4, 6. s.dropna().std() cho kết quả nào?',
    ['2', '√(8/3)', '4', 'NaN'],
    'Series.std() mặc định tính độ lệch chuẩn mẫu với ddof = 1.',
    ['3.1 Phương sai mẫu', 'Tuần 2 · 3.1. Phương sai mẫu & độ lệch chuẩn (ddof=1)'],
    'Còn n = 3 số có trung bình 4. Tổng bình phương độ lệch là 4 + 0 + 4 = 8.',
    's² = 8/(3 − 1) = 4 nên s = 2.');
  add(2, 5, 'Trên cùng tập dữ liệu độ trễ chuyến bay arr_delay, ta vẽ hai histogram với độ rộng khoảng chia lần lượt 5 phút và 30 phút. Nhận xét nào đúng?',
    ['Mean, median, SD và IQR dữ liệu gốc giữ nguyên; số đỉnh nhỏ trên hình có thể đổi', 'Mean và SD của dữ liệu gốc thay đổi theo độ rộng khoảng, chỉ median giữ nguyên', 'Nếu hình khoảng chia 5 phút có 3 đỉnh nhỏ thì phân phối chắc chắn có 3 mốt thực', 'Độ rộng khoảng chia càng lớn càng bộc lộ rõ các đỉnh nhỏ và chi tiết phân phối'],
    'Độ rộng khoảng chia ảnh hưởng tới độ mịn và các đỉnh cục bộ trên histogram, không làm đổi các đặc trưng số tính trên dữ liệu gốc.',
    ['2.1 Dot plot, Histogram, Độ rộng khoảng chia', 'Tuần 2 · 2.1. Độ rộng khoảng chia trên histogram'],
    'Mean, median, SD và IQR được tính trực tiếp từ danh sách giá trị arr_delay gốc nên không thay đổi khi chỉ đổi bin width.',
    'Khoảng chia quá hẹp dễ sinh đỉnh nhiễu, còn khoảng chia quá rộng làm mờ chi tiết; do đó số đỉnh nhỏ không bền vững theo cách chia khoảng.');
  add(2, 6, 'Histogram số giờ làm việc mỗi tuần tự báo cáo (hrs1) với độ rộng khoảng 1 giờ cho thấy một cột nhọn nổi bật tại đúng 40 giờ (chiếm khoảng 40% mẫu). Kết luận nào phù hợp với dữ liệu?',
    ['40 giờ phổ biến nhất, có thể do lịch làm việc hoặc do làm tròn khi khai báo', 'Histogram chứng minh đa số (trên 50%) người trả lời thực sự làm đúng 40 giờ mỗi tuần', 'Cột nhọn tại 40 giờ là bằng chứng khẳng định người trả lời đã khai sai giờ làm việc', 'Đổi độ rộng khoảng từ 1 giờ sang 5 giờ sẽ tách riêng giá trị đúng 40 giờ rõ nét hơn'],
    'Cần phân biệt mẫu hình mô tả trong dữ liệu với các cơ chế hành vi hoặc cơ chế đo lường cùng có thể tạo ra mẫu hình đó.',
    ['2.2 Bốn ý mô tả phân phối số', 'Tuần 2 · 2.2. Mô tả phân phối & phân biệt mẫu hình với cơ chế'],
    'Khoảng 40% chưa phải đa số (trên 50%), và mở rộng bin width lên 5 giờ sẽ gộp 40 giờ chung với các số lân cận nên làm mờ đỉnh đúng 40 giờ.',
    'Cột nhọn tại 40 giờ tương thích với cả lịch làm việc chuẩn 40 giờ/tuần lẫn thói quen làm tròn khi tự báo cáo; cần dữ liệu đo độc lập để phân biệt hai cơ chế.');
  code(2, 7, 'Trong pandas, Series h chứa số giờ học nguyên dương tự báo cáo mỗi tuần của sinh viên (đã bỏ NaN). Lệnh nào tính tỉ lệ sinh viên báo cáo số giờ là bội của 5 để kiểm tra hiện tượng tụ số tròn (heaping)?',
    ['(h % 5 == 0).mean()', '(h % 5 == 0).sum()', 'h.value_counts().mean()', '(h % 5 != 0).mean()'],
    'Trung bình của một dãy logic True/False chính là tỉ lệ phần tử thỏa điều kiện.',
    ['4.4 Đọc nhanh code pandas Tuần 02', 'Tuần 2 · 4.4. Đọc nhanh code pandas Tuần 02'],
    'Biểu thức h % 5 == 0 tạo ra Series gồm True (là bội của 5) và False (không phải bội của 5).',
    'Hàm .mean() tính trung bình của 1 và 0 nên trả về đúng tỉ lệ bội của 5 (mốc tham chiếu đều là 20%); còn .sum() chỉ trả về số đếm thô.');
  code(2, 8, 'Bảng pandas flights có cột carrier (hãng bay) và arr_delay (độ trễ khi đến). Muốn so sánh tỉ lệ trễ theo hãng trên các chuyến biết cả hãng lẫn độ trễ đến, nên lọc bảng flights thế nào trước khi tính?',
    ['flights.dropna(subset=["carrier", "arr_delay"])', 'flights.dropna(subset=["carrier"]).fillna(0)', 'flights.dropna(subset=["arr_delay"]).fillna(0)', 'flights.fillna({"carrier": 0, "arr_delay": 0})'],
    'Mẫu số của mỗi hãng gồm các chuyến xác định được trạng thái trễ.',
    ['4.4 Đọc nhanh code pandas Tuần 02', 'Tuần 2 · 4.4. Lọc dữ liệu thiếu & mẫu số theo nhóm'],
    'Thiếu carrier thì không gán được hãng. Thiếu arr_delay thì không biết chuyến có trễ hay không.',
    'Dùng dropna với subset gồm hai cột trên để loại hàng thiếu ít nhất một trường cần thiết. Điền 0 sẽ coi chuyến chưa rõ là đúng giờ.');
  code(2, 9, 'Trong pandas, Series x (không chứa NaN) có x.mean() = 4200, x.median() = 4050 và x.std() = 800. Đặt x_star = 2 * x.mean() - x. Tính x_star.median().', 4350,
    'Dưới biến đổi tuyến tính Y = aX + b, trung vị biến đổi theo a·Med(X) + b; phản chiếu quanh trung bình giữ nguyên mean và SD nhưng đảo chiều lệch.',
    ['4.2 Phép biến đổi tuyến tính', 'Tuần 2 · 4.2. Phép biến đổi tuyến tính & phản chiếu phân phối'],
    'Phép biến đổi x* = (−1)x + 2x̄ đảo thứ tự các giá trị nhưng giá trị đứng giữa vẫn ánh xạ sang giá trị đứng giữa.',
    'Suy ra x_star.median() = 2 × 4200 − 4050 = 4350.',
    'Đồng thời x_star.mean() vẫn là 4200 và x_star.std() vẫn là |−1| × 800 = 800, chứng tỏ hai phân phối cùng mean và SD vẫn có thể lệch ngược chiều.');
  add(2, 10, 'Bộ dữ liệu khảo sát GPA (thang chuẩn 0–4) chứa một quan sát ghi 4,6 được tài liệu xác nhận là lỗi nhập liệu. Nhận xét nào đúng khi xử lý và tóm tắt dữ liệu này?',
    ['Mean và SD giảm mạnh hơn median và IQR; chỉ loại điểm 4,6 vì có bằng chứng lỗi dữ liệu', 'Median và IQR thay đổi mạnh hơn mean và SD khi loại bỏ điểm 4,6 khỏi tập dữ liệu', 'Mọi quan sát vượt ngoài hàng rào 1,5 IQR trong mọi bộ dữ liệu đều bắt buộc phải xóa', 'Vì median và IQR bền vững hơn nên luôn tốt hơn mean và SD cho mọi mục tiêu phân tích'],
    'Median và IQR bền vững trước giá trị cực đoan hơn mean và SD; việc loại bỏ ngoại lệ đòi hỏi bằng chứng lỗi dữ liệu và lựa chọn thước đo phụ thuộc mục tiêu phân tích.',
    ['4.1 Tính bền vững (Robustness)', 'Tuần 2 · 4.1. Tính bền vững & xử lý ngoại lệ'],
    'Mean và SD sử dụng trực tiếp độ lớn và bình phương độ lệch của mọi điểm nên giảm rõ khi bỏ 4,6, còn median và IQR chỉ phụ thuộc thứ hạng nên gần như không đổi.',
    'Điểm 4,6 vượt thang tối đa 4 và có tài liệu xác nhận lỗi nhập nên được loại; ngược lại, giá trị cực đoan có thật không được tùy tiện xóa.',
    'Không thể kết luận median/IQR luôn tốt hơn mean/SD mà phải căn cứ mục tiêu phân tích và hàm mất mát.');

// --- Tuần 3: Đồ họa, điều kiện hóa và cấu trúc ẩn (12 câu: 8 add, 4 code · 6 điền số, 6 trắc nghiệm) ---
  code(3, 1, 'Trong bảng pandas df, toàn bộ các dòng có species == "Gentoo" gồm đúng 4 dòng với body_mass_g (đơn vị gam) lần lượt là 4500, 5700, 4450, 5700. Tính df.loc[df["species"] == "Gentoo", "body_mass_g"].mean() theo gam.', 5087.5,
    'Lọc giữ từng quan sát thỏa điều kiện rồi tính trung bình trên cột đã chọn.',
    ['3.2 Chọn cột (Select) vs. Lọc hàng (Filter)', 'Tuần 3 · 3.2. Chọn cột & lọc hàng trong pandas'],
    'Bốn dòng Gentoo đóng góp 4500 + 5700 + 4450 + 5700 = 20350 g.',
    'Trung bình là 20350/4 = 5087,5 g.');
  code(3, 1, 'Trong bảng pandas df, mỗi hàng là một cá thể có cột species hợp lệ (không thiếu). Lệnh pandas nào đếm số hàng theo loài kể cả khi cột body_mass_g bị thiếu?',
    ['df.groupby("species")["body_mass_g"].size()', 'df.groupby("species")["body_mass_g"].count()', 'df.groupby("species")["body_mass_g"].nunique()', 'df.groupby("species")["body_mass_g"].mean()'],
    'Khóa nhóm xác định các hàng cùng loài. Phép tổng hợp quyết định đại lượng được đếm.',
    ['4.1 Lọc vs. Nhóm', 'Tuần 3 · 4.1. Lọc vs. Nhóm & đếm hàng size vs count'],
    'groupby("species") chia bảng theo loài. size() trả về số hàng mỗi nhóm.',
    'count() trên cột khối lượng bỏ qua giá trị thiếu nên có thể đếm hụt.');
  add(3, 2, 'Trong 342 cá thể, 94 con nặng từ 3,5 đến dưới 4 kg. Histogram có tổng diện tích bằng 1. Tính chiều cao cột này theo kg⁻¹.', 94/171,
    'Diện tích cột bằng tần suất tương đối.',
    ['1.1 Bốn thành phần cấu tạo mọi biểu đồ', 'Tuần 3 · 1.1. Thành phần biểu đồ & thang mật độ'],
    'Độ rộng là 4 − 3,5 = 0,5 kg. Diện tích là 94/342.',
    'Chiều cao = (94/342)/0,5 = 94/171 ≈ 0,5497 kg⁻¹.');
  add(3, 3, 'Hai mẫu cùng kích thước có số quan sát bằng nhau trong từng khoảng của cùng một histogram. Kết luận nào bắt buộc đúng?',
    ['Tần suất mỗi khoảng bằng nhau', 'Hai trung bình bằng nhau', 'Hai giá trị trung vị bằng nhau', 'Hai giá trị lớn nhất bằng nhau'],
    'Histogram chỉ giữ thông tin gộp theo khoảng.',
    ['1.1 Bốn thành phần cấu tạo mọi biểu đồ', 'Tuần 3 · 1.1. Histogram như phép nén dữ liệu'],
    'Với mỗi khoảng k, hai mẫu cùng n và cùng số đếm nₖ nên cùng nₖ/n.',
    'Ví dụ hai mẫu (1, 2) và (3, 4) cùng nằm trong khoảng [0, 5) nhưng khác trung bình, trung vị và cực đại.');
  add(3, 4, 'Trong 83 loài động vật có vú (msleep), khoảng số giờ ngủ [8, 12) và khoảng [12, 20] đều chứa đúng 31 loài. Trên histogram mật độ, chiều cao cột [8, 12) gấp mấy lần chiều cao cột [12, 20]?', 2,
    'Trên histogram mật độ, diện tích biểu diễn tỉ lệ quan sát còn chiều cao bằng diện tích chia độ rộng khoảng.',
    ['1.3 Dạng hình học phải khớp đơn vị quan sát', 'Tuần 3 · 1.3. Dạng hình học, mật độ & khoảng không đều'],
    'Hai khoảng có cùng diện tích 31/83 nhưng độ rộng lần lượt là 12 − 8 = 4 giờ và 20 − 12 = 8 giờ.',
    'Chiều cao cột [8, 12) là (31/83)/4 = 31/332 giờ⁻¹, còn chiều cao cột [12, 20] là (31/83)/8 = 31/664 giờ⁻¹.',
    'Tỉ số chiều cao bằng (31/332)/(31/664) = 8/4 = 2. Vẽ bốn cột bằng nhau về độ rộng theo số đếm chỉ là bar chart theo nhãn, không phải histogram trục liên tục.');
  add(3, 5, 'Giả sử tỉ lệ cá thể nặng trên 4000 g của ba loài chim cánh cụt lần lượt là Adelie 23,2%, Chinstrap 22,1% và Gentoo 99,2%. Xét cơ cấu mới gồm 10% Adelie, 10% Chinstrap và 80% Gentoo. Tính tỉ lệ biên nặng trên 4000 g theo cơ cấu mới này.', 0.8389,
    'Tỉ lệ biên là trung bình có trọng số của các tỉ lệ có điều kiện theo cơ cấu nhóm nên biến thiên mạnh khi đổi trọng số nhóm.',
    ['5.2 Nhóm ẩn trên hai biến số', 'Tuần 3 · 5.2. Tỉ lệ gộp che giấu cấu trúc nhóm'],
    'Tỉ trọng ba loài trong mẫu mới lần lượt là 0,10; 0,10 và 0,80.',
    'Tỉ lệ biên = 0,10 × 0,232 + 0,10 × 0,221 + 0,80 × 0,992 = 0,0232 + 0,0221 + 0,7936 = 0,8389 (83,89%).',
    'Dù tỉ lệ của từng loài không đổi, chỉ cần thay đổi cơ cấu nhóm đã kéo tỉ lệ biên từ 50,3% lên 83,89%.');
  code(3, 6, 'Trong plotnine, để vẽ histogram phân phối biến poverty với màu tô cố định "steelblue" và tách khung theo biến metro trên bảng county, đoạn mã nào đặt đúng ánh xạ (aes) và thiết lập (setting)?',
    ['ggplot(county, aes(x="poverty")) + geom_histogram(fill="steelblue") + facet_wrap("~metro")', 'ggplot(county, aes(x="poverty", fill="steelblue")) + geom_histogram() + facet_wrap("~metro")', 'ggplot(county, aes(x="poverty", fill="metro")) + geom_histogram() + facet_wrap("~metro")', 'ggplot(county, aes(x="poverty", y="metro")) + geom_histogram(fill="steelblue")'],
    'Trong Ngữ pháp đồ họa, ánh xạ tên cột đặt bên trong aes(...), còn thiết lập hằng số đặt ngoài aes(...) ngay trong lớp geom_*().',
    ['1.2 Ánh xạ (aes) hay Thiết lập', 'Tuần 3 · 1.2. Ánh xạ (aes) hay Thiết lập (Setting)'],
    'Biến poverty ánh xạ lên trục ngang qua aes(x="poverty"); màu cố định "steelblue" là thiết lập hằng số nên đặt ngoài aes trong geom_histogram(fill="steelblue").',
    'Nếu đặt fill="steelblue" bên trong aes(...), plotnine coi chuỗi "steelblue" như một nhãn biến và tô màu mặc định kèm chú giải sai.',
    'facet_wrap("~metro") chia khung biểu đồ để điều kiện hóa theo biến metro.');
  add(3, 6, 'Trên bộ dữ liệu county (nhóm non-metro có số quận/hạt đông gấp gần đôi nhóm metro), khi so sánh phân phối tỉ lệ nghèo poverty giữa hai nhóm bằng histogram, cách làm nào hợp lý nhất?',
    ['Dùng chung mốc khoảng chia và đưa trục tung về mật độ hoặc tỉ lệ trong từng nhóm', 'Giữ trục tung theo số đếm quận/hạt để thấy nhóm nào có phân phối tập trung hơn', 'Chọn độ rộng khoảng chia riêng cho từng nhóm sao cho hai hình trông mịn ngang nhau', 'Chỉ cần đối chiếu hai số trung bình là đủ thay thế việc so sánh hai histogram'],
    'Muốn so sánh hình dạng phân phối giữa các nhóm khác kích thước cần cố định cùng mốc khoảng chia và chuẩn hóa diện tích mỗi nhóm về cùng thang tỉ lệ hoặc mật độ.',
    ['2.2 Cùng số liệu, khác ấn tượng', 'Tuần 3 · 2.2. Cùng số liệu, khác ấn tượng đồ họa'],
    'Nếu dùng số đếm trên trục tung, nhóm non-metro đông hơn sẽ có các cột cao hơn ngay cả khi phân phối không tập trung hơn.',
    'Chuẩn hóa diện tích mỗi nhóm về 100% cùng hệ bin edges chung cho phép so sánh công bằng vị trí, độ trải rộng, đuôi và vùng chồng lấp.');
  code(3, 7, 'Trong pandas, một mẫu 10 độ tuổi vận động viên là age = pd.Series([20, 25, 30, 32, 35, 38, 40, 41, 45, 50]). Tính kết quả của (age % 10).isin([0, 5]).mean().', 0.7,
    'Tỉ lệ giá trị kết thúc bằng 0 hoặc 5 giúp phát hiện hiện tượng tụ số tròn (heaping), nhưng tự nó chưa đủ kết luận người chạy khai gian tuổi.',
    ['2.1 Chuỗi thời gian arbuthnot', 'Tuần 3 · 2.1. Dấu vết ghi sổ & quá trình thu thập dữ liệu'],
    'Dãy chữ số hàng đơn vị age % 10 là 0, 5, 0, 2, 5, 8, 0, 1, 5, 0.',
    'Có 7/10 phần tử thuộc {0, 5} (20, 25, 30, 35, 40, 45, 50) nên .mean() trả về 7/10 = 0,7.',
    'Mốc tham chiếu mô tả nếu 10 chữ số cuối phân bố gần đều là 20%, song vẫn cần xem thêm cơ chế phân hạng hoặc ghi nhận dữ liệu trước khi suy diễn nguyên nhân.');
  add(3, 8, 'Trên histogram điểm tổng kết course_grade (độ rộng khoảng 1 điểm) có một đỉnh nhỏ ngay trên mốc điểm tròn. Cách điều tra nào đúng nhất đối với giả thuyết "giảng viên đã nâng điểm cho sinh viên qua mốc"?',
    ['Thử nhiều độ rộng khoảng, tách theo học kỳ và đối chiếu điểm từng bài thi thành phần', 'Dựa vào đỉnh ngay trên mốc khi chia khoảng 1 điểm để kết luận có nâng điểm', 'Đổi sang khoảng chia 5 điểm mà đỉnh biến mất thì chứng tỏ chắc chắn không hề có nâng điểm', 'Nếu đỉnh xuất hiện trên bảng gộp thì chắc chắn tất cả các học kỳ riêng lẻ đều lặp lại đỉnh đó'],
    'Một đồ họa đúng số chỉ cung cấp bằng chứng mô tả; cần kiểm tra độ bền theo bin width và điều kiện hóa theo nhóm con trước khi bàn tới cơ chế.',
    ['4.1 Lọc vs. Nhóm', 'Tuần 3 · 4.1. Điều kiện hóa theo nhóm để kiểm tra mẫu hình'],
    'Đỉnh hẹp ở khoảng chia 1 điểm có thể là dao động mẫu nhỏ, đến từ một học kỳ đơn lẻ hoặc từ quy tắc làm tròn và điểm cộng công khai.',
    'Cần kiểm tra đồng thời các bin width, điều kiện hóa theo semester và đối chiếu exam1, exam2, exam3; biểu đồ tự nó không chứng minh thao túng điểm.');
  add(3, 9, 'Trên 10.000 khoản vay đã được cấp (loans_full_schema), mức biên cho thấy người thuê nhà (RENT) có lãi suất trung bình cao hơn người có nhà, nhưng khi điều kiện hóa theo hạng tín dụng (grade) thì chênh lệch thu hẹp rõ hoặc mất đi. Nhận xét nào đúng?',
    ['Khác biệt về cơ cấu hạng tín dụng có thể giải thích chênh lệch lãi suất giữa hai nhóm', 'Vì chênh lệch thu hẹp khi chia theo hạng tín dụng nên chắc chắn đây là nghịch lý Simpson đảo chiều', 'Chênh lệch biên chứng tỏ trạng thái thuê nhà trực tiếp làm tăng lãi suất mà người vay phải trả', 'Mẫu 10.000 khoản vay đã đủ lớn để tổng quát hóa cho mọi người nộp đơn kể cả hồ sơ bị từ chối'],
    'Điều kiện hóa theo biến phân tầng giúp tách tác động cơ cấu trọng số; chỉ gọi là đảo chiều kiểu Simpson khi chiều so sánh đảo ngược, và dữ liệu chọn lọc không suy rộng tùy tiện.',
    ['5.1 Giải phẫu cơ chế trọng số của Nghịch lý Simpson', 'Tuần 3 · 5.1. Cơ chế trọng số & điều kiện hóa theo nhóm'],
    'Nhóm thuê nhà chiếm tỉ trọng lớn hơn ở các hạng tín dụng rủi ro cao (lãi suất cao), nên lãi suất biên bị kéo lên dù trong cùng một grade khác biệt rất nhỏ.',
    'Nghịch lý Simpson yêu cầu kết luận biên đảo chiều hoàn toàn so với trong từng nhóm con, không phải mọi trường hợp chênh lệch thu hẹp.',
    'Dữ liệu chỉ gồm các khoản vay đã thực sự được cấp nên không đại diện cho mọi người nộp đơn và không hỗ trợ khẳng định nhân quả.');
  add(3, 10, 'Trong một mẫu sinh nở theo tuổi mẹ: nhóm 25–29 tuổi có 40 ca sinh non trên tổng 320 ca sinh; nhóm 35–39 tuổi có 25 ca sinh non trên tổng 125 ca sinh. Tính tỉ lệ sinh non (prematurity rate) của nhóm tuổi có nguy cơ sinh non cao hơn.', 0.2,
    'Histogram phân bố tuổi mẹ trong các ca sinh non cho thấy phân phối số ca xảy ra P(tuổi | sinh non), không phải nguy cơ sinh non P(sinh non | tuổi).',
    ['4.2 Thứ tự lọc và nhóm đổi hẳn câu hỏi', 'Tuần 3 · 4.2. Thứ tự lọc & nhóm làm đổi hẳn mẫu số'],
    'Nhóm 25–29 tuổi có tỉ lệ sinh non = 40/320 = 1/8 = 0,125 (12,5%).',
    'Nhóm 35–39 tuổi có tỉ lệ sinh non = 25/125 = 1/5 = 0,2 (20%).',
    'Dù nhóm 25–29 có nhiều ca sinh non hơn (40 > 25) do tổng số ca sinh lớn hơn, nhóm 35–39 mới có nguy cơ sinh non cao hơn với tỉ lệ 0,2.');

// === TUẦN 4: Tương quan và Hồi quy (12 câu: 6 điền số, 6 trắc nghiệm) ===
  add(4, 2, 'Bốn cặp (điểm món ăn, giá USD) là (22,43), (20,32), (20,34), (22,39). Tính hệ số góc (USD/điểm) của đường hồi quy tuyến tính bình phương tối thiểu (OLS) dự đoán giá theo điểm món ăn, có hệ số chặn.', 4,
    'Đường hồi quy tối thiểu hóa tổng bình phương phần dư.',
    ['Công thức nghiệm OLS & Cách diễn giải 4 phần', 'Tuần 4 · 2.1 Công thức nghiệm OLS'],
    'Trung bình x là 21, trung bình y là 37. Độ lệch x là (1, −1, −1, 1), độ lệch y là (6, −5, −3, 2).',
    'Sxx = 4 và Sxy = 6 + 5 + 3 + 2 = 16. Hệ số góc b = Sxy/Sxx = 4 USD/điểm.',
    'Hệ số chặn a = 37 − 4 × 21 = −47. Đường ước lượng là ŷ = −47 + 4x.');
  add(4, 2, 'Một nhà hàng có điểm món ăn x = 22 và giá thực tế y = 39 USD. Với đường hồi quy dự đoán giá (USD) là ŷ = −47 + 4x, tính phần dư theo USD.', -2,
    'Phần dư là độ lệch có dấu của quan sát so với giá trị khớp.',
    ['Bình phương tối thiểu (OLS) & Hai điều kiện chuẩn', 'Tuần 4 · 3.1 Phần dư & OLS'],
    'Thế x = 22, được ŷ = −47 + 88 = 41 USD.',
    'e = y − ŷ = 39 − 41 = −2 USD. Mô hình dự đoán cao hơn thực tế 2 USD.');
  add(4, 5, 'Khối lượng dự đoán (g) bằng 197,96 + 0,72V − 184,05D, với D = 1 cho bìa mềm, D = 0 cho bìa cứng. Giữ cùng thể tích V, kết luận nào đúng?',
    ['Bìa mềm nhẹ hơn 184,05 g theo mô hình', 'Bìa mềm nặng hơn 184,05 g theo mô hình', 'Bìa mềm nhẹ hơn 0,72 g theo mô hình', 'Hai loại có hệ số góc khác nhau'],
    'Biến chỉ báo xuất hiện dưới dạng cộng nên chỉ làm đổi hệ số chặn.',
    ['Biến chỉ báo & Mức tham chiếu', 'Tuần 4 · 4.1 Biến chỉ báo & Mức tham chiếu'],
    'Bìa cứng có dự đoán 197,96 + 0,72V. Bìa mềm có dự đoán 13,91 + 0,72V.',
    'Hiệu mềm trừ cứng là −184,05 g với mọi V. Đây là chênh lệch dự đoán có điều kiện.');
  add(4, 1, 'Nếu đổi chiều dài mỏ từ mm sang cm và giữ nguyên chiều dài cánh, hệ số tương quan Pearson r của hai biến không hằng thay đổi thế nào?',
    ['Giữ nguyên', 'Chia 10', 'Nhân 10', 'Đổi dấu'],
    'Tương quan là hiệp phương sai đã chuẩn hóa.',
    ['Ba cách viết tương đương', 'Tuần 4 · 1.1 Hệ số tương quan Pearson r'],
    'Đặt X′ = X/10. Khi đó cov(X′,Y) = cov(X,Y)/10 và sX′ = sX/10.',
    'Trong r′ = cov(X′,Y)/(sX′ sY), hai hệ số 1/10 triệt tiêu nên r′ = r.');
  add(4, 1, 'Năm quan sát chim cánh cụt Adelie có các cặp (chiều dài mỏ mm, chiều dài cánh bơi mm) là (39,1; 181), (39,5; 186), (40,3; 195), (36,7; 193) và (39,3; 190). Tính hệ số tương quan Pearson r của hai biến này.', -3.4 / Math.sqrt(7.328 * 126),
    'Hệ số tương quan Pearson r là tỉ số giữa tổng tích độ lệch và căn tích hai tổng bình phương độ lệch.',
    ['Từ Biểu Đồ Phân Tán Đến Hệ Số Tương Quan Pearson', 'Tuần 4 · 1. Hệ số tương quan Pearson r'],
    'Trung bình x̄ = 194,9/5 = 38,98 mm và ȳ = 945/5 = 189 mm.',
    'Độ lệch xᵢ − x̄ là (0,12; 0,52; 1,32; −2,28; 0,32) và yᵢ − ȳ là (−8; −3; 6; 4; 1).',
    'Tính Sₓᵧ = −0,96 − 1,56 + 7,92 − 9,12 + 0,32 = −3,4; Sₓₓ = 7,328 và Sᵧᵧ = 126.',
    'r = Sₓᵧ/√(SₓₓSᵧᵧ) = −3,4/√(7,328 × 126) = −3,4/√923,328 ≈ −0,1119.');
  add(4, 3, 'Khi thêm một biến giải thích mới vào mô hình hồi quy bình phương tối thiểu (OLS) có hệ số chặn trên cùng một tập dữ liệu huấn luyện, điều nào luôn đúng?',
    ['SSE không tăng dù sai số bình phương ở vài điểm có thể tăng', 'Sai số bình phương tại mỗi điểm đều giảm hoặc giữ nguyên', 'SSE có thể tăng nếu biến mới tương quan âm với biến đáp ứng', 'Tổng phần dư trên mẫu sẽ khác 0 sau khi thêm biến mới'],
    'OLS tối thiểu hóa tổng bình phương phần dư trên toàn mẫu, nên mở rộng tập tham số không thể làm giá trị cực tiểu tăng lên.',
    ['Bình phương tối thiểu (OLS) & Hai điều kiện chuẩn', 'Tuần 4 · 3.1 Bình phương tối thiểu (OLS)'],
    'Mô hình cũ là trường hợp đặc biệt của mô hình mới khi hệ số biến thêm vào bằng 0, nên SSE cực tiểu không thể tăng.',
    'Để giảm tổng SSE toàn cục, mô hình mới vẫn có thể tạo sai số bình phương lớn hơn tại một vài quan sát riêng lẻ.',
    'Với mô hình OLS có hệ số chặn, điều kiện chuẩn ∑ eᵢ = 0 vẫn luôn giữ nguyên bất kể số biến giải thích.');
  add(4, 2, 'Đường hồi quy dự đoán giá nhà hàng (USD) theo điểm món ăn x (thang 0–30) là ŷ = −47 + 4x. Đổi sang thang điểm 0–100 bằng x* = (100/30)x. Không khớp lại dữ liệu, tính hệ số góc mới theo x* (USD/điểm mới).', 1.2,
    'Đổi thang đo tuyến tính của biến giải thích chỉ tỉ lệ lại hệ số góc mà không làm đổi giá trị khớp hay tương quan r.',
    ['Hồi Quy Tuyến Tính Đơn: Hệ Số Góc, Hệ Số Chặn & Bẫy Đơn Vị', 'Tuần 4 · 2. Hồi quy đơn & Bẫy đơn vị'],
    'Từ x* = (100/30)x suy ra x = 0,3x*.',
    'Thay vào phương trình cũ: ŷ = −47 + 4(0,3x*) = −47 + 1,2x*.',
    'Hệ số góc mới là 1,2 USD/điểm mới; hệ số chặn −47 và tương quan Pearson r không đổi.');
  add(4, 7, 'Trong bộ dữ liệu chim cánh cụt Palmer, tương quan gộp giữa chiều dài mỏ và độ sâu mỏ là r = −0,235, nhưng trong từng loài Adelie, Chinstrap và Gentoo tương quan lần lượt là +0,391, +0,654 và +0,643. Kết luận nào đúng?',
    ['Sự khác biệt giữa các loài có thể làm tương quan gộp đảo dấu', 'Bốn con số mâu thuẫn về mặt toán học nên chắc chắn có sai sót khi tính toán', 'Vì r gộp âm nên trong cùng một loài, cá thể có mỏ dài hơn có xu hướng mỏ nông hơn', 'Vì r gộp âm nên làm mỏ dài thêm sẽ trực tiếp làm mỏ nông đi ở mọi loài'],
    'Tương quan gộp bỏ qua biến phân nhóm ẩn có thể bị đảo dấu so với xu hướng thực bên trong từng nhóm.',
    ['Vì sao hệ số đổi (thậm chí đảo dấu) khi thêm biến?', 'Tuần 4 · 4.2 Đảo dấu khi thêm biến'],
    'Mỗi loài tạo thành một cụm có xu hướng dương, nhưng vị trí cụm khác nhau (Gentoo mỏ dài và nông hơn Adelie) làm đường xu hướng gộp dốc xuống.',
    'Để trả lời xu hướng trong cùng một loài, phải dùng tương quan theo loài hoặc thêm biến chỉ báo loài vào hồi quy đa biến.',
    'Ngoài lỗi bỏ sót biến loài, suy diễn làm mỏ dài thêm sẽ khiến mỏ nông đi còn đánh đồng tương quan quan sát với quan hệ nhân quả.');
  add(4, 4, 'Bốn nhà hàng có bộ (điểm món ăn x, giá USD y, vị trí phía tây W) là (22; 43; 1), (20; 32; 1), (20; 34; 0) và (22; 39; 0). Khớp mô hình hồi quy đa biến ŷ = b₀ + b₁x + b₂W bằng bình phương tối thiểu. Tính hệ số b₂ (USD).', 1,
    'Nghiệm bình phương tối thiểu của hồi quy đa biến thỏa đồng thời các phương trình chuẩn trực giao phần dư với từng biến giải thích.',
    ['Hồi Quy Đa Biến, Biến Chỉ Báo', 'Tuần 4 · 4. Hồi quy đa biến'],
    'Từ ∑ eᵢ = 0 được 4b₀ + 84b₁ + 2b₂ = 148, chia 2 được 2b₀ + 42b₁ + b₂ = 74.',
    'Từ ∑ Wᵢeᵢ = 0 (hai quan sát có W = 1) được 2b₀ + 42b₁ + 2b₂ = 43 + 32 = 75.',
    'Trừ hai phương trình cho nhau thu được b₂ = 75 − 74 = 1 USD.',
    'Thay vào ∑ xᵢeᵢ = 0 được b₁ = 4 và b₀ = −47,5; tổng bình phương phần dư SSE giảm từ 10 xuống 9.');
  add(4, 9, 'Đường hồi quy OLS dự đoán chiều dài cánh y theo chiều dài mỏ x là ŷ = 127,330 + 1,674x với r = 0,656. Một sinh viên giải ngược thành x = (y − 127,330)/1,674 để dự đoán x theo y. Khi nào đường giải ngược này trùng với đường OLS dự đoán x theo y?',
    ['Khi mọi điểm cùng nằm trên một đường thẳng', 'Với mọi r khác 0 vì phép biến đổi đại số là khả nghịch', 'Khi và chỉ khi hai biến có cùng độ lệch chuẩn sₓ = sᵧ', 'Khi hai biến có hệ số tương quan dương, tức r > 0'],
    'Tối thiểu hóa sai số thẳng đứng theo y và theo x là hai bài toán khác nhau; hai hệ số góc chỉ nghịch đảo nhau khi r² = 1.',
    ['Công thức nghiệm OLS & Cách diễn giải 4 phần', 'Tuần 4 · 2.1 Công thức nghiệm OLS'],
    'Tích hai hệ số góc OLS thỏa b(y|x) × b(x|y) = r(sᵧ/sₓ) × r(sₓ/sᵧ) = r².',
    'Để b(x|y) = 1/b(y|x), tích trên phải bằng 1, tương đương r² = 1 hay |r| = 1.',
    'Với r = 0,656 thì r² ≈ 0,4303 khác xa 1, nên đường giải ngược sai khác đáng kể so với đường OLS dự đoán x theo y.');
  add(4, 6, 'Mô hình dự đoán chiều dài cánh (mm) với Adelie là mức tham chiếu là ŷ = 147,563 + 1,096 × bill_length − 5,247 × I(Chinstrap) + 17,552 × I(Gentoo). Đổi mức tham chiếu sang Chinstrap mà không khớp lại dữ liệu, hệ số mới của I(Gentoo) bằng bao nhiêu mm?', 22.799,
    'Đổi mức tham chiếu giữ nguyên dự đoán cho mọi nhóm và chỉ đo lại chênh lệch theo mức chuẩn mới.',
    ['Biến chỉ báo & Mức tham chiếu', 'Tuần 4 · 4.1 Đổi mức tham chiếu'],
    'So với Adelie, Chinstrap thấp hơn 5,247 mm nên hệ số chặn mới là 147,563 − 5,247 = 142,316 mm.',
    'So với Adelie, Gentoo cao hơn 17,552 mm.',
    'Do đó, so với mức tham chiếu mới Chinstrap, hệ số của I(Gentoo) là 17,552 − (−5,247) = 22,799 mm.');
  add(4, 8, 'Trên dữ liệu 51 bang của Hoa Kỳ, tỉ lệ nghèo (Poverty) và tỉ lệ tốt nghiệp trung học (Graduates) có r ≈ −0,747 và ŷ = 64,68 − 0,62 × Graduates. Phát biểu: "Một cá nhân có bằng trung học có xác suất nghèo thấp hơn người không có bằng đúng 0,62 điểm phần trăm" mắc lỗi thống kê nào?',
    ['Áp kết quả ở cấp bang cho từng cá nhân', 'Ngoại suy ngoài miền dữ liệu quan sát', 'Đọc ngược dấu hệ số của tỉ lệ tốt nghiệp', 'Chọn sai nhóm chuẩn cho biến phân loại'],
    'Quan hệ tương quan hoặc hồi quy ước lượng trên dữ liệu tổng hợp theo nhóm không tự động suy ra hiệu ứng ở cấp cá nhân.',
    ['Bảng 10 Lỗi Hay Gặp Tuần 04', 'Tuần 4 · 5. Bảng 10 lỗi hay gặp'],
    'Mỗi điểm dữ liệu là một bang nên −0,62 chỉ mô tả chênh lệch trung bình tỉ lệ nghèo giữa các bang khác nhau 1 điểm phần trăm về Graduates.',
    'Áp trực tiếp hệ số cấp bang cho một cá nhân cụ thể là ngụy biện sinh thái (ecological fallacy).',
    'Ngoài ra, dữ liệu quan sát cấp bang cũng không đủ chứng minh quan hệ nhân quả do còn nhiều biến gây nhiễu ở cấp bang.');

  // === TUẦN 5: Xác suất (12 câu: 6 điền số, 6 trắc nghiệm) ===
  add(5, 12, 'Bình có 6 bi trắng và 9 bi đen. Rút ngẫu nhiên 4 lần không hoàn lại. Tính xác suất được đúng thứ tự trắng, trắng, đen, đen.', 6/91,
    'Dùng quy tắc nhân các xác suất có điều kiện cho một thứ tự cố định.',
    ['Bẫy đảo chiều điều kiện, Quy tắc nhân & Rút không hoàn lại', 'Tuần 5 · 3. Quy tắc nhân & Rút không hoàn lại'],
    'Hai lần đầu có xác suất 6/15 và 5/14. Sau đó còn 9 bi đen trong 13 viên.',
    'P(TTĐĐ) = (6/15)(5/14)(9/13)(8/12) = 6/91 ≈ 0,0659. Chỉ có một thứ tự được yêu cầu.');
  add(5, 24, 'Chọn đều một trong ba đồng xu có xác suất ngửa lần lượt 1, 1/2, 3/4. Tung một lần được ngửa. Xác suất đã chọn đồng hai mặt ngửa là bao nhiêu?', 4/9,
    'Bayes đảo chiều điều kiện qua xác suất toàn phần của bằng chứng.',
    ['Công thức Toàn phần & Định lý Bayes', 'Tuần 5 · 4. Toàn phần & Định lý Bayes'],
    'Gọi N là ngửa, A là chọn xu hai mặt ngửa. P(N) = (1 + 1/2 + 3/4)/3 = 3/4.',
    'P(A | N) = P(N | A)P(A)/P(N) = (1 × 1/3)/(3/4) = 4/9.');
  add(5, 13, 'Gieo ba xúc xắc cân đối độc lập, phân biệt theo màu. Biết ba số đôi một khác nhau. Xác suất xanh < vàng < đỏ là bao nhiêu?',
    ['1/6', '1/3', '5/9', '1/216'],
    'Với ba giá trị khác nhau, mọi cách gán chúng cho ba màu đều đồng khả năng.',
    ['Điều kiện đồng khả năng', 'Tuần 5 · 2. Khung tiên đề & Đồng khả năng'],
    'Mỗi bộ ba giá trị có 3! = 6 phép gán.',
    'Chỉ một phép gán cho thứ tự tăng theo xanh, vàng, đỏ. Xác suất có điều kiện bằng 1/6.');
  add(5, 1, 'Thiết bị có hai trạng thái bảo hành và ba mức hỏng. Xét đủ sáu tổ hợp. Có bao nhiêu tổ hợp hết bảo hành hoặc hỏng nặng (kể cả cả hai)?',
    ['4', '5', '1', '3'],
    'Quy tắc cộng cho hợp hai tập phải loại phần giao bị đếm lặp.',
    ['Biến cố & Bảng dịch lời nói', 'Tuần 5 · 1. Không gian mẫu & Biến cố'],
    'Hết bảo hành có 3 mức hỏng. Hỏng nặng có 2 trạng thái bảo hành.',
    'Có 1 tổ hợp thỏa cả hai, nên số cần tìm là 3 + 2 − 1 = 4.');
  add(5, 8, 'Trong 100 học sinh có 28 em học tiếng Tây Ban Nha, 26 em học tiếng Pháp, 16 em học tiếng Đức; 12 em học Tây Ban Nha và Pháp, 4 em học Tây Ban Nha và Đức, 6 em học Pháp và Đức; và 2 em học cả ba thứ tiếng. Chọn ngẫu nhiên một học sinh, tính xác suất em đó học đúng một ngoại ngữ.', 0.32,
    'Phân hoạch sơ đồ Venn bằng nguyên lý bao hàm – loại trừ giúp tách chính xác các vùng rời nhau.',
    ['Quy tắc cộng tổng quát & Phân biệt Xung khắc vs. Đối nhau', 'Tuần 5 · 2. Quy tắc cộng (Bao hàm – Loại trừ)'],
    'Số học sinh chỉ học tiếng Tây Ban Nha: 28 − 12 − 4 + 2 = 14.',
    'Số học sinh chỉ học tiếng Pháp: 26 − 12 − 6 + 2 = 10; chỉ học tiếng Đức: 16 − 4 − 6 + 2 = 8.',
    'Tổng số em học đúng một ngoại ngữ là 14 + 10 + 8 = 32, nên xác suất là 32/100 = 0,32.');
  add(5, 3, 'Thư viện có 5 bản giáo trình đánh số 1–5: bản 1, 2 thuộc lần in đầu; bản 3, 4, 5 thuộc lần in thứ hai. Kiểm tra ngẫu nhiên từng bản không lặp lại và dừng ngay khi gặp bản in lần hai, ghi chuỗi số hiệu (ví dụ 5 hoặc 125). Nhận định nào đúng về không gian mẫu Ω?',
    ['Chuỗi 5 có xác suất xuất hiện cao hơn chuỗi 125', 'Mọi chuỗi đều có cùng xác suất do cách chọn ngẫu nhiên', 'Các chuỗi trong Ω có độ dài tối đa bằng 5', 'Vì Ω có 15 chuỗi nên P(5) = P(125) = 1/15'],
    'Công thức đếm cổ điển |A|/|Ω| chỉ áp dụng khi các kết quả sơ cấp trong Ω thực sự đồng khả năng.',
    ['Điều kiện đồng khả năng', 'Tuần 5 · 2. Điều kiện đồng khả năng'],
    'Chỉ có 2 bản in lần đầu nên quá trình dừng sau tối đa 3 lần kiểm tra; Ω gồm 3 + 6 + 6 = 15 chuỗi độ dài 1, 2 hoặc 3.',
    'P(5) = 1/5 vì gặp ngay bản 5 ở lần đầu, còn P(125) = (1/5)(1/4)(1/3) = 1/60.',
    'Vì xác suất các chuỗi khác nhau nên không thể gán đồng khả năng 1/15 cho mỗi kết quả.');
  add(5, 14, 'Rút ngẫu nhiên hai lá bài không hoàn lại từ bộ bài chuẩn 52 lá (có 4 lá Át). Biết có ít nhất một lá Át được rút, tính xác suất cả hai lá đều là Át.', 1/33,
    'Xác suất có điều kiện thu hẹp không gian mẫu về đúng biến cố điều kiện đã xảy ra.',
    ['Bẫy đảo chiều điều kiện, Quy tắc nhân & Rút không hoàn lại', 'Tuần 5 · 3. Xác suất có điều kiện'],
    'Tổng số cặp hai lá là C(52, 2) = 1326; số cặp gồm hai lá Át là C(4, 2) = 6.',
    'Số cặp không có lá Át nào là C(48, 2) = 1128, nên số cặp có ít nhất một lá Át là 1326 − 1128 = 198.',
    'P(cả hai Át | ít nhất một Át) = 6/198 = 1/33 ≈ 0,0303 (nhỏ hơn 3/51 = 1/17 khi biết cụ thể có lá Át Bích).');
  add(5, 4, 'Một hệ thống gồm ba thiết bị: thiết bị 1 phải hoạt động và ít nhất một trong hai thiết bị 2, 3 hoạt động thì hệ thống mới hoạt động. Gọi A₁, A₂, A₃ lần lượt là biến cố thiết bị 1, 2, 3 hoạt động. Biến cố hệ thống hoạt động được viết như thế nào?',
    ['A₁ ∩ (A₂ ∪ A₃)', 'A₁ ∪ (A₂ ∩ A₃)', 'A₁ ∩ A₂ ∩ A₃', 'A₁ ∪ A₂ ∪ A₃'],
    'Ngôn ngữ biến cố dùng phép giao (∩) cho điều kiện đồng thời và phép hợp (∪) cho điều kiện ít nhất một.',
    ['Biến cố & Bảng dịch lời nói', 'Tuần 5 · 1. Ngôn ngữ biến cố'],
    'Biến cố ít nhất một trong hai thiết bị 2, 3 hoạt động là A₂ ∪ A₃.',
    'Hệ thống hoạt động khi đồng thời thiết bị 1 hoạt động (A₁) và A₂ ∪ A₃ xảy ra, tức H = A₁ ∩ (A₂ ∪ A₃).',
    'Biểu diễn tập hợp chỉ dựa vào cấu trúc logic của hệ thống, chưa cần giả định các thiết bị độc lập.');
  add(5, 20, 'Một nhóm gồm 4 sinh viên năm nhất tham gia CLB lập trình, 6 sinh viên năm nhất không tham gia, 6 sinh viên năm hai tham gia và x sinh viên năm hai không tham gia. Chọn ngẫu nhiên một sinh viên. Tìm x để biến cố "thuộc năm nhất" và "tham gia CLB" độc lập.', 9,
    'Hai biến cố A và B độc lập khi và chỉ khi P(A ∩ B) = P(A)P(B), tương đương xác suất có điều kiện không đổi theo nhóm.',
    ['Độc lập vs. Xung khắc', 'Tuần 5 · 3. Biến cố độc lập'],
    'Gọi N là năm nhất, C là tham gia CLB. Tỉ lệ tham gia ở năm nhất là P(C | N) = 4/(4 + 6) = 0,4.',
    'Để N và C độc lập, tỉ lệ tham gia ở năm hai phải bằng nhau: 6/(6 + x) = 0,4.',
    'Giải ra 6 + x = 15, suy ra x = 9. Kiểm tra: P(N ∩ C) = 4/25 = (10/25)(10/25).');
  add(5, 5, 'Cho hai biến cố A và B có P(A) > 0 và P(B) > 0. Khẳng định nào luôn đúng về tính xung khắc và tính độc lập?',
    ['Nếu A và B xung khắc thì chúng không độc lập', 'Nếu A và B xung khắc thì chúng luôn độc lập', 'Nếu A và B độc lập thì chúng xung khắc', 'Nếu A và B không xung khắc thì chúng luôn độc lập'],
    'Xung khắc là tính chất tập hợp rời nhau (A ∩ B = ∅), còn độc lập là tính chất xác suất (P(A ∩ B) = P(A)P(B)).',
    ['Độc lập vs. Xung khắc', 'Tuần 5 · 3. Độc lập vs. Xung khắc'],
    'Nếu A và B xung khắc thì A ∩ B = ∅, suy ra P(A ∩ B) = 0.',
    'Vì P(A) > 0 và P(B) > 0 nên P(A)P(B) > 0 ≠ 0 = P(A ∩ B).',
    'Do đó hai biến cố có xác suất dương không thể vừa xung khắc vừa độc lập: khi A xảy ra thì P(B | A) = 0 ≠ P(B).');
  add(5, 21, 'Hộp I có 6 bi đỏ và 4 bi xanh; hộp II có 7 bi đỏ và 3 bi xanh. Lấy ngẫu nhiên một viên từ hộp I chuyển sang hộp II, rồi lấy ngẫu nhiên một viên từ hộp II chuyển về hộp I. Tính xác suất sau hai lần chuyển, số bi mỗi màu trong hộp I trở lại như ban đầu.', 32/55,
    'Công thức xác suất toàn phần cộng xác suất các nhánh xung khắc theo phân hoạch lần chuyển thứ nhất.',
    ['Công thức Toàn phần & Định lý Bayes', 'Tuần 5 · 4. Xác suất toàn phần'],
    'Hộp I trở lại như ban đầu khi hai viên được chuyển cùng màu: Đỏ–Đỏ hoặc Xanh–Xanh.',
    'Nếu chuyển bi đỏ sang hộp II (6/10), hộp II có 8 đỏ trong 11 viên, nên P(Đ₁ ∩ Đ₂) = (6/10)(8/11) = 48/110.',
    'Nếu chuyển bi xanh sang hộp II (4/10), hộp II có 4 xanh trong 11 viên, nên P(X₁ ∩ X₂) = (4/10)(4/11) = 16/110.',
    'Cộng hai nhánh rời nhau được 48/110 + 16/110 = 64/110 = 32/55 ≈ 0,5818.');
  add(5, 23, 'Xác suất tiên nghiệm một bản phần mềm có lỗi (L) là 0,2. Bộ phận kiểm thử tung một đồng xu cân đối độc lập và chỉ gửi thông báo khi xu ra ngửa và phần mềm không lỗi; mọi trường hợp khác đều không gửi. Biết không nhận được thông báo (N), xác suất hậu nghiệm P(L | N) bằng bao nhiêu?',
    ['1/3', '1', '1/5', '2/5'],
    'Định lý Bayes cập nhật xác suất có lỗi bằng tỉ lệ của nhánh có lỗi trong xác suất toàn phần của bằng chứng.',
    ['Công thức Toàn phần & Định lý Bayes', 'Tuần 5 · 4. Định lý Bayes'],
    'Từ cơ chế thông báo: P(N | L) = 1 và P(N | Lᶜ) = 1/2 (không lỗi nhưng đồng xu ra sấp).',
    'Theo công thức toàn phần: P(N) = 1 × 0,2 + 0,5 × 0,8 = 0,6.',
    'Theo định lý Bayes: P(L | N) = (1 × 0,2)/0,6 = 1/3 ≈ 0,3333. Không nhận thông báo làm tăng nghi ngờ có lỗi nhưng không khẳng định chắc chắn.');

  // === TUẦN 6: Biến ngẫu nhiên rời rạc & Các phân phối rời rạc (12 câu: 6 điền số, 6 trắc nghiệm) ===
  add(6, 2, 'Rút đều một thẻ trong bốn thẻ ghi 0, 1, 1, 6. Gọi X là số trên thẻ. Tính Fₓ(1).', 3/4,
    'Fₓ(t) là tổng khối xác suất trên các giá trị không vượt quá t.',
    ['Hàm khối xác suất (PMF) & Hàm phân phối tích lũy (CDF)', 'Tuần 6 · 2. Hàm PMF & CDF'],
    'P(X = 0) = 1/4 và P(X = 1) = 2/4 vì có hai thẻ ghi 1.',
    'Fₓ(1) = P(X ≤ 1) = 1/4 + 2/4 = 3/4.');
  add(6, 12, 'Đoán độc lập 20 câu, mỗi câu chọn đều một trong bốn phương án với một đáp án đúng. Tính xác suất trả lời đúng chính xác 8 câu.', 125970*(1/4)**8*(3/4)**12,
    'Số lần thành công trong 20 phép thử Bernoulli độc lập cùng xác suất là biến nhị thức.',
    ['Phân phối Nhị thức', 'Tuần 6 · 3. Phân phối Nhị thức'],
    'Đặt X là số câu đúng. X có phân phối B(20, 1/4). Mỗi cấu hình 8 đúng và 12 sai có xác suất (1/4)⁸(3/4)¹².',
    'Có C(20,8) = 125970 cấu hình. Do đó P(X = 8) = 125970 × (1/4)⁸(3/4)¹² ≈ 0,0609.');
  add(6, 14, 'Máy bay có 120 ghế, bán 125 vé. Mỗi khách vắng mặt độc lập với xác suất 0,1. X đếm khách đến. Biến cố còn ít nhất một ghế trống là gì?',
    ['X ≤ 119', 'X ≤ 120', 'X ≥ 121', 'X = 120'],
    'Biến đếm nhận giá trị nguyên và số ghế trống phụ thuộc sức chứa.',
    ['Bảng quy đổi câu hỏi sang', 'Tuần 6 · 2. Quy đổi bất đẳng thức rời rạc'],
    'X có phân phối B(125, 0,9). Để còn ghế cần 120 − X ≥ 1.',
    'Suy ra X ≤ 119, tương đương ít nhất 6 người vắng mặt.');
  add(6, 15, 'Cần 100 linh kiện tốt, dự trữ 102 linh kiện có xác suất lỗi độc lập 0,02 mỗi chiếc. Gọi D là số lỗi. Biểu thức nào là xác suất đủ hàng?',
    ['P(D ≤ 2)', 'P(D = 2)', 'P(D < 2)', 'P(D ≥ 2)'],
    'Số linh kiện tốt là phần bù của số lỗi trong lô.',
    ['Phân phối Nhị thức', 'Tuần 6 · 3. Phân phối Nhị thức'],
    'D có phân phối B(102, 0,02). Điều kiện đủ hàng là 102 − D ≥ 100.',
    'Suy ra D ≤ 2. Cần cộng xác suất của cả ba trường hợp 0, 1 và 2 lỗi.');
  add(6, 5, 'Số biểu mẫu Y mà người nộp đơn cần chuẩn bị nhận các giá trị 1, 2, 3, 4, 5 với hàm khối xác suất P(Y = y) = k × y. Tính P(2 ≤ Y ≤ 4).', 3/5,
    'Hàm khối xác suất hợp lệ thỏa P(Y = y) ≥ 0 và ∑ P(Y = y) = 1; xác suất biến cố là tổng PMF trên các giá trị thuộc biến cố.',
    ['Hàm khối xác suất (PMF) & Hàm phân phối tích lũy (CDF)', 'Tuần 6 · 2. Điều kiện hàm PMF'],
    'Điều kiện chuẩn hóa: k(1 + 2 + 3 + 4 + 5) = 15k = 1, suy ra k = 1/15.',
    'Các giá trị thỏa 2 ≤ Y ≤ 4 là y = 2, 3 và 4.',
    'P(2 ≤ Y ≤ 4) = (2 + 3 + 4)/15 = 9/15 = 3/5 = 0,6.');
  add(6, 6, 'Gieo độc lập hai xúc xắc sáu mặt cân đối và gọi M là số chấm lớn nhất xuất hiện trong hai lần gieo. Công thức hàm khối xác suất P(M = m) đúng với m ∈ {1, 2, 3, 4, 5, 6} là gì?',
    ['(2m − 1)/36', '(2m + 1)/36', 'm²/36', '(2m − 1)/21'],
    'Với biến rời rạc nhận giá trị nguyên, PMF tại m bằng bước nhảy F(m) − F(m − 1) của hàm phân phối tích lũy.',
    ['Quy tắc đếm & 3 mô hình chọn', 'Tuần 6 · 1. Quy tắc đếm & Không gian mẫu'],
    'Biến cố M ≤ m xảy ra khi cả hai xúc xắc đều từ 1 đến m, gồm m² cặp trong 36 cặp đồng khả năng, nên F(m) = m²/36.',
    'Lấy bước nhảy CDF: P(M = m) = F(m) − F(m − 1) = [m² − (m − 1)²]/36 = (2m − 1)/36.',
    'Kiểm tra tổng xác suất: (1 + 3 + 5 + 7 + 9 + 11)/36 = 36/36 = 1.');
  add(6, 8, 'Số sản phẩm lỗi X (nhận giá trị nguyên từ 0 đến 6) có hàm phân phối tích lũy Fₓ(0) = 0,06; Fₓ(1) = 0,19; Fₓ(2) = 0,39; Fₓ(3) = 0,67; Fₓ(4) = 0,92; Fₓ(5) = 0,97 và Fₓ(6) = 1. Dùng trực tiếp Fₓ để tính P(2 ≤ X ≤ 5).', 0.78,
    'Với biến nhận giá trị nguyên, P(a ≤ X ≤ b) = Fₓ(b) − Fₓ(a − 1) vì Fₓ(a) đã chứa xác suất tại điểm a.',
    ['Đọc bước nhảy trên đồ thị CDF bậc thang', 'Tuần 6 · 2. Đọc bước nhảy CDF bậc thang'],
    'Biến cố 2 ≤ X ≤ 5 gồm các giá trị nguyên 2, 3, 4, 5, bằng hiệu hai biến cố {X ≤ 5} và {X ≤ 1}.',
    'Do đó P(2 ≤ X ≤ 5) = Fₓ(5) − Fₓ(1) = 0,97 − 0,19 = 0,78.',
    'Tránh nhầm với Fₓ(5) − Fₓ(2) = 0,58 vì biểu thức đó tính P(2 < X ≤ 5), bỏ sót P(X = 2) = 0,20.');
  add(6, 9, 'Chọn ngẫu nhiên đều một số nguyên X từ tập {1, 2, …, 10}, sau đó đặt Y = 1 nếu X > 7 và Y = 0 nếu X ≤ 7. Khẳng định nào đúng về phân phối của X và Y?',
    ['X đều trên {1, …, 10} và Y ~ Bernoulli(0,3)', 'X đều trên {1, …, 10} và Y ~ Bernoulli(0,4)', 'X ~ Bin(10; 0,1) và Y ~ Bernoulli(0,3)', 'X ~ Bernoulli(0,1) và Y ~ Bin(10; 0,3)'],
    'Biến nhận hữu hạn giá trị đồng khả năng là Đều rời rạc; biến chỉ báo nhận 1 hoặc 0 tuân theo phân phối Bernoulli(p).',
    ['Phân phối Đều rời rạc & Bernoulli', 'Tuần 6 · 3. Đều rời rạc & Bernoulli'],
    'X chọn đều từ 10 số nguyên nên X có phân phối Đều rời rạc trên {1, …, 10} với P(X = k) = 1/10.',
    'Biến cố X > 7 gồm 3 giá trị {8, 9, 10}, nên P(Y = 1) = 3/10 = 0,3 (không gồm 7).',
    'Vì Y chỉ nhận hai giá trị 1 với xác suất 0,3 và 0 với xác suất 0,7 nên Y ~ Bernoulli(0,3).');
  add(6, 17, 'Danh sách tình nguyện có 8 giáo viên và 12 sinh viên. Chọn ngẫu nhiên không hoàn lại 5 người khác nhau lập ban tổ chức. Tính xác suất ban tổ chức có đúng 1 sinh viên.', 35/646,
    'Số phần tử mang đặc tính đang xét khi rút không hoàn lại n phần tử từ quần thể N có K phần tử loại đó tuân theo phân phối Siêu bội Hyper(N, K, n).',
    ['Phân phối Siêu bội', 'Tuần 6 · 3. Phân phối Siêu bội'],
    'Gọi X là số sinh viên được chọn; X ~ Hyper(N = 20, K = 12, n = 5).',
    'Số cách chọn 1 sinh viên và 4 giáo viên là C(12, 1) × C(8, 4) = 12 × 70 = 840.',
    'Tổng số cách chọn 5 từ 20 người là C(20, 5) = 15504, nên P(X = 1) = 840/15504 = 35/646 ≈ 0,0542.');
  add(6, 20, 'Một lô 40 sản phẩm có 6 sản phẩm không đạt chuẩn. Chọn ngẫu nhiên 5 sản phẩm kiểm tra và gọi X là số sản phẩm không đạt chuẩn phát hiện được. Phân phối đúng của X khi chọn có hoàn lại (A) và không hoàn lại (B) lần lượt là gì?',
    ['(A) Bin(5; 0,15) và (B) Hyper(40; 6; 5)', '(A) Hyper(40; 6; 5) và (B) Bin(5; 0,15)', '(A) Bin(5; 0,15) và (B) Bin(5; 0,15)', '(A) Poisson(0,75) và (B) Bin(5; 0,15)'],
    'Chọn có hoàn lại giữ các phép thử độc lập cùng xác suất p (Nhị thức), còn chọn không hoàn lại từ tổng thể hữu hạn cho phân phối Siêu bội.',
    ['Nhận diện mô hình & 2 bài toán bẫy kinh điển', 'Tuần 6 · 5. Nhận diện mô hình rời rạc'],
    'Khi có hoàn lại, 5 lần chọn độc lập với xác suất không đổi p = 6/40 = 0,15, nên X ~ Bin(5; 0,15).',
    'Khi không hoàn lại từ lô N = 40 gồm K = 6 sản phẩm lỗi, X ~ Hyper(40, 6, 5).',
    'Vì tỉ lệ lấy mẫu n/N = 5/40 = 12,5% khá lớn nên không thể đánh đồng hai mô hình này.');
  add(6, 16, 'Mỗi máy ảnh vượt qua phép kiểm tra với xác suất 0,8, độc lập với nhau. Tìm số máy ảnh nhỏ nhất cần kiểm tra để xác suất có ít nhất một máy ảnh không vượt qua đạt ít nhất 95%.', 14,
    'Với biến cố "ít nhất một", chuyển sang phần bù "không có lần nào" giúp đưa về bất đẳng thức lũy thừa.',
    ['Phân phối Nhị thức', 'Tuần 6 · 3. Phân phối Nhị thức'],
    'Gọi X là số máy không vượt qua trong n máy; X ~ Bin(n; 0,2) và P(X = 0) = 0,8ⁿ.',
    'Điều kiện P(X ≥ 1) = 1 − 0,8ⁿ ≥ 0,95 tương đương 0,8ⁿ ≤ 0,05.',
    'Lấy logarit hai vế (đổi chiều bất đẳng thức vì ln 0,8 < 0): n ≥ ln(0,05)/ln(0,8) ≈ 13,4251.',
    'Vì n là số nguyên dương nên số máy ảnh nhỏ nhất cần kiểm tra là 14.');
  add(6, 22, 'Số cuộc gọi đến trung tâm hỗ trợ trong một giờ có phân phối Poisson(λ). Biểu thức nào bằng xác suất có ít nhất 2 cuộc gọi trong một giờ mà không cần cộng chuỗi vô hạn?',
    ['1 − (1 + λ)exp(−λ)', '1 − exp(−λ)', '(1 + λ)exp(−λ)', '1 − λ exp(−λ)'],
    'Với phân phối Poisson nhận giá trị nguyên không âm, xác suất đuôi phải X ≥ k bằng 1 trừ tổng hữu hạn các xác suất từ 0 đến k − 1.',
    ['Định nghĩa, 3 giả thiết & chứng minh tổng xác suất bằng 1', 'Tuần 6 · 4. Phân phối Poisson'],
    'Phần bù của {X ≥ 2} là {X ≤ 1} = {X = 0} ∪ {X = 1}.',
    'Với X ~ Poisson(λ), ta có P(X = 0) = exp(−λ) và P(X = 1) = λ exp(−λ).',
    'Do đó P(X ≥ 2) = 1 − P(X = 0) − P(X = 1) = 1 − (1 + λ)exp(−λ).');

  // === TUẦN 7: Kỳ vọng, Phương sai, Phân phối Liên tục & CLT (12 câu: 6 điền số, 6 trắc nghiệm) ===
  add(7, 1, 'X nhận đều các giá trị 0, 1, 2, 3, 4. Tính Var(X).', 2,
    'Phương sai là trung bình bình phương độ lệch quanh kỳ vọng.',
    ['Công thức tổng quát cho Kỳ vọng & Phương sai', 'Tuần 7 · 1. Kỳ vọng & Phương sai'],
    'E(X) = (0 + 1 + 2 + 3 + 4)/5 = 2. E(X²) = (0 + 1 + 4 + 9 + 16)/5 = 6.',
    'Var(X) = E(X²) − [E(X)]² = 6 − 4 = 2.');
  add(7, 25, 'Thời gian chờ X có phân phối mũ, trung bình 10 phút. Biết khách đã chờ 10 phút, tính xác suất phải chờ thêm hơn 5 phút.', Math.exp(-0.5),
    'Thời gian còn lại của phân phối mũ có tính không nhớ.',
    ['Ba phân phối liên tục trọng tâm', 'Tuần 7 · 3. Phân phối Mũ (tính không nhớ)'],
    'Tốc độ λ = 1/10 mỗi phút. Với t ≥ 0, P(X > t) = exp(−t/10).',
    'P(X > 15 | X > 10) = exp(−1,5)/exp(−1) = exp(−0,5) ≈ 0,6065.');
  add(7, 27, 'Dùng nối tiếp 25 linh kiện có tuổi thọ độc lập, cùng trung bình 100 giờ và độ lệch chuẩn 30 giờ. Độ lệch chuẩn của tổng tuổi thọ bằng bao nhiêu?',
    ['150 giờ', '750 giờ', '6 giờ', '30 giờ'],
    'Phương sai của tổng bằng tổng các phương sai khi các biến độc lập.',
    ['Luật căn', 'Tuần 7 · 2. Luật căn n cho Tổng & Trung bình'],
    'Gọi S là tổng tuổi thọ. Var(S) = 25 × 30² = 22500 giờ².',
    'SD(S) = √22500 = 150 giờ. Giá trị 6 giờ là độ lệch chuẩn của trung bình mẫu.');
  add(7, 26, 'Khoảng cách đến trường độc lập cùng phân phối mũ, trung bình 5 km. Với mẫu 100 sinh viên, xấp xỉ chuẩn nào phù hợp cho trung bình mẫu?',
    ['Trung bình 5, độ lệch chuẩn 0,5', 'Trung bình 5, độ lệch chuẩn 5', 'Trung bình 500, độ lệch chuẩn 50', 'Trung bình 0,5, độ lệch chuẩn 0,05'],
    'Trung bình của nhiều biến độc lập cùng phân phối có phương sai hữu hạn được xấp xỉ bằng phân phối chuẩn.',
    ['Định lý Giới hạn Trung tâm (CLT), Xấp xỉ Nhị thức', 'Tuần 7 · 4. Định lý Giới hạn Trung tâm (CLT)'],
    'Phân phối mũ có σ = μ = 5 km. Trung bình mẫu có kỳ vọng 5 km.',
    'Sai số chuẩn là σ/√n = 5/10 = 0,5 km. Vậy phân phối xấp xỉ là N(5, 0,5²).');
  add(7, 5, 'Nhiệt độ X tính theo độ Celsius có E(X) = 25 °C và SD(X) = 3 °C. Đổi sang độ Fahrenheit theo công thức Y = 1,8X + 32. Tính phương sai Var(Y) theo (°F)².', 29.16,
    'Phương sai bất biến dưới phép tịnh tiến và tỉ lệ theo bình phương hệ số nhân: Var(aX + b) = a²Var(X).',
    ['5 quy tắc đại số', 'Tuần 7 · 1. Quy tắc tuyến tính kỳ vọng & phương sai'],
    'Từ SD(X) = 3 °C suy ra Var(X) = 3² = 9 (°C)².',
    'Hằng số 32 chỉ dịch phân phối nên không làm đổi phương sai; hệ số 1,8 xuất hiện dưới dạng bình phương.',
    'Var(Y) = 1,8² × 9 = 3,24 × 9 = 29,16 (°F)² (tương ứng SD(Y) = 5,4 °F và E(Y) = 77 °F).');
  add(7, 6, 'So sánh hai biến ngẫu nhiên X ~ Bin(20; 0,3) và Y ~ Hyper(N = 30, K = 6, n = 5). Khẳng định nào đúng về kỳ vọng và phương sai của X và Y?',
    ['E(X) = 6, Var(X) = 4,2 và E(Y) = 1, Var(Y) = 20/29', 'E(X) = 6, Var(X) = 4,2 và E(Y) = 1, Var(Y) = 4/5', 'E(X) = 6, Var(X) = 6 và E(Y) = 1, Var(Y) = 20/29', 'E(X) = 6, Var(X) = 4,2 và E(Y) = 6, Var(Y) = 20/29'],
    'Kỳ vọng của hai phân phối đều bằng tích cỡ mẫu với tỉ lệ đặc tính, nhưng phương sai Siêu bội nhân thêm hệ số (N − n)/(N − 1).',
    ['Bảng tra Kỳ vọng & Phương sai 5 phân phối rời rạc', 'Tuần 7 · 1. Bảng tra E(X) & Var(X)'],
    'Với X ~ Bin(20; 0,3): E(X) = 20 × 0,3 = 6 và Var(X) = 20 × 0,3 × 0,7 = 4,2.',
    'Với Y ~ Hyper(30, 6, 5), tỉ lệ K/N = 6/30 = 1/5 nên E(Y) = 5 × (1/5) = 1.',
    'Var(Y) = 5 × (1/5) × (4/5) × (30 − 5)/(30 − 1) = (4/5) × (25/29) = 20/29 ≈ 0,6897.');
  add(7, 14, 'Một cảm biến đo lặp lại nhiệt độ thật μ với các phép đo độc lập, cùng phân phối, không chệch và có độ lệch chuẩn 1 °C. Dùng bất đẳng thức Chebyshev tìm số phép đo tối thiểu n để trung bình mẫu X̄ₙ sai khác μ không quá 0,2 °C với xác suất ít nhất 99%.', 2500,
    'Bất đẳng thức Chebyshev P(|Z − E(Z)| ≥ ε) ≤ Var(Z)/ε² cho bảo đảm xác suất mà không cần giả định phân phối chuẩn.',
    ['Mô hình chiếc hộp, Chebyshev & Luật số lớn', 'Tuần 7 · 2. Bất đẳng thức Chebyshev'],
    'Trung bình mẫu có E(X̄ₙ) = μ và Var(X̄ₙ) = σ²/n = 1/n.',
    'Theo bất đẳng thức Chebyshev: P(|X̄ₙ − μ| ≥ 0,2) ≤ Var(X̄ₙ)/0,2² = (1/n)/0,04 = 25/n.',
    'Để xác suất sai lệch không quá 0,2 °C đạt ít nhất 0,99, cần 25/n ≤ 0,01, suy ra n ≥ 2500.');
  add(7, 5, 'Cho hai biến ngẫu nhiên độc lập X và Y có E(X) = 10, Var(X) = 9 và E(Y) = 4, Var(Y) = 16. Kỳ vọng và độ lệch chuẩn của hiệu D = X − Y bằng bao nhiêu?',
    ['Kỳ vọng 6, độ lệch chuẩn 5', 'Kỳ vọng 6, độ lệch chuẩn √7', 'Kỳ vọng 6, độ lệch chuẩn 7', 'Kỳ vọng 6, độ lệch chuẩn 1'],
    'Với hai biến độc lập, kỳ vọng của hiệu bằng hiệu hai kỳ vọng nhưng phương sai của hiệu bằng tổng hai phương sai: Var(X − Y) = Var(X) + Var(Y).',
    ['5 quy tắc đại số', 'Tuần 7 · 1. Tổng & hiệu biến độc lập'],
    'Theo tính tuyến tính của kỳ vọng: E(X − Y) = E(X) − E(Y) = 10 − 4 = 6.',
    'Vì X và Y độc lập: Var(X − Y) = Var(X) + (−1)²Var(Y) = 9 + 16 = 25.',
    'Lấy căn bậc hai được SD(X − Y) = √25 = 5 (không cộng hoặc trừ trực tiếp hai độ lệch chuẩn 3 và 4).');
  add(7, 17, 'Biến ngẫu nhiên liên tục X có hàm mật độ f(x) = cx khi 0 < x < 1 và f(x) = 0 ở ngoài khoảng này. Tính kỳ vọng E(X).', 2/3,
    'Hàm mật độ hợp lệ có tích phân toàn miền bằng 1, và kỳ vọng biến liên tục là E(X) = ∫ x f(x) dx.',
    ['Hàm mật độ (PDF) & Phân phối Đều, Mũ, Chuẩn', 'Tuần 7 · 3. Biến liên tục & Hàm mật độ (PDF)'],
    'Từ ∫₀¹ cx dx = c/2 = 1 suy ra hằng số chuẩn hóa c = 2, nên f(x) = 2x trên (0, 1).',
    'Tính kỳ vọng: E(X) = ∫₀¹ x × (2x) dx = ∫₀¹ 2x² dx.',
    'Nguyên hàm [2x³/3] từ 0 đến 1 cho E(X) = 2/3 ≈ 0,6667.');
  add(7, 23, 'Khoảng cách thật giữa hai điểm là 10 m; thiết bị cho kết quả đo Y = 10 + ε với ε ~ N(0; 0,04), trong đó tham số thứ hai là phương sai. Xác suất kết quả đo sai khác giá trị thật không quá 0,4 m biểu diễn theo hàm phân phối chuẩn tắc Φ là gì?',
    ['2Φ(2) − 1', '2Φ(10) − 1', 'Φ(2)', '1 − Φ(2)'],
    'Khi chuẩn hóa biến chuẩn về Z = (Y − μ)/σ, luôn kiểm tra tham số thứ hai của N(μ, σ²) là phương sai hay độ lệch chuẩn.',
    ['Ba phân phối liên tục trọng tâm', 'Tuần 7 · 3. Phân phối Chuẩn & Chuẩn hóa Z'],
    'Phương sai σ² = 0,04 nên độ lệch chuẩn σ = √0,04 = 0,2 m và Y ~ N(10; 0,2²).',
    'Biến cố |Y − 10| ≤ 0,4 tương đương −0,4/0,2 ≤ Z ≤ 0,4/0,2, tức −2 ≤ Z ≤ 2.',
    'Do tính đối xứng của phân phối chuẩn tắc, P(−2 ≤ Z ≤ 2) = Φ(2) − Φ(−2) = 2Φ(2) − 1 (≈ 0,9545).');
  add(7, 21, 'Chiều dài X của một loại cáp máy tính tuân theo phân phối Đều liên tục trên đoạn [1200; 1210] mm. Nếu quy cách chấp nhận là từ 1195 đến 1205 mm, tính tỉ lệ cáp đạt quy cách.', 0.5,
    'Với phân phối Đều liên tục trên [a, b], xác suất của một khoảng bằng tỉ số giữa độ dài phần giao với [a, b] và độ dài b − a.',
    ['Ba phân phối liên tục trọng tâm', 'Tuần 7 · 3. Phân phối Đều liên tục'],
    'X có mật độ f(x) = 1/(1210 − 1200) = 1/10 trên [1200; 1210] và bằng 0 ngoài đoạn này.',
    'Phần [1195; 1200) nằm ngoài miền mật độ nên không đóng góp xác suất; phần giao hữu hiệu là [1200; 1205].',
    'P(1195 ≤ X ≤ 1205) = P(1200 ≤ X ≤ 1205) = (1205 − 1200)/10 = 0,5.');
  add(7, 16, 'Tung độc lập một đồng xu cân đối và gọi X̄ₙ là tỉ lệ mặt ngửa sau n lần tung. Một sinh viên kết luận: "Luật số lớn bảo đảm sau 100 lần tung, X̄₁₀₀ chắc chắn nằm trong [0,49; 0,51]." Nhận định nào đúng nhất?',
    ['Sai, vì hội tụ theo xác suất vẫn cho phép sai lệch lớn hơn 0,01 ở n = 100', 'Đúng, vì với n ≥ 30 thì tỉ lệ mẫu luôn nằm trong khoảng ±0,01 quanh 0,5', 'Sai, vì luật số lớn chỉ áp dụng cho tổng số mặt ngửa, không áp dụng cho tỉ lệ', 'Đúng, vì tính độc lập của các lần tung bảo đảm sai lệch tối đa là 0,01'],
    'Luật số lớn khẳng định X̄ₙ hội tụ về μ theo xác suất khi n → ∞, còn CLT mô tả phân phối xấp xỉ chuẩn của X̄ₙ quanh μ ở cỡ mẫu lớn.',
    ['Phát biểu CLT & 3 điều CLT KHÔNG NÓI', 'Tuần 7 · 4. LLN & 3 điều CLT không nói'],
    'Luật số lớn khẳng định với mọi ε > 0, P(|X̄ₙ − 0,5| > ε) → 0 khi n → ∞, chứ không loại bỏ sai lệch ở một cỡ mẫu hữu hạn.',
    'Thực tế với n = 100, sai số chuẩn là √(0,25/100) = 0,05, nên khoảng [0,49; 0,51] chỉ rộng ±0,2 sai số chuẩn và đa số lần thử nằm ngoài khoảng này.',
    'Phân biệt hai định lý: Luật số lớn trả lời X̄ₙ tiến về đâu (về μ), còn CLT trả lời hình dạng phân phối dao động quanh μ (xấp xỉ chuẩn).');

// ==================== TUẦN 9 ====================
  add(9, 8, 'Điểm SAT có độ lệch chuẩn tổng thể σ = 250. Dùng khoảng tin cậy chuẩn hai phía 90% cho trung bình μ với z* = 1,645. Cần ít nhất bao nhiêu quan sát độc lập để biên sai số không quá 25 điểm?', 271,
    'Biên sai số của khoảng chuẩn khi biết σ là E = z*σ/√n.',
    ['Bảng chọn công thức 3 trường hợp', 'Tuần 9 · 3. Ba trường hợp CI trung bình & Tính cỡ mẫu'],
    'Điều kiện 1,645 × 250/√n ≤ 25 tương đương n ≥ (1,645 × 250/25)² = 270,6025.',
    'Cỡ mẫu là số nguyên nên giá trị nhỏ nhất thỏa điều kiện là 271.');
  add(9, 9, 'Khoảng tin cậy t hai phía 95% cho trung bình là (18,985; 21,015), n = 36. Lấy t* = 2,03. Tính độ lệch chuẩn mẫu.', 3,
    'Khoảng t đối xứng quanh trung bình mẫu với nửa độ rộng t*s/√n.',
    ['Bảng chọn công thức 3 trường hợp', 'Tuần 9 · 3. Ba trường hợp CI trung bình & Tính cỡ mẫu'],
    'Trung điểm bằng 20. Biên sai số E = (21,015 − 18,985)/2 = 1,015.',
    'Với 35 bậc tự do, s = E√n/t* = 1,015 × 6/2,03 = 3.');
  add(9, 5, 'Tổng thể chuẩn có độ lệch chuẩn tổng thể σ = 0,75 đã biết. Mẫu ngẫu nhiên n = 20 có trung bình 4,85. Biết phân vị chuẩn tắc z₀,₉₅ = 1,645 và z₀,₉₇₅ = 1,96. Khoảng tin cậy hai phía 95% cho μ là gì?',
    ['4,85 ± 1,96 × 0,75/√20', '4,85 ± 1,96 × 0,75/20', '4,85 ± 1,645 × 0,75/√20', '4,85 ± 1,96 × 0,75'],
    'Biết σ và tổng thể chuẩn nên dùng phân vị chuẩn cho trung bình mẫu.',
    ['Bảng chọn công thức 3 trường hợp', 'Tuần 9 · 3. Ba trường hợp CI trung bình & Tính cỡ mẫu'],
    'Mỗi đuôi chiếm 0,025. Phân vị z₀,₉₇₅ = 1,96 và SE = 0,75/√20.',
    'Khoảng là 4,85 ± 1,96 × 0,75/√20, xấp xỉ từ 4,5213 đến 5,1787.');
  add(9, 8, 'Trong bài toán tìm cỡ mẫu cho khoảng tin cậy chuẩn hai phía của trung bình (khi biết σ), giữ nguyên σ và biên sai số mục tiêu. Khi tăng độ tin cậy từ 90% lên 99%, vì sao cỡ mẫu yêu cầu tăng?',
    ['Giá trị tới hạn tăng', 'Độ lệch chuẩn tổng thể tăng', 'Sai số chuẩn phải tăng', 'Trung bình của mẫu tăng'],
    'Cỡ mẫu yêu cầu trước làm tròn tỉ lệ với bình phương phân vị tới hạn.',
    ['Bảng chọn công thức 3 trường hợp', 'Tuần 9 · 3. Ba trường hợp CI trung bình & Tính cỡ mẫu'],
    'Với hai phía, z* tăng từ khoảng 1,645 lên 2,576.',
    'Vì n ≥ (z*σ/E)², cần tăng n để bù mức tăng của z*.');
  add(9, 2, 'Một tổ chức chọn ngẫu nhiên 800 hộ gia đình để ước lượng tỉ lệ hộ có hàm lượng chì cao trong nước uống. Lặp lại quy trình nhiều lần và thấy các tỉ lệ mẫu tập trung quanh p = 0,08. Tính sai số chuẩn SE(p̂) của phân phối mẫu tỉ lệ này.', Math.sqrt(0.08 * 0.92 / 800),
    'Phân phối mẫu của tỉ lệ mẫu p̂ có tâm tại tham số p và độ lệch chuẩn gọi là sai số chuẩn SE(p̂) = √(p(1 − p)/n).',
    ['Phân phối mẫu tỷ lệ', 'Tuần 9 · 2. Phân phối mẫu tỷ lệ & 3 tiêu chuẩn ước lượng'],
    'Phân phối thu được khi lặp lại lấy mẫu cỡ n = 800 nhiều lần là phân phối mẫu của p̂ (gần chuẩn và đối xứng vì np = 64 ≥ 10 và n(1 − p) = 736 ≥ 10).',
    'Thay p = 0,08 và n = 800: SE(p̂) = √(0,08 × 0,92 / 800) = √0,000092 ≈ 0,0096.',
    'Nếu giảm cỡ mẫu xuống 250 hộ thì mẫu số nhỏ đi nên độ biến thiên (sai số chuẩn) tăng lên √(800/250) ≈ 1,79 lần.');
  add(9, '1 · lấy mẫu', 'Một trường đại học chia toàn bộ sinh viên thành 4 nhóm theo khóa học rồi rút ngẫu nhiên đơn trong từng nhóm; còn một khảo sát khác phát phiếu tự nguyện trên mạng và thu 20.000 lượt trả lời. Khẳng định nào đúng?',
    ['Cách đầu là lấy mẫu phân tầng; cách sau dù n rất lớn vẫn không sửa được độ chệch chọn mẫu', 'Cách đầu là lấy mẫu theo cụm; cách sau có n = 20.000 nên hết độ chệch chọn mẫu', 'Cách đầu là lấy mẫu hệ thống; cách sau đảm bảo mọi tập con cỡ n đồng khả năng', 'Cả hai đều là lấy mẫu ngẫu nhiên đơn vì đều thu thập được nhiều quan sát'],
    'Lấy mẫu phân tầng chia tổng thể thành các tầng đồng nhất rồi rút SRS trong mỗi tầng; chệch và biến thiên là hai trục độc lập nên tăng n không khử được chệch.',
    ['Năm kỹ thuật lấy mẫu ngẫu nhiên', 'Tuần 9 · 1. Kỹ thuật lấy mẫu & Nguồn chệch / biến thiên'],
    'Cách đầu chia tổng thể theo từng khóa học (tầng) rồi lấy ngẫu nhiên đơn trong từng tầng, nên là lấy mẫu phân tầng (khác lấy mẫu cụm là chọn vài nhóm rồi khảo sát cả nhóm đó).',
    'Khảo sát tự nguyện trên mạng chịu chệch chọn mẫu và không phản hồi vì người tự nguyện trả lời có thể khác biệt có hệ thống so với phần còn lại.',
    'Tăng cỡ mẫu lên 20.000 chỉ giảm biến thiên lấy mẫu (ước lượng tụm chặt hơn) nhưng vẫn tụm quanh một giá trị sai lệch.');
  add(9, 15, 'Đo độ bền gãy (MPa) của một mẫu ngẫu nhiên gồm 169 thanh gốm thu được trung bình mẫu x̄ = 89,10 và độ lệch chuẩn mẫu s = 3,73. Dùng xấp xỉ chuẩn mẫu lớn với z* = 1,96, tính cận trên của khoảng tin cậy hai phía 95% cho độ bền gãy trung bình thực μ.', 89.1 + 1.96 * 3.73 / 13,
    'Khi chưa biết σ và cỡ mẫu lớn, định lý giới hạn trung tâm cho phép lập khoảng tin cậy cho μ theo công thức x̄ ± z*s/√n.',
    ['Bảng chọn công thức 3 trường hợp', 'Tuần 9 · 3. Ba trường hợp CI trung bình & Tính cỡ mẫu'],
    'Sai số chuẩn ước lượng của trung bình mẫu là SE = s/√n = 3,73/√169 = 3,73/13 ≈ 0,2869 MPa.',
    'Biên sai số ở mức tin cậy 95% là E = 1,96 × 3,73/13 ≈ 0,5624 MPa.',
    'Cận trên của khoảng tin cậy 95% là 89,10 + 0,5624 ≈ 89,6624 MPa (toàn khoảng là (88,5376; 89,6624) MPa, khá hẹp nên μ được ước lượng chính xác).');
  add(9, '2 · ước lượng', 'Cho mẫu ngẫu nhiên độc lập cùng phân phối X₁, X₂, …, Xₙ từ tổng thể có trung bình μ và phương sai σ² > 0. Xét ước lượng điểm θ̂ = X₁ (chỉ dùng quan sát đầu tiên để ước lượng μ). Nhận định nào đúng?',
    ['Không chệch và không vững', 'Không chệch và có tính vững', 'Có độ chệch và có tính vững', 'Có độ chệch và không vững'],
    'Một ước lượng tốt được đánh giá theo ba tiêu chuẩn: không chệch (E[θ̂] = θ), vững (hội tụ theo xác suất về θ khi n → ∞) và hiệu quả (phương sai nhỏ nhất trong lớp không chệch).',
    ['Phân phối mẫu tỷ lệ', 'Tuần 9 · 2. Phân phối mẫu tỷ lệ & 3 tiêu chuẩn ước lượng'],
    'Kiểm tra tính không chệch: E[X₁] = μ với mọi n, nên θ̂ = X₁ là ước lượng không chệch của μ.',
    'Kiểm tra tính vững: Var(X₁) = σ² không đổi khi n → ∞ vì ước lượng bỏ qua n − 1 quan sát còn lại, nên P(|X₁ − μ| > ε) không tiến về 0; suy ra không vững.',
    'So với trung bình mẫu X̄ có Var(X̄) = σ²/n nhỏ hơn σ² với mọi n ≥ 2, X₁ cũng kém hiệu quả hơn X̄.');
  add(9, 16, 'Khi thử nghiệm một loại mặt nạ cứu hỏa ở 250°F, tròng kính của 11 trong số 55 chiếc bị bật ra. Giả sử mẫu độc lập, dùng công thức Wald với z* = 1,645, tính cận trên của khoảng tin cậy hai phía 90% cho tỉ lệ thực p các mặt nạ bị bật tròng kính.', 0.2 + 1.645 * Math.sqrt(0.2 * 0.8 / 55),
    'Khoảng tin cậy Wald hai phía cho tỉ lệ tổng thể là p̂ ± z*√(p̂(1 − p̂)/n) khi cả np̂ và n(1 − p̂) đều ít nhất bằng 10.',
    ['Công thức Wald', 'Tuần 9 · 4. Công thức Wald & Tính cỡ mẫu cho Tỷ lệ'],
    'Ước lượng điểm là p̂ = 11/55 = 0,2. Kiểm tra điều kiện: np̂ = 11 ≥ 10 và n(1 − p̂) = 44 ≥ 10 nên áp dụng được công thức Wald.',
    'Sai số chuẩn SE(p̂) = √(0,2 × 0,8 / 55) = √(0,16/55) ≈ 0,0539.',
    'Cận trên khoảng tin cậy 90% là 0,2 + 1,645 × √(0,16/55) ≈ 0,2887 (toàn khoảng là (0,1113; 0,2887)).');
  add(9, 3, 'Từ mẫu ngẫu nhiên đơn 64 bệnh nhân tại khoa cấp cứu, khoảng tin cậy 95% cho thời gian chờ trung bình thực μ là (128; 147) phút. Phát biểu nào sau đây đúng?',
    ['Nếu lặp lại quy trình lấy mẫu và lập khoảng, khoảng 95% số khoảng sẽ chứa μ', 'Có 95% bệnh nhân tại khoa cấp cứu có thời gian chờ nằm giữa 128 và 147 phút', 'Khoảng tin cậy 99% lập từ cùng mẫu này sẽ hẹp hơn khoảng (128; 147) phút', 'Để giảm một nửa biên sai số ở mức 95%, chỉ cần tăng cỡ mẫu gấp đôi lên 128 bệnh nhân'],
    'Khoảng tin cậy đối xứng quanh trung bình mẫu x̄ với nửa độ rộng bằng biên sai số E, và mức 95% là xác suất quy trình lặp lại tạo ra khoảng chứa tham số cố định μ.',
    ['3. Khoảng tin cậy (CI) cho Trung bình', 'Tuần 9 · 3. Khoảng tin cậy (CI) cho Trung bình'],
    'Tính tâm và nửa độ rộng: x̄ = (128 + 147)/2 = 137,5 phút và E = (147 − 128)/2 = 9,5 phút.',
    'Mức tin cậy 95% là tính chất của quy trình lấy mẫu lặp lại (khoảng 95% số khoảng thu được phủ lên μ), không phải tỉ lệ bệnh nhân cá thể nằm trong (128; 147) phút.',
    'Khoảng 99% phải rộng hơn khoảng 95% vì z* lớn hơn; và vì E tỉ lệ nghịch với √n, muốn giảm nửa E phải tăng cỡ mẫu gấp 4 lần lên 256 bệnh nhân.');
  add(9, '14 · cỡ mẫu', 'Cần lập khoảng tin cậy Wald 95% (lấy z* = 1,96) cho tỉ lệ sinh viên đi xe buýt sao cho biên sai số không quá 4 điểm phần trăm (E = 0,04). Khi chưa có khảo sát thăm dò trước về p, cần cỡ mẫu tối thiểu bao nhiêu theo phương án bảo thủ?', 601,
    'Để đảm bảo biên sai số không vượt E với mọi p, thay giá trị bảo thủ p₀ = 0,5 vào bất đẳng thức n ≥ z*²p₀(1 − p₀)/E² rồi làm tròn lên.',
    ['Công thức Wald', 'Tuần 9 · 4. Công thức Wald & Tính cỡ mẫu cho Tỷ lệ'],
    'Vì p(1 − p) = 0,25 − (p − 0,5)² ≤ 0,25 đạt cực đại tại p₀ = 0,5, ta chọn p₀ = 0,5 để bảo đảm không bị thiếu mẫu.',
    'Thay z* = 1,96 và E = 0,04: n ≥ 1,96² × 0,25 / 0,04² = 3,8416 × 0,25 / 0,0016 = 600,25.',
    'Cỡ mẫu phải là số nguyên thỏa bất đẳng thức nên làm tròn lên thành 601 sinh viên.');
  add(9, 4, 'Một trang web chọn ngẫu nhiên 752 khách truy cập lần đầu xem thiết kế mới và ghi nhận 64 người đăng ký (688 người không đăng ký). Để lập khoảng tin cậy Wald cho tỉ lệ đăng ký của toàn bộ khách truy cập lần đầu, điều kiện nào cần được thỏa mãn?',
    ['Các quan sát độc lập và cả hai nhóm đăng ký, không đăng ký đều có ít nhất 10 người', 'Chỉ cần cỡ mẫu n = 752 ≥ 30, không cần kiểm tra số người đăng ký', 'Chỉ cần số người đăng ký np̂ = 64 ≥ 10, không cần kiểm tra nhóm không đăng ký', 'Phải biết trước độ lệch chuẩn tổng thể σ của thời gian truy cập'],
    'Khoảng tin cậy Wald cho tỉ lệ yêu cầu các quan sát độc lập và cả hai số đếm thành công – thất bại np̂ ≥ 10 và n(1 − p̂) ≥ 10.',
    ['Công thức Wald', 'Tuần 9 · 4. Công thức Wald & Tính cỡ mẫu cho Tỷ lệ'],
    'Tham số cần ước lượng là tỉ lệ tổng thể p của toàn bộ khách truy cập lần đầu, với ước lượng điểm p̂ = 64/752 ≈ 0,0851.',
    'Các khách truy cập được chọn ngẫu nhiên độc lập (và n = 752 chiếm tỉ lệ rất nhỏ trong tổng thể khách mới).',
    'Kiểm tra đủ cả hai vế: np̂ = 64 ≥ 10 và n(1 − p̂) = 688 ≥ 10, nên xấp xỉ chuẩn Wald hợp lệ.');

  // ==================== TUẦN 10 ====================
  add(10, 1, 'Thời gian khởi động theo vị trí 1–4 là 8, 10, 12, 14 giây. Mẫu bootstrap rút được các vị trí (1, 1, 3, 4). Tính trung bình mẫu này theo giây.', 10.5,
    'Bootstrap lấy mẫu có hoàn lại từ phân phối thực nghiệm.',
    ['1. Bootstrap: Lấy mẫu lại có hoàn lại', 'Tuần 10 · 1. Bootstrap: Lấy mẫu lại có hoàn lại'],
    'Tra lần lượt các vị trí được (8, 8, 12, 14). Vị trí 2 vắng mặt.',
    'Trung bình bootstrap = (8 + 8 + 12 + 14)/4 = 10,5 giây.');
  add(10, 5, 'Nhận dạng đúng 84/120 tín hiệu độc lập. Kiểm định H₀: p = 0,6 với H₁: p > 0,6 ở mức 5%. Tính Z không hiệu chỉnh liên tục.', Math.sqrt(5),
    'Kiểm định một tỉ lệ dùng sai số chuẩn dưới H₀.',
    ['2. Hai thế giới: Bootstrap vs. Kiểm định', 'Tuần 10 · 2. Hai thế giới: Bootstrap vs. Kiểm định dưới H₀'],
    'Dưới H₀, K có phân phối B(120, 0,6). Hai số kỳ vọng là 72 và 48, đều ≥ 10 nên dùng xấp xỉ chuẩn.',
    'p̂ = 84/120 = 0,7. SE₀ = √(0,6 × 0,4/120) = √0,002. Z = (0,7 − 0,6)/√0,002 ≈ 2,2361.',
    'Giá trị p một phía ≈ 0,0127 < 0,05. Bác bỏ H₀, có bằng chứng tỉ lệ nhận dạng đúng vượt 60%.');
  add(10, 9, 'Dưới H₀, 286 trong 10.000 lần mô phỏng cho kết quả ít nhất cực đoan như quan sát. Diễn giải đúng là gì?',
    ['Ước lượng giá trị p bằng 0,0286', 'Xác suất H₀ đúng là 0,0286', 'Xác suất H₁ đúng là 0,9714', 'Xác suất sai lầm loại II là 0,0286'],
    'Giá trị p là xác suất đuôi khi giả sử H₀ đúng.',
    ['Sáu bước kiểm định', 'Tuần 10 · 2. Sáu bước kiểm định & 4 điều p-value không nói'],
    'Tần suất thực nghiệm của vùng ít nhất cực đoan bằng 286/10000 = 0,0286.',
    'Đây là ước lượng xác suất đuôi dưới H₀. Muốn suy ra xác suất hậu nghiệm của H₀ cần thêm mô hình và xác suất tiên nghiệm.');
  add(10, 1, 'Từ bốn giá trị khác nhau, nếu mỗi lần lấy đủ bốn giá trị không hoàn lại thì phân phối các trung bình thu được có đặc điểm gì?',
    ['Độ lệch chuẩn luôn bằng 0', 'Có bốn trung bình khác nhau', 'Trung bình tăng sau mỗi lần rút', 'Phương sai bằng phương sai gốc'],
    'Lấy hết một tập không hoàn lại chỉ hoán đổi vị trí.',
    ['1. Bootstrap: Lấy mẫu lại có hoàn lại', 'Tuần 10 · 1. Bootstrap: Lấy mẫu lại có hoàn lại'],
    'Mọi lượt đều có cùng tổng và cùng cỡ mẫu 4, nên cùng trung bình.',
    'Mọi độ lệch của các trung bình đều bằng 0. Cách này không tái tạo được biến thiên lấy mẫu.');
  add(10, 2, 'Trong mẫu ngẫu nhiên gồm 5 cảm biến độc lập có 3 cảm biến đạt chuẩn (mã hóa 1) và 2 không đạt (mã hóa 0), nên p̂ = 0,6. Khi rút mẫu bootstrap cỡ 5 có hoàn lại từ mẫu gốc, tính sai số chuẩn bootstrap chính xác SE*(p̂*).', Math.sqrt(0.6 * 0.4 / 5),
    'Với dữ liệu nhị phân có tỉ lệ mẫu p̂, rút mẫu bootstrap cỡ n có hoàn lại làm số thành công K* tuân theo phân phối nhị thức Bin(n, p̂) có điều kiện trên mẫu gốc.',
    ['Sai số chuẩn Bootstrap, Khoảng phân vị 95%', 'Tuần 10 · 1. Sai số chuẩn, Khoảng phân vị & 4 giới hạn Bootstrap'],
    'Trong mỗi lần rút có hoàn lại từ 5 vị trí gốc, xác suất gặp cảm biến đạt bằng p̂ = 3/5 = 0,6 và các lần rút độc lập, nên K* | mẫu gốc ~ Bin(5; 0,6).',
    'Với p̂* = K*/5, ta có E*(p̂*) = 0,6 và Var*(p̂*) = p̂(1 − p̂)/n = 0,6 × 0,4 / 5 = 0,048.',
    'Sai số chuẩn bootstrap chính xác là SE*(p̂*) = √0,048 ≈ 0,2191.');
  add(10, 18, 'Một doanh nghiệp có 20.000 đơn hàng (chỉ 30% giao đúng hạn), nhưng hệ thống khảo sát chỉ lưu nhóm đơn đúng hạn. Rút ngẫu nhiên 500 đơn từ hệ thống đó (toàn giá trị 1) và chạy B = 100.000 lần bootstrap thu được khoảng phân vị 95% là [1; 1]. Kết luận nào đúng?',
    ['Tăng B vẫn cho khoảng [1; 1] vì mọi mẫu lấy lại đều chỉ chứa giá trị 1', 'Tăng B lên 1.000.000 sẽ mở rộng khoảng phân vị để chứa tỉ lệ thật 0,30', 'Khoảng phân vị [1; 1] chứng tỏ 95% đơn hàng của doanh nghiệp giao đúng hạn', 'Lấy mẫu lại không hoàn lại sẽ phản ánh đúng biến thiên của tổng thể'],
    'Bootstrap chỉ mô phỏng biến thiên lấy mẫu quanh phân phối thực nghiệm của mẫu hiện có; nó không sửa được chệch chọn mẫu, mẫu toàn một giá trị hay cỡ mẫu thật n nhỏ.',
    ['Sai số chuẩn Bootstrap, Khoảng phân vị 95%', 'Tuần 10 · 1. Sai số chuẩn, Khoảng phân vị & 4 giới hạn Bootstrap'],
    'Mẫu ban đầu bị chệch chọn mẫu nghiêm trọng (chỉ lấy từ 6.000 đơn đúng hạn) nên cả 500 quan sát đều bằng 1, lệch tới +70 điểm phần trăm so với tỉ lệ thật 0,30.',
    'Mọi mẫu bootstrap rút có hoàn lại từ 500 số 1 vẫn chỉ chứa toàn số 1, nên SE* = 0 và khoảng phân vị 95% suy biến thành [1; 1].',
    'Tăng số lần lặp B chỉ làm giảm sai số mô phỏng Monte Carlo chứ không sửa chệch chọn mẫu và không thay thế việc thu thập mẫu đại diện cỡ n lớn hơn.');
  add(10, 6, 'Một bộ sinh bit tạo ra 12 bit độc lập, mỗi bit có xác suất p nhận giá trị 1, và quan sát được 10 bit 1. Với câu hỏi đặt trước kiểm định H₀: p = 0,5 so với H₁: p > 0,5, tính giá trị p một phía chính xác theo phân phối nhị thức.', 79 / 4096,
    'Giá trị p là xác suất dưới H₀ để thống kê kiểm định đạt giá trị ít nhất cực đoan như giá trị quan sát theo chiều của H₁.',
    ['Sáu bước kiểm định', 'Tuần 10 · 2. Sáu bước kiểm định & 4 điều p-value không nói'],
    'Dưới H₀: p = 0,5, số bit 1 là K ~ Bin(12; 0,5). Vì np₀ = 6 < 10 nên dùng phân phối nhị thức chính xác thay vì xấp xỉ chuẩn.',
    'Miền cực đoan ứng với H₁: p > 0,5 là K ≥ 10, gồm K = 10, 11, 12 với số cách lần lượt là C(12,10) = 66, C(12,11) = 12 và C(12,12) = 1.',
    'Giá trị p một phía = (66 + 12 + 1)/2¹² = 79/4096 ≈ 0,0193 < 0,05 nên bác bỏ H₀ ở mức 5% (hướng kiểm định phải chọn trước khi nhìn dữ liệu).');
  add(10, 12, 'Chọn ngẫu nhiên 6 máy chủ độc lập từ một hệ thống lớn và đo thời gian phản hồi 5 lần liên tiếp trên mỗi máy (30 phép đo, các phép đo cùng máy phụ thuộc nhau) để ước lượng trung bình theo máy chủ. Để áp dụng bootstrap thông thường hợp lệ, cần lấy mẫu lại có hoàn lại trên đối tượng nào?',
    ['6 trung bình ứng với 6 máy chủ độc lập', '30 phép đo riêng lẻ coi như độc lập nhau', '5 phép đo của riêng một máy chủ bất kỳ', '6 phép đo lấy từ 6 máy chủ khác nhau'],
    'Bootstrap thông thường phải mô phỏng lại đúng cơ chế lấy mẫu trên các đơn vị độc lập; rút từng phép đo lặp phụ thuộc sẽ đánh giá thấp sai số chuẩn.',
    ['Sai số chuẩn Bootstrap, Khoảng phân vị 95%', 'Tuần 10 · 1. Sai số chuẩn, Khoảng phân vị & 4 giới hạn Bootstrap'],
    'Đơn vị lấy mẫu độc lập là từng máy chủ (n = 6), không phải 30 lần đo lặp vì 5 phép đo trong cùng một máy có thể tương quan mạnh.',
    'Nếu trộn 30 phép đo rồi rút có hoàn lại như 30 quan sát độc lập, ta đã giả vờ cỡ mẫu độc lập là 30 và làm sai số chuẩn ước lượng bị nhỏ đi giả tạo.',
    'Do đó cần rút có hoàn lại 6 máy chủ (tức 6 trung bình máy chủ) trong mỗi lần bootstrap.');
  add(10, '14 · 12 cảm biến', '12 cảm biến được gán ngẫu nhiên hoàn toàn theo thiết kế 6–6 vào hai cấu hình A và B. Quan sát A có 5/6 cảm biến đạt chuẩn và B có 2/6 đạt chuẩn (tổng 7 đạt). Dưới H₀ chặt chẽ, kiểm định một phía xem A có tỉ lệ đạt cao hơn B không. Tính giá trị p chính xác theo phân phối hoán vị.', 112 / 924,
    'Trong thí nghiệm gán ngẫu nhiên không hoàn lại cỡ n₁–n₂, phân phối hoán vị chính xác dưới H₀ chặt chẽ là phân phối siêu bội trên tất cả các phép gán đồng khả năng.',
    ['Hai bài toán hoán vị kinh điển theo thiết kế', 'Tuần 10 · 3. Hai bài toán hoán vị kinh điển theo thiết kế'],
    'Tổng số phép gán 6–6 đồng khả năng là C(12,6) = 924. Thống kê T = p̂A − p̂B = (2K − 7)/6 với t_obs = 5/6 − 2/6 = 1/2 ứng với K = 5.',
    'Dưới H₀, K ~ Hyper(12, 7, 6). Miền cực đoan T ≥ 1/2 tương đương K ≥ 5, gồm K = 5 có C(7,5)C(5,1) = 21 × 5 = 105 cách và K = 6 có C(7,6)C(5,0) = 7 cách.',
    'Giá trị p một phía chính xác = (105 + 7)/924 = 112/924 = 4/33 ≈ 0,1212 > 0,05, nên chưa đủ bằng chứng bác bỏ H₀ ở mức 5%.');
  add(10, 10, 'Hai nghiên cứu dùng mô hình kiểm định phù hợp thu được giá trị p lần lượt là 0,64 (với α = 0,05) và 0,0001 (trên mẫu n = 1.000.000 với chênh lệch 0,3 điểm phần trăm). Phát biểu nào sau đây đúng?',
    ['p = 0,64 chưa đủ để bác bỏ H₀ và p = 0,0001 vẫn có thể đi kèm tác động nhỏ', 'p = 0,64 chứng minh xác suất H₀ đúng bằng 64%, nên giả thuyết không đã được xác nhận', 'p = 0,0001 khẳng định tác động rất lớn về mặt thực tiễn và chứng minh quan hệ nhân quả', 'Tỉ lệ T* ≥ t_obs khi bootstrap trực tiếp từ mẫu quan sát chính là giá trị p'],
    'Giá trị p không phải xác suất H₀ đúng, không bác bỏ H₀ không chứng minh H₀ đúng, và ý nghĩa thống kê trên mẫu rất lớn không đồng nghĩa ý nghĩa kỹ thuật hay nhân quả.',
    ['Sáu bước kiểm định', 'Tuần 10 · 2. Sáu bước kiểm định & 4 điều p-value không nói'],
    'Với p = 0,64 > 0,05, ta không bác bỏ H₀: dữ liệu tương thích với H₀, nhưng điều này không chứng minh H₀ đúng và p không phải xác suất H₀ đúng.',
    'Trên mẫu khổng lồ n = 1.000.000, sai số chuẩn rất nhỏ nên chênh lệch 0,3 điểm phần trăm cũng dễ cho p rất bé (ý nghĩa thống kê khác ý nghĩa kỹ thuật).',
    'Phân phối bootstrap có tâm tại dữ liệu quan sát (p̂), còn kiểm định giả thuyết phải xây phân phối tham chiếu có tâm dưới H₀ (p₀), nên không thể lấy đuôi bootstrap làm giá trị p.');
  add(10, 15, 'Sáu thiết bị khác nhau được gán ngẫu nhiên hoàn toàn 3–3 vào cấu hình A và B. Thời gian xử lý (ms) quan sát được là A: (8, 9, 10) và B: (11, 12, 13). Câu hỏi đặt trước là liệu A có làm giảm thời gian xử lý không. Dưới H₀ chặt chẽ và dùng thống kê kiểm định là hiệu trung bình x̄_A − x̄_B, tính giá trị p một phía chính xác của kiểm định hoán vị.', 1 / 20,
    'Khi hai nhóm gán ngẫu nhiên đều cỡ 3–3, thống kê hiệu trung bình T = x̄A − x̄B đồng biến với tổng nhóm A và phân phối chính xác dưới H₀ đếm trên toàn bộ C(6,3) phép gán.',
    ['Hai bài toán hoán vị kinh điển theo thiết kế', 'Tuần 10 · 3. Hai bài toán hoán vị kinh điển theo thiết kế'],
    'Số phép gán 3–3 đồng khả năng là C(6,3) = 20. Giá trị quan sát t_obs = x̄A − x̄B = 9 − 12 = −3 ms.',
    'Tổng cả 6 giá trị cố định bằng 63 nên T = S_A/3 − (63 − S_A)/3 = (2S_A − 63)/3. Điều kiện T ≤ −3 tương đương S_A ≤ 27.',
    'Chỉ có duy nhất 1 tập hợp {8, 9, 10} có tổng bằng 27 (không có tập nào nhỏ hơn), nên giá trị p một phía = 1/20 = 0,05 (còn p hai phía gồm thêm {11, 12, 13} là 2/20 = 0,10).');
  add(10, 17, 'Trong bảng dữ liệu quan sát 1.641 ca trực vụ Kristen Gilbert (40/257 ca có Gilbert có tử vong so với 34/1.384 ca không có Gilbert), kiểm định hoán vị hai phía cho p ≈ 4,3 × 10⁻¹⁵ (chạy 500 lần mô phỏng cho 0 lần cực đoan). Kết luận nào đúng?',
    ['Có bằng chứng mạnh về mối liên hệ giữa hai biến theo mô hình hoán vị', 'Kết quả 0/500 lần mô phỏng chứng tỏ giá trị p chính xác bằng 0', 'Giá trị p rất nhỏ đủ để kết luận có quan hệ nhân quả giữa hai biến', 'Do cỡ hai nhóm khác nhau, p hai phía luôn gấp đôi p một phía'],
    'Kiểm định hoán vị trên dữ liệu quan sát chỉ kiểm tra mối liên hệ có điều kiện theo giả định hoán đổi nhãn, không tự loại trừ biến nhiễu và không thể kết luận p = 0 từ 0/B lần mô phỏng.',
    ['4. Vụ Kristen Gilbert', 'Tuần 10 · 4. Vụ Kristen Gilbert & Ranh giới nghiên cứu quan sát'],
    'Tỉ lệ ca có tử vong là 40/257 ≈ 15,56% so với 34/1.384 ≈ 2,46% (chênh lệch 13,11 điểm phần trăm), cho p hai phía siêu bội ≈ 4,3 × 10⁻¹⁵ ≪ 0,05 nên bác bỏ H₀ về sự hoán đổi nhãn.',
    'Trong 500 lần mô phỏng, độ phân giải tối thiểu là 1/500 = 0,002 nên gặp 0/500 chỉ báo hiệu p nhỏ chứ không phải p = 0; ngoài ra do cỡ hai nhóm lệch (257 vs 1.384), phân phối dưới H₀ bất đối xứng nên không tùy tiện nhân đôi p một phía.',
    'Vì đây là dữ liệu quan sát (không gán ca trực ngẫu nhiên), bác bỏ H₀ chỉ khẳng định liên hệ rất mạnh; muốn bàn nhân quả hay pháp lý cần khảo sát thêm biến nhiễu như mức độ nặng của bệnh nhân và ca trực.');

  // ==================== TUẦN 11 ====================
  add(11, 1, 'Mẫu ngẫu nhiên gồm 16 quan sát chuẩn có trung bình 94,32 và σ tổng thể đã biết bằng 1,20. Kiểm định H₀: μ = 95 so với H₁: μ ≠ 95 ở mức 1%. Tính Z có dấu.', -0.68 / 0.3,
    'Biết σ nên dùng kiểm định Z hai phía cho trung bình.',
    ['1. Năm câu hỏi chọn kiểm định', 'Tuần 11 · 1. Năm câu hỏi chọn kiểm định & Bốn sai số chuẩn'],
    'SE = 1,20/√16 = 0,30. Z = (94,32 − 95)/0,30 ≈ −2,2667.',
    'Ở mức 1%, bác bỏ khi |Z| > 2,576. Vì 2,2667 < 2,576, chưa đủ bằng chứng kết luận μ khác 95.');
  add(11, 11, 'Gieo độc lập một xúc xắc 600 lần. Tần số sáu mặt là 106, 92, 97, 105, 88, 112. Tính thống kê χ² kiểm định xúc xắc cân đối ở mức 5%.', 4.22,
    'Kiểm định độ phù hợp so sánh tần số quan sát với tần số kỳ vọng.',
    ['Độ phù hợp', 'Tuần 11 · 3. Kiểm định χ²: Độ phù hợp & Tính độc lập'],
    'H₀: mọi pᵢ = 1/6. H₁: có ít nhất một pᵢ khác 1/6. Mỗi Eᵢ = 600/6 = 100 ≥ 5.',
    'χ² = Σ(Oᵢ − Eᵢ)²/Eᵢ = (36 + 64 + 9 + 25 + 144 + 144)/100 = 4,22.',
    'Có 6 − 1 = 5 bậc tự do. Vì 4,22 < 11,070, chưa đủ bằng chứng bác bỏ giả thuyết cân đối.');
  add(11, 7, 'Ghi giá của cùng 12 mặt hàng ở hai siêu thị. Các cặp độc lập và hiệu giá có phân phối chuẩn với phương sai chưa biết. Dùng kiểm định nào để so sánh giá trung bình?',
    ['t ghép cặp, 11 bậc tự do', 't độc lập, 22 bậc tự do', 'χ² kiểm định độc lập', 'Z so sánh hai tỉ lệ'],
    'Ghép theo mặt hàng giúp so sánh trên cùng đơn vị.',
    ['Bốn kịch bản so sánh hai trung bình', 'Tuần 11 · 1. Bốn kịch bản so sánh hai trung bình'],
    'Đặt dᵢ = Aᵢ − Bᵢ. Kiểm định H₀: μd = 0 so với H₁: μd ≠ 0 trên 12 hiệu.',
    'Thống kê t = d̄/(sd/√12) theo phân phối t với 12 − 1 = 11 bậc tự do dưới H₀.');
  add(11, 9, 'Hai mẫu độc lập có 120/500 người thích công thức cũ và 300/1000 thích công thức mới. Khi kiểm định hai tỉ lệ bằng nhau, ước lượng gộp là bao nhiêu?',
    ['0,28', '0,27', '0,24', '0,30'],
    'Dưới H₀ hai nhóm có cùng xác suất thành công.',
    ['Hai tỷ lệ (Z-test)', 'Tuần 11 · 2. Kiểm định hai tỷ lệ (p̂_pool) & Hai phương sai (F)'],
    'Tổng số người thích là 120 + 300 = 420. Tổng số người thử là 500 + 1000 = 1500.',
    'p̂ gộp = 420/1500 = 0,28. Lấy trung bình đơn giản hai tỉ lệ sẽ cho sai trọng số.');
  add(11, 6, 'Công ty A thử 10 pin cho tuổi thọ trung bình 4,8 năm (độ lệch chuẩn mẫu s₁ = 1,1 năm); công ty B thử độc lập 12 pin cho trung bình 4,3 năm (s₂ = 0,3 năm). Giả sử mỗi tổng thể chuẩn và không giả định phương sai bằng nhau. Tính thống kê kiểm định t Welch có dấu cho giả thuyết H₀: μA − μB = 0 (theo thứ tự μA − μB).', 0.5 / Math.sqrt(1.1 ** 2 / 10 + 0.3 ** 2 / 12),
    'Với hai mẫu độc lập chuẩn chưa biết và không giả định bằng nhau về phương sai, kiểm định t Welch dùng sai số chuẩn không gộp SE = √(s₁²/n₁ + s₂²/n₂).',
    ['Bốn kịch bản so sánh hai trung bình', 'Tuần 11 · 1. Bốn kịch bản so sánh hai trung bình'],
    'Xét H₀: μA − μB = 0 so với H₁: μA − μB ≠ 0. Tính thành phần phương sai của từng trung bình mẫu: v₁ = 1,1²/10 = 0,121 và v₂ = 0,3²/12 = 0,0075.',
    'Sai số chuẩn Welch là SE = √(v₁ + v₂) = √(0,121 + 0,0075) = √0,1285 ≈ 0,3585.',
    'Thống kê kiểm định t = (4,8 − 4,3)/√0,1285 ≈ 1,3948 (bậc tự do Welch ν ≈ 10,12, p hai phía ≈ 0,1929 > 0,01 nên chưa bác bỏ H₀ ở mức 1%).');
  add(11, '3 · chọn kiểm định', 'Xét ba bài toán đều có dữ liệu phân phối chuẩn và chưa biết σ: (1) kiểm định thời gian thoát hiểm trung bình của 26 công nhân độc lập có vượt 6 phút không; (2) so sánh độ hút nước của 25 sợi bông và 25 sợi acetate độc lập giả định σ₁ = σ₂; (3) so sánh tải trọng gây đứt của cùng 8 loại vải độc lập trước và sau mài mòn. Bộ ba kiểm định và bậc tự do đúng là gì?',
    ['t một mẫu (df = 25); t hai mẫu gộp (df = 48); t ghép cặp (df = 7)', 'Z một mẫu; t hai mẫu gộp (df = 50); t hai mẫu độc lập (df = 14)', 't một mẫu (df = 26); t hai mẫu gộp (df = 48); t ghép cặp (df = 8)', 't một mẫu (df = 25); t ghép cặp (df = 24); t hai mẫu độc lập (df = 14)'],
    'Chọn kiểm định theo quy trình năm câu hỏi: phân biệt một mẫu hay hai mẫu, độc lập hay ghép cặp, đã biết σ hay chưa, từ đó xác định đúng thống kê t và bậc tự do.',
    ['1. Năm câu hỏi chọn kiểm định', 'Tuần 11 · 1. Năm câu hỏi chọn kiểm định & Bốn sai số chuẩn'],
    'Bài toán (1) là 1 mẫu chuẩn chưa biết σ: dùng t một mẫu với df = n − 1 = 26 − 1 = 25.',
    'Bài toán (2) là 2 mẫu độc lập chuẩn giả định σ₁ = σ₂: dùng t hai mẫu gộp (sₚ²) với df = n₁ + n₂ − 2 = 25 + 25 − 2 = 48.',
    'Bài toán (3) đo trước và sau mài mòn trên cùng 8 loại vải nên là thiết kế ghép cặp (tuyệt đối không coi thành 16 quan sát độc lập): dùng t ghép cặp trên 8 hiệu với df = 8 − 1 = 7.');
  add(11, 10, 'Trong 200 người chuyển sang mua do ưu đãi có 30 người tiếp tục mua (p̂₁ = 0,15); trong nhóm độc lập 600 người không ưu đãi có 180 người tiếp tục mua (p̂₂ = 0,30). Kiểm định H₀: p₁ − p₂ = 0 so với H₁: p₁ − p₂ < 0. Tính thống kê Z có dấu (dùng ước lượng gộp p̂_pool, không hiệu chỉnh liên tục).', (30 / 200 - 180 / 600) / Math.sqrt(0.2625 * 0.7375 * (1 / 200 + 1 / 600)),
    'Khi kiểm định H₀: p₁ = p₂ trên hai mẫu độc lập đủ lớn, ta ước lượng tỉ lệ chung bằng p̂_pool = (x₁ + x₂)/(n₁ + n₂) để tính sai số chuẩn dưới H₀.',
    ['Hai tỷ lệ (Z-test)', 'Tuần 11 · 2. Kiểm định hai tỷ lệ (p̂_pool) & Hai phương sai (F)'],
    'Cả bốn số đếm thành công – thất bại (30, 170, 180, 420) đều ≥ 10 nên dùng kiểm định Z hai tỉ lệ. Ước lượng gộp p̂_pool = (30 + 180)/(200 + 600) = 210/800 = 0,2625.',
    'Sai số chuẩn dưới H₀ là SE₀ = √(0,2625 × 0,7375 × (1/200 + 1/600)) = √(0,2625 × 0,7375 / 150) ≈ 0,0359.',
    'Thống kê Z = (0,15 − 0,30)/SE₀ ≈ −4,1753 (p một phía ≈ 1,49 × 10⁻⁵ < 0,01, bác bỏ H₀: tỉ lệ tiếp tục mua ở nhóm ưu đãi thấp hơn rõ rệt).');
  add(11, 14, 'Khi thực hiện kiểm định χ² tính độc lập trên bảng liên hợp 3 hàng × 4 cột từ một mẫu ngẫu nhiên cỡ n, khẳng định nào sau đây đúng?',
    ['df = 6, xét đuôi phải và kiểm tra ngưỡng 5 trên tần số kỳ vọng', 'df = 11, xét đuôi phải và kiểm tra ngưỡng 5 trên tần số quan sát', 'df = 6, chia đều α cho hai đuôi và kiểm tra tần số kỳ vọng', 'df = 12, xét đuôi phải và lấy tần số kỳ vọng mỗi ô bằng n/12'],
    'Kiểm định χ² tính độc lập trên bảng r × c có df = (r − 1)(c − 1), kiểm tra điều kiện Eᵢⱼ ≥ 5 trên tần số kỳ vọng và luôn bác bỏ ở đuôi phải.',
    ['So sánh hai kiểm định', 'Tuần 11 · 3. So sánh hai kiểm định χ² & Điều kiện E ≥ 5'],
    'Với bảng r = 3 hàng và c = 4 cột, bậc tự do là df = (r − 1)(c − 1) = 2 × 3 = 6 (không phải rc − 1 = 11 hay rc = 12).',
    'Tần số kỳ vọng Eᵢⱼ = (tổng hàng i × tổng cột j)/n (không tự động bằng n/12), và điều kiện xấp xỉ là mọi Eᵢⱼ ≥ 5, không kiểm tra trên Oᵢⱼ.',
    'Vì mỗi hạng tử (Oᵢⱼ − Eᵢⱼ)²/Eᵢⱼ ≥ 0 nên độ lệch càng lớn thì χ² càng lớn; do đó mọi kiểm định χ² chỉ bác bỏ ở đuôi phải.');
  add(11, '6 · kiểm định F', 'Để so sánh độ ổn định của hai máy đóng gói độc lập có phân phối chuẩn, lấy mẫu từ máy 1 gồm n₁ = 16 sản phẩm có độ lệch chuẩn mẫu s₁ = 1,7 g và từ máy 2 gồm n₂ = 14 sản phẩm có s₂ = 1,2 g. Tính thống kê kiểm định F = s₁²/s₂² cho H₀: σ₁² = σ₂².', (1.7 ** 2) / (1.2 ** 2),
    'Kiểm định F so sánh hai phương sai tổng thể chuẩn độc lập bằng tỉ số F = s₁²/s₂², tuân theo phân phối F(n₁ − 1, n₂ − 1) dưới H₀: σ₁² = σ₂².',
    ['Hai phương sai (F-test)', 'Tuần 11 · 2. Kiểm định hai tỷ lệ (p̂_pool) & Hai phương sai (F)'],
    'Tính hai phương sai mẫu: s₁² = 1,7² = 2,89 và s₂² = 1,2² = 1,44.',
    'Thống kê kiểm định F = s₁²/s₂² = 2,89/1,44 = 289/144 ≈ 2,0069 với cặp bậc tự do df = (15; 13).',
    'Giá trị p hai phía ≈ 0,2144 > 0,05 nên chưa bác bỏ H₀. Lưu ý kiểm định F rất nhạy với phi chuẩn nên không dùng làm bước lọc bắt buộc trước khi chọn t gộp hay t Welch.');
  add(11, 15, 'Một nhà máy điện thải nước làm mát ra sông với quy định nhiệt độ trung bình không vượt quá 150°F, xét kiểm định H₀: μ = 150°F so với H₁: μ > 150°F. Sai lầm loại I và sai lầm loại II trong bối cảnh này lần lượt là gì?',
    ['Loại I là báo nhầm vi phạm, loại II là bỏ sót trường hợp vượt chuẩn', 'Loại I là bỏ sót vi phạm, loại II là báo nhầm trường hợp đạt chuẩn', 'Loại I là thu được p lớn hơn α, loại II là lấy mẫu nhỏ hơn 30', 'Loại I là giữ H₀ khi H₀ đúng, loại II là bác bỏ H₀ khi H₁ đúng'],
    'Sai lầm loại I (xác suất α) là bác bỏ H₀ khi H₀ đúng ("báo động giả"); sai lầm loại II (xác suất β) là không bác bỏ H₀ khi H₁ đúng ("bỏ sót").',
    ['4. Sai lầm loại I', 'Tuần 11 · 4. Sai lầm loại I–II, Lực kiểm định & So sánh bội'],
    'H₀ khẳng định nước thải đạt chuẩn (μ = 150°F); H₁ khẳng định nước thải quá nóng vi phạm quy định (μ > 150°F).',
    'Sai lầm loại I là bác bỏ H₀ khi H₀ đúng: phạt nhầm hoặc buộc nhà máy dừng vận hành dù nhiệt độ nước thải thực tế đạt chuẩn.',
    'Sai lầm loại II là không bác bỏ H₀ khi H₁ đúng: bỏ sót vi phạm dù nước thải thực tế vượt 150°F, gây nguy hại kéo dài cho hệ sinh thái sông.');
  add(11, 13, 'Chọn ngẫu nhiên 100 phạm nhân và phân loại theo loại tội phạm và nhóm tuổi: nhóm Hình sự có 15 người dưới 25 tuổi, 30 người từ 25–50 tuổi và 10 người trên 50 tuổi; nhóm Không hình sự lần lượt có 5, 30 và 10 người. Tính thống kê χ² kiểm định tính độc lập giữa hai biến.', 400 / 99,
    'Kiểm định χ² tính độc lập so sánh từng ô quan sát Oᵢⱼ với kỳ vọng Eᵢⱼ = (tổng hàng i × tổng cột j)/n qua thống kê Q = Σ(Oᵢⱼ − Eᵢⱼ)²/Eᵢⱼ.',
    ['So sánh hai kiểm định', 'Tuần 11 · 3. So sánh hai kiểm định χ² & Điều kiện E ≥ 5'],
    'Tổng hai hàng là 55 (Hình sự) và 45 (Không hình sự); tổng ba cột là 20, 60, 20. Suy ra bảng kỳ vọng Eᵢⱼ = (tổng hàng × tổng cột)/100: hàng 1 là (11; 33; 11), hàng 2 là (9; 27; 9) — mọi Eᵢⱼ ≥ 5.',
    'Tính Q = (15 − 11)²/11 + (30 − 33)²/33 + (10 − 11)²/11 + (5 − 9)²/9 + (30 − 27)²/27 + (10 − 9)²/9.',
    'Rút gọn: Q = 16/11 + 3/11 + 1/11 + 16/9 + 3/9 + 1/9 = 20/11 + 20/9 = 400/99 ≈ 4,0404 (với df = (2 − 1)(3 − 1) = 2, ngưỡng 5% là 5,9915 nên chưa bác bỏ H₀ độc lập).');
  add(11, '15 · lực & bội', 'Giữ nguyên σ, cỡ mẫu n và hiệu ứng thật Δ ≠ 0, khi giảm mức ý nghĩa α từ 0,05 xuống 0,01 thì lực kiểm định 1 − β thay đổi ra sao; và nếu chạy 20 kiểm định độc lập muốn giữ mức sai lầm loại I toàn cục không quá 0,05 theo hiệu chỉnh Bonferroni thì ngưỡng α′ cho từng kiểm định bằng bao nhiêu?',
    ['Lực kiểm định giảm; ngưỡng Bonferroni là α′ = 0,05/20 = 0,0025', 'Lực kiểm định tăng; ngưỡng Bonferroni là α′ = 0,05/20 = 0,0025', 'Lực kiểm định giảm; vẫn giữ nguyên α′ = 0,05 vì 20 kiểm định độc lập nhau', 'Lực kiểm định không đổi; ngưỡng Bonferroni là α′ = 1 − 0,95²⁰ ≈ 0,6415'],
    'Giữ nguyên n và Δ, giảm α làm tăng β nên giảm lực kiểm định 1 − β; với m kiểm định đồng thời, hiệu chỉnh Bonferroni dùng ngưỡng α′ = α/m để khống chế xác suất báo động giả toàn cục.',
    ['4. Sai lầm loại I', 'Tuần 11 · 4. Sai lầm loại I–II, Lực kiểm định & So sánh bội'],
    'Giảm α từ 0,05 xuống 0,01 làm miền bác bỏ thu hẹp (khắt khe hơn), nên khi H₁ đúng ta dễ bỏ sót hơn: β tăng và lực kiểm định 1 − β giảm (muốn vừa giảm α vừa giữ lực cao phải tăng cỡ mẫu n).',
    'Nếu chạy 20 kiểm định độc lập cùng ở mức 0,05 khi mọi H₀ đều đúng, xác suất có ít nhất một báo động giả tăng vọt lên 1 − 0,95²⁰ ≈ 64,15%.',
    'Để kiểm soát mức sai lầm loại I toàn cục không vượt quá 0,05, hiệu chỉnh Bonferroni đặt ngưỡng cho từng kiểm định là α′ = 0,05/20 = 0,0025.');

// ==================== TUẦN 12: QUAN HỆ NHÂN QUẢ ====================
  add(12, 16, 'Ba tầng A, B, C có tác động lần lượt +4, +1, −3 và tỉ trọng toàn bộ 0,50, 0,30, 0,20. Giả sử đủ điều kiện nhận diện. Tính ATE.', 1.7,
    'ATE là kỳ vọng tác động cá thể trên toàn bộ quần thể.',
    ['Chuẩn hóa theo tầng', 'Tuần 12 · 4. Chuẩn hóa theo tầng & Gán ngẫu nhiên'],
    'Chuẩn hóa tác động từng tầng theo P(X = x). Các trọng số cộng lại bằng 1.',
    'ATE = 4 × 0,50 + 1 × 0,30 − 3 × 0,20 = 2 + 0,3 − 0,6 = 1,7.');
  add(12, 16, 'Tác động theo ba tầng là +4, +1, −3. Trong nhóm điều trị, tỉ trọng các tầng là 0,70, 0,20, 0,10. Giả sử có thể dùng các tác động theo tầng này cho nhóm điều trị. Tính ATT.', 2.7,
    'ATT là tác động trung bình trên những người đã điều trị.',
    ['ATE, ATT, ATC', 'Tuần 12 · 2. ATE, ATT, ATC & Phân rã chệch chọn'],
    'Dùng trọng số P(X = x | Z = 1) tương ứng với từng tầng.',
    'ATT = 4 × 0,70 + 1 × 0,20 − 3 × 0,10 = 2,8 + 0,2 − 0,3 = 2,7.');
  add(12, 20, 'Bệnh nhân M dùng thuốc mới (Z = 1), sau ba tháng có huyết áp 128 mmHg. Nếu giả định nhất quán đúng, ta biết gì?',
    ['Yₘ(1) = 128 và chưa biết Yₘ(0)', 'Yₘ(0) = 128 và chưa biết Yₘ(1)', 'Yₘ(1) = 128 và Yₘ(0) = 0', 'Yₘ(1) = 128 và Yₘ(0) = 128'],
    'Nhất quán liên hệ kết quả quan sát với kết quả tiềm năng dưới điều trị thực nhận.',
    ['Kết quả tiềm năng', 'Tuần 12 · 1. Kết quả tiềm năng & Bài toán phản thực'],
    'Với Z = 1, Y quan sát = Yₘ(1) = 128 mmHg.',
    'Yₘ(0) là phản thực. Chỉ từ phép đo này chưa xác định được Yₘ(1) − Yₘ(0).');
  add(12, '23 · bệnh nhân', 'Trong tầng trên 80 tuổi có 25 bệnh nhân, tất cả dùng thuốc cũ. Trở ngại trực tiếp khi so sánh hai thuốc trong tầng này là gì?',
    ['Thiếu độ chồng lấp trong mẫu', 'Chắc chắn có tác động bằng 0', 'Chắc chắn có nhiễu chưa đo', 'Cỡ mẫu hai nhóm bằng nhau'],
    'So sánh trực tiếp trong tầng đòi hỏi có quan sát ở cả hai mức điều trị.',
    ['SUTVA, Ignorability', 'Tuần 12 · 3. SUTVA, Ignorability & Positivity'],
    'Tỉ lệ dùng thuốc mới quan sát được là 0/25 = 0. Không thể tính trung bình nhóm thuốc mới.',
    'Thiếu chồng lấp trong mẫu. Dữ liệu này chưa chứng minh xác suất điều trị trong tổng thể bằng 0.');
  add(12, 5, 'Năm bệnh nhân có bộ (Z, Y(1), Y(0)) lần lượt là (1; 130; 140), (0; 125; 138), (1; 150; 150), (0; 118; 130) và (1; 135; 142) tính theo mmHg. Tính chệch chọn E[Y(0) | Z = 1] − E[Y(0) | Z = 0] theo mmHg.', 10,
    'Phân rã chệch chọn: Hiệu thô = ATT + Chệch chọn, trong đó chệch chọn đo khác biệt sẵn có về Y(0) giữa hai nhóm trước can thiệp.',
    ['Công thức phân rã Chệch chọn', 'Tuần 12 · 2. ATE, ATT, ATC & Phân rã chệch chọn'],
    'Tác động cá thể τᵢ = Yᵢ(1) − Yᵢ(0) lần lượt là −10, −13, 0, −12, −7 mmHg; trên nhóm Z = 1 có ATT = (−10 + 0 − 7)/3 = −17/3 ≈ −5,6667 mmHg.',
    'Trung bình Y(0) ở nhóm Z = 1 là (140 + 150 + 142)/3 = 432/3 = 144 mmHg; ở nhóm Z = 0 là (138 + 130)/2 = 134 mmHg.',
    'Chệch chọn = E[Y(0) | Z = 1] − E[Y(0) | Z = 0] = 144 − 134 = 10 mmHg.',
    'Kiểm tra phân rã: Hiệu thô = (130 + 150 + 135)/3 − 134 = 13/3 ≈ +4,3333 mmHg = −17/3 + 10 (chệch chọn dương làm đảo dấu hiệu thô).');
  add(12, 21, 'Một chương trình học bổng hiện chỉ cấp cho nhóm đã nộp đơn (Z = 1). Ban quản lý muốn biết nếu mở rộng chương trình cho nhóm hiện chưa nhận (Z = 0) thì tác động trung bình kỳ vọng lên nhóm mới này là bao nhiêu. Đại lượng nào trả lời sát nhất?',
    ['ATC — tác động trung bình trên nhóm chưa nhận can thiệp', 'ATT — tác động trung bình trên nhóm đã nhận can thiệp', 'ATE — tác động trung bình trên toàn bộ tổng thể', 'Chênh lệch trung bình thô giữa hai nhóm ở thời điểm hiện tại'],
    'Mỗi đại lượng ATE, ATT, ATC trả lời một câu hỏi chính sách ứng với quần thể mục tiêu khác nhau.',
    ['ATE, ATT, ATC', 'Tuần 12 · 2. ATE, ATT, ATC & Phân rã chệch chọn'],
    'Nhóm mục tiêu cần đánh giá là những người hiện chưa nhận học bổng (Z = 0).',
    'ATC = E[Y(1) − Y(0) | Z = 0] đo tác động trung bình nếu mở rộng can thiệp sang nhóm đối chứng.',
    'ATT chỉ nói về nhóm đã nhận (Z = 1), ATE lấy bình quân trên cả tổng thể, còn hiệu thô lẫn cả chệch chọn.');
  add(12, 10, 'Một nghiên cứu quan sát gồm 120 học viên chia ba trình độ Cao, Trung bình, Thấp. Nhóm phương pháp mới có (n₁, ȳ₁) lần lượt là (30; 85), (20; 70), (10; 55); nhóm phương pháp cũ có (n₀, ȳ₀) là (10; 80), (20; 68), (30; 65). Tính sai lệch B̂ = (hiệu trung bình thô mới − cũ) − (hiệu chuẩn hóa mới − cũ theo cơ cấu chung 120 học viên).', 7.5,
    'Hiệu thô bị méo khi cơ cấu biến nền khác nhau giữa hai nhóm; chuẩn hóa theo tầng quy về cùng cơ cấu tổng thể mục tiêu P(X = x).',
    ['Chuẩn hóa theo tầng', 'Tuần 12 · 4. Chuẩn hóa theo tầng & Gán ngẫu nhiên'],
    'Trung bình thô nhóm mới ȳ₁ = (30 × 85 + 20 × 70 + 10 × 55)/60 = 4500/60 = 75; nhóm cũ ȳ₀ = (10 × 80 + 20 × 68 + 30 × 65)/60 = 4110/60 = 68,5. Hiệu thô = 75 − 68,5 = 6,5.',
    'Hiệu trong từng tầng (mới − cũ) lần lượt là Cao: 85 − 80 = +5, Trung bình: 70 − 68 = +2, Thấp: 55 − 65 = −10; mỗi tầng đều có 40/120 = 1/3 học viên.',
    'Hiệu chuẩn hóa = (5 + 2 − 10)/3 = −1 điểm (đảo dấu so với hiệu thô dương).',
    'Sai lệch B̂ = 6,5 − (−1) = 7,5 điểm.');
  add(12, 22, 'Trong thử nghiệm một ứng dụng học theo nhóm, các sinh viên học chung nên điểm của một người tăng lên khi bạn cùng nhóm dùng ứng dụng. Giả định nhân quả nào bị đe dọa trực tiếp?',
    ['SUTVA — kết quả của một cá thể phụ thuộc vào can thiệp của cá thể khác', 'Ignorability — còn biến nền chưa đo liên quan đến kết quả', 'Positivity — tồn tại tầng không có người nào dùng ứng dụng', 'Tính nhất quán — có nhiều liều lượng ẩn khác nhau của ứng dụng'],
    'SUTVA đòi hỏi không có can thiệp chéo (giao thoa) giữa các cá thể và không có nhiều phiên bản ngầm của cùng một can thiệp.',
    ['SUTVA, Ignorability', 'Tuần 12 · 3. SUTVA, Ignorability & Positivity'],
    'Khi bạn cùng nhóm dùng ứng dụng làm thay đổi điểm của sinh viên khác, kết quả tiềm năng của cá thể i không chỉ phụ thuộc vào Zᵢ mà còn phụ thuộc vào véc-tơ can thiệp của người khác.',
    'Điều này vi phạm trực tiếp phần không giao thoa của giả định SUTVA (tương tự hiệu ứng miễn dịch cộng đồng ở vắc-xin).');
  add(12, 9, 'Trong một tầng X = x, mỗi cá nhân nhận can thiệp độc lập với xác suất e(x) = 0,10. Với mẫu ngẫu nhiên n = 5 người thuộc tầng này, tính xác suất không quan sát được người nào nhận can thiệp.', 0.9**5,
    'Cỡ mẫu nhỏ có thể tạo ra tầng trống ngẫu nhiên trong mẫu dù giả định Positivity 0 < e(x) < 1 vẫn đúng ở tổng thể.',
    ['SUTVA, Ignorability', 'Tuần 12 · 3. SUTVA, Ignorability & Positivity'],
    'Mỗi người không nhận can thiệp với xác suất 1 − e(x) = 1 − 0,10 = 0,90.',
    'Do 5 cá nhân độc lập, xác suất không có ai nhận can thiệp là 0,90⁵ = 0,59049 ≈ 0,5905.',
    'Xác suất trống mẫu lên tới 59% chỉ do cỡ mẫu nhỏ (n = 5); khi tăng cỡ mẫu lên n = 20 xác suất này giảm còn 0,90²⁰ ≈ 0,1216.');
  add(12, 8, 'Trong nghiên cứu quan sát về thuốc hạ huyết áp, bác sĩ chọn thuốc dựa trên đánh giá trực quan mức độ nặng không ghi vào hồ sơ, và đánh giá này cũng liên quan đến huyết áp sau điều trị. Dù tuổi và giới đã cân bằng giữa hai nhóm, giả định nào vẫn có nguy cơ bị vi phạm?',
    ['Ignorability có điều kiện vì còn biến gây nhiễu chưa đo', 'Positivity vì không có tầng nào đủ cả hai loại thuốc', 'SUTVA vì các bệnh nhân dùng chung một đơn vị y tế', 'Không vi phạm giả định nào vì các biến đã đo đã cân bằng'],
    'Ignorability có điều kiện (Y(1), Y(0)) ⊥ Z | X đòi hỏi không còn biến gây nhiễu ẩn chưa đo sau khi đã điều kiện hóa theo X.',
    ['SUTVA, Ignorability', 'Tuần 12 · 3. SUTVA, Ignorability & Positivity'],
    'Mức độ nặng theo đánh giá trực quan vừa ảnh hưởng việc chọn thuốc Z vừa ảnh hưởng huyết áp Y nhưng vắng mặt trong tập biến X đã đo.',
    'Do đó (Y(1), Y(0)) vẫn phụ thuộc Z ngay cả trong cùng tầng tuổi và giới, vi phạm Ignorability.',
    'Cân bằng tốt các biến đã đo không bao giờ kiểm chứng được đã hết nhiễu ẩn hay chưa.');
  add(12, 16, 'Trong một quần thể có tỉ lệ nhận can thiệp P(Z = 1) = 0,40, biết tác động trung bình toàn tổng thể ATE = 1,7 và tác động trung bình trên nhóm điều trị ATT = 2,7. Tính tác động trung bình trên nhóm đối chứng ATC.', 31/30,
    'ATE là trung bình có trọng số của ATT và ATC theo tỉ lệ hai nhóm điều trị và đối chứng.',
    ['ATE, ATT, ATC', 'Tuần 12 · 2. ATE, ATT, ATC & Phân rã chệch chọn'],
    'Áp dụng đẳng thức ATE = P(Z = 1) × ATT + P(Z = 0) × ATC với P(Z = 0) = 1 − 0,40 = 0,60.',
    'Thay số: 1,7 = 0,40 × 2,7 + 0,60 × ATC = 1,08 + 0,60 × ATC.',
    'Suy ra 0,60 × ATC = 1,7 − 1,08 = 0,62 nên ATC = 0,62/0,60 = 31/30 ≈ 1,0333.');
  add(12, 24, 'Vì sao gán ngẫu nhiên độc lập can thiệp Z vào hai nhóm giúp loại bỏ chệch chọn trong suy luận nhân quả?',
    ['Làm cho kết quả tiềm năng (Y(1), Y(0)) độc lập với biến phân nhóm Z', 'Bảo đảm mọi biến nền có trung bình bằng nhau ở hai nhóm sau mỗi lần gán', 'Giúp quan sát đồng thời cả Yᵢ(1) và Yᵢ(0) của cùng một cá thể trong mẫu', 'Tự động xóa bỏ hoàn toàn dao động ngẫu nhiên dù cỡ mẫu rất nhỏ'],
    'Cơ chế gán ngẫu nhiên làm kết quả tiềm năng độc lập với Z cho cả biến đã đo lẫn chưa đo, khiến chệch chọn bằng 0 ở mức kỳ vọng.',
    ['gán ngẫu nhiên loại bỏ chệch chọn', 'Tuần 12 · 4. Chuẩn hóa theo tầng & Gán ngẫu nhiên'],
    'Khi Z được gán ngẫu nhiên độc lập với cá thể, (Y(1), Y(0)) ⊥ Z nên E[Y(0) | Z = 1] = E[Y(0) | Z = 0].',
    'Vì chệch chọn bằng 0 ở mức kỳ vọng, hiệu trung bình quan sát ước lượng không chệch cho ATE (và ATT = ATC = ATE).',
    'Một lần gán riêng lẻ vẫn có dao động lấy mẫu nên hai nhóm không nhất thiết giống hệt nhau ở mọi biến.');

  // ==================== TUẦN 13: THIẾT KẾ THÍ NGHIỆM ====================
  add(13, 10, 'Ba khối có 30, 50, 20 sinh viên. Điểm trung bình mới/cũ tương ứng là 78/72, 72/68, 60/62. Tính tác động mới trừ cũ theo trọng số quy mô khối.', 3.4,
    'Trong thiết kế phân khối, ước lượng tác động riêng rồi chuẩn hóa theo quy mô từng khối.',
    ['Phân biệt 3 kiểu gán ngẫu nhiên', 'Tuần 13 · 2. Gán hoàn toàn / Khối / Cụm & Thử nghiệm A/B'],
    'Các hiệu là 78 − 72 = 6, 72 − 68 = 4 và 60 − 62 = −2.',
    'Có 100 sinh viên. Hiệu chung = (30 × 6 + 50 × 4 − 20 × 2)/100 = 3,4 điểm.');
  add(13, 14, 'Thí nghiệm A/B có 90/1200 chuyển đổi ở A và 126/1200 ở B. Tính chênh lệch B trừ A theo điểm phần trăm (nhập số, không kèm ký hiệu %).', 3,
    'Điểm phần trăm đo hiệu trực tiếp giữa hai tỉ lệ đã biểu diễn theo phần trăm.',
    ['Phân biệt 3 kiểu gán ngẫu nhiên', 'Tuần 13 · 2. Gán hoàn toàn / Khối / Cụm & Thử nghiệm A/B'],
    'p̂A = 90/1200 = 7,5% và p̂B = 126/1200 = 10,5%.',
    'Hiệu bằng 10,5 − 7,5 = 3 điểm phần trăm. Mức tăng tương đối là 3/7,5 = 40%.');
  add(13, 11, 'Sáu lớp, mỗi lớp 25 sinh viên. Chọn ngẫu nhiên ba lớp dùng phương pháp mới, còn lại dùng phương pháp cũ. Có bao nhiêu đơn vị được phân nhóm ngẫu nhiên?',
    ['6', '150', '3', '25'],
    'Đơn vị thí nghiệm là đơn vị được gán phương pháp.',
    ['Hai cấp đơn vị', 'Tuần 13 · 1. Hai trục hiệu lực & Hai cấp đơn vị'],
    'Mỗi lớp nhận chung một phương pháp. Có 3 lớp mới và 3 lớp cũ.',
    'Có 6 đơn vị phân nhóm. 150 sinh viên là các đơn vị quan sát nằm trong 6 cụm.');
  add(13, 2, 'Thử nghiệm trên tình nguyện viên, gán phương pháp hoàn toàn ngẫu nhiên, tuân thủ đầy đủ và không có can thiệp chéo. Điều gì được hỗ trợ trực tiếp?',
    ['So sánh nhân quả trong mẫu', 'Mẫu đại diện cho mọi sinh viên', 'Hai nhóm chắc chắn giống hệt nhau', 'Không còn sai số ngẫu nhiên'],
    'Gán ngẫu nhiên hỗ trợ hiệu lực nội tại.',
    ['Hai trục hiệu lực', 'Tuần 13 · 1. Hai trục hiệu lực & Hai cấp đơn vị'],
    'Trong mẫu, cơ chế gán độc lập với kết quả tiềm năng nên chênh lệch trung bình ước lượng không chệch tác động trung bình mẫu.',
    'Người tham gia tự nguyện nên muốn suy rộng ra mọi sinh viên cần thêm giả định về tính đại diện.');
  add(13, 9, 'Một RCT chia 24 người thành ba khối gồm 8, 10 và 6 người. Trong mỗi khối, chọn ngẫu nhiên đúng một nửa vào nhóm can thiệp. Tính số cách gán hợp lệ theo thiết kế phân khối này.', 352800,
    'Thiết kế phân khối nhân số cách gán hợp lệ trong từng khối để loại bỏ các phép gán mất cân bằng giữa các tầng.',
    ['Phân biệt 3 kiểu gán ngẫu nhiên', 'Tuần 13 · 2. Gán hoàn toàn / Khối / Cụm & Thử nghiệm A/B'],
    'Số cách chọn trong từng khối lần lượt là C(8, 4) = 70, C(10, 5) = 252 và C(6, 3) = 20.',
    'Theo quy tắc nhân, tổng số cách gán hợp lệ = 70 × 252 × 20 = 352.800 cách.',
    'Con số này nhỏ hơn nhiều so với C(24, 12) = 2.704.156 của gán hoàn toàn vì đã loại mọi cấu hình lệch tầng.');
  add(13, 6, 'Trong thí nghiệm đánh giá máy hàn mới, nhóm A dùng máy hàn mới cùng thợ 10 năm kinh nghiệm, còn nhóm B dùng máy hàn cũ cùng thợ 1 năm kinh nghiệm. Lỗi thiết kế cốt lõi là gì?',
    ['Kinh nghiệm của thợ thay đổi cùng lúc với loại máy hàn', 'Thiếu nhóm đối chứng vì cả hai nhóm đều thực hiện hàn kim loại', 'Đơn vị quan sát lớn hơn đơn vị thí nghiệm nên sai số chuẩn bị thổi phồng', 'Không chọn mẫu ngẫu nhiên toàn quốc nên mất hoàn toàn hiệu lực nội tại'],
    'Một RCT chuẩn gồm 4 thành phần (định trước biến kết quả, nhóm nghiệm thức & đối chứng, gán ngẫu nhiên đúng cấp, đo cùng quy trình) và phải giữ nguyên tắc sai khác duy nhất.',
    ['Bốn thành phần RCT', 'Tuần 13 · 2. Bốn thành phần RCT & Sai khác duy nhất'],
    'Tay nghề thợ hàn thay đổi song song với loại máy hàn, làm yếu tố kinh nghiệm gây nhiễu trực tiếp cho tác động của máy mới.',
    'Nếu chất lượng mối hàn ở nhóm A cao hơn, không thể quy kết do máy hàn mới hay do thợ lành nghề hơn.',
    'Ngoài ra, chọn mẫu toàn quốc phục vụ hiệu lực ngoại tại (khái quát), không phải nguyên nhân lỗi gây nhiễu nội tại ở đây.');
  add(13, 13, 'Trong thí nghiệm A/B, giao diện A có 140/2.000 người hoàn tất đơn hàng và giao diện B có 178/2.000 người hoàn tất đơn hàng. Tính mức tăng tương đối (relative lift) (p̂B − p̂A)/p̂A của B so với A.', 19/70,
    'Mức tăng tương đối so sánh chênh lệch tỉ lệ với mức nền của nhóm đối chứng A, khác với chênh lệch điểm phần trăm.',
    ['Phân biệt 3 kiểu gán ngẫu nhiên', 'Tuần 13 · 2. Gán hoàn toàn / Khối / Cụm & Thử nghiệm A/B'],
    'Tỉ lệ hoàn tất ở A là p̂A = 140/2000 = 0,07 (7,0%) và ở B là p̂B = 178/2000 = 0,089 (8,9%).',
    'Chênh lệch tuyệt đối là 0,089 − 0,07 = 0,019 (tức 1,9 điểm phần trăm).',
    'Mức tăng tương đối = (0,089 − 0,07)/0,07 = 38/140 = 19/70 ≈ 0,2714 (tức tăng khoảng 27,14% so với A).');
  add(13, 15, 'Để nghiên cứu mối liên hệ giữa tiếp xúc bụi mịn nghề nghiệp và một bệnh phổi hiếm gặp, nhà nghiên cứu chọn sẵn 50 công nhân mắc bệnh và 50 công nhân không mắc bệnh từ cùng quần thể rồi truy ngược tiền sử phơi nhiễm. Đây là thiết kế nào và có ưu điểm nổi bật gì?',
    ['Nghiên cứu bệnh–chứng, giúp nghiên cứu bệnh hiếm với cỡ mẫu nhỏ hơn', 'Nghiên cứu đoàn hệ (cohort); đo trực tiếp nguy cơ mắc mới và nguy cơ tương đối RR', 'Thử nghiệm đối chứng ngẫu nhiên (RCT); loại bỏ hoàn toàn biến gây nhiễu chưa đo', 'Thí nghiệm phân cụm ngẫu nhiên; tự động loại bỏ sai số hồi tưởng'],
    'Đoàn hệ chọn theo phơi nhiễm rồi theo dõi xuôi tới kết cục; bệnh–chứng chọn theo kết cục (bệnh/chứng) rồi truy ngược phơi nhiễm, đặc biệt tiết kiệm cho bệnh hiếm.',
    ['Đoàn hệ vs. Bệnh chứng', 'Tuần 13 · 3. Đoàn hệ, Bệnh chứng, Ghép cặp, DiD & ITS'],
    'Thiết kế chọn trước 50 ca bệnh và 50 người chứng rồi nhìn ngược tiền sử tiếp xúc bụi mịn là nghiên cứu bệnh–chứng (case-control).',
    'Với bệnh hiếm, nghiên cứu đoàn hệ cần theo dõi hàng nghìn người mới gặp đủ ca mắc, còn bệnh–chứng lấy thẳng ca bệnh hiện có và dùng tỉ số chênh OR để đánh giá liên hệ.');
  add(13, '3 · DiD', 'Đánh giá chính sách giảm phí giao hàng bằng phương pháp khác biệt trong khác biệt (DiD). Thành phố áp dụng chính sách có doanh số trung bình tăng từ 120 lên 142 đơn/ngày; thành phố đối chứng tăng từ 110 lên 124 đơn/ngày trong cùng giai đoạn. Tính ước lượng tác động DiD theo đơn/ngày.', 8,
    'DiD lấy hiệu trước–sau của nhóm can thiệp trừ đi hiệu trước–sau của nhóm đối chứng để loại bỏ xu hướng thời gian chung.',
    ['Đoàn hệ vs. Bệnh chứng', 'Tuần 13 · 3. Đoàn hệ, Bệnh chứng, Ghép cặp, DiD & ITS'],
    'Thay đổi trước–sau ở thành phố can thiệp: Δ_can thiệp = 142 − 120 = +22 đơn/ngày.',
    'Thay đổi trước–sau ở thành phố đối chứng (xu hướng nền chung): Δ_đối chứng = 124 − 110 = +14 đơn/ngày.',
    'Ước lượng DiD = 22 − 14 = 8 đơn/ngày (hợp lệ dưới giả định xu hướng phản thực song song và không có cú sốc riêng ở một nhóm).');
  add(13, '16 · quan sát', 'So sánh thí nghiệm tự nhiên và ghép cặp (matching) trong nghiên cứu quan sát. Phát biểu nào đúng?',
    ['Ghép cặp dựa vào biến đã đo, thí nghiệm tự nhiên dựa vào phân nhóm gần ngẫu nhiên', 'Ghép cặp loại bỏ hoàn toàn cả biến gây nhiễu chưa đo nên tương đương một RCT chuẩn', 'Thí nghiệm tự nhiên do nhà nghiên cứu tự bốc thăm phân nhóm nên không cần lập luận về nhiễu', 'Cả ghép cặp và thí nghiệm tự nhiên đều không cần nhóm đối chứng để ước lượng tác động'],
    'Ghép cặp dựa trên Ignorability theo biến đã đo; thí nghiệm tự nhiên dựa vào cơ chế ngoại sinh gần như ngẫu nhiên và vẫn cần lập luận thuyết phục về tính không nhiễu.',
    ['Thiết kế quan sát', 'Tuần 13 · 3. Thiết kế quan sát: Tự nhiên, Đoàn hệ, Bệnh chứng, Ghép cặp & DiD / ITS'],
    'Ghép cặp tìm đối chứng giống nhóm can thiệp trên các biến nền quan sát được (thường ước lượng gần ATT), nhưng không thể xóa bỏ nhiễu ẩn chưa đo.',
    'Thí nghiệm tự nhiên khai thác quy định, ngưỡng hành chính hay biến cố bên ngoài phân chia nhóm gần như ngẫu nhiên, cho mức tin cậy cao hơn nếu cơ chế ngoại sinh hợp lý.');
  add(13, 18, 'Trong một nghiên cứu bệnh–chứng, nhóm 100 ca bệnh có 60 người đã phơi nhiễm và nhóm 150 người chứng có 45 người đã phơi nhiễm. Tính tỉ số chênh OR của phơi nhiễm giữa ca bệnh và người chứng.', 3.5,
    'Nghiên cứu bệnh–chứng không đo trực tiếp nguy cơ mắc mới nên dùng tỉ số chênh OR = (a × d)/(b × c).',
    ['Đoàn hệ vs. Bệnh chứng', 'Tuần 13 · 3. Đoàn hệ, Bệnh chứng, Ghép cặp, DiD & ITS'],
    'Ở nhóm ca bệnh: 60 phơi nhiễm và 100 − 60 = 40 không phơi nhiễm, nên odds phơi nhiễm = 60/40 = 1,5.',
    'Ở nhóm chứng: 45 phơi nhiễm và 150 − 45 = 105 không phơi nhiễm, nên odds phơi nhiễm = 45/105 = 3/7.',
    'Tỉ số chênh OR = (60 × 105)/(40 × 45) = 6300/1800 = 3,5.');
  add(13, '3 · ITS', 'Một thành phố không có thành phố đối chứng tương đương, nhưng có chuỗi số vụ tai nạn theo từng tháng suốt 3 năm trước và 3 năm sau khi áp dụng luật mới. Thiết kế quan sát nào tận dụng nhiều kỳ trước–sau để đo bước nhảy mức độ hoặc đổi độ dốc xu hướng?',
    ['Chuỗi thời gian ngắt quãng (ITS), với thời điểm đổi luật là điểm ngắt', 'Khác biệt trong khác biệt (DiD), vì chỉ cần một nhóm đo ở nhiều thời điểm liên tiếp', 'Nghiên cứu bệnh–chứng, vì số liệu được tra cứu ngược từ hồ sơ các năm trước', 'So sánh hai mốc trước–sau đơn lẻ, vì tự động loại bỏ toàn bộ xu hướng mùa vụ'],
    'Chuỗi thời gian ngắt quãng (ITS) mô hình hóa xu hướng nhiều kỳ trước can thiệp để phát hiện bước nhảy mức độ hoặc thay đổi độ dốc sau mốc can thiệp.',
    ['Đoàn hệ vs. Bệnh chứng', 'Tuần 13 · 3. Đoàn hệ, Bệnh chứng, Ghép cặp, DiD & ITS'],
    'ITS khắc phục một phần hạn chế của so sánh trước–sau hai mốc nhờ ước lượng xu hướng nền và mùa vụ từ nhiều kỳ trước khi đổi luật.',
    'Khác với DiD đòi hỏi có thêm nhóm đối chứng cùng thời kỳ, ITS chỉ dùng một chuỗi theo thời gian nên vẫn nhạy cảm nếu có cú sốc đồng thời tại mốc can thiệp.');

  // ==================== TUẦN 14: ĐÁNH GIÁ VÀ CẢI THIỆN DỰ ĐOÁN ====================
  add(14, 5, 'Hồi quy đơn có hệ số chặn, n = 32 và RSS = 60. Tính sai số chuẩn phần dư RSE.', Math.sqrt(2),
    'RSE ước lượng độ lệch chuẩn của sai số bằng căn của trung bình bình phương phần dư theo bậc tự do.',
    ['RSE trong mẫu', 'Tuần 14 · 2. R², RSE & Bốn điều kiện chẩn đoán'],
    'Ước lượng hệ số chặn và hệ số góc nên còn 32 − 2 = 30 bậc tự do.',
    'RSE = √(RSS/30) = √(60/30) = √2 ≈ 1,4142 theo đơn vị của biến đáp ứng.');
  add(14, 8, 'Hồi quy x₁ theo các biến giải thích còn lại cho R² = 0,84. Tính VIF của x₁.', 6.25,
    'VIF đo mức phóng đại phương sai ước lượng hệ số do quan hệ tuyến tính giữa các biến giải thích.',
    ['Đa cộng tuyến (VIF)', 'Tuần 14 · 3. Đa cộng tuyến (VIF)'],
    'Phần chưa giải thích của hồi quy phụ là 1 − 0,84 = 0,16.',
    'VIF₁ = 1/0,16 = 6,25. Giá trị vượt ngưỡng kinh nghiệm 5 nên cần xem xét đa cộng tuyến.');
  add(14, 14, 'Cho ŷ = 20 + 4x + 6D + 1,5xD. Với D = 1, đường dự đoán là gì?',
    ['26 + 5,5x', '26 + 4x', '20 + 5,5x', '27,5 + 4x'],
    'Tương tác giữa biến định lượng và biến chỉ báo cho phép hệ số góc thay đổi theo nhóm.',
    ['Chọn biến theo', 'Tuần 14 · 3. Chọn biến (R² hiệu chỉnh), Tương tác & Báo cáo 3 câu'],
    'Thế D = 1, được ŷ = 20 + 4x + 6 + 1,5x.',
    'Gom các hạng tử cho ŷ = 26 + 5,5x. So với D = 0, hệ số góc tăng 1,5.');
  add(14, 5, 'Hồi quy bình phương tối thiểu có hệ số chặn, RSS = 60, TSS = 300. Diễn giải nào đúng?',
    ['Mô hình giải thích 80% biến thiên của y', 'Mô hình dự đoán đúng 80% số quan sát', 'Mô hình giải thích 20% biến thiên của y', 'Mô hình có tỉ lệ sai ngoài mẫu là 20%'],
    'R² so sánh biến thiên còn dư với biến thiên ban đầu quanh trung bình.',
    ['RSE trong mẫu', 'Tuần 14 · 2. R², RSE & Bốn điều kiện chẩn đoán'],
    'Phần còn dư bằng 60/300 = 0,2. Vậy R² = 1 − 0,2 = 0,8.',
    'Mô hình giải thích 80% biến thiên trong mẫu. Đánh giá dự đoán ngoài mẫu cần dữ liệu kiểm tra.');
  add(14, 4, 'Một mẫu gồm n = 27 quan sát có hệ số tương quan mẫu r = 0,40. Tính thống kê kiểm định T cho giả thuyết H₀: ρ = 0 so với H₁: ρ ≠ 0.', 2 / Math.sqrt(0.84),
    'Trong hồi quy tuyến tính đơn, kiểm định H₀: ρ = 0 và H₀: β₁ = 0 dùng cùng một thống kê T phân phối t với df = n − 2.',
    ['Cho cùng một thống kê', 'Tuần 14 · 1. Kiểm định H₀: ρ = 0 & β₁ = 0'],
    'Bậc tự do df = n − 2 = 27 − 2 = 25, nên √(n − 2) = 5.',
    'Tính 1 − r² = 1 − 0,40² = 0,84.',
    'T = r√(n − 2)/√(1 − r²) = (0,40 × 5)/√0,84 = 2/√0,84 ≈ 2,1822.',
    'So với t*₂₅; 0,025 ≈ 2,060 ở mức 5%: vì |T| > 2,060 nên bác bỏ H₀, có bằng chứng liên hệ tuyến tính khác 0.');
  add(14, '1 · GD', 'So sánh nghiệm OLS công thức đóng và phương pháp Gradient Descent trong hồi quy tuyến tính. Phát biểu nào đúng?',
    ['Cả hai có thể tìm cùng nghiệm tối thiểu RSS nếu chọn tốc độ học phù hợp', 'Gradient Descent luôn tạo ra R² trong mẫu cao hơn nghiệm OLS công thức đóng', 'OLS tối thiểu hóa tổng trị tuyệt đối phần dư, Gradient Descent tối thiểu hóa RSS', 'Gradient Descent không phụ thuộc tốc độ học và không bao giờ phân kỳ'],
    'OLS cho nghiệm giải tích còn Gradient Descent lặp cập nhật b ← b − η∇MSE(b), chuẩn bị cho các mô hình không có công thức đóng như hồi quy logistic.',
    ['OLS, Gradient Descent', 'Tuần 14 · 1. OLS, Gradient Descent & Kiểm định tuyến tính'],
    'Với hồi quy tuyến tính, hàm mất mát MSE = RSS/n lồi nên khi chuẩn hóa x và chọn tốc độ học η phù hợp, Gradient Descent hội tụ về đúng nghiệm OLS.',
    'Nếu chưa kiểm tra đường mất mát đã hội tụ hoặc tốc độ học quá lớn, các hệ số thu từ Gradient Descent có thể sai lệch mạnh.');
  add(14, 2, 'Khớp mô hình hồi quy đơn trên n = 22 quan sát, thu được b₀ = 5,1, b₁ = 2,4 và SE(b₁) = 0,75. Tính thống kê kiểm định T cho giả thuyết H₀: β₁ = 0.', 3.2,
    'Kiểm định ý nghĩa hệ số góc hồi quy đơn dùng T = b₁/SE(b₁) theo phân phối t với n − 2 bậc tự do dưới H₀: β₁ = 0.',
    ['Cho cùng một thống kê', 'Tuần 14 · 1. Kiểm định H₀: ρ = 0 & β₁ = 0'],
    'Thay b₁ = 2,4 và SE(b₁) = 0,75 vào công thức: T = 2,4/0,75 = 3,2.',
    'Bậc tự do df = n − 2 = 22 − 2 = 20. Ở mức 5%, t*₂₀; 0,025 ≈ 2,086.',
    'Vì |3,2| > 2,086 nên bác bỏ H₀: β₁ = 0, có bằng chứng thống kê cho thấy hệ số góc khác 0.');
  add(14, '2 · chẩn đoán', 'Trên một mô hình hồi quy tuyến tính, biểu đồ phần dư theo ŷ phân bố đều quanh 0 không có dạng cong hay hình loa kèn, và biểu đồ Q-Q gần đường thẳng. Điều kiện chẩn đoán nào KHÔNG thể kiểm chứng chỉ từ các biểu đồ phần dư này?',
    ['Các quan sát độc lập với nhau', 'Quan hệ giữa x và y là tuyến tính', 'Phương sai phần dư đồng nhất', 'Phần dư có phân phối gần chuẩn'],
    'Đồ thị phần dư kiểm tra tuyến tính, phương sai đồng nhất và gần chuẩn, nhưng không bao giờ chứng minh được tính độc lập giữa các quan sát.',
    ['Bốn điều kiện chẩn đoán mô hình', 'Tuần 14 · 2. R², RSE & Bốn điều kiện chẩn đoán'],
    'Biểu đồ phần dư không cong hỗ trợ tính tuyến tính; dải phân tán đều hỗ trợ phương sai đồng nhất; Q-Q gần thẳng hỗ trợ phân phối gần chuẩn.',
    'Tính độc lập (ví dụ không có đo lặp theo người, theo cụm hay tự tương quan chuỗi thời gian) phải kiểm tra từ quá trình thu thập dữ liệu.');
  add(14, 10, 'Một mô hình hồi quy đa biến có RSS = 120, TSS = 600, cỡ mẫu n = 25 và p = 3 biến giải thích (có hệ số chặn). Tính R² hiệu chỉnh.', 27/35,
    'R² hiệu chỉnh phạt việc thêm biến bằng cách dùng trung bình bình phương theo bậc tự do n − p − 1 và n − 1.',
    ['Chọn biến theo', 'Tuần 14 · 3. Chọn biến (R² hiệu chỉnh), Tương tác & Báo cáo 3 câu'],
    'R² thông thường bằng 1 − RSS/TSS = 1 − 120/600 = 0,80.',
    'Với n = 25 và p = 3, ta có n − p − 1 = 21 và n − 1 = 24.',
    'R² hiệu chỉnh = 1 − [RSS/(n − p − 1)] / [TSS/(n − 1)] = 1 − (120/21)/(600/24) = 1 − (40/7)/25 = 1 − 8/35 = 27/35 ≈ 0,7714.');
  add(14, 11, 'Mô hình đầy đủ y ~ x₁ + x₂ + x₃ có R² hiệu chỉnh bằng 0,812. Khi loại riêng từng biến x₁, x₂, x₃ thì R² hiệu chỉnh lần lượt là 0,690, 0,818 và 0,805. Theo thủ tục loại trừ lùi dựa trên R² hiệu chỉnh, nên làm gì ở bước này?',
    ['Loại x₂ vì mô hình còn lại đạt R² hiệu chỉnh cao nhất (0,818)', 'Loại x₁ vì R² hiệu chỉnh giảm mạnh nhất xuống 0,690', 'Giữ cả ba biến vì thêm biến không bao giờ làm R² thường giảm', 'Loại cùng lúc cả x₂ và x₃ ngay trong bước này mà không khớp lại mô hình'],
    'Thủ tục loại trừ lùi chỉ bỏ lần lượt một biến làm tăng R² hiệu chỉnh nhiều nhất so với mô hình hiện tại rồi khớp lại trước khi xét bước tiếp theo.',
    ['Chọn biến theo', 'Tuần 14 · 3. Chọn biến (R² hiệu chỉnh), Tương tác & Báo cáo 3 câu'],
    'Loại x₁ hoặc x₃ đều làm R² hiệu chỉnh giảm dưới 0,812, cho thấy hai biến này đóng góp hữu ích.',
    'Chỉ khi loại x₂ thì R² hiệu chỉnh tăng từ 0,812 lên 0,818, nên bước này loại x₂ và giữ mô hình y ~ x₁ + x₃.',
    'Không dùng R² thường để so sánh mô hình khác số biến p vì thêm bất kỳ biến nào cũng không làm R² giảm.');
  add(14, 14, 'Xét mô hình có số hạng tương tác ŷ = 20 + 4x + 6D + 1,5xD với D ∈ {0, 1}. Tại x = 10, giá trị dự đoán của nhóm D = 1 cao hơn nhóm D = 0 bao nhiêu đơn vị?', 21,
    'Khi có số hạng tương tác b₃xD, chênh lệch dự đoán giữa D = 1 và D = 0 là b₂ + b₃x và phụ thuộc vào giá trị x.',
    ['Chọn biến theo', 'Tuần 14 · 3. Chọn biến (R² hiệu chỉnh), Tương tác & Báo cáo 3 câu'],
    'Với D = 0 tại x = 10: ŷ₀ = 20 + 4 × 10 = 60.',
    'Với D = 1 tại x = 10: ŷ₁ = 20 + 4 × 10 + 6 + 1,5 × 10 = 81.',
    'Chênh lệch ŷ₁ − ŷ₀ = 81 − 60 = 21 (tức 6 + 1,5 × 10 = 21, khác với hệ số 6 vốn chỉ là chênh lệch tại x = 0).');
  add(14, '3 · báo cáo', 'Một nghiên cứu quan sát dự đoán tỷ lệ lỗi (%) theo nhiệt độ xử lý trong dải 60–90 °C (giữ các biến điều khiển khác cố định), thu được b₁ = −0,42 (p < 0,01), R² hiệu chỉnh = 0,58 và RSE = 1,8 điểm phần trăm. Trong quy trình báo cáo 3 câu chuẩn mực, nội dung nào BẮT BUỘC phải có ở câu cảnh báo cuối cùng?',
    ['Không ngoại suy ra ngoài dải 60–90 °C và liên hệ quan sát chưa khẳng định quan hệ nhân quả', 'Khẳng định tăng nhiệt độ lên 120 °C sẽ làm tỷ lệ lỗi giảm thêm đúng 12,6 điểm phần trăm', 'Kết luận p < 0,01 chứng minh nhiệt độ là nguyên nhân trực tiếp gây giảm lỗi', 'Cam kết sai số dự đoán trên mọi sản phẩm mới không vượt quá 1,8 điểm phần trăm'],
    'Báo cáo hồi quy chuẩn gồm 3 câu: (1) xu hướng, hệ số bⱼ ("giữ biến khác cố định") & p-value; (2) R² hiệu chỉnh & RSE theo đơn vị y; (3) cảnh báo ngoại suy và ranh giới nhân quả.',
    ['Quy trình báo cáo 3 câu', 'Tuần 14 · 3. Chọn biến (R² hiệu chỉnh), Tương tác & Báo cáo 3 câu'],
    'Câu 1 nêu: giữ các biến khác cố định, nhiệt độ cao hơn 1 °C đi kèm tỷ lệ lỗi dự đoán thấp hơn trung bình 0,42 điểm phần trăm (p < 0,01). Câu 2 nêu R² hiệu chỉnh = 0,58 và RSE = 1,8 điểm phần trăm.',
    'Câu 3 bắt buộc cảnh báo không ngoại suy ngoài miền dữ liệu 60–90 °C và không diễn giải liên hệ quan sát như khẳng định nhân quả.');

  // ==================== TUẦN 15: DỰ ĐOÁN, QUÁ KHỚP VÀ PHÂN LOẠI ====================
  add(15, 3, 'RMSE trên năm phần kiểm định chéo là 0,52, 0,61, 0,48, 0,55, 0,59. Tính trung bình cộng của năm RMSE.', 0.55,
    'Mỗi phần kiểm định đóng góp một RMSE với trọng số bằng nhau.',
    ['Quá khớp (Overfitting)', 'Tuần 15 · 1. Quá khớp, Train/Val/Test & Kiểm định chéo k-fold'],
    'Tổng = 0,52 + 0,61 + 0,48 + 0,55 + 0,59 = 2,75.',
    'RMSE trung bình = 2,75/5 = 0,55.');
  add(15, 10, 'Ma trận nhầm lẫn có TN = 45, FP = 5, FN = 10 và TP = 40. Tính F1 cho lớp dương.', 16/19,
    'F1 là trung bình điều hòa của độ chính xác dự báo dương và độ nhạy.',
    ['Ngưỡng phân loại, Ma trận nhầm lẫn', 'Tuần 15 · 3. Ngưỡng phân loại, Ma trận nhầm lẫn, F₁ & Calibration'],
    'Precision = 40/(40 + 5) = 8/9. Recall = 40/(40 + 10) = 4/5.',
    'F1 = 2TP/(2TP + FP + FN) = 80/95 = 16/19 ≈ 0,8421.');
  add(15, 5, 'Mô hình logistic cho log-odds = −4 + 0,08x. Tại x = 50, xác suất dự đoán là bao nhiêu?',
    ['0,5', '0', '1', '0,8'],
    'Hàm logistic chuyển thang log-odds sang thang xác suất.',
    ['Phân loại nhị phân: Sigmoid', 'Tuần 15 · 2. Hồi quy Logistic: Sigmoid, Odds & Hệ số'],
    'Tại x = 50, log-odds = −4 + 0,08 × 50 = 0. Odds = exp(0) = 1.',
    'Từ p/(1 − p) = 1 suy ra p = 1/2.');
  add(15, 1, 'Khi tăng bậc đa thức từ 4 lên 12, RMSE huấn luyện giảm từ 0,22 xuống 0,02 nhưng RMSE kiểm tra tăng từ 0,25 lên 9,70. Dấu hiệu nổi bật là gì?',
    ['Mô hình bậc 12 quá khớp', 'Mô hình bậc 12 thiếu khớp', 'Khả năng khái quát tốt hơn', 'Sai số kiểm tra giảm'],
    'Quá khớp xảy ra khi mô hình học cả đặc điểm riêng của mẫu huấn luyện và dự đoán kém trên dữ liệu mới.',
    ['Quá khớp (Overfitting)', 'Tuần 15 · 1. Quá khớp, Train/Val/Test & Kiểm định chéo k-fold'],
    'Chênh lệch kiểm tra trừ huấn luyện ở bậc 4 là 0,03. Ở bậc 12 là 9,70 − 0,02 = 9,68.',
    'Sai số huấn luyện giảm trong khi sai số kiểm tra tăng mạnh. Đây là dấu hiệu quá khớp ở bậc 12.');
  add(15, 2, 'Trên tập kiểm tra gồm 5 điểm, giá trị thực y là (3,0; 5,0; 4,0; 6,0; 7,0) và giá trị dự đoán ŷ lần lượt là (2,6; 5,4; 4,3; 5,5; 7,2). Tính RMSE trên tập kiểm tra.', Math.sqrt(0.14),
    'RMSE ngoài mẫu bằng căn bậc hai của trung bình bình phương phần dư trên tập kiểm tra, giúp phân biệt thiếu khớp (cao ở cả hai tập) và quá khớp (thấp ở huấn luyện nhưng cao ở kiểm tra).',
    ['Quá khớp (Overfitting)', 'Tuần 15 · 1. Quá khớp, Train/Val/Test & Kiểm định chéo k-fold'],
    'Các phần dư eᵢ = yᵢ − ŷᵢ lần lượt là +0,4; −0,4; −0,3; +0,5; −0,2.',
    'Tổng bình phương phần dư RSS = 0,16 + 0,16 + 0,09 + 0,25 + 0,04 = 0,70.',
    'MSE = 0,70/5 = 0,14, suy ra RMSE = √0,14 ≈ 0,3742.');
  add(15, 3, 'Trong quy trình đánh giá và chọn mô hình bằng chia tập Train/Validation/Test và kiểm định chéo k-fold, thao tác nào gây rò rỉ dữ liệu hoặc làm đánh giá ngoài mẫu bị lạc quan giả tạo?',
    ['Dùng toàn bộ dữ liệu để tính trung bình và độ lệch chuẩn trước khi chia k-fold', 'Khớp hệ số trên k − 1 phần huấn luyện và đánh giá trên phần còn lại ở từng lượt', 'Giữ tất cả các lần đo của cùng một bệnh nhân hoặc thiết bị ở cùng một phía khi chia tập', 'Chỉ dùng tập Test cuối đúng một lần sau khi đã chốt mô hình và ngưỡng phân loại'],
    'Mọi bước chuẩn hóa, chọn biến, chọn ngưỡng phải thực hiện bên trong phần huấn luyện hoặc tập Validation; tập Test cuối chỉ dùng duy nhất một lần.',
    ['Quá khớp (Overfitting)', 'Tuần 15 · 1. Quá khớp, Train/Val/Test & Kiểm định chéo k-fold'],
    'Tính trung bình và độ lệch chuẩn trên toàn bộ dữ liệu trước khi chia fold làm thông tin của phần kiểm định rò rỉ vào tập huấn luyện.',
    'Dùng tập Test cuối để chọn bậc đa thức hay dò ngưỡng t biến tập Test thành tập Validation, khiến sai số báo cáo bị lạc quan giả tạo.');
  add(15, 8, 'Mô hình hồi quy logistic đa biến có log-odds = −2,0 + 0,03 × tuổi + 0,8 × chỉ_số. Tính xác suất dự đoán p̂ cho một người có tuổi = 40 và chỉ_số = 1,5.', 1 / (1 + Math.exp(-0.4)),
    'Hàm sigmoid p̂ = 1/(1 + e^−η) nén mọi giá trị log-odds η về khoảng xác suất (0, 1).',
    ['Phân loại nhị phân: Sigmoid', 'Tuần 15 · 2. Hồi quy Logistic: Sigmoid, Odds & Hệ số'],
    'Tính log-odds: η = −2,0 + 0,03 × 40 + 0,8 × 1,5 = −2,0 + 1,2 + 1,2 = 0,4.',
    'Tỉ số chênh odds = e^0,4 ≈ 1,4918.',
    'Xác suất dự đoán p̂ = 1/(1 + e^−0,4) = odds/(1 + odds) ≈ 0,5987.');
  add(15, 6, 'Trong một mô hình hồi quy logistic dự đoán sản phẩm lỗi, hệ số của biến nhiệt_độ là b₁ = 0,5 (e^0,5 ≈ 1,6487). Giữ các biến khác cố định, diễn giải nào đúng khi nhiệt_độ tăng thêm 1 đơn vị?',
    ['Tỉ số chênh (odds) sản phẩm lỗi được nhân với khoảng 1,65', 'Xác suất sản phẩm lỗi tăng thêm đúng 0,5 (tức 50 điểm phần trăm)', 'Xác suất sản phẩm lỗi nhân lên 1,65 lần ở mọi mức nhiệt độ', 'Tỉ số chênh (odds) sản phẩm lỗi tăng thêm đúng 0,5 đơn vị'],
    'Tăng biến xⱼ thêm 1 đơn vị (giữ các biến khác cố định) làm log-odds cộng thêm bⱼ, tương đương odds nhân với e^bⱼ.',
    ['Phân loại nhị phân: Sigmoid', 'Tuần 15 · 2. Hồi quy Logistic: Sigmoid, Odds & Hệ số'],
    'Khi nhiệt_độ tăng 1 đơn vị, log-odds tăng 0,5 nên odds mới bằng odds cũ nhân e^0,5 ≈ 1,6487 (tăng khoảng 64,9%).',
    'Tuyệt đối không diễn giải b₁ như mức tăng trực tiếp của xác suất vì hàm sigmoid phi tuyến.');
  add(15, 9, 'Trong một mô hình hồi quy logistic, hệ số của biến số_giờ là b₁ = 0,25 (giữ các biến khác cố định). Khi số_giờ tăng thêm 2 đơn vị, tỉ số chênh (odds) được nhân lên mấy lần?', Math.exp(0.5),
    'Khi xⱼ tăng Δx đơn vị (giữ biến khác cố định), log-odds tăng bⱼΔx nên tỉ số chênh odds được nhân với e^(bⱼΔx).',
    ['Phân loại nhị phân: Sigmoid', 'Tuần 15 · 2. Hồi quy Logistic: Sigmoid, Odds & Hệ số'],
    'Khi số_giờ tăng 1 đơn vị, odds nhân e^0,25 ≈ 1,2840.',
    'Khi số_giờ tăng 2 đơn vị, log-odds tăng 2 × 0,25 = 0,5 nên odds nhân e^0,5 ≈ 1,6487 lần (tức tăng khoảng 64,9%).');
  add(15, 13, 'Tám quan sát có cặp (p̂, y) lần lượt là (0,12; 0), (0,33; 0), (0,45; 1), (0,52; 0), (0,60; 1), (0,71; 1), (0,28; 1) và (0,88; 1). Dùng quy tắc xếp lớp 1 khi p̂ ≥ t. Tính Recall khi hạ ngưỡng từ t = 0,5 xuống t = 0,4.', 0.8,
    'Hạ ngưỡng phân loại t làm số dự đoán lớp 1 tăng hoặc giữ nguyên nên Recall = TP/(TP + FN) không bao giờ giảm.',
    ['Ngưỡng phân loại, Ma trận nhầm lẫn', 'Tuần 15 · 3. Ngưỡng phân loại, Ma trận nhầm lẫn, F₁ & Calibration'],
    'Ở t = 0,5, các quan sát có p̂ ≥ 0,5 là (0,52; 0), (0,60; 1), (0,71; 1), (0,88; 1) nên TP = 3, FP = 1, FN = 2, TN = 2 (Recall = 3/5 = 0,6).',
    'Khi hạ ngưỡng xuống t = 0,4, quan sát (0,45; 1) chuyển từ FN sang TP, cho TP = 4, FP = 1, FN = 1, TN = 2.',
    'Tại t = 0,4: Recall = 4/(4 + 1) = 4/5 = 0,8 (đồng thời Precision = 4/5 = 0,8, Accuracy = 6/8 = 0,75 và FPR = 1/3 ≈ 0,3333).');
  add(15, 12, 'Trong bài toán phát hiện gian lận thẻ (3% giao dịch gian lận), mô hình P có TP = 18, FN = 12, FP = 6, TN = 964; mô hình Q có TP = 27, FN = 3, FP = 40, TN = 930. Nếu chi phí bỏ sót một ca gian lận (FN) lớn gấp 10 lần một báo động giả (FP) (quy ước chi phí mỗi FP là 1 đơn vị, mỗi FN là 10 đơn vị, dự đoán đúng có chi phí bằng 0), nhận định nào đúng?',
    ['Chọn Q vì chi phí do bỏ sót giảm nhiều hơn phần chi phí báo nhầm tăng', 'Chọn P vì Accuracy của P cao hơn (98,2% so với 95,7%) nên luôn tối ưu hơn', 'Chọn mô hình luôn dự đoán không gian lận vì đạt Accuracy 97% và FPR bằng 0', 'Tăng ngưỡng phân loại sẽ làm cả Recall và Precision đồng thời tăng lên'],
    'Khi lớp dương hiếm và chi phí FN khác xa FP, Accuracy dễ gây hiểu lầm; cần so sánh toàn bộ ma trận nhầm lẫn và tổng chi phí c_FN × FN + c_FP × FP.',
    ['Ngưỡng phân loại, Ma trận nhầm lẫn', 'Tuần 15 · 3. Ngưỡng phân loại, Ma trận nhầm lẫn, F₁ & Calibration'],
    'Mô hình P: Accuracy = 982/1000 = 98,2%, Precision = 18/24 = 75%, Recall = 18/30 = 60%, FPR = 6/970 ≈ 0,62%, chi phí = 10 × 12 + 1 × 6 = 126.',
    'Mô hình Q: Accuracy = 957/1000 = 95,7%, Precision = 27/67 ≈ 40,3%, Recall = 27/30 = 90%, FPR = 40/970 ≈ 4,12%, chi phí = 10 × 3 + 1 × 40 = 70.',
    'Mô hình đoán toàn 0 đạt Accuracy 97% nhưng Recall = 0% và chi phí lên tới 300. Vậy Q tối ưu chi phí (70 < 126).');
  add(15, '3 · calibration', 'Thước đo Calibration (hiệu chuẩn xác suất) của mô hình phân loại nhị phân đánh giá điều gì?',
    ['Mức độ khớp giữa xác suất dự báo và tần suất dương tính thực tế', 'Tỷ lệ phân loại đúng sau khi đã cắt nhãn ở ngưỡng cố định t = 0,5', 'Trung bình điều hòa giữa Precision và Recall của lớp dương', 'Tỷ lệ báo động giả FPR trong nhóm các quan sát thực tế thuộc lớp âm'],
    'Calibration kiểm tra xem trong nhóm các quan sát được dự đoán xác suất khoảng p̂ thì tần suất xảy ra lớp dương thực tế có xấp xỉ p̂ hay không.',
    ['Ngưỡng phân loại, Ma trận nhầm lẫn', 'Tuần 15 · 3. Ngưỡng phân loại, Ma trận nhầm lẫn, F₁ & Calibration'],
    'Ví dụ, nếu mô hình hiệu chuẩn tốt, trong các ca có xác suất dự đoán p̂ quanh 0,30 thì khoảng 30% thực sự thuộc lớp dương (các điểm nằm gần đường chéo y = x).',
    'Khác với Accuracy, Precision, Recall, F₁ hay FPR vốn đánh giá nhãn 0/1 sau khi chọn ngưỡng t, Calibration đánh giá trực tiếp độ tin cậy của xác suất p̂.');
  return bank;
})();
