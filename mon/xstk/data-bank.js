// MAT1052 · Mỗi dạng có năm ý a–e, theo thứ tự trong giới hạn cuối kỳ.
// Mỗi dòng gồm đề, đáp số hoặc phương án đúng trước, rồi các bước giải.
// Giữ số dạng ổn định để bảo toàn tiến độ và liên kết giữa các câu.
window.XSTK_PORTAL = [
  {
    week: 1, topic: 1, title: "Phép đo lặp",
    source: "Dựa trên PS01 · Bài 3", lessonWeek: "1", section: 4,
    formula: "M=\\frac1k\\sum_i\\bar x_i",
    legend: "$k$ là số pin, $\\bar{x}_i$ là nhiệt độ trung bình của pin $i$.",
    items: [
      ["Ba pin P1, P2, P3 được đo lần lượt 2, 4, 1 lần. Mỗi hàng là một lượt đo. Khóa nào phân biệt các lượt?", ["Mã pin và số thứ tự lượt trong pin", "Mã pin", "Nhiệt độ", "Số thứ tự trong pin"], "Mã pin lặp, số lượt có thể trùng giữa các pin. Ghép hai trường để phân biệt."],
      ["Ba pin P1, P2, P3 được đo lần lượt 2, 4, 1 lần. Có mấy hàng nếu mỗi lượt một hàng?", 7.0, "Ba pin đóng góp 2 + 4 + 1 = 7 lượt."],
      ["P1 đo 10°C và 14°C, P2 đo 4 lần đều 20°C, P3 đo 1 lần 30°C. Cho ba pin trọng số bằng nhau. Nhiệt độ trung bình là bao nhiêu °C?", 20.666666666666668, "Trung bình từng pin là 12, 20, 30.", "Lấy (12 + 20 + 30)/3."],
      ["P1 đo 10°C và 14°C, P2 đo 4 lần đều 20°C, P3 đo 1 lần 30°C. Vì sao trung bình gộp khác trung bình chia đều theo pin?", ["P2 chiếm 4 trong 7 lượt", "Thiếu mã pin", "Nhiệt độ là số", "P3 nóng nhất nên nặng nhất"], "Gộp lượt cho P2 trọng số 4 phần 7 thay vì một phần ba."],
      ["Ba pin P1, P2, P3 được đo lần lượt 2, 4, 1 lần. Bảng df có 3 cột, mỗi lượt một hàng. df.shape là gì?", ["(7, 3)", "(3, 7)", "(3, 3)", "(7, 2)"], "shape ghi số hàng trước, rồi đến số cột."],
    ]
  },
  {
    week: 1, topic: 2, title: "Kiểu biến",
    source: "Dựa trên PS01 · Bài 8", lessonWeek: "1", section: 2,
    legend: "Kiểu lưu trữ là cách máy ghi dữ liệu. Kiểu thống kê phụ thuộc ý nghĩa của biến.",
    items: [
      ["Mã sinh viên viết bằng số thuộc loại nào?", ["Danh nghĩa", "Thứ bậc", "Số rời rạc", "Số liên tục"], "Mã dùng để nhận diện. Hiệu hai mã không đo khoảng cách."],
      ["Mức hài lòng từ 1 đến 5 thuộc loại nào?", ["Thứ bậc", "Danh nghĩa", "Liên tục", "Nhị phân"], "Các mức có thứ tự nhưng khoảng cách chưa chắc bằng nhau."],
      ["Số anh chị em ruột và nhiệt độ lần lượt thuộc loại nào?", ["Rời rạc rồi liên tục", "Hai biến liên tục", "Hai biến thứ bậc", "Liên tục rồi rời rạc"], "Số người là số đếm. Nhiệt độ là đại lượng đo liên tục."],
      ["Cột số anh chị em có 0 và ô trống. Chúng khác gì?", ["0 là không có, trống là chưa biết", "Cả hai đều bằng 0", "Cả hai đều thiếu", "0 là lỗi nhập"], "Số 0 là một giá trị hợp lệ. Ô thiếu chưa cung cấp số người."],
      ["df.dtypes cho biết gì về student_id?", ["Kiểu lưu trữ", "Tính duy nhất", "Ý nghĩa thống kê", "Số mã khác nhau"], "int64 mô tả cách lưu, dù cột chỉ chứa mã."],
    ]
  },
  {
    week: 1, topic: 3, title: "Khẳng định từ dữ liệu",
    source: "Điều chỉnh dữ kiện từ PS01 · Bài 7", lessonWeek: "1", section: 1,
    formula: "p=k/n",
    legend: "k là số người tái phạm trong nhóm n người.",
    items: [
      ["Nhóm tự nguyện học boot camp có 2/20 người tái phạm, nhóm còn lại có 9/30. Tỉ lệ tái phạm chung?", 0.22, "Cộng số tái phạm được 11.", "Chia cho 20 + 30 = 50."],
      ["Nhóm tự nguyện học boot camp có 2/20 người tái phạm, nhóm còn lại có 9/30. Nhóm học có tỉ lệ thấp hơn mấy điểm phần trăm?", 20.0, "Tỉ lệ lần lượt là 10% và 30%. Hiệu là 20 điểm phần trăm."],
      ["Nhóm tự nguyện học boot camp có 2/20 người tái phạm, nhóm còn lại có 9/30. “Boot camp làm giảm tái phạm” là khẳng định gì?", ["Nhân quả", "Mô tả mẫu", "Dự đoán cá nhân", "Đếm tần số"], "Từ “làm” quy thay đổi cho chương trình."],
      ["Nhóm tự nguyện học boot camp có 2/20 người tái phạm, nhóm còn lại có 9/30. Vì sao chưa thể kết luận nhân quả?", ["Động lực có thể ảnh hưởng cả lựa chọn và tái phạm", "Hai nhóm khác cỡ", "Tỉ lệ đều dương", "Số đếm là số nguyên"], "Người tự chọn học có thể đã khác nhóm kia từ đầu."],
      ["Nhóm tự nguyện học boot camp có 2/20 người tái phạm, nhóm còn lại có 9/30. df.groupby(\"hoc\").tai_pham.mean() với tai_pham là 0 hoặc 1 cho gì?", ["Tỉ lệ tái phạm từng nhóm", "Tổng số tái phạm", "Tác động nhân quả", "Tỉ lệ tham gia"], "Trung bình của cột chỉ báo là tỉ lệ giá trị 1 trong mỗi nhóm."],
    ]
  },
  {
    week: 2, topic: 1, title: "Chọn mẫu số",
    source: "Dựa trên PS02 · Bài 1", lessonWeek: "2", section: 1,
    formula: "P(A\\mid B)=\\frac{n(A\\cap B)}{n(B)}",
    legend: "B là nhóm được xét. Tử số đếm hồ sơ trong B thỏa A.",
    items: [
      ["Trong 10.000 hồ sơ, 1.495 hồ sơ chung, 3.858 thuê nhà, 362 thuộc cả hai. Tỉ lệ thuê nhà trong hồ sơ chung?", 0.24214046822742474, "Giữ 1495 hồ sơ chung. Có 362 hồ sơ thuê nhà."],
      ["Trong 10.000 hồ sơ, 1.495 hồ sơ chung, 3.858 thuê nhà, 362 thuộc cả hai. Tỉ lệ hồ sơ chung trong nhóm thuê nhà?", 0.09383100051840332, "Lọc 3858 hồ sơ thuê nhà rồi lấy 362/3858."],
      ["Trong 10.000 hồ sơ, 1.495 hồ sơ chung, 3.858 thuê nhà, 362 thuộc cả hai. Mấy hồ sơ chung không thuê nhà?", 1133.0, "Trừ phần giao khỏi số hồ sơ chung, 1495 − 362 = 1133."],
      ["Trong 10.000 hồ sơ, 1.495 hồ sơ chung, 3.858 thuê nhà, 362 thuộc cả hai. Vì sao đảo điều kiện làm tỉ lệ thay đổi?", ["Mẫu số đổi", "Tử số đổi", "Tổng hồ sơ đổi", "Hai nhóm rời nhau"], "Phần giao vẫn là 362. Hai nhóm nền có cỡ khác nhau."],
      ["Trong 10.000 hồ sơ, 1.495 hồ sơ chung, 3.858 thuê nhà, 362 thuộc cả hai. t có hàng loại hồ sơ, cột loại nhà, không có cột tổng. t.loc[\"Joint\"].sum() đếm gì?", ["Hồ sơ chung", "Hồ sơ thuê nhà", "Toàn bộ hồ sơ", "Hồ sơ chung thuê nhà"], "Cộng các loại nhà trên hàng Joint được 1495."],
    ]
  },
  {
    week: 2, topic: 2, title: "So sánh độ phân tán",
    source: "Điều chỉnh dữ kiện từ PS02 · Bài 9", lessonWeek: "2", section: 3,
    formula: "s^2=\\frac{\\sum_i(x_i-\\bar x)^2}{n-1}",
    legend: "s² là phương sai mẫu, n là số đo trong nhóm.",
    items: [
      ["Khối lượng chim (kg) nhóm A là 3, 4, 5 và B là 2, 4, 6. Trung bình chung của sáu số đo?", 4.0, "Mỗi nhóm có tổng 12. Lấy 24/6 = 4 kg."],
      ["Khối lượng chim (kg) nhóm A là 3, 4, 5 và B là 2, 4, 6. Phương sai mẫu của A?", 1.0, "Trung bình 4. Bình phương độ lệch có tổng 2.", "Chia cho 3 − 1 được 1 kg²."],
      ["Khối lượng chim (kg) nhóm A là 3, 4, 5 và B là 2, 4, 6. Phương sai mẫu của B?", 4.0, "Tổng bình phương độ lệch là 4 + 0 + 4 = 8.", "Chia 2 được 4 kg²."],
      ["Khối lượng chim (kg) nhóm A là 3, 4, 5 và B là 2, 4, 6. Nhóm nào ít biến động hơn?", ["A", "B", "Bằng nhau", "Không đủ dữ liệu"], "A có phương sai 1 kg², nhỏ hơn 4 kg² của B."],
      ["Khối lượng chim (kg) nhóm A là 3, 4, 5 và B là 2, 4, 6. df.groupby(\"nhom\").kg.var(ddof=1) trả gì?", ["Phương sai mẫu từng nhóm", "Độ lệch chuẩn từng nhóm", "Phương sai gộp", "Trung vị"], "groupby tách nhóm, var chia tổng bình phương độ lệch cho n − 1."],
    ]
  },
  {
    week: 2, topic: 3, title: "Ngoại lai",
    source: "Điều chỉnh dữ kiện từ PS02 · Bài 3", lessonWeek: "2", section: 3,
    formula: "IQR=Q_3-Q_1,\\quad U=Q_3+1.5IQR",
    legend: "Q₁ và Q₃ là trung vị hai nửa mẫu. U là hàng rào trên.",
    items: [
      ["Sửa điểm cuối của 72, 73, 78, 79, 82, 83 thành 100. Trung bình tăng mấy điểm?", 2.8333333333333335, "Tổng tăng 100 − 83 = 17.", "Chia đều cho 6 điểm."],
      ["Sửa điểm cuối của 72, 73, 78, 79, 82, 83 thành 100. Trung vị mới?", 78.5, "Hai điểm giữa vẫn là 78 và 79. Lấy trung bình được 78,5."],
      ["Sửa điểm cuối của 72, 73, 78, 79, 82, 83 thành 100. Tính rào trên mới theo trung vị hai nửa.", 95.5, "Q₁ = 73, Q₃ = 82 nên IQR = 9.", "82 + 1,5 × 9 = 95,5."],
      ["Sửa điểm cuối của 72, 73, 78, 79, 82, 83 thành 100. Kết luận nào đúng?", ["100 vượt rào, IQR không đổi", "Trung vị tăng 17", "100 nằm trong rào", "IQR tăng 17"], "100 vượt 95,5. Hai trung vị nửa mẫu vẫn là 73 và 82."],
      ["Sửa điểm cuối của 72, 73, 78, 79, 82, 83 thành 100. x, y lần lượt là mẫu trước và sau. np.median(y)-np.median(x) trả gì?", ["0", "17", "2,83", "78,5"], "Hai trung vị bằng nhau nên hiệu bằng 0."],
    ]
  },
  {
    week: 3, topic: 1, title: "Trục biểu đồ",
    source: "Dựa trên PS03 · Bài 5", lessonWeek: "3", section: 1,
    formula: "h=y-b",
    legend: "b là mốc đáy, y là số đếm và h là phần cột nhìn thấy.",
    items: [
      ["Có 35 chim Adelie và 15 Chinstrap trên 4000 g. Hai cột có đáy ở 10. Tỉ số số chim Adelie so với Chinstrap trong nhóm này?", 2.3333333333333335, "Chia số đếm gốc 35 cho 15 rồi rút gọn."],
      ["Có 35 chim Adelie và 15 Chinstrap trên 4000 g. Hai cột có đáy ở 10. Tỉ số chiều cao nhìn thấy của cột lớn so với nhỏ?", 5.0, "Chiều cao là 25 và 5.", "Tỉ số bằng 25/5 = 5."],
      ["Có 35 chim Adelie và 15 Chinstrap trên 4000 g. Hai cột có đáy ở 10. Đáy nào làm cột 35 cao gấp 3 cột 15?", 5.0, "Giải 35 − b = 3(15 − b).", "Suy ra 2b = 10 nên b = 5."],
      ["Có 35 chim Adelie và 15 Chinstrap trên 4000 g. Hai cột có đáy ở 10. Vì sao hình phóng đại chênh lệch tương đối?", ["Trừ cùng mốc làm cột nhỏ mất tỉ trọng lớn hơn", "Số chim tăng", "Đổi loài", "Đổi đơn vị đo"], "Cột nhỏ mất hai phần ba chiều cao gốc, cột lớn mất hai phần bảy."],
      ["Hai cột cao 35 và 15. Sau plt.ylim(0,40), hai phần cột hiện cao bao nhiêu?", ["35 và 15", "25 và 5", "40 và 40", "35 và 5"], "Giới hạn dưới về 0 nên cả hai cột hiện đủ."],
    ]
  },
  {
    week: 3, topic: 2, title: "Biểu đồ nhiều biến",
    source: "Dựa trên PS03 · Bài 1", lessonWeek: "3", section: 1,
    formula: "\\bar x_g=\\frac{\\sum_{i\\in g}x_i}{n_g}",
    legend: "g là loài. Mỗi cặp ghi chiều dài mỏ trước, cân nặng sau.",
    items: [
      ["So sánh chiều dài mỏ và cân nặng của hai con mỗi loài. Muốn thấy cả hai số đo theo loài, chọn hình nào?", ["Phân tán, dấu theo loài", "Tròn theo loài", "Cột số chim", "Hộp cân nặng chung"], "Hai trục giữ hai số đo, hình dấu phân biệt loài."],
      ["Mỏ (mm) → cân nặng (g) của Adelie là (39,1 → 3750), (39,5 → 3800), của Gentoo là (46,1 → 4500), (50 → 5700). Mỏ Adelie dài trung bình mấy mm?", 39.3, "Cộng 39,1 và 39,5 rồi chia 2."],
      ["Mỏ (mm) → cân nặng (g) của Adelie là (39,1 → 3750), (39,5 → 3800), của Gentoo là (46,1 → 4500), (50 → 5700). Gentoo nặng trung bình mấy gam?", 5100.0, "Tổng 10200 g chia cho 2 con."],
      ["So sánh chiều dài mỏ và cân nặng của hai con mỗi loài. Ở đây hai loài tách cụm. Có suy ra xu hướng trong mọi loài không?", ["Không, mỗi loài chỉ có hai điểm", "Có, vì tổng có bốn điểm", "Có, vì hai trục là số", "Có, vì cùng đơn vị cân"], "Xu hướng giữa hai tâm nhóm không xác định xu hướng trong từng quần thể."],
      ["Trong aes(x=\"bill\", y=\"mass\", shape=\"species\"), loài được mã hóa bằng gì?", ["Hình dấu", "Màu nền", "Chiều cao cột", "Độ dày trục"], "shape gán dấu điểm theo species."],
    ]
  },
  {
    week: 3, topic: 3, title: "Tỉ lệ có điều kiện",
    source: "Dựa trên PS03 · Bài 5", lessonWeek: "3", section: 5,
    formula: "p=\\frac{\\sum k_g}{\\sum n_g}",
    legend: "k đếm chim trên 4000 g, n đếm chim có số đo.",
    items: [
      ["Trên 4000 g có 35/151 Adelie, 15/68 Chinstrap và 122/123 Gentoo. Tỉ lệ trên 4000 g của cả mẫu?", 0.5029239766081871, "Cộng 35 + 15 + 122 = 172.", "Chia cho 151 + 68 + 123 = 342."],
      ["Trên 4000 g có 35/151 Adelie, 15/68 Chinstrap và 122/123 Gentoo. Bỏ Gentoo, tỉ lệ trên 4000 g còn bao nhiêu?", 0.228310502283105, "Hai loài còn 50 con nặng trên 219 con."],
      ["Trên 4000 g có 35/151 Adelie, 15/68 Chinstrap và 122/123 Gentoo. Trong số chim vượt ngưỡng, tỉ lệ Gentoo?", 0.7093023255813954, "Trong 172 con vượt ngưỡng có 122 Gentoo."],
      ["Trên 4000 g có 35/151 Adelie, 15/68 Chinstrap và 122/123 Gentoo. Vì sao trung bình ba tỉ lệ khác tỉ lệ gộp?", ["Cỡ nhóm khác nhau", "Có ba loài", "Dùng gam", "Ngưỡng tròn"], "Trung bình đơn cho mỗi loài cùng trọng số. Khi gộp, trọng số phụ thuộc số chim."],
      ["Trên 4000 g có 35/151 Adelie, 15/68 Chinstrap và 122/123 Gentoo. Với H là chỉ báo vượt ngưỡng, df.groupby(\"species\").H.mean() trả gì?", ["Tỉ lệ theo loài", "Tổng theo loài", "Tỉ lệ gộp", "Cân nặng trung bình"], "Trung bình của H trong mỗi nhóm bằng phần số 1 của nhóm đó."],
    ]
  },
  {
    week: 4, topic: 1, title: "Hồi quy Zagat",
    source: "Dựa trên PS04 · Bài 2", lessonWeek: "4", section: 2,
    formula: "b_1=S_{xy}/S_{xx},\\quad b_0=\\bar y-b_1\\bar x",
    legend: "x là điểm món ăn, y là giá USD. Sxy là tổng tích độ lệch.",
    items: [
      ["Bốn cặp (điểm, giá) là (22,43), (20,32), (20,34), (22,39). Tính Sxy.", 16.0, "Tâm là (21,37). Độ lệch y là 6, −5, −3, 2.", "Nhân với độ lệch x rồi cộng được 6 + 5 + 3 + 2 = 16."],
      ["Bốn cặp (điểm, giá) là (22,43), (20,32), (20,34), (22,39). Đường OLS có hệ số góc bao nhiêu?", 4.0, "Tại x = 20 và 22, giá trung bình là 33 và 41.", "Dốc bằng (41 − 33)/(22 − 20) = 4."],
      ["Bốn cặp (điểm, giá) là (22,43), (20,32), (20,34), (22,39). Phần dư OLS tại (22,43)?", 2.0, "Đường qua hai tâm nhóm nên dự đoán tại 22 là 41.", "Giá thật trừ dự đoán bằng 2."],
      ["Bốn cặp (điểm, giá) là (22,43), (20,32), (20,34), (22,39). Hệ số góc 4 có nghĩa gì?", ["Thêm 1 điểm, giá dự đoán tăng 4 USD", "Giá luôn bằng 4", "Giá thật luôn tăng 4", "Thêm 4 điểm giá tăng 1 USD"], "Độ dốc đo thay đổi của giá khớp trên mỗi điểm."],
      ["Bốn cặp (điểm, giá) là (22,43), (20,32), (20,34), (22,39). np.polyfit(x,y,1) trả cặp nào theo thứ tự?", ["4 và −47", "−47 và 4", "4 và 37", "21 và 37"], "Dốc 4, chặn 37 − 4 × 21 = −47. Hàm trả hệ số bậc cao trước."],
    ]
  },
  {
    week: 4, topic: 2, title: "Biến chỉ báo",
    source: "Điều chỉnh dữ kiện từ PS04 · Bài 5", lessonWeek: "4", section: 4,
    formula: "\\hat y=a+bx+cI+dIx",
    legend: "I bằng 1 cho bìa mềm, 0 cho bìa cứng. d đo chênh lệch độ dốc.",
    items: [
      ["Sách có cặp (thể tích, khối lượng) bìa cứng (1,4), (3,8), bìa mềm (1,2), (3,4). Độ dốc cho bìa cứng?", 2.0, "Lấy (8 − 4)/(3 − 1) = 2."],
      ["Sách có cặp (thể tích, khối lượng) bìa cứng (1,4), (3,8), bìa mềm (1,2), (3,4). Hệ số chặn cho bìa mềm?", 1.0, "Dốc bằng (4 − 2)/2 = 1. Chặn bằng 2 − 1 × 1."],
      ["Sách có cặp (thể tích, khối lượng) bìa cứng (1,4), (3,8), bìa mềm (1,2), (3,4). Với I chỉ bìa mềm, hệ số của Ix bằng mấy?", -1.0, "Dốc bìa mềm là 1, bìa cứng là 2.", "Lấy 1 − 2 = −1."],
      ["Sách có cặp (thể tích, khối lượng) bìa cứng (1,4), (3,8), bìa mềm (1,2), (3,4). Vì sao cần tương tác Ix để khớp đúng?", ["Hai độ dốc khác nhau", "Hai nhóm bằng cỡ", "Thể tích dương", "Có bốn cuốn"], "Chỉ thêm I cho phép đổi chặn nhưng buộc hai đường song song."],
      ["Sách có cặp (thể tích, khối lượng) bìa cứng (1,4), (3,8), bìa mềm (1,2), (3,4). I = 1. Biểu thức 2+2*x-I-I*x rút gọn thành gì?", ["1+x", "2+2x", "1+2x", "2+x"], "Gom hằng số 2 − 1 và hệ số 2 − 1."],
    ]
  },
  {
    week: 4, topic: 3, title: "Tương quan và phi tuyến",
    source: "Điều chỉnh dữ kiện từ PS04 · Bài 1 + mẫu 4.3", lessonWeek: "4", section: 1,
    formula: "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
    legend: "r đo liên hệ tuyến tính. Sxy là tổng tích độ lệch.",
    items: [
      ["Năm chim có độ lệch chiều dài mỏ x = −2, −1, 0, 1, 2 mm so với mốc 39 mm. Cánh dài y = 180 + x² mm. Trung bình y bằng mấy mm?", 182.0, "Các giá trị là 184, 181, 180, 181, 184. Tổng 910 chia 5 được 182."],
      ["Năm chim có độ lệch chiều dài mỏ x = −2, −1, 0, 1, 2 mm so với mốc 39 mm. Cánh dài y = 180 + x² mm. Tương quan Pearson r?", 0.0, "Trung bình x bằng 0. Tích độ lệch ở hai phía triệt tiêu.", "Sxy = 0 và hai phương sai dương."],
      ["Năm chim có độ lệch chiều dài mỏ x = −2, −1, 0, 1, 2 mm so với mốc 39 mm. Cánh dài y = 180 + x² mm. Hồi quy tuyến tính đơn có chặn dự đoán y tại x = 2 bằng mấy mm?", 182.0, "Dốc bằng 0 vì Sxy = 0. Đường ngang qua trung bình y = 182."],
      ["Năm chim có độ lệch chiều dài mỏ x = −2, −1, 0, 1, 2 mm so với mốc 39 mm. Cánh dài y = 180 + x² mm. r bằng 0 cho thấy gì?", ["Không có xu hướng tuyến tính", "Hai biến độc lập", "y luôn bằng 0", "Không thể dự đoán y"], "Đồ thị chữ U đối xứng vẫn có quan hệ hàm số."],
      ["Cho `x = np.arange(-2,3)` và `y = 180 + x**2`. `plt.scatter(x,y)` hiện hình gì?", ["Chữ U", "Đường ngang", "Đường thẳng tăng", "Đường thẳng giảm"], "Hai đầu có y = 184 và điểm giữa có y = 180."],
    ]
  },
  {
    week: 5, topic: 1, title: "Giao và hợp",
    source: "Điều chỉnh dữ kiện từ PS05 · Bài 7", lessonWeek: "5", section: 3,
    formula: "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)",
    legend: "Giao là cả hai cùng đánh dấu. Hợp là ít nhất một người đánh dấu.",
    items: [
      ["Trong 100 mối hàn, A đánh dấu 20, B đánh dấu 30, ít nhất một người đánh dấu 44. Cả hai đánh dấu bao nhiêu mối?", 6.0, "Cộng hai số đếm rồi trừ hợp, 20 + 30 − 44 = 6."],
      ["Trong 100 mối hàn, A đánh dấu 20, B đánh dấu 30, ít nhất một người đánh dấu 44. Chọn đều một mối. Xác suất chỉ B đánh dấu?", 0.24, "B có 30 mối, trong đó 6 mối trùng A.", "Còn 24 trên 100."],
      ["Trong 100 mối hàn, A đánh dấu 20, B đánh dấu 30, ít nhất một người đánh dấu 44. Biết A đánh dấu, xác suất B cũng đánh dấu?", 0.3, "Trong 20 mối của A có 6 mối của B. Lấy 6/20."],
      ["Trong 100 mối hàn, A đánh dấu 20, B đánh dấu 30, ít nhất một người đánh dấu 44. Chọn đều một mối. Hai biến cố có quan hệ gì?", ["Độc lập, không xung khắc", "Xung khắc, không độc lập", "Vừa độc lập vừa xung khắc", "Phụ thuộc và không xung khắc"], "Xác suất giao 0,06 bằng 0,2 × 0,3 và khác 0."],
      ["Trong 100 mối hàn, A đánh dấu 20, B đánh dấu 30, ít nhất một người đánh dấu 44. A, B là mảng Boolean. np.mean(A & B) cho gì?", ["0,06", "0,44", "0,50", "0,24"], "Dấu & giữ 6 vị trí cả hai cùng đúng. Lấy trung bình trên 100 vị trí."],
    ]
  },
  {
    week: 5, topic: 2, title: "Rút thẻ",
    source: "Dựa trên PS05 · Bài 10", lessonWeek: "5", section: 3,
    formula: "P(A\\cap B)=P(A)P(B\\mid A)",
    legend: "A chỉ lượt đầu chẵn, B chỉ lượt sau ít nhất 1.",
    items: [
      ["Rút đều hai thẻ liên tiếp từ 0, 1, 2, 3, không hoàn lại. Đầu là 2. Xác suất sau ít nhất 1?", 0.6666666666666666, "Còn 0, 1, 3. Có 2 thẻ đạt trong 3."],
      ["Rút đều hai thẻ liên tiếp từ 0, 1, 2, 3, không hoàn lại. Xác suất đầu chẵn và sau ít nhất 1?", 0.4166666666666667, "Đầu 0 có 3 cách tiếp, đầu 2 có 2 cách.", "Có 5 cặp thuận lợi trong 4 × 3 cặp."],
      ["Rút đều hai thẻ liên tiếp từ 0, 1, 2, 3, không hoàn lại. Biết đầu chẵn, xác suất sau ít nhất 1?", 0.8333333333333334, "Đầu 0 hoặc 2 có tổng 6 cặp. Chỉ cặp (2,0) không đạt."],
      ["Rút đều hai thẻ liên tiếp từ 0, 1, 2, 3, không hoàn lại. Nếu hoàn lại, xác suất lượt sau ít nhất 1 khi đầu chẵn là bao nhiêu?", ["0,75", "0,5", "1", "0,25"], "Hoàn lại phục hồi 4 thẻ. Ba thẻ đạt điều kiện."],
      ["Rút đều hai thẻ liên tiếp từ 0, 1, 2, 3, không hoàn lại. rng.choice(4,2,replace=False) có thể trả cặp nào?", ["[2,0]", "[2,2]", "[0,4]", "[3,3]"], "Các giá trị thuộc 0 đến 3 và không lặp."],
    ]
  },
  {
    week: 5, topic: 3, title: "Bayes",
    source: "Dựa trên PS05 · Bài 22", lessonWeek: "5", section: 4,
    formula: "P(M\\mid T)=\\frac{P(M)P(T\\mid M)}{P(T)}",
    legend: "M là mưa, T là đi muộn. Mẫu số cộng cả hai nhánh thời tiết.",
    items: [
      ["P(mưa) = 0,7. Joe đi muộn với xác suất 0,3 nếu mưa, 0,1 nếu khô. Xác suất vừa mưa vừa muộn?", 0.21, "Nhân 0,7 với 0,3 được 0,21."],
      ["P(mưa) = 0,7. Joe đi muộn với xác suất 0,3 nếu mưa, 0,1 nếu khô. Xác suất không muộn?", 0.76, "Xác suất muộn là 0,7 × 0,3 + 0,3 × 0,1 = 0,24.", "Lấy 1 − 0,24."],
      ["P(mưa) = 0,7. Joe đi muộn với xác suất 0,3 nếu mưa, 0,1 nếu khô. Biết Joe không muộn, xác suất mưa?", 0.6447368421052632, "Xác suất mưa và đúng giờ là 0,7 × 0,7 = 0,49.", "Chia cho 0,49 + 0,3 × 0,9 = 0,76."],
      ["P(mưa) = 0,7. Joe đi muộn với xác suất 0,3 nếu mưa, 0,1 nếu khô. Biết Joe muộn làm xác suất mưa thay đổi thế nào?", ["Tăng", "Giảm", "Giữ nguyên", "Bằng 1"], "Hậu nghiệm 21/24 lớn hơn 0,7. Ngày khô vẫn có thể muộn."],
      ["P(mưa) = 0,7. Joe đi muộn với xác suất 0,3 nếu mưa, 0,1 nếu khô. M, T là mảng Boolean mưa và muộn. M[T].mean() ước lượng gì khi T có giá trị đúng?", ["P(mưa khi muộn)", "P(muộn khi mưa)", "P(mưa và muộn)", "P(muộn)"], "Lọc ngày muộn trước rồi lấy tỉ lệ ngày mưa."],
    ]
  },
  {
    week: 6, topic: 1, title: "Phân phối cực đại",
    source: "Dựa trên PS06 · Bài 6", lessonWeek: "6", section: 2,
    formula: "F_M(k)=(k/6)^2,\\quad k=1,\\ldots,6",
    legend: "F là xác suất tích lũy. Khối tại k bằng bước nhảy của F.",
    items: [
      ["Gieo hai xúc xắc cân đối độc lập. M là mặt lớn nhất. Tính P(M ≤ 3).", 0.25, "Cả hai phải không quá 3. Nhân hai xác suất 3/6."],
      ["Gieo hai xúc xắc cân đối độc lập. M là mặt lớn nhất. Tính P(M = 4).", 0.19444444444444445, "Có 16 cặp cùng không quá 4 và 9 cặp cùng không quá 3.", "Hiệu là 7 trong 36."],
      ["Gieo hai xúc xắc cân đối độc lập. M là mặt lớn nhất. Tính F(4,5).", 0.4444444444444444, "M nguyên nên F(4,5) = F(4) = 16/36."],
      ["Gieo hai xúc xắc cân đối độc lập. M là mặt lớn nhất. Vì sao M không đều?", ["Số cặp cho từng cực đại khác nhau", "Hai xúc xắc lệch", "Hai lần phụ thuộc", "M có thể bằng 7"], "Chỉ (1,1) cho M = 1, trong khi 11 cặp cho M = 6."],
      ["Gieo hai xúc xắc cân đối độc lập. M là mặt lớn nhất. a, b là hai mảng kết quả. np.mean(np.maximum(a,b)==6) ước lượng gì?", ["P(M = 6)", "P(cả hai bằng 6)", "P(M dưới 6)", "Kỳ vọng M"], "maximum chọn mặt lớn hơn ở từng cặp rồi so với 6."],
    ]
  },
  {
    week: 6, topic: 2, title: "Chọn ban tổ chức",
    source: "Điều chỉnh dữ kiện từ PS06 · Bài 17", lessonWeek: "6", section: 3,
    formula: "P(X=k)=\\frac{\\binom Kk\\binom{N-K}{n-k}}{\\binom Nn}",
    legend: "N là tổng người, K là số sinh viên, n là số người rút không hoàn lại.",
    items: [
      ["Chọn đều 2 người khác nhau từ 3 sinh viên và 2 giáo viên. X đếm sinh viên. X theo phân phối nào?", ["Siêu bội", "Nhị thức", "Poisson", "Đều"], "Lấy không hoàn lại từ tổng thể hữu hạn có hai loại."],
      ["Chọn đều 2 người khác nhau từ 3 sinh viên và 2 giáo viên. X đếm sinh viên. Tính P(X = 1).", 0.6, "Có 3 × 2 = 6 cặp khác loại trên 10 cặp."],
      ["Chọn đều 2 người khác nhau từ 3 sinh viên và 2 giáo viên. X đếm sinh viên. Nếu rút độc lập có hoàn lại, xác suất đúng một lượt trúng sinh viên?", 0.48, "Hai thứ tự có cùng xác suất 3/5 × 2/5.", "Nhân đôi được 12/25."],
      ["Chọn đều 2 người khác nhau từ 3 sinh viên và 2 giáo viên. X đếm sinh viên. Vì sao không dùng nhị thức cho cách chọn gốc?", ["Lượt đầu làm thay đổi thành phần còn lại", "Vì chỉ có hai loại", "Vì cỡ mẫu nhỏ", "Vì sinh viên đông hơn"], "Sau khi chọn sinh viên, xác suất lượt sau là 2/4. Nếu chọn giáo viên, xác suất là 3/4."],
      ["Chọn đều 2 người khác nhau từ 3 sinh viên và 2 giáo viên. X đếm sinh viên. hypergeom.pmf(0,5,3,2) cho xác suất nào?", ["Hai giáo viên", "Hai sinh viên", "Đúng một sinh viên", "Ít nhất một sinh viên"], "Tham số đầu 0 yêu cầu không có sinh viên trong 2 người."],
    ]
  },
  {
    week: 6, topic: 3, title: "Poisson có điều kiện",
    source: "Dựa trên PS06 · Bài 22", lessonWeek: "6", section: 4,
    formula: "P(X=k)=e^{-\\lambda}\\lambda^k/k!",
    legend: "λ là số cuộc gọi trung bình mỗi giờ. Chỉ các giờ có cuộc gọi được ghi.",
    items: [
      ["X là số cuộc gọi trong giờ, X theo Poisson(2). Đặt a = exp(−2). P(X ≥ 1) bằng gì?", ["1 − a", "a", "2a", "1 − 2a"], "Không có cuộc gọi có xác suất a. Lấy phần bù."],
      ["X là số cuộc gọi trong giờ, X theo Poisson(2). Đặt a = exp(−2). P(X ≥ 2) bằng gì?", ["1 − 3a", "1 − a", "3a", "2a"], "Trừ hai khối tại 0 và 1, lần lượt là a và 2a."],
      ["X là số cuộc gọi trong giờ, X theo Poisson(2). Đặt a = exp(−2). Chỉ ghi giờ có cuộc gọi. Tỉ lệ giờ ghi được có đúng một cuộc?", ["2a ÷ (1 − a)", "2a", "a ÷ (1 − a)", "1 − 2a"], "Chia xác suất đúng một cuộc cho xác suất giờ được ghi."],
      ["X là số cuộc gọi trong giờ, X theo Poisson(2). Đặt a = exp(−2). So với mọi giờ, trung bình số cuộc trong giờ được ghi thế nào?", ["Cao hơn", "Thấp hơn", "Bằng nhau", "Bằng 0"], "Loại giờ có giá trị 0 làm giảm mẫu số mà giữ tổng số cuộc."],
      ["X là số cuộc gọi trong giờ, X theo Poisson(2). Đặt a = exp(−2). poisson.sf(1,2) tính gì?", ["P(X ≥ 2)", "P(X ≥ 1)", "P(X = 1)", "P(X ≤ 1)"], "sf tại 1 là xác suất lớn hơn 1."],
    ]
  },
  {
    week: 7, topic: 1, title: "Mật độ",
    source: "Dựa trên PS07 · Bài 17", lessonWeek: "7", section: 3,
    formula: "F(x)=\\int_{-\\infty}^x f(t)\\,dt;\\mathrm{Var}(X)=E(X^2)-E(X)^2",
    legend: "f là mật độ, F là xác suất tích lũy. Tổng diện tích bằng 1.",
    items: [
      ["f(x) = cx trên (0,1), bằng 0 bên ngoài. Tìm c.", 2.0, "Tích phân từ 0 đến 1 là c/2.", "Cho c/2 = 1 nên c = 2."],
      ["f(x) = cx trên (0,1), bằng 0 bên ngoài. Tính P(X < 0,5).", 0.25, "Chuẩn hóa được c = 2. Nguyên hàm của 2x là x².", "Thay 0,5 được 0,25."],
      ["f(x) = cx trên (0,1), bằng 0 bên ngoài. Tính phương sai X.", 0.05555555555555555, "Với c = 2, tích phân 2x² cho kỳ vọng 2/3, tích phân 2x³ cho mômen hai 1/2.", "Lấy 1/2 − 4/9 = 1/18."],
      ["f(x) = cx trên (0,1), bằng 0 bên ngoài. f(0,75) = 1,5 có hợp lệ không?", ["Có, mật độ có thể vượt 1", "Không, mọi mật độ tối đa 1", "Không, vì c dương", "Có, xác suất điểm là 1,5"], "Xác suất là diện tích. Tại một điểm xác suất bằng 0."],
      ["$f(x) = cx$ trên $(0,1)$, bằng $0$ bên ngoài. Với $X$ là mảng mẫu, `np.mean(X**2)` ước lượng gì?", ["$E(X^2)$", "$E(X)^2$", "$\\mathrm{Var}(X)$", "$F(2)$"], "Bình phương từng quan sát trước khi lấy trung bình."],
    ]
  },
  {
    week: 7, topic: 2, title: "Đều và chuẩn",
    source: "Dựa trên PS07 · Bài 21 + 22", lessonWeek: "7", section: 3,
    formula: "P(u<X<v)=\\frac{v-u}{b-a},\\quad Z=\\frac{Y-\\mu}{\\sigma}",
    legend: "X đều trên [a,b], u và v nằm trong đoạn. Y chuẩn với độ lệch chuẩn σ.",
    items: [
      ["Cáp dài X mm, phân phối đều từ 1200 đến 1210. P(X > 1208)?", 0.2, "Đoạn thuận lợi dài 2 mm trên tổng 10 mm."],
      ["Thời gian phản ứng Y chuẩn, trung bình 0,4 s, SD 0,05 s. Chuẩn hóa Y = 0,5 s được z bằng mấy?", 2.0, "Lấy (0,5 − 0,4)/0,05 = 2."],
      ["Thời gian phản ứng Y chuẩn, trung bình 0,4 s, SD 0,05 s. Cho Φ(1) = 0,84. P(Y ≤ 0,45) xấp xỉ bao nhiêu?", 0.84, "Mốc 0,45 cao hơn trung bình một độ lệch chuẩn.", "Tra Φ(1) theo đề."],
      ["Chiều dài cáp X phân phối đều liên tục từ 1200 đến 1210 mm. Vì sao P(X = 1205) bằng 0?", ["Một điểm có độ dài 0", "1205 ngoài miền", "Mật độ bằng 0 tại đó", "1205 là số lẻ"], "Phân phối liên tục gán xác suất theo diện tích."],
      ["Với $Y \\sim N(0{,}4;\\, 0{,}05^2)$, lệnh `norm.sf(0.45, loc=0.4, scale=0.05)` tính gì?", ["$P(Y > 0{,}45)$", "$P(Y \\le 0{,}45)$", "$P(Y = 0{,}45)$", "Mật độ tại 0,45"], "sf trả xác suất đuôi phải với scale là độ lệch chuẩn."],
    ]
  },
  {
    week: 7, topic: 3, title: "Giới hạn trung tâm",
    source: "Điều chỉnh dữ kiện từ PS07 · Bài 12 + 13", lessonWeek: "7", section: 4,
    formula: "SE(\\bar X)=\\sigma/\\sqrt n,\\quad P(\\vert \\bar X-\\mu\\vert \\ge a)\\le\\frac{\\sigma^2}{na^2}",
    legend: "$a$ là mức lệch dương, $\\bar{X}$ là trung bình $n$ phép đo độc lập cùng phân phối.",
    items: [
      ["100 sản phẩm đo độc lập cùng phân phối, trung bình tổng thể 100, phương sai 25. Theo Chebyshev, cận trên của $P(|\\bar{X} - 100| \\ge 2)$ bằng mấy?", 0.0625, "Phương sai trung bình là 25/100 = 0,25.", "Chia cho 2² được 1/16."],
      ["100 sản phẩm đo độc lập cùng phân phối, trung bình tổng thể 100, phương sai 25. Sai số chuẩn của trung bình?", 0.5, "Lấy 5 chia căn 100 được 0,5."],
      ["100 sản phẩm đo độc lập cùng phân phối, trung bình tổng thể 100, phương sai 25. Dùng CLT và $\\Phi(2) \\approx 0{,}977$. $P(\\bar{X} > 101)$ xấp xỉ bao nhiêu?", 0.023, "Chuẩn hóa được (101 − 100)/0,5 = 2.", "Đuôi phải bằng 1 − 0,977."],
      ["100 sản phẩm đo độc lập cùng phân phối, trung bình tổng thể 100, phương sai 25. Luật số lớn nói gì khi tăng cỡ mẫu?", ["Trung bình mẫu tiến gần 100", "Từng số đo tiến về 100", "Tổng tiến về 100", "Phương sai tổng thể giảm"], "Luật áp dụng cho trung bình qua nhiều lần đo, từng số đo vẫn biến động."],
      ["x có 500 hàng, mỗi hàng một mẫu 100 sản phẩm. x.mean(axis=1) cho gì?", ["500 trung bình mẫu", "100 trung bình cột", "Một tổng", "500 phương sai"], "axis=1 gộp các cột trong từng hàng."],
    ]
  },
  {
    week: 8, topic: 1, title: "Tần số thực nghiệm",
    source: "Dựa trên PS07 · Bài 9", lessonWeek: "7", section: 1,
    formula: "\\bar x=\\frac{\\sum x_if_i}{\\sum f_i}",
    legend: "fᵢ là số lần quan sát giá trị xᵢ.",
    items: [
      ["Mười thẻ ghi 0, 0, 1, 1, 1, 2, 3, 3, 4, 4. Trung bình các số trên thẻ?", 1.9, "Tổng là 3 + 2 + 6 + 8 = 19. Chia 10 được 1,9."],
      ["Mười thẻ ghi 0, 0, 1, 1, 1, 2, 3, 3, 4, 4. Trung vị là bao nhiêu?", 1.5, "Vị trí 5 và 6 là 1 và 2. Lấy trung bình được 1,5."],
      ["Mười thẻ ghi 0, 0, 1, 1, 1, 2, 3, 3, 4, 4. Rút đều một thẻ. Xác suất được ít nhất 3?", 0.4, "Có hai thẻ 3 và hai thẻ 4 trong 10 thẻ."],
      ["Mười thẻ ghi 0, 0, 1, 1, 1, 2, 3, 3, 4, 4. Vì sao mỗi số không có xác suất 20%?", ["Số thẻ của mỗi giá trị khác nhau", "Vì 0 không tính", "Có số chẵn", "Vì có 10 thẻ"], "Các thẻ đồng khả năng nhưng số 1 xuất hiện ba lần, số 2 chỉ một lần."],
      ["Mười thẻ ghi 0, 0, 1, 1, 1, 2, 3, 3, 4, 4. Với x là mảng NumPy chứa các số này, np.mean(x==1) bằng mấy?", ["0,3", "0,1", "1", "3"], "Có 3 vị trí đúng trên 10 nên trung bình chỉ báo là 0,3."],
    ]
  },
  {
    week: 8, topic: 2, title: "Cập nhật xác suất",
    source: "Điều chỉnh dữ kiện từ PS05 · Bài 23", lessonWeek: "5", section: 4,
    formula: "P(L\\mid N)=P(L\\cap N)/P(N)",
    legend: "L là có lỗi, N là không nhận tin.",
    items: [
      ["20% bản phần mềm có lỗi. Chỉ bản tốt mới có thể nhận tin, với xác suất 50%. Xác suất nhận tin?", 0.4, "Xác suất tốt là 0,8. Nhân 0,5 được 0,4."],
      ["20% bản phần mềm có lỗi. Chỉ bản tốt mới có thể nhận tin, với xác suất 50%. Xác suất không nhận tin?", 0.6, "Cộng 0,2 bản lỗi và 0,8 × 0,5 bản tốt không nhận tin."],
      ["20% bản phần mềm có lỗi. Chỉ bản tốt mới có thể nhận tin, với xác suất 50%. Không nhận tin. Xác suất bản có lỗi?", 0.3333333333333333, "Mọi bản lỗi đều không nhận tin.", "Chia 0,2 cho 0,2 + 0,4 được một phần ba."],
      ["20% bản phần mềm có lỗi. Chỉ bản tốt mới có thể nhận tin, với xác suất 50%. Vì sao không nhận tin chưa khẳng định có lỗi?", ["Một nửa số bản tốt cũng không nhận tin", "Bản lỗi luôn nhận tin", "Bản tốt luôn nhận tin", "Tin luôn đến muộn"], "Trong 100 bản điển hình, 40 bản tốt cũng không nhận tin."],
      ["20% bản phần mềm có lỗi. Chỉ bản tốt mới có thể nhận tin, với xác suất 50%. loi và tin là mảng Boolean. loi[~tin].mean() ước lượng gì nếu có bản không nhận tin?", ["P(lỗi khi không nhận tin)", "P(không nhận tin khi lỗi)", "P(lỗi)", "P(nhận tin)"], "Dấu ~ đảo điều kiện nhận tin. Lấy trung bình lỗi trong nhóm đã lọc."],
    ]
  },
  {
    week: 8, topic: 3, title: "Lợi nhuận nhiều lần bán",
    source: "Điều chỉnh dữ kiện từ PS06 · Bài 16", lessonWeek: "6", section: 3,
    formula: "E(S_n)=n\\mu,\\quad SD(S_n)=\\sqrt n\\,\\sigma",
    legend: "μ và σ là trung bình và độ lệch chuẩn lợi nhuận một máy.",
    items: [
      ["Máy ảnh đạt với xác suất 0,8, độc lập. Máy đạt lãi 1 triệu, hỏng lỗ 2 triệu. Lãi kỳ vọng một máy, tính bằng triệu đồng?", 0.4, "Cộng 0,8 × 1 và 0,2 × (−2) được 0,4."],
      ["Máy ảnh đạt với xác suất 0,8, độc lập. Máy đạt lãi 1 triệu, hỏng lỗ 2 triệu. Phương sai lãi một máy, tính theo triệu đồng bình phương?", 1.44, "Mômen hai bằng 0,8 + 0,2 × 4 = 1,6.", "Trừ bình phương kỳ vọng 0,4² được 1,44."],
      ["Bán 100 máy. Biết tổng lãi có kỳ vọng 40, SD 12 triệu. Theo CLT, xác suất lãi dưới 28 triệu? Cho Φ(−1) ≈ 0,159.", 0.159, "Chuẩn hóa mốc 28 thành (28 − 40)/12 = −1.", "Bỏ qua hiệu chỉnh liên tục, xác suất xấp xỉ Φ(−1)."],
      ["Máy ảnh đạt với xác suất 0,8, độc lập. Máy đạt lãi 1 triệu, hỏng lỗ 2 triệu. Có K máy hỏng trong 100 máy. Tổng lãi tính bằng triệu là gì?", ["100 − 3K", "100 − 2K", "100 + K", "3K − 100"], "Có 100 − K máy đạt và K máy lỗ 2 triệu."],
      ["Máy ảnh đạt với xác suất 0,8, độc lập. Máy đạt lãi 1 triệu, hỏng lỗ 2 triệu. k = rng.binomial(100,.2,10000). np.mean(100-3*k < 0) ước lượng gì?", ["Xác suất lỗ cả đợt", "Tỉ lệ máy hỏng", "Lãi trung bình", "Số máy hỏng"], "Mỗi lượt mô phỏng một đợt 100 máy. Đếm tỉ lệ đợt có lãi âm."],
    ]
  },
  {
    week: 9, topic: 1, title: "Khoảng t",
    source: "Dựa trên PS09 · Bài 9", lessonWeek: "9", section: 3,
    formula: "\\bar x\\pm t^*s/\\sqrt n",
    legend: "t* là mốc tới hạn với n − 1 bậc tự do. s là độ lệch chuẩn mẫu.",
    items: [
      ["Mẫu chuẩn độc lập, n = 36, chưa biết σ. Khoảng t 95% là (18,985 đến 21,015). Trung bình mẫu?", 20.0, "Cộng hai cận được 40 rồi chia 2."],
      ["Mẫu chuẩn độc lập, n = 36, chưa biết σ. Khoảng t 95% là (18,985 đến 21,015). Biên sai số?", 1.015, "Độ rộng bằng 21,015 − 18,985 = 2,03. Chia đôi được 1,015."],
      ["Mẫu chuẩn độc lập, n = 36, chưa biết σ. Khoảng t 95% là (18,985 đến 21,015). Cho t* = 2,03. Độ lệch chuẩn mẫu bằng mấy?", 3.0, "Biên 1,015 chia 2,03 được SE = 0,5.", "Nhân căn 36 được s = 3."],
      ["Mẫu chuẩn độc lập, n = 36, chưa biết σ. Khoảng t 95% là (18,985 đến 21,015). Vì sao dùng t thay cho z?", ["Phải ước lượng σ bằng s", "Vì n chẵn", "Vì mức 95%", "Vì trung bình dương"], "Dùng s thay σ làm phát sinh bất định. Với mẫu chuẩn dùng t có 35 bậc tự do."],
      ["Khoảng t hai phía 95% với n = 36. Lệnh nào cho mốc dương của khoảng hai phía này?", ["t.ppf(.975,35)", "t.ppf(.95,35)", "t.ppf(.975,36)", "norm.ppf(.95)"], "Chia 5% đều hai đuôi nên xác suất tích lũy là 0,975. Bậc tự do bằng 35."],
    ]
  },
  {
    week: 9, topic: 2, title: "Khoảng cho tỉ lệ",
    source: "Điều chỉnh dữ kiện từ PS09 · Bài 13", lessonWeek: "9", section: 4,
    formula: "\\hat p\\pm z^*\\sqrt{\\hat p(1-\\hat p)/n}",
    legend: "$\\hat{p}$ là tỉ lệ mẫu. $z^*$ là phân vị chuẩn cho mức tin cậy đã chọn.",
    items: [
      ["Trong 100 vi mạch độc lập, 80 qua kiểm tra. Dùng khoảng Wald 95%, z* = 1,96. Tỉ lệ đạt mẫu?", 0.8, "Lấy 80/100 = 0,8."],
      ["Trong 100 vi mạch độc lập, 80 qua kiểm tra. Dùng khoảng Wald 95%, z* = 1,96. Sai số chuẩn ước lượng?", 0.04, "Tính 0,8 × 0,2 rồi chia 100 được 0,0016.", "Lấy căn được 0,04."],
      ["Trong 100 vi mạch độc lập, 80 qua kiểm tra. Dùng khoảng Wald 95%, z* = 1,96. Cận dưới của khoảng?", 0.7216, "Biên bằng 1,96 × 0,04 = 0,0784.", "Lấy 0,8 − 0,0784."],
      ["Trong 100 vi mạch độc lập, 80 qua kiểm tra. Dùng khoảng Wald 95%, z* = 1,96. Theo quy tắc mỗi loại ít nhất 10, xấp xỉ chuẩn có phù hợp?", ["Có, 80 đạt và 20 trượt", "Không, vì mẫu dưới 1000", "Không, vì tỉ lệ khác 0,5", "Có, vì chỉ cần n dương"], "Cả hai số đếm đều đạt ngưỡng 10 và các phép thử độc lập."],
      ["Trong 100 vi mạch độc lập, 80 qua kiểm tra. Dùng khoảng Wald 95%, z* = 1,96. p=.8 và n=100. np.sqrt(p*(1-p)/n) cho gì?", ["Sai số chuẩn", "Phương sai mẫu", "Cận trên", "Biên 95%"], "Đây là căn phương sai ước lượng của tỉ lệ, chưa nhân mốc tới hạn."],
    ]
  },
  {
    week: 9, topic: 3, title: "Mức tin cậy",
    source: "Dựa trên PS09 · Bài 3", lessonWeek: "9", section: 2,
    formula: "E=z^*SE,\\quad SE\\propto 1/\\sqrt n",
    legend: "E là biên sai số, SE là sai số chuẩn khi độ phân tán tổng thể cố định.",
    items: [
      ["64 bệnh nhân được chọn ngẫu nhiên. Khoảng 95% đối xứng cho thời gian chờ trung bình là 128 đến 147 phút. Tâm khoảng là mấy phút?", 137.5, "Lấy (128 + 147)/2."],
      ["64 bệnh nhân được chọn ngẫu nhiên. Khoảng 95% đối xứng cho thời gian chờ trung bình là 128 đến 147 phút. Biên sai số là mấy phút?", 9.5, "Lấy nửa độ rộng 19 phút."],
      ["64 bệnh nhân được chọn ngẫu nhiên. Khoảng 95% đối xứng cho thời gian chờ trung bình là 128 đến 147 phút. Tăng lên 256 người, giữ mốc và độ phân tán. Biên mới bao nhiêu phút?", 4.75, "Cỡ mẫu gấp bốn nên SE giảm một nửa.", "Biên mới bằng 9,5/2."],
      ["64 bệnh nhân được chọn ngẫu nhiên. Khoảng 95% đối xứng cho thời gian chờ trung bình là 128 đến 147 phút. 95% mô tả điều gì?", ["Tỉ lệ khoảng chứa μ khi lặp quy trình nhiều lần", "Tỉ lệ bệnh nhân chờ trong khoảng", "Xác suất trung bình mẫu nằm trong khoảng", "Tỉ lệ người được chọn"], "Mỗi mẫu tạo một khoảng khác nhau. Tham số tổng thể cố định."],
      ["cover là mảng Boolean đánh dấu từng khoảng chứa μ. cover.mean() là gì?", ["Tỉ lệ bao phủ thực nghiệm", "Trung bình thời gian", "Biên sai số", "Độ rộng khoảng"], "Mỗi lần chứa μ góp 1, lấy trung bình trên các lần lấy mẫu."],
    ]
  },
  {
    week: 10, topic: 1, title: "Mẫu bootstrap",
    source: "Dựa trên PS10 · Bài 1", lessonWeek: "10", section: 1,
    formula: "N=n^n",
    legend: "n là số vị trí mẫu gốc. N đếm dãy rút có thứ tự, có hoàn lại.",
    items: [
      ["Mẫu thời gian khởi động là 8, 10, 12, 14 giây. Bootstrap rút đều 4 lượt có hoàn lại. Có bao nhiêu dãy vị trí có thứ tự?", 256.0, "Mỗi lượt có 4 lựa chọn độc lập. Có 4⁴ = 256 dãy."],
      ["Mẫu thời gian khởi động là 8, 10, 12, 14 giây. Bootstrap rút đều 4 lượt có hoàn lại. Vị trí 1, 1, 3, 4 (đánh số từ 1) cho trung bình bao nhiêu giây?", 10.5, "Dãy là 8, 8, 12, 14. Chia tổng 42 cho 4."],
      ["Mẫu thời gian khởi động là 8, 10, 12, 14 giây. Bootstrap rút đều 4 lượt có hoàn lại. Xác suất vị trí 1 không xuất hiện?", 0.31640625, "Mỗi lượt tránh vị trí 1 với xác suất 3/4.", "Bốn lượt cho (3/4)⁴."],
      ["Mẫu thời gian khởi động là 8, 10, 12, 14 giây. Bootstrap rút đều 4 lượt có hoàn lại. Nếu rút đủ 4 vị trí không hoàn lại, điều gì xảy ra?", ["Trung bình luôn bằng 11", "Trung bình luôn bằng 8", "Trung bình tăng", "Chỉ rút được một thứ tự"], "Mỗi mẫu chỉ đổi thứ tự bốn giá trị nên tổng luôn là 44."],
      ["Mẫu thời gian khởi động là 8, 10, 12, 14 giây. Bootstrap rút đều 4 lượt có hoàn lại. rng.choice(x,4,replace=True) với x là mẫu gốc tạo gì?", ["Một mẫu bootstrap", "Bốn trung bình bootstrap", "Một hoán vị bắt buộc", "Bốn tổng thể"], "Lệnh rút 4 giá trị có hoàn lại trong một lần tạo mẫu."],
    ]
  },
  {
    week: 10, topic: 2, title: "Khoảng bootstrap",
    source: "Dựa trên PS10 · Bài 3", lessonWeek: "10", section: 1,
    formula: "CI=[q_{.025},q_{.975}]",
    legend: "q là phân vị của các trung bình bootstrap. Độ lệch chuẩn của chúng ước lượng SE.",
    items: [
      ["Tuổi thọ 80 pin trung bình 412 giờ. SD của các trung bình bootstrap là 8,2 giờ. SE bootstrap bằng mấy giờ?", 8.2, "Dùng trực tiếp SD của các trung bình đã lấy mẫu lại."],
      ["Tuổi thọ 80 pin trung bình 412 giờ. Các trung bình bootstrap có SD 8,2 giờ và hai phân vị 2,5%, 97,5% là 396,5 và 428,7 giờ. Khoảng phân vị 95% là khoảng nào?", ["396,5 đến 428,7", "403,8 đến 420,2", "396,5 đến 412", "412 đến 428,7"], "Hai phân vị đã cho chừa 2,5% ở mỗi đuôi."],
      ["Tuổi thọ 80 pin trung bình 412 giờ. SD của các trung bình bootstrap là 8,2 giờ. Với mốc 2, cận dưới khoảng đối xứng theo SE là mấy giờ?", 395.6, "Biên sai số bằng 2 × 8,2 = 16,4 giờ.", "Cận dưới là 412 − 16,4 = 395,6 giờ."],
      ["Trong bài toán tuổi thọ pin trên, tăng số lượt bootstrap chủ yếu làm gì?", ["Giảm dao động do mô phỏng", "Tăng số pin thật", "Xóa thiên lệch chọn mẫu", "Buộc SE về 0"], "Rút lại nhiều hơn làm ước lượng phân vị ổn định hơn trên cùng mẫu gốc."],
      ["m chứa các trung bình bootstrap. Lệnh nào lấy hai cận của khoảng phân vị 95%?", ["np.quantile(m,[.025,.975])", "np.mean(m)", "np.std(m)", "np.quantile(m,[.05,.95])"], "quantile nhận xác suất từ 0 đến 1. Hai mốc 0,05 và 0,95 chỉ bao giữa 90%."],
    ]
  },
  {
    week: 10, topic: 3, title: "Kiểm định chính xác",
    source: "Dựa trên PS10 · Bài 7", lessonWeek: "10", section: 2,
    formula: "K\\sim\\mathrm{Bin}(n,p_0),\\quad p_{\\rm value}=P_0(K\\le k)",
    legend: "K đếm lỗi. Đuôi trái ứng với câu hỏi tỉ lệ có giảm hay không.",
    items: [
      ["20 sản phẩm độc lập có 4 lỗi. Kiểm tra tỉ lệ lỗi có giảm so với 30% ở mức 5%. Đối thuyết là gì?", ["p < 0,30", "p > 0,30", "p = 0,30", "p ≠ 0,30"], "Mục tiêu đặt trước là giảm, nên xét phía trái."],
      ["20 sản phẩm độc lập có 4 lỗi. Kiểm tra tỉ lệ lỗi có giảm so với 30% ở mức 5%. Dưới H₀, số lỗi kỳ vọng bằng mấy?", 6.0, "Nhân 20 với 0,3 được 6."],
      ["20 sản phẩm độc lập có 4 lỗi. Kiểm tra tỉ lệ lỗi có giảm so với 30% ở mức 5%. Cho P₀(K ≤ 4) = 0,238. Quyết định nào đúng?", ["Chưa bác bỏ H₀", "Bác bỏ H₀", "Khẳng định p bằng 0,20", "Khẳng định không thể giảm"], "Giá trị p bằng 0,238 lớn hơn 0,05. Chưa đủ bằng chứng giảm."],
      ["20 sản phẩm độc lập có 4 lỗi. Kiểm tra tỉ lệ lỗi có giảm so với 30% ở mức 5%. Vì sao ưu tiên nhị thức chính xác theo quy tắc 10?", ["Số lỗi kỳ vọng chỉ là 6", "Vì p₀ khác 0", "Vì có 20 quan sát độc lập", "Vì đuôi trái không dùng được chuẩn"], "Số lỗi kỳ vọng dưới H₀ chưa đạt ngưỡng 10."],
      ["Trong 20 sản phẩm có 4 lỗi. Kiểm tra tỉ lệ lỗi giảm so với 30%. Lệnh nào tính giá trị p?", ["binom.cdf(4,20,.3)", "binom.pmf(4,20,.3)", "binom.sf(4,20,.3)", "binom.cdf(3,20,.3)"], "cdf tại 4 cộng toàn bộ xác suất từ 0 đến 4, gồm cả giá trị quan sát."],
    ]
  },
  {
    week: 11, topic: 1, title: "Kiểm định trung bình",
    source: "Điều chỉnh dữ kiện từ PS11 · Bài 3", lessonWeek: "11", section: 1,
    formula: "t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}",
    legend: "μ₀ là mốc theo H₀. Mẫu chuẩn có n − 1 bậc tự do khi ước lượng σ bằng s.",
    items: [
      ["25 công nhân độc lập có thời gian thoát trung bình 370 giây, s = 25 giây. Giả sử chuẩn. Kiểm tra có vượt 6 phút. Đối thuyết theo giây?", ["μ > 360", "μ < 360", "μ = 360", "μ > 6"], "Đổi 6 phút thành 360 giây. Vượt ứng với đuôi phải."],
      ["25 công nhân độc lập có thời gian thoát trung bình 370 giây, s = 25 giây. Giả sử chuẩn. Kiểm tra có vượt 6 phút. Thống kê t bằng mấy?", 2.0, "SE = 25/5 = 5 giây.", "Lấy (370 − 360)/5 = 2."],
      ["25 công nhân độc lập có thời gian thoát trung bình 370 giây, s = 25 giây. Giả sử chuẩn. Kiểm tra có vượt 6 phút. Mốc 5% một phía là 1,711, hai phía là 2,064. Khi nào bác bỏ?", ["Chỉ phía phải", "Chỉ hai phía", "Cả hai", "Không trường hợp nào"], "t = 2 lớn hơn 1,711 nhưng nhỏ hơn 2,064."],
      ["25 công nhân độc lập có thời gian thoát trung bình 370 giây, s = 25 giây. Giả sử chuẩn. Kiểm tra có vượt 6 phút. Vì sao chọn phía trước khi xem số liệu?", ["Để kiểm soát xác suất sai loại I", "Để giảm s về 0", "Để tăng cỡ mẫu", "Để t luôn dương"], "Chọn đuôi thuận lợi sau khi xem dữ liệu có thể làm xác suất bác bỏ nhầm vượt mức đặt trước."],
      ["25 công nhân độc lập có thời gian thoát trung bình 370 giây, s = 25 giây. Giả sử chuẩn. Kiểm tra có vượt 6 phút. Lệnh nào tính giá trị p phía phải khi t quan sát bằng 2?", ["t.sf(2,24)", "t.cdf(2,24)", "t.sf(2,25)", "2*t.sf(2,24)"], "Dùng đuôi phải với 25 − 1 = 24 bậc tự do."],
    ]
  },
  {
    week: 11, topic: 2, title: "Kiểm định một tỉ lệ",
    source: "Điều chỉnh dữ kiện từ PS11 · Bài 9", lessonWeek: "11", section: 1,
    formula: "z=\\frac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}",
    legend: "p₀ là mốc cố định theo giả thuyết không. SE được tính dưới H₀.",
    items: [
      ["Có 300/1000 khách độc lập thích công thức mới. Kiểm tra tỉ lệ vượt mốc cố định 24%. Tỉ lệ mẫu?", 0.3, "Lấy 300/1000 = 0,3."],
      ["Có 300/1000 khách độc lập thích công thức mới. Kiểm tra tỉ lệ vượt mốc cố định 24%. Dưới H₀ có bao nhiêu người kỳ vọng thích sản phẩm?", 240.0, "Nhân 1000 với 0,24 được 240. Số còn lại kỳ vọng là 760."],
      ["Có 300/1000 khách độc lập thích công thức mới. Kiểm tra tỉ lệ vượt mốc cố định 24%. Cho SE₀ ≈ 0,0135. Dùng giá trị này tính z.", 4.444444444444445, "Hiệu tỉ lệ là 0,30 − 0,24 = 0,06.", "Chia 0,06 cho 0,0135 được 40/9."],
      ["Có 300/1000 khách độc lập thích công thức mới. Kiểm tra tỉ lệ vượt mốc cố định 24%. z ≈ 4,44, mốc phải 5% là 1,645. Kết luận nào đúng?", ["Có bằng chứng tỉ lệ vượt 24%", "Chứng minh p bằng 30%", "Không bác bỏ H₀", "Tỉ lệ chắc chắn dưới 24%"], "Thống kê vượt mốc phải. Kết luận chỉ áp dụng cho so sánh với mốc cố định."],
      ["Kiểm định một tỉ lệ với p₀ = 0,24 và n = 1000. Lệnh nào cho SE dưới H₀?", ["np.sqrt(.24*.76/1000)", "np.sqrt(.3*.7/1000)", ".24*.76", "np.sqrt(300)"], "Thay p₀ = 0,24 vào phương sai của tỉ lệ mẫu rồi lấy căn."],
    ]
  },
  {
    week: 11, topic: 3, title: "Sai lầm và lực kiểm định",
    source: "Điều chỉnh dữ kiện từ PS11 · Bài 15", lessonWeek: "11", section: 4,
    formula: "\\mathrm{Power}=1-\\beta",
    legend: "α là xác suất báo động khi H₀ đúng. β là xác suất bỏ sót ở một mức vi phạm cụ thể.",
    items: [
      ["Báo động khi có bằng chứng μ vượt 150°F. Khi μ = 150, tỉ lệ báo là 5%. Khi μ = 155, tỉ lệ báo là 80%. Xác suất sai loại I tại 150°F?", 0.05, "Đúng ngưỡng vẫn báo động là bác bỏ nhầm. Tỉ lệ này bằng 5%."],
      ["Báo động khi có bằng chứng μ vượt 150°F. Khi μ = 150, tỉ lệ báo là 5%. Khi μ = 155, tỉ lệ báo là 80%. Xác suất sai loại II tại 155°F?", 0.2, "Khi thực sự vượt, không báo động có xác suất 1 − 0,8 = 0,2."],
      ["Báo động khi có bằng chứng μ vượt 150°F. Khi μ = 150, tỉ lệ báo là 5%. Khi μ = 155, tỉ lệ báo là 80%. Lực kiểm định tại 155°F?", 0.8, "Lực là xác suất phát hiện đúng khi có vi phạm, ở đây là 80%."],
      ["Báo động khi có bằng chứng μ vượt 150°F. Khi μ = 150, tỉ lệ báo là 5%. Khi μ = 155, tỉ lệ báo là 80%. Loại II trong tình huống này là gì?", ["Bỏ sót khi nước quá nóng", "Báo khi đúng ngưỡng", "Đo nhiệt độ hai lần", "Phát hiện đúng vi phạm"], "Không bác bỏ H₀ khi μ thực sự vượt ngưỡng là bỏ sót."],
      ["Báo động khi có bằng chứng μ vượt 150°F. alarm là mảng Boolean mô phỏng tại 155°F. (~alarm).mean() ước lượng gì?", ["β tại 155°F", "α", "Lực tại 155°F", "Nhiệt độ trung bình"], "Đảo alarm để đếm lần không báo dù nhiệt độ thực vượt ngưỡng."],
    ]
  },
  {
    week: 12, topic: 1, title: "Kết quả tiềm năng",
    source: "Điều chỉnh dữ kiện từ PS12 · Bài 5", lessonWeek: "12", section: 2,
    formula: "\\tau_i=Y_i(1)-Y_i(0),\\quad ATE=\\frac1n\\sum_i\\tau_i",
    legend: "ATT lấy trung bình trong nhóm nhận, ATC trong nhóm không nhận.",
    items: [
      ["Cặp điểm (mới, cũ) của nhóm nhận là (72,70), (75,72), nhóm không nhận là (71,75), (74,80). Tác động cá thể của người có cặp (71,75)?", -4.0, "Lấy mới trừ cũ, 71 − 75 = −4."],
      ["Cặp điểm (mới, cũ) của nhóm nhận là (72,70), (75,72), nhóm không nhận là (71,75), (74,80). Tính ATE.", -1.25, "Bốn hiệu là 2, 3, −4, −6.", "Lấy tổng −5 chia 4."],
      ["Cặp điểm (mới, cũ) của nhóm nhận là (72,70), (75,72), nhóm không nhận là (71,75), (74,80). Tính ATT.", 2.5, "Nhóm nhận có hiệu 2 và 3, trung bình 2,5."],
      ["Cặp điểm (mới, cũ) của nhóm nhận là (72,70), (75,72), nhóm không nhận là (71,75), (74,80). Vì sao ATT lớn hơn ATE?", ["Nhóm không nhận có tác động trung bình âm", "ATT dùng cả bốn người", "ATE bỏ nhóm nhận", "Hai nhóm khác cỡ"], "ATC = (−4 − 6)/2 = −5 kéo trung bình chung xuống."],
      ["Cặp điểm (mới, cũ) của nhóm nhận là (72,70), (75,72), nhóm không nhận là (71,75), (74,80). d là mảng tác động, z = 1 cho nhóm nhận. d[z==0].mean() tính gì?", ["ATC", "ATT", "ATE", "Điểm quan sát trung bình"], "Lọc z bằng 0 rồi lấy trung bình tác động của nhóm không nhận."],
    ]
  },
  {
    week: 12, topic: 2, title: "Giả định nhân quả",
    source: "Dựa trên PS12 · Bài 8", lessonWeek: "12", section: 3,
    formula: "0<P(Z=1\\mid X=x)<1",
    legend: "Z chỉ can thiệp. Điều kiện chồng lấn yêu cầu cả hai lựa chọn khả thi ở mỗi tầng X cần xét.",
    items: [
      ["Kết quả một người phụ thuộc can thiệp của hàng xóm. Giả định nào bị đe dọa?", ["Không can nhiễu giữa người", "Chồng lấn", "Phân phối chuẩn", "Cỡ mẫu bằng nhau"], "Cùng can thiệp cá nhân vẫn có thể cho kết quả khác tùy người xung quanh."],
      ["Mức bệnh không ghi nhận ảnh hưởng cả chọn thuốc và kết quả. Giả định nào đáng ngờ?", ["Không nhiễu chưa đo", "Chồng lấn", "Phương sai bằng nhau", "Không có ngoại lai"], "Một nguyên nhân chung chưa được kiểm soát làm hai nhóm khó so sánh."],
      ["Một nhóm bị cấm dùng thuốc mới. Xác suất nhận thuốc mới trong nhóm này?", 0.0, "Quy định loại bỏ hoàn toàn lựa chọn mới, vi phạm chồng lấn."],
      ["Lấy thêm người theo cùng quy định có khắc phục việc cấm thuốc mới ở một tầng?", ["Không, xác suất vẫn bằng 0", "Có, nếu n đủ lớn", "Có, nếu chia đôi mẫu", "Có, nếu đo thêm kết quả"], "Tăng mẫu không tạo quan sát cho phương án bị cấm."],
      ["Z chỉ nhận thuốc mới. df.groupby(\"tang\").Z.mean() bằng 0 ở một tầng cho biết gì?", ["Không ai trong mẫu ở tầng đó nhận thuốc mới", "Chắc chắn bị cấm", "Thuốc không hiệu quả", "Không có nhiễu"], "Số 0 trong mẫu là dấu hiệu cần kiểm tra. Nó chưa chứng minh quy định cấm."],
    ]
  },
  {
    week: 12, topic: 3, title: "Thiết kế bắt chéo",
    source: "Dựa trên PS12 · Bài 3", lessonWeek: "12", section: 3,
    formula: "D_i=T_{i,1}-T_{i,2}",
    legend: "Dᵢ là hiệu thời gian của cùng vận động viên. Giá trị âm ứng với bơi nhanh hơn khi mặc áo nano.",
    items: [
      ["20 người bơi 100 m hai lượt, luôn mặc áo nano trước rồi áo thường. Có bao nhiêu cặp quan sát?", 20.0, "Mỗi người đóng góp hai lượt tạo thành một cặp."],
      ["20 người bơi 100 m hai lượt, luôn mặc áo nano trước rồi áo thường. Một người bơi 58 rồi 60 giây. Hiệu nano trừ thường?", -2.0, "Lấy 58 − 60 = −2 giây."],
      ["20 người bơi 100 m hai lượt, luôn mặc áo nano trước rồi áo thường. Chia đều hai thứ tự mặc áo. Mỗi thứ tự có mấy người?", 10.0, "Chia 20 người thành hai nhóm bằng nhau."],
      ["20 người bơi 100 m hai lượt, luôn mặc áo nano trước rồi áo thường. Vì sao nên ngẫu nhiên hóa thứ tự?", ["Tránh lẫn tác động áo với mệt hoặc quen đường bơi", "Để tăng số người", "Để mọi kết quả bằng nhau", "Để loại hết biến động"], "Nếu áo nano luôn ở lượt đầu, chênh lệch có thể do thứ tự bơi."],
      ["ids chứa 20 mã khác nhau. rng.permutation(ids)[:10] cho gì?", ["10 người ngẫu nhiên không lặp", "10 lượt có hoàn lại", "10 người nhanh nhất", "20 người đã sắp tăng"], "Hoán vị rồi lấy 10 mã đầu có thể dùng để gán một thứ tự mặc áo."],
    ]
  },
  {
    week: 13, topic: 1, title: "Hai loại ngẫu nhiên",
    source: "Dựa trên PS13 · Bài 1", lessonWeek: "13", section: 1,
    legend: "Hiệu lực nội tại liên quan suy luận tác động. Hiệu lực khái quát liên quan tổng thể đích.",
    items: [
      ["20 tình nguyện viên được gán ngẫu nhiên hai nhóm đều nhau. Mỗi nhóm mấy người?", 10.0, "Chia đều 20 cho 2."],
      ["Khảo sát ngẫu nhiên toàn quốc, không can thiệp. Điểm mạnh chính?", ["Mô tả tổng thể đích", "Xác định nhân quả", "Loại mọi nhiễu", "Đảm bảo tuân thủ"], "Chọn mẫu ngẫu nhiên hỗ trợ suy rộng khi khung mẫu và phản hồi phù hợp."],
      ["Muốn hỗ trợ cả suy rộng và suy luận nhân quả, chọn cách nào?", ["Chọn mẫu rồi gán nhóm đều ngẫu nhiên", "Tự nguyện và tự chọn nhóm", "Chỉ tăng cỡ mẫu", "Chỉ đo sau can thiệp"], "Chọn mẫu giúp đại diện. Gán nhóm giúp cân bằng nhiễu theo kỳ vọng."],
      ["Vì sao gán ngẫu nhiên cho tình nguyện viên chưa đủ để suy rộng?", ["Người tình nguyện có thể khác tổng thể", "Không có nhóm chứng", "Không có kết quả", "Cỡ nhóm luôn khác"], "Gán nhóm chỉ diễn ra sau khi người tham gia đã tự chọn vào nghiên cứu."],
      ["ids là mã người đã tuyển. rng.permutation(ids)[:10] chọn nhóm điều trị. Đây là bước nào?", ["Gán ngẫu nhiên", "Chọn mẫu toàn quốc", "Bootstrap", "Ước lượng tác động"], "Danh sách tham gia đã có. Lệnh quyết định ai nhận điều trị."],
    ]
  },
  {
    week: 13, topic: 2, title: "Chồng lấn theo tuổi",
    source: "Dựa trên PS12 · Bài 12", lessonWeek: "12", section: 4,
    formula: "\\Delta_x=\\bar y_{1x}-\\bar y_{0x}",
    legend: "Δₓ so sánh trung bình mới trừ cũ trong cùng tầng tuổi.",
    items: [
      ["Đến 65 tuổi có 50 người mỗi thuốc, huyết áp trung bình mới 130, cũ 138. Trên 65 chỉ có 40 người dùng thuốc cũ, trung bình 150. Hiệu mới trừ cũ trong tầng trẻ?", -8.0, "Tính 130 − 138 = −8 mmHg."],
      ["Đến 65 tuổi có 50 người mỗi thuốc, huyết áp trung bình mới 130, cũ 138. Trên 65 chỉ có 40 người dùng thuốc cũ, trung bình 150. Tỉ lệ trên 65 trong nhóm thuốc cũ?", 0.4444444444444444, "Có 40 người lớn tuổi trong 50 + 40 = 90 người dùng thuốc cũ."],
      ["Đến 65 tuổi có 50 người mỗi thuốc, huyết áp trung bình mới 130, cũ 138. Trên 65 chỉ có 40 người dùng thuốc cũ, trung bình 150. Có bao nhiêu người thuộc tầng có cả hai thuốc?", 100.0, "Chỉ tầng đến 65 có đủ hai nhóm. Cộng 50 + 50."],
      ["Đến 65 tuổi có 50 người mỗi thuốc, huyết áp trung bình mới 130, cũ 138. Trên 65 chỉ có 40 người dùng thuốc cũ, trung bình 150. Vì sao khó ước lượng tác động cho toàn mẫu?", ["Thiếu người cao tuổi dùng thuốc mới", "Thiếu người trẻ dùng thuốc cũ", "Hai nhóm trẻ cùng cỡ", "Huyết áp là biến số"], "Không có trung bình thuốc mới trong tầng cao tuổi để đối chiếu trực tiếp."],
      ["Đến 65 tuổi có 50 người mỗi thuốc, huyết áp trung bình mới 130, cũ 138. Trên 65 chỉ có 40 người dùng thuốc cũ, trung bình 150. pd.crosstab(df.tuoi_nhom,df.thuoc) cho gì?", ["Số người theo tuổi và thuốc", "Hiệu điều trị", "Huyết áp trung bình", "Tác động cá thể"], "Bảng chéo đếm từng tổ hợp. Ô bằng 0 giúp phát hiện tầng thiếu nhóm."],
    ]
  },
  {
    week: 13, topic: 3, title: "Thí nghiệm phân khối",
    source: "Dựa trên PS13 · Bài 10", lessonWeek: "13", section: 2,
    formula: "\\Delta=\\sum_g(n_g/n)\\Delta_g",
    legend: "$n_g$ đếm người trong khối $g$. $\\Delta_g$ là điểm mới trừ cũ trong khối.",
    items: [
      ["Khối cao, vừa, thấp có 30, 50, 20 người. Điểm mới và cũ lần lượt (78,72), (72,68), (60,62). Hiệu mới trừ cũ ở khối thấp?", -2.0, "Điểm mới 60 trừ 62 bằng −2."],
      ["Khối cao, vừa, thấp có 30, 50, 20 người. Điểm mới và cũ lần lượt (78,72), (72,68), (60,62). Hiệu trung bình theo số người?", 3.4, "Ba hiệu là 6, 4, −2.", "Tính 0,3 × 6 + 0,5 × 4 − 0,2 × 2 = 3,4."],
      ["Khối cao, vừa, thấp có 30, 50, 20 người. Điểm mới và cũ lần lượt (78,72), (72,68), (60,62). Nếu ba khối có trọng số bằng nhau, hiệu trung bình?", 2.6666666666666665, "Cộng ba hiệu rồi chia 3, được (6 + 4 − 2)/3."],
      ["Khối cao, vừa, thấp có 30, 50, 20 người. Điểm mới và cũ lần lượt (78,72), (72,68), (60,62). Vì sao đổi quần thể đích có thể đổi hiệu chung?", ["Hiệu khác nhau giữa các khối", "Do dùng điểm nguyên", "Do có ba khối", "Do tên khối thay đổi"], "Đổi tỉ trọng làm đổi đóng góp của từng hiệu riêng."],
      ["np.average([6,4,-2],weights=[3,5,2]) dùng trọng số nào?", ["30%, 50%, 20%", "Ba phần bằng nhau", "60%, 40%, 0%", "3%, 5%, 2%"], "Hàm chia từng trọng số cho tổng 10."],
    ]
  },
  {
    week: 13, topic: 4, title: "Thử nghiệm A và B",
    source: "Dựa trên PS13 · Bài 14", lessonWeek: "13", section: 2,
    formula: "\\hat p=\\frac{k_A+k_B}{n_A+n_B};z=\\frac{\\hat p_B-\\hat p_A}{\\sqrt{\\hat p(1-\\hat p)(1/n_A+1/n_B)}}",
    legend: "k là số chuyển đổi. Tỉ lệ gộp dùng khi H₀ giả sử hai tỉ lệ bằng nhau.",
    items: [
      ["Gán ngẫu nhiên, độc lập. A chuyển đổi 90/1200, B chuyển đổi 126/1200. B cao hơn A mấy điểm phần trăm?", 3.0, "Chênh 36 trên 1200 bằng 0,03.", "Đổi ra 3 điểm phần trăm."],
      ["Gán ngẫu nhiên, độc lập. A chuyển đổi 90/1200, B chuyển đổi 126/1200. Tỉ lệ gộp dưới H₀?", 0.09, "Có 216 chuyển đổi trong 2400 người. Chia được 0,09."],
      ["Gán ngẫu nhiên, độc lập. A chuyển đổi 90/1200, B chuyển đổi 126/1200. Cho SE gộp ≈ 0,01168. Dùng giá trị này tính z cho B trừ A.", 2.5684931506849313, "Hiệu tỉ lệ bằng 0,03.", "Lấy 0,03 chia 0,01168 được khoảng 2,5685."],
      ["Gán ngẫu nhiên, độc lập. A chuyển đổi 90/1200, B chuyển đổi 126/1200. z ≈ 2,57 vượt mốc hai phía 1,96. Kết luận nào đúng?", ["Có bằng chứng hai tỉ lệ khác nhau", "Doanh thu tăng 3%", "Hai tỉ lệ chắc chắn bằng nhau", "Tất cả người dùng thích B"], "Đo chuyển đổi và bác bỏ giả thuyết bằng nhau ở mức 5%. Không có dữ liệu doanh thu."],
      ["p = np.array([90,126])/1200. 100*np.diff(p)[0] trả gì?", ["3 điểm phần trăm", "3% tăng tương đối", "9% gộp", "36 người"], "np.diff lấy B trừ A. Nhân 100 chuyển sang điểm phần trăm."],
    ]
  },
  {
    week: 13, topic: 5, title: "Thuần tập và bệnh–chứng",
    source: "Dựa trên PS13 · Bài 17 + 18", lessonWeek: "13", section: 3,
    formula: "RR=p_1/p_0,\\quad OR=ad/(bc)",
    legend: "RR so nguy cơ. OR là tỉ số odds, tính bằng tích chéo của bảng 2 × 2.",
    items: [
      ["I ghi mắc mới ở nhóm phơi nhiễm 48/600, nhóm không phơi nhiễm 16/400. II có 60/100 ca và 45/150 chứng từng phơi nhiễm. I và II lần lượt là thiết kế gì?", ["Thuần tập rồi bệnh–chứng", "Bệnh–chứng rồi thuần tập", "Hai thử nghiệm", "Hai thuần tập"], "I chọn theo phơi nhiễm, II chọn theo tình trạng bệnh."],
      ["I ghi mắc mới ở nhóm phơi nhiễm 48/600, nhóm không phơi nhiễm 16/400. RR phơi nhiễm so với không phơi nhiễm ở I?", 2.0, "Nguy cơ lần lượt là 0,08 và 0,04.", "Lấy 0,08/0,04 = 2."],
      ["II có 60/100 ca và 45/150 chứng từng phơi nhiễm. OR phơi nhiễm của ca so với chứng ở II?", 3.5, "Ca có 60 phơi và 40 không. Chứng có 45 phơi và 105 không.", "Tính (60 × 105)/(40 × 45) = 3,5."],
      ["II chọn 100 ca bệnh và 150 người chứng. Vì sao không lấy 100/250 làm nguy cơ bệnh tổng thể ở II?", ["Số ca và chứng do cách chọn mẫu quyết định", "Vì số ca nhỏ hơn số chứng", "Vì OR dương", "Vì chưa tính RR"], "Tỉ lệ ca trong mẫu phản ánh thiết kế lấy mẫu."],
      ["II có 60 ca phơi nhiễm, 40 ca không phơi nhiễm. Nhóm chứng tương ứng có 45 và 105. Với a,b,c,d = 60,40,45,105, lệnh nào tính OR của II?", ["(a*d)/(b*c)", "(a*b)/(c*d)", "(a+c)/(b+d)", "(b*c)/(a*d)"], "Tích chéo cần lấy 60 × 105 chia cho 40 × 45."],
    ]
  },
  {
    week: 14, topic: 1, title: "Kiểm định tương quan",
    source: "Điều chỉnh dữ kiện từ PS14 · Bài 1", lessonWeek: "14", section: 1,
    formula: "t=r\\sqrt{\\frac{n-2}{1-r^2}}",
    legend: "r là tương quan mẫu, ρ là tương quan tổng thể. Kiểm định dùng n − 2 bậc tự do.",
    items: [
      ["12 cặp độc lập có r = 0,6. Kiểm định Pearson hai phía cho ρ = 0, giả sử đủ điều kiện. Bậc tự do bằng mấy?", 10.0, "Lấy 12 − 2 = 10."],
      ["12 cặp độc lập có r = 0,6. Kiểm định Pearson hai phía cho ρ = 0, giả sử đủ điều kiện. Bình phương thống kê t bằng mấy?", 5.625, "Thay r² = 0,36.", "Tính 0,36 × 10 chia 0,64 được 5,625."],
      ["12 cặp độc lập có r = 0,6. Kiểm định Pearson hai phía cho ρ = 0, giả sử đủ điều kiện. Cho t ≈ 2,37 và mốc 5% là 2,228. Quyết định nào đúng?", ["Bác bỏ H₀", "Chưa bác bỏ H₀", "Chấp nhận ρ bằng 0,6", "Chưa đủ mốc"], "Trị tuyệt đối của t vượt mốc hai phía."],
      ["12 cặp độc lập có r = 0,6. Kiểm định Pearson hai phía cho ρ = 0, giả sử đủ điều kiện. Bác bỏ H₀ cho phép kết luận gì?", ["Có bằng chứng liên hệ tuyến tính", "Có quan hệ nhân quả", "Dự đoán luôn đúng", "ρ chắc chắn bằng 0,6"], "Kiểm định chỉ xét tương quan tổng thể có bằng 0 hay không."],
      ["12 cặp độc lập có r = 0,6. Kiểm định Pearson hai phía cho ρ = 0, giả sử đủ điều kiện. Với u là thống kê quan sát, lệnh nào cho giá trị p hai phía?", ["2*t.sf(abs(u),10)", "t.sf(u,10)", "t.cdf(u,12)", "2*t.pdf(u,10)"], "Do phân phối t đối xứng, nhân đôi đuôi phải tại trị tuyệt đối."],
    ]
  },
  {
    week: 14, topic: 2, title: "Hệ số xác định",
    source: "Dựa trên PS14 · Bài 5", lessonWeek: "14", section: 2,
    formula: "R^2=1-RSS/TSS",
    legend: "RSS là tổng bình phương phần dư, TSS là tổng bình phương độ lệch so với trung bình.",
    items: [
      ["Hai mô hình cùng mẫu có RSS lần lượt 60 và 90, TSS = 300. R² của A (mô hình đầu)?", 0.8, "Lấy 1 − 60/300 = 0,8."],
      ["Hai mô hình cùng mẫu có RSS lần lượt 60 và 90, TSS = 300. R² của B (mô hình sau)?", 0.7, "Lấy 1 − 90/300 = 0,7."],
      ["Hai mô hình cùng mẫu có RSS lần lượt 60 và 90, TSS = 300. Đổi cả số đo lẫn dự đoán từ kg sang g. RSS tăng mấy lần?", 1000000.0, "Phần dư nhân 1000. Bình phương làm RSS nhân 1000²."],
      ["Hai mô hình cùng mẫu có RSS lần lượt 60 và 90, TSS = 300. R² của A cao hơn cho thấy gì?", ["A có RSS nhỏ hơn trên mẫu này", "A luôn tốt hơn ngoài mẫu", "A xác định nhân quả", "A không còn sai số"], "Cùng TSS nên R² cao hơn tương ứng RSS thấp hơn."],
      ["`y` và `pred` là mảng NumPy. `1 - ((y-pred)**2).sum()/((y-y.mean())**2).sum()` tính gì?", ["$R^2$", "RSE", "RSS", "TSS"], "Tử là tổng bình phương sai số, mẫu là tổng biến thiên. Lấy 1 trừ tỉ số."],
    ]
  },
  {
    week: 14, topic: 3, title: "Sai số chuẩn phần dư",
    source: "Điều chỉnh dữ kiện từ PS14 · Bài 5 + 7", lessonWeek: "14", section: 2,
    formula: "RSE=\\sqrt{RSS/(n-2)}",
    legend: "n − 2 là bậc tự do của hồi quy đơn có hệ số chặn. RSE cùng đơn vị với y.",
    items: [
      ["Hai hồi quy đơn có chặn dự đoán kg. A có n = 32, RSS = 120. B có n = 12, RSS = 90. RSE của A bằng mấy kg?", 2.0, "Lấy 120/30 = 4 rồi khai căn."],
      ["Hai hồi quy đơn có chặn dự đoán kg. A có n = 32, RSS = 120. B có n = 12, RSS = 90. RSE của B bằng mấy kg?", 3.0, "Lấy 90/10 = 9 rồi khai căn."],
      ["Hai hồi quy đơn có chặn dự đoán kg. A có n = 32, RSS = 120. B có n = 12, RSS = 90. RSE của B lớn hơn A bao nhiêu kg?", 1.0, "Hai căn lần lượt là 2 và 3 kg.", "Hiệu 3 − 2 = 1 kg."],
      ["Hai hồi quy đơn có chặn dự đoán kg. A có n = 32, RSS = 120. B có n = 12, RSS = 90. Vì sao B có RSS nhỏ hơn nhưng RSE lớn hơn?", ["B có ít bậc tự do hơn", "B luôn dự đoán tốt hơn", "RSS có đơn vị kg", "Hai mẫu cùng cỡ"], "Chia 90 cho 10 được 9, lớn hơn 120 chia 30 bằng 4."],
      ["Hồi quy đơn có hệ số chặn. n và rss là mảng NumPy. Lệnh nào tính RSE?", ["np.sqrt(rss/(n-2))", "np.sqrt(rss/n)", "rss/(n-2)", "np.sqrt(rss*n)"], "Chia RSS cho số bậc tự do rồi lấy căn."],
    ]
  },
  {
    week: 15, topic: 1, title: "Quá khớp",
    source: "Dựa trên PS15 · Bài 1", lessonWeek: "15", section: 1,
    formula: "RMSE=\\sqrt{RSS/n}",
    legend: "RMSE là căn trung bình bình phương sai số trên tập đang xét.",
    items: [
      ["Bậc 2, 4, 8 có RMSE huấn luyện 0,41, 0,22, 0,09 và kiểm tra 0,47, 0,25, 1,90. Bậc nào có RMSE kiểm tra nhỏ nhất?", 4.0, "Mức 0,25 thấp nhất, ứng với bậc 4."],
      ["Bậc 2, 4, 8 có RMSE huấn luyện 0,41, 0,22, 0,09 và kiểm tra 0,47, 0,25, 1,90. Bậc 8 có RMSE kiểm tra trừ huấn luyện bằng mấy?", 1.81, "Lấy 1,90 − 0,09 = 1,81."],
      ["Bậc 2, 4, 8 có RMSE huấn luyện 0,41, 0,22, 0,09 và kiểm tra 0,47, 0,25, 1,90. Tập kiểm tra có 100 điểm. RSS kiểm tra của bậc 4?", 6.25, "Đảo công thức, RSS = n × RMSE².", "Nhân 100 với 0,25² được 6,25."],
      ["Bậc 2, 4, 8 có RMSE huấn luyện 0,41, 0,22, 0,09 và kiểm tra 0,47, 0,25, 1,90. Bước nào cho thấy quá khớp?", ["Từ bậc 4 lên 8", "Từ bậc 2 lên 4", "Cả hai bước", "Không bước nào"], "Huấn luyện giảm từ 0,22 xuống 0,09 nhưng kiểm tra tăng từ 0,25 lên 1,90."],
      ["b = np.array([2,4,8]). b[np.argmin([.47,.25,1.9])] trả gì?", ["4", "1", "0,25", "8"], "argmin trả chỉ số 1 tính từ 0. Phần tử b[1] là 4."],
    ]
  },
  {
    week: 15, topic: 2, title: "Hồi quy logistic",
    source: "Dựa trên PS15 · Bài 5", lessonWeek: "15", section: 2,
    formula: "p=\\frac1{1+e^{-\\eta}},\\quad \\mathrm{odds}=e^\\eta",
    legend: "η là log-odds, p là xác suất dự đoán.",
    items: [
      ["Log-odds η = −4 + 0,08x. Tại x = 50, xác suất dự đoán?", 0.5, "η = −4 + 4 = 0.", "Thay exp(0) = 1 được 1/2."],
      ["Log-odds η = −4 + 0,08x. Tăng x thêm 10, odds nhân mấy lần? Cho exp(0,8) ≈ 2,23.", 2.23, "Log-odds tăng 0,8. Tỉ số odds là exp(0,8)."],
      ["Log-odds η = −4 + 0,08x. Cho ln(3) ≈ 1,10. x nguyên nhỏ nhất để xác suất đạt ít nhất 0,75?", 64.0, "Odds phải đạt 3, nên −4 + 0,08x ≥ ln(3).", "Ngưỡng x xấp xỉ 63,75. Làm tròn lên 64."],
      ["Log-odds η = −4 + 0,08x. Hệ số 0,08 cho biết gì khi x tăng 1?", ["Log-odds tăng 0,08", "Xác suất tăng 8 điểm phần trăm", "Odds cộng 0,08", "Xác suất luôn gấp đôi"], "Mô hình tuyến tính theo log-odds. Xác suất thay đổi tùy điểm đầu."],
      ["Trong Python, eta là log-odds. Công thức nào cho xác suất?", ["1/(1+np.exp(-eta))", "np.exp(eta)", "1/(1+np.exp(eta))", "np.log(eta)"], "Hàm logistic dùng dấu âm trong số mũ. exp(eta) chỉ cho odds."],
    ]
  },
  {
    week: 15, topic: 3, title: "Ngưỡng phân loại",
    source: "Điều chỉnh dữ kiện từ PS15 · Bài 7 + 10 + 12", lessonWeek: "15", section: 3,
    formula: "\\mathrm{Error}=\\frac{FP+FN}n,\\quad \\mathrm{Recall}=\\frac{TP}{TP+FN}",
    legend: "FP là dương tính giả, FN là âm tính giả, TP là dương tính thật.",
    items: [
      ["Xác suất 0,20, 0,35, 0,55, 0,80 ứng với nhãn thật 0, 1, 0, 1. Gán 1 khi đạt ngưỡng. Ở ngưỡng 0,5, dãy nhãn dự đoán là gì?", ["0 0 1 1", "0 1 1 1", "0 1 0 1", "1 1 0 0"], "Chỉ hai xác suất cuối đạt 0,5."],
      ["Xác suất 0,20, 0,35, 0,55, 0,80 ứng với nhãn thật 0, 1, 0, 1. Gán 1 khi đạt ngưỡng. Tỉ lệ sai ở ngưỡng 0,5?", 0.5, "Sai ở vị trí 2 và 3. Chia 2 cho 4 được 0,5."],
      ["Xác suất 0,20, 0,35, 0,55, 0,80 ứng với nhãn thật 0, 1, 0, 1. Gán 1 khi đạt ngưỡng. Ngưỡng 0,3, mỗi dương giả tốn 2, âm giả tốn 10, đúng không tốn phí. Tổng phí?", 2.0, "Dự đoán 0, 1, 1, 1 nên có một dương giả và không có âm giả.", "Tổng phí bằng 1 × 2 + 0 × 10 = 2."],
      ["Xác suất 0,20; 0,35; 0,55; 0,80 ứng với nhãn thật 0, 1, 0, 1. Dự đoán 1 nếu xác suất đạt ngưỡng. Hạ ngưỡng từ 0,5 xuống 0,3 làm thay đổi gì?", ["Bớt một âm tính giả", "Thêm một dương tính giả", "Mất một dương tính thật", "Không đổi nhãn"], "Chỉ 0,35 vượt ngưỡng mới mà chưa đạt ngưỡng cũ. Nhãn thật là 1."],
      ["p là mảng xác suất, y là nhãn thật. Ngưỡng là 0,3. ((p>=.3) & (y==0)).sum() đếm gì?", ["Dương tính giả", "Âm tính giả", "Dương tính thật", "Âm tính thật"], "Điều kiện đầu dự đoán 1, điều kiện sau yêu cầu nhãn thật 0. Chỉ vị trí 3 thỏa."],
    ]
  },
];
