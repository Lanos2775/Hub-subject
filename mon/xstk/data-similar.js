// Quiz tương tự (cùng dạng, đổi số/bối cảnh). Khóa "tuần.thứ_tự_câu_trong_tuần", cùng khóa với XSTK_EXPLANATIONS.
// Mỗi mục như data-bank: [đề, đáp án đúng (mảng: phương án đúng đứng đầu) hoặc số, ...lời phản hồi ngắn].
window.XSTK_SIMILAR = Object.assign(window.XSTK_SIMILAR || {}, {
  "1.1": ["Ba cảm biến S1, S2, S3 được đo lần lượt 3, 1, 2 lần. Mỗi hàng là một lượt đo. Khóa nào phân biệt các lượt?", ["Mã cảm biến và số thứ tự lượt trong cảm biến", "Mã cảm biến", "Số thứ tự lượt", "Giá trị đo"], "Mã lặp, số thứ tự lượt cũng lặp giữa các cảm biến. Phải ghép cả hai."],
  "1.2": ["Ba cảm biến S1, S2, S3 được đo lần lượt 3, 1, 2 lần. Có mấy hàng nếu mỗi lượt một hàng?", 6, "3 + 1 + 2 = 6 lượt."],
  "1.3": ["S1 đo 8, 12, 16 °C; S2 đo 1 lần 18 °C; S3 đo 28 và 32 °C. Cho ba cảm biến trọng số bằng nhau. Nhiệt độ trung bình là bao nhiêu °C?", 20, "Trung bình từng cảm biến là 12, 18, 30. Lấy (12 + 18 + 30)/3."],
  "1.4": ["S1 đo 8, 12, 16 °C; S2 đo 1 lần 18 °C; S3 đo 28 và 32 °C. Vì sao trung bình gộp khác trung bình chia đều theo cảm biến?", ["S1 chiếm 3 trong 6 lượt", "Thiếu mã cảm biến", "Nhiệt độ là số", "S3 nóng nhất nên nặng nhất"], "Gộp lượt cho S1 trọng số 3/6 thay vì 1/3."],
  "1.5": ["Ba cảm biến được đo lần lượt 3, 1, 2 lần. Bảng df có 4 cột, mỗi lượt một hàng. df.shape là gì?", ["(6, 4)", "(4, 6)", "(3, 4)", "(6, 3)"], "shape ghi số hàng trước, rồi đến số cột."],
  "1.6": ["Mã bưu điện viết bằng số thuộc loại nào?", ["Danh nghĩa", "Thứ bậc", "Số rời rạc", "Số liên tục"], "Mã chỉ để nhận diện. Hiệu hai mã không có nghĩa."],
  "1.7": ["Hạng huy chương (vàng, bạc, đồng) thuộc loại nào?", ["Thứ bậc", "Danh nghĩa", "Liên tục", "Nhị phân"], "Các hạng có thứ tự, nhưng khoảng cách giữa các hạng không xác định."],
  "1.8": ["Số lỗi trong một đoạn mã và thời gian chạy lần lượt thuộc loại nào?", ["Rời rạc rồi liên tục", "Hai biến liên tục", "Hai biến thứ bậc", "Liên tục rồi rời rạc"], "Số lỗi là số đếm. Thời gian chạy là đại lượng đo liên tục."],
  "1.9": ["Cột số đơn hàng có 0 và ô trống. Chúng khác gì?", ["0 là không có đơn, trống là chưa biết", "Cả hai đều bằng 0", "Cả hai đều thiếu", "0 là lỗi nhập"], "Số 0 là giá trị hợp lệ. Ô trống chưa cho biết số đơn."],
  "1.10": ["Trong pandas, thuộc tính `df.dtypes` cho biết thông tin gì về cột mã đơn hàng `ma_don`?", ["Kiểu lưu trữ", "Tính duy nhất", "Ý nghĩa thống kê", "Số mã khác nhau"], "int64 chỉ mô tả cách lưu, dù cột chỉ chứa mã."],
  "1.11": ["Nhóm tự nguyện học lớp phụ đạo có 4/20 người trượt, nhóm còn lại có 15/30. Tỉ lệ trượt chung?", 0.38, "Cộng số trượt được 19.", "Chia cho 20 + 30 = 50."],
  "1.12": ["Nhóm tự nguyện học lớp phụ đạo có 4/20 người trượt, nhóm còn lại có 15/30. Nhóm học có tỉ lệ thấp hơn mấy điểm phần trăm?", 30, "Tỉ lệ lần lượt là 20% và 50%. Hiệu là 30 điểm phần trăm."],
  "1.13": ["Nhóm tự nguyện học lớp phụ đạo có 4/20 người trượt, nhóm còn lại có 15/30. “Lớp phụ đạo làm giảm tỉ lệ trượt” là khẳng định gì?", ["Nhân quả", "Mô tả mẫu", "Dự đoán cá nhân", "Đếm tần số"], "Từ “làm” quy sự thay đổi cho lớp phụ đạo."],
  "1.14": ["Nhóm tự nguyện học lớp phụ đạo có 4/20 người trượt, nhóm còn lại có 15/30. Vì sao chưa thể kết luận nhân quả?", ["Sự chăm chỉ có thể ảnh hưởng cả lựa chọn và kết quả", "Hai nhóm khác cỡ", "Tỉ lệ đều dương", "Số đếm là số nguyên"], "Người tự chọn học có thể đã khác nhóm kia từ đầu."],
  "1.15": ["Nhóm tự nguyện học lớp phụ đạo có 4/20 người trượt, nhóm còn lại có 15/30. Với cột `truot` nhận `1` (trượt) hoặc `0` (đạt), lệnh `df.groupby(\"hoc\").truot.mean()` trả về gì?", ["Tỉ lệ trượt từng nhóm", "Tổng số trượt", "Tác động nhân quả", "Tỉ lệ tham gia"], "Trung bình của cột chỉ báo là tỉ lệ giá trị 1 trong mỗi nhóm."],
});

/* ==================== TUẦN 2–5 ==================== */
Object.assign(window.XSTK_SIMILAR, {
  /* W2.1 Chọn mẫu số */
  "2.1": ["Trong 500 hồ sơ, có 200 sinh viên năm nhất, 120 bạn đăng ký CLB và 80 sinh viên năm nhất đăng ký CLB. Tỉ lệ đăng ký CLB trong sinh viên năm nhất?", 0.4, "80 / 200 = 0,4."],
  "2.2": ["Trong 500 hồ sơ (có 200 sinh viên năm nhất, 120 bạn đăng ký CLB và 80 sinh viên năm nhất đăng ký CLB), tỉ lệ sinh viên năm nhất trong nhóm đăng ký CLB là bao nhiêu?", 0.6667, "80 / 120 = 2/3 ≈ 0,6667."],
  "2.3": ["Trong 200 sinh viên năm nhất, có 80 bạn đã đăng ký CLB. Có bao nhiêu sinh viên năm nhất KHÔNG đăng ký CLB?", 120, "200 − 80 = 120."],
  "2.4": ["Vì sao $P(\\text{CLB} \\mid \\text{năm nhất})$ khác với $P(\\text{năm nhất} \\mid \\text{CLB})$?", ["Hai phép chia dùng hai mẫu số khác nhau", "Tử số khác nhau", "Tổng mẫu số luôn bằng 1", "Số sinh viên năm nhất nhỏ hơn 0"], "Cùng tử số 80 nhưng mẫu số lần lượt là 200 và 120."],
  "2.5": ["Bảng `t` có các hàng là khóa học và các cột là kết quả đạt/trượt (không có cột tổng). Lệnh `t.loc[\"K1\"].sum()` đếm đại lượng nào?", ["Tổng số sinh viên khóa K1", "Số sinh viên đạt cả trường", "Tỉ lệ đạt khóa K1", "Tổng số cột"], "sum() trên một hàng cộng tất cả cột của hàng K1."],
  /* W2.2 So sánh độ phân tán */
  "2.6": ["Điểm nhóm A là 6, 7, 8 và nhóm B là 5, 7, 9. Trung bình chung của cả 6 điểm?", 7, "(6+7+8+5+7+9)/6 = 42/6 = 7."],
  "2.7": ["Điểm nhóm A là 6, 7, 8. Phương sai mẫu của A (chia n − 1)?", 1, "((−1)² + 0² + 1²)/2 = 1."],
  "2.8": ["Điểm nhóm B là 5, 7, 9. Phương sai mẫu của B (chia n − 1)?", 4, "((−2)² + 0² + 2²)/2 = 4."],
  "2.9": ["Với s²(A) = 1 và s²(B) = 4, nhóm nào ổn định (ít biến động) hơn?", ["A", "B", "Hai nhóm bằng nhau", "Chưa kết luận được"], "Phương sai mẫu nhỏ hơn nghĩa là dữ liệu tập trung sát trung bình hơn."],
  "2.10": ["Trong pandas, lệnh `df.groupby(\"lop\").diem.var(ddof=1)` trả về đại lượng nào?", ["Phương sai mẫu từng lớp", "Độ lệch chuẩn tổng thể", "Phương sai của các trung bình lớp", "Khoảng biến thiên"], "ddof=1 dùng mẫu số n − 1 trong mỗi nhóm."],
  /* W2.3 Ngoại lai */
  "2.11": ["Sửa giá trị cuối của dãy 10, 11, 14, 15, 18, 20 thành 32. Trung bình tăng thêm bao nhiêu?", 2, "Tổng tăng 32 − 20 = 12. Chia cho 6 được tăng 2."],
  "2.12": ["Sửa giá trị cuối của dãy 10, 11, 14, 15, 18, 20 thành 32. Trung vị mới là bao nhiêu?", 14.5, "Hai số giữa vẫn là 14 và 15 → (14+15)/2 = 14,5."],
  "2.13": ["Dãy 10, 11, 14, 15, 18, 32 (lấy tứ phân vị là trung vị hai nửa: Q1 = 11, Q3 = 18). Tính rào trên U = Q3 + 1,5·IQR.", 28.5, "IQR = 18 − 11 = 7. U = 18 + 1,5×7 = 28,5."],
  "2.14": ["Dãy 10, 11, 14, 15, 18, 20 có giá trị cuối tăng thành 32, rào trên $U = 28{,}5$. Kết luận nào đúng?", ["32 là ngoại lai và IQR không đổi", "32 không phải ngoại lai", "Trung vị tăng theo tổng", "IQR tăng bằng khoảng biến thiên"], "32 > 28,5 nên vượt rào trên; $Q_1 = 11$ và $Q_3 = 18$ không đổi."],
  "2.15": ["`x` là dãy gốc (10, 11, 14, 15, 18, 20), `y` tăng giá trị cuối lên 32. `y.mean() - x.mean()` trả về gì?", ["Độ tăng của trung bình (2)", "Độ tăng của trung vị (0)", "Hiệu hai tổng (12)", "Hiệu khoảng biến thiên (12)"], "Hiệu trung bình sau trừ trước: $(32-20)/6 = 2$."],

  /* W3.1 Trục biểu đồ */
  "3.1": ["Doanh thu hai quý là 50 và 60 tỷ đồng. Tỉ số doanh thu quý 2 so với quý 1?", 1.2, "60 / 50 = 1,2."],
  "3.2": ["Hai cột có giá trị 50 và 60 nhưng trục tung cắt ở đáy 45. Tỉ số chiều cao nhìn thấy của cột 60 so với cột 50?", 3, "(60−45)/(50−45) = 15/5 = 3."],
  "3.3": ["Hai cột 50 và 60. Tìm đáy h < 50 để cột 60 nhìn thấy cao gấp 2 lần cột 50.", 40, "60−h = 2(50−h) → h = 40."],
  "3.4": ["Vì sao biểu đồ cột cắt trục tung ở đáy dương gây hiểu nhầm?", ["Làm cột nhỏ bị mất tỉ trọng chiều cao nhiều hơn", "Đổi đơn vị đo", "Làm mất dữ liệu gốc", "Làm trung vị thay đổi"], "Trừ cùng mốc h khiến tỷ số (y2−h)/(y1−h) lớn hơn y2/y1."],
  "3.5": ["Hai cột cao 50 và 60. Sau plt.ylim(0, 80), chiều cao nhìn thấy lần lượt là bao nhiêu?", ["50 và 60", "5 và 15", "0 và 80", "30 và 80"], "Đáy trục là 0 nên chiều cao đúng bằng giá trị dữ liệu."],
  /* W3.2 Biểu đồ nhiều biến */
  "3.6": ["Muốn xem đồng thời chiều cao, cân nặng và giới tính của học sinh, chọn hình nào?", ["Phân tán, phân biệt giới tính bằng màu/ký hiệu", "Một biểu đồ tròn", "Một histogram gộp", "Biểu đồ cột trung bình"], "Hai trục cho 2 biến số, màu/ký hiệu cho biến phân loại."],
  "3.7": ["Nhóm A có 2 điểm (x, y): (10, 20) và (14, 26). Trung bình x của nhóm A?", 12, "(10 + 14)/2 = 12."],
  "3.8": ["Nhóm B có 2 điểm (x, y): (20, 40) và (24, 50). Trung bình y của nhóm B?", 45, "(40 + 50)/2 = 45."],
  "3.9": ["Nếu chỉ giữ 2 điểm trung bình mỗi nhóm rồi xóa hết điểm cá thể, điều gì bị mất?", ["Độ phân tán bên trong mỗi nhóm", "Trung bình của từng nhóm", "Số lượng nhóm", "Tên biến trên trục"], "Trung bình không cho biết các cá thể trải rộng hay tụ sát."],
  "3.10": ["Trong aes(x=\"cao\", y=\"nang\", color=\"lop\"), biến lop được biểu diễn bằng gì?", ["Màu sắc", "Trục hoành", "Hình dấu", "Kích thước"], "color ánh xạ biến phân loại sang màu điểm."],
  /* W3.3 Tỉ lệ có điều kiện */
  "3.11": ["Lớp A đậu 20/40, lớp B đậu 30/60. Tỉ lệ đậu chung của cả hai lớp?", 0.5, "(20+30)/(40+60) = 50/100 = 0,5."],
  "3.12": ["Trong bảng 2 nhóm: A đậu 8/10, B đậu 12/30. Tỉ lệ đậu chung của hai nhóm?", 0.5, "(8+12)/(10+30) = 20/40 = 0,5."],
  "3.13": ["Trong 50 học sinh đậu có 35 bạn lớp A. Tỉ lệ lớp A trong số học sinh đậu?", 0.7, "35 / 50 = 0,7."],
  "3.14": ["Vì sao lọc bỏ hết học sinh trượt trước khi nhóm sẽ không tính được tỉ lệ đậu?", ["Mất mẫu số là tổng số học sinh mỗi lớp", "Mất tử số", "Đảo dấu tỉ lệ", "Lệch đơn vị"], "Chỉ còn số đậu, thiếu tổng cỡ lớp."],
  "3.15": ["Với dat bằng 1 (đậu) hoặc 0 (trượt), lệnh nào tính tỉ lệ đậu theo từng lớp?", ["df.groupby(\"lop\")[\"dat\"].mean()", "df[df.dat==1].groupby(\"lop\")[\"dat\"].mean()", "df.groupby(\"lop\")[\"dat\"].sum()", "df.groupby(\"lop\").size()"], "Trung bình cột 0/1 trên toàn bộ học sinh mỗi lớp là tỉ lệ đậu."],

  /* W4.1 Hồi quy OLS */
  "4.1": ["Ba cặp (x, y): (1, 2), (2, 4), (3, 6). Trung bình x?", 2, "(1+2+3)/3 = 2."],
  "4.2": ["Cho $S_{xx} = 10$ và $S_{xy} = 15$. Hệ số góc $b$ của đường hồi quy OLS?", 1.5, "$b = \\dfrac{S_{xy}}{S_{xx}} = \\dfrac{15}{10} = 1{,}5$."],
  "4.3": ["Đường hồi quy có $b = 1{,}5$, $\\bar{x} = 2$, $\\bar{y} = 5$. Hệ số chặn $a$?", 2, "$a = \\bar{y} - b\\bar{x} = 5 - 1{,}5\\times 2 = 2$."],
  "4.4": ["Nếu nhân toàn bộ giá trị $y$ với 10, đại lượng nào không đổi?", ["Hệ số tương quan $r$", "Hệ số góc $b$", "Hệ số chặn $a$", "Tổng bình phương phần dư SSE"], "$r$ không phụ thuộc đơn vị hay hệ số tỷ lệ dương."],
  "4.5": ["Với `u = x - x.mean()`, `v = y - y.mean()`, công thức tính hệ số góc $b$ trong NumPy?", ["`(u*v).sum()/(u*u).sum()`", "`(u*v).sum()/(v*v).sum()`", "`(v*v).sum()/(u*u).sum()`", "`u.mean()*v.mean()`"], "$b = \\dfrac{S_{xy}}{S_{xx}}$."],
  /* W4.2 Biến chỉ báo */
  "4.6": ["Mô hình $\\hat{y} = 2 + 3x + 4D$ ($D = 1$ là nhóm B, $D = 0$ là nhóm A). Độ dốc của nhóm B?", 3, "Không có tương tác $D\\cdot x$ nên hai nhóm chung độ dốc 3."],
  "4.7": ["Mô hình $\\hat{y} = 2 + 3x + 4D$. Hệ số chặn của nhóm A ($D = 0$)?", 2, "Thay $D = 0$ được $\\hat{y} = 2 + 3x$."],
  "4.8": ["Cho mô hình $\\hat{y} = 2 + 3x + 4D$ ($D = 1$ cho nhóm B, $D = 0$ cho nhóm A). Với cùng giá trị $x$, giá trị dự đoán của nhóm B cao hơn nhóm A bao nhiêu?", 4, "Khi $D$ tăng từ 0 lên 1, $\\hat{y}$ tăng thêm 4."],
  "4.9": ["Khi nào cần thêm số hạng tương tác $D\\cdot x$ vào mô hình hồi quy?", ["Khi hai nhóm có độ dốc khác nhau", "Khi chỉ có 1 nhóm", "Khi $r = 0$", "Khi không có hệ số chặn"], "$D\\cdot x$ cho phép đổi cả độ dốc theo nhóm."],
  "4.10": ["Với mô hình $\\hat{y} = 5 + 2x - 1D - 2D\\cdot x$, khi $D = 1$ đường dự đoán rút gọn thành?", ["4", "$4 + 2x$", "$5 + 2x$", "$5 - 2x$"], "$(5-1) + (2-2)x = 4$."],
  /* W4.3 Tương quan và phi tuyến */
  "4.11": ["Năm điểm $x = -2, -1, 0, 1, 2$ và $y = 2x^2$. Trung bình của $y$?", 4, "$(8+2+0+2+8)/5 = 20/5 = 4$."],
  "4.12": ["Với $x = -2, -1, 0, 1, 2$ và $y = 2x^2$, tương quan Pearson $r$ bằng?", 0, "Đối xứng quanh 0 nên $S_{xy} = 0 \\Rightarrow r = 0$."],
  "4.13": ["Với $x = -2, -1, 0, 1, 2$ và $y = 2x^2$, mô hình tuyến tính $\\hat{y} = 4$ (do $r = 0$). Phần dư tại $x = 2$ ($y = 8$) là?", 4, "$e = y - \\hat{y} = 8 - 4 = 4$."],
  "4.14": ["Kết luận $r = 0$ trên dữ liệu chữ U có nghĩa là gì?", ["Không có liên hệ tuyến tính, vẫn có thể phi tuyến", "Hai biến độc lập hoàn toàn với nhau", "Biến y luôn là một hằng số cố định", "Dữ liệu đo chắc chắn bị sai lệch"], "Tương quan Pearson chỉ đo xu hướng đường thẳng."],
  "4.15": ["Với `x = np.arange(-2, 3)`, biểu thức `np.corrcoef(x, x**2)[0, 1]` trả về?", ["0", "1", "−1", "0,5"], "Đối xứng chữ U nên tương quan tuyến tính bằng 0."],

  /* W5.1 Giao và hợp */
  "5.1": ["Trong 50 mẫu, P(A) = 0,4, P(B) = 0,5, P(A ∪ B) = 0,7. Tính P(A ∩ B).", 0.2, "0,4 + 0,5 − 0,7 = 0,2."],
  "5.2": ["Cho hai biến cố có $P(B) = 0{,}5$ và $P(A \\cap B) = 0{,}2$. Tính xác suất CHỈ xảy ra $B$ (không xảy ra $A$).", 0.3, "0,5 − 0,2 = 0,3."],
  "5.3": ["Cho hai biến cố có $P(A) = 0{,}4$ và $P(A \\cap B) = 0{,}2$. Tính xác suất có điều kiện $P(B \\mid A)$.", 0.5, "0,2 / 0,4 = 0,5."],
  "5.4": ["Với $P(A) = 0{,}4$, $P(B) = 0{,}5$ và $P(A \\cap B) = 0{,}2$, hai biến cố $A$ và $B$ có quan hệ gì?", ["Độc lập và không xung khắc", "Xung khắc và độc lập", "Xung khắc, không độc lập", "Không độc lập, không xung khắc"], "0,4 × 0,5 = 0,2 (độc lập) và ≠ 0 (không xung khắc)."],
  "5.5": ["Gọi `A` và `B` là hai mảng Boolean gồm 100 phần tử, trong đó có 15 vị trí cùng `True`. Biểu thức `(A & B).mean()` trả về giá trị nào?", ["0,15", "0,5", "0,85", "15"], "Trung bình mảng Boolean là tỷ lệ phần tử True."],
  /* W5.2 Rút thẻ */
  "5.6": ["Hộp có 3 bi đỏ, 2 bi xanh. Rút không hoàn lại 2 bi. Biết bi đầu đỏ, xác suất bi sau đỏ?", 0.5, "Còn 2 đỏ trong tổng 4 bi → 2/4 = 0,5."],
  "5.7": ["Hộp có 3 bi đỏ, 2 bi xanh. Rút không hoàn lại 2 bi. Xác suất cả hai bi đỏ?", 0.3, "(3/5) × (2/4) = 6/20 = 0,3."],
  "5.8": ["Hộp có 3 bi đỏ, 2 bi xanh. Rút CÓ hoàn lại 2 bi. Xác suất cả hai bi đỏ?", 0.36, "(3/5) × (3/5) = 9/25 = 0,36."],
  "5.9": ["So với có hoàn lại, khi rút không hoàn lại biết bi đầu đỏ làm xác suất bi sau đỏ?", ["Giảm xuống", "Tăng lên", "Không đổi", "Bằng 0"], "Từ 3/5 (0,6) giảm còn 2/4 (0,5)."],
  "5.10": ["Lệnh nào mô phỏng rút 2 thẻ khác nhau (không hoàn lại) từ mảng cards?", ["rng.choice(cards, 2, replace=False)", "rng.choice(cards, 2, replace=True)", "rng.choice(cards, 1, replace=False)", "cards[:2]"], "replace=False đảm bảo không lặp phần tử."],
  /* W5.3 Bayes */
  "5.11": ["Nguồn A chiếm 40% (lỗi 10%), nguồn B chiếm 60% (lỗi 5%). Xác suất chọn được sản phẩm lỗi từ A?", 0.04, "0,4 × 0,1 = 0,04."],
  "5.12": ["Trong một lô hàng, nguồn A chiếm 40% (tỉ lệ lỗi 10%) và nguồn B chiếm 60% (tỉ lệ lỗi 5%). Chọn ngẫu nhiên một sản phẩm, xác suất bị lỗi $P(F)$ là bao nhiêu?", 0.07, "0,4×0,1 + 0,6×0,05 = 0,04 + 0,03 = 0,07."],
  "5.13": ["Nguồn A chiếm 40% (lỗi 10%), nguồn B chiếm 60% (lỗi 5%). Biết sản phẩm bị lỗi, xác suất đến từ nguồn A?", 0.5714, "$\\dfrac{0{,}04}{0{,}07} = \\dfrac{4}{7} \\approx 0{,}5714$."],
  "5.14": ["Trong bài toán Bayes tính $P(A\\mid F)$ (F là biến cố sản phẩm lỗi), mẫu số $P(F)$ phải là gì?", ["Xác suất phát hiện lỗi cộng từ mọi nguồn", "Xác suất lỗi riêng của nguồn A", "Tỷ trọng nguồn A trong tổng sản phẩm", "Luôn cố định bằng 1"], "Áp dụng công thức xác suất toàn phần $P(F) = \\sum_i P(A_i)P(F\\mid A_i)$."],
  "5.15": ["Gọi `p` là mảng tỷ trọng các nguồn hàng và `q` là mảng tỷ lệ lỗi của từng nguồn. Sau khi đặt `w = p*q`, biểu thức `w[0]/w.sum()` tính xác suất nào?", ["P(nguồn 0 khi biết lỗi)", "P(lỗi)", "P(lỗi khi biết nguồn 0)", "P(nguồn 0 và lỗi)"], "Chia tử số giao cho tổng xác suất lỗi."],
});

/* ==================== TUẦN 6–10 ==================== */
Object.assign(window.XSTK_SIMILAR, {
  /* W6.1 Phân phối cực đại */
  "6.1": ["Gieo 2 xúc xắc cân đối độc lập, M là mặt lớn nhất. Tính P(M ≤ 2).", 0.1111, "Có 2² = 4 cặp trong 36 → 4/36 = 1/9 ≈ 0,1111."],
  "6.2": ["Gieo 2 xúc xắc cân đối độc lập, M là mặt lớn nhất. Tính P(M = 3).", 0.1389, "P(M ≤ 3) − P(M ≤ 2) = 9/36 − 4/36 = 5/36 ≈ 0,1389."],
  "6.3": ["Gieo 2 xúc xắc cân đối độc lập, M là mặt lớn nhất. Tính P(M = 3 | M ≤ 3).", 0.5556, "(5/36) / (9/36) = 5/9 ≈ 0,5556."],
  "6.4": ["Gieo 2 xúc xắc cân đối độc lập, $M$ là mặt lớn nhất. Vì sao 6 giá trị của $M$ không đồng khả năng?", ["Mỗi giá trị ứng với số cặp kết quả khác nhau", "Hai xúc xắc phụ thuộc lẫn nhau", "Hai xúc xắc bị lệch không cân đối", "Tổng các xác suất của M khác 1"], "$M=1$ chỉ có 1 cặp còn $M=6$ có 11 cặp."],
  "6.5": ["Gọi `a` và `b` là hai mảng kết quả mô phỏng của hai con xúc xắc. Biểu thức `np.mean(np.maximum(a, b) == 5)` ước lượng xác suất nào?", ["P(M = 5)", "P(M ≤ 5)", "P(M ≥ 5)", "E(M)"], "Tỉ lệ lần giá trị lớn nhất đúng bằng 5."],
  /* W6.2 Chọn ban tổ chức */
  "6.6": ["Rút 3 sản phẩm không hoàn lại từ lô 10 sản phẩm có 4 lỗi. Số lỗi X theo phân phối nào?", ["Siêu bội", "Nhị thức", "Poisson", "Đều liên tục"], "Không hoàn lại trên lô hữu hạn nên dùng siêu bội."],
  "6.7": ["Rút 2 bi không hoàn lại từ hộp 2 đỏ, 3 xanh. Tính P(đúng 1 đỏ).", 0.6, "C(2,1)C(3,1)/C(5,2) = 6/10 = 0,6."],
  "6.8": ["Rút 2 bi CÓ hoàn lại từ hộp 2 đỏ, 3 xanh. Tính P(đúng 1 đỏ).", 0.48, "C(2,1)×0,4×0,6 = 0,48."],
  "6.9": ["Vì sao rút không hoàn lại không dùng phân phối nhị thức?", ["Lượt sau phụ thuộc kết quả lượt trước", "Số lượt là ngẫu nhiên", "Có 3 màu bi", "Xác suất luôn bằng 0"], "Tỷ lệ đỏ/xanh thay đổi sau mỗi lượt rút."],
  "6.10": ["Với lô gồm 5 bi (có 2 bi đỏ) và rút 2 bi không hoàn lại, lệnh SciPy `hypergeom.pmf(2, 5, 2, 2)` tính xác suất của biến cố nào?", ["Cả hai bi đều đỏ", "Đúng 1 bi đỏ", "Không có bi đỏ nào", "Ít nhất 1 bi đỏ"], "k = 2 lỗi/đỏ trong n = 2 lượt rút không hoàn lại."],
  /* W6.3 Poisson có điều kiện */
  "6.11": ["X ~ Poisson(3), đặt a = exp(−3). P(X ≥ 1) bằng biểu thức nào?", ["1 − a", "1 − 4a", "3a", "a"], "1 − P(X = 0) = 1 − a."],
  "6.12": ["X ~ Poisson(3), đặt a = exp(−3). P(X ≥ 2) bằng biểu thức nào?", ["1 − 4a", "1 − a", "1 − 3a", "4a"], "P(X=0) + P(X=1) = a + 3a = 4a."],
  "6.13": ["X ~ Poisson(3), đặt a = exp(−3). Tính P(X = 1 | X ≥ 1).", ["3a ÷ (1 − a)", "3a ÷ (1 − 4a)", "a ÷ (1 − a)", "3a"], "P(X=1) / P(X≥1) = 3a / (1−a)."],
  "6.14": ["Với $X \\sim \\mathrm{Poisson}(3)$, so với $P(X = 2 \\mid X \\ge 1)$, giá trị $P(X = 2 \\mid X \\ge 2)$ thế nào?", ["Lớn hơn", "Nhỏ hơn", "Bằng nhau", "Bằng 0"], "Mẫu số $P(X\\ge 2) < P(X\\ge 1)$ nhỏ hơn nên thương lớn hơn."],
  "6.15": ["Với biến ngẫu nhiên $X \\sim \\mathrm{Poisson}(3)$, lệnh `poisson.sf(0, 3)` trong SciPy tính xác suất nào?", ["P(X ≥ 1)", "P(X = 0)", "P(X ≤ 1)", "P(X = 1)"], "sf(k) = P(X > k), với k = 0 là P(X ≥ 1)."],

  /* W7.1 Mật độ */
  "7.1": ["Mật độ f(x) = c trên đoạn [0, 4], bằng 0 ngoài đoạn. Tìm c.", 0.25, "Diện tích hình chữ nhật = 4c = 1 → c = 0,25."],
  "7.2": ["Mật độ f(x) = x/2 trên [0, 2]. Tính P(X ≤ 1).", 0.25, "Diện tích tam giác từ 0 đến 1 = 1/2 × 1 × (1/2) = 0,25."],
  "7.3": ["Mật độ $f(x) = 2x$ trên $[0, 1]$. Tính $E(X)$.", 0.6667, "$\\int_0^1 2x^2\\,dx = \\dfrac{2}{3} \\approx 0{,}6667$."],
  "7.4": ["Với biến liên tục có f(1) = 2, giá trị P(X = 1) bằng bao nhiêu?", ["0", "2", "1", "0,5"], "Xác suất tại một điểm đơn lẻ của biến liên tục luôn bằng 0."],
  "7.5": ["Nếu F là hàm phân phối tích lũy, F(2) − F(1) tính gì?", ["P(1 < X ≤ 2)", "P(X = 1)", "f(2) − f(1)", "E(X)"], "Hiệu CDF tại hai đầu mút là xác suất rơi vào khoảng."],
  /* W7.2 Đều và chuẩn */
  "7.6": ["X ~ Uniform(10, 20). Tính P(12 ≤ X ≤ 17).", 0.5, "(17−12)/(20−10) = 5/10 = 0,5."],
  "7.7": ["Y ~ N(50, 4²) (SD = 4). Chuẩn hóa Y = 58 thành z.", 2, "z = (58 − 50)/4 = 2."],
  "7.8": ["Cho $Y \\sim N(\\mu, \\sigma^2)$ và $\\Phi(1) = 0{,}8413$. Tính $P(Y \\le \\mu - \\sigma)$.", 0.1587, "Chuẩn hóa mốc $\\mu - \\sigma$ cho $z = -1$, nên $\\Phi(-1) = 1 - \\Phi(1) = 0{,}1587$."],
  "7.9": ["Vì sao P(X = 15) = 0 với X ~ Uniform(10, 20)?", ["Một điểm có độ dài bằng 0", "X không thể nhận 15", "Mật độ âm", "Không có kỳ vọng"], "Xác suất là diện tích dưới đường mật độ."],
  "7.10": ["Với $Y \\sim N(50, 4^2)$, lệnh SciPy `norm.cdf(58, loc=50, scale=4)` tính xác suất nào?", ["P(Y ≤ 58)", "P(Y > 58)", "P(Y = 58)", "P(50 ≤ Y ≤ 58)"], "cdf là xác suất tích lũy bên trái."],
  /* W7.3 Giới hạn trung tâm */
  "7.11": ["Đo độc lập $n = 25$ lần, phương sai mỗi lần $\\sigma^2 = 100$. Phương sai của trung bình mẫu $M_{25}$?", 4, "$\\mathrm{Var}(M_n) = \\dfrac{\\sigma^2}{n} = \\dfrac{100}{25} = 4$."],
  "7.12": ["Đo độc lập $n = 25$ lần, độ lệch chuẩn mỗi lần $\\sigma = 10$. Sai số chuẩn $\\mathrm{SE}$ của $M_{25}$?", 2, "$\\mathrm{SE} = \\dfrac{10}{\\sqrt{25}} = 2$."],
  "7.13": ["Theo Chebyshev ($n = 25, \\sigma^2 = 100$), cận trên của $P(|M_{25} - \\mu| \\ge 4)$?", 0.25, "$\\dfrac{\\sigma^2}{n h^2} = \\dfrac{100}{25 \\times 16} = 0{,}25$."],
  "7.14": ["Khi $n \\to \\infty$, theo luật số lớn, trung bình mẫu $M_n$ thế nào?", ["Xác suất lệch khỏi $\\mu$ quá $h > 0$ tiến tới 0", "$M_n$ luôn đúng bằng $\\mu$ từ $n = 30$", "SD một phép đo giảm về 0", "$\\mathrm{Var}(M_n)$ không đổi"], "Hội tụ theo xác suất về kỳ vọng $\\mu$."],
  "7.15": ["$v$ là phương sai 1 phép đo, $n$ là cỡ mẫu. Biểu thức Chebyshev cho $P(|M_n - \\mu| \\ge h)$?", ["`min(1, v/(n*h**2))`", "`min(1, v/h**2)`", "`min(1, v*h**2/n)`", "`min(1, v/(n**2*h**2))`"], "$\\mathrm{Var}(M_n) = \\dfrac{v}{n}$ chia cho $h^2$."],

  /* W8.1 Tần số thực nghiệm */
  "8.1": ["Tám ngày có số lỗi: 0, 0, 1, 1, 2, 2, 3, 7. Trung bình số lỗi mỗi ngày?", 2, "Tổng = 16, chia 8 = 2."],
  "8.2": ["Tám ngày ghi nhận số lỗi lần lượt là: 0, 0, 1, 1, 2, 2, 3, 7. Trung vị số lỗi mỗi ngày là bao nhiêu?", 1.5, "Hai số giữa là 1 và 2 → 1,5."],
  "8.3": ["Tám ngày có số lỗi: 0, 0, 1, 1, 2, 2, 3, 7. Chọn ngẫu nhiên 1 ngày, xác suất có ít nhất 2 lỗi?", 0.5, "Có 4 ngày (2, 2, 3, 7) trong 8 ngày nên $\\dfrac{4}{8} = 0{,}5$."],
  "8.4": ["Tám ngày có số lỗi: 0, 0, 1, 1, 2, 2, 3, 7. Biết ngày đó có lỗi ($> 0$), xác suất có ít nhất 2 lỗi?", 0.6667, "$\\dfrac{4}{6} = \\dfrac{2}{3} \\approx 0{,}6667$."],
  "8.5": ["`f` chứa tần số từ 0 đến 5. Biểu thức `f[3:].sum()/f.sum()` tính gì?", ["Tỷ lệ ngày có ít nhất 3", "Tỷ lệ ngày có đúng 3", "Tỷ lệ ngày dưới 3", "Trung bình"], "`f[3:]` lấy các ô có chỉ số 3, 4, 5."],
  /* W8.2 Cập nhật xác suất */
  "8.6": ["Trong một dây chuyền sản xuất, 10% sản phẩm bị lỗi và 90% sản phẩm đạt chuẩn. Máy kiểm tra báo dương tính với 90% sản phẩm lỗi và báo nhầm (dương giả) với 10% sản phẩm đạt chuẩn. Chọn ngẫu nhiên một sản phẩm, xác suất sản phẩm đó vừa bị lỗi vừa bị máy báo dương tính là bao nhiêu?", 0.09, "$0{,}1 \\times 0{,}9 = 0{,}09$."],
  "8.7": ["Trong dây chuyền trên (10% sản phẩm lỗi, 90% đạt chuẩn), máy kiểm tra báo dương tính với 90% sản phẩm lỗi và 10% sản phẩm đạt chuẩn. Chọn ngẫu nhiên một sản phẩm, xác suất máy báo dương tính là bao nhiêu?", 0.18, "$0{,}1\\times 0{,}9 + 0{,}9\\times 0{,}1 = 0{,}09 + 0{,}09 = 0{,}18$."],
  "8.8": ["Trong dây chuyền có 10% sản phẩm lỗi (máy báo dương với 90% sản phẩm lỗi và 10% sản phẩm đạt chuẩn), giả sử một sản phẩm bị máy báo dương tính. Xác suất sản phẩm đó thực sự bị lỗi là bao nhiêu?", 0.5, "$\\dfrac{0{,}09}{0{,}18} = 0{,}5$."],
  "8.9": ["Khi tỷ lệ bệnh nền giảm mạnh (giữ nguyên độ nhạy/đặc hiệu), xác suất bệnh thật khi dương tính thế nào?", ["Giảm xuống", "Tăng lên", "Không đổi", "Bằng 1"], "Số ca dương giả từ nhóm khỏe chiếm tỷ trọng lớn hơn."],
  "8.10": ["Với tỷ lệ bệnh nền $p$, độ nhạy $s$, tỷ lệ dương giả $f$, đặt `a = p*s`, `b = (1-p)*f`. Biểu thức `a/(a+b)` tính gì?", ["PPV: xác suất thật sự bệnh khi dương tính", "Độ nhạy của xét nghiệm", "Tỷ lệ dương giả trên nhóm khỏe", "Tỷ lệ âm giả trên nhóm bệnh"], "Tử số là dương thật, mẫu số là tổng dương."],
  /* W8.3 Lợi nhuận nhiều lần bán */
  "8.11": ["Bán 1 máy lãi 2 triệu (xác suất 0,8) hoặc lỗ 3 triệu (xác suất 0,2). Kỳ vọng lợi nhuận 1 máy (triệu)?", 1, "$2\\times 0{,}8 + (-3)\\times 0{,}2 = 1{,}6 - 0{,}6 = 1$."],
  "8.12": ["Bán 1 máy lãi 2 triệu (xác suất 0,8) hoặc lỗ 3 triệu (xác suất 0,2), biết $E(X) = 1$. Tính phương sai $\\mathrm{Var}(X)$.", 4, "$(2-1)^2\\times 0{,}8 + (-3-1)^2\\times 0{,}2 = 0{,}8 + 3{,}2 = 4$."],
  "8.13": ["Bán 25 máy độc lập giống nhau, mỗi máy có phương sai lợi nhuận $\\mathrm{Var}(X) = 4$. Độ lệch chuẩn tổng lợi nhuận $S$?", 10, "$\\mathrm{Var}(S) = 25\\times 4 = 100 \\Rightarrow \\mathrm{SD}(S) = \\sqrt{100} = 10$."],
  "8.14": ["Nếu các máy cùng lỗi theo lô (mất độc lập), công thức nào sai trước tiên?", ["Phép cộng phương sai", "Tính tuyến tính kỳ vọng", "Biểu diễn S theo số máy lỗi", "Định nghĩa biến X"], "Kỳ vọng luôn cộng được; phương sai cần độc lập."],
  "8.15": ["Bán 25 máy (đạt lãi 2, hỏng lỗ 3 với xác suất 0,2 nên tổng lãi $S = 50 - 5K$). Với `K = rng.binomial(25, 0.2, size=10000)`, lệnh `((50-5*K)<40).mean()` ước lượng gì?", ["Xác suất tổng lợi nhuận dưới 40", "Lợi nhuận trung bình mỗi đợt", "Số máy lỗi kỳ vọng mỗi đợt", "Xác suất có đúng 40 máy lỗi"], "Tỷ lệ mô phỏng thỏa điều kiện $S < 40$."],

  /* W9.1 Khoảng t */
  "9.1": ["Khoảng t 95% cho μ là (10; 14). Trung bình mẫu bằng?", 12, "(10 + 14)/2 = 12."],
  "9.2": ["Khoảng t 95% là (10; 14). Biên sai số ME?", 2, "(14 − 10)/2 = 2."],
  "9.3": ["Mẫu có $n = 16, s = 8, t^* = 2$. Tính biên sai số $\\mathrm{ME}$.", 4, "$t^* \\cdot \\dfrac{s}{\\sqrt{n}} = 2 \\times \\dfrac{8}{4} = 4$."],
  "9.4": ["Vì sao dùng phân phối t thay vì chuẩn tắc z cho khoảng tin cậy trung bình?", ["Chưa biết σ tổng thể, phải ước lượng bằng s", "Cỡ mẫu lớn", "Dữ liệu không đối xứng", "Trung bình bằng 0"], "Ước lượng σ bằng s làm đuôi phân phối dày hơn."],
  "9.5": ["Với n = 20, bậc tự do của khoảng tin cậy t một mẫu là?", ["19", "20", "18", "21"], "df = n − 1 = 19."],
  /* W9.2 Khoảng cho tỉ lệ */
  "9.6": ["Trong 400 người độc lập, 100 người chọn Có. Tỉ lệ mẫu $\\hat{p}$?", 0.25, "$\\dfrac{100}{400} = 0{,}25$."],
  "9.7": ["Với $\\hat{p} = 0{,}5$ và $n = 100$. Sai số chuẩn ước lượng $\\mathrm{SE}$?", 0.05, "$\\sqrt{\\dfrac{0{,}25}{100}} = 0{,}05$."],
  "9.8": ["Nếu khoảng tin cậy 95% cho $p$ là $[0{,}20;\\, 0{,}30]$, cận dưới khoảng tin cậy cho $1 - p$ là?", 0.7, "$\\mathrm{CI}(1 - p) = [1 - 0{,}30;\\, 1 - 0{,}20] = [0{,}70;\\, 0{,}80]$."],
  "9.9": ["Với $n = 40$ và $\\hat{p} = 0{,}1$, điều kiện xấp xỉ chuẩn ($n\\hat{p} \\ge 10$) có đạt không?", ["Không đạt vì $n\\hat{p} = 4 < 10$", "Đạt vì $n > 30$", "Đạt vì $\\hat{p} > 0$", "Chưa biết"], "Cần cả $n\\hat{p} \\ge 10$ và $n(1-\\hat{p}) \\ge 10$."],
  "9.10": ["Tại sao dùng `np.ceil` khi tính cỡ mẫu tối thiểu từ biên sai số?", ["Để cỡ mẫu nguyên bảo đảm biên sai số $\\le$ yêu cầu", "Để đạt đúng 100% độ phủ", "Để $z^*$ thành số nguyên", "Để làm tròn $\\hat{p}$"], "Làm tròn xuống sẽ khiến biên sai số vượt ngưỡng."],
  /* W9.3 Mức tin cậy */
  "9.11": ["Khoảng 95% đối xứng là (40; 60). Trung bình mẫu?", 50, "$(40+60)/2 = 50$."],
  "9.12": ["Khoảng 95% là (40; 60). Độ rộng toàn khoảng?", 20, "$60 - 40 = 20$."],
  "9.13": ["Giữ nguyên mức tin cậy và $\\hat{p}$, muốn giảm biên sai số đi 1 nửa thì cỡ mẫu $n$ phải nhân mấy?", 4, "$\\mathrm{ME}$ tỷ lệ nghịch với $\\sqrt{n}$ → giảm 2 lần cần $n \\times 4$."],
  "9.14": ["Mức tin cậy 95% mang nghĩa đúng nào?", ["Trong rất nhiều mẫu, khoảng 95% các khoảng tạo ra chứa tham số thật", "95% cá thể nằm trong khoảng", "Tham số thật chạy trong khoảng", "Mọi khoảng đều chứa $\\mu$"], "Độ tin cậy gắn với quy trình lấy mẫu lặp lại."],
  "9.15": ["Giữ $n$ và $\\hat{p}$, tăng mức tin cậy từ 95% lên 99% thì đại lượng nào đổi?", ["Biên sai số $\\mathrm{ME}$ tăng", "Sai số chuẩn $\\mathrm{SE}$ tăng", "$\\hat{p}$ tăng", "Không có gì đổi"], "$z^*$ tăng làm $\\mathrm{ME} = z^*\\cdot \\mathrm{SE}$ tăng, $\\mathrm{SE}$ không đổi."],

  /* W10.1 Mẫu bootstrap */
  "10.1": ["Mẫu gốc có 3 phần tử (2, 2, 5). Có bao nhiêu dãy bootstrap có thứ tự gồm 3 lượt?", 27, "3³ = 27 dãy."],
  "10.2": ["Từ mẫu gốc (2, 2, 5), xác suất rút trúng vị trí mang giá trị 5 trong 1 lượt là?", 0.3333, "1/3 ≈ 0,3333."],
  "10.3": ["Từ mẫu gốc (2, 2, 5), xác suất cả 3 lượt đều KHÔNG rút trúng số 5?", 0.2963, "(2/3)³ = 8/27 ≈ 0,2963."],
  "10.4": ["Kỳ vọng của trung bình bootstrap luôn bằng đại lượng nào?", ["Trung bình mẫu gốc", "Trung vị tổng thể", "0", "Phương sai mẫu"], "Vì mỗi vị trí có xác suất chọn như nhau 1/n."],
  "10.5": ["r có shape (500, 3) với mỗi hàng là 1 mẫu bootstrap. Lệnh lấy 500 trung bình bootstrap?", ["r.mean(axis=1)", "r.mean(axis=0)", "r.mean()", "r.sum(axis=1)"], "axis=1 lấy trung bình dọc theo từng hàng."],
  /* W10.2 Khoảng bootstrap */
  "10.6": ["Độ lệch chuẩn của 1.000 trung bình bootstrap là 1,5. Sai số chuẩn bootstrap SE bằng?", 1.5, "SE bootstrap chính là SD của các thống kê bootstrap."],
  "10.7": ["Khoảng phân vị bootstrap 95% có 2 đầu mút 3,2 và 6,8. Độ rộng khoảng?", 3.6, "6,8 − 3,2 = 3,6."],
  "10.8": ["Với ước lượng gốc 10 và SE bootstrap = 2, cận dưới của khoảng xấp xỉ chuẩn (±2·SE)?", 6, "10 − 2×2 = 6."],
  "10.9": ["Dữ liệu gồm 5 máy độc lập, mỗi máy đo 3 lượt lặp. Khi tạo mẫu bootstrap nên rút thế nào?", ["Rút 5 máy có hoàn lại, giữ đủ 3 lượt mỗi máy", "Rút 15 lượt lẻ có hoàn lại", "Rút 5 máy không hoàn lại", "Bỏ bớt 2 lượt mỗi máy"], "Bảo toàn cấu trúc phụ thuộc trong cùng máy."],
  "10.10": ["med chứa các trung vị bootstrap. Lệnh lấy khoảng phân vị 95%?", ["np.quantile(med, [0.025, 0.975])", "np.quantile(med, [0.05, 0.95])", "np.mean(med)", "np.std(med)"], "Cắt 2,5% mỗi đuôi."],
  /* W10.3 Kiểm định chính xác */
  "10.11": ["Kiểm tra đồng xu có thiên ngửa (p > 0,5) hay không. Đối thuyết H₁ là?", ["p > 0,5", "p ≠ 0,5", "p < 0,5", "p = 0,5"], "Câu hỏi đặt trước chỉ theo hướng lớn hơn."],
  "10.12": ["Với n = 10 và H₀: p = 0,5, số mặt ngửa kỳ vọng dưới H₀ là?", 5, "E(X) = np = 10 × 0,5 = 5."],
  "10.13": ["Nếu p-value = 0,006 và mức ý nghĩa α = 0,01 thì quyết định là?", ["Bác bỏ H₀", "Chưa bác bỏ H₀", "Chứng minh H₀ sai 100%", "Đổi α"], "p-value ≤ α nên bác bỏ H₀."],
  "10.14": ["Phát biểu đúng về giá trị p một phía?", ["Xác suất ra kết quả cực đoan ít nhất như quan sát nếu H₀ đúng", "Xác suất H₀ đúng sau thí nghiệm", "Xác suất lỗi ở lần lặp sau", "1 − α"], "Luôn đặt điều kiện dưới giả thuyết không H₀."],
  "10.15": ["X = binom(20, 0.5). Quan sát 16 mặt ngửa. Lệnh tính P(X ≥ 16)?", ["X.sf(15)", "X.sf(16)", "X.pmf(16)", "X.cdf(15)"], "sf(15) = P(X > 15) = P(X ≥ 16)."],
});

/* ==================== TUẦN 11–15 ==================== */
Object.assign(window.XSTK_SIMILAR, {
  /* W11.1 Kiểm định trung bình */
  "11.1": ["Muốn kiểm tra thời gian xử lý trung bình có thấp hơn 40 giây không. Đối thuyết H₁?", ["μ < 40", "μ > 40", "μ ≠ 40", "μ = 40"], "Theo đúng hướng câu hỏi 'thấp hơn 40'."],
  "11.2": ["Mẫu $n = 16$, $\\bar{x} = 46$, $s = 8$, kiểm định $H_0: \\mu = 40$. Tính thống kê $t$.", 3, "$t = \\dfrac{46 - 40}{8 / \\sqrt{16}} = \\dfrac{6}{2} = 3$."],
  "11.3": ["Trong kiểm định $t$ cho một trung bình tổng thể với cỡ mẫu $n = 16$, số bậc tự do $\\mathrm{df}$ bằng mấy?", 15, "df = n − 1 = 15."],
  "11.4": ["Kiểm định đuôi phải ($H_1: \\mu > \\mu_0$) hoặc hai phía với $t = 1{,}9$; ngưỡng 1 phía là $1{,}753$, hai phía là $2{,}131$ ở mức 5%. Kết luận?", ["Bác bỏ 1 phía, chưa bác bỏ 2 phía", "Bác bỏ cả hai", "Chưa bác bỏ cả hai", "Chỉ bác bỏ 2 phía"], "$1{,}753 < 1{,}9 < 2{,}131$."],
  "11.5": ["T > 0 là thống kê t, dfree là bậc tự do. Lệnh tính p-value kiểm định 1 phía '>'?", ["t.sf(T, dfree)", "2*t.sf(T, dfree)", "t.cdf(T, dfree)", "norm.sf(T)"], "sf cho xác suất đuôi phải P(t > T)."],
  /* W11.2 Kiểm định một tỉ lệ */
  "11.6": ["Kiểm định $H_0: p = 0{,}5$ với $n = 100$ và $k = 60$ thành công. Tính $\\hat{p}$.", 0.6, "$\\dfrac{60}{100} = 0{,}6$."],
  "11.7": ["Với $p_0 = 0{,}5$ và $n = 100$, sai số chuẩn theo $H_0$ là?", 0.05, "$\\sqrt{\\dfrac{0{,}5 \\times 0{,}5}{100}} = 0{,}05$."],
  "11.8": ["Với $\\hat{p} = 0{,}6$, $p_0 = 0{,}5$ và $\\mathrm{SE}_0 = 0{,}05$. Tính thống kê $z$.", 2, "$\\dfrac{0{,}6 - 0{,}5}{0{,}05} = 2$."],
  "11.9": ["Nếu z = 1,2 < 1,645 (mức 5%, 1 phía >), kết luận nào đúng?", ["Bằng chứng chưa đủ để kết luận p > p₀", "p chắc chắn nhỏ hơn p₀", "p chắc chắn bằng p₀", "Bác bỏ H₀"], "Không bác bỏ H₀ không chứng minh H₀ đúng."],
  "11.10": ["Công thức đúng tính thống kê z kiểm định một tỉ lệ?", ["(p_hat-p0)/np.sqrt(p0*(1-p0)/n)", "(p_hat-p0)/np.sqrt(p_hat*(1-p_hat)/n)", "(p0-p_hat)/(p0*(1-p0))", "(p_hat-p0)/n"], "Dùng SE theo p₀ dưới giả thuyết không."],
  /* W11.3 Sai lầm và lực kiểm định */
  "11.11": ["Nếu xác suất sai lầm loại II là β = 0,15, lực kiểm định bằng?", 0.85, "Power = 1 − β = 1 − 0,15 = 0,85."],
  "11.12": ["Trong 500 ca bình thường với tỷ lệ báo động giả α = 0,04, số báo động giả kỳ vọng?", 20, "500 × 0,04 = 20."],
  "11.13": ["Trong 200 ca lỗi với lực kiểm định 0,90, số ca lỗi bị bỏ sót kỳ vọng?", 20, "200 × (1 − 0,90) = 20."],
  "11.14": ["Lực kiểm định 90% có nghĩa là gì?", ["Trong các ca lỗi thật, xác suất phát hiện là 90%", "90% báo động là lỗi thật", "90% mọi ca đều phân loại đúng", "α = 90%"], "Lực = P(bác bỏ H₀ | H₀ sai)."],
  "11.15": ["fp là số báo động giả, fn là số bỏ sót. Mỗi báo động giả tốn 2, bỏ sót tốn 10. Tổng tổn thất?", ["2*fp + 10*fn", "10*fp + 2*fn", "fp + fn", "fp / fn"], "Nhân từng loại lỗi với chi phí tương ứng rồi cộng."],

  /* W12.1 Kết quả tiềm năng */
  "12.1": ["Cá thể có Y(1) = 75, Y(0) = 69, được gán Z = 0. Điểm quan sát được là?", 69, "Khi Z = 0 chỉ quan sát được Y(0) = 69."],
  "12.2": ["Một cá thể có kết quả tiềm năng $Y(1) = 75$ (nhận can thiệp) và $Y(0) = 69$ (đối chứng). Tính tác động cá thể $\\tau = Y(1) - Y(0)$.", 6, "75 − 69 = 6."],
  "12.3": ["Nhóm Z = 1 (3 người) có ATT = 4; nhóm Z = 0 (2 người) có ATC = 9. Tính ATE.", 6, "(3×4 + 2×9)/5 = 30/5 = 6."],
  "12.4": ["Nếu ATE = +5, điều nào vẫn có thể xảy ra?", ["Một số cá thể có tác động âm", "Mọi cá thể đều tăng đúng 5", "Không ai giảm điểm", "Chênh lệch quan sát luôn bằng 5"], "ATE chỉ là trung bình trên toàn bộ cá thể."],
  "12.5": ["Đặt `tau = Y1 - Y0` là mảng tác động cá thể và `Z` là chỉ báo nhận can thiệp (`1` hoặc `0`). Biểu thức `tau[Z == 0].mean()` tính đại lượng nào?", ["ATC", "ATT", "ATE", "Chênh lệch quan sát"], "Trung bình τ trên nhóm đối chứng Z = 0."],
  /* W12.2 Giả định nhân quả */
  "12.6": ["Học sinh giỏi tự chọn lớp mới còn yếu tự chọn lớp cũ; năng lực nền không đo. Giả định nào vi phạm?", ["Ignorability", "SUTVA", "Positivity", "Cả ba đều thỏa"], "Biến nhiễu ẩn ảnh hưởng đồng thời tới lựa chọn và điểm số (vi phạm không nhiễu có điều kiện)."],
  "12.7": ["Quy định bắt buộc 100% lớp năm nhất dùng cách mới. Giả định nào bị vi phạm?", ["Positivity", "SUTVA", "Ignorability", "Tính tuyến tính"], "Xác suất vào nhóm cũ bằng 0 (vi phạm điều kiện chồng lấn)."],
  "12.8": ["Nhóm điều trị chia sẻ bí kíp học sang nhóm đối chứng. Giả định nào bị đe dọa?", ["SUTVA", "Positivity", "Cỡ mẫu lớn", "Hiệu lực bên ngoài"], "Xử lý của người này lây sang kết quả người kia."],
  "12.9": ["Một tầng mẫu nhỏ gồm 3 người tình cờ đều chọn nhóm A. Có kết luận tổng thể vi phạm positivity không?", ["Không, cần biết cơ chế phân bổ trong tổng thể", "Có, chắc chắn vi phạm", "Đã chứng minh SUTVA", "Đã hết nhiễu"], "Ngẫu nhiên mẫu nhỏ có thể khuyết 1 nhóm dù xác suất > 0."],
  "12.10": ["Lệnh `pd.crosstab(df[\"tang\"], df[\"phuong_phap\"])` dùng để kiểm tra nhanh điều gì trong dữ liệu mẫu?", ["Có chồng lấn trong từng tầng mẫu không", "SUTVA đúng tuyệt đối", "Không còn biến nhiễu ẩn", "ATE bằng 0"], "Cho biết số lượng mỗi phương pháp trong từng tầng."],
  /* W12.3 Thiết kế bắt chéo */
  "12.11": ["Có 30 người tham gia thí nghiệm bắt chéo, mỗi người thử cả 2 cách. Có bao nhiêu cặp quan sát?", 30, "Mỗi người tạo 1 cặp đo (cách 1, cách 2)."],
  "12.12": ["Một người hoàn thành cách mới trong 14 giây và cách cũ trong 18 giây. Hiệu mới trừ cũ?", -4, "14 − 18 = −4 giây."],
  "12.13": ["Chia đều ngẫu nhiên 30 người cho 2 thứ tự thử. Mỗi thứ tự có mấy người?", 15, "30 / 2 = 15."],
  "12.14": ["Vì sao cần ngẫu nhiên hóa thứ tự thử trong thiết kế bắt chéo?", ["Tránh lẫn tác động phương pháp với mệt mỏi/quen tay", "Tăng số lượng người tham gia", "Bỏ được đối chứng", "Đảm bảo p < 0,05"], "Cân bằng hiệu ứng thứ tự giữa hai nhóm."],
  "12.15": ["Mảng `ids` chứa 30 mã cá thể khác nhau. Lệnh `rng.choice(ids, size=15, replace=False)` trả về kết quả nào?", ["15 mã ngẫu nhiên không trùng", "30 mã", "15 mã có thể lặp", "15 mã đầu tiên"], "replace=False chọn không hoàn lại."],

  /* W13.1 Hai loại ngẫu nhiên */
  "13.1": ["6 lớp được chia đều ngẫu nhiên vào nhóm mới và cũ. Mỗi nhóm mấy lớp?", 3, "6 / 2 = 3 lớp."],
  "13.2": ["Gán phương pháp ngẫu nhiên ở cấp lớp (8 lớp, mỗi lớp 25 SV). Số đơn vị phân bổ là?", 8, "Đơn vị phân bổ là lớp, không phải sinh viên."],
  "13.3": ["Muốn tăng số đơn vị phân bổ trong thí nghiệm cấp lớp, phải làm gì?", ["Thêm lớp mới và gán ngẫu nhiên ở cấp lớp", "Thêm sinh viên vào lớp cũ", "Đo thêm 1 bài kiểm tra", "Bỏ bớt câu hỏi"], "Gán theo cụm thì cỡ mẫu phân bổ là số cụm."],
  "13.4": ["Thiết kế tuyển tình nguyện rồi gán ngẫu nhiên có điểm mạnh chính nào?", ["Hiệu lực nội tại trong mẫu", "Hiệu lực bên ngoài toàn quốc", "Không cần nhóm đối chứng", "Loại hết sai số ngẫu nhiên"], "Gán ngẫu nhiên giúp suy luận nhân quả trong mẫu; tuyển tình nguyện hạn chế suy rộng."],
  "13.5": ["`df` có 1 hàng mỗi sinh viên. `df[\"ma_lop\"].nunique()` trả về?", ["Số lớp được phân bổ", "Tổng số sinh viên", "Sĩ số trung bình lớp", "Số phương pháp thử"], "`nunique` đếm số giá trị phân biệt của `ma_lop` (số đơn vị phân bổ)."],
  /* W13.2 Chồng lấn theo tuổi */
  "13.6": ["Tầng trẻ: mới 90%, cũ 80%. Chênh lệch mới trừ cũ trong tầng trẻ (điểm %)?", 10, "90 − 80 = 10 điểm phần trăm."],
  "13.7": ["Nhóm mới có 40 trẻ và 60 già. Tỷ lệ người trẻ trong nhóm mới?", 0.4, "40 / (40 + 60) = 0,4."],
  "13.8": ["Chuẩn hóa với cơ cấu 50% trẻ (hiệu quả 80%), 50% già (hiệu quả 40%). Tỷ lệ chuẩn hóa?", 0.6, "0,5×0,8 + 0,5×0,4 = 0,6."],
  "13.9": ["Hai nhóm có mặt ở mọi tầng tuổi nhưng vẫn là nghiên cứu quan sát. Điều gì đúng?", ["So sánh được trong tầng nhưng vẫn có thể còn biến nhiễu khác", "Đã hết mọi nhiễu", "Cơ cấu tuổi chắc chắn giống hệt", "Đã gán ngẫu nhiên"], "Chồng lấn chưa bảo đảm không nhiễu ẩn."],
  "13.10": ["Đặt `g = df.groupby(\"dieu_tri\")` với cột `v` là số ca khỏi bệnh và `n` là tổng số người ở từng tầng. Công thức nào tính đúng tỷ lệ khỏi bệnh thô của mỗi nhóm điều trị?", ["g[\"v\"].sum()/g[\"n\"].sum()", "(df.v/df.n).mean()", "g[\"n\"].sum()/g[\"v\"].sum()", "g[\"v\"].mean()"], "Cộng tử chia cộng mẫu theo đúng trọng số."],
  /* W13.3 Thí nghiệm phân khối */
  "13.11": ["Khối cao có hiệu mới − cũ là 4; khối thấp là 8. Có 50% sinh viên mỗi khối. ATE?", 6, "0,5×4 + 0,5×8 = 6."],
  "13.12": ["Khối cao (20% quần thể) có τ = 5; khối thấp (80%) có τ = 10. ATE cho quần thể đích?", 9, "0,2×5 + 0,8×10 = 1 + 8 = 9."],
  "13.13": ["Với khối cao τ = 4 (2 lớp) và khối thấp τ = 6 (8 lớp), trung bình không trọng số là?", 5, "(4 + 6)/2 = 5."],
  "13.14": ["Vì sao ATE theo cơ cấu mẫu và ATE trên quần thể mới khác nhau?", ["Tác động khác nhau giữa các khối và cơ cấu khối thay đổi", "Cần nhân đôi sĩ số", "Do lỗi làm tròn", "Hai khối luôn cùng tác động"], "Trọng số mới đặt lên hai giá trị τ khác nhau."],
  "13.15": ["Lệnh NumPy `np.average([a, b], weights=[7, 3])` đang tính trung bình có trọng số cho quần thể có cơ cấu nào?", ["70% khối 1 và 30% khối 2", "50% khối 1 và 50% khối 2", "Chỉ khối 1", "Chỉ khối 2"], "Trọng số chuẩn hóa 7/(7+3) và 3/(7+3)."],
  /* W13.4 Thử nghiệm A và B */
  "13.16": ["A chuyển đổi 50/1000 (5%), B chuyển đổi 80/1000 (8%). B hơn A bao nhiêu điểm %?", 3, "8% − 5% = 3 điểm phần trăm."],
  "13.17": ["Trong thử nghiệm A/B, giao diện A chuyển đổi 50/1.000 (5%) và giao diện B chuyển đổi 80/1.000 (8%). Mức tăng tương đối của B so với A là bao nhiêu phần trăm (%)?", 60, "(8 − 5)/5 = 0,6 = 60%."],
  "13.18": ["Thử nghiệm A/B: A chuyển đổi 50/1000, B chuyển đổi 80/1000. Tỷ lệ gộp $\\hat{p}$ dưới $H_0: p_A = p_B$?", 0.065, "$\\dfrac{50 + 80}{1000 + 1000} = \\dfrac{130}{2000} = 0{,}065$."],
  "13.19": ["Trong thử nghiệm A/B tỷ lệ chuyển đổi hai giao diện, $z = 2{,}6$ vượt ngưỡng hai phía $1{,}96$ (mức 5%). Kết luận nào phù hợp?", ["Có bằng chứng hai giao diện có tỷ lệ chuyển đổi khác nhau", "Doanh thu toàn công ty chắc chắn tăng 60%", "Mọi người dùng đều thích giao diện B hơn", "Chưa đủ bằng chứng bác bỏ giả thuyết không"], "Chỉ suy luận trên biến đã đo trong thử nghiệm."],
  "13.20": ["Đặt `k = np.array([50, 80])` và `n = np.array([1000, 1000])`. Biểu thức `100*np.diff(k/n)[0]` trả về giá trị nào?", ["3 (điểm phần trăm)", "60 (%)", "0,03", "0,065"], "np.diff lấy phần tử sau trừ trước."],
  /* W13.5 Thuần tập và bệnh–chứng */
  "13.21": ["Theo dõi 2 nhóm phơi nhiễm/không phơi nhiễm để đếm ca mắc mới. Đây là thiết kế?", ["Thuần tập", "Bệnh–chứng", "Cắt ngang", "Thử nghiệm mù đôi"], "Đi từ phơi nhiễm theo thời gian tới kết quả bệnh."],
  "13.22": ["Nhóm phơi nhiễm mắc 30/100, nhóm không phơi nhiễm mắc 15/100. Tỷ số nguy cơ RR?", 2, "(0,30) / (0,15) = 2."],
  "13.23": ["Bảng bệnh–chứng: ca bệnh (a=20 phơi, b=10 không), chứng (c=10 phơi, d=20 không). Tính OR.", 4, "OR = (20×20)/(10×10) = 400/100 = 4."],
  "13.24": ["Nếu nhân đôi số người chứng ở cả hai mức phơi nhiễm, giá trị OR thay đổi thế nào?", ["Không đổi", "Tăng gấp đôi", "Giảm một nửa", "Bằng 1"], "Hệ số 2 ở tử và mẫu tự triệt tiêu."],
  "13.25": ["Bảng bệnh–chứng có `case = [a, b]` (phơi, không phơi) và `ctrl = [c, d]` (phơi, không phơi). Công thức tính OR?", ["`(case[0]*ctrl[1])/(case[1]*ctrl[0])`", "`(case[0]/sum(case))/(ctrl[0]/sum(ctrl))`", "`(case[1]*ctrl[0])/(case[0]*ctrl[1])`", "`(case[0]+ctrl[0])/(case[1]+ctrl[1])`"], "Tích chéo $\\mathrm{OR} = \\dfrac{ad}{bc}$."],

  /* W14.1 Kiểm định tương quan */
  "14.1": ["Kiểm định t cho hệ số tương quan Pearson với n = 18 cặp độc lập. Bậc tự do?", 16, "df = n − 2 = 18 − 2 = 16."],
  "14.2": ["Bảng tần số có 4 hàng, tổng tần số f là 20 người. Cỡ mẫu n dùng trong kiểm định t là?", 20, "n là tổng số cá nhân, không phải số hàng bảng."],
  "14.3": ["Cho $n = 11$ và $r = 0{,}6$ ($r^2 = 0{,}36$, $1 - r^2 = 0{,}64$). Tính thống kê $t$.", 2.25, "$t = 0{,}6 \\sqrt{\\dfrac{9}{0{,}64}} = 0{,}6 \\times \\dfrac{3}{0{,}8} = 2{,}25$."],
  "14.4": ["Nếu bác bỏ H₀: ρ = 0 ở mức 5%, kết luận nào đúng?", ["Có bằng chứng liên hệ tuyến tính trong tổng thể", "X gây ra Y", "Dự đoán chính xác từng người", "r = 1"], "Kiểm định tương quan không chứng minh nhân quả."],
  "14.5": ["`idx = df.index.repeat(df[\"f\"])` kết hợp `df.loc[idx, [\"x\",\"y\"]].corr()` dùng để làm gì?", ["Khôi phục từng cá nhân từ bảng tần số trước khi tính r", "Xóa dòng trùng", "Tính tương quan giữa x và tần số f", "Chuẩn hóa y"], "Đảm bảo mỗi cá nhân có trọng số đúng."],
  /* W14.2 Hệ số xác định */
  "14.6": ["Mô hình có RSS = 40 và TSS = 200. Tính R².", 0.8, "R² = 1 − 40/200 = 0,8."],
  "14.7": ["Nếu dùng dự đoán hằng bằng trung bình $\\bar{y}$ cho mọi quan sát thì $R^2$ bằng?", 0, "Khi đó $\\mathrm{RSS} = \\mathrm{TSS}$ nên $R^2 = 0$."],
  "14.8": ["Đổi đơn vị y từ mét sang centimet (nhân 100), RSS nhân lên bao nhiêu lần?", 10000, "Bình phương hệ số tỷ lệ: 100² = 10.000."],
  "14.9": ["Cùng dữ liệu, mô hình A có R² = 0,85 và B có R² = 0,70. Chắc chắn điều gì?", ["A có RSS nhỏ hơn B trên bộ dữ liệu này", "A phát hiện nhân quả", "A luôn tốt hơn trên dữ liệu mới", "A có ít tham số hơn"], "Cùng TSS nên R² cao hơn ⇔ RSS nhỏ hơn."],
  "14.10": ["Biểu thức `1 - ((y-pred)**2).sum()/((y-y.mean())**2).sum()` tính?", ["$R^2$", "RSE", "RSS", "Pearson r"], "$1 - \\dfrac{\\mathrm{RSS}}{\\mathrm{TSS}}$."],
  /* W14.3 Sai số chuẩn phần dư */
  "14.11": ["Hồi quy đơn có chặn: $n = 27$, $\\mathrm{RSS} = 100$. Tính $\\mathrm{RSE}$.", 2, "$\\mathrm{RSE} = \\sqrt{\\dfrac{100}{27 - 2}} = \\sqrt{4} = 2$."],
  "14.12": ["Hồi quy đơn có chặn: nếu $n = 18$ và $\\mathrm{RSE} = 3$, khôi phục lại giá trị $\\mathrm{RSS}$.", 144, "$\\mathrm{RSS} = \\mathrm{RSE}^2 \\times (n - 2) = 9 \\times 16 = 144$."],
  "14.13": ["Hai hồi quy đơn có chặn: mẫu A ($n = 32, \\mathrm{RSS} = 120$) và mẫu B ($n = 12, \\mathrm{RSS} = 90$). Mẫu nào có $\\mathrm{RSE}$ lớn hơn?", ["B", "A", "Bằng nhau", "Không tính được"], "A: $\\sqrt{\\dfrac{120}{30}} = 2$; B: $\\sqrt{\\dfrac{90}{10}} = 3 > 2$."],
  "14.14": ["Cùng R² giữa hai mẫu khác nhau có bảo đảm cùng RSE không?", ["Không, RSE phụ thuộc quy mô sai số và bậc tự do", "Có nếu đều hồi quy đơn", "Có nếu cùng đơn vị", "Luôn bằng nhau"], "R² là tỷ lệ không đơn vị, RSE có đơn vị gốc."],
  "14.15": ["nu = n - 2. Công thức tính RSE từ mảng rss và nu?", ["np.sqrt(rss/nu)", "rss/nu", "np.sqrt(rss/n)", "1-rss/nu"], "Chia RSS cho bậc tự do n−2 rồi lấy căn."],

  /* W15.1 Quá khớp */
  "15.1": ["RMSE ngoài mẫu cho bậc 1, 2, 4, 8 lần lượt là 0,90; 0,50; 0,30; 1,50. Nên chọn bậc nào?", 4, "Bậc 4 có RMSE ngoài mẫu thấp nhất (0,30)."],
  "15.2": ["Bậc 8 có RMSE ngoài mẫu 1,50 và RMSE huấn luyện 0,10. Chênh lệch?", 1.4, "1,50 − 0,10 = 1,40."],
  "15.3": ["Tập ngoài mẫu có n = 100 quan sát và RMSE = 0,4. Tổng bình phương sai số RSS?", 16, "RSS = n × RMSE² = 100 × 0,16 = 16."],
  "15.4": ["Khi tăng bậc đa thức, dấu hiệu nào cảnh báo bắt đầu quá khớp?", ["RMSE huấn luyện giảm nhưng RMSE ngoài mẫu tăng", "Cả hai cùng tăng", "Cả hai cùng giảm", "Hai giá trị bằng 0"], "Mô hình bắt đầu học thuộc nhiễu của tập huấn luyện."],
  "15.5": ["Đặt `bac = np.array([1, 2, 4, 8])` và `loi = np.array([0.9, 0.5, 0.3, 1.5])`. Biểu thức `bac[loi.argmin()]` trả về giá trị nào?", ["4", "0,3", "8", "1"], "argmin() trả vị trí có lỗi nhỏ nhất (index 2 → bậc 4)."],
  /* W15.2 Hồi quy logistic */
  "15.6": ["Mô hình logistic có log-odds η = 0 tại x = 20. Xác suất dự đoán tại x = 20?", 0.5, "1/(1 + exp(0)) = 1/2 = 0,5."],
  "15.7": ["Hệ số của x là 0,5. Khi x tăng thêm 2, odds nhân lên với exp(1) ≈ 2,72 lần. Nếu odds ban đầu là 1, odds mới là?", 2.72, "1 × exp(0,5 × 2) = exp(1) ≈ 2,72."],
  "15.8": ["Log-odds η = −2 + 0,5x. Cho ln(3) ≈ 1,10. Tìm x nguyên nhỏ nhất để p ≥ 0,75 (η ≥ ln 3).", 7, "−2 + 0,5x ≥ 1,10 → x ≥ 6,2 → chọn 7."],
  "15.9": ["Hệ số b = 0,08 trong hồi quy logistic diễn giải đúng là?", ["Mỗi đơn vị x làm log-odds tăng 0,08 và nhân odds với exp(0,08)", "Tăng xác suất thêm 8 điểm %", "Cộng thêm 0,08 vào odds", "Xác suất nhân 0,08"], "Logistic tuyến tính trên thang log-odds."],
  "15.10": ["`eta` là log-odds. Biểu thức sigmoid đúng trong NumPy?", ["`1/(1+np.exp(-eta))`", "`1/(1+np.exp(eta))`", "`np.exp(eta)`", "`np.log(eta)`"], "$p = \\dfrac{1}{1 + e^{-\\eta}}$."],
  /* W15.3 Ngưỡng phân loại */
  "15.11": ["p = [0,1; 0,45; 0,55; 0,9], gán 1 khi p ≥ 0,5. Dãy nhãn dự đoán?", ["0 0 1 1", "0 1 1 1", "1 1 1 1", "0 0 0 1"], "0,1 và 0,45 < 0,5 → 0; 0,55 và 0,9 ≥ 0,5 → 1."],
  "15.12": ["Nhãn thật [0, 1, 0, 1], dự đoán [0, 0, 1, 1]. Có mấy giao dịch phân loại sai?", 2, "Sai ở vị trí 2 (FN) và vị trí 3 (FP)."],
  "15.13": ["Với FP = 1 (tốn 2) và FN = 1 (tốn 10), tổng tổn thất?", 12, "1×2 + 1×10 = 12."],
  "15.14": ["Khi hạ ngưỡng phân loại trên cùng tập dữ liệu, điều gì LUÔN đúng?", ["Số mẫu được gán lớp 1 không giảm", "Precision luôn tăng", "Tổng tổn thất luôn giảm", "FP luôn giảm"], "Mọi mẫu đã ≥ ngưỡng cũ đều tiếp tục ≥ ngưỡng mới."],
  "15.15": ["Với `p` là mảng xác suất dự đoán, `y` là nhãn thật (0 hoặc 1), đặt `nhan = p >= 0.4`. Biểu thức `((nhan == 1) & (y == 0)).sum()` đếm gì?", ["Số dương tính giả (FP)", "Số âm tính giả (FN)", "Số dương tính thật (TP)", "Tổng số mẫu sai"], "Dự đoán 1 nhưng nhãn thật là 0."],
});
