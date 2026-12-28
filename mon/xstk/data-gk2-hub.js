// Dữ liệu bài tập tự luận mẫu (có lời giải trình bày chuẩn) trích từ MAT1052 Study Hub (GK2: 37 dạng).
window.XSTK_GK2_HUB = {
  "1.1": {
    "dang": "1.1",
    "week": 1,
    "title": "Chọn đơn vị quan sát và tổ chức khung dữ liệu",
    "stem": "Một nhóm nghiên cứu đo thời gian phản xạ của 20 người. Theo kế hoạch, mỗi người thực hiện 4 lượt ở từng mức 20, 24 và 28 °C. Dữ liệu thực có đủ 4 lượt ở mỗi mức 20 và 24 °C, nhưng ở 28 °C mỗi người chỉ có 3 lượt đo.",
    "parts": [
      {
        "q": "Đề xuất cấu trúc một khung dữ liệu trong đó mỗi hàng là một lượt đo thực có: nêu tên và ý nghĩa các cột cần thiết, chỉ ra cột hoặc tổ hợp cột nhận diện duy nhất một lượt đo. Phân biệt một lượt đo với một người tham gia.",
        "a": "Các cột: `ma_nguoi` (mã người), `nhiet_do` (mức nhiệt độ), `luot` (số thứ tự lượt trong mức đó), `thoi_gian` (thời gian phản xạ). Tổ hợp (`ma_nguoi`, `nhiet_do`, `luot`) nhận diện duy nhất một hàng. Một người ứng với 11 hàng, nên số hàng không phải số người."
      },
      {
        "q": "Tính số hàng của khung dữ liệu ở ý a. Nếu lập bảng tóm tắt có một hàng cho mỗi cặp (người tham gia, mức nhiệt độ), bảng đó có bao nhiêu hàng?",
        "a": "Khung dữ liệu có $20(4+4+3)=220$ $20\\times3=60$"
      },
      {
        "q": "Mô tả cách tính một giá trị thời gian phản xạ trung bình cho mỗi người sao cho ba mức có trọng số bằng nhau. So sánh với cách lấy trung bình trực tiếp tất cả các lượt đo thực có của người đó.",
        "a": "Tính trung bình riêng ở từng mức rồi lấy trung bình cộng của ba số đó, mỗi mức có trọng số $\\dfrac13$ $\\dfrac{4}{11},\\ \\dfrac{4}{11},\\ \\dfrac{3}{11}$"
      },
      {
        "q": "Hai cách tính có thể khác nhau vì đâu?\n Số lượt đo ở ba mức khác nhau.\n Nhiệt độ được lưu bằng số.\n Mỗi người đều được đo ở đủ ba mức.",
        "a": "A. Nếu ba mức có số lượt bằng nhau thì hai cách cho cùng kết quả."
      }
    ]
  },
  "1.2": {
    "dang": "1.2",
    "week": 1,
    "title": "Phân biệt kiểu biến thống kê với kiểu lưu trữ",
    "stem": "Một thư viện lưu mã thẻ, loại thẻ, số lượt mượn, số ngày giữ sách trung bình và việc có trả sách trễ hạn trong tháng. Bảng dưới là một trích đoạn.\n Mã thẻ Loại thẻ Số lượt mượn Số ngày giữ sách Trễ hạn \n $201$ ưu tiên $0$ — không \n $202$ ưu tiên $4$ $7$ có \n $203$ thường $1$ $10$ có \n $204$ thường $1$ $5{,}5$ không \n $205$ thường $1$ $8{,}5$ không",
    "parts": [
      {
        "q": "Phân loại từng biến trong năm cột theo ý nghĩa thống kê (phân loại hoặc số; với biến phân loại nêu danh nghĩa/thứ bậc, với biến số nêu rời rạc/liên tục). Giải thích sự khác nhau giữa số 0 ở cột số lượt mượn và dấu thiếu ở cột số ngày giữ sách.",
        "a": "Mã thẻ: phân loại danh nghĩa. Loại thẻ: phân loại danh nghĩa (thứ bậc nếu coi ưu tiên cao hơn thường). Số lượt mượn: số, rời rạc. Số ngày giữ sách: số, liên tục. Trễ hạn: phân loại danh nghĩa, hai giá trị. Số 0 là giá trị đếm được: bạn đọc đó không mượn lượt nào. Dấu — nghĩa là không có giá trị để ghi, không phải bằng 0."
      },
      {
        "q": "Trong bảng đã cho, tính tỷ lệ trễ hạn riêng cho mỗi loại thẻ. Tính số lượt mượn trung bình của nhóm ưu tiên trước và sau khi loại mọi hàng có ô thiếu.",
        "a": "Tỷ lệ trễ hạn: thường $\\dfrac{1}{3}$ $\\dfrac{1}{2}$ $2$ $4$"
      },
      {
        "q": "Nếu dùng bảng sau khi loại hàng thiếu để mô tả toàn bộ nhóm ưu tiên, loại bạn đọc nào có thể bị bỏ sót? Dựa vào hàng bị loại để giải thích.",
        "a": "Bỏ sót những bạn đọc thuộc nhóm ưu tiên không mượn lượt nào. Hàng mã 201 bị loại vì thiếu số ngày giữ sách, mà số ngày giữ sách thiếu chính vì số lượt mượn bằng 0. Bỏ hàng này làm số lượt mượn trung bình cao lên."
      },
      {
        "q": "Nếu đổi các mã 201–205 thành chữ cái A, B, C,… thì kết quả nào thay đổi?\n Số bạn đọc thuộc nhóm ưu tiên.\n Giá trị trung bình số học của cột mã không còn tính được.\n Tỷ lệ trễ hạn của mỗi loại thẻ.",
        "a": "B. Mã chỉ dùng để nhận diện nên đổi nhãn không ảnh hưởng các phép đếm và tỷ lệ."
      }
    ]
  },
  "1.3": {
    "dang": "1.3",
    "week": 1,
    "title": "Phân biệt khẳng định mô tả, khái quát hóa, liên hệ, nhân quả và dự đoán",
    "stem": "Một công ty đăng phiếu khảo sát tự nguyện về số giờ đào tạo và điểm đánh giá công việc (thang 5).\n Số giờ đào tạo Số nhân viên Điểm đánh giá trung bình \n Dưới 10 $40$ $3{,}9$ \n Từ 10 đến 20 $110$ $4{,}2$ \n Trên 20 $50$ $4{,}4$",
    "parts": [
      {
        "q": "Tính điểm đánh giá trung bình của toàn bộ người trả lời theo đúng trọng số.",
        "a": "$\\dfrac{40\\cdot3{,}9+110\\cdot4{,}2+50\\cdot4{,}4}{200}=\\dfrac{838}{200}=4{,}19$"
      },
      {
        "q": "Dựa vào bảng, viết một khẳng định mô tả về người trả lời, một khẳng định liên hệ giữa số giờ đào tạo và điểm đánh giá, và một câu hỏi dự đoán điểm đánh giá cho một nhân viên mới.",
        "a": "Mô tả: trong 200 người trả lời, 110 người thuộc nhóm “Từ 10 đến 20”. Liên hệ: trong số người trả lời, nhóm có số giờ đào tạo nhiều hơn có điểm đánh giá trung bình cao hơn. Dự đoán: một nhân viên chưa có điểm đánh giá, thuộc nhóm “Trên 20”, có thể đạt điểm đánh giá khoảng bao nhiêu? Chấp nhận cách viết khác nếu đúng loại."
      },
      {
        "q": "Nêu loại dữ liệu cần bổ sung để có cơ sở suy rộng kết quả về điểm đánh giá ra toàn công ty. Giải thích vì sao bảng tự nguyện hiện có chưa đủ.",
        "a": "Cần dữ liệu từ một mẫu chọn ngẫu nhiên trong danh sách nhân viên toàn công ty và theo dõi tỷ lệ không trả lời. Bảng hiện có chỉ gồm người tự nguyện; họ có thể khác những người không trả lời về cả số giờ đào tạo lẫn điểm đánh giá."
      },
      {
        "q": "Kết luận nào được bảng hỗ trợ trực tiếp?\n Điểm đánh giá của một người mới ở nhóm giữa chắc chắn bằng 4,2.\n Đào tạo thêm giờ sẽ làm điểm của mỗi nhân viên tăng.\n Trong số người trả lời, điểm đánh giá trung bình tăng qua ba nhóm.",
        "a": "C. Bảng chỉ cho trung bình từng nhóm của người trả lời, không cho thấy tác động lên từng người hay giá trị của người mới."
      }
    ]
  },
  "2.1": {
    "dang": "2.1",
    "week": 2,
    "title": "Lập bảng tần số và chọn mẫu số khi tính tỷ lệ",
    "stem": "Một khoa xét học bổng theo hai chương trình.\n Chương trình Được Không được \n A $45$ $45$ \n B $105$ $45$",
    "parts": [
      {
        "q": "Bổ sung vào bảng số hồ sơ của từng chương trình, tổng số hồ sơ được và không được, và tổng số hồ sơ của cả hai chương trình. Tính tỷ lệ được học bổng trong từng chương trình.",
        "a": "Tổng theo hàng: A 90, B 150. Tổng theo cột: được 150, không được 90. Tổng chung 240. Tỷ lệ được học bổng: A $\\dfrac{45}{90}=50\\%$ $\\dfrac{105}{150}=70\\%$"
      },
      {
        "q": "Trong số hồ sơ được học bổng, bao nhiêu phần trăm thuộc A? So sánh với tỷ lệ được học bổng trong A.",
        "a": "$\\dfrac{45}{150}=30\\%$ $50\\%$"
      },
      {
        "q": "Giả sử hai chương trình có số hồ sơ bằng nhau và tỷ lệ được học bổng trong từng chương trình không đổi. Tính tỷ lệ được học bổng chung của cả hai chương trình.",
        "a": "$\\dfrac{50\\%+70\\%}{2}=60\\%$"
      },
      {
        "q": "Vì sao tỷ lệ được học bổng chung trong tình huống ở ý c khác tỷ lệ chung tính từ bảng ban đầu?\n Tổng hai tỷ lệ riêng phải bằng $100\\%$ \n Tỷ lệ riêng của A tăng.\n Trọng số của hai chương trình thay đổi.",
        "a": "C. Tỷ lệ chung ban đầu là $\\dfrac{150}{240}=62{,}5\\%$"
      }
    ]
  },
  "2.2": {
    "dang": "2.2",
    "week": 2,
    "title": "Tính và so sánh đặc trưng trung tâm, độ phân tán",
    "stem": "Khối lượng (g) của năm gói lấy từ hai dây chuyền được ghi như sau.\n Dây chuyền Gói 1 Gói 2 Gói 3 Gói 4 Gói 5 \n A $197$ $199$ $200$ $201$ $203$ \n B $195$ $197$ $199$ $213$ $221$",
    "parts": [
      {
        "q": "Với từng dây chuyền, tính trung bình, trung vị và tổng bình phương độ lệch của năm giá trị so với trung bình của chính dây chuyền đó.",
        "a": "A: trung bình 200, trung vị 200, tổng bình phương độ lệch 20. B: trung bình 205, trung vị 199, tổng bình phương độ lệch 520."
      },
      {
        "q": "Tính phương sai mẫu của từng dây chuyền. Dựa vào phương sai, xác định dây chuyền có khối lượng ổn định hơn theo nghĩa ít biến động hơn. Ghi đơn vị của phương sai.",
        "a": "$s_A^2=\\dfrac{20}{4}=5$ $s_B^2=\\dfrac{520}{4}=130$"
      },
      {
        "q": "Trắc nghiệm. Nếu chỉ giữ trung bình gộp của cả 10 gói và không giữ dữ liệu riêng từng dây chuyền, cặp thông tin nào không xác định được chỉ từ trung bình gộp?\n Trung bình gộp và số dây chuyền đã nêu trong đề.\n Trung bình và phương sai mẫu riêng của từng dây chuyền.\n Số gói và số dây chuyền đã nêu trong đề.\n Tổng của 10 giá trị và trung bình gộp (biết có 10 gói).",
        "a": "B. Tổng của 10 giá trị bằng 10 lần trung bình gộp, nhưng không tách được tổng này thành phần của A và của B."
      },
      {
        "q": "Để thể hiện cả vị trí và độ phân tán với 5 điểm mỗi nhóm, chọn hình nào?\n Một biểu đồ tròn.\n Hai biểu đồ điểm dùng chung thang đo.\n Hai cột biểu diễn trung bình.",
        "a": "B. Biểu đồ điểm giữ lại từng giá trị; hai cột trung bình làm mất độ phân tán."
      }
    ]
  },
  "2.3": {
    "dang": "2.3",
    "week": 2,
    "title": "Ảnh hưởng của một giá trị ngoại lai đến các đặc trưng",
    "stem": "Quãng đường giao hàng (km) đã sắp xếp là 3, 5, 6, 9, 9, 10, 10, 11, 13, 14. Sau kiểm tra, giá trị cuối được sửa thành 32.",
    "parts": [
      {
        "q": "Tính trung bình, trung vị, khoảng biến thiên và IQR trước và sau khi sửa. Lấy tứ phân vị là trung vị của hai nửa mẫu.",
        "a": "Trước: trung bình 9, trung vị 9,5, khoảng biến thiên 11, IQR $=11-6=5$"
      },
      {
        "q": "Tính hàng rào trên $Q_3+1{,}5\\,\\mathrm{IQR}$",
        "a": "Hàng rào trên là $11+1{,}5\\cdot5=18{,}5$"
      },
      {
        "q": "Thay giá trị 14 ban đầu bằng $k\\ge14$ $k$",
        "a": "Chín giá trị đầu có tổng 76. Cần $\\dfrac{76+k}{10}\\ge11$ $k\\ge34$ $k=34$"
      },
      {
        "q": "Chọn nhận định đúng cho phép sửa trên.\n Trung vị và IQR có thể cùng giữ nguyên dù trung bình tăng.\n Trung vị tăng vì tổng tăng.\n IQR tăng cùng lượng với khoảng biến thiên.",
        "a": "A. Trung vị và tứ phân vị chỉ phụ thuộc các giá trị ở giữa mỗi nửa, không phụ thuộc giá trị lớn nhất."
      }
    ]
  },
  "3.1": {
    "dang": "3.1",
    "week": 3,
    "title": "Thiết kế, đọc biểu đồ và ảnh hưởng của lựa chọn trục",
    "stem": "Sản lượng hai quý liên tiếp là 50 và 52 nghìn tấn. Báo cáo dùng biểu đồ cột có đáy ở 49 nghìn tấn.",
    "parts": [
      {
        "q": "Tính phần trăm tăng từ quý thứ nhất sang quý thứ hai và tỷ số chiều cao phần cột nhìn thấy của quý thứ hai so với quý thứ nhất khi trục tung bắt đầu tại 49 nghìn tấn.",
        "a": "Mức tăng $\\dfrac{52-50}{50}=4\\%$ $\\dfrac{52-49}{50-49}=\\dfrac{3}{1}=3$"
      },
      {
        "q": "Mô tả đặc tả biểu đồ cột đúng bằng giấy bút: nêu biến trên mỗi trục, đơn vị, giới hạn dưới của trục tung, chiều cao hai cột và một câu chú thích về mức tăng. Có thể vẽ phác thay cho mô tả nếu thể hiện đủ các thành phần.",
        "a": "Trục hoành: quý (thứ nhất, thứ hai). Trục tung: sản lượng (nghìn tấn), bắt đầu từ 0. Hai cột cao 50 và 52. Chú thích: “Sản lượng tăng $4\\%$"
      },
      {
        "q": "Tìm giá trị $h",
        "a": "$52-h=2(50-h)$ $h=48$"
      },
      {
        "q": "Điều nào giải thích sự phóng đại trong báo cáo?\n Sản lượng thực tế đã tăng gấp 3 lần.\n Cắt trục làm giảm phần chiều cao dùng làm mẫu số khi so sánh hai cột.\n Đổi sang đơn vị nhỏ hơn sẽ khắc phục được.",
        "a": "B. Đáy cột càng gần giá trị nhỏ thì phần nhìn thấy của cột thấp càng ngắn và tỷ số càng lớn. Đổi đơn vị không làm tỷ số thay đổi."
      },
      {
        "q": "Trắc nghiệm Python. Biểu đồ sau thể hiện dữ liệu thế nào?\n `plt.bar([1, 2], [50, 52])\nplt.ylim(49, 53)` Phần cột nhìn thấy cao 1 và 3, dù giá trị chỉ tăng 2 nghìn tấn.\n Lệnh đã đổi hai giá trị thành 49 và 53.\n Dữ liệu đã được chuẩn hóa về phần trăm.\n Chiều cao nhìn thấy có tỷ số $\\displaystyle \\frac{52}{50}$",
        "a": "A. `ylim` chỉ đổi khoảng hiển thị của trục tung, không đổi dữ liệu."
      }
    ]
  },
  "3.2": {
    "dang": "3.2",
    "week": 3,
    "title": "Trực quan hóa đồng thời nhiều biến",
    "stem": "Sáu cá thể chim có số đo sau.\n Loài Chiều dài cánh (mm) Khối lượng (g) \n A $181$ $3.500$ \n A $183$ $3.700$ \n B $196$ $3.900$ \n B $200$ $4.300$ \n C $205$ $5.000$ \n C $223$ $5.300$",
    "parts": [
      {
        "q": "Nêu đặc tả biểu đồ phân tán của sáu cá thể: biến và đơn vị trên mỗi trục, dấu hiệu phân biệt ba loài, chú giải và sáu tọa độ điểm. Không bắt buộc vẽ đúng tỷ lệ.",
        "a": "Trục hoành: chiều dài cánh (mm). Trục tung: khối lượng (g). Mỗi loài một ký hiệu, ví dụ A chấm tròn, B tam giác, C hình vuông, ghi trong chú giải. A: $\\left(181;3.500\\right)$ $\\left(183;3.700\\right)$ $\\left(196;3.900\\right)$ $\\left(200;4.300\\right)$ $\\left(205;5.000\\right)$ $\\left(223;5.300\\right)$"
      },
      {
        "q": "Tính chiều dài cánh trung bình và khối lượng trung bình riêng cho từng loài. Ghi ba cặp tọa độ trung bình vào một bảng.",
        "a": "Loài Chiều dài cánh trung bình (mm) Khối lượng trung bình (g) \n A $182$ $3.600$ \n B $198$ $4.100$ \n C $214$ $5.150$"
      },
      {
        "q": "Giả sử chỉ giữ lại ba điểm trung bình và bỏ sáu điểm cá thể. Nêu một câu hỏi cụ thể về mức biến thiên trong một loài mà bảng rút gọn không trả lời được. Minh họa bằng dữ liệu của C.",
        "a": "Ví dụ: hai cá thể thuộc C chênh nhau bao nhiêu về khối lượng? Dữ liệu gốc cho 5.000 và 5.300 g, chênh 300 g. Bảng rút gọn chỉ còn trung bình 5.150 g nên không tính được chênh lệch này."
      },
      {
        "q": "Có nên nối sáu điểm bằng đường theo thứ tự nhập dữ liệu?\n Không, thứ tự nhập không biểu thị một quá trình liên tục.\n Có, vì đã dùng ký hiệu để phân biệt loài.\n Có, vì chiều dài cánh là biến số.",
        "a": "A. Đường nối gợi ý một thứ tự như thời gian, trong khi sáu hàng có thể đổi chỗ mà dữ liệu không đổi."
      },
      {
        "q": "Trắc nghiệm Python. `df` chứa sáu cá thể; các cột `loai`, `canh`, `khoi_luong` lần lượt là loài, chiều dài cánh và khối lượng. Kết quả của lệnh sau có bao nhiêu hàng và mỗi hàng là gì?\n `df.groupby(\"loai\")[[\"canh\", \"khoi_luong\"]].mean()` Ba hàng, mỗi hàng chứa hai giá trị trung bình của một loài.\n Hai hàng, mỗi hàng là một biến.\n Ba hàng, mỗi hàng là độ lệch chuẩn trong một loài.\n Sáu hàng, mỗi hàng là một cá thể.",
        "a": "A. `groupby` gom theo loài nên có một hàng cho mỗi loài."
      }
    ]
  },
  "3.3": {
    "dang": "3.3",
    "week": 3,
    "title": "So sánh kết quả có điều kiện với kết quả gộp",
    "stem": "Bảng dưới thống kê các yêu cầu; mỗi ô là số yêu cầu xử lý lỗi trên tổng số yêu cầu.\n Phạm vi Máy chủ 1 Máy chủ 2 \n Toàn bộ 31 trên 500 12 trên 500 \n Giờ cao điểm 3 trên 100 4 trên 100",
    "parts": [
      {
        "q": "Khôi phục số yêu cầu xử lý lỗi và tổng số yêu cầu ngoài giờ cao điểm cho từng máy chủ.",
        "a": "Ngoài giờ cao điểm: Máy chủ 1 có 28 trên 400; Máy chủ 2 có 8 trên 400."
      },
      {
        "q": "Tính tỷ lệ xử lý lỗi của từng máy chủ trong giờ cao điểm, ngoài giờ cao điểm và trên toàn bộ dữ liệu. Với mỗi phạm vi, xác định máy chủ có tỷ lệ cao hơn và chỉ ra phạm vi có hướng so sánh khác.",
        "a": "Phạm vi Máy chủ 1 Máy chủ 2 Cao hơn \n Giờ cao điểm $3\\%$ $4\\%$ Máy chủ 2 \n Ngoài giờ cao điểm $7\\%$ $2\\%$ Máy chủ 1 \n Toàn bộ $6{,}2\\%$ $2{,}4\\%$ Máy chủ 1 \n Giờ cao điểm có hướng so sánh khác hai phạm vi còn lại."
      },
      {
        "q": "Trắc nghiệm. Giả sử bảng gốc có một hàng cho mỗi yêu cầu, gồm khung giờ, máy chủ và trạng thái xử lý lỗi. Để so sánh tỷ lệ xử lý lỗi giữa hai máy chủ trong từng khung giờ bằng biểu đồ cột, đặc tả nào đúng?\n Giữ toàn bộ yêu cầu; tính tỷ lệ xử lý lỗi theo máy chủ trên toàn bộ dữ liệu rồi dùng cùng hai tỷ lệ đó cho cả hai khung giờ.\n Giữ toàn bộ yêu cầu; trong mỗi cặp (khung giờ, máy chủ), chia số yêu cầu xử lý lỗi cho tổng số yêu cầu của cặp đó; vẽ hai ô theo khung giờ, trục tung là tỷ lệ $\\left(\\%\\right)$ \n Chỉ giữ các yêu cầu xử lý lỗi; chiều cao cột là số yêu cầu xử lý lỗi chia cho số yêu cầu còn lại sau khi lọc.\n Giữ toàn bộ yêu cầu; trong mỗi khung giờ, chia số yêu cầu xử lý lỗi của từng máy chủ cho tổng số yêu cầu của cả hai máy chủ.",
        "a": "B. Tỷ lệ cần so sánh có điều kiện theo cả khung giờ lẫn máy chủ, nên mẫu số là tổng số yêu cầu của từng cặp."
      },
      {
        "q": "Một người lọc bỏ tất cả các yêu cầu xử lý thành công trước khi nhóm. Kết quả nào còn tính được trực tiếp?\n Tỷ lệ xử lý lỗi theo máy chủ.\n Số yêu cầu xử lý lỗi theo máy chủ và khung giờ.\n Tỷ lệ xử lý lỗi trên toàn bộ yêu cầu của mỗi khung giờ.",
        "a": "B. Lọc như vậy làm mất mẫu số, chỉ còn đếm được tử số."
      },
      {
        "q": "Trắc nghiệm Python. `df` có một hàng cho mỗi yêu cầu; `khung_gio` là khung giờ, `may_chu` là máy chủ, `loi` bằng 1 nếu xử lý lỗi và 0 nếu xử lý thành công. Chọn đoạn tính đúng tỷ lệ cần vẽ ở ý c.\n `g = [\"khung_gio\", \"may_chu\"]` `df.groupby(g)[\"loi\"].mean()`\n `df.groupby(g).size()`\n `df[df.loi == 1].groupby(g)[\"loi\"].mean()`\n `df.groupby(g)[\"loi\"].sum()`",
        "a": "A. Trung bình của biến chỉ nhận 0 và 1 trong mỗi nhóm chính là tỷ lệ số 1 của nhóm đó."
      }
    ]
  },
  "4.1": {
    "dang": "4.1",
    "week": 4,
    "title": "Đường hồi quy bình phương tối thiểu",
    "stem": "Để dự đoán $y$ $x$ \n $x$ $1$ $2$ $3$ $4$ $5$ \n $y$ $7$ $7$ $8$ $12$ $11$",
    "parts": [
      {
        "q": "Tính trung bình của $x$ $y$ $S_{xx}=\\sum(x_i-\\bar x)^2$ $S_{xy}=\\sum(x_i-\\bar x)(y_i-\\bar y)$ $y$ $x$",
        "a": "$\\bar x=3$ $\\bar y=9$ $S_{xx}=10$ $S_{xy}=13$ $\\dfrac{13}{10}=1{,}3$ $9-1{,}3\\cdot3=5{,}1$ $\\hat y=5{,}1+1{,}3x$"
      },
      {
        "q": "Tính giá trị dự đoán và phần dư (giá trị quan sát trừ giá trị dự đoán) ở $x=3$ $x=5$",
        "a": "Tại $x=3$ $9$ $8-9=-1$ $x=5$ $11{,}6$ $11-11{,}6=-0{,}6$"
      },
      {
        "q": "Tính tổng bình phương phần dư của cả năm quan sát đối với từng đường: đường hồi quy ở ý a và đường $y=x+6$",
        "a": "Đường hồi quy: phần dư $0{,}6$ $-0{,}7$ $-1$ $1{,}7$ $-0{,}6$ $5{,}1$ $0$ $-1$ $-1$ $2$ $0$ $6$"
      },
      {
        "q": "Nếu đổi đơn vị $y$ \n Tổng bình phương phần dư.\n Hệ số góc.\n Hệ số tương quan.",
        "a": "C. Hệ số góc nhân với 10, tổng bình phương phần dư nhân với 100, còn hệ số tương quan không có đơn vị."
      }
    ]
  },
  "4.2": {
    "dang": "4.2",
    "week": 4,
    "title": "Hai đường hồi quy và biến chỉ báo",
    "stem": "Bốn cuốn sách có số đo dưới đây. Thể tích $x$ $y$ $D=1$ $D=0$ \n Cuốn $x$ $y$ Bìa \n $I$ $1$ $2$ Mềm \n II $3$ $4$ Mềm \n III $1$ $7$ Cứng \n IV $3$ $13$ Cứng",
    "parts": [
      {
        "q": "Vẽ phác biểu đồ phân tán của bốn cuốn (trục hoành $x$ $y$ $\\hat y=a+bx+cD$ $e_i=y_i-\\hat y_i$ $a,b,c$ \n Phương pháp bình phương tối thiểu chọn $a,b,c$ $S(a,b,c)=\\sum e_i^2$ $S$ \n $\\sum e_i=0,\\qquad \\sum x_ie_i=0,\\qquad \\sum D_ie_i=0.$ $a,b,c$",
        "a": "$e_1=2-a-b$ $e_2=4-a-3b$ $e_3=7-a-b-c$ $e_4=13-a-3b-c$ $4a+8b+2c=26$ $8a+20b+4c=60$ $2a+4b+2c=20$"
      },
      {
        "q": "Giải hệ ở ý a. Viết phương trình đường dự đoán cho bìa mềm và bìa cứng theo mô hình chung, vẽ cả hai đường lên biểu đồ ở ý a. Diễn giải hệ số của $D$",
        "a": "$a=-1$ $b=2$ $c=7$ $\\hat y=-1+2x$ $\\hat y=6+2x$ $1$ $-1$ $-1$ $1$ $=4$ $(100\\text{ g})^2$"
      },
      {
        "q": "Một sinh viên khớp riêng một đường thẳng qua hai điểm của mỗi loại bìa. Tính hệ số góc của từng đường và SSE của cách khớp riêng. So sánh với mô hình chung ở ý b, giải thích ràng buộc đối với hệ số góc trong mô hình chung và vì sao SSE khác nhau.",
        "a": "Hệ số góc riêng: bìa mềm $\\dfrac{4-2}{2}=1$ $\\dfrac{13-7}{2}=3$ $2$ $4$"
      },
      {
        "q": "Nếu đổi sang $D'=1$ \n Đổi dấu cả $b$ $c$ \n Giữ nguyên $a$ $c$ \n Giữ nguyên cả ba hệ số.\n Hệ số chặn thành $a+c$ $x$ $b$ $D'$ $-c$",
        "a": "D. Vì $D=1-D'$ $a+bx+cD=(a+c)+bx-cD'$"
      }
    ]
  },
  "4.3": {
    "dang": "4.3",
    "week": 4,
    "title": "Tương quan bằng 0 nhưng vẫn có quan hệ",
    "stem": "Cho $x$ $-2$ $-1$ $0$ $1$ $2$ $y=x^2+1$",
    "parts": [
      {
        "q": "Lập bảng năm cặp $(x, y)$ $x$ $y$",
        "a": "$x$ $-2$ $-1$ $0$ $1$ $2$ \n $y$ $5$ $2$ $1$ $2$ $5$ \n $\\bar x=0$ $S_{xy}=\\sum x_iy_i=0$ $\\pm x$ $S_{xx}$ $S_{yy}$ $r=0$"
      },
      {
        "q": "Dựng đường hồi quy tuyến tính $y$ $x$ $x=0$ $x=2$",
        "a": "Hệ số góc bằng 0 nên $\\hat y=\\bar y=3$ $x$ $x=0$ $1-3=-2$ $x=2$ $5-3=2$"
      },
      {
        "q": "Chỉ giữ ba cặp có $x\\ge0$ $S_{xy}$",
        "a": "Khi $x\\ge0$ $y$ $x$ $r$ $\\bar x=1$ $\\bar y=\\dfrac{8}{3}$ $S_{xy}=\\sum(x_i-1)y_i=4$"
      },
      {
        "q": "Vì sao mô hình tuyến tính toàn mẫu dễ gây hiểu nhầm?\n Vì tương quan bằng 0 chứng minh hai biến độc lập.\n Vì $y$ \n Vì quan hệ dạng chữ $U$",
        "a": "C. $y$ $x$"
      }
    ]
  },
  "5.1": {
    "dang": "5.1",
    "week": 5,
    "title": "Phân biệt biến cố xung khắc và biến cố độc lập",
    "stem": "Hai bộ lọc A và B gắn cờ các email. Trong 100 email, A gắn cờ 50 email, B gắn cờ 25 email và có 7 email bị cả hai gắn cờ. Chọn ngẫu nhiên một trong 100 email, mỗi email có xác suất được chọn như nhau.",
    "parts": [
      {
        "q": "Lập bảng tần số liên hợp $2\\times2$",
        "a": "B có B không Tổng \n A có $7$ $43$ $50$ \n A không $18$ $32$ $50$ \n Tổng $25$ $75$ $100$ \n Xác suất đúng một bộ lọc: $\\dfrac{43+18}{100}=\\dfrac{61}{100}$"
      },
      {
        "q": "Gọi $A$ $B$",
        "a": "$P(A)P(B)=\\dfrac{50}{100}\\cdot\\dfrac{25}{100}=\\dfrac{1}{8}$ $P(A\\cap B)=\\dfrac{7}{100}$ $A,B$ $P(A\\cap B)>0$ $A,B$"
      },
      {
        "q": "Giả sử vẫn có 100 email, A gắn cờ 50, B gắn cờ 25, nhưng không có email nào bị cả hai gắn cờ. Tính lại xác suất email được chọn bị ít nhất một bộ lọc gắn cờ và xét xem $A,B$",
        "a": "$P(A\\cup B)=\\dfrac{50+25}{100}=\\dfrac{3}{4}$ $P(A\\cap B)=0$ $P(A)P(B)>0$ $A,B$"
      },
      {
        "q": "Với hai biến cố có xác suất dương, khi chúng xung khắc thì điều gì xảy ra?\n Xác suất của hợp luôn bằng 1.\n Biết một biến cố xảy ra làm xác suất biến cố kia bằng 0.\n Hai biến cố độc lập.",
        "a": "B. $P(B\\mid A)=\\dfrac{P(A\\cap B)}{P(A)}=0$ $P(B)>0$"
      }
    ]
  },
  "5.2": {
    "dang": "5.2",
    "week": 5,
    "title": "Quy tắc cộng, quy tắc nhân và xác suất có điều kiện",
    "stem": "Túi có 3 thẻ đỏ và 8 thẻ xanh. Rút hai thẻ liên tiếp, không hoàn lại; ở mỗi lượt, mọi thẻ còn lại có khả năng được chọn như nhau.",
    "parts": [
      {
        "q": "Vẽ cây xác suất cho hai lượt rút, mỗi nhánh ghi loại thẻ và xác suất tương ứng tại lượt đó. Tính xác suất trong hai thẻ rút được có đúng một thẻ đỏ.",
        "a": "Lượt 1: đỏ $\\dfrac{3}{11}$ $\\dfrac{8}{11}$ $\\dfrac{2}{10}$ $\\dfrac{8}{10}$ $\\dfrac{3}{10}$ $\\dfrac{7}{10}$ $2\\cdot\\dfrac{3\\cdot8}{11\\cdot10}=\\dfrac{24}{55}$"
      },
      {
        "q": "Biết có ít nhất một thẻ đỏ, tính xác suất cả hai đều đỏ.",
        "a": "$P(\\text{cả hai})=\\dfrac{3}{55}$ $P(\\text{ít nhất một})=1-\\dfrac{8\\cdot7}{11\\cdot10}=\\dfrac{27}{55}$ $\\dfrac{1}{9}$"
      },
      {
        "q": "Nếu hoàn lại thẻ thứ nhất rồi trộn đều trước khi rút lượt hai, tính lại xác suất ở ý a và ý b. Chỉ ra các xác suất trên nhánh của cây thay đổi so với cách rút không hoàn lại.",
        "a": "Đúng một thẻ đỏ: $2\\cdot\\dfrac{3}{11}\\cdot\\dfrac{8}{11}=\\dfrac{48}{121}$ $\\dfrac{3^2}{11^2-8^2}=\\dfrac{3}{19}$"
      },
      {
        "q": "Trong phép rút không hoàn lại, biết lượt đầu được thẻ đỏ sẽ làm xác suất lượt sau được thẻ đỏ thế nào?\n Giữ nguyên, vì hai lượt có vai trò như nhau.\n Tăng, vì đã rút được một thẻ đỏ.\n Giảm, vì tỷ lệ thẻ đỏ còn lại giảm.",
        "a": "C. Tỷ lệ giảm từ $\\dfrac{3}{11}$ $\\dfrac{2}{10}$"
      }
    ]
  },
  "5.3": {
    "dang": "5.3",
    "week": 5,
    "title": "Xác suất toàn phần và công thức Bayes",
    "stem": "Kho có 16 phiếu cấu hình. Chọn ngẫu nhiên một phiếu (mỗi phiếu có xác suất được chọn như nhau), sau đó kiểm tra đúng một linh kiện theo nguồn ghi trên phiếu. Số phiếu cho trong bảng (trong đó $d$ \n Nguồn Số phiếu Xác suất phát hiện lỗi \n A $d+1$ $\\dfrac1{3}$ \n B $5$ $\\dfrac1{2}$ \n C $10-d$ $\\dfrac1{6}$",
    "parts": [
      {
        "q": "Nêu ba biến cố xung khắc (tương ứng ba nguồn) có hợp là biến cố $F$ $d$",
        "a": "Ba biến cố $A\\cap F$ $B\\cap F$ $C\\cap F$ $\\dfrac{d+1}{16}\\cdot\\dfrac1{3}=\\dfrac{d+1}{48}$ $\\dfrac{5}{16}\\cdot\\dfrac1{2}=\\dfrac{5}{32}$ $\\dfrac{10-d}{16}\\cdot\\dfrac1{6}=\\dfrac{10-d}{96}$"
      },
      {
        "q": "Tính $P(F)$ $P(A\\mid F)$ $d$ $A$ $P(A\\mid F)$",
        "a": "$P(F)=\\dfrac{27+d}{96}$ $P(A\\mid F)=\\dfrac{2(d+1)}{27+d}$ $F$"
      },
      {
        "q": "Tìm tất cả giá trị nguyên $d$ $P(A\\mid F)>P(C\\mid F)$ $C$",
        "a": "Hai xác suất có cùng mẫu số $P(F)>0$ $\\dfrac{d+1}{3}>\\dfrac{10-d}{6}$ $d\\in\\{3,4,5,6,7,8,9\\}$"
      },
      {
        "q": "Biết đã phát hiện lỗi, phát biểu nào đúng?\n Nguồn có nhiều phiếu nhất luôn có xác suất hậu nghiệm lớn nhất.\n Cả ba nguồn có xác suất như nhau vì chỉ kiểm tra một linh kiện.\n Xác suất hậu nghiệm của từng nguồn tỷ lệ với tích của tỷ trọng nguồn và xác suất phát hiện lỗi tại nguồn đó.\n Nguồn A luôn có xác suất hậu nghiệm bằng $\\dfrac1{3}$",
        "a": "C. Tử số của công thức Bayes là tích hai số đó, còn mẫu số chung cho cả ba nguồn."
      }
    ]
  },
  "6.1": {
    "dang": "6.1",
    "week": 6,
    "title": "Lập bảng phân phối xác suất và hàm phân phối tích lũy",
    "stem": "Gieo hai xúc xắc tám mặt cân đối, độc lập; các mặt ghi số từ 1 đến 8. $M$",
    "parts": [
      {
        "q": "Với mỗi số nguyên $k$ $M\\le k$ $k$ $F_M(k)=P(M\\le k)$",
        "a": "$M\\le k$ $k$ $k^2$ \n $k$ $1$ $2$ $3$ $4$ $5$ $6$ $7$ $8$ \n Số cặp $1$ $4$ $9$ $16$ $25$ $36$ $49$ $64$ \n $F_M(k)$ $\\dfrac{1}{64}$ $\\dfrac{1}{16}$ $\\dfrac{9}{64}$ $\\dfrac{1}{4}$ $\\dfrac{25}{64}$ $\\dfrac{9}{16}$ $\\dfrac{49}{64}$ $1$"
      },
      {
        "q": "Dùng hàm phân phối tích lũy ở ý a để lập bảng hàm khối xác suất gồm 8 giá trị $k$ $P(M=k)$",
        "a": "$P(M=k)=F_M(k)-F_M(k-1)=\\dfrac{2k-1}{64}$ \n $k$ $1$ $2$ $3$ $4$ $5$ $6$ $7$ $8$ \n $P(M=k)$ $\\dfrac{1}{64}$ $\\dfrac{3}{64}$ $\\dfrac{5}{64}$ $\\dfrac{7}{64}$ $\\dfrac{9}{64}$ $\\dfrac{11}{64}$ $\\dfrac{13}{64}$ $\\dfrac{15}{64}$ \n Tổng $\\dfrac{1+3+5+7+9+11+13+15}{64}=1$"
      },
      {
        "q": "Tính $P(1 $P(M=6\\mid M\\le6)$",
        "a": "$P(1 $P(M=6\\mid M\\le6)=\\dfrac{11}{36}$"
      },
      {
        "q": "Vì sao 8 giá trị của $M$ \n Chúng tương ứng với số cặp kết quả khác nhau.\n Các số lớn có xác suất xuất hiện cao hơn ở mỗi lượt.\n Kết quả của hai xúc xắc phụ thuộc nhau.",
        "a": "A. Có $2k-1$ $M=k$ $k$"
      }
    ]
  },
  "6.2": {
    "dang": "6.2",
    "week": 6,
    "title": "Nhận biết mô hình nhị thức, siêu bội hoặc Poisson",
    "stem": "Một lô có 40 sản phẩm, trong đó 6 sản phẩm lỗi. Xét hai quy trình riêng biệt, đều bắt đầu từ lô này và kiểm tra 3 lượt. Ở mỗi lượt, chọn ngẫu nhiên một sản phẩm trong số còn trong lô, mỗi sản phẩm còn lại có xác suất được chọn như nhau. Quy trình thứ nhất hoàn lại sản phẩm và trộn đều sau mỗi lượt; quy trình thứ hai không hoàn lại.",
    "parts": [
      {
        "q": "Với từng quy trình, gọi $X$ $X$ $X=1$",
        "a": "Có hoàn lại: $X$ $n=3$ $p=\\dfrac{3}{20}$ $P(X=1)=3\\cdot\\dfrac{3}{20}\\left(\\dfrac{17}{20}\\right)^{2}$ $X$ $P(X=1)=\\dfrac{\\binom{6}{1}\\binom{34}{2}}{\\binom{40}{3}}$"
      },
      {
        "q": "Với mỗi quy trình, tính xác suất gặp ít nhất một sản phẩm lỗi bằng biến cố bù.",
        "a": "Có hoàn lại: $1-\\left(\\dfrac{17}{20}\\right)^{3}$ $1-\\dfrac{\\binom{34}{3}}{\\binom{40}{3}}$"
      },
      {
        "q": "Xét một dây chuyền khác: số sản phẩm lỗi phát hiện trong một khoảng thời gian có phân phối Poisson với tham số bằng 3 nhân số phút quan sát. Tính xác suất phát hiện ít nhất một sản phẩm lỗi trong 30 giây. So sánh cách xác định số lần kiểm tra hoặc khoảng thời gian quan sát của mô hình này với hai quy trình ở ý a–b.",
        "a": "30 giây là $\\dfrac{1}{2}$ $\\lambda=3\\cdot\\dfrac{1}{2}=1{,}5$ $1-e^{-1{,}5}$"
      },
      {
        "q": "Khi lấy không hoàn lại, biết lượt đầu gặp sản phẩm lỗi có ảnh hưởng gì?\n Số lượt kiểm tra trở thành ngẫu nhiên.\n Xác suất gặp sản phẩm lỗi ở lượt sau tăng.\n Tỷ lệ sản phẩm lỗi còn lại giảm từ $\\displaystyle \\frac{6}{40}$ $\\displaystyle \\frac{5}{39}$",
        "a": "C. Sau lượt đầu còn 39 sản phẩm, trong đó 5 sản phẩm lỗi."
      }
    ]
  },
  "6.3": {
    "dang": "6.3",
    "week": 6,
    "title": "Kết hợp mô hình đếm rời rạc với xác suất có điều kiện",
    "stem": "Gọi $X$ $X$ $P(X=k)=\\dfrac{3^k}{k!}e^{-3}$",
    "parts": [
      {
        "q": "Tính $P(X=2)$ $P(X\\ge2)$",
        "a": "$P(X=2)=\\dfrac{9}{2}e^{-3}$ $P(X\\ge2)=1-P(X=0)-P(X=1)=1-4e^{-3}$"
      },
      {
        "q": "Tính riêng $P(X=2\\mid X\\ge1)$ $P(X=2\\mid X\\ge2)$ $e^{-3}$",
        "a": "$P(X=2\\mid X\\ge1)=\\dfrac{\\dfrac{9}{2}e^{-3}}{1-e^{-3}}$ $P(X=2\\mid X\\ge2)=\\dfrac{\\dfrac{9}{2}e^{-3}}{1-4e^{-3}}$"
      },
      {
        "q": "So sánh hai xác suất có điều kiện ở ý b và giải thích bằng cách so sánh hai mẫu số.",
        "a": "Hai phân số có cùng tử số vì $X=2$ $X=1$ $P(X=2\\mid X\\ge2)$"
      },
      {
        "q": "Biết có ít nhất một cuộc gọi, còn có thể dùng nguyên hàm khối xác suất $\\operatorname{Poisson}\\left(3\\right)$ $X$ \n Có, vì tham số là số nguyên.\n Không, phải chuẩn hóa lại trên các giá trị còn có thể xảy ra.\n Có, vì độ dài khoảng quan sát không đổi.",
        "a": "B. Khi loại $X=0$ $1-e^{-3}"
      }
    ]
  },
  "7.1": {
    "dang": "7.1",
    "week": 7,
    "title": "Hàm mật độ, hàm phân phối tích lũy, kỳ vọng và phương sai",
    "stem": "Tỷ lệ tải chuẩn hóa $X$ $f(x)=cx$ $[0,3]$ $[0,3]$",
    "parts": [
      {
        "q": "Tìm hằng số $c$ $f$ $F(x)=P(X\\le x)$ $x$ $[0,3]$",
        "a": "$\\displaystyle\\int_0^{3}cx\\,dx=\\dfrac{c\\cdot3^2}{2}=1$ $c=\\dfrac{2}{9}$ $F(x)=0$ $x $F(x)=\\dfrac{x^2}{9}$ $0\\le x\\le3$ $F(x)=1$ $x>3$"
      },
      {
        "q": "Tính $P\\left(\\dfrac{1}{2} $E(X)$ $\\operatorname{Var}(X)$",
        "a": "$P=F\\left(2\\right)-F\\left(\\dfrac{1}{2}\\right)=\\dfrac{4}{9}-\\dfrac{1}{36}=\\dfrac{5}{12}$ $E(X)=\\displaystyle\\int_0^{3}x\\cdot\\dfrac{2}{9}x\\,dx=2$ $E(X^2)=\\dfrac{9}{2}$ $\\operatorname{Var}(X)=\\dfrac{1}{2}$"
      },
      {
        "q": "Tìm trung vị bằng hàm phân phối tích lũy rồi so sánh với kỳ vọng.",
        "a": "$F(m)=\\dfrac12$ $m=\\dfrac{3}{\\sqrt2}\\approx2{,}121$ $E(X)=2=2$"
      },
      {
        "q": "Tại $x=3$ $f(3)=\\dfrac{2}{3}$ \n Mọi quan sát đều bằng 3.\n Xác suất để $X=3$ $\\dfrac{2}{3}$ \n Đó là giá trị mật độ ở biên, còn $P(X=3)$",
        "a": "C. Mật độ không phải xác suất; với biến liên tục, xác suất tại một điểm luôn bằng 0. Giá trị mật độ có thể lớn hơn 1."
      }
    ]
  },
  "7.2": {
    "dang": "7.2",
    "week": 7,
    "title": "Nhận biết và áp dụng phân phối đều, phân phối chuẩn",
    "stem": "Hai dây chuyền có thời gian xử lý trung bình 10 giây. A phân phối đều trên $[-2;22]$ $\\Phi(1)=0{,}8413$ $\\Phi(2)=0{,}9772$",
    "parts": [
      {
        "q": "Tính xác suất vượt 13 giây và vượt 16 giây cho từng dây chuyền.",
        "a": "A: $\\dfrac{22-13}{24}=\\dfrac{3}{8}$ $\\dfrac{1}{4}$ $1-\\Phi(1)=0{,}1587$ $1-\\Phi(2)=0{,}0228$"
      },
      {
        "q": "Tính xác suất nằm trong $[7;13]$",
        "a": "A: $\\dfrac{13-7}{24}=\\dfrac{1}{4}$ $2\\Phi(1)-1=0{,}6826$"
      },
      {
        "q": "Một yêu cầu dịch vụ quy định ít nhất $60\\%$ $[7;13]$",
        "a": "A đạt $25\\%$ $68{,}26\\%$ $60\\%$"
      },
      {
        "q": "Vì sao cùng trung bình mà xác suất vượt 16 giây của hai dây chuyền khác nhau?\n Phân phối chuẩn có kỳ vọng lớn hơn 10.\n Phân phối đều có xác suất dương tại từng điểm.\n Hai phân phối có miền giá trị và hình dạng khác nhau.",
        "a": "C. Trung bình chỉ cho biết tâm; xác suất đuôi phụ thuộc cách phân bố quanh tâm."
      }
    ]
  },
  "7.3": {
    "dang": "7.3",
    "week": 7,
    "title": "Luật số lớn và định lý giới hạn trung tâm",
    "stem": "Một cảm biến báo nhiệt độ $X$ $d+1$ $d+5$ $\\dfrac12$ $d$ $M_n$ $n$",
    "parts": [
      {
        "q": "Từ hai giá trị có thể xảy ra, tính $E(X)$ $\\operatorname{Var}(X)$ $E(M_n)$ $\\operatorname{Var}(M_n)$",
        "a": "$E(X)=d+3$ $\\operatorname{Var}(X)=4$ $E(M_n)=d+3$ $\\operatorname{Var}(M_n)=\\dfrac{4}{n}$ $\\operatorname{Var}(X_1+\\cdots+X_n)=n\\operatorname{Var}(X)$"
      },
      {
        "q": "Dùng bất đẳng thức Chebyshev để tìm cận trên của $P\\left(|M_n-(d+3)|\\ge\\dfrac12\\right)$ $n$ $n=100$ $\\dfrac1{25}$ $n$",
        "a": "Cận $\\dfrac{4/n}{(1/2)^2}=\\dfrac{16}{n}$ $n=100$ $\\dfrac{4}{25}$ $\\dfrac{16}{n}\\le\\dfrac1{25}$ $n\\ge400$"
      },
      {
        "q": "Đặt $n=100$ $P\\left(M_n\\le d+3+\\dfrac{d-5}{10}\\right)$ $\\Phi(z)$ $\\dfrac12$ $d=3$ $d=8$",
        "a": "Sai số chuẩn $\\dfrac{2}{\\sqrt{100}}=\\dfrac{1}{5}$ $z=\\dfrac{d-5}{10}:\\dfrac{1}{5}=\\dfrac{d-5}{2}$ $\\Phi\\left(\\dfrac{d-5}2\\right)$ $d=3$ $z $\\dfrac12$ $d=8$ $z>0$ $\\dfrac12$"
      },
      {
        "q": "Chọn nhận định đúng về hai kết quả ở ý b và ý c.\n Độ lệch chuẩn của một lần đo giảm khi tăng $n$ \n Cận Chebyshev là xác suất chính xác.\n Luật số lớn khẳng định $M_n$ \n Định lý giới hạn trung tâm cho xấp xỉ xác suất sau chuẩn hóa, còn Chebyshev cho cận trên dựa vào phương sai.",
        "a": "D. Chebyshev đúng với mọi phân phối có phương sai hữu hạn nên thường cho cận rộng; độ lệch chuẩn của $M_n$ $n$ $X$"
      }
    ]
  },
  "8.1": {
    "dang": "8.1",
    "week": 8,
    "title": "Từ dữ liệu quan sát đến thống kê mô tả và xác suất thực nghiệm",
    "stem": "Bảng ghi số chuyến xe trễ giờ mỗi ngày.\n Số chuyến trễ $0$ $1$ $2$ $3$ $4$ $5$ \n Số ngày $7$ $4$ $3$ $2$ $2$ $2$",
    "parts": [
      {
        "q": "Tính tổng số ngày quan sát (cỡ mẫu), trung vị và trung bình của số chuyến trễ mỗi ngày, kể cả những ngày không có chuyến trễ.",
        "a": "Cỡ mẫu 20. Trung vị 1 chuyến. Trung bình $\\dfrac{34}{20}=1{,}7$"
      },
      {
        "q": "Chọn ngẫu nhiên một ngày trong bảng, mỗi ngày có xác suất được chọn như nhau. Tính xác suất ngày đó có ít nhất 2 chuyến trễ. Sau đó tính xác suất này khi biết ngày được chọn có chuyến trễ.",
        "a": "$\\dfrac{9}{20}$ $\\dfrac{9}{13}$"
      },
      {
        "q": "Đặt một thẻ cho mỗi ngày trong bảng và bổ sung $d$ $d$ $K$ $K$ $P(K=k)$ $d$ $F_K(1)=P(K\\le1)$",
        "a": "Có $20+d$ $11+d$ $K\\in\\{0,1,2\\}$ $D=(20+d)(19+d)$ $P(K=0)=\\dfrac{(11+d)(10+d)}{D}$ $P(K=1)=\\dfrac{18(11+d)}{D}$ $P(K=2)=\\dfrac{72}{D}$ $F_K(1)=1-\\dfrac{72}{D}$"
      },
      {
        "q": "Muốn dùng tỷ lệ ngày có ít nhất 2 chuyến trễ trong bảng để dự báo tỷ lệ tương ứng ở tháng tới, cần giả định gì?\n Các ngày quan sát đại diện hợp lý cho điều kiện vận hành sắp tới.\n Tổng tần số là số chẵn.\n Dữ liệu có trung vị bằng trung bình.",
        "a": "A. Nếu điều kiện vận hành thay đổi, tỷ lệ trong quá khứ không còn là ước lượng phù hợp."
      }
    ]
  },
  "8.2": {
    "dang": "8.2",
    "week": 8,
    "title": "Kết hợp xác suất toàn phần và Bayes theo bối cảnh",
    "stem": "Trong một quần thể, $4\\%$ $90\\%$ $5\\%$",
    "parts": [
      {
        "q": "Giả sử có 10.000 người thuộc quần thể thứ nhất. Lập bảng $2\\times2$",
        "a": "Dương tính Âm tính Tổng \n Có tình trạng $360$ $40$ $400$ \n Không có tình trạng $480$ $9.120$ $9.600$ \n Tổng $840$ $9.160$ $10.000$ \n Xác suất cần tìm: $\\dfrac{360}{840}=\\dfrac{3}{7}$"
      },
      {
        "q": "Ở quần thể thứ hai, tỷ lệ người có tình trạng là $10\\%$",
        "a": "$\\dfrac{0{,}1\\cdot0{,}9}{0{,}1\\cdot0{,}9+0{,}9\\cdot0{,}05}=\\dfrac{2}{3}$"
      },
      {
        "q": "Trong hai quần thể, nơi nào có tỷ lệ người không có tình trạng trong số những người có kết quả dương tính cao hơn? Tính tỷ lệ này ở mỗi quần thể và giải thích vì sao mẫu số khác với mẫu số của tỷ lệ $5\\%$",
        "a": "Quần thể thứ nhất: $\\dfrac{4}{7}$ $\\dfrac{1}{3}$ $5\\%$"
      },
      {
        "q": "Vì sao cùng một kết quả dương tính ở hai nơi có giá trị thông tin khác nhau?\n Tỷ lệ người có tình trạng ban đầu khác nhau.\n Mỗi lần kiểm tra chỉ có hai kết quả.\n Tỷ lệ phát hiện đúng tăng lên ở nơi có nhiều người có tình trạng.",
        "a": "A. Hai đặc tính của phép kiểm tra không đổi; chỉ tỷ lệ người có tình trạng ban đầu khác nhau, nên kết quả Bayes khác nhau."
      }
    ]
  },
  "8.3": {
    "dang": "8.3",
    "week": 8,
    "title": "Lập phân phối lợi nhuận và đánh giá nhiều lần bán độc lập",
    "stem": "Mỗi vé bán được sử dụng mang lại lãi 3 trăm nghìn đồng, vé bị hoàn gây lỗ 1 trăm nghìn đồng. Xác suất một vé bị hoàn là 0,2 và các vé độc lập.",
    "parts": [
      {
        "q": "Gọi $X$ $X$",
        "a": "$P(X=3)=0{,}8$ $P(X=-1)=0{,}2$ $E(X)=2{,}2$ $\\operatorname{Var}(X)=2{,}56$"
      },
      {
        "q": "Gọi $K$ $S$ $S$ $K$ $S$ $K$",
        "a": "$S=3(100-K)-1K=300-4K$ $E(S)=100\\cdot2{,}2=220$ $\\operatorname{SD}(S)=\\sqrt{100\\cdot2{,}56}=16$ $K$ $(100;0{,}2)$ $E(K)=20$ $\\operatorname{SD}(K)=4$ $E(S)=300-4\\cdot20=220$ $\\operatorname{SD}(S)=4\\cdot4=16$"
      },
      {
        "q": "Dùng định lý giới hạn trung tâm xấp xỉ xác suất tổng lợi nhuận dưới 204 trăm nghìn đồng, bỏ qua hiệu chỉnh liên tục. Cho $\\Phi(-1)=0{,}1587$",
        "a": "$z=\\dfrac{204-220}{16}=-1$ $\\Phi(-1)=0{,}1587$"
      },
      {
        "q": "Nếu các vé hoàn thường xuất hiện cùng nhau theo đợt, bước nào phải xem lại trước tiên?\n Phép cộng phương sai dựa trên độc lập.\n Tính tuyến tính của kỳ vọng.\n Công thức lợi nhuận theo số vé hoàn.",
        "a": "A. Kỳ vọng của tổng luôn bằng tổng kỳ vọng; phương sai của tổng chỉ bằng tổng phương sai khi các hiệp phương sai bằng 0."
      }
    ]
  },
  "9.1": {
    "dang": "9.1",
    "week": 9,
    "title": "Khoảng tin cậy cho trung bình khi chưa biết phương sai",
    "stem": "Khối lượng của một mẫu chuột được ghi theo tần số. Giả sử các quan sát được chọn ngẫu nhiên, độc lập từ một tổng thể chuẩn.\n Khối lượng (g) $19$ $24$ $29$ $34$ $39$ \n Số con $1$ $8$ $7$ $8$ $1$",
    "parts": [
      {
        "q": "Tính cỡ mẫu $n$ $n-1$",
        "a": "$n=25$ $\\bar x=29$ $\\sum f_i(x_i-\\bar x)^2=600$ $s^2=\\dfrac{600}{24}=25$ $g^{2}$"
      },
      {
        "q": "Chọn phân phối dùng để xác định giá trị tới hạn và lập khoảng tin cậy hai phía $95\\%$ $t$",
        "a": "Chưa biết phương sai tổng thể và tổng thể chuẩn nên dùng phân phối $t$ $\\widehat{SE}=\\sqrt{\\dfrac{s^2}{n}}=\\sqrt{\\dfrac{600}{24\\cdot25}}=1$ $29\\pm2{,}064\\cdot1$ $(26{,}936;\\ 31{,}064)$"
      },
      {
        "q": "Nếu chỉ đổi đơn vị từ g sang mg, trung bình, phương sai và hai đầu mút thay đổi thế nào?",
        "a": "Trung bình và hai đầu mút nhân với 1.000; phương sai nhân với $1000^2=1\\,000\\,000$"
      },
      {
        "q": "Khoảng vừa lập ước lượng đại lượng nào?\n Khoảng chứa đúng $95\\%$ \n Khối lượng của con chuột tiếp theo, với xác suất $95\\%$ \n Khối lượng trung bình của tổng thể.",
        "a": "C. Khoảng tin cậy được lập cho tham số $\\mu$"
      }
    ]
  },
  "9.2": {
    "dang": "9.2",
    "week": 9,
    "title": "Khoảng tin cậy xấp xỉ chuẩn cho tỷ lệ",
    "stem": "Một mẫu ngẫu nhiên đơn từ tổng thể rất lớn được hỏi có dùng thư viện vào cuối tuần hay không. Kết quả như sau.\n Kết quả Có Không Tổng \n Khảo sát $320$ $1280$ $1600$",
    "parts": [
      {
        "q": "Kiểm tra điều kiện xấp xỉ và lập khoảng tin cậy $95\\%$ $z=1{,}96$",
        "a": "Số trả lời có 320 và số trả lời không 1280 đều không nhỏ hơn 10. $\\hat p=\\dfrac{320}{1600}=0{,}2$ $\\widehat{SE}=\\sqrt{\\dfrac{0{,}2\\cdot0{,}8}{1600}}=0{,}01$ $0{,}2\\pm1{,}96\\cdot0{,}01=(0{,}1804;\\ 0{,}2196)$"
      },
      {
        "q": "Từ khoảng ở ý a, suy ra khoảng tin cậy cho tỷ lệ trả lời không. Kiểm tra bằng cách lập khoảng trực tiếp từ số trả lời không.",
        "a": "Lấy 1 trừ hai đầu mút rồi đổi thứ tự: $(0{,}7804;\\ 0{,}8196)$ $0{,}8\\pm1{,}96\\sqrt{\\dfrac{0{,}8\\cdot0{,}2}{1600}}$"
      },
      {
        "q": "Dùng tỷ lệ mẫu ở ý a làm tỷ lệ dự kiến, tính cỡ mẫu tối thiểu để biên sai số của khoảng tin cậy xấp xỉ chuẩn $95\\%$",
        "a": "$n=\\left\\lceil\\dfrac{1{,}96^2\\cdot0{,}2\\cdot0{,}8}{0{,}03^2}\\right\\rceil=683$"
      },
      {
        "q": "Nếu 1600 người này thực ra tự nguyện tham gia, vấn đề nào xuất hiện?\n Tỷ lệ chắc chắn bị ước lượng quá cao.\n Tỷ lệ mẫu không còn tính được.\n Biên sai số không phản ánh được sai lệch do tự chọn tham gia.",
        "a": "C. Công thức biên sai số chỉ tính dao động của việc chọn ngẫu nhiên. Chiều của sai lệch do tự nguyện chưa biết được từ dữ liệu này."
      }
    ]
  },
  "9.3": {
    "dang": "9.3",
    "week": 9,
    "title": "Diễn giải mức tin cậy, sai số chuẩn và biên sai số",
    "stem": "Ba nhóm lấy mẫu ngẫu nhiên đơn từ cùng một tổng thể rất lớn để ước lượng tỷ lệ hộ có lắp điện mặt trời. Cả ba đều quan sát tỷ lệ mẫu bằng 0,5 và lập khoảng tin cậy hai phía bằng phương pháp xấp xỉ chuẩn, dùng sai số chuẩn ước lượng từ tỷ lệ mẫu.\n Nhóm Cỡ mẫu Mức tin cậy Giá trị tới hạn \n A $400$ $95\\%$ $1{,}96$ \n B $1600$ $95\\%$ $1{,}96$ \n C $1600$ $99\\%$ $2{,}576$",
    "parts": [
      {
        "q": "Tính sai số chuẩn ước lượng của tỷ lệ mẫu và biên sai số của khoảng tin cậy cho từng nhóm. Trong hai đại lượng đó, đại lượng nào phụ thuộc vào mức tin cậy khi cỡ mẫu và tỷ lệ mẫu giữ nguyên?",
        "a": "Nhóm Sai số chuẩn Biên sai số \n A $0{,}025$ $0{,}049$ \n B $0{,}0125$ $0{,}0245$ \n C $0{,}0125$ $0{,}0322$ \n Chỉ biên sai số phụ thuộc mức tin cậy, qua giá trị tới hạn."
      },
      {
        "q": "Tính tỷ số độ rộng toàn khoảng của B so với A và của C so với B. Mỗi phép so sánh cho thấy ảnh hưởng của yếu tố nào (cỡ mẫu hay mức tin cậy)?",
        "a": "B so với A: $\\dfrac1{2}$ $\\dfrac{2{,}576}{1{,}96}\\approx1{,}31$"
      },
      {
        "q": "Một nhóm khác dùng cùng phương pháp, mức tin cậy $95\\%$ $\\dfrac1{4}$",
        "a": "Biên sai số tỷ lệ với $\\dfrac1{\\sqrt n}$ $4^2=16$ $400\\cdot16=6400$"
      },
      {
        "q": "Qua nhiều mẫu ngẫu nhiên, mức $95\\%$ \n Tỷ lệ dài hạn các khoảng do quy trình tạo ra chứa tham số.\n $95\\%$ \n Mọi khoảng lập được đều chứa tỷ lệ tổng thể.",
        "a": "A. Tham số cố định; khoảng thay đổi theo mẫu, và khoảng $95\\%$"
      }
    ]
  },
  "10.1": {
    "dang": "10.1",
    "week": 10,
    "title": "Phân biệt mẫu gốc, mẫu bootstrap và phân phối bootstrap",
    "stem": "Mẫu quãng đường đi làm của ba nhân viên độc lập là $\\left(4;4;10\\right)$ $\\dfrac1{3}$",
    "parts": [
      {
        "q": "Có bao nhiêu dãy gồm ba vị trí được rút có thứ tự từ mẫu gốc? Vì sao hai vị trí cùng mang giá trị 4 vẫn phải đếm riêng khi xác định xác suất?",
        "a": "$3^{3}=27$ $\\dfrac1{3}$ $\\dfrac{2}{3}$"
      },
      {
        "q": "Gọi $K$ $K$ $K$",
        "a": "$K$ $n=3$ $p=\\dfrac1{3}$ $4+2K$ \n $K$ $0$ $1$ $2$ $3$ \n Trung bình $4$ $6$ $8$ $10$ \n Xác suất $\\dfrac{8}{27}$ $\\dfrac{12}{27}$ $\\dfrac{6}{27}$ $\\dfrac{1}{27}$"
      },
      {
        "q": "Tính kỳ vọng của trung bình bootstrap, rồi so sánh với trung bình mẫu gốc.",
        "a": "$E(K)=3\\cdot\\dfrac1{3}=1$ $4+2=6$ $\\dfrac{18}{3}=6$"
      },
      {
        "q": "Tăng số lần mô phỏng từ một nghìn lên một triệu cải thiện điều gì?\n Giảm dao động mô phỏng khi xấp xỉ phân phối bootstrap.\n Loại bỏ sai lệch trong cách tuyển nhân viên.\n Tăng số nhân viên độc lập trong mẫu gốc.",
        "a": "A. Mẫu gốc vẫn chỉ có ba quan sát; lặp nhiều hơn chỉ làm phép xấp xỉ bằng mô phỏng chính xác hơn."
      }
    ]
  },
  "10.2": {
    "dang": "10.2",
    "week": 10,
    "title": "Sai số chuẩn và khoảng tin cậy bằng bootstrap",
    "stem": "Tám lượt đo độc lập cho trung bình 5,8 và trung vị 5,4 giây. Từ cùng các mẫu bootstrap thu được bảng sau.\n Thống kê Độ lệch chuẩn bootstrap Phân vị $2{,}5\\%$ Phân vị $97{,}5\\%$ \n Trung bình $0{,}7$ $4{,}6$ $7{,}5$ \n Trung vị $0{,}6$ $4{,}5$ $6{,}5$",
    "parts": [
      {
        "q": "Từ bảng, xác định sai số chuẩn bootstrap ước lượng và khoảng tin cậy bootstrap $95\\%$",
        "a": "Trung bình tổng thể: sai số chuẩn 0,7, khoảng $\\left(4{,}6;7{,}5\\right)$ $\\left(4{,}5;6{,}5\\right)$"
      },
      {
        "q": "Với mỗi khoảng ở ý a, tính độ rộng toàn khoảng và khoảng cách từ từng đầu mút đến thống kê tương ứng của mẫu gốc. Xác định khoảng nào đối xứng quanh thống kê gốc.",
        "a": "Trung bình: độ rộng 2,9, khoảng cách 1,2 và 1,7, không đối xứng. Trung vị: độ rộng 2, khoảng cách 0,9 và 1,1, cũng không đối xứng."
      },
      {
        "q": "Trắc nghiệm. Xét tình huống khác: tám lượt đo gồm hai lượt đo của mỗi máy trong bốn máy độc lập, đại diện cho tổng thể máy cần nghiên cứu. Hai lượt đo của cùng máy có thể phụ thuộc. Nếu mục tiêu là suy rộng cho các máy, khi sinh một mẫu bootstrap nên rút thế nào?\n Rút 4 máy không hoàn lại; giữ nguyên cả hai lượt đo của mỗi máy.\n Rút 4 lượt đo có hoàn lại; bỏ lượt đo còn lại của mỗi máy.\n Rút 8 lượt đo có hoàn lại như 8 quan sát độc lập.\n Rút 4 máy có hoàn lại; mỗi lần chọn một máy, giữ nguyên cả hai lượt đo của máy đó.",
        "a": "D. Đơn vị độc lập là máy. Rút đủ 4 máy không hoàn lại luôn trả lại đúng mẫu gốc nên không có dao động."
      },
      {
        "q": "Khoảng cho trung vị hẹp hơn cho phép kết luận gì từ bảng?\n Ở mẫu và quy trình này, khoảng cho trung vị hẹp hơn; hai khoảng ước lượng hai tham số khác nhau.\n Trung vị luôn là lựa chọn tốt hơn trung bình.\n Độ lệch chuẩn của tám quan sát bằng 0,6.",
        "a": "A. 0,6 là độ lệch chuẩn của các trung vị bootstrap, không phải của tám quan sát."
      }
    ]
  },
  "10.3": {
    "dang": "10.3",
    "week": 10,
    "title": "Xây dựng kiểm định từ câu hỏi thực tế và phân phối dưới giả thuyết không",
    "stem": "Trước khi thử nghiệm, nhóm thiết kế đặt câu hỏi liệu xác suất một người chọn giao diện mới thay vì giao diện cũ có lớn hơn $\\displaystyle \\frac{1}{2}$",
    "parts": [
      {
        "q": "Gọi $p$",
        "a": "$H_0:p=\\dfrac12$ $H_A:p>\\dfrac12$ $X$ $H_0$ $X$ $n=16$ $p=\\dfrac12$"
      },
      {
        "q": "Viết giá trị $p$ $2^{16}=65\\,536$",
        "a": "$P(X\\ge13)=\\dfrac{\\binom{16}{13}+\\binom{16}{14}+\\binom{16}{15}+\\binom{16}{16}}{2^{16}}=\\dfrac{697}{65\\,536}\\approx0{,}0106$"
      },
      {
        "q": "Giả sử ngay từ đầu câu hỏi là $p$ $\\displaystyle \\frac{1}{2}$ $p$ $p$",
        "a": "Các kết quả cực đoan: $X\\ge13$ $X\\le3$ $p$ $\\dfrac{1394}{65\\,536}\\approx0{,}0213$ $H_0$ $H_0$"
      },
      {
        "q": "Giá trị $p$ \n Xác suất có đúng 13 người chọn giao diện mới nếu làm lại.\n Xác suất thu ít nhất 13 người chọn giao diện mới nếu mỗi người chọn ngẫu nhiên giữa hai giao diện.\n Xác suất để điều “mỗi người chọn ngẫu nhiên giữa hai giao diện” đúng, tính sau thí nghiệm.",
        "a": "B. Giá trị $p$ $H_0$ $H_0$"
      }
    ]
  },
  "11.1": {
    "dang": "11.1",
    "week": 11,
    "title": "Kiểm định một trung bình tổng thể",
    "stem": "Dây chuyền đặt mục tiêu thời gian trung bình không vượt 50 giây. Mẫu ngẫu nhiên có 16 lượt độc lập, trung bình 52,5 giây, độ lệch chuẩn mẫu 4 giây. Giả sử tổng thể chuẩn.",
    "parts": [
      {
        "q": "Gọi $\\mu$ $\\mu=50$",
        "a": "$H_0:\\mu\\le50$ $\\mu=50$ $H_A:\\mu>50$ $T=\\dfrac{52{,}5-50}{4/\\sqrt{16}}=\\dfrac{2{,}5}{1}=2{,}5$"
      },
      {
        "q": "Dùng thống kê ở ý a để quyết định có bác bỏ giả thuyết không ở mức ý nghĩa $5\\%$ $t$",
        "a": "$2{,}5>1{,}753$ $H_0$ $5\\%$"
      },
      {
        "q": "Nếu câu hỏi nghiên cứu được đặt trước là thời gian trung bình có khác 50 giây hay không (theo cả hai hướng), hãy nêu đối thuyết và quyết định kiểm định ở mức $5\\%$",
        "a": "$H_A:\\mu\\ne50$ $|T|>2{,}131$ $2{,}5>2{,}131$ $H_0$"
      },
      {
        "q": "Vì sao cần chọn đối thuyết trước khi xem số liệu?\n Để độ lệch chuẩn mẫu bằng 0.\n Để luôn thu được giá trị $p$ \n Để hướng kiểm định phản ánh câu hỏi đặt ra và giữ đúng mức sai lầm đã chọn.",
        "a": "C. Xem số liệu rồi mới chọn hướng làm xác suất sai lầm loại $I$"
      }
    ]
  },
  "11.2": {
    "dang": "11.2",
    "week": 11,
    "title": "Kiểm định một tỷ lệ tổng thể bằng xấp xỉ chuẩn",
    "stem": "Phòng đào tạo muốn biết tỷ lệ đạt chuẩn có vượt $90\\%$ $z$ $p=0{,}9$",
    "parts": [
      {
        "q": "Tính tỷ lệ mẫu. Kiểm tra điều kiện xấp xỉ và tính sai số chuẩn theo giả thuyết không.",
        "a": "$\\hat p=\\dfrac{93}{100}=0{,}93$ $H_0$ $SE_0=\\sqrt{\\dfrac{0{,}9\\cdot0{,}1}{100}}=0{,}03$"
      },
      {
        "q": "Tính thống kê $z$ $90\\%$ $5\\%$",
        "a": "$z=\\dfrac{0{,}93-0{,}9}{0{,}03}=1$ $z $H_0$ $90\\%$"
      },
      {
        "q": "Vẫn với 100 sinh viên, tìm số sinh viên đạt chuẩn nhỏ nhất để bác bỏ theo cùng quy tắc.",
        "a": "Cần $\\dfrac{x-90}{\\sqrt{100\\cdot0{,}9\\cdot0{,}1}}>1{,}645$ $x>90+1{,}645\\cdot3=94{,}935$"
      },
      {
        "q": "Nếu chưa bác bỏ giả thuyết không, kết luận nào phù hợp?\n Tỷ lệ thật chắc chắn nhỏ hơn $90\\%$ \n Tỷ lệ thật chắc chắn bằng $90\\%$ \n Bằng chứng chưa đủ để kết luận tỷ lệ vượt $90\\%$",
        "a": "C. Chưa bác bỏ $H_0$ $H_0$"
      }
    ]
  },
  "11.3": {
    "dang": "11.3",
    "week": 11,
    "title": "Sai lầm loại I, sai lầm loại II và lực kiểm định",
    "stem": "Hai ngưỡng cảnh báo thiết bị có đặc tính dưới đây. Giả thuyết không là thiết bị hoạt động tốt.\n Ngưỡng Cảnh báo khi tốt Cảnh báo khi sắp hỏng \n A $4\\%$ $70\\%$ \n B $10\\%$ $91\\%$",
    "parts": [
      {
        "q": "Mô tả sai lầm loại $I$",
        "a": "Loại $I$ $4\\%$ $10\\%$ $30\\%$ $9\\%$ $70\\%$ $91\\%$"
      },
      {
        "q": "Trong 1.000 thiết bị gồm 950 thiết bị tốt và 50 thiết bị sắp hỏng, tính số lần cảnh báo giả và số lần bỏ sót kỳ vọng ở mỗi ngưỡng.",
        "a": "A: cảnh báo giả $950\\cdot0{,}04=38$ $50\\cdot0{,}3=15$"
      },
      {
        "q": "Mỗi lần cảnh báo giả tốn 1 đơn vị, mỗi thiết bị sắp hỏng bị bỏ sót tốn 10 đơn vị, các kết quả còn lại không phát sinh chi phí. Tính tổn thất kỳ vọng cho mỗi ngưỡng trên 1.000 thiết bị ở ý b và chọn ngưỡng có tổn thất nhỏ hơn. Tính lại và chọn ngưỡng nếu chi phí bỏ sót giảm còn 1 đơn vị.",
        "a": "Chi phí bỏ sót 10: A $38+10\\cdot15=188$ $95+10\\cdot4{,}5=140$"
      },
      {
        "q": "Lực $91\\%$ \n Trong các thiết bị sắp hỏng, xác suất phát hiện là $91\\%$ \n $91\\%$ \n $91\\%$",
        "a": "A. Lực kiểm định là xác suất bác bỏ $H_0$ $H_0$"
      }
    ]
  },
  "12.2": {
    "dang": "12.2",
    "week": 12,
    "title": "Đánh giá ba giả định để diễn giải nhân quả",
    "stem": "Công ty quy định nhân viên thử việc chỉ dùng phần mềm mới. Nhân viên chính thức tự chọn phần mềm. Kỹ năng máy tính ảnh hưởng cả lựa chọn lẫn số việc hoàn thành nhưng không được ghi. Mẫu báo cáo của nhóm mới còn được gửi cho nhóm cũ dùng.",
    "parts": [
      {
        "q": "Với mỗi chi tiết sau — quy định với nhân viên thử việc, kỹ năng máy tính không được ghi, chia sẻ mẫu báo cáo giữa hai nhóm — xác định giả định nhân quả tương ứng bị đe dọa (positivity/chồng lấn, ignorability/không nhiễu có điều kiện, hoặc SUTVA/giả định về xử lý ổn định). Giải thích vì sao chi tiết đó gây vấn đề.",
        "a": "Quy định với nhân viên thử việc: positivity, vì nhân viên thử việc không có khả năng nhận phần mềm cũ. Kỹ năng máy tính không được ghi: ignorability, vì yếu tố này ảnh hưởng cả lựa chọn lẫn số việc hoàn thành mà không thể điều chỉnh. Chia sẻ mẫu báo cáo: SUTVA, vì số việc hoàn thành của người ở nhóm cũ phụ thuộc phương án của người khác."
      },
      {
        "q": "Trắc nghiệm. Giả sử có thể thay đổi quy định và tổ chức để hai nhóm không dùng chung mẫu báo cáo. Phương án nào đồng thời xử lý ba vấn đề ở ý a và diễn giải đúng phạm vi nếu vẫn phải loại nhân viên thử việc?\n Cho phép cả hai phần mềm, phân bổ ngẫu nhiên trong từng loại hợp đồng, hai nhóm không dùng chung mẫu báo cáo; nếu buộc loại nhân viên thử việc, quần thể đích chỉ gồm nhân viên chính thức.\n Giữ quy định cũ, chỉ tăng số nhân viên; nếu loại nhân viên thử việc vẫn suy rộng ngay cho họ.\n Chỉ ngừng chia sẻ mẫu báo cáo, giữ cơ chế tự chọn và quy định cũ; coi mọi giả định đã thỏa mãn.\n Chỉ đo kỹ năng máy tính, giữ nguyên quy định và việc chia sẻ mẫu báo cáo; suy rộng cho mọi nhân viên.",
        "a": "A. Mỗi vấn đề cần một thay đổi riêng: bỏ quy định cho positivity, gán ngẫu nhiên cho ignorability, tách hai nhóm cho SUTVA."
      },
      {
        "q": "Xét một tình huống khác: trong một loại hợp đồng, cả hai phần mềm đều được phép và mẫu của tầng đó chỉ có 5 nhân viên, tình cờ cả 5 người chọn cùng một phần mềm. Có quan sát được cả hai phần mềm trong tầng mẫu này không? Chỉ từ kết quả đó có thể kết luận rằng một phần mềm có xác suất được chọn bằng 0 trong tổng thể của tầng không? Giải thích.",
        "a": "Không quan sát được cả hai trong mẫu này. Cũng không thể kết luận xác suất bằng 0: với 5 người, việc cả nhóm chọn giống nhau có thể xảy ra ngẫu nhiên. Ví dụ nếu mỗi người chọn phần mềm cũ với xác suất 0,2 thì khả năng không ai chọn là $0{,}8^{5}\\approx0{,}33$"
      },
      {
        "q": "Khi chia dữ liệu theo loại hợp đồng, nhận định nào đúng về khả năng so sánh hai phần mềm và vấn đề nhiễu?\n Loại bỏ mọi nhiễu do kỹ năng máy tính.\n So sánh được trong mỗi tầng có đủ hai nhóm, nhưng chưa xử lý được kỹ năng máy tính chưa đo.\n Tạo lại được nhóm đối chứng cho nhân viên thử việc.",
        "a": "B. Chia tầng chỉ cân bằng theo loại hợp đồng; tầng chỉ có một phần mềm vẫn không có gì để so sánh."
      }
    ]
  },
  "12.3": {
    "dang": "12.3",
    "week": 12,
    "title": "Thiết kế thí nghiệm ngẫu nhiên phù hợp với tình huống",
    "stem": "Có 40 nhân viên đủ điều kiện và đồng ý thử hai quy trình nhập liệu trong hai tuần. Phương án $I$",
    "parts": [
      {
        "q": "Xác định đơn vị được gán, can thiệp và đối chứng. Đề xuất một biến kết quả đo bằng cùng quy trình ở cả hai nhóm sau hai tuần.",
        "a": "Đơn vị được gán: từng nhân viên. Can thiệp: quy trình mới. Đối chứng: quy trình cũ. Biến kết quả: số bản ghi nhập đúng trong cùng một ca, đếm theo cùng cách. Chấp nhận biến khác nếu hai nhóm được đo như nhau."
      },
      {
        "q": "So sánh cách xác định ai được dùng quy trình mới trong hai phương án. Nêu một đặc điểm của nhân viên có thể liên quan đồng thời đến thời điểm đăng ký và kết quả, làm sai lệch so sánh trong phương án $I$",
        "a": "Phương án $I$ $I$"
      },
      {
        "q": "Theo phương án II, 7 người được gán quy trình mới lại dùng quy trình cũ; giả sử 20 người được gán quy trình cũ đều tuân thủ. Lập bảng $2\\times2$",
        "a": "Được gán Dùng mới Dùng cũ Tổng \n Mới $13$ $7$ $20$ \n Cũ $0$ $20$ $20$ \n Tổng $13$ $27$ $40$ \n 7 người tự bỏ quy trình mới có thể khác những người còn lại. Nhóm theo thực dùng do cả bốc thăm lẫn lựa chọn cá nhân tạo ra nên không còn so sánh được như hai nhóm được gán."
      },
      {
        "q": "Ngẫu nhiên hóa bảo đảm điều gì trong thiết kế này?\n Mẫu tự nguyện đại diện cho mọi nhân viên.\n Mọi đặc điểm nền sẽ giống hệt nhau giữa hai nhóm.\n Mỗi nhân viên có xác suất được gán quy trình mới bằng $\\displaystyle \\frac{1}{2}$",
        "a": "C. Hai nhóm chỉ cân bằng về mặt trung bình qua nhiều lần bốc thăm; một lần bốc thăm vẫn có thể lệch. Gán ngẫu nhiên cũng không làm mẫu tự nguyện trở thành đại diện."
      }
    ]
  },
  "14.2": {
    "dang": "14.2",
    "week": 14,
    "title": "Hệ số xác định của hai mô hình",
    "stem": "Hai mô hình cho dự đoán trên cùng năm quan sát.\n Quan sát $1$ $2$ $3$ $4$ $5$ \n Thời gian thật (giờ) $8$ $7$ $5$ $9$ $6$ \n Mô hình A $7{,}8$ $6{,}9$ $5{,}3$ $9{,}4$ $5{,}9$ \n Mô hình B $8$ $8$ $4$ $10$ $5$",
    "parts": [
      {
        "q": "Lập bảng phần dư (thời gian thật trừ thời gian dự đoán) của từng quan sát cho cả hai mô hình. Tính tổng bình phương phần dư (RSS) của mỗi mô hình.",
        "a": "Quan sát $1$ $2$ $3$ $4$ $5$ \n Phần dư A $0{,}2$ $0{,}1$ $-0{,}3$ $-0{,}4$ $0{,}1$ \n Phần dư B $0$ $-1$ $1$ $-1$ $1$ \n RSS $_A=0{,}31$ $_B=4$"
      },
      {
        "q": "Tính tổng bình phương độ lệch của thời gian thật so với trung bình mẫu (TSS), rồi tính $R^2$",
        "a": "$\\bar y=7$ $=10$ $R^2_A=1-\\dfrac{0{,}31}{10}=0{,}969$ $R^2_B=1-\\dfrac{4}{10}=0{,}6$ $=$ $=10$ $R^2=0$"
      },
      {
        "q": "Nếu đổi toàn bộ số đo và dự đoán từ giờ sang phút, RSS và $R^2$",
        "a": "RSS nhân với $60^2=3600$ $R^2$"
      },
      {
        "q": "$R^2$ \n RSS nhỏ hơn trên bộ dữ liệu đó.\n Dự báo cho quan sát mới luôn tốt hơn.\n Mô hình đã nhận diện quan hệ nhân quả.",
        "a": "A. TSS như nhau nên $R^2$"
      }
    ]
  },
  "14.3": {
    "dang": "14.3",
    "week": 14,
    "title": "Sai số chuẩn phần dư và hệ số xác định",
    "stem": "Hai mô hình hồi quy tuyến tính đơn có hệ số chặn, cùng biến kết quả là mức tiêu thụ điện (kWh), được khớp trên hai mẫu khác nhau. RSS là tổng bình phương phần dư, TSS là tổng bình phương độ lệch của kết quả quan sát so với trung bình mẫu.\n Mẫu $n$ RSS (kWh²) TSS (kWh²) \n A $10$ $32$ $160$ \n B $42$ $40$ $200$",
    "parts": [
      {
        "q": "Tính sai số chuẩn phần dư $\\mathrm{RSE}=\\sqrt{\\dfrac{\\mathrm{RSS}}{n-2}}$ $R^2$",
        "a": "A: RSE $=\\sqrt{\\dfrac{32}{8}}=2$ $R^2=1-\\dfrac{32}{160}=0{,}8$ $=\\sqrt{\\dfrac{40}{40}}=1$ $R^2=1-\\dfrac{40}{200}=0{,}8$ $R^2$"
      },
      {
        "q": "Dựa vào RSE, xác định mẫu nào có mức phân tán phần dư quanh đường hồi quy lớn hơn (theo thang đo kWh). Hai giá trị $R^2$",
        "a": "Mẫu A phân tán hơn vì RSE lớn hơn. Hai giá trị $R^2$ $R^2$"
      },
      {
        "q": "Dùng RSE ở ý a và cỡ mẫu để tính lại RSS cho mỗi mẫu. So sánh thứ tự của hai mẫu theo RSS với thứ tự theo RSE và giải thích vì sao chúng khác nhau.",
        "a": "RSS $_A=8\\cdot2^2=32$ $_B=40\\cdot1^2=40$"
      },
      {
        "q": "Cùng $R^2$ \n Có nếu cùng đơn vị đo.\n Có vì đều là hồi quy đơn.\n Không, $R^2$",
        "a": "C. Hai mẫu có thể cùng $R^2$"
      }
    ]
  }
};
