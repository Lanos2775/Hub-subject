// MAT1052 · Mỗi dạng có năm ý a–e, theo thứ tự trong giới hạn cuối kỳ.
// Mỗi dòng gồm đề, đáp số hoặc phương án đúng trước, rồi các bước giải.
// Giữ số dạng ổn định để bảo toàn tiến độ và liên kết giữa các câu.
window.XSTK_PORTAL = [
  {
    week: 1, topic: 1, title: "Phép đo lặp",
    source: "Dựa trên PS01 · Bài 3", lessonWeek: "1", section: 4,
    formula: "M=\\frac1k\\sum_i\\bar x_i",
    legend: "$k$ là số pin (số nhóm), $\\bar{x}_i$ là nhiệt độ trung bình riêng của pin $i$.",
    items: [
      ["Ba pin P1, P2, P3 được đo nhiệt độ lặp lại lần lượt 2, 4 và 1 lần. Trong bảng dữ liệu, mỗi hàng lưu một lượt đo. Cột hoặc tổ hợp cột nào đóng vai trò khóa phân biệt từng lượt đo?", ["Mã pin và số thứ tự lượt trong pin", "Mã pin", "Nhiệt độ", "Số thứ tự trong pin"], "Mã pin lặp, số lượt có thể trùng giữa các pin. Ghép hai trường để phân biệt."],
      ["Ba pin P1, P2, P3 được đo nhiệt độ lặp lại lần lượt 2, 4 và 1 lần. Nếu mỗi lượt đo được ghi thành một hàng, bảng dữ liệu có tất cả bao nhiêu hàng?", 7.0, "Ba pin đóng góp 2 + 4 + 1 = 7 lượt."],
      ["Nhiệt độ đo được của ba pin như sau: P1 đo 2 lần là 10°C và 14°C; P2 đo 4 lần đều 20°C; P3 đo 1 lần là 30°C. Nếu cho ba pin trọng số bằng nhau, nhiệt độ trung bình là bao nhiêu °C?", 20.666666666666668, "Trung bình từng pin là 12, 20, 30.", "Lấy (12 + 20 + 30)/3."],
      ["Nhiệt độ đo được của ba pin như sau: P1 đo 2 lần là 10°C và 14°C; P2 đo 4 lần đều 20°C; P3 đo 1 lần là 30°C. Vì sao trung bình gộp theo tất cả lượt đo khác với trung bình chia đều theo từng pin?", ["P2 chiếm 4 trong 7 lượt", "Thiếu mã pin", "Nhiệt độ là số", "P3 nóng nhất nên nặng nhất"], "Gộp lượt cho P2 trọng số 4 phần 7 thay vì một phần ba."],
      ["Ba pin P1, P2, P3 được đo nhiệt độ lần lượt 2, 4 và 1 lần. Bảng `df` có 3 cột và lưu mỗi lượt đo thành một hàng. Thuộc tính `df.shape` trả về kết quả nào?", ["(7, 3)", "(3, 7)", "(3, 3)", "(7, 2)"], "shape ghi số hàng trước, rồi đến số cột."],
    ]
  },
  {
    week: 1, topic: 2, title: "Kiểu biến",
    source: "Dựa trên PS01 · Bài 8", lessonWeek: "1", section: 2,
    legend: "Kiểu lưu trữ là cách máy tính ghi dữ liệu (`int64`, `float64`, `object`); kiểu thống kê phụ thuộc vào ý nghĩa đo lường của biến.",
    items: [
      ["Mã sinh viên (dù được viết bằng các chữ số) thuộc loại biến thống kê nào?", ["Danh nghĩa", "Thứ bậc", "Số rời rạc", "Số liên tục"], "Mã dùng để nhận diện. Hiệu hai mã không đo khoảng cách."],
      ["Mức độ hài lòng ghi nhận theo thang từ 1 (rất không hài lòng) đến 5 (rất hài lòng) thuộc loại biến thống kê nào?", ["Thứ bậc", "Danh nghĩa", "Liên tục", "Nhị phân"], "Các mức có thứ tự nhưng khoảng cách chưa chắc bằng nhau."],
      ["Hai biến «số anh chị em ruột» và «nhiệt độ cơ thể» lần lượt thuộc loại biến số nào?", ["Rời rạc rồi liên tục", "Hai biến liên tục", "Hai biến thứ bậc", "Liên tục rồi rời rạc"], "Số người là số đếm. Nhiệt độ là đại lượng đo liên tục."],
      ["Trong bảng khảo sát, cột «số anh chị em» vừa có giá trị `0`, vừa có ô để trống (missing/NaN). Hai trường hợp này khác nhau ở điểm nào?", ["0 là không có, trống là chưa biết", "Cả hai đều bằng 0", "Cả hai đều thiếu", "0 là lỗi nhập"], "Số 0 là một giá trị hợp lệ. Ô thiếu chưa cung cấp số người."],
      ["Trong pandas, thuộc tính `df.dtypes` cho biết thông tin gì về cột mã sinh viên `student_id`?", ["Kiểu lưu trữ", "Tính duy nhất", "Ý nghĩa thống kê", "Số mã khác nhau"], "int64 mô tả cách lưu, dù cột chỉ chứa mã."],
    ]
  },
  {
    week: 1, topic: 3, title: "Khẳng định từ dữ liệu",
    source: "Điều chỉnh dữ kiện từ PS01 · Bài 7", lessonWeek: "1", section: 1,
    formula: "p=k/n",
    legend: "$k$ là số người tái phạm trong nhóm gồm $n$ người.",
    items: [
      ["Trong một nghiên cứu theo dõi, nhóm tự nguyện tham gia lớp boot camp có 2/20 người tái phạm, còn nhóm không tham gia có 9/30 người tái phạm. Tỉ lệ tái phạm chung của toàn bộ 50 người là bao nhiêu?", 0.22, "Cộng số tái phạm được 11.", "Chia cho 20 + 30 = 50."],
      ["Nhóm tự nguyện tham gia lớp boot camp có 2/20 người tái phạm, còn nhóm không tham gia có 9/30 người tái phạm. Tỉ lệ tái phạm của nhóm có học thấp hơn nhóm còn lại bao nhiêu điểm phần trăm?", 20.0, "Tỉ lệ lần lượt là 10% và 30%. Hiệu là 20 điểm phần trăm."],
      ["Từ số liệu nhóm tự nguyện học boot camp tái phạm 2/20 và nhóm còn lại 9/30, phát biểu “Boot camp làm giảm tái phạm” thuộc loại khẳng định thống kê nào?", ["Nhân quả", "Mô tả mẫu", "Dự đoán cá nhân", "Đếm tần số"], "Từ “làm” quy thay đổi cho chương trình."],
      ["Nhóm tự nguyện học boot camp có 2/20 người tái phạm, nhóm không học có 9/30 người tái phạm. Vì sao từ dữ liệu quan sát này chưa thể kết luận boot camp có tác động nhân quả làm giảm tái phạm?", ["Động lực có thể ảnh hưởng cả lựa chọn và tái phạm", "Hai nhóm khác cỡ", "Tỉ lệ đều dương", "Số đếm là số nguyên"], "Người tự chọn học có thể đã khác nhóm kia từ đầu."],
      ["Trong bảng dữ liệu về lớp boot camp (cột `tai_pham` nhận `1` nếu tái phạm, `0` nếu không), lệnh `df.groupby(\"hoc\").tai_pham.mean()` trả về đại lượng nào?", ["Tỉ lệ tái phạm từng nhóm", "Tổng số tái phạm", "Tác động nhân quả", "Tỉ lệ tham gia"], "Trung bình của cột chỉ báo là tỉ lệ giá trị 1 trong mỗi nhóm."],
    ]
  },
  {
    week: 2, topic: 1, title: "Chọn mẫu số",
    source: "Dựa trên PS02 · Bài 1", lessonWeek: "2", section: 1,
    formula: "P(A\\mid B)=\\frac{n(A\\cap B)}{n(B)}",
    legend: "$B$ là nhóm điều kiện làm mẫu số; tử số $n(A \\cap B)$ đếm số hồ sơ trong $B$ đồng thời thỏa $A$.",
    items: [
      ["Trong 10.000 hồ sơ vay, có 1.495 hồ sơ đồng đứng tên (hồ sơ chung), 3.858 hồ sơ thuê nhà và 362 hồ sơ thỏa cả hai đặc điểm. Trong số các hồ sơ chung, tỉ lệ hồ sơ thuê nhà là bao nhiêu?", 0.24214046822742474, "Giữ 1495 hồ sơ chung. Có 362 hồ sơ thuê nhà."],
      ["Trong 10.000 hồ sơ vay, có 1.495 hồ sơ chung, 3.858 hồ sơ thuê nhà và 362 hồ sơ thỏa cả hai đặc điểm. Trong nhóm hồ sơ thuê nhà, tỉ lệ là hồ sơ chung bằng bao nhiêu?", 0.09383100051840332, "Lọc 3858 hồ sơ thuê nhà rồi lấy 362/3858."],
      ["Trong 10.000 hồ sơ vay, có 1.495 hồ sơ chung, 3.858 hồ sơ thuê nhà và 362 hồ sơ thuộc cả hai. Có bao nhiêu hồ sơ chung KHÔNG thuộc nhóm thuê nhà?", 1133.0, "Trừ phần giao khỏi số hồ sơ chung, 1495 − 362 = 1133."],
      ["Trong 10.000 hồ sơ vay, có 1.495 hồ sơ chung, 3.858 hồ sơ thuê nhà và 362 hồ sơ thuộc cả hai. Vì sao khi đảo chiều điều kiện giữa «thuê nhà trong hồ sơ chung» và «hồ sơ chung trong thuê nhà» thì tỉ lệ thay đổi?", ["Mẫu số đổi", "Tử số đổi", "Tổng hồ sơ đổi", "Hai nhóm rời nhau"], "Phần giao vẫn là 362. Hai nhóm nền có cỡ khác nhau."],
      ["Xét bảng chéo `t` (không có cột tổng) có các hàng là loại hồ sơ và các cột là tình trạng nhà ở. Biểu thức `t.loc[\"Joint\"].sum()` đếm tổng số hồ sơ nào?", ["Hồ sơ chung", "Hồ sơ thuê nhà", "Toàn bộ hồ sơ", "Hồ sơ chung thuê nhà"], "Cộng các loại nhà trên hàng Joint được 1495."],
    ]
  },
  {
    week: 2, topic: 2, title: "So sánh độ phân tán",
    source: "Điều chỉnh dữ kiện từ PS02 · Bài 9", lessonWeek: "2", section: 3,
    formula: "s^2=\\frac{\\sum_i(x_i-\\bar x)^2}{n-1}",
    legend: "$s^2$ là phương sai mẫu (mẫu số $n - 1$), $n$ là số quan sát trong nhóm đang xét.",
    items: [
      ["Khối lượng (kg) của 3 con chim nhóm A là 3, 4, 5 và của 3 con chim nhóm B là 2, 4, 6. Khối lượng trung bình chung của cả 6 con chim là bao nhiêu kg?", 4.0, "Mỗi nhóm có tổng 12. Lấy 24/6 = 4 kg."],
      ["Khối lượng (kg) của 3 con chim nhóm A là 3, 4, 5 và nhóm B là 2, 4, 6. Tính phương sai mẫu $s^2$ (chia cho $n - 1$) của nhóm A (đơn vị $\\text{kg}^2$).", 1.0, "Trung bình 4. Bình phương độ lệch có tổng 2.", "Chia cho 3 − 1 được 1 kg²."],
      ["Khối lượng (kg) của 3 con chim nhóm A là 3, 4, 5 và nhóm B là 2, 4, 6. Tính phương sai mẫu $s^2$ (chia cho $n - 1$) của nhóm B (đơn vị $\\text{kg}^2$).", 4.0, "Tổng bình phương độ lệch là 4 + 0 + 4 = 8.", "Chia 2 được 4 kg²."],
      ["Khối lượng (kg) của chim nhóm A là 3, 4, 5 và nhóm B là 2, 4, 6. Dựa vào phương sai mẫu, nhóm nào có khối lượng ổn định (ít biến động) hơn?", ["A", "B", "Bằng nhau", "Không đủ dữ liệu"], "A có phương sai 1 kg², nhỏ hơn 4 kg² của B."],
      ["Trong bảng dữ liệu khối lượng chim theo nhóm, lệnh `df.groupby(\"nhom\").kg.var(ddof=1)` trả về đại lượng nào?", ["Phương sai mẫu từng nhóm", "Độ lệch chuẩn từng nhóm", "Phương sai gộp", "Trung vị"], "groupby tách nhóm, var chia tổng bình phương độ lệch cho n − 1."],
    ]
  },
  {
    week: 2, topic: 3, title: "Ngoại lai",
    source: "Điều chỉnh dữ kiện từ PS02 · Bài 3", lessonWeek: "2", section: 3,
    formula: "IQR=Q_3-Q_1,\\quad U=Q_3+1.5IQR",
    legend: "$Q_1$ và $Q_3$ là trung vị của nửa dưới và nửa trên dãy đã sắp xếp; $U$ là hàng rào trên phát hiện ngoại lai.",
    items: [
      ["Cho mẫu 6 điểm số đã sắp xếp tăng dần: 72, 73, 78, 79, 82, 83. Giả sử sửa điểm cuối (83) thành 100. Điểm trung bình của mẫu tăng thêm bao nhiêu điểm?", 2.8333333333333335, "Tổng tăng 100 − 83 = 17.", "Chia đều cho 6 điểm."],
      ["Cho mẫu 6 điểm số đã sắp xếp: 72, 73, 78, 79, 82, 83. Sau khi sửa điểm cuối (83) thành 100, trung vị mới của mẫu bằng bao nhiêu?", 78.5, "Hai điểm giữa vẫn là 78 và 79. Lấy trung bình được 78,5."],
      ["Cho mẫu 6 điểm số sau khi sửa điểm cuối thành 100: 72, 73, 78, 79, 82, 100. Tính hàng rào trên $U = Q_3 + 1{,}5\\,\\mathrm{IQR}$ (với $Q_1, Q_3$ lấy theo trung vị của hai nửa mẫu).", 95.5, "Q₁ = 73, Q₃ = 82 nên IQR = 9.", "82 + 1,5 × 9 = 95,5."],
      ["Trong mẫu điểm 72, 73, 78, 79, 82, 83, ta sửa điểm cuối (83) thành 100 (hàng rào trên là $U = 95{,}5$). Kết luận nào sau đây đúng?", ["100 vượt rào, IQR không đổi", "Trung vị tăng 17", "100 nằm trong rào", "IQR tăng 17"], "100 vượt 95,5. Hai trung vị nửa mẫu vẫn là 73 và 82."],
      ["Gọi `x` là mảng 6 điểm gốc (72, 73, 78, 79, 82, 83) và `y` là mảng sau khi sửa điểm cuối thành 100. Biểu thức `np.median(y) - np.median(x)` trả về giá trị nào?", ["0", "17", "2,83", "78,5"], "Hai trung vị bằng nhau nên hiệu bằng 0."],
    ]
  },
  {
    week: 3, topic: 1, title: "Trục biểu đồ",
    source: "Dựa trên PS03 · Bài 5", lessonWeek: "3", section: 1,
    formula: "h=y-b",
    legend: "$b$ là mốc đáy trục tung bị cắt, $y$ là giá trị thật và $h$ là chiều cao phần cột nhìn thấy.",
    items: [
      ["Trong nhóm chim nặng trên 4.000 g có 35 con Adelie và 15 con Chinstrap. Một biểu đồ cột vẽ hai số đếm này nhưng cắt trục tung bắt đầu từ đáy $b = 10$. Tỉ số thật của số chim Adelie so với số chim Chinstrap là bao nhiêu?", 2.3333333333333335, "Chia số đếm gốc 35 cho 15 rồi rút gọn."],
      ["Trong nhóm chim nặng trên 4.000 g có 35 con Adelie và 15 con Chinstrap. Biểu đồ cột cắt trục tung từ đáy $b = 10$. Tỉ số chiều cao phần cột nhìn thấy của cột lớn (35) so với cột nhỏ (15) bằng bao nhiêu?", 5.0, "Chiều cao là 25 và 5.", "Tỉ số bằng 25/5 = 5."],
      ["Hai cột biểu diễn giá trị thật là 35 và 15. Cần đặt mốc đáy trục tung $b$ bằng bao nhiêu để phần cột nhìn thấy của cột 35 cao đúng gấp 3 lần cột 15?", 5.0, "Giải 35 − b = 3(15 − b).", "Suy ra 2b = 10 nên b = 5."],
      ["Biểu đồ cột vẽ số chim 35 (Adelie) và 15 (Chinstrap) nhưng đặt đáy trục tung ở 10 thay vì 0. Vì sao việc cắt trục này phóng đại chênh lệch tương đối giữa hai loài?", ["Trừ cùng mốc làm cột nhỏ mất tỉ trọng lớn hơn", "Số chim tăng", "Đổi loài", "Đổi đơn vị đo"], "Cột nhỏ mất hai phần ba chiều cao gốc, cột lớn mất hai phần bảy."],
      ["Hai cột có giá trị thật là 35 và 15. Sau khi gọi `plt.ylim(0, 40)` để đặt lại trục tung từ 0 đến 40, chiều cao nhìn thấy của hai cột lần lượt là bao nhiêu?", ["35 và 15", "25 và 5", "40 và 40", "35 và 5"], "Giới hạn dưới về 0 nên cả hai cột hiện đủ."],
    ]
  },
  {
    week: 3, topic: 2, title: "Biểu đồ nhiều biến",
    source: "Dựa trên PS03 · Bài 1", lessonWeek: "3", section: 1,
    formula: "\\bar x_g=\\frac{\\sum_{i\\in g}x_i}{n_g}",
    legend: "$g$ là một loài (nhóm). Tính trung bình riêng từng biến trên $n_g$ cá thể thuộc loài $g$.",
    items: [
      ["Ta muốn biểu diễn đồng thời cả hai biến số là chiều dài mỏ và cân nặng của từng con chim, đồng thời phân biệt giữa các loài khác nhau trên cùng một hình. Nên chọn biểu đồ nào?", ["Phân tán, dấu theo loài", "Tròn theo loài", "Cột số chim", "Hộp cân nặng chung"], "Hai trục giữ hai số đo, hình dấu phân biệt loài."],
      ["Số đo (chiều dài mỏ mm → cân nặng g) của 2 con Adelie là $(39{,}1 \\to 3750)$, $(39{,}5 \\to 3800)$ và 2 con Gentoo là $(46{,}1 \\to 4500)$, $(50 \\to 5700)$. Chiều dài mỏ trung bình của nhóm Adelie là bao nhiêu mm?", 39.3, "Cộng 39,1 và 39,5 rồi chia 2."],
      ["Số đo (chiều dài mỏ mm → cân nặng g) của 2 con Adelie là $(39{,}1 \\to 3750)$, $(39{,}5 \\to 3800)$ và 2 con Gentoo là $(46{,}1 \\to 4500)$, $(50 \\to 5700)$. Cân nặng trung bình của nhóm Gentoo là bao nhiêu gam?", 5100.0, "Tổng 10200 g chia cho 2 con."],
      ["Trên biểu đồ phân tán gồm đúng 2 con mỗi loài (Adelie và Gentoo), hai loài nằm tách thành hai cụm rõ rệt. Có thể từ đó suy ra xu hướng tương quan bên trong mọi loài không?", ["Không, mỗi loài chỉ có hai điểm", "Có, vì tổng có bốn điểm", "Có, vì hai trục là số", "Có, vì cùng đơn vị cân"], "Xu hướng giữa hai tâm nhóm không xác định xu hướng trong từng quần thể."],
      ["Trong lệnh vẽ Plotnine `aes(x=\"bill\", y=\"mass\", shape=\"species\")`, biến phân loại loài (`species`) được mã hóa trên biểu đồ bằng đặc điểm hình ảnh nào?", ["Hình dấu", "Màu nền", "Chiều cao cột", "Độ dày trục"], "shape gán dấu điểm theo species."],
    ]
  },
  {
    week: 3, topic: 3, title: "Tỉ lệ có điều kiện",
    source: "Dựa trên PS03 · Bài 5", lessonWeek: "3", section: 5,
    formula: "p=\\frac{\\sum k_g}{\\sum n_g}",
    legend: "$k_g$ đếm số chim nặng trên 4.000 g trong loài $g$, $n_g$ là tổng số chim có số đo của loài $g$.",
    items: [
      ["Thống kê số chim nặng trên 4.000 g theo từng loài: Adelie có 35/151 con, Chinstrap có 15/68 con và Gentoo có 122/123 con. Tính tỉ lệ chim nặng trên 4.000 g trên toàn bộ mẫu (cả 3 loài).", 0.5029239766081871, "Cộng 35 + 15 + 122 = 172.", "Chia cho 151 + 68 + 123 = 342."],
      ["Thống kê số chim nặng trên 4.000 g: Adelie có 35/151 con, Chinstrap có 15/68 con và Gentoo có 122/123 con. Nếu loại bỏ loài Gentoo khỏi mẫu, tỉ lệ chim nặng trên 4.000 g của hai loài còn lại là bao nhiêu?", 0.228310502283105, "Hai loài còn 50 con nặng trên 219 con."],
      ["Thống kê số chim nặng trên 4.000 g: Adelie có 35/151 con, Chinstrap có 15/68 con và Gentoo có 122/123 con. Xét riêng trong nhóm các con chim nặng trên 4.000 g, tỉ lệ thuộc loài Gentoo là bao nhiêu?", 0.7093023255813954, "Trong 172 con vượt ngưỡng có 122 Gentoo."],
      ["Với số liệu trên 4.000 g của 3 loài là 35/151 (Adelie), 15/68 (Chinstrap) và 122/123 (Gentoo), vì sao trung bình cộng đơn của 3 tỉ lệ này khác với tỉ lệ gộp trên cả mẫu?", ["Cỡ nhóm khác nhau", "Có ba loài", "Dùng gam", "Ngưỡng tròn"], "Trung bình đơn cho mỗi loài cùng trọng số. Khi gộp, trọng số phụ thuộc số chim."],
      ["Trong bảng dữ liệu chim, gọi cột `H` là biến chỉ báo nhận `1` nếu chim nặng trên 4.000 g và `0` nếu không. Lệnh `df.groupby(\"species\").H.mean()` trả về đại lượng nào?", ["Tỉ lệ theo loài", "Tổng theo loài", "Tỉ lệ gộp", "Cân nặng trung bình"], "Trung bình của H trong mỗi nhóm bằng phần số 1 của nhóm đó."],
    ]
  },
  {
    week: 4, topic: 1, title: "Hồi quy Zagat",
    source: "Dựa trên PS04 · Bài 2", lessonWeek: "4", section: 2,
    formula: "b_1=S_{xy}/S_{xx},\\quad b_0=\\bar y-b_1\\bar x",
    legend: "$x$ là điểm món ăn, $y$ là giá (USD); $S_{xy} = \\sum (x_i - \\bar{x})(y_i - \\bar{y})$ là tổng tích độ lệch.",
    items: [
      ["Cho 4 nhà hàng với các cặp $(x, y) = (\\text{điểm món ăn},\\, \\text{giá USD})$ là $(22, 43)$, $(20, 32)$, $(20, 34)$ và $(22, 39)$. Tính tổng tích độ lệch $S_{xy}$.", 16.0, "Tâm là (21,37). Độ lệch y là 6, −5, −3, 2.", "Nhân với độ lệch x rồi cộng được 6 + 5 + 3 + 2 = 16."],
      ["Cho 4 nhà hàng với các cặp $(\\text{điểm món ăn},\\, \\text{giá USD})$ là $(22, 43)$, $(20, 32)$, $(20, 34)$ và $(22, 39)$. Đường hồi quy bình phương tối thiểu (OLS) có hệ số góc $b_1$ bằng bao nhiêu?", 4.0, "Tại x = 20 và 22, giá trung bình là 33 và 41.", "Dốc bằng (41 − 33)/(22 − 20) = 4."],
      ["Cho 4 nhà hàng với các cặp $(\\text{điểm},\\, \\text{giá USD})$ là $(22, 43)$, $(20, 32)$, $(20, 34)$ và $(22, 39)$. Tính phần dư OLS $e = y - \\hat{y}$ tại nhà hàng có cặp $(22, 43)$.", 2.0, "Đường qua hai tâm nhóm nên dự đoán tại 22 là 41.", "Giá thật trừ dự đoán bằng 2."],
      ["Trong mô hình hồi quy OLS khớp từ 4 cặp $(\\text{điểm},\\, \\text{giá USD})$ là $(22, 43)$, $(20, 32)$, $(20, 34)$, $(22, 39)$, hệ số góc $b_1 = 4$ có ý nghĩa thực tế là gì?", ["Thêm 1 điểm, giá dự đoán tăng 4 USD", "Giá luôn bằng 4", "Giá thật luôn tăng 4", "Thêm 4 điểm giá tăng 1 USD"], "Độ dốc đo thay đổi của giá khớp trên mỗi điểm."],
      ["Với 4 cặp $(\\text{điểm},\\, \\text{giá USD})$ là $(22, 43)$, $(20, 32)$, $(20, 34)$, $(22, 39)$, lệnh `np.polyfit(x, y, 1)` trả về hai hệ số nào theo đúng thứ tự?", ["4 và −47", "−47 và 4", "4 và 37", "21 và 37"], "Dốc 4, chặn 37 − 4 × 21 = −47. Hàm trả hệ số bậc cao trước."],
    ]
  },
  {
    week: 4, topic: 2, title: "Biến chỉ báo",
    source: "Điều chỉnh dữ kiện từ PS04 · Bài 5", lessonWeek: "4", section: 4,
    formula: "\\hat y=a+bx+cI+dIx",
    legend: "$I = 1$ cho sách bìa mềm, $I = 0$ cho sách bìa cứng; $d$ đo độ chênh lệch độ dốc giữa bìa mềm và bìa cứng.",
    items: [
      ["Một tập dữ liệu về sách gồm các cặp $(x, y) = (\\text{thể tích},\\, \\text{khối lượng})$: sách bìa cứng có $(1, 4)$ và $(3, 8)$; sách bìa mềm có $(1, 2)$ và $(3, 4)$. Độ dốc đường thẳng cho riêng sách bìa cứng là bao nhiêu?", 2.0, "Lấy (8 − 4)/(3 − 1) = 2."],
      ["Một tập dữ liệu về sách gồm các cặp $(\\text{thể tích},\\, \\text{khối lượng})$: sách bìa cứng có $(1, 4)$ và $(3, 8)$; sách bìa mềm có $(1, 2)$ và $(3, 4)$. Hệ số chặn đường thẳng cho riêng sách bìa mềm là bao nhiêu?", 1.0, "Dốc bằng (4 − 2)/2 = 1. Chặn bằng 2 − 1 × 1."],
      ["Với dữ liệu sách bìa cứng $(1, 4)$, $(3, 8)$ và bìa mềm $(1, 2)$, $(3, 4)$, đặt biến chỉ báo $I = 1$ cho bìa mềm ($I = 0$ cho bìa cứng) trong mô hình $\\hat{y} = a + bx + cI + dIx$. Hệ số tương tác $d$ của $Ix$ bằng mấy?", -1.0, "Dốc bìa mềm là 1, bìa cứng là 2.", "Lấy 1 − 2 = −1."],
      ["Với dữ liệu sách bìa cứng $(1, 4)$, $(3, 8)$ và bìa mềm $(1, 2)$, $(3, 4)$, vì sao cần thêm số hạng tương tác $Ix$ (thay vì chỉ dùng biến chỉ báo $I$) để khớp đúng cả hai loại sách?", ["Hai độ dốc khác nhau", "Hai nhóm bằng cỡ", "Thể tích dương", "Có bốn cuốn"], "Chỉ thêm I cho phép đổi chặn nhưng buộc hai đường song song."],
      ["Trong mô hình hồi quy có biến chỉ báo `2 + 2*x - I - I*x` (với $I = 1$ cho bìa mềm), khi thay `I = 1`, biểu thức dự đoán rút gọn thành phương trình nào?", ["1+x", "2+2x", "1+2x", "2+x"], "Gom hằng số 2 − 1 và hệ số 2 − 1."],
    ]
  },
  {
    week: 4, topic: 3, title: "Tương quan và phi tuyến",
    source: "Điều chỉnh dữ kiện từ PS04 · Bài 1 + mẫu 4.3", lessonWeek: "4", section: 1,
    formula: "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
    legend: "$r$ là hệ số tương quan tuyến tính Pearson; $S_{xy}$ là tổng tích độ lệch giữa $x$ và $y$.",
    items: [
      ["Năm con chim có độ lệch chiều dài mỏ so với mốc 39 mm lần lượt là $x = -2, -1, 0, 1, 2\\text{ mm}$, và chiều dài cánh tuân theo công thức $y = 180 + x^2\\text{ mm}$. Tính chiều dài cánh trung bình $\\bar{y}$ (mm).", 182.0, "Các giá trị là 184, 181, 180, 181, 184. Tổng 910 chia 5 được 182."],
      ["Năm con chim có $x = -2, -1, 0, 1, 2\\text{ mm}$ và chiều dài cánh $y = 180 + x^2\\text{ mm}$. Tính hệ số tương quan Pearson $r$ giữa $x$ và $y$.", 0.0, "Trung bình x bằng 0. Tích độ lệch ở hai phía triệt tiêu.", "Sxy = 0 và hai phương sai dương."],
      ["Năm con chim có $x = -2, -1, 0, 1, 2\\text{ mm}$ và chiều dài cánh $y = 180 + x^2\\text{ mm}$. Nếu khớp đường hồi quy tuyến tính đơn (có hệ số chặn), giá trị dự đoán $\\hat{y}$ tại $x = 2$ bằng bao nhiêu mm?", 182.0, "Dốc bằng 0 vì Sxy = 0. Đường ngang qua trung bình y = 182."],
      ["Với 5 điểm $x = -2, -1, 0, 1, 2$ và $y = 180 + x^2$, hệ số tương quan Pearson bằng $r = 0$ cho phép kết luận điều gì?", ["Không có xu hướng tuyến tính", "Hai biến độc lập", "y luôn bằng 0", "Không thể dự đoán y"], "Đồ thị chữ U đối xứng vẫn có quan hệ hàm số."],
      ["Cho `x = np.arange(-2, 3)` và `y = 180 + x**2`. Lệnh vẽ `plt.scatter(x, y)` hiển thị hình dạng nào?", ["Chữ U", "Đường ngang", "Đường thẳng tăng", "Đường thẳng giảm"], "Hai đầu có y = 184 và điểm giữa có y = 180."],
    ]
  },
  {
    week: 5, topic: 1, title: "Giao và hợp",
    source: "Điều chỉnh dữ kiện từ PS05 · Bài 7", lessonWeek: "5", section: 3,
    formula: "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)",
    legend: "Giao $A \\cap B$ là cả hai cùng đánh dấu; hợp $A \\cup B$ là ít nhất một người đánh dấu.",
    items: [
      ["Trong 100 mối hàn được kiểm tra bởi hai kỹ sư, kỹ sư A đánh dấu 20 mối, kỹ sư B đánh dấu 30 mối, và có 44 mối được ít nhất một trong hai người đánh dấu. Có bao nhiêu mối hàn được cả hai người cùng đánh dấu?", 6.0, "Cộng hai số đếm rồi trừ hợp, 20 + 30 − 44 = 6."],
      ["Trong 100 mối hàn, A đánh dấu 20 mối, B đánh dấu 30 mối, có 44 mối được ít nhất một người đánh dấu. Chọn ngẫu nhiên đều một mối hàn, xác suất mối đó CHỈ do B đánh dấu (A không đánh dấu) là bao nhiêu?", 0.24, "B có 30 mối, trong đó 6 mối trùng A.", "Còn 24 trên 100."],
      ["Trong 100 mối hàn, A đánh dấu 20 mối, B đánh dấu 30 mối, có 44 mối được ít nhất một người đánh dấu. Chọn ngẫu nhiên một mối và biết A đã đánh dấu mối đó, xác suất B cũng đánh dấu là bao nhiêu?", 0.3, "Trong 20 mối của A có 6 mối của B. Lấy 6/20."],
      ["Trong 100 mối hàn, A đánh dấu 20 mối, B đánh dấu 30 mối, có 44 mối được ít nhất một người đánh dấu. Khi chọn ngẫu nhiên đều một mối hàn, hai biến cố «A đánh dấu» và «B đánh dấu» có quan hệ gì?", ["Độc lập, không xung khắc", "Xung khắc, không độc lập", "Vừa độc lập vừa xung khắc", "Phụ thuộc và không xung khắc"], "Xác suất giao 0,06 bằng 0,2 × 0,3 và khác 0."],
      ["Trong bài toán 100 mối hàn trên (A đánh dấu 20 mối, B đánh dấu 30 mối, hợp 44 mối), gọi `A` và `B` là hai mảng Boolean dài 100. Biểu thức `np.mean(A & B)` cho kết quả bao nhiêu?", ["0,06", "0,44", "0,50", "0,24"], "Dấu & giữ 6 vị trí cả hai cùng đúng. Lấy trung bình trên 100 vị trí."],
    ]
  },
  {
    week: 5, topic: 2, title: "Rút thẻ",
    source: "Dựa trên PS05 · Bài 10", lessonWeek: "5", section: 3,
    formula: "P(A\\cap B)=P(A)P(B\\mid A)",
    legend: "$A$ là biến cố thẻ rút lượt đầu là số chẵn ($0$ hoặc $2$); $B$ là biến cố thẻ rút lượt sau $\\ge 1$.",
    items: [
      ["Trong hộp có 4 thẻ ghi các số 0, 1, 2, 3. Rút ngẫu nhiên liên tiếp 2 thẻ không hoàn lại. Biết thẻ rút ở lượt đầu là số 2, xác suất để thẻ rút ở lượt sau có giá trị ít nhất bằng 1 là bao nhiêu?", 0.6666666666666666, "Còn 0, 1, 3. Có 2 thẻ đạt trong 3."],
      ["Từ 4 thẻ ghi số 0, 1, 2, 3, rút ngẫu nhiên liên tiếp 2 thẻ không hoàn lại. Tính xác suất để thẻ lượt đầu là số chẵn (0 hoặc 2) VÀ thẻ lượt sau có giá trị ít nhất bằng 1.", 0.4166666666666667, "Đầu 0 có 3 cách tiếp, đầu 2 có 2 cách.", "Có 5 cặp thuận lợi trong 4 × 3 cặp."],
      ["Từ 4 thẻ ghi số 0, 1, 2, 3, rút ngẫu nhiên liên tiếp 2 thẻ không hoàn lại. Biết rằng thẻ rút ở lượt đầu là số chẵn (0 hoặc 2), xác suất để thẻ rút ở lượt sau có giá trị ít nhất bằng 1 là bao nhiêu?", 0.8333333333333334, "Đầu 0 hoặc 2 có tổng 6 cặp. Chỉ cặp (2,0) không đạt."],
      ["Từ 4 thẻ ghi số 0, 1, 2, 3, thay vì rút không hoàn lại, ta rút CÓ hoàn lại (trả thẻ đầu về hộp trước khi rút thẻ sau). Biết lượt đầu ra số chẵn, xác suất thẻ lượt sau có giá trị ít nhất bằng 1 là bao nhiêu?", ["0,75", "0,5", "1", "0,25"], "Hoàn lại phục hồi 4 thẻ. Ba thẻ đạt điều kiện."],
      ["Trong NumPy, lệnh `rng.choice(4, 2, replace=False)` mô phỏng rút ngẫu nhiên 2 thẻ không hoàn lại từ 4 số 0, 1, 2, 3. Kết quả nào sau đây CÓ THỂ xảy ra?", ["[2,0]", "[2,2]", "[0,4]", "[3,3]"], "Các giá trị thuộc 0 đến 3 và không lặp."],
    ]
  },
  {
    week: 5, topic: 3, title: "Bayes",
    source: "Dựa trên PS05 · Bài 22", lessonWeek: "5", section: 4,
    formula: "P(M\\mid T)=\\frac{P(M)P(T\\mid M)}{P(T)}",
    legend: "$M$ là biến cố trời mưa, $T$ là biến cố Joe đi muộn; mẫu số $P(T)$ cộng từ cả hai nhánh thời tiết.",
    items: [
      ["Xác suất trời mưa là $P(\\text{mưa}) = 0{,}7$ (và trời khô là $0{,}3$). Joe đi làm muộn với xác suất $0{,}3$ nếu trời mưa, và $0{,}1$ nếu trời khô. Tính xác suất để một ngày vừa mưa vừa Joe đi muộn.", 0.21, "Nhân 0,7 với 0,3 được 0,21."],
      ["Xác suất trời mưa là $0{,}7$. Joe đi muộn với xác suất $0{,}3$ nếu trời mưa, và $0{,}1$ nếu trời khô. Tính xác suất để Joe KHÔNG đi muộn (đi đúng giờ).", 0.76, "Xác suất muộn là 0,7 × 0,3 + 0,3 × 0,1 = 0,24.", "Lấy 1 − 0,24."],
      ["Xác suất trời mưa là $0{,}7$. Joe đi muộn với xác suất $0{,}3$ nếu trời mưa, và $0{,}1$ nếu trời khô. Biết hôm nay Joe KHÔNG đi muộn, tính xác suất trời hôm đó có mưa.", 0.6447368421052632, "Xác suất mưa và đúng giờ là 0,7 × 0,7 = 0,49.", "Chia cho 0,49 + 0,3 × 0,9 = 0,76."],
      ["Xác suất trời mưa là $0{,}7$. Joe đi muộn với xác suất $0{,}3$ nếu trời mưa, và $0{,}1$ nếu trời khô. So với xác suất ban đầu ($0{,}7$), việc biết Joe đi muộn làm xác suất trời mưa thay đổi như thế nào?", ["Tăng", "Giảm", "Giữ nguyên", "Bằng 1"], "Hậu nghiệm 21/24 lớn hơn 0,7. Ngày khô vẫn có thể muộn."],
      ["Gọi `M` và `T` là hai mảng Boolean ghi nhận nhiều ngày trời mưa và Joe đi muộn. Khi có ít nhất một ngày đi muộn, biểu thức `M[T].mean()` ước lượng xác suất nào?", ["P(mưa khi muộn)", "P(muộn khi mưa)", "P(mưa và muộn)", "P(muộn)"], "Lọc ngày muộn trước rồi lấy tỉ lệ ngày mưa."],
    ]
  },
  {
    week: 6, topic: 1, title: "Phân phối cực đại",
    source: "Dựa trên PS06 · Bài 6", lessonWeek: "6", section: 2,
    formula: "F_M(k)=(k/6)^2,\\quad k=1,\\ldots,6",
    legend: "$F_M(k) = P(M \\le k)$ là hàm phân phối tích lũy; xác suất tại điểm $k$ bằng bước nhảy $F_M(k) - F_M(k - 1)$.",
    items: [
      ["Gieo hai con xúc xắc 6 mặt cân đối, độc lập. Gọi $M$ là số chấm lớn hơn trong hai mặt (cực đại của hai xúc xắc). Tính xác suất $P(M \\le 3)$.", 0.25, "Cả hai phải không quá 3. Nhân hai xác suất 3/6."],
      ["Gieo hai con xúc xắc 6 mặt cân đối, độc lập. Gọi $M$ là số chấm lớn hơn trong hai mặt. Tính xác suất $P(M = 4)$.", 0.19444444444444445, "Có 16 cặp cùng không quá 4 và 9 cặp cùng không quá 3.", "Hiệu là 7 trong 36."],
      ["Gieo hai con xúc xắc 6 mặt cân đối, độc lập. Gọi $M$ là số chấm lớn hơn trong hai mặt và $F(t) = P(M \\le t)$ là hàm phân phối tích lũy. Tính $F(4{,}5)$.", 0.4444444444444444, "M nguyên nên F(4,5) = F(4) = 16/36."],
      ["Gieo hai con xúc xắc 6 mặt cân đối, độc lập và đặt $M$ là số chấm lớn hơn trong hai mặt. Vì sao $M$ không tuân theo phân phối đều trên $\\{1, 2, 3, 4, 5, 6\\}$?", ["Số cặp cho từng cực đại khác nhau", "Hai xúc xắc lệch", "Hai lần phụ thuộc", "M có thể bằng 7"], "Chỉ (1,1) cho M = 1, trong khi 11 cặp cho M = 6."],
      ["Gọi `a` và `b` là hai mảng lưu kết quả mô phỏng của hai con xúc xắc qua nhiều lượt gieo. Biểu thức `np.mean(np.maximum(a, b) == 6)` ước lượng đại lượng nào?", ["P(M = 6)", "P(cả hai bằng 6)", "P(M dưới 6)", "Kỳ vọng M"], "maximum chọn mặt lớn hơn ở từng cặp rồi so với 6."],
    ]
  },
  {
    week: 6, topic: 2, title: "Chọn ban tổ chức",
    source: "Điều chỉnh dữ kiện từ PS06 · Bài 17", lessonWeek: "6", section: 3,
    formula: "P(X=k)=\\frac{\\binom Kk\\binom{N-K}{n-k}}{\\binom Nn}",
    legend: "$N$ là tổng số người, $K$ là số sinh viên, $n$ là số người rút KHÔNG hoàn lại.",
    items: [
      ["Chọn ngẫu nhiên 2 người khác nhau (không hoàn lại) từ một nhóm gồm 3 sinh viên và 2 giáo viên. Gọi $X$ là số sinh viên được chọn. Biến ngẫu nhiên $X$ tuân theo phân phối nào?", ["Siêu bội", "Nhị thức", "Poisson", "Đều"], "Lấy không hoàn lại từ tổng thể hữu hạn có hai loại."],
      ["Chọn ngẫu nhiên 2 người khác nhau (không hoàn lại) từ 3 sinh viên và 2 giáo viên. Gọi $X$ là số sinh viên được chọn. Tính xác suất $P(X = 1)$.", 0.6, "Có 3 × 2 = 6 cặp khác loại trên 10 cặp."],
      ["Từ 3 sinh viên và 2 giáo viên, giả sử ta đổi sang rút 2 lượt độc lập CÓ hoàn lại. Xác suất để có đúng 1 lượt trúng sinh viên là bao nhiêu?", 0.48, "Hai thứ tự có cùng xác suất 3/5 × 2/5.", "Nhân đôi được 12/25."],
      ["Khi chọn 2 người khác nhau (không hoàn lại) từ 3 sinh viên và 2 giáo viên, vì sao không thể dùng phân phối nhị thức cho số sinh viên $X$?", ["Lượt đầu làm thay đổi thành phần còn lại", "Vì chỉ có hai loại", "Vì cỡ mẫu nhỏ", "Vì sinh viên đông hơn"], "Sau khi chọn sinh viên, xác suất lượt sau là 2/4. Nếu chọn giáo viên, xác suất là 3/4."],
      ["Trong SciPy, với nhóm gồm $N = 5$ người ($K = 3$ sinh viên, $2$ giáo viên) và chọn $n = 2$ người không hoàn lại, lệnh `hypergeom.pmf(0, 5, 3, 2)` tính xác suất của biến cố nào?", ["Hai giáo viên", "Hai sinh viên", "Đúng một sinh viên", "Ít nhất một sinh viên"], "Tham số đầu 0 yêu cầu không có sinh viên trong 2 người."],
    ]
  },
  {
    week: 6, topic: 3, title: "Poisson có điều kiện",
    source: "Dựa trên PS06 · Bài 22", lessonWeek: "6", section: 4,
    formula: "P(X=k)=e^{-\\lambda}\\lambda^k/k!",
    legend: "$\\lambda$ là số cuộc gọi trung bình mỗi giờ. Khi có điều kiện (như $X \\ge 1$), chia lại cho xác suất của biến cố điều kiện.",
    items: [
      ["Số cuộc gọi $X$ đến tổng đài trong một giờ tuân theo phân phối $\\mathrm{Poisson}(2)$. Đặt $a = e^{-2}$. Xác suất có ít nhất 1 cuộc gọi $P(X \\ge 1)$ bằng biểu thức nào?", ["1 − a", "a", "2a", "1 − 2a"], "Không có cuộc gọi có xác suất a. Lấy phần bù."],
      ["Số cuộc gọi $X$ trong một giờ tuân theo phân phối $\\mathrm{Poisson}(2)$. Đặt $a = e^{-2}$. Xác suất có ít nhất 2 cuộc gọi $P(X \\ge 2)$ bằng biểu thức nào?", ["1 − 3a", "1 − a", "3a", "2a"], "Trừ hai khối tại 0 và 1, lần lượt là a và 2a."],
      ["Số cuộc gọi $X$ trong một giờ tuân theo $\\mathrm{Poisson}(2)$, đặt $a = e^{-2}$. Giả sử hệ thống chỉ ghi nhận những giờ có ít nhất 1 cuộc gọi ($X \\ge 1$). Trong các giờ được ghi nhận đó, tỉ lệ giờ có đúng 1 cuộc gọi là bao nhiêu?", ["2a ÷ (1 − a)", "2a", "a ÷ (1 − a)", "1 − 2a"], "Chia xác suất đúng một cuộc cho xác suất giờ được ghi."],
      ["Số cuộc gọi $X \\sim \\mathrm{Poisson}(2)$, nhưng hệ thống chỉ lưu những giờ có ít nhất 1 cuộc gọi (bỏ qua giờ có $X = 0$). So với trung bình của mọi giờ, trung bình số cuộc gọi trong các giờ được ghi nhận thay đổi thế nào?", ["Cao hơn", "Thấp hơn", "Bằng nhau", "Bằng 0"], "Loại giờ có giá trị 0 làm giảm mẫu số mà giữ tổng số cuộc."],
      ["Với $X \\sim \\mathrm{Poisson}(2)$ trong `scipy.stats`, lệnh `poisson.sf(1, 2)` tính xác suất nào?", ["P(X ≥ 2)", "P(X ≥ 1)", "P(X = 1)", "P(X ≤ 1)"], "sf tại 1 là xác suất lớn hơn 1."],
    ]
  },
  {
    week: 7, topic: 1, title: "Mật độ",
    source: "Dựa trên PS07 · Bài 17", lessonWeek: "7", section: 3,
    formula: "F(x)=\\int_{-\\infty}^x f(t)\\,dt;\\quad \\mathrm{Var}(X)=E(X^2)-E(X)^2",
    legend: "$f(x)$ là hàm mật độ, $F(x)$ là xác suất tích lũy; tổng diện tích dưới $f(x)$ trên toàn miền luôn bằng $1$.",
    items: [
      ["Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $f(x) = cx$ trên khoảng $(0, 1)$ và bằng $0$ bên ngoài. Tìm hằng số chuẩn hóa $c$.", 2.0, "Tích phân từ 0 đến 1 là c/2.", "Cho c/2 = 1 nên c = 2."],
      ["Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $f(x) = cx$ trên khoảng $(0, 1)$ và bằng $0$ bên ngoài (với $c$ đã chuẩn hóa). Tính xác suất $P(X < 0{,}5)$.", 0.25, "Chuẩn hóa được c = 2. Nguyên hàm của 2x là x².", "Thay 0,5 được 0,25."],
      ["Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $f(x) = cx$ trên $(0, 1)$ và bằng $0$ bên ngoài (với $c$ đã chuẩn hóa). Tính phương sai $\\mathrm{Var}(X)$.", 0.05555555555555555, "Với c = 2, tích phân 2x² cho kỳ vọng 2/3, tích phân 2x³ cho mômen hai 1/2.", "Lấy 1/2 − 4/9 = 1/18."],
      ["Với biến liên tục có mật độ $f(x) = 2x$ trên $(0, 1)$, tại $x = 0{,}75$ ta có $f(0{,}75) = 1{,}5 > 1$. Giá trị mật độ lớn hơn 1 như vậy có hợp lệ không?", ["Có, mật độ có thể vượt 1", "Không, mọi mật độ tối đa 1", "Không, vì c dương", "Có, xác suất điểm là 1,5"], "Xác suất là diện tích. Tại một điểm xác suất bằng 0."],
      ["Cho $X$ là biến liên tục có mật độ $f(x) = cx$ trên $(0, 1)$, bằng $0$ bên ngoài. Nếu `X` là mảng chứa nhiều quan sát mẫu rút từ phân phối này, biểu thức `np.mean(X**2)` ước lượng đại lượng nào?", ["$E(X^2)$", "$E(X)^2$", "$\\mathrm{Var}(X)$", "$F(2)$"], "Bình phương từng quan sát trước khi lấy trung bình."],
    ]
  },
  {
    week: 7, topic: 2, title: "Đều và chuẩn",
    source: "Dựa trên PS07 · Bài 21 + 22", lessonWeek: "7", section: 3,
    formula: "P(u<X<v)=\\frac{v-u}{b-a},\\quad Z=\\frac{Y-\\mu}{\\sigma}",
    legend: "$X$ phân phối đều trên $[a, b]$ ($u, v \\in [a, b]$); $Y$ phân phối chuẩn với trung bình $\\mu$ và độ lệch chuẩn $\\sigma$.",
    items: [
      ["Chiều dài $X$ (mm) của một đoạn cáp tuân theo phân phối đều liên tục trên đoạn $[1200, 1210]$. Tính xác suất $P(X > 1208)$.", 0.2, "Đoạn thuận lợi dài 2 mm trên tổng 10 mm."],
      ["Thời gian phản ứng $Y$ tuân theo phân phối chuẩn với trung bình $\\mu = 0{,}4\\text{ s}$ và độ lệch chuẩn $\\sigma = 0{,}05\\text{ s}$. Khi chuẩn hóa giá trị $Y = 0{,}5\\text{ s}$ về biến chuẩn tắc $Z$, ta được $z$ bằng mấy?", 2.0, "Lấy (0,5 − 0,4)/0,05 = 2."],
      ["Thời gian phản ứng $Y$ tuân theo phân phối chuẩn với trung bình $0{,}4\\text{ s}$ và độ lệch chuẩn $0{,}05\\text{ s}$. Cho $\\Phi(1) \\approx 0{,}84$. Xác suất $P(Y \\le 0{,}45)$ xấp xỉ bao nhiêu?", 0.84, "Mốc 0,45 cao hơn trung bình một độ lệch chuẩn.", "Tra Φ(1) theo đề."],
      ["Chiều dài cáp $X$ tuân theo phân phối đều liên tục từ 1.200 đến 1.210 mm. Vì sao xác suất tại đúng một điểm $P(X = 1205)$ bằng $0$?", ["Một điểm có độ dài 0", "1205 ngoài miền", "Mật độ bằng 0 tại đó", "1205 là số lẻ"], "Phân phối liên tục gán xác suất theo diện tích."],
      ["Với $Y \\sim N(0{,}4;\\, 0{,}05^2)$, lệnh `norm.sf(0.45, loc=0.4, scale=0.05)` trong SciPy tính đại lượng nào?", ["$P(Y > 0{,}45)$", "$P(Y \\le 0{,}45)$", "$P(Y = 0{,}45)$", "Mật độ tại 0,45"], "sf trả xác suất đuôi phải với scale là độ lệch chuẩn."],
    ]
  },
  {
    week: 7, topic: 3, title: "Giới hạn trung tâm",
    source: "Điều chỉnh dữ kiện từ PS07 · Bài 12 + 13", lessonWeek: "7", section: 4,
    formula: "\\mathrm{SE}(\\bar X)=\\frac{\\sigma}{\\sqrt n},\\quad P(\\vert \\bar X-\\mu\\vert \\ge a)\\le\\frac{\\sigma^2}{na^2}",
    legend: "$a > 0$ là mức lệch, $\\bar{X}$ là trung bình của $n$ phép đo độc lập cùng phân phối có trung bình $\\mu$ và phương sai $\\sigma^2$.",
    items: [
      ["Đo 100 sản phẩm độc lập cùng phân phối, mỗi sản phẩm có trung bình tổng thể $\\mu = 100$ và phương sai $\\sigma^2 = 25$. Gọi $\\bar{X}$ là trung bình mẫu của 100 phép đo. Theo bất đẳng thức Chebyshev, cận trên của $P(|\\bar{X} - 100| \\ge 2)$ bằng mấy?", 0.0625, "Phương sai trung bình là 25/100 = 0,25.", "Chia cho 2² được 1/16."],
      ["Đo 100 sản phẩm độc lập cùng phân phối, mỗi sản phẩm có trung bình tổng thể $\\mu = 100$ và phương sai $\\sigma^2 = 25$. Tính sai số chuẩn $\\mathrm{SE}(\\bar{X})$ của trung bình mẫu.", 0.5, "Lấy 5 chia căn 100 được 0,5."],
      ["Đo 100 sản phẩm độc lập cùng phân phối, có $\\mu = 100$ và $\\sigma^2 = 25$. Dùng định lý giới hạn trung tâm (CLT) với $\\Phi(2) \\approx 0{,}977$, tính xấp xỉ $P(\\bar{X} > 101)$.", 0.023, "Chuẩn hóa được (101 − 100)/0,5 = 2.", "Đuôi phải bằng 1 − 0,977."],
      ["Với 100 sản phẩm đo độc lập cùng phân phối có trung bình tổng thể $\\mu = 100$ và phương sai $\\sigma^2 = 25$, luật số lớn khẳng định điều gì khi cỡ mẫu $n$ tăng rất lớn?", ["Trung bình mẫu tiến gần 100", "Từng số đo tiến về 100", "Tổng tiến về 100", "Phương sai tổng thể giảm"], "Luật áp dụng cho trung bình qua nhiều lần đo, từng số đo vẫn biến động."],
      ["Trong NumPy, mảng `x` có kích thước 500 hàng × 100 cột, trong đó mỗi hàng là một mẫu gồm 100 sản phẩm. Biểu thức `x.mean(axis=1)` trả về kết quả gì?", ["500 trung bình mẫu", "100 trung bình cột", "Một tổng", "500 phương sai"], "axis=1 gộp các cột trong từng hàng."],
    ]
  },
  {
    week: 8, topic: 1, title: "Tần số thực nghiệm",
    source: "Dựa trên PS07 · Bài 9", lessonWeek: "7", section: 1,
    formula: "\\bar x=\\frac{\\sum x_if_i}{\\sum f_i}",
    legend: "$f_i$ là tần số (số lần xuất hiện) của giá trị $x_i$ trong mẫu.",
    items: [
      ["Trong hộp có 10 thẻ ghi các số: 0, 0, 1, 1, 1, 2, 3, 3, 4, 4. Tính giá trị trung bình của các số ghi trên 10 thẻ này.", 1.9, "Tổng là 3 + 2 + 6 + 8 = 19. Chia 10 được 1,9."],
      ["Trong hộp có 10 thẻ ghi các số: 0, 0, 1, 1, 1, 2, 3, 3, 4, 4. Trung vị của dãy 10 số này bằng bao nhiêu?", 1.5, "Vị trí 5 và 6 là 1 và 2. Lấy trung bình được 1,5."],
      ["Trong hộp có 10 thẻ ghi các số: 0, 0, 1, 1, 1, 2, 3, 3, 4, 4. Rút ngẫu nhiên đều một thẻ từ hộp, xác suất rút được thẻ có giá trị ít nhất bằng 3 là bao nhiêu?", 0.4, "Có hai thẻ 3 và hai thẻ 4 trong 10 thẻ."],
      ["Hộp có 10 thẻ ghi 5 giá trị khác nhau (0, 0, 1, 1, 1, 2, 3, 3, 4, 4). Khi rút ngẫu nhiên đều một thẻ, vì sao mỗi giá trị từ 0 đến 4 không có cùng xác suất 20%?", ["Số thẻ của mỗi giá trị khác nhau", "Vì 0 không tính", "Có số chẵn", "Vì có 10 thẻ"], "Các thẻ đồng khả năng nhưng số 1 xuất hiện ba lần, số 2 chỉ một lần."],
      ["Gọi `x` là mảng NumPy chứa 10 số trên các thẻ (`0, 0, 1, 1, 1, 2, 3, 3, 4, 4`). Biểu thức `np.mean(x == 1)` trả về giá trị bằng mấy?", ["0,3", "0,1", "1", "3"], "Có 3 vị trí đúng trên 10 nên trung bình chỉ báo là 0,3."],
    ]
  },
  {
    week: 8, topic: 2, title: "Cập nhật xác suất",
    source: "Điều chỉnh dữ kiện từ PS05 · Bài 23", lessonWeek: "5", section: 4,
    formula: "P(L\\mid N)=\\frac{P(L\\cap N)}{P(N)}",
    legend: "$L$ là biến cố bản phần mềm có lỗi, $N$ là biến cố bản đó không nhận được tin nhắn.",
    items: [
      ["Trong một hệ thống phần mềm, 20% số bản bị lỗi và 80% số bản hoạt động tốt. Bản bị lỗi chắc chắn không nhận được tin nhắn; chỉ bản hoạt động tốt mới có thể nhận tin nhắn, với xác suất 50%. Chọn ngẫu nhiên một bản phần mềm, xác suất để bản đó nhận được tin nhắn là bao nhiêu?", 0.4, "Xác suất tốt là 0,8. Nhân 0,5 được 0,4."],
      ["Trong một hệ thống phần mềm, 20% số bản bị lỗi và 80% số bản hoạt động tốt. Bản bị lỗi chắc chắn không nhận được tin nhắn; chỉ bản hoạt động tốt mới có thể nhận tin nhắn, với xác suất 50%. Chọn ngẫu nhiên một bản phần mềm, xác suất để bản đó KHÔNG nhận được tin nhắn là bao nhiêu?", 0.6, "Cộng 0,2 bản lỗi và 0,8 × 0,5 bản tốt không nhận tin."],
      ["Trong một hệ thống phần mềm, 20% số bản bị lỗi và 80% số bản hoạt động tốt. Bản bị lỗi chắc chắn không nhận được tin nhắn; chỉ bản hoạt động tốt mới có thể nhận tin nhắn, với xác suất 50%. Giả sử kiểm tra ngẫu nhiên một bản và thấy bản đó KHÔNG nhận được tin nhắn. Xác suất để bản phần mềm này bị lỗi là bao nhiêu?", 0.3333333333333333, "Mọi bản lỗi đều không nhận tin.", "Chia 0,2 cho 0,2 + 0,4 được một phần ba."],
      ["Trong hệ thống phần mềm trên (20% bản lỗi luôn không nhận tin; 80% bản tốt nhận tin với xác suất 50%), vì sao việc một bản KHÔNG nhận được tin nhắn vẫn chưa đủ để khẳng định bản đó có lỗi?", ["Một nửa số bản tốt cũng không nhận tin", "Bản lỗi luôn nhận tin", "Bản tốt luôn nhận tin", "Tin luôn đến muộn"], "Trong 100 bản điển hình, 40 bản tốt cũng không nhận tin."],
      ["Trong hệ thống phần mềm trên, gọi `loi` và `tin` là hai mảng Boolean cho biết từng bản có bị lỗi hay không và có nhận được tin nhắn hay không. Nếu dữ liệu có ít nhất một bản không nhận tin, biểu thức `loi[~tin].mean()` ước lượng xác suất nào?", ["P(lỗi khi không nhận tin)", "P(không nhận tin khi lỗi)", "P(lỗi)", "P(nhận tin)"], "Dấu ~ đảo điều kiện nhận tin. Lấy trung bình lỗi trong nhóm đã lọc."],
    ]
  },
  {
    week: 8, topic: 3, title: "Lợi nhuận nhiều lần bán",
    source: "Điều chỉnh dữ kiện từ PS06 · Bài 16", lessonWeek: "6", section: 3,
    formula: "E(S_n)=n\\mu,\\quad \\mathrm{SD}(S_n)=\\sqrt n\\,\\sigma",
    legend: "$\\mu$ và $\\sigma$ là kỳ vọng và độ lệch chuẩn lợi nhuận của 1 máy; $S_n$ là tổng lợi nhuận của $n$ máy độc lập.",
    items: [
      ["Mỗi chiếc máy ảnh xuất xưởng đạt chuẩn với xác suất $0{,}8$ (và hỏng với xác suất $0{,}2$), độc lập giữa các máy. Máy đạt chuẩn bán lãi 1 triệu đồng, máy hỏng bị lỗ 2 triệu đồng. Tính lợi nhuận kỳ vọng của một máy ảnh (triệu đồng).", 0.4, "Cộng 0,8 × 1 và 0,2 × (−2) được 0,4."],
      ["Mỗi máy ảnh đạt chuẩn với xác suất $0{,}8$ (lãi 1 triệu đồng) và hỏng với xác suất $0{,}2$ (lỗ 2 triệu đồng), độc lập nhau. Tính phương sai lợi nhuận của một máy ảnh (đơn vị $(\\text{triệu đồng})^2$).", 1.44, "Mômen hai bằng 0,8 + 0,2 × 4 = 1,6.", "Trừ bình phương kỳ vọng 0,4² được 1,44."],
      ["Bán 100 chiếc máy ảnh độc lập. Biết tổng lợi nhuận $S$ có kỳ vọng $40$ triệu đồng và độ lệch chuẩn $\\mathrm{SD} = 12$ triệu đồng. Dùng định lý giới hạn trung tâm (CLT) với $\\Phi(-1) \\approx 0{,}159$, tính xấp xỉ xác suất tổng lợi nhuận dưới 28 triệu đồng.", 0.159, "Chuẩn hóa mốc 28 thành (28 − 40)/12 = −1.", "Bỏ qua hiệu chỉnh liên tục, xác suất xấp xỉ Φ(−1)."],
      ["Mỗi máy ảnh đạt chuẩn lãi 1 triệu đồng, máy hỏng lỗ 2 triệu đồng. Nếu trong đợt bán 100 máy có đúng $K$ máy hỏng (và $100 - K$ máy đạt chuẩn), tổng lợi nhuận cả đợt (triệu đồng) được biểu diễn theo $K$ bằng công thức nào?", ["100 − 3K", "100 − 2K", "100 + K", "3K − 100"], "Có 100 − K máy đạt và K máy lỗ 2 triệu."],
      ["Với đợt bán 100 máy độc lập (xác suất hỏng $0{,}2$, tổng lãi $100 - 3K$ triệu), ta mô phỏng 10.000 đợt bằng `k = rng.binomial(100, 0.2, 10000)`. Biểu thức `np.mean(100 - 3*k < 0)` ước lượng đại lượng nào?", ["Xác suất lỗ cả đợt", "Tỉ lệ máy hỏng", "Lãi trung bình", "Số máy hỏng"], "Mỗi lượt mô phỏng một đợt 100 máy. Đếm tỉ lệ đợt có lãi âm."],
    ]
  },
  {
    week: 9, topic: 1, title: "Khoảng t",
    source: "Dựa trên PS09 · Bài 9", lessonWeek: "9", section: 3,
    formula: "\\bar x\\pm t^*\\frac{s}{\\sqrt n}",
    legend: "$t^*$ là mốc tới hạn phân phối Student $t$ với $\\mathrm{df} = n - 1$ bậc tự do; $s$ là độ lệch chuẩn mẫu.",
    items: [
      ["Từ một mẫu ngẫu nhiên độc lập cỡ $n = 36$ lấy từ tổng thể chuẩn (chưa biết $\\sigma$), ta tính được khoảng tin cậy $t$ mức 95% cho trung bình $\\mu$ là $(18{,}985;\\, 21{,}015)$. Trung bình mẫu $\\bar{x}$ bằng bao nhiêu?", 20.0, "Cộng hai cận được 40 rồi chia 2."],
      ["Từ một mẫu chuẩn độc lập cỡ $n = 36$ (chưa biết $\\sigma$), khoảng tin cậy $t$ mức 95% là $(18{,}985;\\, 21{,}015)$. Biên sai số $\\mathrm{ME}$ (nửa độ rộng khoảng) bằng bao nhiêu?", 1.015, "Độ rộng bằng 21,015 − 18,985 = 2,03. Chia đôi được 1,015."],
      ["Từ mẫu chuẩn độc lập cỡ $n = 36$, khoảng tin cậy $t$ 95% là $(18{,}985;\\, 21{,}015)$ (biên sai số $1{,}015$). Biết mốc tới hạn $t^* = 2{,}03$, tính độ lệch chuẩn mẫu $s$.", 3.0, "Biên 1,015 chia 2,03 được SE = 0,5.", "Nhân căn 36 được s = 3."],
      ["Khi xây dựng khoảng tin cậy 95% cho trung bình của mẫu chuẩn độc lập cỡ $n = 36$ nhưng chưa biết $\\sigma$, vì sao ta phải dùng phân phối $t$ thay cho phân phối chuẩn tắc $z$?", ["Phải ước lượng σ bằng s", "Vì n chẵn", "Vì mức 95%", "Vì trung bình dương"], "Dùng s thay σ làm phát sinh bất định. Với mẫu chuẩn dùng t có 35 bậc tự do."],
      ["Muốn tìm mốc tới hạn dương $t^*$ cho khoảng tin cậy $t$ hai phía mức 95% với cỡ mẫu $n = 36$ trong SciPy, ta dùng lệnh nào?", ["t.ppf(.975,35)", "t.ppf(.95,35)", "t.ppf(.975,36)", "norm.ppf(.95)"], "Chia 5% đều hai đuôi nên xác suất tích lũy là 0,975. Bậc tự do bằng 35."],
    ]
  },
  {
    week: 9, topic: 2, title: "Khoảng cho tỉ lệ",
    source: "Điều chỉnh dữ kiện từ PS09 · Bài 13", lessonWeek: "9", section: 4,
    formula: "\\hat p\\pm z^*\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}",
    legend: "$\\hat{p}$ là tỉ lệ mẫu, $n$ là cỡ mẫu, $z^*$ là phân vị chuẩn tắc tương ứng mức tin cậy đã chọn.",
    items: [
      ["Kiểm tra ngẫu nhiên 100 vi mạch độc lập thì có 80 vi mạch qua kiểm tra. Dùng khoảng tin cậy Wald mức 95% ($z^* = 1{,}96$). Tính tỉ lệ đạt mẫu $\\hat{p}$.", 0.8, "Lấy 80/100 = 0,8."],
      ["Trong 100 vi mạch độc lập có 80 vi mạch qua kiểm tra ($\\hat{p} = 0{,}8$). Dùng khoảng Wald mức 95% ($z^* = 1{,}96$), tính sai số chuẩn ước lượng $\\mathrm{SE}$.", 0.04, "Tính 0,8 × 0,2 rồi chia 100 được 0,0016.", "Lấy căn được 0,04."],
      ["Trong 100 vi mạch độc lập có 80 vi mạch qua kiểm tra ($\\hat{p} = 0{,}8$, $\\mathrm{SE} = 0{,}04$). Dùng khoảng tin cậy Wald mức 95% với $z^* = 1{,}96$, tính cận dưới của khoảng.", 0.7216, "Biên bằng 1,96 × 0,04 = 0,0784.", "Lấy 0,8 − 0,0784."],
      ["Trong 100 vi mạch độc lập có 80 vi mạch qua kiểm tra và 20 vi mạch trượt. Theo quy tắc «mỗi loại có ít nhất 10 quan sát», xấp xỉ chuẩn cho khoảng tin cậy tỉ lệ có phù hợp không?", ["Có, 80 đạt và 20 trượt", "Không, vì mẫu dưới 1000", "Không, vì tỉ lệ khác 0,5", "Có, vì chỉ cần n dương"], "Cả hai số đếm đều đạt ngưỡng 10 và các phép thử độc lập."],
      ["Trong bài toán 80/100 vi mạch đạt, đặt `p = 0.8` và `n = 100`. Biểu thức `np.sqrt(p*(1 - p)/n)` tính đại lượng nào?", ["Sai số chuẩn", "Phương sai mẫu", "Cận trên", "Biên 95%"], "Đây là căn phương sai ước lượng của tỉ lệ, chưa nhân mốc tới hạn."],
    ]
  },
  {
    week: 9, topic: 3, title: "Mức tin cậy",
    source: "Dựa trên PS09 · Bài 3", lessonWeek: "9", section: 2,
    formula: "E=z^*\\cdot\\mathrm{SE},\\quad \\mathrm{SE}\\propto \\frac{1}{\\sqrt n}",
    legend: "$E$ (hay $\\mathrm{ME}$) là biên sai số, $\\mathrm{SE}$ là sai số chuẩn khi giữ nguyên độ phân tán tổng thể.",
    items: [
      ["Chọn ngẫu nhiên 64 bệnh nhân, ta thu được khoảng tin cậy 95% đối xứng cho thời gian chờ trung bình là từ 128 đến 147 phút. Tâm của khoảng (trung bình mẫu) là bao nhiêu phút?", 137.5, "Lấy (128 + 147)/2."],
      ["Chọn ngẫu nhiên 64 bệnh nhân, khoảng tin cậy 95% đối xứng cho thời gian chờ trung bình là từ 128 đến 147 phút. Biên sai số (nửa độ rộng khoảng) là bao nhiêu phút?", 9.5, "Lấy nửa độ rộng 19 phút."],
      ["Với 64 bệnh nhân, khoảng 95% đối xứng cho thời gian chờ trung bình là từ 128 đến 147 phút (biên sai số $9{,}5$ phút). Nếu tăng cỡ mẫu lên 256 bệnh nhân (giữ nguyên mức tin cậy và độ phân tán), biên sai số mới bằng bao nhiêu phút?", 4.75, "Cỡ mẫu gấp bốn nên SE giảm một nửa.", "Biên mới bằng 9,5/2."],
      ["Khi báo cáo khoảng tin cậy 95% cho thời gian chờ trung bình $\\mu$ của bệnh nhân là từ 128 đến 147 phút, con số «95%» mô tả đúng điều gì?", ["Tỉ lệ khoảng chứa μ khi lặp quy trình nhiều lần", "Tỉ lệ bệnh nhân chờ trong khoảng", "Xác suất trung bình mẫu nằm trong khoảng", "Tỉ lệ người được chọn"], "Mỗi mẫu tạo một khoảng khác nhau. Tham số tổng thể cố định."],
      ["Trong mô phỏng nhiều lần lấy mẫu, gọi `cover` là mảng Boolean đánh dấu `True` nếu khoảng tin cậy lập ra chứa trung bình tổng thể $\\mu$ (và `False` nếu không). Biểu thức `cover.mean()` tính đại lượng nào?", ["Tỉ lệ bao phủ thực nghiệm", "Trung bình thời gian", "Biên sai số", "Độ rộng khoảng"], "Mỗi lần chứa μ góp 1, lấy trung bình trên các lần lấy mẫu."],
    ]
  },
  {
    week: 10, topic: 1, title: "Mẫu bootstrap",
    source: "Dựa trên PS10 · Bài 1", lessonWeek: "10", section: 1,
    formula: "N=n^n",
    legend: "$n$ là số vị trí của mẫu gốc; $N$ đếm tất cả các dãy rút có thứ tự và có hoàn lại gồm $n$ lượt.",
    items: [
      ["Cho mẫu gốc gồm 4 thời gian khởi động: 8, 10, 12, 14 giây. Quy trình bootstrap rút ngẫu nhiên đều 4 lượt CÓ hoàn lại từ 4 vị trí này. Có tất cả bao nhiêu dãy vị trí có thứ tự có thể tạo ra?", 256.0, "Mỗi lượt có 4 lựa chọn độc lập. Có 4⁴ = 256 dãy."],
      ["Cho mẫu gốc gồm 4 thời gian khởi động theo thứ tự vị trí 1→4 là: 8, 10, 12, 14 giây. Một mẫu bootstrap rút được các vị trí 1, 1, 3, 4 (đánh số từ 1). Trung bình của mẫu bootstrap này là bao nhiêu giây?", 10.5, "Dãy là 8, 8, 12, 14. Chia tổng 42 cho 4."],
      ["Cho mẫu gốc gồm 4 thời gian khởi động (8, 10, 12, 14 giây). Khi rút 4 lượt ngẫu nhiên đều CÓ hoàn lại để lập một mẫu bootstrap, xác suất để vị trí 1 không xuất hiện lần nào là bao nhiêu?", 0.31640625, "Mỗi lượt tránh vị trí 1 với xác suất 3/4.", "Bốn lượt cho (3/4)⁴."],
      ["Với mẫu gốc 4 thời gian khởi động (8, 10, 12, 14 giây), nếu ta rút đủ 4 lượt nhưng KHÔNG hoàn lại (thay vì có hoàn lại), điều gì sẽ xảy ra với trung bình của mọi mẫu rút được?", ["Trung bình luôn bằng 11", "Trung bình luôn bằng 8", "Trung bình tăng", "Chỉ rút được một thứ tự"], "Mỗi mẫu chỉ đổi thứ tự bốn giá trị nên tổng luôn là 44."],
      ["Với `x` là mảng chứa mẫu gốc 4 thời gian khởi động, lệnh `rng.choice(x, 4, replace=True)` trong NumPy tạo ra kết quả gì?", ["Một mẫu bootstrap", "Bốn trung bình bootstrap", "Một hoán vị bắt buộc", "Bốn tổng thể"], "Lệnh rút 4 giá trị có hoàn lại trong một lần tạo mẫu."],
    ]
  },
  {
    week: 10, topic: 2, title: "Khoảng bootstrap",
    source: "Dựa trên PS10 · Bài 3", lessonWeek: "10", section: 1,
    formula: "\\mathrm{CI}=[q_{0{,}025},\\;q_{0{,}975}]",
    legend: "$q$ là phân vị của dãy thống kê bootstrap; độ lệch chuẩn (SD) của dãy thống kê bootstrap ước lượng $\\mathrm{SE}$.",
    items: [
      ["Mẫu tuổi thọ của 80 viên pin có trung bình mẫu 412 giờ. Thực hiện bootstrap, độ lệch chuẩn (SD) của các trung bình bootstrap là 8,2 giờ. Sai số chuẩn bootstrap ($\\mathrm{SE}_{\\text{boot}}$) bằng bao nhiêu giờ?", 8.2, "Dùng trực tiếp SD của các trung bình đã lấy mẫu lại."],
      ["Mẫu tuổi thọ 80 viên pin có trung bình 412 giờ. Dãy trung bình bootstrap có $\\mathrm{SD} = 8{,}2$ giờ, với hai phân vị 2,5% và 97,5% lần lượt là 396,5 giờ và 428,7 giờ. Khoảng tin cậy bootstrap phân vị 95% là khoảng nào?", ["396,5 đến 428,7", "403,8 đến 420,2", "396,5 đến 412", "412 đến 428,7"], "Hai phân vị đã cho chừa 2,5% ở mỗi đuôi."],
      ["Mẫu tuổi thọ 80 viên pin có trung bình 412 giờ và sai số chuẩn bootstrap $\\mathrm{SE}_{\\text{boot}} = 8{,}2$ giờ. Nếu lập khoảng đối xứng $\\bar{x} \\pm 2\\cdot \\mathrm{SE}_{\\text{boot}}$ (dùng mốc $2$), cận dưới của khoảng bằng bao nhiêu giờ?", 395.6, "Biên sai số bằng 2 × 8,2 = 16,4 giờ.", "Cận dưới là 412 − 16,4 = 395,6 giờ."],
      ["Trong bài toán ước lượng tuổi thọ 80 viên pin bằng bootstrap ở trên, việc tăng số lượt lấy mẫu lại (tăng $B$) chủ yếu mang lại tác dụng gì?", ["Giảm dao động do mô phỏng", "Tăng số pin thật", "Xóa thiên lệch chọn mẫu", "Buộc SE về 0"], "Rút lại nhiều hơn làm ước lượng phân vị ổn định hơn trên cùng mẫu gốc."],
      ["Gọi `m` là mảng chứa các trung bình bootstrap của tuổi thọ pin. Lệnh NumPy nào trả về hai cận của khoảng phân vị 95%?", ["np.quantile(m,[.025,.975])", "np.mean(m)", "np.std(m)", "np.quantile(m,[.05,.95])"], "quantile nhận xác suất từ 0 đến 1. Hai mốc 0,05 và 0,95 chỉ bao giữa 90%."],
    ]
  },
  {
    week: 10, topic: 3, title: "Kiểm định chính xác",
    source: "Dựa trên PS10 · Bài 7", lessonWeek: "10", section: 2,
    formula: "K\\sim\\mathrm{Bin}(n,p_0),\\quad p_{\\mathrm{value}}=P_0(K\\le k)",
    legend: "$K$ đếm số sản phẩm lỗi dưới $H_0: p = p_0$; đuôi trái $P_0(K \\le k)$ ứng với câu hỏi tỉ lệ lỗi có giảm hay không.",
    items: [
      ["Kiểm tra 20 sản phẩm độc lập thì thấy có 4 sản phẩm bị lỗi. Ta muốn kiểm định ở mức ý nghĩa $\\alpha = 5\\%$ xem tỉ lệ lỗi $p$ có giảm xuống dưới mốc 30% hay không. Đối thuyết $H_1$ là gì?", ["p < 0,30", "p > 0,30", "p = 0,30", "p ≠ 0,30"], "Mục tiêu đặt trước là giảm, nên xét phía trái."],
      ["Kiểm tra 20 sản phẩm độc lập có 4 lỗi để kiểm định tỉ lệ lỗi có giảm so với mốc 30% ($H_0: p = 0{,}30$). Dưới giả thuyết không $H_0$, số sản phẩm lỗi kỳ vọng bằng mấy?", 6.0, "Nhân 20 với 0,3 được 6."],
      ["Kiểm tra 20 sản phẩm độc lập có 4 lỗi để kiểm định tỉ lệ lỗi giảm so với 30% ở mức ý nghĩa $\\alpha = 5\\%$. Biết giá trị p là $P_0(K \\le 4) = 0{,}238$, quyết định nào sau đây đúng?", ["Chưa bác bỏ H₀", "Bác bỏ H₀", "Khẳng định p bằng 0,20", "Khẳng định không thể giảm"], "Giá trị p bằng 0,238 lớn hơn 0,05. Chưa đủ bằng chứng giảm."],
      ["Kiểm tra 20 sản phẩm độc lập có 4 lỗi để kiểm định tỉ lệ lỗi có giảm so với mốc 30%. Theo quy tắc «kỳ vọng mỗi loại ít nhất bằng 10», vì sao ta nên ưu tiên kiểm định nhị thức chính xác thay vì xấp xỉ chuẩn?", ["Số lỗi kỳ vọng chỉ là 6", "Vì p₀ khác 0", "Vì có 20 quan sát độc lập", "Vì đuôi trái không dùng được chuẩn"], "Số lỗi kỳ vọng dưới H₀ chưa đạt ngưỡng 10."],
      ["Trong 20 sản phẩm độc lập có 4 lỗi, ta kiểm định phía trái xem tỉ lệ lỗi có giảm dưới 30% hay không. Lệnh SciPy nào tính đúng giá trị p $P_0(K \\le 4)$?", ["binom.cdf(4,20,.3)", "binom.pmf(4,20,.3)", "binom.sf(4,20,.3)", "binom.cdf(3,20,.3)"], "cdf tại 4 cộng toàn bộ xác suất từ 0 đến 4, gồm cả giá trị quan sát."],
    ]
  },
  {
    week: 11, topic: 1, title: "Kiểm định trung bình",
    source: "Điều chỉnh dữ kiện từ PS11 · Bài 3", lessonWeek: "11", section: 1,
    formula: "t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}",
    legend: "$\\mu_0$ là mốc theo $H_0$; với mẫu chuẩn ước lượng $\\sigma$ bằng $s$, thống kê $t$ có $\\mathrm{df} = n - 1$ bậc tự do.",
    items: [
      ["Đo thời gian thoát hiểm của 25 công nhân độc lập (giả sử tuân theo phân phối chuẩn), thu được trung bình mẫu $\\bar{x} = 370$ giây và độ lệch chuẩn mẫu $s = 25$ giây. Ta muốn kiểm định xem thời gian thoát trung bình $\\mu$ có vượt quá 6 phút hay không. Đối thuyết $H_1$ viết theo đơn vị giây là gì?", ["μ > 360", "μ < 360", "μ = 360", "μ > 6"], "Đổi 6 phút thành 360 giây. Vượt ứng với đuôi phải."],
      ["Đo thời gian thoát hiểm của 25 công nhân độc lập (giả sử chuẩn): $\\bar{x} = 370$ giây, $s = 25$ giây. Kiểm định xem trung bình có vượt 6 phút ($360$ giây) hay không. Tính giá trị thống kê kiểm định $t$.", 2.0, "SE = 25/5 = 5 giây.", "Lấy (370 − 360)/5 = 2."],
      ["Với 25 công nhân độc lập ($\\bar{x} = 370$ giây, $s = 25$ giây, mốc 6 phút = 360 giây), ta tính được $t = 2$. Ở mức ý nghĩa 5%, ngưỡng tới hạn một phía là $1{,}711$ và hai phía là $2{,}064$. Kết luận bác bỏ $H_0$ đúng trong trường hợp nào?", ["Chỉ phía phải", "Chỉ hai phía", "Cả hai", "Không trường hợp nào"], "t = 2 lớn hơn 1,711 nhưng nhỏ hơn 2,064."],
      ["Trong kiểm định thời gian thoát hiểm của 25 công nhân, vì sao ta phải chọn đối thuyết một phía hay hai phía TRƯỚC khi xem số liệu?", ["Để kiểm soát xác suất sai loại I", "Để giảm s về 0", "Để tăng cỡ mẫu", "Để t luôn dương"], "Chọn đuôi thuận lợi sau khi xem dữ liệu có thể làm xác suất bác bỏ nhầm vượt mức đặt trước."],
      ["Với mẫu $n = 25$ công nhân độc lập và thống kê quan sát $t = 2$, lệnh SciPy nào tính đúng giá trị p cho kiểm định phía phải ($H_1: \\mu > 360$)?", ["t.sf(2,24)", "t.cdf(2,24)", "t.sf(2,25)", "2*t.sf(2,24)"], "Dùng đuôi phải với 25 − 1 = 24 bậc tự do."],
    ]
  },
  {
    week: 11, topic: 2, title: "Kiểm định một tỉ lệ",
    source: "Điều chỉnh dữ kiện từ PS11 · Bài 9", lessonWeek: "11", section: 1,
    formula: "z=\\frac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}",
    legend: "$p_0$ là mốc tỉ lệ cố định dưới $H_0$; lưu ý sai số chuẩn $\\mathrm{SE}_0$ phải tính theo $p_0$, không dùng $\\hat{p}$.",
    items: [
      ["Khảo sát 1.000 khách hàng độc lập thì có 300 người thích công thức sản phẩm mới. Ta muốn kiểm định xem tỉ lệ thích công thức mới có vượt mốc cố định 24% hay không. Tỉ lệ mẫu $\\hat{p}$ bằng bao nhiêu?", 0.3, "Lấy 300/1000 = 0,3."],
      ["Khảo sát 1.000 khách hàng độc lập có 300 người thích công thức mới; ta kiểm định tỉ lệ có vượt mốc 24% ($H_0: p = 0{,}24$). Dưới giả thuyết không $H_0$, số khách kỳ vọng thích sản phẩm là bao nhiêu người?", 240.0, "Nhân 1000 với 0,24 được 240. Số còn lại kỳ vọng là 760."],
      ["Khảo sát 1.000 khách hàng độc lập có 300 người thích công thức mới ($\\hat{p} = 0{,}30$), kiểm định so với mốc $p_0 = 0{,}24$. Biết sai số chuẩn dưới $H_0$ là $\\mathrm{SE}_0 \\approx 0{,}0135$, hãy tính thống kê kiểm định $z$.", 4.444444444444445, "Hiệu tỉ lệ là 0,30 − 0,24 = 0,06.", "Chia 0,06 cho 0,0135 được 40/9."],
      ["Trong kiểm định một phía xem tỉ lệ khách thích công thức mới có vượt mốc 24% hay không, ta thu được $z \\approx 4{,}44$, vượt xa ngưỡng phải mức 5% là $1{,}645$. Kết luận nào sau đây đúng?", ["Có bằng chứng tỉ lệ vượt 24%", "Chứng minh p bằng 30%", "Không bác bỏ H₀", "Tỉ lệ chắc chắn dưới 24%"], "Thống kê vượt mốc phải. Kết luận chỉ áp dụng cho so sánh với mốc cố định."],
      ["Khi kiểm định một tỉ lệ với mốc $p_0 = 0{,}24$ và cỡ mẫu $n = 1.000$, lệnh NumPy nào tính đúng sai số chuẩn dưới giả thuyết không ($\\mathrm{SE}_0$)?", ["np.sqrt(.24*.76/1000)", "np.sqrt(.3*.7/1000)", ".24*.76", "np.sqrt(300)"], "Thay p₀ = 0,24 vào phương sai của tỉ lệ mẫu rồi lấy căn."],
    ]
  },
  {
    week: 11, topic: 3, title: "Sai lầm và lực kiểm định",
    source: "Điều chỉnh dữ kiện từ PS11 · Bài 15", lessonWeek: "11", section: 4,
    formula: "\\mathrm{Power}=1-\\beta",
    legend: "$\\alpha$ là xác suất báo động giả khi $H_0$ đúng; $\\beta$ là xác suất bỏ sót ở một mức vi phạm cụ thể.",
    items: [
      ["Một hệ thống giám sát nhiệt độ nước thải sẽ phát báo động khi có bằng chứng nhiệt độ trung bình $\\mu$ vượt ngưỡng $150^\\circ\\text{F}$ ($H_0: \\mu = 150^\\circ\\text{F}$). Khi nước đúng ngưỡng $\\mu = 150^\\circ\\text{F}$, tỉ lệ báo động là 5%; khi nước quá nóng ở $\\mu = 155^\\circ\\text{F}$, tỉ lệ báo động là 80%. Xác suất sai lầm loại I ($\\alpha$) tại $150^\\circ\\text{F}$ bằng bao nhiêu?", 0.05, "Đúng ngưỡng vẫn báo động là bác bỏ nhầm. Tỉ lệ này bằng 5%."],
      ["Hệ thống báo động khi có bằng chứng $\\mu > 150^\\circ\\text{F}$. Khi $\\mu = 150^\\circ\\text{F}$, tỉ lệ báo là 5%; khi $\\mu = 155^\\circ\\text{F}$, tỉ lệ báo là 80%. Xác suất sai lầm loại II ($\\beta$) tại mức $\\mu = 155^\\circ\\text{F}$ bằng bao nhiêu?", 0.2, "Khi thực sự vượt, không báo động có xác suất 1 − 0,8 = 0,2."],
      ["Hệ thống báo động khi có bằng chứng $\\mu > 150^\\circ\\text{F}$. Khi $\\mu = 150^\\circ\\text{F}$, tỉ lệ báo là 5%; khi $\\mu = 155^\\circ\\text{F}$, tỉ lệ báo là 80%. Lực kiểm định (Power) tại mức $\\mu = 155^\\circ\\text{F}$ bằng bao nhiêu?", 0.8, "Lực là xác suất phát hiện đúng khi có vi phạm, ở đây là 80%."],
      ["Trong tình huống hệ thống báo động khi nước thải vượt $150^\\circ\\text{F}$, sai lầm loại II ứng với sự cố thực tế nào?", ["Bỏ sót khi nước quá nóng", "Báo khi đúng ngưỡng", "Đo nhiệt độ hai lần", "Phát hiện đúng vi phạm"], "Không bác bỏ H₀ khi μ thực sự vượt ngưỡng là bỏ sót."],
      ["Trong tình huống báo động nước vượt $150^\\circ\\text{F}$, gọi `alarm` là mảng Boolean ghi kết quả mô phỏng tại nhiệt độ thực $\\mu = 155^\\circ\\text{F}$ (`True` là có báo động). Biểu thức `(~alarm).mean()` ước lượng đại lượng nào?", ["β tại 155°F", "α", "Lực tại 155°F", "Nhiệt độ trung bình"], "Đảo alarm để đếm lần không báo dù nhiệt độ thực vượt ngưỡng."],
    ]
  },
  {
    week: 12, topic: 1, title: "Kết quả tiềm năng",
    source: "Điều chỉnh dữ kiện từ PS12 · Bài 5", lessonWeek: "12", section: 2,
    formula: "\\tau_i=Y_i(1)-Y_i(0),\\quad \\mathrm{ATE}=\\frac1n\\sum_i\\tau_i",
    legend: "$\\mathrm{ATT}$ là trung bình $\\tau_i$ trên nhóm nhận can thiệp; $\\mathrm{ATC}$ là trung bình $\\tau_i$ trên nhóm không nhận.",
    items: [
      ["Cho cặp kết quả tiềm năng $(Y_i(1),\\, Y_i(0)) = (\\text{điểm cách mới},\\, \\text{điểm cách cũ})$ của 4 người: nhóm nhận cách mới gồm $(72, 70)$ và $(75, 72)$; nhóm không nhận gồm $(71, 75)$ và $(74, 80)$. Tác động cá thể $\\tau_i = Y_i(1) - Y_i(0)$ của người có cặp $(71, 75)$ bằng bao nhiêu?", -4.0, "Lấy mới trừ cũ, 71 − 75 = −4."],
      ["Cho cặp điểm (cách mới, cách cũ) của 4 người: nhóm nhận gồm $(72, 70)$, $(75, 72)$; nhóm không nhận gồm $(71, 75)$, $(74, 80)$. Tính tác động trung bình toàn bộ $\\mathrm{ATE}$.", -1.25, "Bốn hiệu là 2, 3, −4, −6.", "Lấy tổng −5 chia 4."],
      ["Cho cặp điểm (cách mới, cách cũ) của 4 người: nhóm nhận gồm $(72, 70)$, $(75, 72)$; nhóm không nhận gồm $(71, 75)$, $(74, 80)$. Tính tác động trung bình trên nhóm được nhận can thiệp ($\\mathrm{ATT}$).", 2.5, "Nhóm nhận có hiệu 2 và 3, trung bình 2,5."],
      ["Với 4 người có cặp điểm (mới, cũ) ở nhóm nhận là $(72, 70)$, $(75, 72)$ và nhóm không nhận là $(71, 75)$, $(74, 80)$, vì sao $\\mathrm{ATT} = 2{,}5$ lại lớn hơn $\\mathrm{ATE} = -1{,}25$?", ["Nhóm không nhận có tác động trung bình âm", "ATT dùng cả bốn người", "ATE bỏ nhóm nhận", "Hai nhóm khác cỡ"], "ATC = (−4 − 6)/2 = −5 kéo trung bình chung xuống."],
      ["Với 4 người trong bảng kết quả tiềm năng trên, gọi `d` là mảng tác động cá thể $\\tau_i$ và `z` là mảng chỉ báo nhận can thiệp (`z = 1` cho nhóm nhận, `0` cho nhóm không nhận). Biểu thức `d[z == 0].mean()` tính đại lượng nào?", ["ATC", "ATT", "ATE", "Điểm quan sát trung bình"], "Lọc z bằng 0 rồi lấy trung bình tác động của nhóm không nhận."],
    ]
  },
  {
    week: 12, topic: 2, title: "Giả định nhân quả",
    source: "Dựa trên PS12 · Bài 8", lessonWeek: "12", section: 3,
    formula: "0<P(Z=1\\mid X=x)<1",
    legend: "$Z$ chỉ trạng thái nhận can thiệp; điều kiện chồng lấn yêu cầu cả hai lựa chọn đều khả thi ở mọi tầng $X$.",
    items: [
      ["Trong một nghiên cứu nhân quả, kết quả của một người bị ảnh hưởng bởi việc người hàng xóm có nhận can thiệp hay không. Giả định nhân quả nào bị đe dọa?", ["Không can nhiễu giữa người", "Chồng lấn", "Phân phối chuẩn", "Cỡ mẫu bằng nhau"], "Cùng can thiệp cá nhân vẫn có thể cho kết quả khác tùy người xung quanh."],
      ["Trong một nghiên cứu y học, mức độ nặng của bệnh không được ghi nhận lại nhưng đồng thời ảnh hưởng đến cả quyết định chọn thuốc lẫn kết quả hồi phục. Giả định nhân quả nào bị nghi ngờ vi phạm?", ["Không nhiễu chưa đo", "Chồng lấn", "Phương sai bằng nhau", "Không có ngoại lai"], "Một nguyên nhân chung chưa được kiểm soát làm hai nhóm khó so sánh."],
      ["Theo quy định y tế, một nhóm bệnh nhân bị cấm hoàn toàn không được dùng thuốc mới. Xác suất nhận thuốc mới $P(Z = 1 \\mid X)$ trong nhóm này bằng bao nhiêu?", 0.0, "Quy định loại bỏ hoàn toàn lựa chọn mới, vi phạm chồng lấn."],
      ["Nếu một tầng bệnh nhân bị quy định cấm dùng thuốc mới, việc thu thập thêm thật nhiều người theo đúng quy định đó có khắc phục được lỗi thiếu chồng lấn không?", ["Không, xác suất vẫn bằng 0", "Có, nếu n đủ lớn", "Có, nếu chia đôi mẫu", "Có, nếu đo thêm kết quả"], "Tăng mẫu không tạo quan sát cho phương án bị cấm."],
      ["Trong bảng dữ liệu với cột `Z` nhận `1` nếu nhận thuốc mới (`0` nếu không), kết quả `df.groupby(\"tang\").Z.mean()` bằng `0` ở một tầng cho ta biết điều gì?", ["Không ai trong mẫu ở tầng đó nhận thuốc mới", "Chắc chắn bị cấm", "Thuốc không hiệu quả", "Không có nhiễu"], "Số 0 trong mẫu là dấu hiệu cần kiểm tra. Nó chưa chứng minh quy định cấm."],
    ]
  },
  {
    week: 12, topic: 3, title: "Thiết kế bắt chéo",
    source: "Dựa trên PS12 · Bài 3", lessonWeek: "12", section: 3,
    formula: "D_i=T_{i,1}-T_{i,2}",
    legend: "$D_i$ là hiệu thời gian bơi (áo nano trừ áo thường) của cùng vận động viên $i$; giá trị âm nghĩa là áo nano nhanh hơn.",
    items: [
      ["Trong một thí nghiệm so sánh đồ bơi, 20 vận động viên bơi 100 m hai lượt và tất cả đều mặc áo nano ở lượt đầu rồi mặc áo thường ở lượt sau. Có tất cả bao nhiêu cặp quan sát ghép theo từng người?", 20.0, "Mỗi người đóng góp hai lượt tạo thành một cặp."],
      ["Trong thí nghiệm 20 người bơi hai lượt (áo nano trước, áo thường sau), một vận động viên bơi hết 58 giây khi mặc áo nano và 60 giây khi mặc áo thường. Tính hiệu thời gian (áo nano trừ áo thường, đơn vị giây).", -2.0, "Lấy 58 − 60 = −2 giây."],
      ["Để cải tiến thí nghiệm với 20 vận động viên bơi hai lượt, ta chia đều 20 người vào hai thứ tự mặc áo (nano trước–thường sau và thường trước–nano sau). Mỗi thứ tự có bao nhiêu người?", 10.0, "Chia 20 người thành hai nhóm bằng nhau."],
      ["Trong thiết kế bắt chéo với 20 vận động viên bơi hai lượt, vì sao cần ngẫu nhiên hóa thứ tự mặc áo nano và áo thường thay vì để mọi người cùng mặc áo nano ở lượt đầu?", ["Tránh lẫn tác động áo với mệt hoặc quen đường bơi", "Để tăng số người", "Để mọi kết quả bằng nhau", "Để loại hết biến động"], "Nếu áo nano luôn ở lượt đầu, chênh lệch có thể do thứ tự bơi."],
      ["Gọi `ids` là mảng chứa mã của 20 vận động viên khác nhau. Lệnh NumPy `rng.permutation(ids)[:10]` trả về tập hợp nào?", ["10 người ngẫu nhiên không lặp", "10 lượt có hoàn lại", "10 người nhanh nhất", "20 người đã sắp tăng"], "Hoán vị rồi lấy 10 mã đầu có thể dùng để gán một thứ tự mặc áo."],
    ]
  },
  {
    week: 13, topic: 1, title: "Hai loại ngẫu nhiên",
    source: "Dựa trên PS13 · Bài 1", lessonWeek: "13", section: 1,
    legend: "Gán can thiệp ngẫu nhiên tạo hiệu lực nội tại (suy luận nhân quả); chọn mẫu ngẫu nhiên tạo hiệu lực khái quát (suy rộng ra tổng thể).",
    items: [
      ["Tuyển 20 tình nguyện viên rồi gán ngẫu nhiên họ vào hai nhóm (can thiệp và đối chứng) có quy mô bằng nhau. Mỗi nhóm có bao nhiêu người?", 10.0, "Chia đều 20 cho 2."],
      ["Một khảo sát chọn mẫu ngẫu nhiên trên toàn quốc nhưng không thực hiện can thiệp hay chia nhóm điều trị. Điểm mạnh chính của thiết kế này là gì?", ["Mô tả tổng thể đích", "Xác định nhân quả", "Loại mọi nhiễu", "Đảm bảo tuân thủ"], "Chọn mẫu ngẫu nhiên hỗ trợ suy rộng khi khung mẫu và phản hồi phù hợp."],
      ["Nếu một nghiên cứu muốn đồng thời hỗ trợ cả suy rộng ra tổng thể đích lẫn suy luận nhân quả trong mẫu, cần chọn thiết kế nào?", ["Chọn mẫu rồi gán nhóm đều ngẫu nhiên", "Tự nguyện và tự chọn nhóm", "Chỉ tăng cỡ mẫu", "Chỉ đo sau can thiệp"], "Chọn mẫu giúp đại diện. Gán nhóm giúp cân bằng nhiễu theo kỳ vọng."],
      ["Vì sao việc gán ngẫu nhiên cho một nhóm tình nguyện viên tuy mạnh về nhân quả nhưng vẫn chưa đủ để suy rộng kết quả ra toàn bộ tổng thể?", ["Người tình nguyện có thể khác tổng thể", "Không có nhóm chứng", "Không có kết quả", "Cỡ nhóm luôn khác"], "Gán nhóm chỉ diễn ra sau khi người tham gia đã tự chọn vào nghiên cứu."],
      ["Gọi `ids` là danh sách mã của 20 người đã được tuyển vào nghiên cứu. Lệnh `rng.permutation(ids)[:10]` dùng để chọn ra nhóm nhận điều trị tương ứng với bước ngẫu nhiên nào?", ["Gán ngẫu nhiên", "Chọn mẫu toàn quốc", "Bootstrap", "Ước lượng tác động"], "Danh sách tham gia đã có. Lệnh quyết định ai nhận điều trị."],
    ]
  },
  {
    week: 13, topic: 2, title: "Chồng lấn theo tuổi",
    source: "Dựa trên PS12 · Bài 12", lessonWeek: "12", section: 4,
    formula: "\\Delta_x=\\bar y_{1x}-\\bar y_{0x}",
    legend: "$\\Delta_x$ là hiệu trung bình (thuốc mới trừ thuốc cũ) tính riêng trong cùng một tầng tuổi $x$.",
    items: [
      ["Trong nghiên cứu so sánh thuốc hạ huyết áp mới và cũ: ở tầng đến 65 tuổi có 50 người dùng mỗi loại thuốc (huyết áp trung bình: thuốc mới 130 mmHg, thuốc cũ 138 mmHg); ở tầng trên 65 tuổi chỉ có 40 người dùng thuốc cũ (trung bình 150 mmHg) và không ai dùng thuốc mới. Tính hiệu huyết áp trung bình (mới trừ cũ) trong tầng trẻ (đến 65 tuổi).", -8.0, "Tính 130 − 138 = −8 mmHg."],
      ["Trong nghiên cứu thuốc huyết áp (tầng đến 65 tuổi: 50 người mỗi thuốc; tầng trên 65 tuổi: 40 người dùng thuốc cũ, 0 người thuốc mới), tỉ lệ người trên 65 tuổi trong nhóm dùng thuốc cũ là bao nhiêu?", 0.4444444444444444, "Có 40 người lớn tuổi trong 50 + 40 = 90 người dùng thuốc cũ."],
      ["Trong nghiên cứu thuốc huyết áp (tầng đến 65 tuổi: 50 người thuốc mới, 50 người thuốc cũ; tầng trên 65 tuổi: 0 người thuốc mới, 40 người thuốc cũ), có tất cả bao nhiêu người thuộc tầng có mặt cả hai loại thuốc?", 100.0, "Chỉ tầng đến 65 có đủ hai nhóm. Cộng 50 + 50."],
      ["Với số liệu hai tầng tuổi trên (tầng trên 65 tuổi có 40 người dùng thuốc cũ và 0 người dùng thuốc mới), vì sao khó ước lượng tác động điều trị cho toàn bộ mẫu?", ["Thiếu người cao tuổi dùng thuốc mới", "Thiếu người trẻ dùng thuốc cũ", "Hai nhóm trẻ cùng cỡ", "Huyết áp là biến số"], "Không có trung bình thuốc mới trong tầng cao tuổi để đối chiếu trực tiếp."],
      ["Trong bảng dữ liệu nghiên cứu huyết áp trên, lệnh pandas `pd.crosstab(df.tuoi_nhom, df.thuoc)` trả về bảng thông tin gì?", ["Số người theo tuổi và thuốc", "Hiệu điều trị", "Huyết áp trung bình", "Tác động cá thể"], "Bảng chéo đếm từng tổ hợp. Ô bằng 0 giúp phát hiện tầng thiếu nhóm."],
    ]
  },
  {
    week: 13, topic: 3, title: "Thí nghiệm phân khối",
    source: "Dựa trên PS13 · Bài 10", lessonWeek: "13", section: 2,
    formula: "\\Delta=\\sum_g\\frac{n_g}{n}\\Delta_g",
    legend: "$n_g$ là số người trong khối $g$ (tổng $n$ người); $\\Delta_g$ là hiệu điểm (mới trừ cũ) trong khối $g$.",
    items: [
      ["Một thí nghiệm phân khối gồm 3 khối trình độ cao, vừa và thấp có số người lần lượt là 30, 50 và 20. Điểm trung bình dạng (cách mới, cách cũ) của từng khối lần lượt là $(78, 72)$, $(72, 68)$ và $(60, 62)$. Tính hiệu điểm (mới trừ cũ) ở khối thấp.", -2.0, "Điểm mới 60 trừ 62 bằng −2."],
      ["Ba khối cao, vừa, thấp có số người lần lượt là 30, 50, 20 và điểm trung bình (mới, cũ) lần lượt là $(78, 72)$, $(72, 68)$, $(60, 62)$. Tính hiệu trung bình có trọng số theo số người của cả 3 khối.", 3.4, "Ba hiệu là 6, 4, −2.", "Tính 0,3 × 6 + 0,5 × 4 − 0,2 × 2 = 3,4."],
      ["Ba khối cao, vừa, thấp có số người 30, 50, 20 và điểm trung bình (mới, cũ) lần lượt là $(78, 72)$, $(72, 68)$, $(60, 62)$. Nếu gán cho cả ba khối trọng số bằng nhau ($1/3$ mỗi khối), hiệu trung bình bằng bao nhiêu?", 2.6666666666666665, "Cộng ba hiệu rồi chia 3, được (6 + 4 − 2)/3."],
      ["Với 3 khối cao, vừa, thấp có hiệu tác động lần lượt là $+6$, $+4$ và $-2$, vì sao khi áp dụng sang một quần thể đích có cơ cấu khối khác thì hiệu tác động chung có thể thay đổi?", ["Hiệu khác nhau giữa các khối", "Do dùng điểm nguyên", "Do có ba khối", "Do tên khối thay đổi"], "Đổi tỉ trọng làm đổi đóng góp của từng hiệu riêng."],
      ["Lệnh NumPy `np.average([6, 4, -2], weights=[3, 5, 2])` đang gán tỉ trọng phần trăm nào cho ba khối?", ["30%, 50%, 20%", "Ba phần bằng nhau", "60%, 40%, 0%", "3%, 5%, 2%"], "Hàm chia từng trọng số cho tổng 10."],
    ]
  },
  {
    week: 13, topic: 4, title: "Thử nghiệm A và B",
    source: "Dựa trên PS13 · Bài 14", lessonWeek: "13", section: 2,
    formula: "\\hat p=\\frac{k_A+k_B}{n_A+n_B},\\quad z=\\frac{\\hat p_B-\\hat p_A}{\\sqrt{\\hat p(1-\\hat p)(1/n_A+1/n_B)}}",
    legend: "$k_A, k_B$ là số lượt chuyển đổi; tỉ lệ gộp $\\hat{p}$ được dùng khi $H_0$ giả sử hai tỉ lệ bằng nhau.",
    items: [
      ["Trong một thử nghiệm A/B gán ngẫu nhiên độc lập, giao diện A có 90/1.200 người chuyển đổi, còn giao diện B có 126/1.200 người chuyển đổi. Tỉ lệ chuyển đổi của B cao hơn A bao nhiêu điểm phần trăm?", 3.0, "Chênh 36 trên 1200 bằng 0,03.", "Đổi ra 3 điểm phần trăm."],
      ["Trong thử nghiệm A/B gán ngẫu nhiên độc lập (A chuyển đổi 90/1.200, B chuyển đổi 126/1.200), tính tỉ lệ chuyển đổi gộp $\\hat{p}$ dưới giả thuyết không $H_0: p_A = p_B$.", 0.09, "Có 216 chuyển đổi trong 2400 người. Chia được 0,09."],
      ["Trong thử nghiệm A/B (A: 90/1.200; B: 126/1.200), cho sai số chuẩn gộp $\\mathrm{SE}_{\\text{gộp}} \\approx 0{,}01168$. Dùng giá trị này để tính thống kê kiểm định $z$ cho hiệu $\\hat{p}_B - \\hat{p}_A$.", 2.5684931506849313, "Hiệu tỉ lệ bằng 0,03.", "Lấy 0,03 chia 0,01168 được khoảng 2,5685."],
      ["Trong thử nghiệm A/B so sánh tỉ lệ chuyển đổi (A: 90/1.200; B: 126/1.200), ta tính được $z \\approx 2{,}57$, vượt ngưỡng hai phía mức 5% là $1{,}96$. Kết luận nào sau đây phù hợp?", ["Có bằng chứng hai tỉ lệ khác nhau", "Doanh thu tăng 3%", "Hai tỉ lệ chắc chắn bằng nhau", "Tất cả người dùng thích B"], "Đo chuyển đổi và bác bỏ giả thuyết bằng nhau ở mức 5%. Không có dữ liệu doanh thu."],
      ["Trong NumPy, đặt `p = np.array([90, 126]) / 1200`. Biểu thức `100 * np.diff(p)[0]` trả về giá trị và ý nghĩa nào?", ["3 điểm phần trăm", "3% tăng tương đối", "9% gộp", "36 người"], "np.diff lấy B trừ A. Nhân 100 chuyển sang điểm phần trăm."],
    ]
  },
  {
    week: 13, topic: 5, title: "Thuần tập và bệnh–chứng",
    source: "Dựa trên PS13 · Bài 17 + 18", lessonWeek: "13", section: 3,
    formula: "\\mathrm{RR}=\\frac{p_1}{p_0},\\quad \\mathrm{OR}=\\frac{ad}{bc}",
    legend: "$\\mathrm{RR}$ so sánh tỉ số nguy cơ (thuần tập); $\\mathrm{OR}$ là tỉ số odds, tính bằng tích chéo của bảng $2 \\times 2$.",
    items: [
      ["Xét hai nghiên cứu dịch tễ: Nghiên cứu I theo dõi theo nhóm phơi nhiễm để ghi nhận ca mắc mới (48/600 ở nhóm phơi nhiễm và 16/400 ở nhóm không phơi nhiễm). Nghiên cứu II tuyển sẵn 100 ca bệnh (60 người từng phơi nhiễm) và 150 người chứng (45 người từng phơi nhiễm). Nghiên cứu I và II lần lượt thuộc thiết kế gì?", ["Thuần tập rồi bệnh–chứng", "Bệnh–chứng rồi thuần tập", "Hai thử nghiệm", "Hai thuần tập"], "I chọn theo phơi nhiễm, II chọn theo tình trạng bệnh."],
      ["Trong Nghiên cứu I (thuần tập), số ca mắc mới ở nhóm phơi nhiễm là 48/600 và ở nhóm không phơi nhiễm là 16/400. Tính tỉ số nguy cơ $\\mathrm{RR}$ của nhóm phơi nhiễm so với nhóm không phơi nhiễm.", 2.0, "Nguy cơ lần lượt là 0,08 và 0,04.", "Lấy 0,08/0,04 = 2."],
      ["Trong Nghiên cứu II (bệnh–chứng), có 60/100 ca bệnh và 45/150 người chứng từng phơi nhiễm. Tính tỉ số odds ($\\mathrm{OR}$) phơi nhiễm của nhóm ca bệnh so với nhóm chứng.", 3.5, "Ca có 60 phơi và 40 không. Chứng có 45 phơi và 105 không.", "Tính (60 × 105)/(40 × 45) = 3,5."],
      ["Nghiên cứu II tuyển chọn cố định 100 ca bệnh và 150 người chứng. Vì sao không được lấy tỉ lệ $100/250$ làm ước lượng nguy cơ mắc bệnh của tổng thể?", ["Số ca và chứng do cách chọn mẫu quyết định", "Vì số ca nhỏ hơn số chứng", "Vì OR dương", "Vì chưa tính RR"], "Tỉ lệ ca trong mẫu phản ánh thiết kế lấy mẫu."],
      ["Trong Nghiên cứu II, nhóm ca bệnh có 60 người phơi nhiễm và 40 không phơi nhiễm; nhóm chứng có 45 người phơi nhiễm và 105 không phơi nhiễm. Với `a, b, c, d = 60, 40, 45, 105`, biểu thức nào tính đúng $\\mathrm{OR}$?", ["(a*d)/(b*c)", "(a*b)/(c*d)", "(a+c)/(b+d)", "(b*c)/(a*d)"], "Tích chéo cần lấy 60 × 105 chia cho 40 × 45."],
    ]
  },
  {
    week: 14, topic: 1, title: "Kiểm định tương quan",
    source: "Điều chỉnh dữ kiện từ PS14 · Bài 1", lessonWeek: "14", section: 1,
    formula: "t=r\\sqrt{\\frac{n-2}{1-r^2}}",
    legend: "$r$ là hệ số tương quan mẫu, $\\rho$ là tương quan tổng thể; kiểm định $t$ dùng $\\mathrm{df} = n - 2$ bậc tự do.",
    items: [
      ["Cho mẫu gồm 12 cặp quan sát độc lập có hệ số tương quan mẫu $r = 0{,}6$. Ta thực hiện kiểm định Pearson hai phía cho $H_0: \\rho = 0$ (giả sử thỏa đủ điều kiện). Bậc tự do $\\mathrm{df}$ bằng mấy?", 10.0, "Lấy 12 − 2 = 10."],
      ["Cho 12 cặp quan sát độc lập có tương quan mẫu $r = 0{,}6$, kiểm định Pearson hai phía cho $H_0: \\rho = 0$. Tính giá trị bình phương của thống kê kiểm định $t$ (tức $t^2$).", 5.625, "Thay r² = 0,36.", "Tính 0,36 × 10 chia 0,64 được 5,625."],
      ["Cho 12 cặp độc lập có $r = 0{,}6$, kiểm định Pearson hai phía cho $H_0: \\rho = 0$. Biết thống kê quan sát $t \\approx 2{,}37$ và ngưỡng hai phía mức 5% là $2{,}228$. Quyết định nào đúng?", ["Bác bỏ H₀", "Chưa bác bỏ H₀", "Chấp nhận ρ bằng 0,6", "Chưa đủ mốc"], "Trị tuyệt đối của t vượt mốc hai phía."],
      ["Trong kiểm định Pearson hai phía cho $H_0: \\rho = 0$ từ 12 cặp độc lập ($r = 0{,}6$), việc bác bỏ $H_0$ cho phép ta kết luận điều gì?", ["Có bằng chứng liên hệ tuyến tính", "Có quan hệ nhân quả", "Dự đoán luôn đúng", "ρ chắc chắn bằng 0,6"], "Kiểm định chỉ xét tương quan tổng thể có bằng 0 hay không."],
      ["Với 12 cặp độc lập ($\\mathrm{df} = 10$) và thống kê kiểm định quan sát là `u`, lệnh SciPy nào tính đúng giá trị p hai phía?", ["2*t.sf(abs(u),10)", "t.sf(u,10)", "t.cdf(u,12)", "2*t.pdf(u,10)"], "Do phân phối t đối xứng, nhân đôi đuôi phải tại trị tuyệt đối."],
    ]
  },
  {
    week: 14, topic: 2, title: "Hệ số xác định",
    source: "Dựa trên PS14 · Bài 5", lessonWeek: "14", section: 2,
    formula: "R^2=1-\\frac{\\mathrm{RSS}}{\\mathrm{TSS}}",
    legend: "$\\mathrm{RSS}$ là tổng bình phương phần dư, $\\mathrm{TSS}$ là tổng bình phương độ lệch quanh trung bình $\\bar{y}$.",
    items: [
      ["Hai mô hình hồi quy A và B được đánh giá trên cùng một tập dữ liệu có $\\mathrm{TSS} = 300$, với tổng bình phương phần dư lần lượt là $\\mathrm{RSS}_A = 60$ và $\\mathrm{RSS}_B = 90$. Tính hệ số xác định $R^2$ của mô hình A.", 0.8, "Lấy 1 − 60/300 = 0,8."],
      ["Hai mô hình hồi quy A và B trên cùng mẫu có $\\mathrm{TSS} = 300$, với $\\mathrm{RSS}_A = 60$ và $\\mathrm{RSS}_B = 90$. Tính hệ số xác định $R^2$ của mô hình B.", 0.7, "Lấy 1 − 90/300 = 0,7."],
      ["Trên cùng tập dữ liệu trên ($\\mathrm{RSS}_A = 60$, $\\mathrm{RSS}_B = 90$, $\\mathrm{TSS} = 300$), nếu đổi đơn vị của cả giá trị thật $y$ lẫn giá trị dự đoán $\\hat{y}$ từ kg sang gam (nhân 1.000), thì $\\mathrm{RSS}$ tăng lên bao nhiêu lần?", 1000000.0, "Phần dư nhân 1000. Bình phương làm RSS nhân 1000²."],
      ["Trên cùng tập dữ liệu, mô hình A có $R^2 = 0{,}8$ cao hơn mô hình B có $R^2 = 0{,}7$. Điều này chắc chắn cho thấy nhận định nào đúng?", ["A có RSS nhỏ hơn trên mẫu này", "A luôn tốt hơn ngoài mẫu", "A xác định nhân quả", "A không còn sai số"], "Cùng TSS nên R² cao hơn tương ứng RSS thấp hơn."],
      ["Gọi `y` là mảng giá trị thật và `pred` là mảng giá trị dự đoán trong NumPy. Biểu thức `1 - ((y-pred)**2).sum()/((y-y.mean())**2).sum()` tính đại lượng nào?", ["$R^2$", "RSE", "RSS", "TSS"], "Tử là tổng bình phương sai số, mẫu là tổng biến thiên. Lấy 1 trừ tỉ số."],
    ]
  },
  {
    week: 14, topic: 3, title: "Sai số chuẩn phần dư",
    source: "Điều chỉnh dữ kiện từ PS14 · Bài 5 + 7", lessonWeek: "14", section: 2,
    formula: "\\mathrm{RSE}=\\sqrt{\\frac{\\mathrm{RSS}}{n-2}}",
    legend: "$n - 2$ là bậc tự do phần dư của hồi quy đơn có hệ số chặn; $\\mathrm{RSE}$ có cùng đơn vị với $y$.",
    items: [
      ["Hai mô hình hồi quy tuyến tính đơn (có hệ số chặn) cùng dự đoán khối lượng (kg): mô hình A có $n = 32$, $\\mathrm{RSS} = 120$; mô hình B có $n = 12$, $\\mathrm{RSS} = 90$. Tính sai số chuẩn phần dư $\\mathrm{RSE}$ của mô hình A (đơn vị kg).", 2.0, "Lấy 120/30 = 4 rồi khai căn."],
      ["Hai mô hình hồi quy đơn (có hệ số chặn) dự đoán khối lượng (kg): A có $n = 32$, $\\mathrm{RSS} = 120$; B có $n = 12$, $\\mathrm{RSS} = 90$. Tính $\\mathrm{RSE}$ của mô hình B (đơn vị kg).", 3.0, "Lấy 90/10 = 9 rồi khai căn."],
      ["Hai mô hình hồi quy đơn (có hệ số chặn) dự đoán kg: A có $n = 32$, $\\mathrm{RSS} = 120$; B có $n = 12$, $\\mathrm{RSS} = 90$. $\\mathrm{RSE}$ của B lớn hơn $\\mathrm{RSE}$ của A bao nhiêu kg?", 1.0, "Hai căn lần lượt là 2 và 3 kg.", "Hiệu 3 − 2 = 1 kg."],
      ["So sánh hai hồi quy đơn A ($n = 32$, $\\mathrm{RSS} = 120$) và B ($n = 12$, $\\mathrm{RSS} = 90$), vì sao mô hình B có tổng bình phương phần dư $\\mathrm{RSS}$ nhỏ hơn nhưng lại có $\\mathrm{RSE}$ lớn hơn?", ["B có ít bậc tự do hơn", "B luôn dự đoán tốt hơn", "RSS có đơn vị kg", "Hai mẫu cùng cỡ"], "Chia 90 cho 10 được 9, lớn hơn 120 chia 30 bằng 4."],
      ["Với hồi quy tuyến tính đơn có hệ số chặn, gọi `n` và `rss` là hai mảng NumPy tương ứng. Lệnh nào tính đúng $\\mathrm{RSE}$?", ["np.sqrt(rss/(n-2))", "np.sqrt(rss/n)", "rss/(n-2)", "np.sqrt(rss*n)"], "Chia RSS cho số bậc tự do rồi lấy căn."],
    ]
  },
  {
    week: 15, topic: 1, title: "Quá khớp",
    source: "Dựa trên PS15 · Bài 1", lessonWeek: "15", section: 1,
    formula: "\\mathrm{RMSE}=\\sqrt{\\frac{\\mathrm{RSS}}{n}}",
    legend: "$\\mathrm{RMSE}$ là căn trung bình bình phương sai số trên tập dữ liệu đang xét (huấn luyện hoặc kiểm tra).",
    items: [
      ["Đánh giá ba mô hình đa thức bậc 2, 4 và 8: sai số $\\mathrm{RMSE}$ trên tập huấn luyện lần lượt là 0,41; 0,22; 0,09, còn trên tập kiểm tra lần lượt là 0,47; 0,25; 1,90. Mô hình bậc nào có $\\mathrm{RMSE}$ kiểm tra nhỏ nhất?", 4.0, "Mức 0,25 thấp nhất, ứng với bậc 4."],
      ["Ba mô hình bậc 2, 4, 8 có $\\mathrm{RMSE}$ huấn luyện lần lượt 0,41; 0,22; 0,09 và kiểm tra lần lượt 0,47; 0,25; 1,90. Ở mô hình bậc 8, hiệu $\\mathrm{RMSE}$ kiểm tra trừ $\\mathrm{RMSE}$ huấn luyện bằng mấy?", 1.81, "Lấy 1,90 − 0,09 = 1,81."],
      ["Ba mô hình bậc 2, 4, 8 có $\\mathrm{RMSE}$ kiểm tra lần lượt là 0,47; 0,25; 1,90. Biết tập kiểm tra gồm $n = 100$ điểm dữ liệu, tính tổng bình phương sai số $\\mathrm{RSS}$ trên tập kiểm tra của mô hình bậc 4.", 6.25, "Đảo công thức, RSS = n × RMSE².", "Nhân 100 với 0,25² được 6,25."],
      ["Với ba mô hình bậc 2, 4, 8 có $\\mathrm{RMSE}$ huấn luyện (0,41; 0,22; 0,09) và kiểm tra (0,47; 0,25; 1,90), bước tăng bậc nào cho thấy hiện tượng quá khớp (overfitting)?", ["Từ bậc 4 lên 8", "Từ bậc 2 lên 4", "Cả hai bước", "Không bước nào"], "Huấn luyện giảm từ 0,22 xuống 0,09 nhưng kiểm tra tăng từ 0,25 lên 1,90."],
      ["Trong NumPy, đặt `b = np.array([2, 4, 8])` là mảng các bậc đa thức. Biểu thức `b[np.argmin([0.47, 0.25, 1.9])]` trả về giá trị nào?", ["4", "1", "0,25", "8"], "argmin trả chỉ số 1 tính từ 0. Phần tử b[1] là 4."],
    ]
  },
  {
    week: 15, topic: 2, title: "Hồi quy logistic",
    source: "Dựa trên PS15 · Bài 5", lessonWeek: "15", section: 2,
    formula: "p=\\frac{1}{1+e^{-\\eta}},\\quad \\mathrm{odds}=e^\\eta",
    legend: "$\\eta$ là log-odds tuyến tính theo $x$; $p$ là xác suất dự đoán nằm trong $(0, 1)$.",
    items: [
      ["Một mô hình hồi quy logistic có phương trình log-odds là $\\eta = -4 + 0{,}08x$. Tại $x = 50$, xác suất dự đoán $p$ bằng bao nhiêu?", 0.5, "η = −4 + 4 = 0.", "Thay exp(0) = 1 được 1/2."],
      ["Một mô hình hồi quy logistic có log-odds $\\eta = -4 + 0{,}08x$. Khi tăng $x$ thêm 10 đơn vị, giá trị odds được nhân lên bao nhiêu lần? (Cho $e^{0{,}8} \\approx 2{,}23$.)", 2.23, "Log-odds tăng 0,8. Tỉ số odds là exp(0,8)."],
      ["Một mô hình hồi quy logistic có log-odds $\\eta = -4 + 0{,}08x$. Cho $\\ln(3) \\approx 1{,}10$. Tìm giá trị nguyên nhỏ nhất của $x$ để xác suất dự đoán $p$ đạt ít nhất $0{,}75$.", 64.0, "Odds phải đạt 3, nên −4 + 0,08x ≥ ln(3).", "Ngưỡng x xấp xỉ 63,75. Làm tròn lên 64."],
      ["Trong mô hình hồi quy logistic có log-odds $\\eta = -4 + 0{,}08x$, hệ số $0{,}08$ cho biết điều gì khi $x$ tăng thêm 1 đơn vị?", ["Log-odds tăng 0,08", "Xác suất tăng 8 điểm phần trăm", "Odds cộng 0,08", "Xác suất luôn gấp đôi"], "Mô hình tuyến tính theo log-odds. Xác suất thay đổi tùy điểm đầu."],
      ["Trong Python/NumPy, biến `eta` lưu giá trị log-odds $\\eta$. Công thức nào tính đúng xác suất dự đoán $p$?", ["1/(1+np.exp(-eta))", "np.exp(eta)", "1/(1+np.exp(eta))", "np.log(eta)"], "Hàm logistic dùng dấu âm trong số mũ. exp(eta) chỉ cho odds."],
    ]
  },
  {
    week: 15, topic: 3, title: "Ngưỡng phân loại",
    source: "Điều chỉnh dữ kiện từ PS15 · Bài 7 + 10 + 12", lessonWeek: "15", section: 3,
    formula: "\\mathrm{Error}=\\frac{\\mathrm{FP}+\\mathrm{FN}}{n},\\quad \\mathrm{Recall}=\\frac{\\mathrm{TP}}{\\mathrm{TP}+\\mathrm{FN}}",
    legend: "$\\mathrm{FP}$ là dương tính giả, $\\mathrm{FN}$ là âm tính giả, $\\mathrm{TP}$ là dương tính thật.",
    items: [
      ["Bốn quan sát có xác suất dự đoán lần lượt là 0,20; 0,35; 0,55; 0,80 tương ứng với nhãn thật là 0, 1, 0, 1. Quy tắc phân loại gán nhãn dự đoán 1 nếu xác suất đạt từ ngưỡng trở lên ($p \\ge \\text{ngưỡng}$), ngược lại gán 0. Ở ngưỡng 0,5, dãy nhãn dự đoán thu được là gì?", ["0 0 1 1", "0 1 1 1", "0 1 0 1", "1 1 0 0"], "Chỉ hai xác suất cuối đạt 0,5."],
      ["Bốn quan sát có xác suất dự đoán 0,20; 0,35; 0,55; 0,80 ứng với nhãn thật 0, 1, 0, 1 (gán 1 khi $p \\ge \\text{ngưỡng}$). Tính tỉ lệ phân loại sai ở ngưỡng 0,5.", 0.5, "Sai ở vị trí 2 và 3. Chia 2 cho 4 được 0,5."],
      ["Bốn quan sát có xác suất dự đoán 0,20; 0,35; 0,55; 0,80 ứng với nhãn thật 0, 1, 0, 1 (gán 1 khi $p \\ge \\text{ngưỡng}$). Ở ngưỡng 0,3, mỗi ca dương tính giả tốn chi phí 2, mỗi ca âm tính giả tốn 10, còn đoán đúng không tốn phí. Tính tổng chi phí sai sót.", 2.0, "Dự đoán 0, 1, 1, 1 nên có một dương giả và không có âm giả.", "Tổng phí bằng 1 × 2 + 0 × 10 = 2."],
      ["Bốn quan sát có xác suất dự đoán 0,20; 0,35; 0,55; 0,80 ứng với nhãn thật 0, 1, 0, 1 (gán 1 khi $p \\ge \\text{ngưỡng}$). Khi hạ ngưỡng từ 0,5 xuống 0,3, số lỗi thay đổi như thế nào?", ["Bớt một âm tính giả", "Thêm một dương tính giả", "Mất một dương tính thật", "Không đổi nhãn"], "Chỉ 0,35 vượt ngưỡng mới mà chưa đạt ngưỡng cũ. Nhãn thật là 1."],
      ["Gọi `p` là mảng xác suất dự đoán và `y` là mảng nhãn thật (`0` hoặc `1`). Với ngưỡng phân loại 0,3, biểu thức `((p >= 0.3) & (y == 0)).sum()` đếm số trường hợp nào?", ["Dương tính giả", "Âm tính giả", "Dương tính thật", "Âm tính thật"], "Điều kiện đầu dự đoán 1, điều kiện sau yêu cầu nhãn thật 0. Chỉ vị trí 3 thỏa."],
    ]
  },
];
