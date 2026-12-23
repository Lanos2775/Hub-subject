// Lời giải chi tiết từng bước (hiểu bản chất, không nhảy cóc) cho 235 câu Quiz M.
window.XSTK_EXPLANATIONS = new Map(Object.entries({
  "1.1": {
    "principle": "Trong bảng dữ liệu dạng dài (mỗi lượt đo là một hàng), khóa chính phải xác định duy nhất từng hàng mà không bị trùng lặp. Khi có phép đo lặp trên cùng một đơn vị (pin), mã đơn vị sẽ lặp lại còn số thứ tự lượt đo chỉ duy nhất trong phạm vi từng pin; do đó phải ghép cả hai trường thành khóa tổng hợp (composite key).",
    "steps": [
      "Liệt kê toàn bộ 7 hàng dưới dạng cặp (mã pin, số thứ tự lượt): P1 có (P1, 1), (P1, 2); P2 có (P2, 1), (P2, 2), (P2, 3), (P2, 4); P3 có (P3, 1).",
      "Kiểm tra cặp (Mã pin, Số thứ tự lượt trong pin): tất cả 7 cặp đều đôi một khác nhau, nên ghép hai trường này tạo thành khóa phân biệt duy nhất mọi lượt đo.",
      "Loại phương án sai — 'Mã pin': P1 lặp 2 lần, P2 lặp 4 lần nên không phân biệt được các lượt đo trong cùng một pin.",
      "Loại phương án sai — 'Số thứ tự trong pin': giá trị 1 xuất hiện ở cả P1, P2, P3; giá trị 2 xuất hiện ở cả P1 và P2 nên vẫn bị trùng giữa các pin khác nhau.",
      "Loại phương án sai — 'Nhiệt độ': là giá trị đo được, hoàn toàn có thể trùng nhau (ví dụ P2 đo 4 lần đều ra 20°C) và không mang vai trò định danh."
    ]
  },
  "1.2": {
    "principle": "Khi quy ước mỗi hàng biểu diễn đúng một lượt đo (đơn vị quan sát là 'lượt đo'), tổng số hàng của bảng bằng tổng số lượt đo đóng góp bởi tất cả các pin.",
    "steps": [
      "Đọc số lượt đo của từng pin: P1 có 2 lượt, P2 có 4 lượt, P3 có 1 lượt.",
      [
        "Cộng số lượt đo của cả ba pin để tìm tổng số hàng:",
        "N = 2 + 4 + 1 = 7"
      ],
      "Do đó bảng có đúng 7 hàng (lưu ý: không nhầm với số pin là 3)."
    ]
  },
  "1.3": {
    "principle": "Đề bài yêu cầu cho ba pin trọng số bằng nhau, tức là đơn vị tổng hợp là 'pin' chứ không phải 'lượt đo'. Vì vậy ta phải tính trung bình riêng trong từng pin trước để mỗi pin chỉ đóng góp một giá trị đại diện (trọng số 1/3), tránh để pin đo nhiều lần lấn át pin đo ít lần.",
    "steps": [
      [
        "Tính nhiệt độ trung bình của pin P1 (2 lượt: 10°C và 14°C):",
        "\\bar{T}_{P1} = \\frac{10 + 14}{2} = \\frac{24}{2} = 12\\ ^\\circ\\text{C}"
      ],
      [
        "Tính nhiệt độ trung bình của pin P2 (4 lượt đều 20°C):",
        "\\bar{T}_{P2} = \\frac{20 + 20 + 20 + 20}{4} = \\frac{80}{4} = 20\\ ^\\circ\\text{C}"
      ],
      [
        "Tính nhiệt độ trung bình của pin P3 (1 lượt: 30°C):",
        "\\bar{T}_{P3} = \\frac{30}{1} = 30\\ ^\\circ\\text{C}"
      ],
      [
        "Lấy trung bình cộng với trọng số bằng nhau (1/3 cho mỗi pin):",
        "\\bar{T} = \\frac{12 + 20 + 30}{3} = \\frac{62}{3} \\approx 20{,}6667\\ ^\\circ\\text{C}"
      ],
      "Đối chiếu nhanh với trung bình gộp (sai yêu cầu): (10+14+80+30)/7 = 134/7 ≈ 19,14°C — con số này bị kéo về phía 20°C của P2."
    ]
  },
  "1.4": {
    "principle": "Trung bình gộp (pooled mean) gán trọng số bằng nhau cho mỗi lượt đo, nên một pin có nᵢ lượt sẽ chiếm tỉ trọng nᵢ / N trong kết quả. Ngược lại, trung bình chia đều theo pin gán đúng trọng số 1/k cho mỗi pin (ở đây 1/3). Hai con số khác nhau khi số lượt đo giữa các pin không cân bằng.",
    "steps": [
      [
        "So sánh trọng số của từng pin trong trung bình gộp (tổng N = 2 + 4 + 1 = 7 lượt):",
        "w_{P1} = \\frac{2}{7},\\quad w_{P2} = \\frac{4}{7},\\quad w_{P3} = \\frac{1}{7}"
      ],
      [
        "Trong khi đó, trung bình chia đều theo pin cho mọi pin cùng trọng số:",
        "w'_{P1} = w'_{P2} = w'_{P3} = \\frac{1}{3}"
      ],
      "Chính vì P2 chiếm 4/7 (≈ 57,1%) tổng số lượt đo — cao hơn nhiều so với 1/3 (≈ 33,3%) — nên trung bình gộp kéo giá trị về gần 20°C hơn.",
      "Loại phương án sai — 'Thiếu mã pin': bài toán đã cho đủ mã P1, P2, P3.",
      "Loại phương án sai — 'Nhiệt độ là số': biến dạng số là điều kiện để tính trung bình, không phải nguyên nhân gây lệch trọng số.",
      "Loại phương án sai — 'P3 nóng nhất nên nặng nhất': trọng số phụ thuộc vào số lần đo, không phụ thuộc vào độ lớn giá trị nhiệt độ; thực tế P3 chỉ chiếm 1/7 (thấp nhất)."
    ]
  },
  "1.5": {
    "principle": "Trong thư viện pandas, thuộc tính df.shape trả về một tuple gồm hai số nguyên theo thứ tự (số_hàng, số_cột). Biết rõ đơn vị quan sát giúp xác định số hàng, còn đề bài cho trực tiếp số cột.",
    "steps": [
      [
        "Mỗi lượt đo là một hàng nên số hàng của df là tổng số lượt đo:",
        "\\text{n\\_rows} = 2 + 4 + 1 = 7"
      ],
      "Đề bài nêu bảng df có 3 cột nên n_cols = 3.",
      "Đọc thuộc tính df.shape (không có dấu ngoặc tròn vì là attribute, không phải method): pandas trả về (n_rows, n_cols) = (7, 3).",
      "Loại phương án sai — '(3, 7)': đảo ngược thứ tự (số cột, số hàng).",
      "Loại phương án sai — '(3, 3)': nhầm số hàng là số pin (3) thay vì số lượt đo (7).",
      "Loại phương án sai — '(7, 2)': sai số cột (đề cho 3 cột, không phải 2)."
    ]
  },
  "1.6": {
    "principle": "Phân loại biến thống kê dựa trên ý nghĩa thực tế của giá trị chứ không dựa vào ký tự chữ số dùng để viết. Mã sinh viên chỉ là nhãn để nhận diện và phân biệt các cá nhân; các con số không có thứ tự tự nhiên có nghĩa và hiệu giữa hai mã không đo lường khoảng cách nào.",
    "steps": [
      "Kiểm tra tính chất đại lượng: ta có thể cộng/trừ hay lấy trung bình hai mã sinh viên (ví dụ '22021001 + 22021002') không? Không có ý nghĩa thống kê.",
      "Kiểm tra tính chất thứ bậc: mã nhỏ hơn có nhất thiết biểu thị năng lực hay mức độ gì cao hơn/thấp hơn không? Không.",
      "Vì chỉ dùng để định danh nhóm/cá thể không có thứ tự, mã sinh viên thuộc loại biến phân loại danh nghĩa (nominal).",
      "Loại 'Thứ bậc': không có thang xếp hạng ý nghĩa.",
      "Loại 'Số rời rạc' và 'Số liên tục': dù được lưu bằng chữ số nguyên, mã sinh viên không phải đại lượng đếm hay đo lường định lượng."
    ]
  },
  "1.7": {
    "principle": "Biến thứ bậc (ordinal) là biến phân loại mà các mức có thứ tự tăng/giảm rõ ràng, nhưng không thể khẳng định khoảng cách giữa các cặp mức liền kề là bằng nhau. Thang đo Likert (1 đến 5) là ví dụ điển hình.",
    "steps": [
      "Kiểm tra thứ tự: mức 5 (rất hài lòng) > mức 4 > mức 3 > mức 2 > mức 1 (rất không hài lòng) → có thứ tự rõ ràng.",
      "Kiểm tra khoảng cách: hiệu tâm lý giữa mức 1→2 không nhất thiết bằng mức 4→5, nên không xem đây là thang đo khoảng/tỉ lệ thuần túy.",
      "Kết luận: mức hài lòng 1–5 thuộc loại biến thứ bậc (ordinal).",
      "Loại 'Danh nghĩa': bỏ sót thông tin thứ tự vốn có của thang 1–5.",
      "Loại 'Liên tục': chỉ có 5 mức rời rạc nguyên, không nhận giá trị liên tục như 3,14159.",
      "Loại 'Nhị phân': biến nhị phân chỉ có 2 giá trị (ví dụ 0/1, Có/Không), còn ở đây có 5 mức."
    ]
  },
  "1.8": {
    "principle": "Biến định lượng được chia thành rời rạc (countable — nhận các giá trị đếm cách biệt, thường là số nguyên không âm 0, 1, 2, ...) và liên tục (measurable — có thể nhận mọi giá trị thực trong một khoảng tùy độ chính xác của dụng cụ đo).",
    "steps": [
      "Xét 'Số anh chị em ruột': đây là kết quả của phép đếm người, chỉ nhận 0, 1, 2, 3, ... (không thể có 1,5 người) → biến số rời rạc.",
      "Xét 'Nhiệt độ': đây là đại lượng vật lý đo lường, có thể nhận vô số giá trị trong một khoảng như 20°C, 20,1°C, 20,13°C, ... → biến số liên tục.",
      "Ghép đúng thứ tự 'lần lượt': Rời rạc rồi liên tục.",
      "Loại 'Hai biến liên tục': sai vì số người không thể nhận giá trị lẻ liên tục.",
      "Loại 'Hai biến thứ bậc': cả hai đều là biến định lượng (số đếm hoặc số đo có hiệu mang ý nghĩa thực), không chỉ là nhãn xếp hạng thứ bậc.",
      "Loại 'Liên tục rồi rời rạc': đảo ngược thứ tự hỏi của đề bài."
    ]
  },
  "1.9": {
    "principle": "Trong phân tích dữ liệu, phải phân biệt tuyệt đối giữa một giá trị hợp lệ bằng 0 (quan sát được và biết chắc kết quả là 'không có') với giá trị khuyết/thiếu (missing/NaN — chưa có thông tin). Đánh đồng hai thứ này sẽ làm sai lệch trung bình và kích thước mẫu.",
    "steps": [
      "Ý nghĩa số 0: người trả lời đã cung cấp thông tin và họ thực sự không có anh chị em ruột nào (là một điểm dữ liệu hợp lệ).",
      "Ý nghĩa ô trống (NaN/null): người trả lời bỏ qua câu hỏi hoặc chưa nhập liệu, nên ta chưa biết họ có bao nhiêu anh chị em.",
      "Hệ quả khi tính trung bình: số 0 được đưa vào cả tử số lẫn mẫu số; còn ô trống phải được loại khỏi phép tính (hoặc xử lý riêng bằng kỹ thuật imputation).",
      "Loại 'Cả hai đều bằng 0': tự ý điền 0 cho ô trống sẽ kéo tụt trung bình một cách sai lệch.",
      "Loại 'Cả hai đều thiếu': làm mất các quan sát hợp lệ của con một.",
      "Loại '0 là lỗi nhập': 0 anh chị em là trường hợp hoàn toàn bình thường và hợp lệ."
    ]
  },
  "1.10": {
    "principle": "Trong pandas, thuộc tính df.dtypes chỉ báo cáo kiểu dữ liệu lưu trữ trong bộ nhớ (storage/physical type) của từng cột như int64, float64, object, category... Nó không thể tự suy diễn ý nghĩa thống kê hay ràng buộc khóa nghiệp vụ.",
    "steps": [
      "Khi cột student_id chứa toàn chữ số nguyên, pandas mặc định lưu dưới dạng int64.",
      "df.dtypes trả về 'int64' — tức là chỉ mô tả cách máy tính lưu trữ giá trị trong RAM, chứ không nói cột này là biến định lượng hay danh nghĩa.",
      "Loại 'Tính duy nhất': muốn kiểm tra duy nhất phải dùng df['student_id'].is_unique hoặc nunique() == len(df).",
      "Loại 'Ý nghĩa thống kê': pandas không biết student_id là mã định danh hay số điểm thi; nhà phân tích phải tự xác định.",
      "Loại 'Số mã khác nhau': muốn đếm giá trị khác nhau phải dùng df['student_id'].nunique()."
    ]
  },
  "1.11": {
    "principle": "Tỉ lệ chung (gộp) bằng tổng số trường hợp thỏa mãn (tái phạm) trên tất cả các nhóm chia cho tổng cỡ mẫu. Không được lấy trung bình cộng đơn thuần của hai tỉ lệ vì hai nhóm có cỡ mẫu khác nhau (20 và 30).",
    "steps": [
      [
        "Tính tổng số người tái phạm ở cả hai nhóm:",
        "2 + 9 = 11"
      ],
      [
        "Tính tổng số người quan sát ở cả hai nhóm:",
        "20 + 30 = 50"
      ],
      [
        "Chia tổng số tái phạm cho tổng số người:",
        "p = \\frac{11}{50} = 0{,}22 \\quad (= 22\\%)"
      ],
      "Lưu ý: nếu tính sai bằng trung bình cộng hai tỉ lệ (10% + 30%)/2 = 20%, ta đã vô tình gán trọng số ngang nhau cho nhóm 20 người và nhóm 30 người."
    ]
  },
  "1.12": {
    "principle": "Điểm phần trăm (percentage point) là hiệu số học tuyệt đối giữa hai tỉ lệ phần trăm (p₁ − p₂), khác với phần trăm thay đổi tương đối ((p₁ − p₂)/p₂).",
    "steps": [
      [
        "Tính tỉ lệ tái phạm của nhóm tự nguyện học boot camp:",
        "p_1 = \\frac{2}{20} = 0{,}10 = 10\\%"
      ],
      [
        "Tính tỉ lệ tái phạm của nhóm còn lại:",
        "p_2 = \\frac{9}{30} = 0{,}30 = 30\\%"
      ],
      [
        "Tính chênh lệch theo điểm phần trăm (nhóm học thấp hơn nhóm còn lại):",
        "30\\% - 10\\% = 20\\text{ điểm phần trăm}"
      ],
      "Ghi chú chống nhầm: nếu nói 'giảm bao nhiêu % tương đối' thì mới là (30 − 10)/30 ≈ 66,7%. Đề hỏi 'mấy điểm phần trăm' nên đáp án chính xác là 20."
    ]
  },
  "1.13": {
    "principle": "Trong thống kê, cần phân biệt khẳng định mô tả (chỉ tóm tắt số liệu trong mẫu đã thu thập), dự đoán (ước lượng đầu ra cho một cá thể mới), và nhân quả (khẳng định hành động X gây ra/làm thay đổi kết quả Y). Động từ mạnh như 'làm giảm', 'gây ra', 'dẫn đến' đánh dấu khẳng định nhân quả.",
    "steps": [
      "Đọc kỹ mệnh đề: “Boot camp làm giảm tái phạm”.",
      "Từ khóa “làm giảm” quy trực tiếp sự chênh lệch tỉ lệ tái phạm cho chương trình boot camp — đây là tuyên bố về mối quan hệ nguyên nhân – kết quả (nhân quả).",
      "Loại 'Mô tả mẫu': khẳng định mô tả chỉ dừng ở việc nói “trong mẫu này, tỉ lệ tái phạm ở nhóm học là 10%, thấp hơn mức 30% ở nhóm không học”.",
      "Loại 'Dự đoán cá nhân': dự đoán không nói về cơ chế tác động chung 'làm giảm'.",
      "Loại 'Đếm tần số': chỉ là thống kê số lượng thô (như 2 người, 9 người)."
    ]
  },
  "1.14": {
    "principle": "Đây là nghiên cứu quan sát với nhóm tự chọn (self-selection), không phải thí nghiệm ngẫu nhiên có đối chứng (RCT). Khi cá nhân tự quyết định tham gia, biến gây nhiễu (confounder) như động lực thay đổi có thể vừa thúc đẩy họ đăng ký học vừa tự nó làm giảm nguy cơ tái phạm, khiến tương quan quan sát được không thể suy ra nhân quả.",
    "steps": [
      "Nhận diện yếu tố thiết kế: nhóm học là 'tự nguyện' (self-selected), không được phân bổ ngẫu nhiên.",
      "Chỉ ra biến gây nhiễu (confounding variable): những người có động lực hoàn lương cao vừa dễ tự nguyện tham gia boot camp, vừa vốn đã ít có khả năng tái phạm ngay cả khi không học.",
      "Kết luận: không tách bạch được phần giảm do chương trình hay do sự khác biệt ban đầu giữa hai nhóm.",
      "Loại 'Hai nhóm khác cỡ': khác cỡ mẫu (20 vs 30) làm giảm/thay đổi độ chính xác ước lượng nhưng không phải nguyên nhân cốt lõi ngăn kết luận nhân quả.",
      "Loại 'Tỉ lệ đều dương' và 'Số đếm là số nguyên': đây là tính chất bình thường của dữ liệu tỉ lệ, không liên quan đến sai lệch nhân quả."
    ]
  },
  "1.15": {
    "principle": "Khi một biến chỉ báo nhị phân chỉ nhận hai giá trị 0 (không xảy ra) và 1 (có xảy ra), tổng các giá trị đúng bằng số lần sự kiện xảy ra, nên trung bình cộng của biến đó chính là tỉ lệ phần trăm (tần suất tương đối) sự kiện xảy ra trong nhóm.",
    "steps": [
      [
        "Chứng minh bằng công thức với biến chỉ báo xᵢ ∈ {0, 1}:",
        "\\bar{x} = \\frac{\\sum_{i=1}^n x_i}{n} = \\frac{\\text{số hàng có } x_i = 1}{n} = \\text{tỉ lệ tái phạm}"
      ],
      "df.groupby('hoc') chia bảng dữ liệu thành các nhóm theo giá trị cột 'hoc' (nhóm có học và nhóm không học).",
      ".tai_pham chọn cột tai_pham (chứa 0 hoặc 1), rồi .mean() tính trung bình của cột này riêng trong từng nhóm → trả về 2/20 = 0,10 cho nhóm học và 9/30 = 0,30 cho nhóm không học.",
      "Loại 'Tổng số tái phạm': phải dùng .sum() thay vì .mean().",
      "Loại 'Tác động nhân quả': phép groupby().mean() chỉ mô tả số liệu quan sát theo nhóm, không loại bỏ biến gây nhiễu.",
      "Loại 'Tỉ lệ tham gia': đó là df.hoc.mean() (nếu hoc là 0/1), không phải trung bình tai_pham."
    ]
  },
  "2.1": {
    "principle": "Xác suất/tỉ lệ có điều kiện P(A | B) chỉ xét trong phạm vi những quan sát thỏa mãn điều kiện B. Cụm từ 'trong hồ sơ chung' xác định mẫu số là số hồ sơ chung (1.495), còn tử số là phần giao 'vừa chung vừa thuê nhà' (362).",
    "steps": [
      "Xác định tử số: số hồ sơ thỏa cả hai điều kiện (chung và thuê nhà) = 362.",
      "Xác định mẫu số: số hồ sơ chung (nhóm làm điều kiện nền) = 1.495.",
      [
        "Thực hiện phép chia:",
        "P(\\text{thuê nhà} \\mid \\text{chung}) = \\frac{362}{1495} \\approx 0{,}24214 \\quad (\\approx 24{,}21\\%)"
      ],
      "Lưu ý tránh sai: không chia cho 10.000 (sẽ ra tỉ lệ giao toàn bảng) và không chia cho 3.858 (đó là điều kiện ngược lại)."
    ]
  },
  "2.2": {
    "principle": "Khi đảo điều kiện thành 'trong nhóm thuê nhà', không gian mẫu bị thu hẹp về tập những người thuê nhà (3.858 hồ sơ). Tử số vẫn là phần giao (362), nhưng mẫu số đổi sang 3.858.",
    "steps": [
      "Xác định tử số: số hồ sơ thuộc cả hai nhóm (chung và thuê nhà) = 362.",
      "Xác định mẫu số: tổng số hồ sơ thuê nhà = 3.858.",
      [
        "Thực hiện phép chia:",
        "P(\\text{chung} \\mid \\text{thuê nhà}) = \\frac{362}{3858} \\approx 0{,}09383 \\quad (\\approx 9{,}38\\%)"
      ],
      "So sánh với câu 2.1: dù cùng tử số 362, nhưng do mẫu số 3.858 lớn hơn 1.495 nên tỉ lệ nhỏ hơn hẳn."
    ]
  },
  "2.3": {
    "principle": "Tập 'hồ sơ chung' được tách thành hai phần rời nhau: 'chung và thuê nhà' (phần giao) và 'chung nhưng không thuê nhà' (phần còn lại). Do đó chỉ cần lấy tổng số hồ sơ chung trừ đi phần giao.",
    "steps": [
      "Tổng số hồ sơ chung: |Joint| = 1.495.",
      "Số hồ sơ vừa chung vừa thuê nhà: |Joint ∩ Rent| = 362.",
      [
        "Lấy hiệu để tìm số hồ sơ chung không thuê nhà:",
        "|\\text{Joint} \\setminus \\text{Rent}| = 1495 - 362 = 1133"
      ]
    ]
  },
  "2.4": {
    "principle": "Theo công thức xác suất có điều kiện P(A | B) = P(A ∩ B) / P(B) và P(B | A) = P(A ∩ B) / P(A), tử số phần giao hoàn toàn đối xứng (giống nhau). Hai tỉ lệ chỉ khác nhau vì mẫu số (nhóm điều kiện nền) thay đổi.",
    "steps": [
      [
        "Viết hai tỉ lệ cạnh nhau để so sánh:",
        "P(\\text{thuê nhà} \\mid \\text{chung}) = \\frac{362}{1495} \\neq \\frac{362}{3858} = P(\\text{chung} \\mid \\text{thuê nhà})"
      ],
      "Nhận xét: tử số đều giữ nguyên là 362, tổng hồ sơ toàn bảng vẫn là 10.000, chỉ có mẫu số đổi từ 1.495 sang 3.858.",
      "Loại 'Tử số đổi': phần giao A ∩ B bằng phần giao B ∩ A (= 362).",
      "Loại 'Tổng hồ sơ đổi': vẫn giữ nguyên tập 10.000 hồ sơ.",
      "Loại 'Hai nhóm rời nhau': sai vì có tới 362 hồ sơ thuộc cả hai nhóm."
    ]
  },
  "2.5": {
    "principle": "Trong pandas, t.loc['Joint'] chọn toàn bộ hàng có nhãn chỉ số 'Joint' (tương ứng các cột loại nhà khác nhau của hồ sơ chung). Khi bảng chưa có cột tổng, phương thức .sum() cộng tất cả các giá trị trong hàng đó lại.",
    "steps": [
      "t là bảng chéo (crosstab/contingency table) có hàng là loại hồ sơ, cột là loại nhà (không có cột tổng biên).",
      "t.loc['Joint'] trích xuất một Series chứa số đếm từng loại nhà thuộc riêng loại hồ sơ 'Joint' (hồ sơ chung).",
      "Gọi .sum() trên Series này sẽ cộng dồn mọi loại nhà của hồ sơ chung → thu được tổng số hồ sơ chung (1.495).",
      "Loại 'Hồ sơ thuê nhà': đó là tổng theo cột Rent, tức t['Rent'].sum().",
      "Loại 'Toàn bộ hồ sơ': phải cộng toàn bảng t.values.sum() hoặc t.sum().sum().",
      "Loại 'Hồ sơ chung thuê nhà': chỉ cần truy xuất một ô t.loc['Joint', 'Rent'] (= 362), không dùng .sum()."
    ]
  },
  "2.6": {
    "principle": "Trung bình chung của tất cả các quan sát bằng tổng tất cả giá trị chia cho tổng số quan sát. Khi hai nhóm có cùng số phần tử, trung bình chung cũng bằng trung bình cộng hai trung bình nhóm.",
    "steps": [
      [
        "Tính tổng khối lượng nhóm A (3, 4, 5):",
        "3 + 4 + 5 = 12\\text{ kg}"
      ],
      [
        "Tính tổng khối lượng nhóm B (2, 4, 6):",
        "2 + 4 + 6 = 12\\text{ kg}"
      ],
      [
        "Cộng tổng và chia cho 6 số đo:",
        "\\bar{x} = \\frac{12 + 12}{6} = \\frac{24}{6} = 4\\text{ kg}"
      ]
    ]
  },
  "2.7": {
    "principle": "Phương sai mẫu (sample variance, s²) đo độ phân tán trung bình quanh trung bình mẫu và chia cho bậc tự do (n − 1) để ước lượng không chệch phương sai tổng thể (hiệu chỉnh Bessel).",
    "steps": [
      [
        "Tính trung bình mẫu của nhóm A (3, 4, 5):",
        "\\bar{x}_A = \\frac{3 + 4 + 5}{3} = 4"
      ],
      [
        "Tính từng bình phương độ lệch so với 4:",
        "(3 - 4)^2 = (-1)^2 = 1,\\quad (4 - 4)^2 = 0,\\quad (5 - 4)^2 = 1^2 = 1"
      ],
      [
        "Cộng tổng bình phương độ lệch:",
        "SS_A = 1 + 0 + 1 = 2"
      ],
      [
        "Chia cho n − 1 = 3 − 1 = 2 để được phương sai mẫu:",
        "s_A^2 = \\frac{2}{3 - 1} = \\frac{2}{2} = 1\\text{ kg}^2"
      ]
    ]
  },
  "2.8": {
    "principle": "Áp dụng công thức phương sai mẫu $s^2 = \\dfrac{\\sum (x_i - \\bar{x})^2}{n - 1}$. Nhóm B trải rộng gấp đôi nhóm A (độ lệch $\\pm 2$ thay vì $\\pm 1$) nên phương sai lớn gấp $2^2 = 4$ lần.",
    "steps": [
      [
        "Tính trung bình mẫu của nhóm B (2, 4, 6):",
        "\\bar{x}_B = \\frac{2 + 4 + 6}{3} = 4"
      ],
      [
        "Tính từng bình phương độ lệch so với 4:",
        "(2 - 4)^2 = (-2)^2 = 4,\\quad (4 - 4)^2 = 0,\\quad (6 - 4)^2 = 2^2 = 4"
      ],
      [
        "Cộng tổng bình phương độ lệch:",
        "SS_B = 4 + 0 + 4 = 8"
      ],
      [
        "Chia cho n − 1 = 3 − 1 = 2:",
        "s_B^2 = \\frac{8}{3 - 1} = \\frac{8}{2} = 4\\text{ kg}^2"
      ]
    ]
  },
  "2.9": {
    "principle": "Phương sai (hay độ lệch chuẩn) càng nhỏ thì các giá trị càng tụ gần quanh trung bình, nghĩa là độ biến động (phân tán) càng ít. So sánh trực tiếp hai nhóm có cùng đơn vị và cùng trung bình 4 kg.",
    "steps": [
      "Nhóm A có phương sai $s_A^2 = 1\\text{ kg}^2$ (độ lệch chuẩn $s_A = 1\\text{ kg}$), trải từ 3 đến 5 kg.",
      "Nhóm B có phương sai $s_B^2 = 4\\text{ kg}^2$ (độ lệch chuẩn $s_B = 2\\text{ kg}$), trải từ 2 đến 6 kg.",
      "Vì 1 < 4 (và 1 kg < 2 kg), nhóm A ít biến động hơn nhóm B.",
      "Loại 'B': B phân tán rộng hơn gấp đôi về độ lệch chuẩn.",
      "Loại 'Bằng nhau': chỉ có trung bình bằng nhau (cùng là 4 kg), còn độ phân tán khác nhau.",
      "Loại 'Không đủ dữ liệu': đã có đầy đủ số liệu để tính chính xác phương sai cả hai nhóm."
    ]
  },
  "2.10": {
    "principle": "Trong pandas, hàm .var(ddof=1) tính phương sai với mẫu số (n − ddof) = (n − 1), chính là phương sai mẫu (sample variance). Kết hợp với groupby('nhom'), phép tính được thực hiện độc lập trong từng nhóm.",
    "steps": [
      "df.groupby('nhom') tách bảng theo giá trị cột 'nhom' (thành hai nhóm A và B).",
      ".kg chọn cột khối lượng 'kg' trong mỗi nhóm.",
      "`.var(ddof=1)` tính tổng bình phương độ lệch quanh trung bình nhóm rồi chia cho $n - 1$ (`ddof` viết tắt của Delta Degrees of Freedom, ở pandas mặc định `ddof=1`) → trả về $s_A^2 = 1$ và $s_B^2 = 4$.",
      "Loại 'Độ lệch chuẩn từng nhóm': phải dùng .std(ddof=1) thay vì .var(ddof=1).",
      "Loại 'Phương sai gộp': nếu gộp chung không có groupby thì chỉ dùng df.kg.var(ddof=1).",
      "Loại 'Trung vị': phải dùng .median()."
    ]
  },
  "2.11": {
    "principle": "Trung bình mẫu bằng tổng chia cho cỡ mẫu n. Khi chỉ có một giá trị thay đổi một lượng Δ, tổng thay đổi đúng bằng Δ nên trung bình thay đổi đúng bằng Δ / n.",
    "steps": [
      [
        "Tính mức tăng của tổng điểm khi thay 83 bằng 100:",
        "\\Delta S = 100 - 83 = 17"
      ],
      "Đếm số phần tử trong mẫu: n = 6.",
      [
        "Chia mức tăng của tổng cho n = 6:",
        "\\Delta \\bar{x} = \\frac{17}{6} \\approx 2{,}8333\\text{ điểm}"
      ],
      "Kiểm tra chéo: tổng cũ = 72+73+78+79+82+83 = 467 (TB = 77,8333); tổng mới = 484 (TB = 80,6667); hiệu = 80,6667 − 77,8333 = 2,8333."
    ]
  },
  "2.12": {
    "principle": "Trung vị là giá trị đứng chính giữa khi dữ liệu đã sắp xếp tăng dần; với cỡ mẫu chẵn n = 6, trung vị bằng trung bình cộng của hai giá trị thứ 3 và thứ 4. Vì chỉ phụ thuộc vào thứ tự mà không phụ thuộc độ lớn hai đầu, trung vị bền vững (robust) trước ngoại lai.",
    "steps": [
      "Sắp xếp mẫu mới tăng dần: 72, 73, 78, 79, 82, 100.",
      "Xác định hai phần tử chính giữa (vị trí thứ 3 và thứ 4): là 78 và 79.",
      [
        "Lấy trung bình cộng của hai số giữa:",
        "\\text{Median} = \\frac{78 + 79}{2} = \\frac{157}{2} = 78{,}5"
      ],
      "Nhận xét: giống hệt trung vị cũ vì việc kéo 83 lên 100 không làm xê dịch hai vị trí ở giữa."
    ]
  },
  "2.13": {
    "principle": "Quy tắc rào Tukey (IQR rule) xác định ngưỡng phát hiện ngoại lai trên là Q₃ + 1,5 × IQR, trong đó IQR = Q₃ − Q₁ là khoảng tứ phân vị. Theo phương pháp trung vị hai nửa (Tukey's hinges), với n = 6 ta chia mẫu thành 3 số đầu và 3 số cuối.",
    "steps": [
      "Sắp xếp mẫu mới: [72, 73, 78] và [79, 82, 100].",
      [
        "Tính tứ phân vị thứ nhất Q₁ (trung vị nửa dưới):",
        "Q_1 = \\text{median}(72, 73, 78) = 73"
      ],
      [
        "Tính tứ phân vị thứ ba Q₃ (trung vị nửa trên):",
        "Q_3 = \\text{median}(79, 82, 100) = 82"
      ],
      [
        "Tính khoảng tứ phân vị IQR:",
        "\\text{IQR} = Q_3 - Q_1 = 82 - 73 = 9"
      ],
      [
        "Tính rào trên (upper fence):",
        "\\text{Upper fence} = Q_3 + 1{,}5 \\times \\text{IQR} = 82 + 1{,}5 \\times 9 = 82 + 13{,}5 = 95{,}5"
      ]
    ]
  },
  "2.14": {
    "principle": "So sánh điểm 100 với rào trên 95,5 để kết luận có phải ngoại lai hay không, đồng thời so sánh IQR trước và sau khi sửa điểm lớn nhất để thấy tính bền vững của các đại lượng dựa trên phân vị.",
    "steps": [
      "Kiểm tra ngoại lai: 100 > 95,5 nên 100 vượt rào trên (là giá trị ngoại lai tiềm năng).",
      "Kiểm tra IQR trước khi sửa: nửa dưới [72, 73, 78] có Q₁ = 73; nửa trên [79, 82, 83] có Q₃ = 82 → IQR cũ = 82 − 73 = 9.",
      "Kiểm tra IQR sau khi sửa: Q₁ = 73, Q₃ = 82 → IQR mới = 82 − 73 = 9 (không đổi!).",
      "Kết luận: '100 vượt rào, IQR không đổi'.",
      "Loại 'Trung vị tăng 17': trung vị không đổi (78,5).",
      "Loại '100 nằm trong rào': sai vì 100 > 95,5.",
      "Loại 'IQR tăng 17': 17 là mức tăng của tổng và biên độ (range), không phải IQR."
    ]
  },
  "2.15": {
    "principle": "Trong NumPy, np.median(arr) tính trung vị của mảng số. Vì cả hai mẫu trước và sau khi đổi 83 thành 100 đều giữ nguyên hai phần tử giữa là 78 và 79, hiệu hai trung vị đúng bằng 0.",
    "steps": [
      "np.median(x) = (78 + 79) / 2 = 78,5.",
      "np.median(y) = (78 + 79) / 2 = 78,5.",
      [
        "Tính hiệu giữa hai trung vị:",
        "\\text{np.median}(y) - \\text{np.median}(x) = 78{,}5 - 78{,}5 = 0"
      ],
      "Loại '17': đó là hiệu của tổng (np.sum(y) - np.sum(x)) hoặc giá trị lớn nhất (np.max(y) - np.max(x)).",
      "Loại '2,83': đó là hiệu của trung bình (np.mean(y) - np.mean(x) = 17/6).",
      "Loại '78,5': đó là bản thân giá trị trung vị, không phải hiệu."
    ]
  },
  "3.1": {
    "principle": "Tỉ số thực giữa hai nhóm luôn phải tính từ số đếm gốc bắt đầu từ 0, bất kể biểu đồ có bị cắt trục tung hay không.",
    "steps": [
      "Lấy số đếm gốc: Adelie = 35 con, Chinstrap = 15 con.",
      [
        "Chia số chim Adelie cho Chinstrap và rút gọn:",
        "\\frac{35}{15} = \\frac{7}{3} \\approx 2{,}3333"
      ],
      "Ý nghĩa: thực tế số chim Adelie trên 4000 g chỉ gấp 7/3 ≈ 2,33 lần Chinstrap."
    ]
  },
  "3.2": {
    "principle": "Khi biểu đồ cột cắt đáy ở mốc b = 10 thay vì 0, chiều cao nhìn thấy của một cột có giá trị v chỉ còn là (v − b). Tỉ số thị giác bị bóp méo theo (v₁ − b) / (v₂ − b).",
    "steps": [
      [
        "Chiều cao nhìn thấy của cột Adelie (35) khi đáy ở 10:",
        "h_1 = 35 - 10 = 25"
      ],
      [
        "Chiều cao nhìn thấy của cột Chinstrap (15) khi đáy ở 10:",
        "h_2 = 15 - 10 = 5"
      ],
      [
        "Tính tỉ số chiều cao nhìn thấy trên hình:",
        "\\frac{h_1}{h_2} = \\frac{25}{5} = 5"
      ],
      "Nhận xét: thực tế chỉ gấp 2,33 lần nhưng biểu đồ cắt trục khiến mắt người tưởng cột lớn gấp 5 lần cột nhỏ!"
    ]
  },
  "3.3": {
    "principle": "Gọi b là mốc đáy trục tung bị cắt. Chiều cao nhìn thấy của hai cột lần lượt là (35 − b) và (15 − b). Thiết lập phương trình biểu thị điều kiện 'cột lớn cao gấp 3 cột nhỏ' rồi giải tìm b.",
    "steps": [
      [
        "Lập phương trình theo điều kiện hình vẽ:",
        "35 - b = 3(15 - b)"
      ],
      [
        "Khai triển vế phải:",
        "35 - b = 45 - 3b"
      ],
      [
        "Chuyển vế gom b về một bên, hằng số về bên kia:",
        "3b - b = 45 - 35 \\Rightarrow 2b = 10"
      ],
      [
        "Giải tìm b:",
        "b = \\frac{10}{2} = 5"
      ],
      "Kiểm tra lại: với đáy ở 5, hai cột cao 35 − 5 = 30 và 15 − 5 = 10; rõ ràng 30 / 10 = 3."
    ]
  },
  "3.4": {
    "principle": "Với mọi mốc cắt b > 0, khi trừ cùng một hằng số b khỏi hai số dương v₁ > v₂, phần bị cắt đi chiếm tỉ trọng b/v₂ ở cột nhỏ lớn hơn b/v₁ ở cột lớn. Do đó cột nhỏ bị 'ăn mòn' nhiều hơn về mặt tỉ lệ, làm phóng đại chênh lệch tương đối.",
    "steps": [
      [
        "Tỉ trọng chiều cao bị mất của cột nhỏ (15) khi cắt bỏ 10:",
        "\\frac{10}{15} = \\frac{2}{3} \\approx 66{,}7\\%"
      ],
      [
        "Tỉ trọng chiều cao bị mất của cột lớn (35) khi cắt bỏ 10:",
        "\\frac{10}{35} = \\frac{2}{7} \\approx 28{,}6\\%"
      ],
      "Vì cột nhỏ mất tới 66,7% chiều cao còn cột lớn chỉ mất 28,6%, tỉ số hiển thị nhảy từ 2,33 lên 5.",
      "Loại 'Số chim tăng', 'Đổi loài', 'Đổi đơn vị đo': dữ liệu gốc hoàn toàn không đổi, chỉ cách vẽ trục tung gây méo nhận thức."
    ]
  },
  "3.5": {
    "principle": "Trong matplotlib, lệnh plt.ylim(ymin, ymax) đặt giới hạn dưới và trên của trục tung. Đặt ymin = 0 khôi phục gốc tọa độ chuẩn cho biểu đồ cột, giúp chiều cao hiển thị đúng tỉ lệ với giá trị thực.",
    "steps": [
      "plt.ylim(0, 40) đặt đáy trục y về 0 và đỉnh trục y lên 40 (đủ lớn để chứa cả cột 35).",
      "Chiều cao cột đầu (giá trị 35): 35 − 0 = 35.",
      "Chiều cao cột sau (giá trị 15): 15 − 0 = 15.",
      "Kết quả: hai cột hiện đúng 35 và 15.",
      "Loại '25 và 5': đó là khi đáy bị cắt ở 10 (như ở các câu trên).",
      "Loại '40 và 40': 40 chỉ là giới hạn trên khung hình, không phải chiều cao cột.",
      "Loại '35 và 5': chỉ có thể xảy ra nếu hai cột có hai đáy khác nhau (vô lý trên cùng một trục)."
    ]
  },
  "3.6": {
    "principle": "Để hiển thị đồng thời hai biến định lượng (chiều dài mỏ, cân nặng) cùng một biến phân loại (loài), biểu đồ phân tán (scatter plot) gán hai biến số vào trục x, y và mã hóa biến phân loại bằng hình dấu (shape) hoặc màu sắc.",
    "steps": [
      "Xác định số biến và kiểu biến: 2 biến định lượng (chiều dài mỏ, cân nặng) + 1 biến phân loại (loài).",
      "Ánh xạ trực quan hiệu quả nhất: trục x = chiều dài mỏ, trục y = cân nặng, hình dấu (marker/shape) = loài.",
      "Loại 'Tròn theo loài': chỉ hiển thị tỉ lệ số lượng từng loài, mất cả hai số đo mỏ và cân nặng.",
      "Loại 'Cột số chim': chỉ đếm tần số loài, không thấy mỏ hay cân nặng.",
      "Loại 'Hộp cân nặng chung': mất thông tin chiều dài mỏ và không tách riêng theo loài."
    ]
  },
  "3.7": {
    "principle": "Trung bình cộng của nhóm chỉ lấy các giá trị thuộc đúng nhóm và đúng biến được hỏi (ở đây là chiều dài mỏ của riêng loài Adelie).",
    "steps": [
      "Lọc hai số đo chiều dài mỏ (mm) của Adelie: 39,1 và 39,5.",
      [
        "Tính trung bình cộng:",
        "\\bar{x}_{\\text{Adelie}} = \\frac{39{,}1 + 39{,}5}{2} = \\frac{78{,}6}{2} = 39{,}3\\text{ mm}"
      ]
    ]
  },
  "3.8": {
    "principle": "Tách đúng biến cân nặng (g) của riêng loài Gentoo rồi tính trung bình cộng hai giá trị.",
    "steps": [
      "Lọc hai số đo cân nặng (g) của Gentoo: 4500 và 5700.",
      [
        "Tính trung bình cộng:",
        "\\bar{y}_{\\text{Gentoo}} = \\frac{4500 + 5700}{2} = \\frac{10200}{2} = 5100\\text{ g}"
      ]
    ]
  },
  "3.9": {
    "principle": "Xu hướng giữa các nhóm (between-group) có thể hoàn toàn khác với xu hướng bên trong từng nhóm (within-group) — đây là bài học gắn với nghịch lý Simpson. Chỉ với 2 điểm mỗi loài, ta không thể kết luận chắc chắn xu hướng bên trong quần thể.",
    "steps": [
      "Mỗi loài chỉ có 2 quan sát; mọi hai điểm phân biệt đều luôn vẽ được một đường thẳng đi qua, không mang bằng chứng thống kê về độ tin cậy hay dạng xu hướng.",
      "Hai cụm tách biệt (Adelie nhỏ hơn, Gentoo lớn hơn) chỉ chứng minh sự khác biệt giữa hai loài, không suy ra được quy luật trong từng loài.",
      "Loại 'Có, vì tổng có bốn điểm': 4 điểm gồm 2 loài khác nhau, không thể gộp để kết luận xu hướng trong từng loài.",
      "Loại 'Có, vì hai trục là số' và 'Có, vì cùng đơn vị cân': điều kiện về kiểu dữ liệu không thay thế được cỡ mẫu và thiết kế phân tích theo nhóm."
    ]
  },
  "3.10": {
    "principle": "Trong ngữ pháp đồ họa (grammar of graphics, như plotnine/ggplot2), hàm aes() ánh xạ các cột dữ liệu sang thuộc tính thẩm mỹ (aesthetic). Tham số shape điều khiển hình dạng điểm dấu (ví dụ: hình tròn, tam giác, ô vuông).",
    "steps": [
      "x='bill': ánh xạ cột bill sang trục hoành.",
      "y='mass': ánh xạ cột mass sang trục tung.",
      "shape='species': ánh xạ cột species sang hình dấu (marker shape) của từng điểm dữ liệu.",
      "Loại 'Màu nền': đó là thuộc tính fill hoặc color.",
      "Loại 'Chiều cao cột': dành cho geom_col/geom_bar với aesthetic y.",
      "Loại 'Độ dày trục': không liên quan đến tham số shape."
    ]
  },
  "3.11": {
    "principle": "Tỉ lệ vượt ngưỡng của toàn bộ mẫu bằng tổng số chim vượt ngưỡng của cả 3 loài chia cho tổng số chim của cả 3 loài.",
    "steps": [
      [
        "Tính tổng số chim nặng trên 4000 g:",
        "35 + 15 + 122 = 172"
      ],
      [
        "Tính tổng số chim trong cả mẫu:",
        "151 + 68 + 123 = 342"
      ],
      [
        "Chia để tìm tỉ lệ gộp:",
        "p = \\frac{172}{342} = \\frac{86}{171} \\approx 0{,}50292 \\quad (\\approx 50{,}29\\%)"
      ]
    ]
  },
  "3.12": {
    "principle": "Khi loại bỏ hẳn một nhóm (Gentoo) khỏi dữ liệu, ta phải trừ cả tử số lẫn mẫu số tương ứng với nhóm đó rồi tính lại tỉ lệ trên hai loài còn lại.",
    "steps": [
      [
        "Tổng số chim vượt 4000 g khi bỏ Gentoo (chỉ còn Adelie và Chinstrap):",
        "35 + 15 = 50"
      ],
      [
        "Tổng số chim khi bỏ Gentoo:",
        "151 + 68 = 219"
      ],
      [
        "Tính tỉ lệ mới:",
        "p_{\\text{no Gentoo}} = \\frac{50}{219} \\approx 0{,}22831 \\quad (\\approx 22{,}83\\%)"
      ],
      "Nhận xét: bỏ Gentoo làm tỉ lệ trên 4000 g tụt mạnh từ 50,29% xuống còn 22,83%."
    ]
  },
  "3.13": {
    "principle": "Đây là tỉ lệ có điều kiện P(Gentoo | > 4000 g): mẫu số thu hẹp về riêng nhóm chim vượt ngưỡng 4000 g (172 con), tử số là số chim Gentoo trong nhóm đó (122 con).",
    "steps": [
      "Tổng số chim vượt ngưỡng 4000 g: 35 + 15 + 122 = 172.",
      "Số chim Gentoo trong nhóm vượt ngưỡng: 122.",
      [
        "Tính tỉ lệ Gentoo trong số chim vượt ngưỡng:",
        "P(\\text{Gentoo} \\mid >4000\\text{ g}) = \\frac{122}{172} = \\frac{61}{86} \\approx 0{,}70930 \\quad (\\approx 70{,}93\\%)"
      ]
    ]
  },
  "3.14": {
    "principle": "Trung bình cộng đơn giản của ba tỉ lệ (p₁ + p₂ + p₃)/3 ngầm giả định ba loài có cỡ mẫu bằng nhau (trọng số 1/3). Ngược lại, tỉ lệ gộp là trung bình có trọng số theo cỡ mẫu nᵢ / N. Vì n₁, n₂, n₃ khác nhau nên hai kết quả khác nhau.",
    "steps": [
      [
        "Tính ba tỉ lệ theo loài:",
        "p_A = \\frac{35}{151} \\approx 0{,}2318,\\quad p_C = \\frac{15}{68} \\approx 0{,}2206,\\quad p_G = \\frac{122}{123} \\approx 0{,}9919"
      ],
      [
        "Trung bình đơn (mỗi loài trọng số 1/3):",
        "\\frac{0{,}2318 + 0{,}2206 + 0{,}9919}{3} \\approx 0{,}4814"
      ],
      [
        "Tỉ lệ gộp (trọng số theo cỡ mẫu 151/342, 68/342, 123/342):",
        "\\frac{172}{342} \\approx 0{,}5029 \\neq 0{,}4814"
      ],
      "Chính vì cỡ nhóm khác nhau (151, 68, 123) mà hai con số lệch nhau (chú ý Gentoo có 123 con với tỉ lệ ~99% được gán trọng số 123/342 ≈ 36% > 33,3% khi gộp).",
      "Loại 'Có ba loài', 'Dùng gam', 'Ngưỡng tròn': nếu cả 3 loài cùng cỡ mẫu (ví dụ cùng 100 con), hai kết quả sẽ bằng nhau tuyệt đối."
    ]
  },
  "3.15": {
    "principle": "Biến chỉ báo H nhận giá trị 1 nếu chim vượt 4000 g và 0 nếu ngược lại. Tính trung bình của H bên trong từng nhóm species trả về tỉ lệ chim vượt ngưỡng của riêng từng loài.",
    "steps": [
      "df.groupby('species') tách dữ liệu thành 3 nhóm: Adelie, Chinstrap, Gentoo.",
      ".H.mean() tính (số lượng H = 1) / (số chim của loài) cho từng nhóm → lần lượt ra 35/151, 15/68, 122/123.",
      "Loại 'Tổng theo loài': đó là df.groupby('species').H.sum().",
      "Loại 'Tỉ lệ gộp': đó là df.H.mean() (không groupby).",
      "Loại 'Cân nặng trung bình': phải lấy trung bình cột cân nặng thay vì cột chỉ báo H."
    ]
  },
  "4.1": {
    "principle": "Tổng tích độ lệch $S_{xy} = \\sum (x_i - \\bar{x})(y_i - \\bar{y})$ đo mức độ hai biến cùng biến thiên theo một chiều tuyến tính. Nếu các điểm cùng nằm trên hoặc dưới tâm $(\\bar{x}, \\bar{y})$ thì tích dương (tương quan dương); nếu ngược chiều thì tích âm.",
    "steps": [
      [
        "Tính trung bình mẫu $\\bar{x}$ của 4 điểm (22, 20, 20, 22):",
        "\\bar{x} = \\frac{22 + 20 + 20 + 22}{4} = \\frac{84}{4} = 21"
      ],
      [
        "Tính trung bình mẫu $\\bar{y}$ của 4 giá (43, 32, 34, 39):",
        "\\bar{y} = \\frac{43 + 32 + 34 + 39}{4} = \\frac{148}{4} = 37"
      ],
      [
        "Tính tích độ lệch $(x_i - \\bar{x})(y_i - \\bar{y})$ cho từng điểm thứ 1 và 2:",
        "(22 - 21)(43 - 37) = (1)(6) = 6;\\quad (20 - 21)(32 - 37) = (-1)(-5) = 5"
      ],
      [
        "Tính tích độ lệch $(x_i - \\bar{x})(y_i - \\bar{y})$ cho từng điểm thứ 3 và 4:",
        "(20 - 21)(34 - 37) = (-1)(-3) = 3;\\quad (22 - 21)(39 - 37) = (1)(2) = 2"
      ],
      [
        "Cộng cả 4 số hạng để thu được Sxy:",
        "S_{xy} = 6 + 5 + 3 + 2 = 16"
      ]
    ]
  },
  "4.2": {
    "principle": "Hệ số góc OLS (bình phương tối thiểu) được suy ra từ điều kiện đạo hàm riêng của tổng bình phương phần dư theo hệ số góc bằng 0, cho công thức $\\hat{b}_1 = \\dfrac{S_{xy}}{S_{xx}}$.",
    "steps": [
      "Từ câu 4.1 ta đã có tâm $(\\bar{x}, \\bar{y}) = (21, 37)$ và $S_{xy} = 16$.",
      [
        "Tính tổng bình phương độ lệch $S_{xx} = \\sum (x_i - \\bar{x})^2$:",
        "S_{xx} = (22-21)^2 + (20-21)^2 + (20-21)^2 + (22-21)^2 = 1 + 1 + 1 + 1 = 4"
      ],
      [
        "Áp dụng công thức hệ số góc OLS:",
        "\\hat{\\beta}_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{16}{4} = 4"
      ],
      "Kiểm tra trực quan: tại x = 20 giá TB là (32+34)/2 = 33; tại x = 22 giá TB là (43+39)/2 = 41 → độ dốc (41 − 33)/(22 − 20) = 8/2 = 4."
    ]
  },
  "4.3": {
    "principle": "Phần dư (residual) tại điểm quan sát thứ $i$ được định nghĩa là giá trị thực trừ đi giá trị dự đoán trên đường hồi quy: $e_i = y_i - \\hat{y}_i$. Dấu dương nghĩa là đường hồi quy dự đoán thấp hơn thực tế.",
    "steps": [
      [
        "Tính hệ số chặn $\\hat{\\beta}_0$ từ tính chất đường OLS luôn đi qua tâm $(\\bar{x}, \\bar{y}) = (21, 37)$:",
        "\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x} = 37 - 4 \\times 21 = 37 - 84 = -47"
      ],
      [
        "Tính giá trị dự đoán $\\hat{y}$ tại $x = 22$:",
        "\\hat{y}(22) = -47 + 4 \\times 22 = -47 + 88 = 41"
      ],
      [
        "Tính phần dư tại điểm (22, 43):",
        "e = y - \\hat{y} = 43 - 41 = 2"
      ]
    ]
  },
  "4.4": {
    "principle": "Trong mô hình hồi quy tuyến tính $\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x$, hệ số góc $\\hat{\\beta}_1 = \\dfrac{\\Delta\\hat{y}}{\\Delta x}$ đo mức thay đổi kỳ vọng (dự đoán) của biến phản hồi $y$ khi biến giải thích $x$ tăng thêm 1 đơn vị. Nó chỉ mô tả xu hướng trung bình của mô hình, không ép từng quan sát thật phải tăng chính xác như vậy.",
    "steps": [
      [
        "Khi x tăng từ x₀ lên x₀ + 1:",
        "\\hat{y}(x_0 + 1) - \\hat{y}(x_0) = [\\hat{\\beta}_0 + 4(x_0+1)] - [\\hat{\\beta}_0 + 4x_0] = 4"
      ],
      "Do đó: thêm 1 điểm đánh giá thì giá dự đoán tăng 4 USD.",
      "Loại 'Giá luôn bằng 4': 4 là hệ số góc, không phải mức giá (giá mẫu quanh 32–43 USD).",
      "Loại 'Giá thật luôn tăng 4': dữ liệu thực có sai số/phần dư (ví dụ ở x = 22 có cả giá 39 và 43 USD).",
      "Loại 'Thêm 4 điểm giá tăng 1 USD': đó là hiểu ngược nghịch đảo của độ dốc (1/4)."
    ]
  },
  "4.5": {
    "principle": "Hàm `numpy.polyfit(x, y, deg)` khớp đa thức bậc `deg` theo bình phương tối thiểu và trả về mảng hệ số theo thứ tự bậc giảm dần (từ hệ số của $x^{\\text{deg}}$ đến hằng số). Với `deg = 1` (đường thẳng $y = ax + b$), nó trả về `[a, b]` = [hệ số góc, hệ số chặn].",
    "steps": [
      "Đã tính từ câu 4.2: hệ số góc $a = 4$.",
      [
        "Tính hệ số chặn $b = \\bar{y} - a\\bar{x}$:",
        "b = 37 - 4 \\times 21 = 37 - 84 = -47"
      ],
      "`np.polyfit(x, y, 1)` trả về mảng `[a, b]` theo thứ tự bậc cao trước → `[4, -47]`.",
      "Loại '−47 và 4': đảo ngược thứ tự (bậc 0 trước bậc 1).",
      "Loại '4 và 37': nhầm trung bình $\\bar{y} = 37$ thành hệ số chặn (chỉ đúng khi $\\bar{x} = 0$).",
      "Loại '21 và 37': đó là tọa độ tâm $(\\bar{x}, \\bar{y})$, không phải hệ số đường thẳng."
    ]
  },
  "4.6": {
    "principle": "Với đúng hai điểm dữ liệu (x₁, y₁) và (x₂, y₂), đường thẳng duy nhất đi qua hai điểm chính là đường hồi quy và có độ dốc bằng tỉ số giữa chênh lệch tung độ và chênh lệch hoành độ.",
    "steps": [
      "Lấy hai điểm dữ liệu của sách bìa cứng: (1, 4) và (3, 8).",
      [
        "Tính độ dốc (hệ số góc) cho bìa cứng:",
        "b = \\frac{8 - 4}{3 - 1} = \\frac{4}{2} = 2"
      ]
    ]
  },
  "4.7": {
    "principle": "Hệ số chặn (intercept) là giá trị y tại x = 0 trên đường thẳng. Để tìm nó, trước hết tính độ dốc m rồi thay một điểm bất kỳ (x₀, y₀) của nhóm đó vào phương trình y = b + m·x để giải b = y₀ − m·x₀.",
    "steps": [
      "Lấy hai điểm của sách bìa mềm: (1, 2) và (3, 4).",
      [
        "Tính độ dốc cho sách bìa mềm:",
        "m_{\\text{mềm}} = \\frac{4 - 2}{3 - 1} = \\frac{2}{2} = 1"
      ],
      [
        "Thay điểm (1, 2) vào phương trình y = b + 1·x để tìm hệ số chặn:",
        "2 = b + 1 \\times 1 \\Rightarrow b = 2 - 1 = 1"
      ],
      "Kiểm tra bằng điểm còn lại (3, 4): 1 + 1 × 3 = 4 (chính xác)."
    ]
  },
  "4.8": {
    "principle": "Khi đưa biến chỉ báo I (I = 0 là bìa cứng, I = 1 là bìa mềm) cùng số hạng tương tác I·x vào mô hình tổng quát y = a + b·x + c·I + d·I·x, hệ số d chính là độ chênh lệch độ dốc giữa nhóm I = 1 và nhóm tham chiếu I = 0.",
    "steps": [
      [
        "Thay I = 0 (sách bìa cứng) vào mô hình tổng quát:",
        "y = a + bx \\quad (\\text{độ dốc bìa cứng} = b)"
      ],
      [
        "Thay I = 1 (sách bìa mềm) vào mô hình tổng quát:",
        "y = a + bx + c + dx = (a + c) + (b + d)x \\quad (\\text{độ dốc bìa mềm} = b + d)"
      ],
      [
        "Từ đó suy ra ý nghĩa đại số của d:",
        "d = (b + d) - b = \\text{dốc bìa mềm} - \\text{dốc bìa cứng}"
      ],
      [
        "Tính độ dốc thực tế của sách bìa cứng qua (1, 4) và (3, 8):",
        "b = \\frac{8 - 4}{3 - 1} = \\frac{4}{2} = 2"
      ],
      [
        "Tính độ dốc thực tế của sách bìa mềm qua (1, 2) và (3, 4):",
        "b + d = \\frac{4 - 2}{3 - 1} = \\frac{2}{2} = 1"
      ],
      [
        "Suy ra hệ số của số hạng tương tác I·x:",
        "d = 1 - 2 = -1"
      ],
      "Ý nghĩa: sách bìa mềm tăng khối lượng chậm hơn sách bìa cứng 1 đơn vị cho mỗi 1 đơn vị thể tích tăng thêm."
    ]
  },
  "4.9": {
    "principle": "Nếu chỉ đưa biến chỉ báo I mà không có số hạng tương tác I·x (y = a + bx + cI), hệ số góc của x vẫn là b cho cả hai nhóm — buộc hai đường hồi quy phải song song. Số hạng tương tác I·x cho phép mỗi nhóm có một độ dốc riêng.",
    "steps": [
      "So sánh hai độ dốc: bìa cứng có độ dốc 2, bìa mềm có độ dốc 1 (2 ≠ 1).",
      "Mô hình chỉ có I (y = a + bx + cI) chỉ dịch chuyển hệ số chặn một lượng c nhưng ép hai đường có chung độ dốc b, nên không thể khớp chính xác đồng thời cả 4 điểm.",
      "Thêm số hạng tương tác d·I·x tách độ dốc của nhóm bìa mềm thành b + d = 2 + (−1) = 1, cho phép khớp đúng 100% cả hai đường.",
      "Loại 'Hai nhóm bằng cỡ', 'Thể tích dương', 'Có bốn cuốn': đây không phải điều kiện đòi hỏi tương tác; nếu hai nhóm cùng độ dốc (song song) thì không cần I·x."
    ]
  },
  "4.10": {
    "principle": "Thay trực tiếp giá trị của biến chỉ báo I = 1 vào biểu thức tuyến tính có tương tác, rồi gom nhóm các hạng tử đồng dạng (hằng số với hằng số, hệ số của x với hệ số của x).",
    "steps": [
      [
        "Thay I = 1 vào biểu thức 2 + 2·x − I − I·x:",
        "y = 2 + 2x - 1 - 1 \\cdot x"
      ],
      [
        "Gom các hạng tử hằng số và các hạng tử chứa x:",
        "y = (2 - 1) + (2 - 1)x = 1 + x"
      ],
      "Kiểm tra khớp với dữ liệu bìa mềm: tại x = 1 → y = 1 + 1 = 2 (đúng điểm (1,2)); tại x = 3 → y = 1 + 3 = 4 (đúng điểm (3,4)).",
      "Loại '2+2x': đây là kết quả khi I = 0 (bìa cứng).",
      "Loại '1+2x': mới thay I vào số hạng chặn mà quên trừ I·x.",
      "Loại '2+x': mới thay I vào số hạng I·x mà quên trừ hằng số I."
    ]
  },
  "4.11": {
    "principle": "Tính từng giá trị yᵢ từ hàm số phi tuyến y = 180 + x², sau đó lấy tổng chia cho số quan sát n = 5.",
    "steps": [
      "Tính y cho từng x ∈ {−2, −1, 0, 1, 2}:",
      "x = −2 → y = 180 + (−2)² = 184; x = −1 → 181; x = 0 → 180; x = 1 → 181; x = 2 → 184.",
      [
        "Cộng tất cả 5 giá trị y:",
        "184 + 181 + 180 + 181 + 184 = 910"
      ],
      [
        "Chia cho n = 5 để được trung bình y:",
        "\\bar{y} = \\frac{910}{5} = 182\\text{ mm}"
      ]
    ]
  },
  "4.12": {
    "principle": "Hệ số tương quan Pearson $r = \\dfrac{S_{xy}}{\\sqrt{S_{xx} S_{yy}}}$ chỉ đo mức độ liên hệ TUYẾN TÍNH giữa hai biến. Với một quan hệ cong đối xứng hoàn toàn qua trục $y$ (như parabol $y = 180 + x^2$ trên tập $x$ đối xứng quanh 0), phần tăng bên phải và phần giảm bên trái triệt tiêu nhau hoàn toàn làm $S_{xy} = 0$ và $r = 0$.",
    "steps": [
      [
        "Tính trung bình $\\bar{x}$ (với $x = -2, -1, 0, 1, 2$) và $\\bar{y}$ (từ câu 4.11):",
        "\\bar{x} = 0,\\quad \\bar{y} = 182"
      ],
      [
        "Tính độ lệch $y_i - \\bar{y}$:",
        "2,\\ -1,\\ -2,\\ -1,\\ 2"
      ],
      [
        "Tính tổng tích độ lệch $S_{xy} = \\sum (x_i - \\bar{x})(y_i - \\bar{y})$:",
        "S_{xy} = (-2)(2) + (-1)(-1) + (0)(-2) + (1)(-1) + (2)(2) = -4 + 1 + 0 - 1 + 4 = 0"
      ],
      [
        "Suy ra hệ số tương quan Pearson r:",
        "r = \\frac{S_{xy}}{\\sqrt{S_{xx} S_{yy}}} = \\frac{0}{\\sqrt{S_{xx} S_{yy}}} = 0"
      ]
    ]
  },
  "4.13": {
    "principle": "Khi $S_{xy} = 0$ thì hệ số góc đường hồi quy tuyến tính đơn $\\hat{\\beta}_1 = \\dfrac{S_{xy}}{S_{xx}} = 0$. Đường hồi quy tốt nhất theo bình phương tối thiểu trở thành đường nằm ngang $y = \\bar{y}$ đi qua trung bình của $y$ tại mọi giá trị $x$.",
    "steps": [
      [
        "Từ câu 4.12 ta có Sxy = 0 nên hệ số góc OLS:",
        "\\hat{\\beta}_1 = \\frac{S_{xy}}{S_{xx}} = 0"
      ],
      [
        "Hệ số chặn OLS:",
        "\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x} = 182 - 0 \\times 0 = 182"
      ],
      [
        "Dự đoán giá trị y tại x = 2:",
        "\\hat{y}(2) = 182 + 0 \\times 2 = 182\\text{ mm}"
      ],
      "Nhận xét: giá trị thực là 184 mm, mô hình tuyến tính bị bỏ sót quy luật cong nên dự đoán thành 182 mm."
    ]
  },
  "4.14": {
    "principle": "Hệ số tương quan Pearson r = 0 chỉ khẳng định không có xu hướng/liên hệ tuyến tính giữa x và y. Hai biến vẫn có thể phụ thuộc hàm số hoàn toàn chặt chẽ theo dạng phi tuyến (như parabol y = 180 + x²).",
    "steps": [
      "Ở bài này, biết x ta xác định chính xác tuyệt đối y theo công thức y = 180 + x² (không hề độc lập).",
      "Tuy nhiên do đồ thị đối xứng hình chữ U nên đường thẳng tốt nhất là đường ngang, kéo theo r = 0.",
      "Kết luận đúng: r = 0 chỉ cho thấy 'Không có xu hướng tuyến tính'.",
      "Loại 'Hai biến độc lập': sai vì y là hàm số tất định của x.",
      "Loại 'y luôn bằng 0': sai vì y ∈ [180, 184].",
      "Loại 'Không thể dự đoán y': ta hoàn toàn dự đoán chính xác 100% nếu dùng mô hình bậc hai."
    ]
  },
  "4.15": {
    "principle": "Hàm `np.arange(-2, 3)` sinh các số nguyên từ $-2$ đến $2$ (không bao gồm $3$). Hàm `y = 180 + x**2` là một hàm bậc hai (parabol bề lõm hướng lên) nên `plt.scatter(x, y)` vẽ ra các điểm tạo thành hình chữ U đối xứng.",
    "steps": [
      "`np.arange(-2, 3)` trả về mảng `[-2, -1, 0, 1, 2]`.",
      "`y = 180 + x**2` thực hiện bình phương từng phần tử rồi cộng 180 → mảng `[184, 181, 180, 181, 184]`.",
      "`plt.scatter(x, y)` chấm 5 điểm: $(-2, 184), (-1, 181), (0, 180), (1, 181), (2, 184)$ → hình chữ U (parabol quay lên).",
      "Loại 'Đường ngang', 'Đường thẳng tăng', 'Đường thẳng giảm': đều là mô hình tuyến tính, sai với bậc hai `x**2`."
    ]
  },
  "5.1": {
    "principle": "Theo nguyên lý bao hàm – loại trừ (inclusion–exclusion principle), khi cộng |A| và |B|, phần giao |A ∩ B| bị đếm lặp hai lần. Do đó |A ∪ B| = |A| + |B| − |A ∩ B|, suy ra |A ∩ B| = |A| + |B| − |A ∪ B|.",
    "steps": [
      "Đọc các số đếm: |A| = 20, |B| = 30, |A ∪ B| = 44 (ít nhất một người đánh dấu).",
      [
        "Áp dụng công thức bao hàm – loại trừ để tìm số mối hàn cả hai cùng đánh dấu:",
        "|A \\cap B| = |A| + |B| - |A \\cup B| = 20 + 30 - 44 = 6"
      ]
    ]
  },
  "5.2": {
    "principle": "Biến cố 'chỉ B đánh dấu' là tập hiệu $B \\setminus A$, tức là các mối hàn thuộc $B$ nhưng không nằm trong phần giao $A \\cap B$. Khi chọn đều trong 100 mối hàn, xác suất bằng số phần tử thỏa mãn chia 100.",
    "steps": [
      [
        "Tính số mối hàn chỉ do B đánh dấu (trừ phần giao 6 từ câu 5.1):",
        "|B \\setminus A| = |B| - |A \\cap B| = 30 - 6 = 24"
      ],
      [
        "Chia cho tổng số 100 mối hàn:",
        "P(B \\setminus A) = \\frac{24}{100} = 0{,}24"
      ]
    ]
  },
  "5.3": {
    "principle": "Xác suất có điều kiện P(B | A) thu hẹp không gian mẫu về riêng các mối hàn mà A đã đánh dấu (20 mối) và đếm tỉ lệ mối trong đó cũng được B đánh dấu (phần giao 6 mối).",
    "steps": [
      "Xác định mẫu số (điều kiện biết A đánh dấu): |A| = 20 mối hàn.",
      "Xác định tử số (từ câu 5.1, cả A và B cùng đánh dấu): |A ∩ B| = 20 + 30 − 44 = 6 mối hàn.",
      [
        "Áp dụng định nghĩa xác suất có điều kiện:",
        "P(B \\mid A) = \\frac{|A \\cap B|}{|A|} = \\frac{6}{20} = 0{,}3"
      ],
      "Đối chiếu với công thức xác suất: P(A ∩ B) / P(A) = 0,06 / 0,20 = 0,3 (bằng đúng P(B) = 0,3 nên A và B độc lập)."
    ]
  },
  "5.4": {
    "principle": "Hai biến cố A và B độc lập khi P(A ∩ B) = P(A) · P(B), và xung khắc (rời nhau) khi P(A ∩ B) = 0. Ta kiểm tra trực tiếp cả hai điều kiện bằng số liệu đã tính.",
    "steps": [
      [
        "Tính xác suất biên và xác suất giao:",
        "P(A) = \\frac{20}{100} = 0{,}2,\\quad P(B) = \\frac{30}{100} = 0{,}3,\\quad P(A \\cap B) = \\frac{6}{100} = 0{,}06"
      ],
      [
        "Kiểm tra tính độc lập:",
        "P(A) \\cdot P(B) = 0{,}2 \\times 0{,}3 = 0{,}06 = P(A \\cap B) \\Rightarrow \\text{Độc lập}"
      ],
      [
        "Kiểm tra tính xung khắc:",
        "P(A \\cap B) = 0{,}06 \\neq 0 \\Rightarrow \\text{Không xung khắc}"
      ],
      "Kết luận: 'Độc lập, không xung khắc'. (Chú ý: với hai biến cố có xác suất dương, không bao giờ vừa độc lập vừa xung khắc)."
    ]
  },
  "5.5": {
    "principle": "Trong NumPy, toán tử & thực hiện phép AND từng phần tử trên hai mảng Boolean, tạo ra mảng mới có True tại đúng vị trí cả A và B đều True. Hàm np.mean() coi True = 1 và False = 0 nên trả về tỉ lệ phần tử True trên toàn mảng.",
    "steps": [
      "A & B có đúng 6 vị trí True (tương ứng 6 mối hàn cả hai cùng đánh dấu) và 94 vị trí False.",
      [
        "np.mean(A & B) tính trung bình trên 100 phần tử:",
        "\\frac{6}{100} = 0{,}06"
      ],
      "Loại '0,44': đó là np.mean(A | B) (phép OR — hợp).",
      "Loại '0,50': đó là np.mean(A) + np.mean(B) (cộng trực tiếp, bị đếm lặp 0,06).",
      "Loại '0,24': đó là np.mean(~A & B) (chỉ B đánh dấu)."
    ]
  },
  "5.6": {
    "principle": "Khi rút KHÔNG hoàn lại, thẻ đã rút ra sẽ không còn trong bộ cho lượt sau. Biết chắc thẻ đầu là 2, không gian mẫu cho thẻ thứ hai chỉ còn 3 thẻ khả dĩ đồng khả năng.",
    "steps": [
      "Bộ ban đầu: {0, 1, 2, 3}. Đã rút thẻ 2 ra trước.",
      "Các thẻ còn lại cho lượt hai: {0, 1, 3} (3 thẻ).",
      "Các thẻ thỏa điều kiện 'ít nhất 1' (≥ 1): {1, 3} (2 thẻ).",
      [
        "Tính xác suất có điều kiện:",
        "P(X_2 \\ge 1 \\mid X_1 = 2) = \\frac{2}{3} \\approx 0{,}6667"
      ]
    ]
  },
  "5.7": {
    "principle": "Không gian mẫu của phép rút 2 thẻ liên tiếp không hoàn lại từ 4 thẻ có 4 × 3 = 12 cặp thứ tự đồng khả năng. Đếm số cặp thỏa mãn cả hai điều kiện 'đầu chẵn' (0 hoặc 2) VÀ 'sau ≥ 1'.",
    "steps": [
      [
        "Tổng số cặp có thể rút (chỉnh hợp 2 của 4):",
        "4 \\times 3 = 12"
      ],
      "Trường hợp đầu là 0: thẻ sau còn {1, 2, 3} → cả 3 cặp (0,1), (0,2), (0,3) đều có sau ≥ 1 (3 cặp).",
      "Trường hợp đầu là 2: thẻ sau còn {0, 1, 3} → chỉ có (2,1), (2,3) đạt (2 cặp; loại (2,0)).",
      [
        "Cộng số cặp thuận lợi rồi chia cho 12:",
        "P(\\text{đầu chẵn} \\cap \\text{sau} \\ge 1) = \\frac{3 + 2}{12} = \\frac{5}{12} \\approx 0{,}4167"
      ]
    ]
  },
  "5.8": {
    "principle": "Sử dụng công thức xác suất có điều kiện P(sau ≥ 1 | đầu chẵn) = P(giao) / P(đầu chẵn), hoặc đếm trực tiếp trong tất cả các cặp có thẻ đầu chẵn.",
    "steps": [
      "Liệt kê tất cả cặp có đầu chẵn (0 hoặc 2): (0,1), (0,2), (0,3), (2,0), (2,1), (2,3) → tổng 6 cặp.",
      "Trong 6 cặp này, chỉ duy nhất (2,0) không đạt điều kiện 'sau ≥ 1' → có 5 cặp đạt.",
      [
        "Tính xác suất có điều kiện:",
        "P(X_2 \\ge 1 \\mid X_1\\text{ chẵn}) = \\frac{5}{6} \\approx 0{,}8333"
      ],
      "Đối chiếu công thức: (5/12) / (6/12) = 5/6 (khớp hoàn toàn)."
    ]
  },
  "5.9": {
    "principle": "Khi rút CÓ hoàn lại, thẻ đầu được trả lại bộ trước khi rút thẻ thứ hai. Do đó hai lượt rút hoàn toàn độc lập: kết quả lượt đầu chẵn hay lẻ không làm thay đổi phân phối của lượt sau.",
    "steps": [
      "Bộ thẻ cho lượt thứ hai luôn đủ cả 4 thẻ: {0, 1, 2, 3}.",
      "Số thẻ thỏa mãn ≥ 1 là 3 thẻ: {1, 2, 3}.",
      [
        "Xác suất lượt sau ≥ 1 (độc lập với lượt đầu):",
        "P(X_2 \\ge 1 \\mid X_1\\text{ chẵn}) = P(X_2 \\ge 1) = \\frac{3}{4} = 0{,}75"
      ]
    ]
  },
  "5.10": {
    "principle": "Trong NumPy, rng.choice(a=4, size=2, replace=False) chọn ngẫu nhiên 2 phần tử từ dãy số nguyên [0, 1, 2, 3] (đánh số từ 0 đến a − 1 = 3) và replace=False đảm bảo KHÔNG hoàn lại (hai phần tử phải khác nhau).",
    "steps": [
      "Kiểm tra miền giá trị: a = 4 sinh tập {0, 1, 2, 3}.",
      "Kiểm tra tính không lặp: replace=False cấm chọn lại phần tử đã rút.",
      "Đánh giá '[2,0]': cả 2 và 0 đều thuộc {0,1,2,3} và khác nhau → HỢP LỆ.",
      "Loại '[2,2]' và '[3,3]': vi phạm replace=False (phần tử bị lặp).",
      "Loại '[0,4]': giá trị 4 nằm ngoài miền {0, 1, 2, 3}."
    ]
  },
  "5.11": {
    "principle": "Theo quy tắc nhân xác suất: P(mưa ∩ muộn) = P(mưa) · P(muộn | mưa).",
    "steps": [
      "Đọc xác suất đề cho: P(mưa) = 0,7 và P(muộn | mưa) = 0,3.",
      [
        "Áp dụng quy tắc nhân:",
        "P(\\text{mưa} \\cap \\text{muộn}) = 0{,}7 \\times 0{,}3 = 0{,}21"
      ]
    ]
  },
  "5.12": {
    "principle": "Dùng công thức xác suất toàn phần để tính xác suất Joe đi muộn P(muộn) qua hai nhánh loại trừ nhau (ngày mưa và ngày khô), sau đó lấy biến cố đối P(không muộn) = 1 − P(muộn).",
    "steps": [
      [
        "Xác suất ngày khô:",
        "P(\\text{khô}) = 1 - P(\\text{mưa}) = 1 - 0{,}7 = 0{,}3"
      ],
      [
        "Áp dụng công thức xác suất toàn phần tính P(muộn):",
        "P(\\text{muộn}) = 0{,}7 \\times 0{,}3 + 0{,}3 \\times 0{,}1 = 0{,}21 + 0{,}03 = 0{,}24"
      ],
      [
        "Tính xác suất biến cố đối (không muộn):",
        "P(\\text{không muộn}) = 1 - 0{,}24 = 0{,}76"
      ]
    ]
  },
  "5.13": {
    "principle": "Áp dụng định lý Bayes để đảo điều kiện: P(mưa | không muộn) = P(mưa ∩ không muộn) / P(không muộn). Xác suất không muộn khi mưa là 1 − 0,3 = 0,7.",
    "steps": [
      [
        "Tính tử số — xác suất vừa mưa vừa không muộn:",
        "P(\\text{mưa} \\cap \\text{không muộn}) = P(\\text{mưa}) \\cdot P(\\text{không muộn} \\mid \\text{mưa}) = 0{,}7 \\times (1 - 0{,}3) = 0{,}7 \\times 0{,}7 = 0{,}49"
      ],
      "Lấy mẫu số từ câu 5.12: P(không muộn) = 0,76.",
      [
        "Áp dụng công thức Bayes:",
        "P(\\text{mưa} \\mid \\text{không muộn}) = \\frac{0{,}49}{0{,}76} = \\frac{49}{76} \\approx 0{,}64474"
      ]
    ]
  },
  "5.14": {
    "principle": "Cập nhật Bayes so sánh xác suất hậu nghiệm P(mưa | muộn) với xác suất tiên nghiệm P(mưa). Vì Joe đi muộn thường xuyên hơn khi trời mưa (0,3 > 0,1), việc quan sát thấy Joe muộn là bằng chứng nghiêng về khả năng trời mưa, làm xác suất mưa tăng lên.",
    "steps": [
      [
        "Xác suất tiên nghiệm (trước khi biết tin):",
        "P(\\text{mưa}) = 0{,}7"
      ],
      [
        "Tính xác suất hậu nghiệm khi biết Joe muộn:",
        "P(\\text{mưa} \\mid \\text{muộn}) = \\frac{P(\\text{mưa} \\cap \\text{muộn})}{P(\\text{muộn})} = \\frac{0{,}21}{0{,}24} = \\frac{7}{8} = 0{,}875"
      ],
      "So sánh: 0,875 > 0,7 nên xác suất mưa TĂNG.",
      "Loại 'Bằng 1': ngày khô Joe vẫn có thể muộn với xác suất 0,1 (đóng góp 0,03 trong 0,24) nên không thể chắc chắn 100% trời mưa."
    ]
  },
  "5.15": {
    "principle": "Trong NumPy, chỉ mục Boolean M[T] lọc và giữ lại đúng các phần tử của mảng M tại những vị trí mà mảng điều kiện T mang giá trị True. Sau đó gọi .mean() trên tập con đó chính là mô phỏng xác suất có điều kiện P(M | T).",
    "steps": [
      "M[T] chỉ giữ lại giá trị mưa (True/False) trong tập con những ngày Joe đi muộn (T là True).",
      ".mean() tính tỉ lệ giá trị True (có mưa) trong tập con những ngày đi muộn đó → ước lượng P(mưa khi muộn).",
      "Loại 'P(muộn khi mưa)': phải viết T[M].mean() (đảo mảng lọc).",
      "Loại 'P(mưa và muộn)': phải viết (M & T).mean() (lấy trung bình trên toàn bộ các ngày).",
      "Loại 'P(muộn)': đó chỉ là T.mean()."
    ]
  },
  "6.1": {
    "principle": "Với hai biến ngẫu nhiên độc lập $X_1, X_2$, cực đại $M = \\max(X_1, X_2) \\leq k$ tương đương logic với việc CẢ HAI biến đồng thời không vượt quá $k$ ($X_1 \\leq k$ VÀ $X_2 \\leq k$). Chính nhờ tính chất giao (AND) này mà với hai phép thử độc lập, hàm phân phối tích lũy của cực đại bằng tích hai hàm phân phối tích lũy: $F_M(k) = P(X_1 \\leq k)P(X_2 \\leq k) = [F(k)]^2$.",
    "steps": [
      "Biến cố $M \\leq 3$ nghĩa là mặt lớn nhất không vượt quá 3, tức là đồng thời xúc xắc 1 không quá 3 VÀ xúc xắc 2 không quá 3.",
      [
        "Mỗi xúc xắc cân đối có 3 kết quả thuận lợi là $\\{1, 2, 3\\}$ trên 6 mặt đồng khả năng:",
        "P(X_1 \\leq 3) = P(X_2 \\leq 3) = \\frac{3}{6} = \\frac{1}{2} = 0.5"
      ],
      [
        "Vì hai lần gieo độc lập, xác suất của biến cố giao bằng tích hai xác suất thành phần:",
        "P(M \\leq 3) = P(X_1 \\leq 3) \\cdot P(X_2 \\leq 3) = \\frac{3}{6} \\times \\frac{3}{6} = \\frac{9}{36} = \\frac{1}{4} = 0.25"
      ]
    ]
  },
  "6.2": {
    "principle": "Với biến ngẫu nhiên rời rạc nhận giá trị nguyên $M$, biến cố tích lũy $\\{M \\leq k\\}$ là hợp rời rạc của $\\{M \\leq k-1\\}$ và $\\{M = k\\}$. Vì vậy $P(M = k) = F(k) - F(k-1)$ là bước nhảy của hàm phân phối tích lũy tại $k$ — nhanh và ít sai sót hơn nhiều so với liệt kê trực tiếp từng cặp.",
    "steps": [
      [
        "Tách biến cố $\\{M = 4\\}$ thành hiệu của hai biến cố tích lũy lồng nhau:",
        "P(M = 4) = P(M \\leq 4) - P(M \\leq 3) = F(4) - F(3)"
      ],
      [
        "Áp dụng công thức cực đại $F(k) = (k/6)^2$ cho hai xúc xắc cân đối độc lập:",
        "F(4) = \\left(\\frac{4}{6}\\right)^2 = \\frac{16}{36}, \\qquad F(3) = \\left(\\frac{3}{6}\\right)^2 = \\frac{9}{36}"
      ],
      [
        "Trừ hai xác suất tích lũy để thu về phần tăng thêm (chính là 7 cặp có ít nhất một mặt 4 và không có mặt nào $> 4$):",
        "P(M = 4) = \\frac{16}{36} - \\frac{9}{36} = \\frac{7}{36} \\approx 0{,}1944"
      ]
    ]
  },
  "6.3": {
    "principle": "Hàm phân phối tích lũy $F(x) = P(M \\leq x)$ xác định trên mọi số thực $x \\in \\mathbb{R}$, không chỉ riêng số nguyên. Khi $M$ là biến nguyên, khoảng nửa mở $(4, 4.5]$ không chứa giá trị nào mà $M$ có thể nhận, nên xác suất tích lũy giữ nguyên như bậc thang nằm ngang: $F(4.5) = F(\\lfloor 4.5 \\rfloor) = F(4)$.",
    "steps": [
      [
        "Vì $M \\in \\{1, 2, 3, 4, 5, 6\\}$ chỉ nhận giá trị nguyên, nên điều kiện $M \\leq 4.5$ hoàn toàn tương đương với $M \\leq 4$:",
        "F(4.5) = P(M \\leq 4.5) = P(M \\leq 4) = F(4)"
      ],
      [
        "Tính $F(4)$ bằng cách nhân xác suất từng xúc xắc không vượt quá 4:",
        "F(4) = \\left(\\frac{4}{6}\\right)^2 = \\frac{16}{36} = \\frac{4}{9} \\approx 0{,}4444"
      ]
    ]
  },
  "6.4": {
    "principle": "Một biến ngẫu nhiên rời rạc chỉ có phân phối đều khi mọi giá trị trong miền giá trị có cùng số kết quả đồng khả năng. Với cực đại $M$ của hai xúc xắc, số cặp $(x_1, x_2)$ tạo ra $M = k$ là $k^2 - (k-1)^2 = 2k - 1$, tăng dần theo $k$ nên phân phối lệch hẳn về các mặt lớn.",
    "steps": [
      [
        "Số cặp đồng khả năng (trong tổng 36 cặp) tương ứng với từng giá trị $k = 1, \\dots, 6$ là:",
        "N(M = k) = k^2 - (k-1)^2 = 2k - 1"
      ],
      "Cụ thể: $M=1$ chỉ có $1$ cặp $(1,1)$; $M=2$ có $3$ cặp; ...; $M=6$ có tới $11$ cặp $(6,1),\\dots,(6,6),(1,6),\\dots,(5,6)$.",
      "Đáp án đúng là \"Số cặp cho từng cực đại khác nhau\". Các phương án sai gài bẫy: hai xúc xắc đề cho là cân đối và độc lập nên không phải \"lệch\" hay \"phụ thuộc\", còn $M$ chỉ nhận giá trị tối đa là $6$ nên không thể bằng $7$."
    ]
  },
  "6.5": {
    "principle": "Trong NumPy, hàm `np.maximum(a, b)` so sánh từng cặp phần tử tương ứng giữa hai mảng để tạo mảng cực đại $M_i = \\max(a_i, b_i)$. Sau đó phép so sánh `== 6` tạo mảng Boolean (1 nếu đúng, 0 nếu sai), và `np.mean(...)` tính tỉ lệ phần tử đúng — chính là xác suất thực nghiệm ước lượng $P(M = 6)$.",
    "steps": [
      "Bước 1: `np.maximum(a, b)` tạo ra biến ngẫu nhiên mô phỏng $M = \\max(X_1, X_2)$ cho từng lượt gieo (khác với `np.max`, hàm `np.maximum` hoạt động theo từng phần tử).",
      "Bước 2: So sánh `== 6` biến mỗi lượt thành $1$ nếu cực đại đúng bằng $6$, và $0$ trong các trường hợp còn lại.",
      [
        "Bước 3: Lấy trung bình mảng nhị phân cho tần suất tương đối, theo luật số lớn hội tụ về xác suất lý thuyết:",
        "\\operatorname{mean}(\\mathbf{1}\\{\\max(a_i, b_i) = 6\\}) = \\frac{\\text{số lượt } M=6}{N} \\approx P(M = 6)"
      ],
      "Các bẫy sai: \"P(cả hai bằng 6)\" phải dùng `(a==6) & (b==6)`; \"P(M dưới 6)\" phải dùng `< 6`; \"Kỳ vọng M\" chỉ là `np.mean(np.maximum(a, b))` không có `== 6`."
    ]
  },
  "6.6": {
    "principle": "Khi lấy mẫu cỡ $n$ KHÔNG hoàn lại từ một tổng thể hữu hạn $N$ gồm đúng hai loại đối tượng ($K$ phần tử loại \"thành công\" và $N - K$ phần tử loại còn lại), số phần tử thành công $X$ trong mẫu tuân theo phân phối Siêu bội $\\text{Hypergeometric}(N, K, n)$.",
    "steps": [
      "Đọc giả thiết: tổng thể hữu hạn $N = 3 + 2 = 5$ người, chia thành 2 loại rõ rệt (sinh viên $K = 3$, giáo viên $N - K = 2$).",
      "Cụm từ \"2 người khác nhau\" nghĩa là chọn KHÔNG hoàn lại ($n = 2$): người đã chọn không được đưa lại vào tập chọn.",
      "Vì vậy $X$ theo phân phối **Siêu bội**. Bẫy phổ biến là chọn \"Nhị thức\" (chỉ đúng khi có hoàn lại hoặc $N$ rất lớn), \"Poisson\" (dùng cho đếm sự kiện hiếm trong khoảng thời gian/không gian), hoặc \"Đều\" (các giá trị $0, 1, 2$ của $X$ không đồng khả năng)."
    ]
  },
  "6.7": {
    "principle": "Với phân phối Siêu bội, mọi tổ hợp $n$ người từ $N$ người đều đồng khả năng với tổng số cách là $\\binom{N}{n}$. Xác suất để có đúng $k$ sinh viên bằng số cách chọn $k$ từ $K$ sinh viên nhân số cách chọn $n-k$ từ $N-K$ giáo viên, rồi chia cho tổng số cách chọn.",
    "steps": [
      [
        "Áp dụng công thức hàm khối xác suất (PMF) của phân phối Siêu bội với $N = 5, K = 3, n = 2, k = 1$:",
        "P(X = 1) = \\frac{\\binom{3}{1}\\binom{2}{1}}{\\binom{5}{2}}"
      ],
      [
        "Tính từng hệ số tổ hợp: $\\binom{3}{1} = 3$, $\\binom{2}{1} = 2$, và $\\binom{5}{2} = \\frac{5 \\times 4}{2} = 10$.",
        "P(X = 1) = \\frac{3 \\times 2}{10} = \\frac{6}{10} = 0.6"
      ]
    ]
  },
  "6.8": {
    "principle": "Khi rút ĐỘC LẬP CÓ HOÀN LẠI, xác suất chọn sinh viên giữ nguyên $p = 3/5$ ở mọi lượt, nên số sinh viên $X$ tuân theo phân phối Nhị thức $\\text{Binomial}(n=2, p=0.6)$. Khi đó phải nhân thêm hệ số tổ hợp $\\binom{2}{1} = 2$ vì có 2 thứ tự khác nhau cùng cho đúng 1 sinh viên: (SV, GV) và (GV, SV).",
    "steps": [
      [
        "Xác suất thành công (sinh viên) mỗi lượt là $p = \\frac{3}{5} = 0.6$, thất bại (giáo viên) là $1 - p = \\frac{2}{5} = 0.4$.",
        "P(X = 1) = \\binom{2}{1} p^1 (1 - p)^1"
      ],
      [
        "Thay số và nhân hai thứ tự (SV, GV) và (GV, SV) cùng xác suất $0.24$:",
        "P(X = 1) = 2 \\times \\frac{3}{5} \\times \\frac{2}{5} = \\frac{12}{25} = 0.48"
      ],
      "So sánh trực giác với câu 6.7: có hoàn lại cho phép lặp lại (SV, SV) hoặc (GV, GV) với xác suất cao hơn, làm $P(X=1)$ giảm từ $0.60$ xuống $0.48$."
    ]
  },
  "6.9": {
    "principle": "Phân phối Nhị thức đòi hỏi hai điều kiện cốt lõi: các phép thử độc lập và xác suất thành công $p$ KHÔNG đổi qua từng lượt. Khi chọn không hoàn lại từ tổng thể nhỏ, kết quả lượt 1 trực tiếp làm thay đổi tỉ lệ sinh viên còn lại cho lượt 2, phá vỡ cả tính độc lập lẫn tính hằng của $p$.",
    "steps": [
      "Nếu lượt 1 chọn được sinh viên, tổng thể chỉ còn 2 sinh viên và 2 giáo viên nên $P(\\text{lượt 2 là SV} \\mid \\text{lượt 1 là SV}) = \\frac{2}{4} = 0.5$.",
      "Nếu lượt 1 chọn được giáo viên, tổng thể còn 3 sinh viên và 1 giáo viên nên $P(\\text{lượt 2 là SV} \\mid \\text{lượt 1 là GV}) = \\frac{3}{4} = 0.75$.",
      "Đáp án đúng là \"Lượt đầu làm thay đổi thành phần còn lại\". Các phương án sai gài bẫy: chỉ có 2 loại lại chính là điều kiện phù hợp của cả Nhị thức lẫn Siêu bội; cỡ mẫu nhỏ hay sinh viên đông hơn tự chúng không phá vỡ mô hình Nhị thức nếu có hoàn lại."
    ]
  },
  "6.10": {
    "principle": "Trong `scipy.stats.hypergeom.pmf(k, M, n, N)`, thứ tự tham số là: `k` = số đối tượng thuộc nhóm quan tâm cần đếm trong mẫu, `M` = tổng kích thước tổng thể, `n` = tổng số đối tượng thuộc nhóm quan tâm trong tổng thể, `N` = cỡ mẫu rút không hoàn lại.",
    "steps": [
      "Đối chiếu từng tham số trong `hypergeom.pmf(0, 5, 3, 2)` với bài toán: tổng thể $M = 5$ người, nhóm quan tâm có $n = 3$ sinh viên, chọn ra mẫu cỡ $N = 2$ người, yêu cầu đúng $k = 0$ sinh viên.",
      [
        "Khi mẫu 2 người có $0$ sinh viên thì cả 2 người đều là giáo viên:",
        "P(X = 0) = \\frac{\\binom{3}{0}\\binom{2}{2}}{\\binom{5}{2}} = \\frac{1 \\times 1}{10} = 0.1"
      ],
      "Do đó đáp án đúng là \"Hai giáo viên\". Bẫy sai: \"Hai sinh viên\" ứng với `k=2`; \"Đúng một sinh viên\" ứng với `k=1`; \"Ít nhất một sinh viên\" ứng với `1 - pmf(0)`."
    ]
  },
  "6.11": {
    "principle": "Biến cố \"ít nhất 1 cuộc gọi\" ($X \\geq 1$) là hợp vô hạn của $X = 1, 2, 3, \\dots$, không thể cộng từng hạng tử trực tiếp. Quy tắc phần bù cho phép chuyển sang biến cố đối lập cực gọn là không có cuộc gọi nào ($X = 0$): $P(X \\geq 1) = 1 - P(X = 0)$.",
    "steps": [
      [
        "Với $X \\sim \\text{Poisson}(\\lambda = 2)$, hàm khối xác suất là $P(X = k) = e^{-\\lambda} \\frac{\\lambda^k}{k!}$. Thay $k = 0$:",
        "P(X = 0) = e^{-2} \\frac{2^0}{0!} = e^{-2} = a"
      ],
      [
        "Áp dụng quy tắc phần bù cho biến cố $X \\geq 1$:",
        "P(X \\geq 1) = 1 - P(X = 0) = 1 - a"
      ],
      "Đáp án đúng là \"$1 - a$\". Bẫy sai: $a$ là xác suất không có cuộc nào; $2a$ là $P(X=1)$; $1 - 2a$ bỏ sót việc trừ $P(X=0)$."
    ]
  },
  "6.12": {
    "principle": "Tương tự câu 6.11, thay vì cộng vô hạn từ $k=2$, ta lấy $1$ trừ đi hai giá trị rời rạc nằm dưới $2$ là $k = 0$ và $k = 1$. Việc đổi về phần bù giúp biểu diễn gọn chính xác bằng $a = e^{-2}$.",
    "steps": [
      [
        "Tính xác suất tại $k = 0$ và $k = 1$ của $\\text{Poisson}(2)$ với $a = e^{-2}$:",
        "P(X = 0) = e^{-2}\\frac{2^0}{0!} = a, \\qquad P(X = 1) = e^{-2}\\frac{2^1}{1!} = 2a"
      ],
      [
        "Cộng hai xác suất dưới 2 rồi lấy phần bù:",
        "P(X \\geq 2) = 1 - [P(X = 0) + P(X = 1)] = 1 - (a + 2a) = 1 - 3a"
      ],
      "Đáp án đúng là \"$1 - 3a$\". Bẫy sai: \"$1 - a$\" là $P(X \\geq 1)$ (quên trừ $X=1$); \"$3a$\" chính là $P(X \\leq 1)$ chưa lấy bù; \"$2a$\" là $P(X = 1)$."
    ]
  },
  "6.13": {
    "principle": "Khi lọc dữ liệu chỉ giữ lại các giờ có ít nhất 1 cuộc gọi, không gian mẫu bị thu hẹp từ toàn bộ các giờ xuống còn biến cố điều kiện $B = \\{X \\geq 1\\}$. Theo định nghĩa xác suất có điều kiện, ta phải chia xác suất giao cho xác suất của không gian mới (chuẩn hóa lại để tổng xác suất trên tập được ghi bằng 1).",
    "steps": [
      [
        "Đặt $A = \\{X = 1\\}$ và $B = \\{X \\geq 1\\}$. Vì $A \\subset B$ nên giao $A \\cap B = A$:",
        "P(X = 1 \\mid X \\geq 1) = \\frac{P(X = 1 \\cap X \\geq 1)}{P(X \\geq 1)} = \\frac{P(X = 1)}{P(X \\geq 1)}"
      ],
      [
        "Thay $P(X = 1) = 2a$ và $P(X \\geq 1) = 1 - a$ (từ câu 6.11):",
        "P(X = 1 \\mid X \\geq 1) = \\frac{2a}{1 - a}"
      ],
      "Đáp án đúng là \"$2a \\div (1 - a)$\". Bẫy sai: \"$2a$\" quên chuẩn hóa theo không gian đã lọc (mẫu số); \"$a \\div (1-a)$\" nhầm tử số thành $P(X=0)$."
    ]
  },
  "6.14": {
    "principle": "Kỳ vọng có điều kiện khi loại bỏ giá trị $0$ (một giá trị nhỏ nhất nằm dưới trung bình ban đầu $\\lambda = 2$) được tính bằng $E[X \\mid X \\geq 1] = \\frac{E[X]}{P(X \\geq 1)}$. Vì $0 < P(X \\geq 1) = 1 - e^{-2} < 1$, phép chia cho số nhỏ hơn 1 chắc chắn làm giá trị trung bình tăng lên.",
    "steps": [
      [
        "Tổng số cuộc gọi giữ nguyên (các giờ bị loại đều đóng góp 0 cuộc gọi), trong khi số giờ ở mẫu số giảm đi tỉ lệ $P(X \\geq 1) = 1 - a$:",
        "E[X \\mid X \\geq 1] = \\frac{E[X]}{P(X \\geq 1)} = \\frac{2}{1 - e^{-2}} \\approx \\frac{2}{0.8647} \\approx 2.313 > 2"
      ],
      "Do đó trung bình số cuộc gọi trong các giờ được ghi **cao hơn** trung bình ban đầu ($2$ cuộc/giờ).",
      "Các phương án sai gài bẫy nhầm lẫn giữa việc \"loại bỏ quan sát\" với \"giảm tổng\" — bỏ các số $0$ không làm giảm tổng nhưng làm giảm số phần tử chia, khiến trung bình bắt buộc tăng."
    ]
  },
  "6.15": {
    "principle": "Trong `scipy.stats`, hàm sống sót (survival function) `sf(k)` luôn được định nghĩa là phần bù của CDF: `sf(k) = 1 - cdf(k) = P(X > k)`. Với biến ngẫu nhiên RỜI RẠC nhận giá trị nguyên như Poisson, dấu bất đẳng thức nghiêm ngặt $X > 1$ tương đương với $X \\geq 2$.",
    "steps": [
      [
        "Viết lại định nghĩa `poisson.sf(k, mu)` với $k = 1, \\mu = 2$:",
        "\\operatorname{sf}(1, 2) = 1 - \\operatorname{cdf}(1, 2) = 1 - P(X \\leq 1) = P(X > 1)"
      ],
      [
        "Do $X$ chỉ nhận giá trị nguyên $0, 1, 2, 3, \\dots$, nên $X > 1$ chính là $X \\geq 2$:",
        "P(X > 1) = P(X \\geq 2) = 1 - 3e^{-2}"
      ],
      "Đáp án đúng là \"$P(X \\geq 2)$\". Bẫy cực kỳ phổ biến là nhầm `sf(1)` thành \"$P(X \\geq 1)$\" (muốn tính $P(X \\geq 1)$ phải gọi `poisson.sf(0, 2)`). \"$P(X = 1)$\" là `pmf(1,2)` và \"$P(X \\leq 1)$\" là `cdf(1,2)`."
    ]
  },
  "7.1": {
    "principle": "Mọi hàm mật độ xác suất (PDF) hợp lệ phải không âm và có tổng diện tích dưới đường cong trên toàn trục số bằng đúng $1$ (bảo toàn tổng xác suất 100%). Hằng số $c$ đóng vai trò hệ số chuẩn hóa để đưa diện tích dưới đồ thị $y = cx$ trên $(0, 1)$ về bằng $1$.",
    "steps": [
      [
        "Thiết lập điều kiện chuẩn hóa trên miền giá trị $(0, 1)$ (bên ngoài mật độ bằng 0):",
        "\\int_{0}^{1} c x \\, dx = 1"
      ],
      [
        "Tính nguyên hàm của $cx$ là $\\frac{c}{2}x^2$ rồi thay cận từ $0$ đến $1$:",
        "\\left[\\frac{c}{2}x^2\\right]_{0}^{1} = \\frac{c}{2}(1^2 - 0^2) = \\frac{c}{2} = 1"
      ],
      [
        "Giải phương trình tìm $c$ (kiểm chứng hình học: tam giác đáy $1$, cao $c$ có diện tích $\\frac{1}{2}\\cdot 1 \\cdot c = 1$):",
        "c = 2"
      ]
    ]
  },
  "7.2": {
    "principle": "Đối với biến ngẫu nhiên liên tục, xác suất để $X$ rơi vào một khoảng là diện tích dưới đường cong mật độ trên khoảng đó (tích phân của PDF). Với $c = 2$, mật độ $f(x) = 2x$ trên $(0, 1)$ cho hàm phân phối tích lũy $F(x) = x^2$.",
    "steps": [
      [
        "Dùng hằng số chuẩn hóa $c = 2$ từ câu 7.1, xác suất $P(X < 0.5)$ là tích phân từ $0$ đến $0.5$:",
        "P(X < 0.5) = \\int_{0}^{0.5} 2x \\, dx"
      ],
      [
        "Nguyên hàm của $2x$ là $x^2$; thay cận trên và cận dưới:",
        "\\left[x^2\\right]_{0}^{0.5} = (0.5)^2 - 0^2 = 0.25"
      ],
      "Trực giác hình học: tam giác con từ $0$ đến $0.5$ đồng dạng tam giác lớn tỉ số $1/2$, nên diện tích tỉ lệ bình phương $(1/2)^2 = 1/4 = 0.25$."
    ]
  },
  "7.3": {
    "principle": "Phương sai đo độ phân tán quanh kỳ vọng: $\\text{Var}(X) = E[(X - \\mu)^2]$. Khi khai triển bình phương $(X - \\mu)^2 = X^2 - 2\\mu X + \\mu^2$ và lấy kỳ vọng theo tính tuyến tính, ta thu được công thức tính nhanh $\\text{Var}(X) = E(X^2) - [E(X)]^2$, giúp chỉ cần tính hai tích phân đơn thức đơn giản.",
    "steps": [
      [
        "Tính kỳ vọng $E(X)$ với $f(x) = 2x$ trên $(0, 1)$:",
        "E(X) = \\int_{0}^{1} x \\cdot 2x \\, dx = \\int_{0}^{1} 2x^2 \\, dx = \\left[\\frac{2}{3}x^3\\right]_{0}^{1} = \\frac{2}{3}"
      ],
      [
        "Tính mômen bậc hai $E(X^2)$:",
        "E(X^2) = \\int_{0}^{1} x^2 \\cdot 2x \\, dx = \\int_{0}^{1} 2x^3 \\, dx = \\left[\\frac{1}{2}x^4\\right]_{0}^{1} = \\frac{1}{2}"
      ],
      [
        "Áp dụng công thức $\\text{Var}(X) = E(X^2) - [E(X)]^2$ và quy đồng mẫu số 18:",
        "\\operatorname{Var}(X) = \\frac{1}{2} - \\left(\\frac{2}{3}\\right)^2 = \\frac{1}{2} - \\frac{4}{9} = \\frac{9 - 8}{18} = \\frac{1}{18} \\approx 0{,}0556"
      ]
    ]
  },
  "7.4": {
    "principle": "Hàm mật độ $f(x)$ KHÔNG PHẢI là xác suất; nó là \"tỉ lệ xác suất trên một đơn vị độ dài\" ($f(x) = P(x \\leq X \\leq x+dx)/dx$). Điều kiện duy nhất là $f(x) \\geq 0$ và tích phân bằng $1$, nên trên một đoạn đủ hẹp mật độ hoàn toàn có thể lớn hơn $1$ (như $f(0.75) = 2 \\times 0.75 = 1.5$).",
    "steps": [
      [
        "Thay $x = 0.75$ vào $f(x) = 2x$:",
        "f(0.75) = 2 \\times 0.75 = 1.5 > 0"
      ],
      "Dù $f(0.75) = 1.5 > 1$, xác suất tại đúng điểm $0.75$ vẫn là $P(X = 0.75) = 0$, còn tổng diện tích trên $(0, 1)$ vẫn đúng bằng $1$ (tam giác đáy 1, cao tối đa $f(1) = 2$).",
      "Đáp án đúng là \"Có, mật độ có thể vượt 1\". Bẫy sai: nhầm mật độ (PDF) với xác suất (bắt buộc $\\leq 1$), hoặc nhầm \"xác suất điểm là 1,5\" (không tồn tại xác suất $>1$)."
    ]
  },
  "7.5": {
    "principle": "Với mẫu ngẫu nhiên $X_1, \\dots, X_n$ rút cùng phân phối, trung bình của một hàm biến đổi $g(X_i)$ là ước lượng không chệch (và hội tụ theo luật số lớn) cho kỳ vọng $E[g(X)]$. Ở đây `X**2` áp dụng hàm $g(x) = x^2$ lên TỪNG quan sát trước rồi mới lấy trung bình.",
    "steps": [
      [
        "Viết biểu thức toán học mà `np.mean(X**2)` tính toán:",
        "\\frac{1}{n} \\sum_{i=1}^{n} X_i^2 \\xrightarrow{\\text{LLN}} E(X^2)"
      ],
      "Đáp án đúng là \"$E(X^2)$\".",
      "Cảnh báo bẫy ký hiệu kinh điển: $E(X)^2$ phải viết là `np.mean(X)**2` (lấy trung bình trước rồi mới bình phương); $\\mathrm{Var}(X)$ là `np.var(X)` = `np.mean(X**2) - np.mean(X)**2`; còn $F(2)$ là xác suất $P(X \\leq 2)$."
    ]
  },
  "7.6": {
    "principle": "Phân phối đều liên tục $\\text{Uniform}(a, b)$ có mật độ phẳng không đổi $f(x) = \\frac{1}{b-a}$ trên $[a, b]$. Do đó xác suất rơi vào một khoảng con tỉ lệ tuyến tính với độ dài khoảng con đó trên tổng độ dài đoạn $[a, b]$.",
    "steps": [
      [
        "Tổng độ dài miền giá trị là $b - a = 1210 - 1200 = 10\\text{ mm}$, nên mật độ là $f(x) = \\frac{1}{10}$.",
        "f(x) = \\frac{1}{1210 - 1200} = 0.1"
      ],
      [
        "Khoảng thuận lợi $X > 1208$ (tức $(1208, 1210]$) có độ dài $1210 - 1208 = 2\\text{ mm}$:",
        "P(X > 1208) = \\frac{1210 - 1208}{1210 - 1200} = \\frac{2}{10} = 0.2"
      ]
    ]
  },
  "7.7": {
    "principle": "Phép chuẩn hóa z biến đổi mọi phân phối chuẩn $N(\\mu, \\sigma^2)$ về phân phối chuẩn tắc $N(0, 1)$ bằng cách trừ trung bình (đưa tâm về 0) và chia cho độ lệch chuẩn (đo độ xa theo đơn vị độ lệch chuẩn $\\sigma$).",
    "steps": [
      [
        "Áp dụng công thức điểm chuẩn z với $y = 0.5$, $\\mu = 0.4$, $\\sigma = 0.05$:",
        "z = \\frac{y - \\mu}{\\sigma} = \\frac{0.5 - 0.4}{0.05}"
      ],
      [
        "Thực hiện phép trừ rồi chia:",
        "z = \\frac{0.1}{0.05} = 2"
      ],
      "Ý nghĩa: $0.5\\text{ s}$ nằm cao hơn thời gian phản ứng trung bình đúng $2$ độ lệch chuẩn."
    ]
  },
  "7.8": {
    "principle": "Vì chuẩn hóa $Z = (Y - \\mu)/\\sigma$ là phép biến đổi tuyến tính đồng biến ($\\sigma > 0$), thứ tự được bảo toàn: $P(Y \\leq y) = P(Z \\leq z) = \\Phi(z)$. Do đó chỉ cần tra bảng CDF chuẩn tắc $\\Phi$ tại mốc $z$ tương ứng.",
    "steps": [
      [
        "Chuẩn hóa mốc $y = 0.45$ về biến chuẩn tắc $Z \\sim N(0, 1)$:",
        "z = \\frac{0.45 - 0.4}{0.05} = \\frac{0.05}{0.05} = 1"
      ],
      [
        "Tra giá trị hàm phân phối tích lũy chuẩn tắc đã cho $\\Phi(1) = 0.84$:",
        "P(Y \\leq 0.45) = P(Z \\leq 1) = \\Phi(1) \\approx 0.84"
      ]
    ]
  },
  "7.9": {
    "principle": "Với biến ngẫu nhiên liên tục, xác suất được tính bằng tích phân (diện tích dưới đường cong mật độ). Tại đúng một điểm đơn lẻ $x = 1205$, đoạn tích phân $[1205, 1205]$ có bề rộng $dx = 0$, nên diện tích hình chữ nhật đáy 0 chiều cao hữu hạn luôn bằng 0.",
    "steps": [
      [
        "Viết xác suất tại điểm 1205 dưới dạng tích phân xác định:",
        "P(X = 1205) = \\int_{1205}^{1205} \\frac{1}{10} \\, dx = 0"
      ],
      "Mặc dù mật độ $f(1205) = 0.1 > 0$ (khác 0), nhưng độ dài đoạn bằng 0 khiến diện tích triệt tiêu. Điều này không mâu thuẫn với việc cáp vẫn đo được \"1205 mm\" do sai số làm tròn của thước đo thực tế.",
      "Đáp án đúng là \"Một điểm có độ dài 0\". Các phương án sai gài bẫy: 1205 nằm chính giữa miền $[1200, 1210]$ và có mật độ dương $0.1$, còn tính chẵn/lẻ không liên quan đến biến liên tục."
    ]
  },
  "7.10": {
    "principle": "Trong `scipy.stats.norm`, tham số `loc` là kỳ vọng $\\mu$ và `scale` là ĐỘ LỆCH CHUẨN $\\sigma$ (không phải phương sai $\\sigma^2$). Hàm `sf(x)` (survival function) tính phần bù của CDF, tức xác suất đuôi phải $P(Y > x) = 1 - F(x)$.",
    "steps": [
      "Tham số `loc=0.4, scale=0.05` định nghĩa $Y \\sim N(0.4, 0.05^2)$.",
      [
        "Gọi `.sf(0.45)` trả về xác suất vượt quá mốc $0.45$:",
        "\\operatorname{norm.sf}(0.45, 0.4, 0.05) = 1 - \\Phi\\!\\left(\\frac{0.45 - 0.4}{0.05}\\right) = P(Y > 0.45)"
      ],
      "Đáp án đúng là \"$P(Y > 0{,}45)$\". Các bẫy sai: $P(Y \\leq 0{,}45)$ là `norm.cdf`; $P(Y = 0{,}45)$ luôn bằng 0 với biến liên tục; \"Mật độ tại 0,45\" là `norm.pdf`."
    ]
  },
  "7.11": {
    "principle": "Bất đẳng thức Chebyshev áp dụng cho MỌI phân phối có phương sai hữu hạn (không cần giả thiết phân phối chuẩn): xác suất biến ngẫu nhiên lệch khỏi kỳ vọng ít nhất $\\varepsilon$ bị chặn trên bởi $\\frac{\\text{Var}}{\\varepsilon^2}$. Khi áp dụng cho trung bình mẫu $\\bar{X}$, ta phải dùng phương sai của trung bình $\\text{Var}(\\bar{X}) = \\sigma^2/n$ chứ không phải $\\sigma^2$.",
    "steps": [
      [
        "Tính phương sai của trung bình mẫu $\\bar{X}$ từ 100 phép đo độc lập:",
        "\\operatorname{Var}(\\bar{X}) = \\frac{\\sigma^2}{n} = \\frac{25}{100} = 0.25"
      ],
      [
        "Áp dụng bất đẳng thức Chebyshev $P(|\\bar{X} - \\mu| \\geq \\varepsilon) \\leq \\frac{\\operatorname{Var}(\\bar{X})}{\\varepsilon^2}$ với $\\varepsilon = 2$:",
        "P(|\\bar{X} - 100| \\geq 2) \\leq \\frac{0.25}{2^2} = \\frac{0.25}{4} = 0.0625"
      ],
      "Chú ý cách kiểm tra tương đương: $\\varepsilon = 2$ gấp $k = \\frac{2}{0.5} = 4$ lần độ lệch chuẩn $SE = 0.5$, nên cận trên là $\\frac{1}{k^2} = \\frac{1}{16} = 0.0625$."
    ]
  },
  "7.12": {
    "principle": "Sai số chuẩn (SE) của trung bình mẫu chính là độ lệch chuẩn của $\\bar{X}$. Vì $n$ phép đo độc lập có phương sai tổng bằng $n\\sigma^2$, khi chia tổng cho $n$ để lấy trung bình thì phương sai giảm theo $n^2$ lần, còn lại $\\text{Var}(\\bar{X}) = \\sigma^2/n$; lấy căn bậc hai cho $SE = \\sigma/\\sqrt{n}$.",
    "steps": [
      [
        "Từ phương sai tổng thể $\\sigma^2 = 25$, suy ra độ lệch chuẩn một phép đo là $\\sigma = \\sqrt{25} = 5$.",
        "\\sigma = \\sqrt{25} = 5"
      ],
      [
        "Chia $\\sigma$ cho căn bậc hai cỡ mẫu $n = 100$:",
        "\\operatorname{SE}(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}} = \\frac{5}{\\sqrt{100}} = \\frac{5}{10} = 0.5"
      ]
    ]
  },
  "7.13": {
    "principle": "Định lý Giới hạn Trung tâm (CLT) khẳng định rằng với cỡ mẫu $n$ đủ lớn (ở đây $n = 100$), trung bình mẫu $\\bar{X}$ xấp xỉ phân phối chuẩn $N(\\mu, \\sigma^2/n)$ bất kể phân phối gốc. Khi đó ta chuẩn hóa bằng SE rồi dùng quy tắc phần bù với $\\Phi(z)$ cho đuôi phải.",
    "steps": [
      [
        "Theo CLT, $\\bar{X} \\approx N(100, 0.5^2)$. Chuẩn hóa mốc $101$ bằng $\\text{SE} = 0.5$:",
        "z = \\frac{101 - 100}{0.5} = \\frac{1}{0.5} = 2"
      ],
      [
        "Dùng phần bù vì đề hỏi đuôi phải $P(\\bar{X} > 101)$:",
        "P(\\bar{X} > 101) \\approx 1 - \\Phi(2) \\approx 1 - 0.977 = 0.023"
      ],
      "So sánh CLT và Chebyshev trên cùng mức lệch: với $|\\bar{X} - 100| \\ge 1$ ($2\\,\\text{SE}$), Chebyshev cho cận trên hai phía rất lỏng là $\\frac{0{,}25}{1^2} = 25\\%$ (vì đúng cho mọi phân phối), trong khi CLT cho đuôi phải chỉ khoảng $2{,}3\\%$ (hai phía $\\approx 4{,}6\\%$); còn với biến cố $|\\bar{X} - 100| \\ge 2$ ở câu 7.11 ($4\\,\\text{SE}$), Chebyshev cho $6{,}25\\%$ còn CLT chỉ khoảng $0{,}0063\\%$."
    ]
  },
  "7.14": {
    "principle": "Luật số lớn (LLN) nói về sự hội tụ của TRUNG BÌNH MẪU $\\bar{X}_n = \\frac{1}{n}\\sum_{i=1}^n X_i$ về kỳ vọng $\\mu$ khi $n \\to \\infty$, nhờ sai số chuẩn $\\sigma/\\sqrt{n} \\to 0$ làm các sai lệch dương và âm triệt tiêu nhau. Bản thân từng phép đo riêng lẻ $X_i$ vẫn phân tán đúng theo phân phối gốc.",
    "steps": [
      "Khi tăng $n$, $\\bar{X}_n$ ngày càng tập trung sát quanh $\\mu = 100$ (đáp án đúng: \"Trung bình mẫu tiến gần 100\").",
      "Giải thích các bẫy sai: từng số đo vẫn có độ lệch chuẩn $\\sigma = 5$ (không tự thu hẹp về 100); tổng $\\sum X_i \\approx 100n$ tăng ra vô cực; phương sai tổng thể $\\sigma^2 = 25$ là hằng số của quy trình sản xuất, không phụ thuộc cỡ mẫu."
    ]
  },
  "7.15": {
    "principle": "Trong mảng NumPy 2 chiều hình dạng `(số_hàng, số_cột)` = `(500, 100)`, tham số `axis` chỉ định chiều bị GỘP (tính trung bình xuyên qua). Vì vậy `axis=1` gộp 100 cột lại trong từng hàng, giữ nguyên 500 hàng kết quả.",
    "steps": [
      "Mỗi hàng của `x` đại diện cho 1 mẫu độc lập gồm 100 sản phẩm.",
      "Gọi `x.mean(axis=1)` tính trung bình 100 phần tử dọc theo chiều cột của từng hàng, trả về mảng 1 chiều độ dài 500 — tức \"500 trung bình mẫu\" (thường dùng để mô phỏng phân phối chọn mẫu của $\\bar{X}$).",
      "Bẫy sai: \"100 trung bình cột\" là `axis=0`; \"Một tổng\" là `x.sum()`; \"500 phương sai\" là `x.var(axis=1)`."
    ]
  },
  "8.1": {
    "principle": "Trung bình cộng là \"trọng tâm\" của phân phối dữ liệu: bằng tổng mọi quan sát chia cho số quan sát $n$ (hoặc tương đương tổng các giá trị khác nhau nhân với tần suất tương đối của chúng).",
    "steps": [
      [
        "Nhóm các giá trị trùng nhau để tính tổng cho gọn và tránh cộng sót:",
        "\\sum x_i = (0 \\times 2) + (1 \\times 3) + (2 \\times 1) + (3 \\times 2) + (4 \\times 2) = 0 + 3 + 2 + 6 + 8 = 19"
      ],
      [
        "Chia tổng cho tổng số thẻ $n = 10$:",
        "\\bar{x} = \\frac{19}{10} = 1.9"
      ]
    ]
  },
  "8.2": {
    "principle": "Trung vị chia dãy dữ liệu đã sắp xếp thành hai nửa có số lượng phần tử bằng nhau (50% dưới, 50% trên). Khi $n$ chẵn, không có đúng một phần tử chính giữa nên theo quy ước ta lấy trung bình cộng của hai phần tử kề giữa là vị trí $n/2$ và $n/2 + 1$.",
    "steps": [
      "Kiểm tra dãy đã sắp xếp tăng dần: `0, 0, 1, 1, 1, 2, 3, 3, 4, 4` ($n = 10$, chẵn).",
      "Hai vị trí chính giữa là vị trí thứ $10/2 = 5$ (giá trị `1`) và thứ $10/2 + 1 = 6$ (giá trị `2`).",
      [
        "Lấy trung bình cộng hai giá trị giữa:",
        "\\operatorname{Me} = \\frac{1 + 2}{2} = 1.5"
      ]
    ]
  },
  "8.3": {
    "principle": "Khi rút ĐỀU một thẻ trong $n = 10$ thẻ vật lý phân biệt, mỗi thẻ có xác suất bằng nhau là $1/10$. Do đó xác suất của biến cố bằng tỉ lệ số thẻ thỏa điều kiện trên tổng số thẻ.",
    "steps": [
      "Đếm các thẻ có giá trị $\\geq 3$ trong dãy `0, 0, 1, 1, 1, 2, 3, 3, 4, 4`: có 2 thẻ ghi `3` và 2 thẻ ghi `4`, tổng cộng $2 + 2 = 4$ thẻ.",
      [
        "Chia số thẻ thuận lợi cho tổng số 10 thẻ:",
        "P(X \\geq 3) = \\frac{4}{10} = 0.4"
      ]
    ]
  },
  "8.4": {
    "principle": "Có 5 giá trị phân biệt $\\{0, 1, 2, 3, 4\\}$, nên nếu nhầm lẫn coi các giá trị đồng khả năng ta sẽ tính sai mỗi số có xác suất $1/5 = 20\\%$. Thực chất thứ đồng khả năng là 10 TẤM THẺ vật lý; giá trị nào xuất hiện nhiều thẻ hơn sẽ có xác suất cao hơn.",
    "steps": [
      "Liệt kê phân phối xác suất thực nghiệm đúng: $P(0)=2/10=20\\%$, $P(1)=3/10=30\\%$, $P(2)=1/10=10\\%$, $P(3)=2/10=20\\%$, $P(4)=2/10=20\\%$.",
      "Rõ ràng số `1` dễ rút trúng gấp 3 lần số `2` (3 thẻ so với 1 thẻ).",
      "Đáp án đúng là \"Số thẻ của mỗi giá trị khác nhau\". Các phương án sai hoàn toàn vô lý vì 0 vẫn là một thẻ hợp lệ, tính chẵn lẻ không ảnh hưởng phép rút đều, và 10 chia hết cho 5."
    ]
  },
  "8.5": {
    "principle": "Trong NumPy, phép so sánh `x == 1` tạo mảng Boolean cùng kích thước (`True` được tính là $1$, `False` là $0$). Trung bình của một mảng chỉ báo $0/1$ chính là tần suất tương đối (xác suất thực nghiệm) của giá trị 1 trong mẫu.",
    "steps": [
      "Trong mảng `x = [0, 0, 1, 1, 1, 2, 3, 3, 4, 4]`, có đúng 3 vị trí bằng `1` (chỉ số 2, 3, 4).",
      [
        "Tính trung bình mảng Boolean:",
        "\\operatorname{np.mean}(x == 1) = \\frac{0+0+1+1+1+0+0+0+0+0}{10} = \\frac{3}{10} = 0.3"
      ],
      "Đáp án đúng là \"0,3\". Bẫy sai: \"3\" là `np.sum(x == 1)` (đếm số lượng chứ chưa chia 10)."
    ]
  },
  "8.6": {
    "principle": "Theo quy tắc nhân xác suất, xác suất để một bản phần mềm vừa tốt VÀ vừa nhận tin bằng $P(\\text{tốt}) \\cdot P(\\text{nhận tin} \\mid \\text{tốt})$. Vì bản lỗi có xác suất nhận tin bằng 0, nhánh \"bản lỗi\" không đóng góp gì vào tổng xác suất nhận tin.",
    "steps": [
      [
        "Áp dụng công thức xác suất toàn phần:",
        "P(\\text{nhận tin}) = P(\\text{lỗi})P(\\text{nhận tin} \\mid \\text{lỗi}) + P(\\text{tốt})P(\\text{nhận tin} \\mid \\text{tốt})"
      ],
      [
        "Thay $P(\\text{lỗi}) = 0{,}2$, $P(\\text{tốt}) = 1 - 0{,}2 = 0{,}8$, $P(\\text{nhận tin} \\mid \\text{lỗi}) = 0$, $P(\\text{nhận tin} \\mid \\text{tốt}) = 0{,}5$:",
        "P(\\text{nhận tin}) = 0{,}2 \\times 0 + 0{,}8 \\times 0{,}5 = 0{,}4"
      ]
    ]
  },
  "8.7": {
    "principle": "Biến cố \"không nhận tin\" có thể tính theo hai cách hoàn toàn khớp nhau: lấy phần bù của câu 8.6 ($1 - P(\\text{nhận tin})$), hoặc cộng xác suất của hai nhánh rời rạc dẫn đến không nhận tin (mọi bản lỗi + một nửa số bản tốt).",
    "steps": [
      [
        "Cách 1 (xác suất toàn phần — thấy rõ 2 nguồn gây không nhận tin):",
        "P(\\text{không nhận tin}) = 0{,}2 \\times 1 + 0{,}8 \\times 0{,}5 = 0{,}2 + 0{,}4 = 0{,}6"
      ],
      [
        "Cách 2 (kiểm chứng bằng phần bù từ câu 8.6):",
        "P(\\text{không nhận tin}) = 1 - P(\\text{nhận tin}) = 1 - 0{,}4 = 0{,}6"
      ]
    ]
  },
  "8.8": {
    "principle": "Đây là xác suất hậu nghiệm theo định lý Bayes: biết bằng chứng \"không nhận tin\", ta cập nhật lại khả năng bản phần mềm có lỗi bằng cách lấy tỉ lệ bản vừa lỗi vừa không nhận tin chia cho tổng tỉ lệ tất cả bản không nhận tin.",
    "steps": [
      [
        "Áp dụng định lý Bayes:",
        "P(\\text{lỗi} \\mid \\text{không nhận tin}) = \\frac{P(\\text{lỗi}) \\cdot P(\\text{không nhận tin} \\mid \\text{lỗi})}{P(\\text{không nhận tin})}"
      ],
      [
        "Thay $P(\\text{lỗi}) = 0{,}2$, $P(\\text{không nhận tin} \\mid \\text{lỗi}) = 1$ (vì bản lỗi chắc chắn không nhận tin), và $P(\\text{không nhận tin}) = 0{,}6$:",
        "P(\\text{lỗi} \\mid \\text{không nhận tin}) = \\frac{0{,}2 \\times 1}{0{,}6} = \\frac{1}{3} \\approx 0{,}3333"
      ],
      "Trực giác tần suất tự nhiên (100 bản): có 20 bản lỗi (tất cả đều không nhận tin) và 80 bản tốt (40 bản không nhận tin). Trong 60 bản không nhận tin, chỉ có $\\dfrac{20}{60} = \\dfrac{1}{3}$ thực sự bị lỗi."
    ]
  },
  "8.9": {
    "principle": "Việc quan sát thấy tín hiệu \"không nhận tin\" làm tăng xác suất có lỗi từ $20\\%$ (tiên nghiệm) lên $33{,}3\\%$ (hậu nghiệm), nhưng chưa hề đạt $100\\%$ vì bản tốt vẫn tạo ra rất nhiều trường hợp \"không nhận tin\" (tới một nửa số bản tốt cũng không nhận tin).",
    "steps": [
      "Xét 100 bản phần mềm điển hình: 20 bản lỗi không nhận tin, còn 40 trong 80 bản tốt cũng không nhận tin.",
      "Do số bản tốt không nhận tin (40) thậm chí gấp đôi số bản lỗi (20), nên việc không nhận tin chỉ là bằng chứng một phần chứ không thể kết luận chắc chắn có lỗi.",
      "Đáp án đúng là \"Một nửa số bản tốt cũng không nhận tin\"."
    ]
  },
  "8.10": {
    "principle": "Trong lập trình NumPy/Pandas, biểu thức lọc mặt nạ `loi[~tin]` chính là thao tác điều kiện hóa: dấu `~` (NOT) chọn ra đúng các phần tử có `tin == False`. Lấy `.mean()` của mảng Boolean `loi` bên trong tập đã lọc sẽ cho tỉ lệ phần tử bị lỗi trong nhóm không nhận tin.",
    "steps": [
      "Biểu thức `~tin` tạo mặt nạ Boolean chọn các bản KHÔNG nhận tin (ứng với biến cố điều kiện $B = \\{\\text{không nhận tin}\\}$).",
      [
        "`loi[~tin].mean()` chia số bản vừa lỗi vừa không nhận tin cho tổng số bản không nhận tin:",
        "\\frac{\\text{số bản (lỗi} \\cap \\text{không nhận tin)}}{\\text{số bản không nhận tin}} \\approx P(\\text{lỗi} \\mid \\text{không nhận tin})"
      ],
      "Đáp án đúng là \"$P(\\text{lỗi khi không nhận tin})$\". Bẫy sai kinh điển là đảo ngược điều kiện thành \"$P(\\text{không nhận tin khi lỗi})$\" (lẽ ra phải viết `(~tin)[loi].mean()`)."
    ]
  },
  "8.11": {
    "principle": "Kỳ vọng (giá trị trung bình dài hạn) của biến ngẫu nhiên rời rạc bằng tổng mọi kết quả có thể nhân với xác suất xảy ra tương ứng. Lưu ý phần lỗ phải mang dấu âm để phản ánh đúng dòng tiền.",
    "steps": [
      [
        "Đặt $X$ là lãi (triệu đồng) của 1 máy: $X = +1$ với xác suất $0.8$ và $X = -2$ với xác suất $0.2$.",
        "E(X) = 1 \\times 0.8 + (-2) \\times 0.2"
      ],
      [
        "Tính từng hạng tử rồi cộng lại:",
        "E(X) = 0.8 - 0.4 = 0.4\\text{ triệu đồng}"
      ]
    ]
  },
  "8.12": {
    "principle": "Dùng công thức tính nhanh $\\text{Var}(X) = E(X^2) - [E(X)]^2$ giúp tránh sai sót với số âm: khi bình phương, khoản lỗ $-2$ biến thành $(-2)^2 = +4$ — phản ánh rằng rủi ro lớn đến từ các máy hỏng gây dao động mạnh.",
    "steps": [
      [
        "Tính mômen bậc hai $E(X^2)$:",
        "E(X^2) = 1^2 \\times 0.8 + (-2)^2 \\times 0.2 = 0.8 + 4 \\times 0.2 = 0.8 + 0.8 = 1.6"
      ],
      [
        "Trừ đi bình phương của kỳ vọng $E(X) = 0.4$ (từ câu 8.11):",
        "\\operatorname{Var}(X) = 1.6 - (0.4)^2 = 1.6 - 0.16 = 1.44"
      ],
      "Kiểm chứng nhanh bằng công thức biến Bernoulli co giãn $X = 1 - 3K$: $\\text{Var}(X) = (-3)^2 \\cdot 0.8 \\cdot 0.2 = 9 \\times 0.16 = 1.44$ (khớp 100%)."
    ]
  },
  "8.13": {
    "principle": "Khi bán độc lập $n = 100$ máy, tổng lãi $S = \\sum_{i=1}^{100} X_i$ là tổng của 100 biến i.i.d. có kỳ vọng $100 \\times 0.4 = 40$ và độ lệch chuẩn $\\sqrt{100 \\times 1.44} = 12$. Theo CLT, $S$ xấp xỉ phân phối chuẩn $N(40, 12^2)$ nên ta chuẩn hóa về z rồi tra $\\Phi$.",
    "steps": [
      [
        "Chuẩn hóa mốc tổng lãi $28$ triệu về biến chuẩn tắc $Z \\sim N(0, 1)$:",
        "z = \\frac{28 - 40}{12} = \\frac{-12}{12} = -1"
      ],
      [
        "Tra giá trị hàm phân phối chuẩn tắc đã cho $\\Phi(-1) \\approx 0.159$:",
        "P(S < 28) \\approx P(Z < -1) = \\Phi(-1) \\approx 0.159"
      ]
    ]
  },
  "8.14": {
    "principle": "Mỗi máy hỏng không chỉ làm mất khoản lãi $+1$ triệu lẽ ra thu được, mà còn gây thêm khoản lỗ $-2$ triệu — tức tổng tác động ròng của mỗi máy hỏng so với kịch bản lý tưởng (100 máy đều đạt, lãi 100 triệu) là $-3$ triệu.",
    "steps": [
      [
        "Có $K$ máy hỏng và $100 - K$ máy đạt. Lập biểu thức tổng lãi:",
        "S = 1 \\cdot (100 - K) + (-2) \\cdot K"
      ],
      [
        "Phá ngoặc và thu gọn hệ số của $K$:",
        "S = 100 - K - 2K = 100 - 3K"
      ],
      "Đáp án đúng là \"$100 - 3K$\". Bẫy sai hay gặp nhất là \"$100 - 2K$\" (chỉ trừ tiền lỗ mà quên mất máy hỏng cũng làm mất 1 triệu tiền lãi)."
    ]
  },
  "8.15": {
    "principle": "Phương pháp Monte Carlo ước lượng xác suất của một biến cố phức tạp bằng cách mô phỏng lặp lại $N = 10000$ đợt độc lập, kiểm tra điều kiện biến cố trên từng đợt, rồi tính tỉ lệ số đợt thỏa điều kiện.",
    "steps": [
      "Lệnh `k = rng.binomial(100, .2, 10000)` mô phỏng số máy hỏng $K \\sim \\text{Binomial}(100, 0.2)$ cho 10000 đợt bán hàng độc lập (mỗi đợt 100 máy).",
      "Theo câu 8.14, `100 - 3*k` là tổng lãi của từng đợt. Điều kiện `< 0` kiểm tra đợt đó có bị lỗ hay không (xảy ra khi $K > 100/3 \\approx 33.3$, tức từ 34 máy hỏng trở lên).",
      "Lấy `np.mean(...)` trả về tỉ lệ đợt bị lỗ — chính là ước lượng cho **\"Xác suất lỗ cả đợt\"**."
    ]
  },
  "9.1": {
    "principle": "Khoảng tin cậy t hai phía cho trung bình $\\mu$ có dạng đối xứng $\\bar{x} \\pm t^* \\cdot \\text{SE}$. Vì biên sai số được cộng và trừ như nhau ở hai phía, nên trung bình mẫu $\\bar{x}$ luôn nằm chính giữa hai cận của khoảng.",
    "steps": [
      [
        "Cộng cận dưới và cận trên rồi chia đôi để tìm tâm khoảng:",
        "\\bar{x} = \\frac{18.985 + 21.015}{2} = \\frac{40}{2} = 20"
      ]
    ]
  },
  "9.2": {
    "principle": "Biên sai số (margin of error, ký hiệu $E$ hoặc $ME$) là khoảng cách từ tâm $\\bar{x}$ đến mỗi cận của khoảng tin cậy đối xứng. Vì độ rộng toàn khoảng bằng $2E$, nên biên sai số đúng bằng một nửa độ rộng khoảng.",
    "steps": [
      [
        "Tính độ rộng toàn bộ khoảng tin cậy:",
        "w = 21.015 - 18.985 = 2.03"
      ],
      [
        "Chia đôi độ rộng để tìm biên sai số:",
        "E = \\frac{2.03}{2} = 1.015"
      ],
      "Kiểm chứng ngược lại: $20 - 1.015 = 18.985$ và $20 + 1.015 = 21.015$ (khớp hoàn toàn)."
    ]
  },
  "9.3": {
    "principle": "Công thức biên sai số của khoảng t là $E = t^* \\cdot \\text{SE} = t^* \\cdot \\frac{s}{\\sqrt{n}}$. Khi đã biết $E$, mốc tới hạn $t^*$ và cỡ mẫu $n$, ta chỉ cần giải ngược hai bước: tìm SE trước, rồi nhân với $\\sqrt{n}$ để khôi phục độ lệch chuẩn mẫu $s$.",
    "steps": [
      [
        "Bước 1: Tìm sai số chuẩn SE bằng cách chia biên sai số cho $t^*$:",
        "\\operatorname{SE} = \\frac{E}{t^*} = \\frac{1.015}{2.03} = 0.5"
      ],
      [
        "Bước 2: Từ $\\operatorname{SE} = \\frac{s}{\\sqrt{n}}$ với $n = 36$ ($\\sqrt{36} = 6$), suy ra $s$:",
        "s = \\operatorname{SE} \\cdot \\sqrt{n} = 0.5 \\times 6 = 3"
      ]
    ]
  },
  "9.4": {
    "principle": "Nếu biết trước $\\sigma$ thật, đại lượng $Z = (\\bar{X}-\\mu)/(\\sigma/\\sqrt{n})$ chuẩn tắc. Nhưng thực tế ta phải thay hằng số $\\sigma$ bằng biến ngẫu nhiên $s$ (độ lệch chuẩn mẫu) — điều này cộng thêm một nguồn bất định vào mẫu số, làm phân phối của $T = (\\bar{X}-\\mu)/(s/\\sqrt{n})$ có đuôi dày hơn phân phối chuẩn và tuân theo phân phối $t$ với $n - 1$ bậc tự do.",
    "steps": [
      "Khi $n = 36$ và chưa biết $\\sigma$, thống kê $T$ có $df = n - 1 = 35$ bậc tự do, nên cần mốc $t^*_{35} \\approx 2.03$ lớn hơn mốc chuẩn $z^* \\approx 1.96$ để vẫn đảm bảo bao phủ 95%.",
      "Đáp án đúng là \"Phải ước lượng $\\sigma$ bằng $s$\". Các phương án sai (\"n chẵn\", \"mức 95%\", \"trung bình dương\") đều không liên quan đến việc chọn phân phối $t$ hay $z$."
    ]
  },
  "9.5": {
    "principle": "Hàm `ppf(q, df)` là hàm phân vị (phần ngược của CDF): trả về giá trị sao cho xác suất tích lũy bên TRÁI bằng `q`. Với khoảng tin cậy HAI phía mức $95\\%$, phần $5\\%$ còn lại được chia đều cho hai đuôi ($2.5\\%$ mỗi đuôi), nên mốc dương bên phải phải có diện tích bên trái là $1 - 0.025 = 0.975$ với bậc tự do $df = n - 1 = 35$.",
    "steps": [
      [
        "Tính xác suất tích lũy bên trái của mốc dương hai phía:",
        "q = 1 - \\frac{1 - 0.95}{2} = 1 - 0.025 = 0.975"
      ],
      "Bậc tự do của mẫu một nhóm là $df = n - 1 = 36 - 1 = 35$, cho lệnh đúng là `t.ppf(.975, 35)` ($\\approx 2.03$).",
      "Các bẫy sai: `t.ppf(.95, 35)` dùng cho kiểm định MỘT phía (chỉ chừa 5% đuôi phải, ứng với khoảng tin cậy 90% hai phía); `t.ppf(.975, 36)` dùng nhầm $df = n$; `norm.ppf(.95)` vừa sai phân phối vừa sai mức đuôi."
    ]
  },
  "9.6": {
    "principle": "Tỉ lệ mẫu $\\hat{p}$ là ước lượng điểm không chệch (và hợp lý cực đại) cho tỉ lệ thành công tổng thể $p$, được tính bằng số kết quả thành công chia cho tổng cỡ mẫu $n$.",
    "steps": [
      [
        "Chia số vi mạch đạt (80) cho tổng số vi mạch kiểm tra (100):",
        "\\hat{p} = \\frac{k}{n} = \\frac{80}{100} = 0.8"
      ]
    ]
  },
  "9.7": {
    "principle": "Mỗi vi mạch là biến Bernoulli($p$) có phương sai $p(1-p)$, nên tỉ lệ mẫu $\\hat{p} = \\frac{1}{n}\\sum X_i$ có phương sai $\\frac{p(1-p)}{n}$. Trong khoảng tin cậy Wald (khi chưa có giả thuyết $p_0$ nào để thay vào), ta buộc phải thay $p$ chưa biết bằng ước lượng $\\hat{p}$ để tính sai số chuẩn ước lượng.",
    "steps": [
      [
        "Thay $\\hat{p} = 0.8$ và $n = 100$ vào công thức $\\operatorname{SE} = \\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}}$:",
        "\\operatorname{SE} = \\sqrt{\\frac{0.8 \\times (1 - 0.8)}{100}} = \\sqrt{\\frac{0.8 \\times 0.2}{100}} = \\sqrt{\\frac{0.16}{100}} = \\sqrt{0.0016}"
      ],
      [
        "Lấy căn bậc hai:",
        "\\operatorname{SE} = 0.04"
      ]
    ]
  },
  "9.8": {
    "principle": "Khoảng tin cậy Wald $95\\%$ cho tỉ lệ có dạng $\\hat{p} \\pm z^* \\cdot \\operatorname{SE}$. Cận dưới được tính bằng cách lấy ước lượng điểm $\\hat{p}$ trừ đi biên sai số $z^* \\cdot \\operatorname{SE}$.",
    "steps": [
      [
        "Tính biên sai số với $z^* = 1.96$ và $\\operatorname{SE} = 0.04$ (từ câu 9.7):",
        "E = z^* \\cdot \\operatorname{SE} = 1.96 \\times 0.04 = 0.0784"
      ],
      [
        "Trừ biên sai số khỏi $\\hat{p} = 0.8$ để tìm cận dưới:",
        "\\hat{p} - E = 0.8 - 0.0784 = 0.7216"
      ]
    ]
  },
  "9.9": {
    "principle": "Xấp xỉ phân phối Nhị thức (cũng như tỉ lệ $\\hat{p}$) bằng phân phối Chuẩn chỉ đủ mượt và không bị lệch biên khi cả số lượng thành công lẫn số lượng thất bại đều đủ lớn. Quy tắc thực hành chuẩn là kiểm tra $n\\hat{p} \\geq 10$ VÀ $n(1-\\hat{p}) \\geq 10$.",
    "steps": [
      "Kiểm tra hai số đếm: số vi mạch đạt là $n\\hat{p} = 80 \\geq 10$, và số vi mạch trượt là $n(1-\\hat{p}) = 20 \\geq 10$.",
      "Ngoài ra các vi mạch được kiểm tra độc lập nên thỏa mãn điều kiện sử dụng xấp xỉ chuẩn Wald.",
      "Đáp án đúng là \"Có, 80 đạt và 20 trượt\". Các bẫy sai: không cần $n \\geq 1000$; dù $p$ càng gần $0{,}5$ thì phân phối càng đối xứng, ta không bắt buộc $p = 0{,}5$ miễn là cả $n\\hat{p} \\ge 10$ và $n(1-\\hat{p}) \\ge 10$; và chỉ cần \"$n$ dương\" là sai hoàn toàn nếu số trượt chỉ là 1 hay 2."
    ]
  },
  "9.10": {
    "principle": "Trong công thức khoảng tin cậy Wald $\\hat{p} \\pm z^* \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$, biểu thức `np.sqrt(p*(1-p)/n)` chính là thành phần sai số chuẩn ước lượng — chưa hề nhân với mốc tới hạn $z^*$ hay cộng trừ vào $\\hat{p}$.",
    "steps": [
      [
        "Đối chiếu trực tiếp mã nguồn với công thức toán:",
        "\\operatorname{np.sqrt}(p(1-p)/n) = \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}} = \\operatorname{SE}"
      ],
      "Với $p = 0.8, n = 100$, lệnh này trả về $0.04$ (chính là kết quả câu 9.7).",
      "Đáp án đúng là \"Sai số chuẩn\". Bẫy sai: bỏ `np.sqrt` cho phương sai ước lượng của $\\hat{p}$ ($\\mathrm{SE}^2 = \\frac{\\hat{p}(1-\\hat{p})}{n}$), không phải phương sai mẫu của dữ liệu; \"Biên 95%\" phải nhân thêm `1.96`; \"Cận trên\" phải viết `p + 1.96 * se`."
    ]
  },
  "9.11": {
    "principle": "Với mọi khoảng tin cậy đối xứng dạng $\\bar{x} \\pm E$, tâm của khoảng luôn là trung bình cộng hai đầu mút và trùng khớp với ước lượng điểm $\\bar{x}$.",
    "steps": [
      [
        "Tính trung bình cộng hai cận 128 và 147:",
        "\\bar{x} = \\frac{128 + 147}{2} = \\frac{275}{2} = 137.5\\text{ phút}"
      ]
    ]
  },
  "9.12": {
    "principle": "Biên sai số $E$ bằng nửa độ rộng của khoảng tin cậy đối xứng, đo độ bất định tối đa từ tâm khoảng tới mỗi cận.",
    "steps": [
      [
        "Tính độ rộng khoảng:",
        "w = 147 - 128 = 19\\text{ phút}"
      ],
      [
        "Chia đôi để thu biên sai số:",
        "E = \\frac{19}{2} = 9.5\\text{ phút}"
      ]
    ]
  },
  "9.13": {
    "principle": "Vì biên sai số tỉ lệ thuận với sai số chuẩn $E = z^* \\cdot \\frac{\\sigma}{\\sqrt{n}}$, nên $E$ tỉ lệ nghịch với căn bậc hai cỡ mẫu $\\sqrt{n}$. Muốn giảm biên sai số đi 1 nửa, ta phải tăng cỡ mẫu gấp $2^2 = 4$ lần (quy luật \"tốn gấp 4 dữ liệu để chính xác gấp 2\").",
    "steps": [
      [
        "Tính tỉ số cỡ mẫu mới so với cũ:",
        "\\frac{n_{\\text{mới}}}{n_{\\text{cũ}}} = \\frac{256}{64} = 4 \\implies \\sqrt{\\frac{n_{\\text{mới}}}{n_{\\text{cũ}}}} = \\sqrt{4} = 2"
      ],
      [
        "Khi giữ nguyên mốc tới hạn và độ phân tán, biên sai số mới giảm đi 2 lần:",
        "E_{\\text{mới}} = \\frac{E_{\\text{cũ}}}{2} = \\frac{9.5}{2} = 4.75\\text{ phút}"
      ]
    ]
  },
  "9.14": {
    "principle": "Trong thống kê tần suất (frequentist), tham số tổng thể $\\mu$ là một số CỐ ĐỊNH (chưa biết), còn chính KHOẢNG TIN CẬY mới là ngẫu nhiên vì nó thay đổi theo từng mẫu rút ra. Con số $95\\%$ là thuộc tính dài hạn của QUY TRÌNH xây dựng khoảng: nếu lặp lại việc lấy mẫu vô số lần, có $95\\%$ số khoảng tạo ra sẽ chứa $\\mu$.",
    "steps": [
      "Mỗi lần chọn 64 bệnh nhân mới, tâm $\\bar{x}$ và biên $E$ thay đổi tạo thành một khoảng khác nhau; khoảng 95% số khoảng đó trùm lên $\\mu$, khoảng 5% trượt ra ngoài.",
      "Đáp án đúng là \"Tỉ lệ khoảng chứa $\\mu$ khi lặp quy trình nhiều lần\".",
      "Các bẫy hiểu sai kinh điển: khoảng cho TRUNG BÌNH chứ không phải khoảng dự báo cho \"tỉ lệ bệnh nhân\"; trung bình mẫu $\\bar{x}$ chắc chắn nằm chính giữa khoảng (xác suất 100%, không phải 95%)."
    ]
  },
  "9.15": {
    "principle": "Mỗi phần tử trong mảng Boolean `cover` bằng `1` (`True`) nếu khoảng tin cậy ở lần mô phỏng đó chứa giá trị thật $\\mu$, và bằng `0` (`False`) nếu trượt. Lấy trung bình `cover.mean()` tính ra tỉ lệ bao phủ thực nghiệm trên toàn bộ các lần lặp mô phỏng.",
    "steps": [
      [
        "Viết công thức tính tỉ lệ bao phủ thực nghiệm từ $M$ lần mô phỏng:",
        "\\text{cover.mean()} = \\frac{\\text{số khoảng chứa } \\mu}{M}"
      ],
      "Với quy trình chuẩn mức tin cậy 95% (khi thỏa mãn các giả thiết), con số này sẽ dao động rất sát quanh $0.95$.",
      "Đáp án đúng là \"Tỉ lệ bao phủ thực nghiệm\"."
    ]
  },
  "10.1": {
    "principle": "Bootstrap mô phỏng lại việc lấy mẫu từ tổng thể bằng cách coi chính mẫu gốc cỡ $n$ là \"tổng thể xấp xỉ\", rồi rút $n$ lượt độc lập CÓ HOÀN LẠI. Khi rút $n$ lượt có thứ tự và có hoàn lại từ $n$ vị trí phân biệt, mỗi lượt đều có đúng $n$ lựa chọn độc lập nên theo quy tắc nhân có $n^n$ dãy.",
    "steps": [
      [
        "Mẫu gốc có $n = 4$ vị trí phân biệt (giá trị 8, 10, 12, 14). Mỗi trong 4 lượt rút có hoàn lại đều có 4 lựa chọn:",
        "4 \\times 4 \\times 4 \\times 4 = 4^4 = 256"
      ]
    ]
  },
  "10.2": {
    "principle": "Trong lấy mẫu có hoàn lại, một vị trí gốc có thể xuất hiện nhiều lần trong cùng một mẫu bootstrap (ở đây vị trí 1 xuất hiện 2 lần, vị trí 2 vắng mặt). Thống kê bootstrap được tính giống hệt cách tính trên mẫu gốc.",
    "steps": [
      "Ánh xạ vị trí (đánh số từ 1) sang giá trị trong mẫu gốc `[8, 10, 12, 14]`: vị trí 1 → `8`, vị trí 1 → `8`, vị trí 3 → `12`, vị trí 4 → `14`.",
      [
        "Tính trung bình cộng của mẫu bootstrap `{8, 8, 12, 14}`:",
        "\\bar{x}^* = \\frac{8 + 8 + 12 + 14}{4} = \\frac{42}{4} = 10.5\\text{ giây}"
      ]
    ]
  },
  "10.3": {
    "principle": "Với mẫu bootstrap rút có hoàn lại cỡ $n$, mỗi lượt chọn đều né vị trí 1 với xác suất $\\frac{n-1}{n}$. Do $n$ lượt rút độc lập, xác suất để vị trí 1 hoàn toàn vắng mặt trong cả mẫu là $\\left(1 - \\frac{1}{n}\\right)^n$ — tiến về $e^{-1} \\approx 36.8\\%$ khi $n$ lớn (nền tảng của kỹ thuật out-of-bag).",
    "steps": [
      [
        "Với $n = 4$, xác suất mỗi lượt không trúng vị trí 1 là $\\frac{3}{4} = 0.75$.",
        "P(\\text{không xuất hiện ở 1 lượt}) = 1 - \\frac{1}{4} = \\frac{3}{4}"
      ],
      [
        "Nhân độc lập 4 lượt:",
        "P(\\text{vị trí 1 vắng mặt}) = \\left(\\frac{3}{4}\\right)^4 = \\frac{81}{256} = 0.31640625"
      ]
    ]
  },
  "10.4": {
    "principle": "Nếu rút đủ $n$ phần tử mà KHÔNG hoàn lại, mỗi mẫu mới chỉ là một hoán vị (đổi thứ tự) của đúng $n$ giá trị ban đầu. Với các thống kê bất biến theo thứ tự như trung bình, trung vị hay độ lệch chuẩn, mọi \"mẫu\" đều cho cùng một giá trị duy nhất và không tạo ra bất kỳ dao động nào để ước lượng sai số chuẩn.",
    "steps": [
      [
        "Tổng của 4 giá trị gốc là $8 + 10 + 12 + 14 = 44$. Với mọi hoán vị không hoàn lại, trung bình luôn cố định:",
        "\\bar{x} = \\frac{44}{4} = 11\\text{ giây}"
      ],
      "Chính vì vậy bootstrap BẮT BUỘC phải lấy mẫu CÓ HOÀN LẠI (để tái tạo sự biến thiên khi chọn mẫu từ tổng thể).",
      "Đáp án đúng là \"Trung bình luôn bằng 11\"."
    ]
  },
  "10.5": {
    "principle": "Hàm `rng.choice(x, size, replace=True)` rút ngẫu nhiên `size` phần tử từ mảng `x` với cờ `replace=True` (có hoàn lại). Gọi một lần với `size=len(x)=4` tạo ra đúng MỘT mẫu bootstrap mới cùng kích thước với mẫu gốc.",
    "steps": [
      "Tham số `x` là mảng mẫu gốc cỡ 4; `4` là cỡ mẫu bootstrap; `replace=True` bật chế độ có hoàn lại.",
      "Kết quả trả về là một mảng 4 phần tử — chính là **\"Một mẫu bootstrap\"** (chưa lấy `.mean()`, nên chưa phải là trung bình bootstrap).",
      "Các bẫy sai: muốn \"Bốn trung bình bootstrap\" phải lặp 4 lần và lấy `.mean()` mỗi lần; \"Một hoán vị bắt buộc\" là `replace=False`."
    ]
  },
  "10.6": {
    "principle": "Sai số chuẩn (SE) theo định nghĩa chính là độ lệch chuẩn của phân phối chọn mẫu của một thống kê. Trong phương pháp bootstrap, phân phối thực nghiệm của hàng nghìn trung bình bootstrap $\\bar{x}^*$ đóng vai trò xấp xỉ trực tiếp cho phân phối chọn mẫu đó, nên ta lấy thẳng SD của chúng làm SE bootstrap.",
    "steps": [
      [
        "Ký hiệu $B$ là số lượt lặp bootstrap, công thức SE bootstrap là độ lệch chuẩn của các trung bình $\\bar{x}^*_1, \\dots, \\bar{x}^*_B$:",
        "\\operatorname{SE}_{\\text{boot}} = \\operatorname{SD}(\\bar{x}^*_1, \\dots, \\bar{x}^*_B) = 8.2\\text{ giờ}"
      ],
      "Không chia thêm cho $\\sqrt{80}$ nữa, vì mỗi trung bình bootstrap vốn đã được tính trên mẫu cỡ 80 rồi."
    ]
  },
  "10.7": {
    "principle": "Khoảng tin cậy phân vị (percentile) bootstrap mức $95\\%$ lấy trực tiếp mốc phân vị $2.5\\%$ và $97.5\\%$ của phân phối các trung bình bootstrap. Cách này giữ lại đúng $95\\%$ khối lượng ở giữa ($2.5\\%$ mỗi đuôi) và không đòi hỏi phân phối phải đối xứng như khoảng chuẩn $z$.",
    "steps": [
      [
        "Chia đều $5\\%$ ngoài khoảng cho hai đuôi trái và phải ($2.5\\%$ mỗi đuôi):",
        "\\text{CI}_{95\\%}^{\\text{pct}} = \\left[q_{0.025}(\\bar{x}^*), \\; q_{0.975}(\\bar{x}^*)\\right] = [396.5, \\; 428.7]\\text{ giờ}"
      ],
      "Đáp án đúng là \"396,5 đến 428,7\". Bẫy sai: \"403,8 đến 420,2\" là $412 \\pm 1\\cdot 8.2$ (chỉ ứng với ~68%, không phải 95%); hai khoảng còn lại chỉ lấy một nửa."
    ]
  },
  "10.8": {
    "principle": "Khác với khoảng phân vị, khoảng tin cậy đối xứng theo SE bootstrap (normal/SE interval) có dạng $\\bar{x} \\pm z^* \\cdot \\operatorname{SE}_{\\text{boot}}$, sử dụng trung bình mẫu gốc làm tâm và cộng trừ biên sai số.",
    "steps": [
      [
        "Tính biên sai số với mốc $z^* = 2$ và $\\operatorname{SE}_{\\text{boot}} = 8.2$:",
        "E = 2 \\times 8.2 = 16.4\\text{ giờ}"
      ],
      [
        "Trừ biên sai số khỏi trung bình mẫu gốc $\\bar{x} = 412$ để tìm cận dưới:",
        "\\bar{x} - E = 412 - 16.4 = 395.6\\text{ giờ}"
      ]
    ]
  },
  "10.9": {
    "principle": "Phải phân biệt rạch ròi hai nguồn sai số: (1) sai số chọn mẫu gốc (do cỡ mẫu thật $n$ nhỏ hay chọn mẫu thiên lệch), và (2) sai số mô phỏng Monte Carlo (do số lượt rút lại $B$ hữu hạn). Tăng $B$ chỉ giúp xấp xỉ phân phối bootstrap trên cùng mẫu gốc mượt hơn, chứ KHÔNG thể bổ sung thông tin thật mới.",
    "steps": [
      "Khi tăng $B$ (ví dụ từ $500$ lên $10000$), các ước lượng SE và phân vị $2.5\\%, 97.5\\%$ ổn định hơn giữa các lần chạy code (đáp án đúng: \"Giảm dao động do mô phỏng\").",
      "Các bẫy sai: bootstrap không tạo thêm pin thật ($n$ giữ nguyên), không thể sửa mẫu gốc đã bị thiên lệch, và SE luôn hội tụ về độ lệch chuẩn thực của phân phối bootstrap (khác 0), không hề về 0."
    ]
  },
  "10.10": {
    "principle": "Hàm `np.quantile(m, q)` nhận tham số xác suất `q` nằm trong đoạn $[0, 1]$ (khác `np.percentile` nhận $0$ đến $100$). Để lấy khoảng tin cậy phân vị $95\\%$ hai phía, ta cắt đều $2.5\\%$ ở đuôi trái ($0.025$) và $2.5\\%$ ở đuôi phải ($1 - 0.025 = 0.975$).",
    "steps": [
      "Hai mốc phân vị cần truyền vào là `[.025, .975]` — ở giữa chứa đúng $0.975 - 0.025 = 0.95 = 95\\%$.",
      "Đáp án đúng là `np.quantile(m,[.025,.975])`.",
      "Các bẫy sai: `np.quantile(m,[.05,.95])` chỉ bao giữa $90\\%$; `np.mean(m)` chỉ cho tâm trung bình; `np.std(m)` chỉ cho SE bootstrap."
    ]
  },
  "10.11": {
    "principle": "Trong kiểm định giả thuyết, giả thuyết không $H_0$ luôn chứa dấu bằng (mốc tham chiếu $p = 0.30$), còn đối thuyết $H_1$ phản ánh đúng mệnh đề nghiên cứu cần tìm bằng chứng xác nhận. Vì đề bài muốn kiểm tra \"giảm so với 30%\", đây là kiểm định một phía bên trái ($p < 0.30$).",
    "steps": [
      "Xác định cặp giả thuyết đặt trước khi nhìn số lỗi quan sát:",
      [
        "Giả thuyết không $H_0$ giữ nguyên mốc chuẩn; đối thuyết $H_1$ đặt theo hướng \"giảm\":",
        "H_0: p = 0.30, \\qquad H_1: p < 0.30"
      ],
      "Đáp án đúng là \"$p < 0.30$\". Các bẫy sai: \"$p > 0.30$\" là tăng (đuôi phải); \"$p = 0.30$\" là $H_0$; \"$p \\neq 0.30$\" là kiểm định hai phía (chỉ dùng khi hỏi \"khác\" không định hướng trước)."
    ]
  },
  "10.12": {
    "principle": "Mọi tính toán trong kiểm định giả thuyết đều tạm giả sử $H_0$ ĐÚNG ($p = p_0 = 0.30$). Khi đó số lỗi $K$ tuân theo phân phối Nhị thức $\\text{Binomial}(n=20, p_0=0.30)$, nên kỳ vọng dưới $H_0$ là $np_0$.",
    "steps": [
      [
        "Tính kỳ vọng của phân phối Nhị thức dưới giả thuyết $H_0: p = 0.30$:",
        "E_0[K] = n p_0 = 20 \\times 0.30 = 6\\text{ lỗi}"
      ],
      "Ta quan sát được 4 lỗi — thấp hơn mức kỳ vọng 6 lỗi, nhưng phải kiểm định xem mức lệch này có đủ hiếm để bác bỏ ngẫu nhiên hay không."
    ]
  },
  "10.13": {
    "principle": "Giá trị $p$ (`p-value`) là xác suất — NẾU $H_0$ ĐÚNG — quan sát được kết quả cực đoan ít nhất bằng mẫu thực tế theo hướng $H_1$. Nó KHÔNG phải là xác suất $H_0$ đúng. Khi `p-value > α`, kết quả hoàn toàn có thể xảy ra do ngẫu nhiên nên ta chưa bác bỏ $H_0$ (nhưng cũng KHÔNG khẳng định $H_0$ đúng).",
    "steps": [
      [
        "So sánh `p-value` với mức ý nghĩa $\\alpha = 0.05$:",
        "p\\text{-value} = P_0(K \\leq 4) = 0.238 > 0.05 = \\alpha"
      ],
      "Đáp án đúng là **\"Chưa bác bỏ $H_0$\"** (với 23.8% khả năng ra từ 4 lỗi trở xuống ngay cả khi tỉ lệ lỗi vẫn là 30%, chưa có bằng chứng thuyết phục rằng tỉ lệ đã giảm).",
      "Bẫy sai: không bao giờ kết luận \"Khẳng định $p$ bằng 0,20\" (chỉ là tỉ lệ mẫu) hay \"Khẳng định không thể giảm\" (chưa đủ bằng chứng bác bỏ không đồng nghĩa chứng minh $H_0$ đúng)."
    ]
  },
  "10.14": {
    "principle": "Khi kiểm định tỉ lệ bằng xấp xỉ chuẩn, điều kiện cần kiểm tra dưới $H_0$ là cả số thành công kỳ vọng $np_0 \\geq 10$ VÀ số thất bại kỳ vọng $n(1-p_0) \\geq 10$. Nếu vi phạm, phân phối Nhị thức còn rời rạc và lệch nên phải dùng kiểm định Nhị thức chính xác để tránh sai lệch giá trị $p$.",
    "steps": [
      [
        "Kiểm tra hai giá trị kỳ vọng dưới $H_0$ ($n=20, p_0=0.30$):",
        "n p_0 = 20 \\times 0.30 = 6 < 10, \\qquad n(1 - p_0) = 20 \\times 0.70 = 14 \\geq 10"
      ],
      "Vì điều kiện $np_0 \\geq 10$ bị vi phạm (chỉ đạt 6), xấp xỉ chuẩn không đáng tin cậy — do đó ưu tiên kiểm định nhị thức chính xác.",
      "Đáp án đúng là \"Số lỗi kỳ vọng chỉ là 6\". Các bẫy sai: $p_0$ khác 0 hay 20 quan sát độc lập đều bình thường, và đuôi trái hoàn toàn dùng được chuẩn nếu $np_0, n(1-p_0) \\geq 10$."
    ]
  },
  "10.15": {
    "principle": "Đối với kiểm định đuôi trái ($H_1: p < 0.30$) và số lỗi quan sát là $k = 4$, định nghĩa giá trị $p$ là xác suất tích lũy từ $0$ đến $k$ (BAO GỒM cả chính giá trị quan sát $4$): $P_0(K \\leq 4)$. Hàm `binom.cdf(k, n, p)` tính đúng tổng này.",
    "steps": [
      [
        "Áp dụng định nghĩa `p-value` đuôi trái dưới $H_0: K \\sim \\text{Binomial}(20, 0.3)$:",
        "p\\text{-value} = P_0(K \\leq 4) = \\sum_{i=0}^{4} \\binom{20}{i} (0.3)^i (0.7)^{20-i} = \\operatorname{binom.cdf}(4, 20, 0.3)"
      ],
      "Đáp án đúng là `binom.cdf(4,20,.3)` ($\\approx 0.238$).",
      "Các bẫy sai: `binom.pmf(4,20,.3)` chỉ tính đúng tại $K=4$ (thiếu các kết quả cực đoan hơn $0,1,2,3$); `binom.sf(4,20,.3)` tính đuôi phải $P(K > 4)$; `binom.cdf(3,20,.3)` bỏ sót chính giá trị quan sát $K=4$."
    ]
  },
  "11.1": {
    "principle": "Khi đặt giả thuyết thống kê, mọi đại lượng (trung bình mẫu, mốc kiểm định $\\mu_0$, độ lệch chuẩn) phải cùng đơn vị đo để phép hiệu $(\\bar{x} - \\mu_0)$ có ý nghĩa. Đối thuyết $H_1$ luôn diễn tả điều ta muốn tìm bằng chứng ủng hộ — cụm \"vượt 6 phút\" là bất đẳng thức chặt về phía lớn hơn nên ứng với kiểm định đuôi phải.",
    "steps": [
      "Quy đổi mốc thời gian từ phút sang giây để đồng nhất với $\\bar{x} = 370$ giây và $s = 25$ giây:",
      [
        "Mốc H₀ theo giây:",
        "6 \\text{ phút} = 6 \\times 60 = 360 \\text{ giây}"
      ],
      "Lập cặp giả thuyết cho trung bình tổng thể μ (thời gian thoát trung bình):",
      [
        "Giả thuyết không và đối thuyết:",
        "H_0: \\mu = 360 \\quad \\text{vs.} \\quad H_1: \\mu > 360"
      ],
      "Phân tích bẫy phương án sai: μ < 360 là kiểm định đuôi trái (ngược chiều \"vượt\"); μ = 360 là giả thuyết không H₀ chứ không phải đối thuyết; μ > 6 sai đơn vị vì so sánh giây với phút."
    ]
  },
  "11.2": {
    "principle": "Vì chưa biết độ lệch chuẩn tổng thể $\\sigma$ mà phải ước lượng bằng $s$ từ mẫu, ta dùng kiểm định $t$ một mẫu với sai số chuẩn của $\\bar{x}$ là $\\mathrm{SE} = \\dfrac{s}{\\sqrt{n}}$ (từ $\\mathrm{Var}(\\bar{x}) = \\dfrac{\\sigma^2}{n}$). Chia độ lệch $(\\bar{x} - \\mu_0)$ cho $\\mathrm{SE}$ giúp quy về thang không đơn vị đo xem mẫu cách $H_0$ bao nhiêu \"sai số chuẩn\".",
    "steps": [
      "Xác định dữ kiện: $\\bar{x} = 370$ giây, $\\mu_0 = 360$ giây, $s = 25$ giây, cỡ mẫu $n = 25$ (bậc tự do $\\mathrm{df} = n - 1 = 24$).",
      [
        "Tính sai số chuẩn của trung bình mẫu:",
        "\\mathrm{SE} = \\frac{s}{\\sqrt{n}} = \\frac{25}{\\sqrt{25}} = \\frac{25}{5} = 5 \\text{ giây}"
      ],
      [
        "Tính thống kê kiểm định t:",
        "t = \\frac{\\bar{x} - \\mu_0}{\\mathrm{SE}} = \\frac{370 - 360}{5} = \\frac{10}{5} = 2"
      ],
      "Ý nghĩa: trung bình mẫu 370 giây cao hơn mốc 360 giây đúng 2 sai số chuẩn. Vì phải ước lượng σ bằng s, phân phối tham chiếu là t₂₄ (đuôi dày hơn chuẩn tắc N(0,1)) chứ không phải z."
    ]
  },
  "11.3": {
    "principle": "Ở cùng mức ý nghĩa α = 5%, kiểm định một phía dồn toàn bộ vùng bác bỏ 5% vào một đuôi nên mốc tới hạn nhỏ hơn (1,711). Kiểm định hai phía phải chia đôi α thành 2,5% mỗi đuôi nên mốc tới hạn ở mỗi bên bị đẩy ra xa hơn (2,064), đòi hỏi bằng chứng mạnh hơn mới bác bỏ được H₀.",
    "steps": [
      "Ta có thống kê quan sát từ câu trước: t = 2 (nằm ở phía phải vì 370 > 360) với df = 24.",
      [
        "So sánh với mốc một phía phải (α = 0,05 dồn hết vào đuôi phải):",
        "t = 2 > t_{0{,}05;\\,24} = 1{,}711 \\implies \\text{Bác bỏ } H_0"
      ],
      [
        "So sánh với mốc hai phía (α/2 = 0,025 mỗi đuôi):",
        "|t| = 2 < t_{0{,}025;\\,24} = 2{,}064 \\implies \\text{Chưa bác bỏ } H_0"
      ],
      "Phân tích bẫy phương án sai: t = 2 lọt vào đúng khoảng (1,711; 2,064) nên chỉ bác bỏ khi chọn phía phải từ đầu; không thể bác bỏ hai phía vì 2 < 2,064, cũng không phải \"không trường hợp nào\" vì 2 > 1,711."
    ]
  },
  "11.4": {
    "principle": "Mức ý nghĩa $\\alpha$ là xác suất sai loại I (bác bỏ nhầm $H_0$ khi $H_0$ đúng) được đảm bảo khi quy tắc quyết định cố định trước khi nhìn dữ liệu. Nếu xem dữ liệu thấy $\\bar{x} > \\mu_0$ rồi mới chọn kiểm định đuôi phải để \"dễ\" đạt $p < 0{,}05$, thực chất ta đang cho phép bác bỏ ở cả hai phía với mốc một phía — làm $\\alpha$ thực tế phình gấp đôi (lên tới 10%).",
    "steps": [
      "Quy trình kiểm định hợp lệ yêu cầu chốt H₁ (một phía hay hai phía) dựa thuần túy trên câu hỏi nghiên cứu trước khi quan sát mẫu.",
      [
        "Khi lén chọn đuôi có lợi sau khi thấy dấu của t:",
        "P(\\text{bác bỏ nhầm}) = P(t > t_{\\alpha}) + P(t < -t_{\\alpha}) = 2\\alpha > \\alpha"
      ],
      "Ví dụ với α = 0,05 và df = 24: mốc 1,711 nếu dùng hai chiều theo dấu dữ liệu sẽ làm xác suất sai loại I tăng từ 5% lên 10%.",
      "Phân tích bẫy phương án sai: chọn phía trước không làm s giảm về 0, không thay đổi cỡ mẫu n, và không đảm bảo t luôn dương (t vẫn là biến ngẫu nhiên theo mẫu)."
    ]
  },
  "11.5": {
    "principle": "Giá trị $p$ (p-value) là xác suất thu được thống kê cực đoan ít nhất bằng giá trị quan sát khi $H_0$ đúng. Với đối thuyết đuôi phải $\\mu > 360$ và phân phối $t$ có $\\mathrm{df} = n - 1 = 24$ (mất 1 bậc tự do vì đã dùng $\\bar{x}$ để ước lượng $\\mu$ khi tính $s$), ta cần diện tích $P(T_{24} \\ge 2)$, tương ứng hàm survival function `t.sf(2, 24)`.",
    "steps": [
      [
        "Xác định bậc tự do của phân phối t một mẫu:",
        "\\mathrm{df} = n - 1 = 25 - 1 = 24"
      ],
      [
        "Giá trị p phía phải cần tính:",
        "p = P(T_{24} \\ge 2) = 1 - F_{T_{24}}(2) = \\texttt{t.sf(2, 24)}"
      ],
      "Liên hệ các hàm scipy.stats.t: t.sf(x, df) = 1 - t.cdf(x, df) trả thẳng xác suất đuôi phải và chính xác hơn về số học khi đuôi rất nhỏ.",
      "Phân tích bẫy phương án sai: t.cdf(2, 24) là đuôi trái P(T₂₄ ≤ 2); t.sf(2, 25) sai bậc tự do vì quên trừ 1; 2*t.sf(2, 24) là p-value hai phía chứ không phải phía phải."
    ]
  },
  "11.6": {
    "principle": "Tỉ lệ mẫu $\\hat{p}$ là ước lượng điểm không chệch cho tỉ lệ tổng thể $p$, bằng số quan sát \"thành công\" chia cho tổng cỡ mẫu $n$.",
    "steps": [
      "Xác định số khách thích công thức mới: x = 300 và tổng số khách độc lập: n = 1000.",
      [
        "Tính tỉ lệ mẫu:",
        "\\hat{p} = \\frac{x}{n} = \\frac{300}{1000} = 0{,}30"
      ],
      "Ghi chú: 0,30 (tức 30%) là tỉ lệ quan sát trong mẫu, cao hơn mốc H₀ là p₀ = 0,24 một khoảng 0,06 (6 điểm phần trăm)."
    ]
  },
  "11.7": {
    "principle": "Nếu mỗi khách độc lập có cùng xác suất thích p₀ = 0,24 dưới giả thuyết không H₀, số khách thích tuân theo phân phối nhị thức Binomial(n, p₀). Kỳ vọng của phân phối nhị thức là E[X] = n·p₀.",
    "steps": [
      "Dưới H₀: p = p₀ = 0,24 với cỡ mẫu n = 1000.",
      [
        "Tính số khách kỳ vọng thích sản phẩm:",
        "E[X \\mid H_0] = n \\cdot p_0 = 1000 \\times 0{,}24 = 240"
      ],
      "Kiểm tra điều kiện xấp xỉ chuẩn: n·p₀ = 240 ≥ 10 và n·(1 − p₀) = 1000 × 0,76 = 760 ≥ 10 đều thỏa mãn tốt, nên dùng phân phối chuẩn (z-test) là hợp lệ."
    ]
  },
  "11.8": {
    "principle": "Thống kê $z$ đo khoảng cách giữa tỉ lệ mẫu $\\hat{p}$ và giá trị giả thuyết $p_0$ theo đơn vị sai số chuẩn $\\mathrm{SE}_0$ dưới $H_0$. Việc dùng $p_0$ (thay vì $\\hat{p}$) ở mẫu số là bắt buộc vì phân phối chuẩn tắc của $z$ được xây dựng trên giả định $H_0$ đang đúng.",
    "steps": [
      [
        "Hiệu tỉ lệ giữa mẫu và mốc $H_0$:",
        "\\hat{p} - p_0 = 0{,}30 - 0{,}24 = 0{,}06"
      ],
      "Sai số chuẩn dưới $H_0$ được đề bài cho là $\\mathrm{SE}_0 \\approx 0{,}0135$ (tính chính xác từ $\\sqrt{\\dfrac{0{,}24 \\times 0{,}76}{1000}} \\approx 0{,}013506$).",
      [
        "Tính thống kê z:",
        "z = \\frac{\\hat{p} - p_0}{\\mathrm{SE}_0} = \\frac{0{,}06}{0{,}0135} = \\frac{40}{9} \\approx 4{,}4444"
      ],
      "Ý nghĩa: tỉ lệ mẫu nằm cách xa mốc 24% hơn 4,4 sai số chuẩn về phía phải — một kết quả cực kỳ khó xảy ra ngẫu nhiên nếu p thực sự bằng 0,24."
    ]
  },
  "11.9": {
    "principle": "Vì $z \\approx 4{,}44$ vượt xa mốc tới hạn đuôi phải 5% là $z_{0{,}05} = 1{,}645$ (tức $\\text{p-value} \\le \\alpha$), ta bác bỏ $H_0$ và kết luận có bằng chứng thống kê cho $H_1$ ($p > 0{,}24$). Tuy nhiên bác bỏ $H_0$ không chứng minh tỉ lệ tổng thể chính xác bằng 30% ($\\hat{p}$ chỉ là ước lượng điểm có sai số mẫu).",
    "steps": [
      [
        "So sánh thống kê quan sát với mốc tới hạn phải ở mức α = 0,05:",
        "z \\approx 4{,}44 > z_{0{,}05} = 1{,}645 \\implies \\text{Bác bỏ } H_0: p = 0{,}24"
      ],
      "Kết luận đúng theo đối thuyết H₁: có bằng chứng mạnh cho thấy tỉ lệ khách thích công thức mới vượt mốc cố định 24%.",
      "Phân tích bẫy phương án sai: \"chứng minh $p$ bằng 30%\" nhầm ước lượng mẫu $\\hat{p}$ thành tham số tổng thể $p$; \"không bác bỏ $H_0$\" và \"chắc chắn dưới 24%\" ngược hoàn toàn với dấu $z$ dương rất lớn."
    ]
  },
  "11.10": {
    "principle": "Trong kiểm định giả thuyết cho một tỉ lệ, phương sai của $\\hat{p}$ phải được tính tại giá trị tham số giả định $p_0$ dưới $H_0$: $\\mathrm{Var}(\\hat{p} \\mid H_0) = \\dfrac{p_0(1 - p_0)}{n}$. Lấy căn bậc hai ta được sai số chuẩn $\\mathrm{SE}_0$.",
    "steps": [
      [
        "Công thức sai số chuẩn dưới H₀:",
        "\\mathrm{SE}_0 = \\sqrt{\\frac{p_0(1 - p_0)}{n}}"
      ],
      [
        "Thay p₀ = 0,24, 1 − p₀ = 0,76 và n = 1000:",
        "\\mathrm{SE}_0 = \\sqrt{\\frac{0{,}24 \\times 0{,}76}{1000}} \\leftrightarrow \\texttt{np.sqrt(.24*.76/1000)}"
      ],
      "Phân tích bẫy phương án sai: `np.sqrt(.3*.7/1000)` dùng $\\hat{p} = 0{,}30$ (chỉ hợp với khoảng tin cậy, không dùng cho kiểm định giả thuyết); `.24*.76` quên chia $n$ và quên lấy căn; `np.sqrt(300)` là sai số chuẩn xấp xỉ của số đếm Poisson, không phải tỉ lệ."
    ]
  },
  "11.11": {
    "principle": "Sai lầm loại I xảy ra khi H₀ thực sự đúng (ở đây μ = 150°F) nhưng quy tắc kiểm định vẫn bác bỏ H₀ (phát báo động nhầm). Xác suất sai loại I được ký hiệu là α.",
    "steps": [
      "Xác định trạng thái H₀ đúng: nhiệt độ thực tế đúng ngưỡng μ = 150°F.",
      "Đọc trực tiếp tỉ lệ báo động khi μ = 150°F từ đề bài: 5%.",
      [
        "Đổi sang xác suất thập phân:",
        "\\alpha = P(\\text{báo động} \\mid \\mu = 150) = 5\\% = 0{,}05"
      ],
      "Ghi nhớ: α được kiểm soát cố định theo thiết kế kiểm định (thường đặt 0,05 hoặc 0,01) để hạn chế báo động giả."
    ]
  },
  "11.12": {
    "principle": "Sai lầm loại II (β) xảy ra khi H₀ sai (nước thực sự quá nóng, μ = 155°F) nhưng kiểm định lại không bác bỏ H₀ (không báo động, bỏ sót vi phạm). Vì khi μ = 155°F chỉ có hai khả năng đối lập là báo động (lực kiểm định 1 − β) hoặc không báo động (β), tổng xác suất của chúng luôn bằng 1.",
    "steps": [
      "Tại μ = 155°F (H₀ sai), tỉ lệ báo động (lực kiểm định) là 1 − β = 80% = 0,80.",
      [
        "Tính xác suất sai loại II:",
        "\\beta = 1 - \\text{Lực} = 1 - 0{,}80 = 0{,}20"
      ],
      "Đánh đổi α–β: nếu hạ α để bớt báo động giả khi μ = 150°F (dịch ngưỡng báo động lên cao hơn), khả năng bỏ sót β khi μ = 155°F sẽ tăng lên (trừ khi tăng cỡ mẫu n)."
    ]
  },
  "11.13": {
    "principle": "Lực kiểm định (power = 1 − β) là xác suất phát hiện đúng một hiệu ứng thực sự tồn tại — tức bác bỏ H₀ khi H₁ đúng. Ở đây μ = 155°F > 150°F nên lực kiểm định chính là xác suất hệ thống báo động tại 155°F.",
    "steps": [
      "Trạng thái thực tế thỏa H₁: μ = 155°F (vượt ngưỡng an toàn 150°F).",
      [
        "Đọc tỉ lệ báo động đúng tại 155°F:",
        "\\text{Power}(155) = 1 - \\beta = P(\\text{báo động} \\mid \\mu = 155) = 80\\% = 0{,}80"
      ],
      "Liên hệ: lực 0,80 là mức chuẩn phổ biến trong thiết kế thí nghiệm; muốn tăng lực hơn nữa ta có thể tăng cỡ mẫu n hoặc chấp nhận α cao hơn."
    ]
  },
  "11.14": {
    "principle": "Phân biệt hai loại sai lầm luôn dựa vào \"trạng thái thật\" và \"quyết định\": loại I là báo động giả (bác bỏ H₀ khi H₀ đúng), còn loại II là bỏ sót (không bác bỏ H₀ khi H₀ sai).",
    "steps": [
      "Ở bài này, H₀: μ = 150°F (an toàn) và H₁: μ > 150°F (nước quá nóng).",
      "Sai loại II = không bác bỏ H₀ (không báo động) trong khi H₁ đúng (nước thực sự quá nóng) → tức \"bỏ sót khi nước quá nóng\".",
      "Phân tích bẫy phương án sai: \"báo khi đúng ngưỡng\" là sai loại I (α); \"phát hiện đúng vi phạm\" là lực kiểm định (1 − β); \"đo nhiệt độ hai lần\" không liên quan đến khái niệm sai lầm kiểm định."
    ]
  },
  "11.15": {
    "principle": "Trong NumPy, mảng Boolean alarm có True (1) khi báo động và False (0) khi không báo động. Toán tử đảo bit ~ biến False thành True, nên (~alarm).mean() tính tỉ lệ lần KHÔNG báo động trên tổng số mô phỏng tại μ = 155°F — chính là ước lượng Monte Carlo cho β tại 155°F.",
    "steps": [
      "Mảng alarm được mô phỏng dưới điều kiện μ = 155°F (H₀ sai), nên alarm.mean() ≈ P(báo động | μ = 155) = lực kiểm định (1 − β).",
      [
        "Đảo mảng rồi lấy trung bình:",
        "\\texttt{(\\textasciitilde alarm).mean()} \\approx P(\\text{không báo động} \\mid \\mu = 155) = \\beta(155)"
      ],
      "Phân tích bẫy phương án sai: α phải mô phỏng tại μ = 150°F chứ không phải 155°F; lực kiểm định là alarm.mean() (không có dấu ~); trung bình Boolean luôn là một tỉ lệ ∈ [0, 1], không phải nhiệt độ."
    ]
  },
  "12.1": {
    "principle": "Trong khung kết quả tiềm năng (Neyman–Rubin), mỗi cá thể i có hai kết quả tiềm năng: Yᵢ(1) nếu nhận can thiệp (mới) và Yᵢ(0) nếu không nhận (cũ). Tác động nhân quả cá thể là hiệu của hai trạng thái này trên cùng một người: τᵢ = Yᵢ(1) − Yᵢ(0).",
    "steps": [
      "Đọc cặp điểm (mới, cũ) = (Yᵢ(1), Yᵢ(0)) = (71, 75).",
      [
        "Tính tác động cá thể:",
        "\\tau_i = Y_i(1) - Y_i(0) = 71 - 75 = -4"
      ],
      "Ý nghĩa: nếu người này dùng phương pháp mới thì điểm thấp hơn phương pháp cũ 4 điểm (tác động âm). Trong thực tế ta chỉ quan sát được một trong hai giá trị (vấn đề cơ bản của suy luận nhân quả)."
    ]
  },
  "12.2": {
    "principle": "ATE (Average Treatment Effect) là trung bình tác động nhân quả cá thể trên toàn bộ quần thể. Nếu biết cả hai kết quả tiềm năng của từng người, ATE là trung bình cộng đơn giản của mọi τᵢ — cũng tương đương trung bình có trọng số ATE = p·ATT + (1 − p)·ATC.",
    "steps": [
      [
        "Tính tác động cá thể τᵢ = Yᵢ(1) − Yᵢ(0) cho cả 4 người:",
        "72 - 70 = 2,\\quad 75 - 72 = 3,\\quad 71 - 75 = -4,\\quad 74 - 80 = -6"
      ],
      [
        "Tính trung bình trên toàn bộ 4 người:",
        "\\mathrm{ATE} = \\frac{2 + 3 + (-4) + (-6)}{4} = \\frac{-5}{4} = -1{,}25"
      ],
      [
        "Kiểm tra theo công thức liên hệ với ATT = 2,5 và ATC = −5 (mỗi nhóm chiếm 50%):",
        "\\mathrm{ATE} = 0{,}5 \\times 2{,}5 + 0{,}5 \\times (-5) = 1{,}25 - 2{,}5 = -1{,}25"
      ],
      "Chính vì mỗi người có tác động rất khác nhau (dương ở nhóm nhận, âm mạnh ở nhóm không nhận) nên ATE mang dấu âm dù nhóm nhận được hưởng lợi."
    ]
  },
  "12.3": {
    "principle": "ATT (Average Treatment Effect on the Treated) chỉ lấy trung bình tác động cá thể trên NHỮNG NGƯỜI THỰC SỰ NHẬN can thiệp (Z = 1), trả lời câu hỏi: \"Chương trình đã giúp ích bao nhiêu cho chính những người đã tham gia?\".",
    "steps": [
      "Nhóm nhận (Z = 1) gồm hai cặp (mới, cũ) là (72, 70) và (75, 72).",
      [
        "Tác động cá thể của từng người trong nhóm nhận:",
        "72 - 70 = 2, \\qquad 75 - 72 = 3"
      ],
      [
        "Lấy trung bình trong nhóm nhận:",
        "\\mathrm{ATT} = \\frac{2 + 3}{2} = \\frac{5}{2} = 2{,}5"
      ],
      "ATT dương (+2,5) nghĩa là phương pháp mới thực sự có lợi cho nhóm đã được chọn/tự chọn nhận nó."
    ]
  },
  "12.4": {
    "principle": "Vì ATE là trung bình có trọng số giữa ATT và ATC: ATE = p·ATT + (1 − p)·ATC (với p là tỉ lệ nhóm nhận). Do đó ATT > ATE xảy ra khi và chỉ khi nhóm không nhận có tác động trung bình ATC nhỏ hơn ATT (kéo trung bình chung xuống).",
    "steps": [
      [
        "Tính ATC trên nhóm không nhận (Z = 0):",
        "\\mathrm{ATC} = \\frac{(71 - 75) + (74 - 80)}{2} = \\frac{-4 + (-6)}{2} = \\frac{-10}{2} = -5"
      ],
      [
        "Đối chiếu mối quan hệ giữa ba đại lượng (p = 2/4 = 0,5):",
        "\\mathrm{ATE} = 0{,}5 \\cdot \\mathrm{ATT} + 0{,}5 \\cdot \\mathrm{ATC} = 0{,}5(2{,}5) + 0{,}5(-5) = -1{,}25 < 2{,}5 = \\mathrm{ATT}"
      ],
      "Phân tích bẫy phương án sai: ATT chỉ dùng 2 người nhóm nhận (không phải 4); ATE dùng cả 4 người (không bỏ nhóm nhận); hai nhóm ở đây đều có cỡ 2 (bằng nhau)."
    ]
  },
  "12.5": {
    "principle": "Mảng Boolean z == 0 lọc ra đúng các chỉ số của nhóm không nhận can thiệp (control). Lấy trung bình tác động cá thể d trên nhóm này cho ATC (Average Treatment Effect on the Controls).",
    "steps": [
      "Biểu thức d[z==0] giữ lại tác động cá thể của những người có z = 0: ở đây là [−4, −6].",
      [
        "Lấy trung bình trên nhóm không nhận:",
        "\\texttt{d[z==0].mean()} = \\frac{-4 + (-6)}{2} = -5 = \\mathrm{ATC}"
      ],
      "Phân tích bẫy phương án sai: ATT là d[z==1].mean(); ATE là d.mean() (lấy cả 4 phần tử); điểm quan sát trung bình là trung bình của Y chứ không phải hiệu tác động d."
    ]
  },
  "12.6": {
    "principle": "Giả định SUTVA (không can nhiễu giữa các đơn vị) yêu cầu kết quả tiềm năng của người i chỉ phụ thuộc vào can thiệp của chính người i, không phụ thuộc can thiệp của người khác. Nếu có hiệu ứng lan truyền từ hàng xóm, ký hiệu Yᵢ(1) và Yᵢ(0) không còn xác định duy nhất nữa.",
    "steps": [
      "Mô tả tình huống: kết quả của người i bị thay đổi theo can thiệp của hàng xóm (spillover/interference).",
      "Điều này vi phạm trực tiếp giả định \"Không can nhiễu giữa người\" (no interference, một phần của SUTVA).",
      "Phân tích bẫy phương án sai: chồng lấn (positivity) nói về xác suất nhận can thiệp ∈ (0, 1); phân phối chuẩn và cỡ mẫu bằng nhau là giả định suy diễn thống kê, không phải giả định định nghĩa kết quả tiềm năng."
    ]
  },
  "12.7": {
    "principle": "Giả định không nhiễu chưa đo (unconfoundedness / exchangeability) đòi hỏi mọi nguyên nhân chung ảnh hưởng cả việc nhận can thiệp lẫn kết quả đều phải được đo lường và kiểm soát. Nếu mức bệnh nền không được ghi nhận mà vừa khiến người bệnh chọn thuốc mới vừa làm kết quả nặng hơn, so sánh thô sẽ bị thiên lệch chọn lọc (selection bias).",
    "steps": [
      "Sơ đồ nhân quả bị hở đường nhiễu: Mức bệnh (không đo) → Chọn thuốc và Mức bệnh → Kết quả.",
      "Do không thể hiệu chỉnh theo biến chưa đo, giả định \"Không nhiễu chưa đo\" bị vi phạm trực tiếp.",
      "Phân tích bẫy phương án sai: chồng lấn liên quan tới việc có đủ người dùng cả hai thuốc trong từng tầng; phương sai bằng nhau và ngoại lai là vấn đề mô hình/suy diễn khác."
    ]
  },
  "12.8": {
    "principle": "Giả định chồng lấn (positivity / overlap) yêu cầu mọi nhóm con (tầng X) trong quần thể đều có xác suất dương vừa nhận can thiệp vừa không nhận can thiệp: 0 < P(Z = 1 | X) < 1. Khi một nhóm bị quy định cấm hoàn toàn thuốc mới, xác suất nhận thuốc mới ở nhóm đó bằng đúng 0.",
    "steps": [
      "Xác định ý nghĩa của quy định \"bị cấm dùng thuốc mới\": biến cố Z = 1 (nhận thuốc mới) là biến cố không thể xảy ra trong nhóm này.",
      [
        "Xác suất có điều kiện:",
        "P(Z = 1 \\mid X \\in \\text{nhóm bị cấm}) = 0"
      ],
      "Hệ quả: ta không có bất kỳ đối chứng nào để ước lượng Y(1) cho nhóm này từ dữ liệu (trừ khi ngoại suy bằng mô hình không thể kiểm chứng trực tiếp)."
    ]
  },
  "12.9": {
    "principle": "Tăng cỡ mẫu n chỉ làm giảm sai số ngẫu nhiên (phương sai ước lượng), không thể sửa lỗi cấu trúc trong cơ chế gán/chọn can thiệp. Nếu theo quy định xác suất P(Z = 1 | X) = 0 thì dù thu thêm hàng triệu người theo đúng quy định đó, số người nhận thuốc mới trong tầng ấy vẫn luôn là 0.",
    "steps": [
      [
        "Với mọi cỡ mẫu n hữu hạn khi quy định cấm còn giữ nguyên:",
        "P(\\text{có ít nhất 1 người nhận thuốc mới}) = 1 - (1 - 0)^n = 0"
      ],
      "Vì vậy câu trả lời là: \"Không, xác suất vẫn bằng 0\" — vi phạm chồng lấn mang tính cấu trúc (structural violation) không khắc phục được bằng cách tăng mẫu.",
      "Phân tích bẫy phương án sai: chia đôi mẫu chỉ làm nhỏ mẫu thêm; đo thêm kết quả Y không tạo ra biến thiên ở can thiệp Z."
    ]
  },
  "12.10": {
    "principle": "Biểu thức df.groupby(\"tang\").Z.mean() tính tỉ lệ mẫu nhận thuốc mới (vì Z ∈ {0, 1}) bên trong từng tầng. Giá trị 0 chỉ cho biết không quan sát thấy ai nhận thuốc trong mẫu hiện tại — đây có thể là vi phạm chồng lấn cấu trúc (bị cấm) hoặc chỉ là do mẫu nhỏ (random zero).",
    "steps": [
      "Giải mã lệnh Pandas: groupby(\"tang\") chia dữ liệu theo tầng, .Z.mean() tính trung bình của biến nhị phân Z (tức tỉ lệ Z = 1) trong từng tầng.",
      "Khi kết quả bằng 0: ta biết chắc chắn không ai TRONG MẪU ở tầng đó nhận thuốc mới.",
      "Phân tích bẫy phương án sai: chưa thể khẳng định \"chắc chắn bị cấm\" (vì nếu xác suất thật rất nhỏ, mẫu hữu hạn vẫn có thể rơi vào 0 người); lệnh này hoàn toàn không đo hiệu quả thuốc hay kiểm định hết nhiễu."
    ]
  },
  "12.11": {
    "principle": "Trong thiết kế bắt chéo (crossover / paired design), mỗi cá thể đóng vai trò làm nhóm chứng cho chính mình bằng cách trải qua cả hai điều kiện. Số cặp quan sát bằng đúng số cá thể độc lập (không nhân đôi thành 40 quan sát độc lập).",
    "steps": [
      "Có 20 vận động viên bơi lội, mỗi người bơi 2 lượt (1 lượt áo nano, 1 lượt áo thường).",
      "Hai lượt bơi của cùng một người được ghép lại thành 1 cặp quan sát → tổng cộng 20 cặp.",
      "Lợi ích lớn nhất: khi lấy hiệu dᵢ = Yᵢ(nano) − Yᵢ(thường), mọi đặc điểm cố định của từng người (thể lực, sải tay, kỹ thuật) đều bị triệt tiêu, giúp giảm mạnh phương sai ước lượng."
    ]
  },
  "12.12": {
    "principle": "Hiệu trong từng cặp luôn giữ cố định thứ tự trừ đã quy ước (nano trừ thường) cho mọi người để dấu phản ánh nhất quán điều kiện nào nhanh hơn (thời gian nhỏ hơn).",
    "steps": [
      "Người này mặc áo nano trước (lượt 1: 58 giây) rồi mặc áo thường sau (lượt 2: 60 giây).",
      [
        "Tính hiệu nano trừ thường:",
        "d_i = t_{\\text{nano}} - t_{\\text{thường}} = 58 - 60 = -2 \\text{ giây}"
      ],
      "Ý nghĩa: thời gian bơi với áo nano ngắn hơn áo thường 2 giây (bơi nhanh hơn)."
    ]
  },
  "12.13": {
    "principle": "Thiết kế bắt chéo hai chu kỳ cân bằng (AB/BA) chia đều số người tham gia vào hai thứ tự thực hiện khác nhau để triệt tiêu hiệu ứng thứ tự (order effect) khi so sánh tổng hợp hai điều kiện.",
    "steps": [
      "Có 20 người và 2 thứ tự mặc áo: (nano trước → thường sau) và (thường trước → nano sau).",
      [
        "Chia đều cho hai thứ tự:",
        "\\frac{20}{2} = 10 \\text{ người mỗi thứ tự}"
      ],
      "Nhờ cân bằng 10/10, nếu lượt 2 ai cũng mệt thêm (ví dụ chậm đi Δ giây), hiệu ứng mệt mỏi sẽ bù trừ nhau giữa hai nhánh thứ tự."
    ]
  },
  "12.14": {
    "principle": "Nếu tất cả mọi người đều mặc áo nano ở lượt 1 và áo thường ở lượt 2, tác động của áo bị trộn lẫn hoàn toàn (confounded) với hiệu ứng thứ tự như mệt mỏi ở lượt 2 hoặc quen đường bơi hơn ở lượt 2. Ngẫu nhiên hóa thứ tự phá vỡ mối liên hệ giữa loại áo và số thứ tự lượt bơi.",
    "steps": [
      "Trong thiết kế cố định (luôn nano trước): E[t₁ − t₂] = (tác động áo nano − tác động áo thường) + (hiệu ứng lượt 1 − lượt 2).",
      "Khi ngẫu nhiên hóa thứ tự AB/BA, một nửa bơi nano trước và một nửa bơi thường trước nên hiệu ứng mệt mỏi/làm quen trung bình sẽ triệt tiêu khi so sánh giữa hai áo.",
      "Phân tích bẫy phương án sai: ngẫu nhiên hóa thứ tự không làm tăng số người, không làm mọi kết quả bằng nhau, và không triệt tiêu hoàn toàn mọi biến động ngẫu nhiên."
    ]
  },
  "12.15": {
    "principle": "rng.permutation(ids) tạo một hoán vị ngẫu nhiên hoàn toàn của mảng ids (không lặp lại phần tử nào). Cắt lát [:10] lấy 10 phần tử đầu tiên của hoán vị đó, tương đương chọn mẫu ngẫu nhiên không hoàn lại (sampling without replacement) đúng 10 người.",
    "steps": [
      "ids gồm 20 mã khác nhau; rng.permutation(ids) xáo trộn thứ tự cả 20 mã mà không thay đổi tập phần tử.",
      "[:10] lấy 10 mã đầu tiên để gán vào thứ tự 1 (ví dụ: nano trước → thường sau); 10 mã còn lại [10:] tự động vào thứ tự 2.",
      "Phân tích bẫy phương án sai: có hoàn lại là rng.choice(..., replace=True); hàm permutation không sắp xếp tăng dần và không dựa trên tốc độ bơi."
    ]
  },
  "13.1": {
    "principle": "Gán ngẫu nhiên cân bằng hai nhóm (balanced randomization) chia tổng số đơn vị tham gia N thành hai nhóm có cỡ bằng nhau N/2 nhằm tối đa hóa lực thống kê (vì phương sai của hiệu hai trung bình σ²(1/n₁ + 1/n₂) đạt cực tiểu khi n₁ = n₂).",
    "steps": [
      "Tổng số tình nguyện viên được tuyển: N = 20.",
      [
        "Chia đều cho 2 nhóm (điều trị và đối chứng):",
        "n_1 = n_2 = \\frac{20}{2} = 10 \\text{ người mỗi nhóm}"
      ],
      "Lý do: khi cỡ mẫu hai nhóm bằng nhau, ước lượng hiệu trung bình đạt độ chính xác cao nhất với cùng tổng ngân sách 20 người."
    ]
  },
  "13.2": {
    "principle": "Ngẫu nhiên hóa ở khâu CHỌN MẪU (random sampling) giúp mẫu phản ánh đại diện tổng thể đích (giá trị ngoại suy / external validity). Vì không có can thiệp hay gán nhóm ngẫu nhiên, khảo sát quan sát không tự động suy ra được quan hệ nhân quả.",
    "steps": [
      "Đặc điểm thiết kế: chọn mẫu ngẫu nhiên toàn quốc (hỗ trợ suy rộng) nhưng KHÔNG can thiệp (không có random assignment).",
      "Điểm mạnh chính: mô tả trung thực đặc điểm của tổng thể đích (khi khung mẫu đầy đủ và tỉ lệ phản hồi tốt).",
      "Phân tích bẫy phương án sai: khảo sát thuần quan sát không xác định nhân quả, không loại được nhiễu chưa đo và không liên quan đến tuân thủ can thiệp."
    ]
  },
  "13.3": {
    "principle": "Hai loại ngẫu nhiên giải quyết hai mục tiêu khác nhau và độc lập nhau: (1) chọn mẫu ngẫu nhiên đảm bảo suy rộng ra tổng thể (external validity), và (2) gán nhóm ngẫu nhiên đảm bảo cân bằng các biến nhiễu theo kỳ vọng để suy luận nhân quả (internal validity).",
    "steps": [
      "Muốn suy rộng kết quả cho tổng thể đích → cần chọn mẫu ngẫu nhiên từ tổng thể đó.",
      "Muốn khẳng định nhân quả giữa can thiệp và kết quả → cần gán nhóm ngẫu nhiên cho các đơn vị đã chọn.",
      "Phân tích bẫy phương án sai: tự nguyện và tự chọn nhóm vi phạm cả hai; chỉ tăng cỡ mẫu không sửa được thiên lệch chọn lọc hay nhiễu; chỉ đo sau can thiệp không có đối chứng."
    ]
  },
  "13.4": {
    "principle": "Gán ngẫu nhiên chỉ cân bằng biến nhiễu BÊN TRONG nhóm những người đã tham gia (tính giá trị nội tại / internal validity). Nếu những người tham gia là tình nguyện viên (tự chọn vào nghiên cứu), đặc điểm của họ (tuổi, động lực, sức khỏe) có thể khác hẳn tổng thể chung nên không tự động suy rộng được.",
    "steps": [
      "Quá trình gồm 2 bước: Tổng thể → (Tự nguyện: không ngẫu nhiên) → Mẫu nghiên cứu → (Gán nhóm: ngẫu nhiên) → Hai nhóm.",
      "Bước 2 bảo vệ kết luận nhân quả trong mẫu tình nguyện, nhưng bước 1 không đại diện nên gây hạn chế khi suy rộng (generalizability).",
      "Phân tích bẫy phương án sai: thí nghiệm tình nguyện vẫn có nhóm chứng, vẫn có kết quả và hoàn toàn có thể chia hai nhóm bằng nhau."
    ]
  },
  "13.5": {
    "principle": "Vì danh sách ids là những người ĐÃ ĐƯỢC TUYỂN vào nghiên cứu (không phải toàn bộ tổng thể), việc hoán vị và lấy 10 người đầu để nhận điều trị chính là bước gán ngẫu nhiên (random assignment).",
    "steps": [
      "rng.permutation(ids)[:10] chọn 10 người ngẫu nhiên không lặp trong danh sách tham gia làm nhóm điều trị; phần còn lại làm nhóm đối chứng.",
      "Mục đích: làm cho biến điều trị Z độc lập với mọi đặc điểm nền (kể cả biến chưa đo) theo kỳ vọng.",
      "Phân tích bẫy phương án sai: đây không phải chọn mẫu toàn quốc (vì không rút từ khung mẫu tổng thể), không phải bootstrap (bootstrap lấy mẫu có hoàn lại để ước lượng sai số chuẩn), và chưa tính hiệu quả ước lượng."
    ]
  },
  "13.6": {
    "principle": "Khi kiểm tra giả định chồng lấn theo tầng (strata), ta chỉ có thể so sánh trực tiếp thuốc mới và thuốc cũ bên trong những tầng có mặt CẢ HAI loại thuốc (ở đây là tầng ≤ 65 tuổi).",
    "steps": [
      "Xét tầng trẻ (≤ 65 tuổi): huyết áp trung bình nhóm thuốc mới là 130 mmHg (n = 50), nhóm thuốc cũ là 138 mmHg (n = 50).",
      [
        "Tính hiệu mới trừ cũ trong tầng trẻ:",
        "\\hat{\\Delta}_{\\le 65} = 130 - 138 = -8 \\text{ mmHg}"
      ],
      "Ý nghĩa: trong nhóm ≤ 65 tuổi, thuốc mới gắn với huyết áp trung bình thấp hơn thuốc cũ 8 mmHg."
    ]
  },
  "13.7": {
    "principle": "Tỉ lệ có điều kiện P(lớn tuổi | thuốc cũ) có mẫu số CHỈ gồm những người dùng thuốc cũ (ở cả hai tầng tuổi), không phải toàn bộ mẫu nghiên cứu.",
    "steps": [
      [
        "Tổng số người dùng thuốc cũ:",
        "n_{\\text{cũ}} = 50 \\text{ (tầng } \\le 65) + 40 \\text{ (tầng } > 65) = 90 \\text{ người}"
      ],
      [
        "Tỉ lệ người trên 65 tuổi trong nhóm thuốc cũ:",
        "P(\\text{tuổi} > 65 \\mid \\text{cũ}) = \\frac{40}{90} = \\frac{4}{9} \\approx 0{,}4444"
      ],
      "So sánh với nhóm thuốc mới: P(tuổi > 65 | mới) = 0/50 = 0. Sự mất cân bằng này (44,4% so với 0%) gây nhiễu nghiêm trọng nếu so sánh trung bình gộp hai thuốc."
    ]
  },
  "13.8": {
    "principle": "Vùng chồng lấn (common support / overlap region) là tập hợp các tầng nơi cả hai nhóm điều trị và đối chứng đều có quan sát (> 0). Chỉ các quan sát nằm trong vùng này mới so sánh đối chứng trực tiếp được.",
    "steps": [
      "Kiểm tra từng tầng: tầng ≤ 65 tuổi có 50 người thuốc mới và 50 người thuốc cũ (đủ cả hai); tầng > 65 tuổi có 0 người thuốc mới và 40 người thuốc cũ (thiếu thuốc mới).",
      [
        "Tổng số người thuộc tầng có cả hai thuốc (tầng ≤ 65):",
        "50 + 50 = 100 \\text{ người}"
      ],
      "40 người trên 65 tuổi nằm ngoài vùng chồng lấn nên không có đối chứng thuốc mới cùng tuổi."
    ]
  },
  "13.9": {
    "principle": "Muốn ước lượng hiệu ứng chung (ATE) cho toàn mẫu bằng phân tầng, ta cần ước lượng được hiệu điều trị Δₓ ở TẤT CẢ các tầng x. Khi tầng trên 65 tuổi có 0 người dùng thuốc mới, trung bình phản thực của thuốc mới ở tầng đó hoàn toàn không quan sát được.",
    "steps": [
      "Ở tầng > 65 tuổi: có 40 người thuốc cũ (trung bình 150 mmHg) nhưng 0 người thuốc mới.",
      "Do thiếu dữ liệu nhóm thuốc mới ở người cao tuổi, ta không thể tính $\\Delta_{>65}$ để gộp với $\\Delta_{\\le 65} = -8$.",
      "Phân tích bẫy phương án sai: tầng trẻ có đủ 50 người mỗi thuốc (không thiếu người trẻ); cùng cỡ ở tầng trẻ là ưu điểm chứ không phải nhược điểm; huyết áp là biến số liên tục hoàn toàn bình thường."
    ]
  },
  "13.10": {
    "principle": "pd.crosstab(A, B) lập bảng tần suất chéo (contingency table) đếm số quan sát rơi vào từng tổ hợp giá trị (A, B). Trong suy luận nhân quả, bảng này là công cụ đầu tiên để kiểm tra nhanh chồng lấn bằng cách soi xem có ô nào bằng 0 hay rất nhỏ không.",
    "steps": [
      "Hàng của bảng là tuoi_nhom (≤ 65, > 65), cột là thuoc (mới, cũ).",
      "Mỗi ô chứa số lượng người: dòng ≤ 65 là (50, 50), dòng > 65 là (0, 40) — ô 0 lộ ngay vi phạm chồng lấn ở người cao tuổi.",
      "Phân tích bẫy phương án sai: crosstab mặc định chỉ đếm số lượng (count), không tính trung bình huyết áp, hiệu điều trị hay tác động cá thể."
    ]
  },
  "13.11": {
    "principle": "Trong thí nghiệm phân khối (randomized block design), việc gán ngẫu nhiên được thực hiện riêng trong từng khối. Do đó hiệu điều trị trong khối k được ước lượng trực tiếp bằng hiệu hai trung bình mẫu của khối đó.",
    "steps": [
      "Đọc cặp điểm (mới, cũ) ở khối thấp: (60, 62).",
      [
        "Tính hiệu mới trừ cũ ở khối thấp:",
        "\\hat{\\Delta}_{\\text{thấp}} = 60 - 62 = -2"
      ],
      "Nhận xét: phương pháp mới giúp tăng điểm ở khối cao (+6) và vừa (+4), nhưng lại làm giảm điểm ở khối thấp (−2) — có sự khác biệt tác động theo khối (heterogeneity)."
    ]
  },
  "13.12": {
    "principle": "Ước lượng ATE theo mẫu trong thí nghiệm phân khối là trung bình có trọng số của các hiệu từng khối, với trọng số bằng tỉ lệ số người nₖ/N của mỗi khối trong toàn mẫu.",
    "steps": [
      [
        "Hiệu điều trị ở ba khối (cao, vừa, thấp):",
        "78 - 72 = 6,\\quad 72 - 68 = 4,\\quad 60 - 62 = -2"
      ],
      [
        "Tổng cỡ mẫu và trọng số từng khối:",
        "N = 30 + 50 + 20 = 100 \\implies w = (0{,}3,\\; 0{,}5,\\; 0{,}2)"
      ],
      [
        "Tính hiệu trung bình có trọng số theo số người:",
        "\\hat{\\Delta} = 0{,}3(6) + 0{,}5(4) + 0{,}2(-2) = 1{,}8 + 2{,}0 - 0{,}4 = 3{,}4"
      ]
    ]
  },
  "13.13": {
    "principle": "Nếu quần thể đích có ba khối chiếm tỉ trọng bằng nhau (w = 1/3, 1/3, 1/3), hiệu điều trị trung bình là trung bình cộng giản đơn của ba hiệu riêng.",
    "steps": [
      "Ba hiệu điều trị theo khối là 6, 4 và −2.",
      [
        "Tính trung bình với trọng số bằng nhau (1/3 mỗi khối):",
        "\\hat{\\Delta}_{\\text{đều}} = \\frac{6 + 4 + (-2)}{3} = \\frac{8}{3} \\approx 2{,}6667"
      ],
      "So sánh: khi trọng số khối thấp tăng từ 20% lên 33,3%, hiệu chung bị kéo giảm từ 3,4 xuống 2,67."
    ]
  },
  "13.14": {
    "principle": "Hiệu điều trị trung bình tổng hợp là tổ hợp lồi $\\sum w_k \\Delta_k$. Khi hiệu ứng điều trị KHÔNG đồng nhất giữa các khối (treatment effect heterogeneity: 6, 4, −2), thay đổi cơ cấu dân số đích (đổi bộ trọng số $w_k$) sẽ làm giá trị tổng hợp thay đổi theo.",
    "steps": [
      [
        "Công thức tổng quát:",
        "\\mathrm{ATE}_{\\text{đích}} = \\sum_{k} w_k \\Delta_k"
      ],
      "Ở đây $\\Delta_{\\text{cao}} = 6$, $\\Delta_{\\text{vừa}} = 4$, $\\Delta_{\\text{thấp}} = -2$ khác nhau rõ rệt nên tăng tỉ trọng khối thấp sẽ kéo ATE xuống, tăng tỉ trọng khối cao sẽ đẩy ATE lên.",
      "Phân tích bẫy phương án sai: nếu cả ba khối có cùng $\\Delta_k$ như nhau thì dù có bao nhiêu khối, tên khối gì hay điểm nguyên hay thực, đổi trọng số vẫn cho đúng cùng một ATE."
    ]
  },
  "13.15": {
    "principle": "Hàm `np.average(a, weights=w)` tự động chuẩn hóa mảng trọng số `w` bằng cách chia từng phần tử cho tổng $\\sum w_i$, rồi tính $\\sum \\dfrac{w_i}{\\sum w} \\cdot a_i$. Do đó người dùng không bắt buộc phải tự chia trước cho tổng.",
    "steps": [
      [
        "Tính tổng trọng số:",
        "3 + 5 + 2 = 10"
      ],
      [
        "Chuẩn hóa từng trọng số:",
        "\\frac{3}{10} = 30\\%,\\quad \\frac{5}{10} = 50\\%,\\quad \\frac{2}{10} = 20\\%"
      ],
      [
        "Giá trị trả về:",
        "0{,}3(6) + 0{,}5(4) + 0{,}2(-2) = 3{,}4"
      ],
      "Phân tích bẫy phương án sai: np.average không chia đều khi có tham số weights; cũng không hiểu [3,5,2] là [3%, 5%, 2%] vì nó tự chia cho tổng 10."
    ]
  },
  "13.16": {
    "principle": "Hiệu tuyệt đối giữa hai tỉ lệ phần trăm được đo bằng \"điểm phần trăm\" (percentage points, pp), khác với phần trăm tăng tương đối (relative change $= \\dfrac{p_B - p_A}{p_A}$).",
    "steps": [
      [
        "Tính hai tỉ lệ chuyển đổi mẫu:",
        "\\hat{p}_A = \\frac{90}{1200} = 0{,}075 = 7{,}5\\%,\\qquad \\hat{p}_B = \\frac{126}{1200} = 0{,}105 = 10{,}5\\%"
      ],
      [
        "Lấy hiệu B trừ A:",
        "\\hat{p}_B - \\hat{p}_A = \\frac{126 - 90}{1200} = \\frac{36}{1200} = 0{,}03 = 3 \\text{ điểm phần trăm}"
      ],
      "Ghi chú phân biệt: mức tăng tương đối là 0,03 / 0,075 = 40%, rất khác với 3 điểm phần trăm."
    ]
  },
  "13.17": {
    "principle": "Trong kiểm định hai tỉ lệ với $H_0: p_A = p_B = p$, ta giả định hai nhóm cùng đến từ một tổng thể chung có tỉ lệ chuyển đổi $p$. Do đó ước lượng tốt nhất cho $p$ dưới $H_0$ là tỉ lệ gộp (pooled proportion) từ cả hai mẫu cộng lại.",
    "steps": [
      "Tổng số chuyển đổi ở cả hai nhóm: $x_A + x_B = 90 + 126 = 216$.",
      "Tổng số người dùng ở cả hai nhóm: $n_A + n_B = 1200 + 1200 = 2400$.",
      [
        "Tính tỉ lệ gộp dưới H₀:",
        "\\hat{p}_{\\text{gộp}} = \\frac{90 + 126}{1200 + 1200} = \\frac{216}{2400} = 0{,}09"
      ]
    ]
  },
  "13.18": {
    "principle": "Vì hai nhóm độc lập nên $\\mathrm{Var}(\\hat{p}_B - \\hat{p}_A) = \\mathrm{Var}(\\hat{p}_B) + \\mathrm{Var}(\\hat{p}_A) = p(1-p)\\left(\\dfrac{1}{n_A} + \\dfrac{1}{n_B}\\right)$ dưới $H_0$. Thống kê $z$ chia hiệu tỉ lệ quan sát cho sai số chuẩn gộp $\\mathrm{SE}_{\\text{gộp}}$ để đo độ bất thường của chênh lệch.",
    "steps": [
      "Hiệu tỉ lệ quan sát: $\\hat{p}_B - \\hat{p}_A = 0{,}105 - 0{,}075 = 0{,}03$.",
      "Đề bài cho $\\mathrm{SE}_{\\text{gộp}} \\approx 0{,}01168$ (tính chính xác từ $\\sqrt{0{,}09 \\times 0{,}91 \\times \\left(\\dfrac{1}{1200} + \\dfrac{1}{1200}\\right)} \\approx 0{,}011683$).",
      [
        "Tính thống kê z:",
        "z = \\frac{0{,}03}{0{,}01168} = \\frac{375}{146} \\approx 2{,}5685"
      ]
    ]
  },
  "13.19": {
    "principle": "Khi $|z|$ vượt mốc tới hạn hai phía $\\alpha = 5\\%$ ($z_{0{,}025} = 1{,}96$), ta bác bỏ $H_0: p_A = p_B$ và kết luận có bằng chứng thống kê cho thấy tỉ lệ chuyển đổi của A và B khác nhau. Kết luận chỉ giới hạn ở chỉ số đã đo (tỉ lệ chuyển đổi), không suy ra biến chưa đo (doanh thu).",
    "steps": [
      [
        "So sánh với mốc hai phía mức 5%:",
        "|z| \\approx 2{,}57 > 1{,}96 \\implies \\text{Bác bỏ } H_0: p_A = p_B"
      ],
      "Kết luận hợp lệ: có bằng chứng hai tỉ lệ chuyển đổi khác nhau (vì gán ngẫu nhiên nên khác biệt được quy cho phiên bản B so với A).",
      "Phân tích bẫy phương án sai: không có dữ liệu doanh thu nên không thể nói \"doanh thu tăng 3%\"; bác bỏ H₀ không đồng nghĩa \"tất cả người dùng thích B\" hay \"chắc chắn bằng nhau\"."
    ]
  },
  "13.20": {
    "principle": "Hàm np.diff(p) tính hiệu giữa phần tử liền sau trừ phần tử liền trước: [p[1] − p[0]]. Lấy [0] trích ra giá trị vô hướng 0,03, nhân 100 chuyển từ tỉ lệ thập phân sang điểm phần trăm.",
    "steps": [
      [
        "Tính mảng p:",
        "p = [90/1200,\\; 126/1200] = [0{,}075,\\; 0{,}105]"
      ],
      [
        "Tính np.diff(p)[0]:",
        "0{,}105 - 0{,}075 = 0{,}03"
      ],
      [
        "Nhân 100:",
        "100 \\times 0{,}03 = 3 \\text{ điểm phần trăm}"
      ],
      "Phân tích bẫy phương án sai: tăng tương đối phải chia thêm cho p[0] (= 40%); 9% là tỉ lệ gộp; 36 người là chênh lệch số đếm (126 − 90)."
    ]
  },
  "13.21": {
    "principle": "Tiêu chí phân biệt hai thiết kế quan sát nằm ở trục CHỌN MẪU ban đầu: nghiên cứu thuần tập (cohort) chọn người theo tình trạng PHƠI NHIỄM rồi theo dõi ca mắc mới; nghiên cứu bệnh–chứng (case-control) chọn sẵn người theo tình trạng BỆNH (ca bệnh và người chứng) rồi hồi cứu phơi nhiễm trước đó.",
    "steps": [
      "Nghiên cứu I chọn 600 người phơi nhiễm và 400 người không phơi nhiễm rồi ghi nhận số mắc mới → đây là thiết kế THUẦN TẬP (cohort).",
      "Nghiên cứu II chọn sẵn 100 ca bệnh và 150 người chứng rồi hỏi lại tiền sử phơi nhiễm → đây là thiết kế BỆNH–CHỨNG (case-control).",
      "Phân tích bẫy phương án sai: không thiết kế nào là thử nghiệm (không có gán phơi nhiễm ngẫu nhiên); thứ tự đúng là thuần tập rồi bệnh–chứng."
    ]
  },
  "13.22": {
    "principle": "Vì nghiên cứu thuần tập theo dõi trực tiếp từ phơi nhiễm đến mắc mới, ta ước lượng được nguy cơ tuyệt đối (risk = incidence) ở từng nhóm và từ đó tính được nguy cơ tương đối RR = R₁ / R₀.",
    "steps": [
      [
        "Nguy cơ mắc mới ở nhóm phơi nhiễm:",
        "R_1 = \\frac{48}{600} = 0{,}08 \\text{ (8\\%)}"
      ],
      [
        "Nguy cơ mắc mới ở nhóm không phơi nhiễm:",
        "R_0 = \\frac{16}{400} = 0{,}04 \\text{ (4\\%)}"
      ],
      [
        "Tính nguy cơ tương đối (Relative Risk):",
        "\\mathrm{RR} = \\frac{R_1}{R_0} = \\frac{0{,}08}{0{,}04} = 2"
      ],
      "Ý nghĩa: nhóm phơi nhiễm có nguy cơ mắc bệnh cao gấp 2 lần nhóm không phơi nhiễm."
    ]
  },
  "13.23": {
    "principle": "Trong nghiên cứu bệnh–chứng, tỉ số chênh (odds ratio) của phơi nhiễm ở nhóm ca so với nhóm chứng bằng đúng tích chéo OR = (a·d)/(b·c). Nhờ tính đối xứng của tích chéo, OR phơi nhiễm theo bệnh cũng bằng OR bệnh theo phơi nhiễm (và xấp xỉ RR khi bệnh hiếm).",
    "steps": [
      "Lập bảng 2×2 cho nghiên cứu II: Ca bệnh có a = 60 phơi nhiễm, b = 100 − 60 = 40 không phơi nhiễm; Chứng có c = 45 phơi nhiễm, d = 150 − 45 = 105 không phơi nhiễm.",
      [
        "Odds phơi nhiễm ở nhóm ca và nhóm chứng:",
        "\\mathrm{Odds}_{\\text{ca}} = \\frac{60}{40} = 1{,}5,\\qquad \\mathrm{Odds}_{\\text{chứng}} = \\frac{45}{105} = \\frac{3}{7}"
      ],
      [
        "Tính tỉ số chênh OR:",
        "\\mathrm{OR} = \\frac{1{,}5}{3/7} = \\frac{60 \\times 105}{40 \\times 45} = \\frac{6300}{1800} = 3{,}5"
      ]
    ]
  },
  "13.24": {
    "principle": "Trong nghiên cứu bệnh–chứng, tỉ lệ số ca trên tổng mẫu (100/250 = 40%) do nhà nghiên cứu tự ấn định khi tuyển chọn (lấy 100 ca ghép với 150 chứng), hoàn toàn không phản ánh tần suất bệnh thật trong tổng thể (bệnh có thể chỉ hiếm 0,1% ngoài đời).",
    "steps": [
      "Tỉ lệ ca trong mẫu bị cố định bởi thiết kế lấy mẫu: chọn bao nhiêu ca, bao nhiêu chứng là do người làm nghiên cứu quyết định.",
      "Do đó không thể tính trực tiếp nguy cơ bệnh P(bệnh) hay RR từ bảng II.",
      "Phân tích bẫy phương án sai: dù số ca lớn hơn hay nhỏ hơn số chứng, dù OR dương hay đã tính RR thì 100/250 vẫn không phải nguy cơ tổng thể."
    ]
  },
  "13.25": {
    "principle": "Odds của ca là a/b, odds của chứng là c/d. Chia hai odds cho nhau rút gọn thành công thức tích chéo kinh điển OR = (a·d)/(b·c).",
    "steps": [
      "Với a = 60, b = 40, c = 45, d = 105:",
      [
        "Biểu diễn tỉ số hai odds:",
        "\\mathrm{OR} = \\frac{a/b}{c/d} = \\frac{a \\cdot d}{b \\cdot c} = \\frac{60 \\times 105}{40 \\times 45} = 3{,}5"
      ],
      "Phân tích bẫy phương án sai: (b*c)/(a*d) là nghịch đảo 1/OR (so chứng với ca); (a*b)/(c*d) và (a+c)/(b+d) ghép sai hàng/cột."
    ]
  },
  "14.1": {
    "principle": "Khi kiểm định tương quan Pearson $H_0: \\rho = 0$ bằng phân phối $t$, số bậc tự do là $\\mathrm{df} = n - 2$ vì có 2 tham số cần ước lượng từ dữ liệu để xác định đường thẳng hồi quy tuyến tính (hệ số chặn và hệ số góc).",
    "steps": [
      "Số cặp quan sát độc lập: n = 12.",
      [
        "Tính bậc tự do:",
        "\\mathrm{df} = n - 2 = 12 - 2 = 10"
      ],
      "Lưu ý: với 2 điểm bất kỳ (n = 2) ta luôn vẽ được đường thẳng đi qua cả hai nên r luôn bằng ±1 và không còn bậc tự do nào (df = 0) để ước lượng sai số."
    ]
  },
  "14.2": {
    "principle": "Thống kê kiểm định $t$ cho tương quan Pearson được rút ra từ hồi quy đơn $y$ theo $x$: $t = r\\sqrt{\\dfrac{n - 2}{1 - r^2}}$. Bình phương lên ta thấy tỉ số phần phương sai được giải thích ($r^2$) trên phần chưa được giải thích ($1 - r^2$), nhân với bậc tự do $(n - 2)$.",
    "steps": [
      "Ta có r = 0,6 nên r² = 0,36 và 1 − r² = 0,64; bậc tự do df = n − 2 = 12 − 2 = 10.",
      [
        "Thay vào công thức t²:",
        "t^2 = \\frac{r^2 (n - 2)}{1 - r^2} = \\frac{0{,}36 \\times 10}{0{,}64} = \\frac{3{,}6}{0{,}64} = 5{,}625"
      ],
      [
        "Suy ra giá trị t (dấu cùng dấu với r):",
        "t = \\sqrt{5{,}625} \\approx 2{,}3717"
      ]
    ]
  },
  "14.3": {
    "principle": "Với kiểm định hai phía H₁: ρ ≠ 0, vùng bác bỏ nằm ở cả hai đuôi của phân phối t₁₀. Vì |t| vượt quá mốc tới hạn hai phía t₀,₀₂₅;₁₀ = 2,228 (p-value < 0,05), ta có đủ bằng chứng thống kê bác bỏ H₀.",
    "steps": [
      [
        "So sánh trị tuyệt đối của t với mốc tới hạn hai phía mức 5%:",
        "|t| \\approx 2{,}37 > t_{0{,}025;\\,10} = 2{,}228 \\implies \\text{Bác bỏ } H_0: \\rho = 0"
      ],
      "Phân tích bẫy phương án sai: \"chưa bác bỏ H₀\" trái với kết quả so sánh; \"chấp nhận ρ bằng 0,6\" sai logic vì kiểm định chỉ bác bỏ ρ = 0 chứ không khẳng định giá trị chính xác của ρ."
    ]
  },
  "14.4": {
    "principle": "Hệ số tương quan Pearson ρ chỉ đo mức độ liên hệ tuyến tính giữa hai biến. Bác bỏ H₀: ρ = 0 chỉ cung cấp bằng chứng rằng có liên hệ tuyến tính khác 0 trong tổng thể — hoàn toàn không chứng minh biến này gây ra biến kia (nhân quả).",
    "steps": [
      "H₀: ρ = 0 (không có liên hệ tuyến tính); H₁: ρ ≠ 0 (có liên hệ tuyến tính).",
      "Khi bác bỏ H₀, kết luận chính xác nhất là: \"Có bằng chứng liên hệ tuyến tính\".",
      "Phân tích bẫy phương án sai: tương quan có thể do biến nhiễu thứ ba nên không kết luận nhân quả; dự đoán vẫn có sai số phần dư; r = 0,6 chỉ là ước lượng mẫu nên không thể nói ρ chắc chắn bằng 0,6."
    ]
  },
  "14.5": {
    "principle": "Vì phân phối t đối xứng qua 0, giá trị p hai phía cho thống kê quan sát u là P(|T₁₀| ≥ |u|) = 2·P(T₁₀ ≥ |u|). Dùng abs(u) đảm bảo công thức luôn đúng dù u dương hay âm, và dùng t.sf để lấy xác suất đuôi phải.",
    "steps": [
      [
        "Xác suất hai đuôi với df = 10:",
        "p = P(|T_{10}| \\ge |u|) = 2 \\cdot P(T_{10} \\ge |u|) = \\texttt{2*t.sf(abs(u), 10)}"
      ],
      "Phân tích bẫy phương án sai: `t.sf(u, 10)` chỉ là xác suất đuôi phải (thiếu nhân đôi và trị tuyệt đối); `t.cdf(u, 12)` vừa sai đuôi vừa sai bậc tự do (12 thay vì 10); `t.pdf` là hàm mật độ (density) chứ không phải xác suất đuôi (tail probability)."
    ]
  },
  "14.6": {
    "principle": "Hệ số xác định R² = 1 − RSS/TSS đo tỉ lệ tổng biến thiên của y (TSS) được mô hình giải thích (1 trừ đi tỉ lệ sai số còn lại RSS/TSS). Mô hình càng khớp sát dữ liệu mẫu thì RSS càng nhỏ và R² càng tiến gần 1.",
    "steps": [
      "Dữ kiện cho mô hình A: $\\mathrm{RSS}_A = 60$, $\\mathrm{TSS} = 300$.",
      [
        "Tính R² của A:",
        "R_A^2 = 1 - \\frac{\\mathrm{RSS}_A}{\\mathrm{TSS}} = 1 - \\frac{60}{300} = 1 - 0{,}2 = 0{,}8"
      ]
    ]
  },
  "14.7": {
    "principle": "Cùng tập dữ liệu nên TSS = 300 không đổi giữa hai mô hình. Ta thay RSS của mô hình B vào cùng công thức R² = 1 − RSS/TSS.",
    "steps": [
      "Dữ kiện cho mô hình B: $\\mathrm{RSS}_B = 90$, $\\mathrm{TSS} = 300$.",
      [
        "Tính R² của B:",
        "R_B^2 = 1 - \\frac{\\mathrm{RSS}_B}{\\mathrm{TSS}} = 1 - \\frac{90}{300} = 1 - 0{,}3 = 0{,}7"
      ]
    ]
  },
  "14.8": {
    "principle": "$\\mathrm{RSS}$ là tổng bình phương các phần dư $(y_i - \\hat{y}_i)^2$, nên $\\mathrm{RSS}$ có đơn vị là bình phương đơn vị của $y$. Khi nhân tất cả số đo và dự đoán lên $c$ lần, mỗi phần dư nhân $c$ và mỗi bình phương phần dư nhân $c^2$ (do đó $R^2 = 1 - \\dfrac{\\mathrm{RSS}}{\\mathrm{TSS}}$ bất biến với phép đổi đơn vị vì cả tử và mẫu cùng nhân $c^2$).",
    "steps": [
      [
        "Đổi đơn vị từ kg sang g (hệ số c = 1000):",
        "e_i' = 1000 \\, e_i"
      ],
      [
        "Bình phương và lấy tổng:",
        "\\mathrm{RSS}' = \\sum (1000 \\, e_i)^2 = 1000^2 \\sum e_i^2 = 1\\,000\\,000 \\cdot \\mathrm{RSS}"
      ],
      "Vậy RSS tăng 1 000 000 lần (10⁶ lần), trong khi R² không hề thay đổi."
    ]
  },
  "14.9": {
    "principle": "R² chỉ đánh giá độ khớp trên chính tập mẫu đã dùng để ước lượng mô hình (in-sample fit). Khi hai mô hình dùng chung một mẫu (cùng TSS), R² cao hơn tương đương đúng với RSS nhỏ hơn trên mẫu đó.",
    "steps": [
      [
        "So sánh trực tiếp:",
        "R_A^2 = 0{,}8 > R_B^2 = 0{,}7 \\iff \\frac{\\mathrm{RSS}_A}{\\mathrm{TSS}} < \\frac{\\mathrm{RSS}_B}{\\mathrm{TSS}} \\iff \\mathrm{RSS}_A < \\mathrm{RSS}_B"
      ],
      "Phân tích bẫy phương án sai: $R^2$ trong mẫu cao hơn không đảm bảo dự đoán tốt hơn ngoài mẫu (có thể do quá khớp); không chứng minh nhân quả; và $R^2 = 0{,}8 < 1$ nên vẫn còn $20\\%$ tổng biến thiên ($\\mathrm{TSS}$) chưa được mô hình giải thích."
    ]
  },
  "14.10": {
    "principle": "Tử số `((y - pred)**2).sum()` chính là tổng bình phương phần dư $\\mathrm{RSS} = \\sum (y_i - \\hat{y}_i)^2$. Mẫu số `((y - y.mean())**2).sum()` chính là tổng bình phương biến thiên quanh trung bình $\\mathrm{TSS} = \\sum (y_i - \\bar{y})^2$.",
    "steps": [
      [
        "Đối chiếu code Python với công thức toán học:",
        "1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2} = 1 - \\frac{\\mathrm{RSS}}{\\mathrm{TSS}} = R^2"
      ],
      "Phân tích bẫy phương án sai: $\\mathrm{RSS}$ chỉ là tử số; $\\mathrm{TSS}$ chỉ là mẫu số; $\\mathrm{RSE} = \\sqrt{\\dfrac{\\mathrm{RSS}}{n - 2}}$ và có đơn vị đo của $y$."
    ]
  },
  "14.11": {
    "principle": "Sai số chuẩn phần dư ($\\mathrm{RSE} = \\sqrt{\\dfrac{\\mathrm{RSS}}{n - 2}}$) đo độ lớn điển hình của phần dư trên CÙNG đơn vị với biến mục tiêu $y$ (kg). Chia cho $n - 2$ (thay vì $n$) để hiệu chỉnh chệch do hồi quy đơn đã ước lượng 2 tham số (hệ số chặn và hệ số góc).",
    "steps": [
      "Dữ kiện mô hình A: n = 32, RSS = 120 → bậc tự do df = n − 2 = 30.",
      [
        "Tính RSE của mô hình A:",
        "\\mathrm{RSE}_A = \\sqrt{\\frac{\\mathrm{RSS}_A}{n_A - 2}} = \\sqrt{\\frac{120}{30}} = \\sqrt{4} = 2 \\text{ kg}"
      ]
    ]
  },
  "14.12": {
    "principle": "Tương tự mô hình A, ta chia $\\mathrm{RSS}$ của mô hình B cho đúng số bậc tự do $\\mathrm{df} = n_B - 2$ của nó rồi khai căn để đưa về đơn vị kg.",
    "steps": [
      "Dữ kiện mô hình B: n = 12, RSS = 90 → bậc tự do df = n − 2 = 10.",
      [
        "Tính RSE của mô hình B:",
        "\\mathrm{RSE}_B = \\sqrt{\\frac{\\mathrm{RSS}_B}{n_B - 2}} = \\sqrt{\\frac{90}{10}} = \\sqrt{9} = 3 \\text{ kg}"
      ]
    ]
  },
  "14.13": {
    "principle": "Vì RSE của cả hai mô hình đã được đưa về cùng đơn vị kg và chuẩn hóa theo số bậc tự do tương ứng, ta có thể trừ trực tiếp để so sánh mức sai số điển hình.",
    "steps": [
      [
        "Lấy hiệu RSE của B trừ A:",
        "\\mathrm{RSE}_B - \\mathrm{RSE}_A = 3 - 2 = 1 \\text{ kg}"
      ],
      "Ý nghĩa: sai số điển hình của dự đoán ở mô hình B lớn hơn mô hình A là 1 kg."
    ]
  },
  "14.14": {
    "principle": "RSS là TỔNG sai số bình phương nên mẫu càng nhỏ thì số số hạng cộng vào càng ít (dễ làm RSS nhỏ một cách giả tạo). RSE chia RSS cho số bậc tự do n − 2 nên phản ánh sai số trung bình trên mỗi bậc tự do — vì thế mô hình có RSS nhỏ hơn vẫn có thể có RSE lớn hơn khi n quá ít.",
    "steps": [
      [
        "So sánh tỉ số phương sai phần dư RSS/(n − 2):",
        "\\frac{90}{10} = 9 > \\frac{120}{30} = 4 \\implies \\mathrm{RSE}_B = 3 > \\mathrm{RSE}_A = 2"
      ],
      "Phân tích bẫy phương án sai: RSS có đơn vị kg² (không phải kg); hai mẫu có cỡ khác nhau (32 và 12); RSE cao hơn nghĩa là B khớp kém hơn chứ không phải tốt hơn."
    ]
  },
  "14.15": {
    "principle": "Hồi quy tuyến tính đơn có hệ số chặn ước lượng 2 tham số (β₀, β₁) nên bậc tự do phần dư là n − 2. Lấy căn bậc hai của RSS/(n − 2) đưa đơn vị từ bình phương về lại đơn vị gốc của biến phụ thuộc.",
    "steps": [
      [
        "Công thức RSE:",
        "\\mathrm{RSE} = \\sqrt{\\frac{\\mathrm{RSS}}{n - 2}} \\leftrightarrow \\texttt{np.sqrt(rss/(n-2))}"
      ],
      "Phân tích bẫy phương án sai: np.sqrt(rss/n) thiếu hiệu chỉnh bậc tự do (−2); rss/(n-2) là phương sai phần dư (s², thiếu căn); np.sqrt(rss*n) nhân nhầm thay vì chia."
    ]
  },
  "15.1": {
    "principle": "Khi chọn độ phức tạp mô hình (bậc đa thức), ta luôn đánh giá dựa trên sai số trên tập kiểm tra (test RMSE) chưa từng dùng để huấn luyện — vì mục tiêu thực sự là khả năng tổng quát hóa ngoài mẫu.",
    "steps": [
      "Liệt kê RMSE kiểm tra theo từng bậc đa thức: bậc 2 → 0,47; bậc 4 → 0,25; bậc 8 → 1,90.",
      "Giá trị nhỏ nhất là 0,25, ứng với mô hình bậc 4.",
      "Nhận xét: bậc 2 hơi dưới khớp (underfitting), bậc 4 cân bằng tốt nhất giữa độ chệch và phương sai, còn bậc 8 bị quá khớp nặng."
    ]
  },
  "15.2": {
    "principle": "Khoảng cách giữa test RMSE và train RMSE (generalization gap) là thước đo trực tiếp của mức độ quá khớp: khoảng cách càng lớn chứng tỏ mô hình càng \"học thuộc lòng\" nhiễu của tập huấn luyện.",
    "steps": [
      "Với bậc 8: RMSE kiểm tra = 1,90 và RMSE huấn luyện = 0,09.",
      [
        "Tính hiệu:",
        "1{,}90 - 0{,}09 = 1{,}81"
      ],
      "So sánh: khoảng cách của bậc 2 là 0,47 − 0,41 = 0,06; bậc 4 là 0,25 − 0,22 = 0,03; đến bậc 8 vọt lên 1,81 — dấu hiệu quá khớp cực rõ."
    ]
  },
  "15.3": {
    "principle": "Theo định nghĩa, $\\mathrm{RMSE} = \\sqrt{\\mathrm{MSE}} = \\sqrt{\\dfrac{\\mathrm{RSS}}{n}}$. Do đó ta bình phương $\\mathrm{RMSE}$ rồi nhân với số điểm dữ liệu $n$ của tập kiểm tra để khôi phục chính xác $\\mathrm{RSS}$ kiểm tra.",
    "steps": [
      "Dữ kiện bậc 4 trên tập kiểm tra: RMSE = 0,25, n = 100 điểm.",
      [
        "Đảo công thức RMSE:",
        "\\mathrm{RSS} = n \\times \\mathrm{RMSE}^2 = 100 \\times (0{,}25)^2 = 100 \\times 0{,}0625 = 6{,}25"
      ]
    ]
  },
  "15.4": {
    "principle": "Dấu hiệu kinh điển của quá khớp (overfitting) là khi tăng độ phức tạp mô hình, sai số huấn luyện tiếp tục giảm (mô hình uốn sát dữ liệu mẫu hơn) nhưng sai số kiểm tra lại bật tăng mạnh (phương sai bùng nổ khi dự đoán điểm mới).",
    "steps": [
      "Từ bậc 2 → 4: RMSE huấn luyện giảm (0,41 → 0,22) VÀ RMSE kiểm tra cũng giảm (0,47 → 0,25) → mô hình thực sự cải thiện (giảm underfitting).",
      "Từ bậc 4 → 8: RMSE huấn luyện giảm sâu (0,22 → 0,09) NHƯNG RMSE kiểm tra tăng vọt (0,25 → 1,90, hơn 7,5 lần) → quá khớp rõ rệt."
    ]
  },
  "15.5": {
    "principle": "np.argmin(arr) trả về CHỈ SỐ (vị trí bắt đầu từ 0) của phần tử nhỏ nhất trong mảng arr, không trả về giá trị phần tử đó. Sau đó dùng chỉ số này để truy xuất bậc đa thức tương ứng trong mảng b.",
    "steps": [
      "Trong mảng [0.47, 0.25, 1.9], giá trị nhỏ nhất là 0.25 nằm ở chỉ số 1 (tính từ 0).",
      [
        "Truy xuất b[1]:",
        "b = [2,\\; 4,\\; 8] \\implies b[1] = 4"
      ],
      "Phân tích bẫy phương án sai: 1 là chỉ số trả về bởi np.argmin; 0,25 là giá trị nhỏ nhất (np.min); 8 là bậc ứng với giá trị lớn nhất."
    ]
  },
  "15.6": {
    "principle": "Hồi quy logistic mô hình hóa log-odds tuyến tính: η = ln(p/(1 − p)) = b₀ + b₁x. Điểm đặc biệt η = 0 tương ứng odds = e⁰ = 1, tức xác suất p = 1/(1 + e⁰) = 0,5 (biên quyết định trung tính).",
    "steps": [
      [
        "Thay x = 50 vào phương trình log-odds:",
        "\\eta = -4 + 0{,}08 \\times 50 = -4 + 4 = 0"
      ],
      [
        "Áp dụng hàm logistic (sigmoid):",
        "p = \\frac{1}{1 + e^{-\\eta}} = \\frac{1}{1 + e^{0}} = \\frac{1}{1 + 1} = 0{,}5"
      ]
    ]
  },
  "15.7": {
    "principle": "Vì $\\mathrm{logit}(p) = \\ln(\\mathrm{odds}) = \\eta$ là hàm tuyến tính theo $x$, khi $x$ tăng $\\Delta x$ thì $\\eta$ tăng cộng thêm $\\Delta\\eta = b_1 \\cdot \\Delta x$. Lấy hàm mũ hai vế, phép cộng ở thang log-odds biến thành phép NHÂN $e^{b_1 \\Delta x}$ ở thang odds.",
    "steps": [
      [
        "Mức tăng log-odds khi Δx = 10:",
        "\\Delta\\eta = b_1 \\cdot \\Delta x = 0{,}08 \\times 10 = 0{,}8"
      ],
      [
        "Tỉ số odds mới so với odds cũ:",
        "\\frac{\\mathrm{odds}(x+10)}{\\mathrm{odds}(x)} = e^{\\eta + 0{,}8} / e^{\\eta} = e^{0{,}8} \\approx 2{,}23"
      ],
      "Ý nghĩa: mỗi khi x tăng thêm 10 đơn vị, odds nhân lên khoảng 2,23 lần (bất kể giá trị x ban đầu là bao nhiêu)."
    ]
  },
  "15.8": {
    "principle": "Để xác suất đạt ít nhất p, ta quy đổi sang điều kiện của odds = p/(1 − p), lấy logarit tự nhiên để chuyển về thang tuyến tính η = ln(odds), rồi giải bất phương trình bậc nhất theo x và làm tròn lên số nguyên nhỏ nhất.",
    "steps": [
      [
        "Quy đổi điều kiện p ≥ 0,75 sang odds:",
        "\\mathrm{odds} = \\frac{p}{1 - p} \\ge \\frac{0{,}75}{0{,}25} = 3"
      ],
      [
        "Chuyển sang log-odds:",
        "-4 + 0{,}08x \\ge \\ln(3) \\approx 1{,}10"
      ],
      [
        "Giải bất phương trình tìm x:",
        "0{,}08x \\ge 5{,}10 \\implies x \\ge \\frac{5{,}10}{0{,}08} = 63{,}75"
      ],
      "Vì x phải là số nguyên nhỏ nhất thỏa x ≥ 63,75 nên chọn x = 64. (Kiểm tra lại: với x = 63, η = 1,04 < 1,0986; với x = 64, η = 1,12 > 1,0986 → đạt.)"
    ]
  },
  "15.9": {
    "principle": "Trong hồi quy logistic, hệ số góc b₁ luôn có ý nghĩa tuyến tính trực tiếp trên thang log-odds (logit): tăng x thêm 1 đơn vị làm log-odds thay đổi đúng b₁. Mức thay đổi của xác suất p phụ thuộc vào độ dốc của đường cong chữ S tại điểm hiện tại p(1 − p)·b₁.",
    "steps": [
      [
        "Lấy hiệu log-odds khi tăng x từ x lên x + 1:",
        "\\eta(x+1) - \\eta(x) = (-4 + 0{,}08(x+1)) - (-4 + 0{,}08x) = 0{,}08"
      ],
      "Do đó câu trả lời đúng là: \"Log-odds tăng 0,08\" (tương ứng odds nhân $e^{0{,}08} \\approx 1{,}083$ lần).",
      "Phân tích bẫy phương án sai: xác suất KHÔNG tăng cố định 8 điểm phần trăm; odds bị NHÂN chứ không bị CỘNG $0{,}08$; khi $x$ tăng $1$, odds chỉ nhân $e^{0{,}08} \\approx 1{,}083$ (tăng khoảng $8{,}3\\%$) nên ngay cả khi $p$ rất nhỏ xác suất cũng chỉ tăng xấp xỉ $8{,}3\\%$, không bao giờ \"luôn gấp đôi\"."
    ]
  },
  "15.10": {
    "principle": "Từ định nghĩa $\\eta = \\ln\\dfrac{p}{1 - p}$, lấy $e^{\\eta} = \\dfrac{p}{1 - p}$ rồi giải ngược tìm $p$: $p = \\dfrac{e^{\\eta}}{1 + e^{\\eta}} = \\dfrac{1}{1 + e^{-\\eta}}$. Hàm sigmoid này ánh xạ mọi số thực $\\eta \\in (-\\infty, +\\infty)$ vào đúng khoảng xác suất $(0, 1)$.",
    "steps": [
      [
        "Biến đổi ngược từ log-odds sang xác suất:",
        "p = \\frac{e^{\\eta}}{1 + e^{\\eta}} = \\frac{1}{1 + e^{-\\eta}} \\leftrightarrow \\texttt{1/(1+np.exp(-eta))}"
      ],
      "Kiểm tra nhanh: khi $\\eta = 0 \\to p = 0{,}5$; khi $\\eta \\to +\\infty \\to e^{-\\eta} \\to 0$ nên $p \\to 1$; khi $\\eta \\to -\\infty \\to e^{-\\eta} \\to +\\infty$ nên $p \\to 0$.",
      "Phân tích bẫy phương án sai: `np.exp(eta)` là odds (có thể vượt quá 1); `1/(1+np.exp(eta))` ngược dấu (giảm khi $\\eta$ tăng); `np.log(eta)` không xác định khi $\\eta \\le 0$."
    ]
  },
  "15.11": {
    "principle": "Mô hình logistic trả về xác suất $\\hat{p}$; để ra quyết định phân loại nhị phân (0 hoặc 1), ta áp dụng ngưỡng $\\tau$: dự đoán 1 nếu $\\hat{p} \\ge \\tau$ và dự đoán 0 nếu $\\hat{p} < \\tau$.",
    "steps": [
      "So sánh từng xác suất [0,20; 0,35; 0,55; 0,80] với ngưỡng τ = 0,5:",
      "0,20 < 0,5 → 0; 0,35 < 0,5 → 0; 0,55 ≥ 0,5 → 1; 0,80 ≥ 0,5 → 1.",
      "Dãy nhãn dự đoán thu được: 0 0 1 1."
    ]
  },
  "15.12": {
    "principle": "Tỉ lệ sai (misclassification error rate) là tỉ lệ quan sát có nhãn dự đoán khác nhãn thật trên tổng số quan sát.",
    "steps": [
      "Đối chiếu từng vị trí giữa dự đoán (0, 0, 1, 1) và nhãn thật (0, 1, 0, 1):",
      "Vị trí 1: 0 = 0 (đúng); Vị trí 2: 0 ≠ 1 (sai — âm giả FN); Vị trí 3: 1 ≠ 0 (sai — dương giả FP); Vị trí 4: 1 = 1 (đúng).",
      [
        "Tính tỉ lệ sai:",
        "\\text{Tỉ lệ sai} = \\frac{2}{4} = 0{,}5"
      ]
    ]
  },
  "15.13": {
    "principle": "Khi chi phí sai lầm không đối xứng (âm tính giả FN tốn gấp 5 lần dương tính giả FP), ta không còn chọn ngưỡng mặc định 0,5 mà đánh giá tổng chi phí $C = c_{\\mathrm{FP}} \\cdot \\mathrm{FP} + c_{\\mathrm{FN}} \\cdot \\mathrm{FN}$ tại từng ngưỡng.",
    "steps": [
      "Tại ngưỡng τ = 0,3, so sánh [0,20; 0,35; 0,55; 0,80] với 0,3 → dự đoán là (0, 1, 1, 1).",
      "Đối chiếu nhãn thật (0, 1, 0, 1): vị trí 1 (TN), vị trí 2 (TP), vị trí 3 (FP: dự đoán 1 nhưng thật 0), vị trí 4 (TP) → có FP = 1 và FN = 0.",
      [
        "Tính tổng chi phí:",
        "\\text{Tổng phí} = 2 \\times 1 + 10 \\times 0 = 2"
      ],
      "So sánh lợi ích: hạ ngưỡng từ 0,5 xuống 0,3 giảm tổng phí từ 12 (2 + 10) xuống chỉ còn 2."
    ]
  },
  "15.14": {
    "principle": "Hạ ngưỡng quyết định τ (từ 0,5 xuống 0,3) làm mở rộng tập các điểm được dự đoán là 1. Do đó nói chung FP có thể tăng (hoặc giữ nguyên) và FN có thể giảm (hoặc giữ nguyên). Trên bộ dữ liệu cụ thể này, ta kiểm tra chính xác điểm nào đổi nhãn.",
    "steps": [
      "Chỉ có duy nhất điểm có xác suất nằm trong nửa khoảng [0,3; 0,5) là điểm thứ 2 (p = 0,35) chuyển từ dự đoán 0 sang 1.",
      "Nhãn thật của điểm thứ 2 là 1 (trước đó đoán 0 nên là âm tính giả FN; giờ đoán 1 thành dương tính thật TP).",
      "Kết quả trực tiếp: bớt đúng một âm tính giả (FN giảm từ 1 xuống 0), trong khi FP giữ nguyên là 1 và không mất TP nào."
    ]
  },
  "15.15": {
    "principle": "Trong NumPy, phép toán logic & nối hai điều kiện cho từng phần tử: điều kiện đầu (p >= .3) xác định dự đoán là DƯƠNG (1), điều kiện sau (y == 0) xác định nhãn thật là ÂM (0). Dự đoán dương nhưng thực tế âm theo đúng định nghĩa là Dương tính giả (False Positive, FP).",
    "steps": [
      "Ví dụ trên 4 điểm ở các câu trước (`p = [0.20, 0.35, 0.55, 0.80]`, `y = [0, 1, 0, 1]`): ở ngưỡng 0,3 ta có `(p >= 0.3) = [False, True, True, True]` và `(y == 0) = [True, False, True, False]`.",
      [
        "Thực hiện phép giao `&` từng phần tử:",
        "[\\text{False},\\; \\text{False},\\; \\text{True},\\; \\text{False}] \\implies \\text{sum()} = 1 \\text{ (vị trí thứ 3)}"
      ],
      "Phân tích bẫy phương án sai: FN là `(p < .3) & (y == 1)`; TP là `(p >= .3) & (y == 1)`; TN là `(p < .3) & (y == 0)`."
    ]
  }
}));
